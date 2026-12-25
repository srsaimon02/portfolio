import * as THREE from "three";
import type { Piece } from "./logo";

const TOP_SPEED = 15;

export function createGrab(canvas: HTMLCanvasElement, camera: THREE.Camera, pieces: Piece[]) {
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane();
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

  function findPiece() {
    const hit = raycaster.intersectObjects(pieces.map((piece) => piece.mesh))[0];
    const piece = pieces.find(({ mesh }) => mesh === hit?.object);
    return piece && { piece, point: hit.point };
  }

  canvas.addEventListener("pointerdown", (event) => {
    aim(event);
    const found = findPiece();
    if (!found) return;

    held = found.piece;
    held.loose = true;
    offset.copy(found.point).sub(held.mesh.position);
    target.copy(held.mesh.position);
    plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()), found.point);
    canvas.setPointerCapture(event.pointerId);
    canvas.style.cursor = "grabbing";
  });

  canvas.addEventListener("pointermove", (event) => {
    aim(event);
    if (!held) {
      canvas.style.cursor = findPiece() ? "grab" : "";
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
    held = null;
    canvas.style.cursor = "";
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  canvas.addEventListener(
    "touchstart",
    (event) => {
      aim(event.touches[0]);
      if (findPiece()) event.preventDefault();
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

  return { update, isHolding: (piece: Piece) => piece === held };
}
