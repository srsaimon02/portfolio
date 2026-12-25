import * as THREE from "three";
import type { Nxtiii } from "nxtiii";
import type { Piece } from "./logo";

const TOP_SPEED = 15;

export function createGrab(
  canvas: HTMLCanvasElement,
  camera: THREE.Camera,
  pieces: Piece[],
  nxtiii: Nxtiii,
) {
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane();
  const front = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1.6);
  const offset = new THREE.Vector3();
  const target = new THREE.Vector3();
  const point = new THREE.Vector3();
  let held: Piece | null = null;

  function aim({ clientX, clientY }: { clientX: number; clientY: number }) {
    const box = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((clientX - box.left) / box.width) * 2 - 1,
      1 - ((clientY - box.top) / box.height) * 2,
    );
    raycaster.setFromCamera(pointer, camera);
  }

  function findHit() {
    const hit = raycaster.intersectObjects([...pieces.map(({ mesh }) => mesh), nxtiii.object])[0];
    return hit && { piece: pieces.find(({ mesh }) => mesh === hit.object), point: hit.point };
  }

  canvas.addEventListener("pointerdown", (event) => {
    aim(event);
    const hit = findHit();
    if (!hit) return;
    if (!hit.piece) {
      nxtiii.poked();
      return;
    }

    held = hit.piece;
    held.state = "loose";
    offset.copy(hit.point).sub(held.mesh.position);
    target.copy(held.mesh.position);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()), hit.point);
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointermove", (event) => {
    aim(event);
    if (!held) {
      canvas.style.cursor = findHit() ? "grab" : "";
      return;
    }
    if (raycaster.ray.intersectPlane(plane, point)) {
      target.copy(point).sub(offset);
      target.y = Math.max(target.y, 0.2);
    }
  });

  function release() {
    if (!held) return;
    const { velocity, angularVelocity } = held.body;
    const speed = velocity.length();
    if (speed > TOP_SPEED) velocity.scale(TOP_SPEED / speed, velocity);
    if (speed > 3) angularVelocity.set(velocity.y * 0.3, velocity.x * 0.3, -velocity.x * 0.4);
    held.looseFor = 0;
    held = null;
    nxtiii.feel("annoyed", 1.5);
    canvas.style.cursor = "";
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  canvas.addEventListener(
    "touchstart",
    (event) => {
      aim(event.touches[0]);
      if (findHit()) event.preventDefault();
    },
    { passive: false },
  );

  function update() {
    if (!held) return;
    const { position, velocity, angularVelocity } = held.body;
    velocity.set(
      (target.x - position.x) * 16,
      (target.y - position.y) * 16,
      (target.z - position.z) * 16,
    );
    angularVelocity.scale(0.93, angularVelocity);
  }

  function toWorld(event: PointerEvent, result: THREE.Vector3) {
    aim(event);
    raycaster.ray.intersectPlane(front, result);
  }

  return { update, toWorld, held: () => held };
}
