import * as CANNON from "cannon-es";
import { createNxtiii } from "nxtiii";
import * as THREE from "three";
import { createBuilder } from "./builder";
import { createGrab } from "./grab";
import { createLogo, type Piece } from "./logo";
import { createPhysics, LOOSE, PLACED, ROBOT, STEP, WALL } from "./physics";
import { createSilhouette } from "./silhouette";
import { createStage } from "./stage";

type CollideEvent = { body: CANNON.Body; contact: CANNON.ContactEquation };

const KNOCK_SPEED = 1.8;
const ALREADY_BUILT = 3;

function steer({ body }: Piece, target: THREE.Vector3, pull: number) {
  const { x, y, z, w } = body.quaternion;
  const turn = w < 0 ? 18 : -18;
  body.angularVelocity.set(x * turn, y * turn, z * turn);
  body.velocity.set(
    (target.x - body.position.x) * pull,
    (target.y - body.position.y) * pull,
    (target.z - body.position.z) * pull,
  );
}

export function createHeroScene(section: HTMLElement, spot: HTMLElement, lightText: HTMLElement) {
  const { renderer, scene, camera, resize, edge, dispose } = createStage(section, spot);
  const { world, setEdges } = createPhysics();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const centre = new THREE.Vector3(1.3, 1.72, 0);
  const target = new THREE.Vector3();
  const pieces = createLogo();
  const knocked = new Set<Piece>();
  let builtOnce = false;

  const nxtiii = createNxtiii();
  nxtiii.object.traverse((part) => (part.castShadow = part !== nxtiii.flame));
  const robotBody = new CANNON.Body({
    type: CANNON.Body.KINEMATIC,
    shape: new CANNON.Sphere(0.78),
    collisionFilterGroup: ROBOT,
    collisionFilterMask: LOOSE,
  });
  world.addBody(robotBody);

  const builder = createBuilder(nxtiii, pieces, centre, calm);
  const grab = createGrab(renderer.domElement, camera, pieces, nxtiii);
  const silhouette = createSilhouette(camera, [nxtiii.object, ...pieces.map(({ mesh }) => mesh)], lightText);
  scene.add(nxtiii.object, builder.beam);

  for (const piece of pieces) {
    scene.add(piece.mesh);
    world.addBody(piece.body);

    piece.body.addEventListener("collide", ({ body, contact }: CollideEvent) => {
      const speed = Math.abs(contact.getImpactVelocityAlongNormal());
      if (speed < KNOCK_SPEED) return;

      const other = pieces.find((candidate) => candidate.body === body);
      if (piece.state === "placed" && other?.state === "loose") knocked.add(piece);
      if (body === robotBody) {
        nxtiii.velocity.x += Math.sign(robotBody.position.x - piece.body.position.x) * 4;
        nxtiii.feel("dizzy", 1.1);
      }
    });
  }

  function movePiece(piece: Piece, held: Piece | null) {
    const { body, state, home } = piece;

    if (state === "placed") {
      body.collisionFilterGroup = PLACED;
      body.collisionFilterMask = LOOSE;
      steer(piece, target.copy(home).add(centre), 11);
    } else if (state === "carried") {
      body.collisionFilterGroup = 0;
      body.collisionFilterMask = 0;
      steer(piece, target.copy(nxtiii.object.position).add(builder.hold), 16);
    } else {
      const hitsLogo = piece !== held;
      const hitsRobot = hitsLogo && builtOnce && piece !== builder.job();
      body.collisionFilterGroup = LOOSE;
      body.collisionFilterMask = LOOSE | WALL | (hitsLogo ? PLACED : 0) | (hitsRobot ? ROBOT : 0);
    }
  }

  function step() {
    const held = grab.held();
    builtOnce ||= pieces.every(({ state }) => state === "placed");

    builder.update(STEP, held);
    if (builder.job()) nxtiii.mouseMoved(0);
    builder.look(held?.body.position ?? cursor());
    nxtiii.update(STEP);

    const { x, y, z } = nxtiii.object.position;
    robotBody.position.set(x, y, z);
    pieces.forEach((piece) => movePiece(piece, held));
    grab.update();
    world.fixedStep(STEP);

    knocked.forEach((piece) => (piece.state = "loose"));
    if (knocked.size > 0) nxtiii.feel("annoyed", 1.5);
    knocked.clear();
  }

  const mouse = new THREE.Vector3();
  let mouseMovedAt = -Infinity;
  function cursor() {
    return performance.now() - mouseMovedAt < 4000 ? mouse : null;
  }
  function onMouseMove(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    grab.toWorld(event, mouse);
    mouseMovedAt = performance.now();
    nxtiii.mouseMoved(event.movementX);
  }
  addEventListener("pointermove", onMouseMove);

  let last = 0;
  let owed = 0;
  function frame(time: number) {
    owed = Math.min(owed + (time - last) / 1000, 0.05);
    last = time;
    for (; owed >= STEP; owed -= STEP) step();

    for (const { mesh, body } of pieces) {
      mesh.position.copy(body.position);
      mesh.quaternion.copy(body.quaternion);
    }
    builder.drawBeam();
    renderer.render(scene, camera);
    silhouette.update();
  }

  function fit() {
    resize();
    silhouette.resize();
    const left = edge(-1);
    const right = edge(1);
    setEdges(left, right);
    builder.setEdges(left, right);
    centre.x = Math.min(1.3, right - 1.75);
  }

  fit();
  nxtiii.object.position.copy(builder.rest);
  if (!calm) nxtiii.object.position.y = 9;
  pieces.forEach(({ body, home }, i) => {
    body.position.set(home.x + centre.x, home.y + centre.y, home.z + centre.z);
    if (calm || i < ALREADY_BUILT) return;

    pieces[i].state = "loose";
    const across = (i - ALREADY_BUILT) / (pieces.length - ALREADY_BUILT);
    body.position.set(THREE.MathUtils.lerp(builder.rest.x, 1.5, across), 2.6 + (i % 3) * 0.7, 0.7 + (i % 2) * 0.5);
    body.quaternion.setFromEuler(i, i * 0.7, i * 0.4);
  });

  const sizes = new ResizeObserver(fit);
  sizes.observe(section);

  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(section);

  return () => {
    removeEventListener("pointermove", onMouseMove);
    sizes.disconnect();
    visibility.disconnect();
    renderer.setAnimationLoop(null);
    dispose();
  };
}
