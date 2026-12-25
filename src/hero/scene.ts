import type { Body, ContactEquation } from "cannon-es";
import * as THREE from "three";
import { createGrab } from "./grab";
import { createLogo, type Piece } from "./logo";
import { createPhysics, LOOSE, PLACED, STEP, WALL } from "./physics";
import { createStage } from "./stage";

type CollideEvent = { body: Body; contact: ContactEquation };

const KNOCK_SPEED = 1.8;

function stayHome({ body, home }: Piece, centre: THREE.Vector3) {
  const { x, y, z, w } = body.quaternion;
  const turn = w < 0 ? 18 : -18;
  body.angularVelocity.set(x * turn, y * turn, z * turn);
  body.velocity.set(
    (home.x + centre.x - body.position.x) * 11,
    (home.y + centre.y - body.position.y) * 11,
    (home.z + centre.z - body.position.z) * 11,
  );
}

export function createHeroScene(section: HTMLElement, spot: HTMLElement) {
  const { renderer, scene, camera, resize, edge, dispose } = createStage(section, spot);
  const { world, setEdges } = createPhysics();

  const pieces = createLogo();
  const centre = new THREE.Vector3(1.3, 1.72, 0);
  const knocked = new Set<Piece>();

  for (const piece of pieces) {
    scene.add(piece.mesh);
    world.addBody(piece.body);

    piece.body.addEventListener("collide", ({ body, contact }: CollideEvent) => {
      const other = pieces.find((candidate) => candidate.body === body);
      const speed = Math.abs(contact.getImpactVelocityAlongNormal());
      if (!piece.loose && other?.loose && speed > KNOCK_SPEED) knocked.add(piece);
    });
  }

  const grab = createGrab(renderer.domElement, camera, pieces);

  function step() {
    for (const piece of pieces) {
      const { body } = piece;
      if (piece.loose) {
        body.collisionFilterGroup = LOOSE;
        body.collisionFilterMask = grab.isHolding(piece) ? LOOSE | WALL : LOOSE | WALL | PLACED;
      } else {
        body.collisionFilterGroup = PLACED;
        body.collisionFilterMask = LOOSE;
        stayHome(piece, centre);
      }
    }
    grab.update();
    world.fixedStep(STEP);

    knocked.forEach((piece) => (piece.loose = true));
    knocked.clear();
  }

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
    renderer.render(scene, camera);
  }

  const sizes = new ResizeObserver(() => {
    resize();
    setEdges(edge(-1), edge(1));
    centre.x = Math.min(1.3, edge(1) - 1.75);
  });
  sizes.observe(section);

  const visibility = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  visibility.observe(section);

  resize();
  centre.x = Math.min(1.3, edge(1) - 1.75);
  for (const { body, home } of pieces) {
    body.position.set(home.x + centre.x, home.y + centre.y, home.z + centre.z);
  }

  return () => {
    sizes.disconnect();
    visibility.disconnect();
    renderer.setAnimationLoop(null);
    dispose();
  };
}
