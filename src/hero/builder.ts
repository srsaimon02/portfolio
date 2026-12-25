import type { Nxtiii } from "nxtiii";
import * as THREE from "three";
import type { Piece } from "./logo";

const REACH = 2.2;

export function createBuilder(nxtiii: Nxtiii, pieces: Piece[], centre: THREE.Vector3, calm: boolean) {
  const { object, flyTo, lookAt, flame } = nxtiii;
  const backToFront = [...pieces].sort((a, b) => a.home.z - b.home.z);
  const rest = new THREE.Vector3(-1.75, 2, 0.7);
  const hold = new THREE.Vector3(0, -1.15, -0.85);
  const goal = new THREE.Vector3();
  let job: Piece | null = null;
  let rightEdge = 4;
  let clock = 0;

  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.34, 1, 24, 1, true).translate(0, -0.5, 0),
    new THREE.MeshBasicMaterial({
      color: "#8fd3ff",
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  beam.visible = false;

  function setEdges(left: number, right: number) {
    rightEdge = right;
    rest.x = Math.max(-1.75, left + 1.3);
  }

  function findJob(held: Piece | null) {
    const ready = ({ looseFor, body }: Piece) =>
      looseFor > 2.6 || (looseFor > 0.65 && body.velocity.length() < 1.5);
    return backToFront.find((piece) => piece.state === "loose" && piece !== held && ready(piece)) ?? null;
  }

  function work(piece: Piece) {
    hold.x = Math.max(0, piece.home.x + centre.x - rightEdge + 1.45);

    if (piece.state === "loose") {
      goal.set(piece.body.position.x, piece.body.position.y, piece.body.position.z).sub(hold);
      goal.y = Math.max(goal.y, 1.25);
      if (goal.distanceTo(object.position) < 0.35) piece.state = "carried";
      return;
    }

    goal.copy(piece.home).add(centre).sub(hold);
    if (goal.distanceTo(object.position) < 0.16) {
      piece.state = "placed";
      job = null;
      if (pieces.every(({ state }) => state === "placed")) nxtiii.feel("happy", 2.2);
    }
  }

  function update(seconds: number, held: Piece | null) {
    clock += seconds;
    for (const piece of pieces) piece.looseFor = piece.state === "loose" ? piece.looseFor + seconds : 0;

    if (job === held) job = null;
    job ??= findJob(held);

    if (job) work(job);
    else goal.copy(rest).setY(rest.y + (calm ? 0 : Math.sin(clock * 2.6) * 0.09));

    flyTo.copy(goal).sub(object.position).clampLength(0, REACH).add(object.position);
  }

  function look(target: { x: number; y: number } | null) {
    const { x, y } = object.position;
    const focus = job?.body.position ?? target ?? object.position;
    lookAt.set(
      x + THREE.MathUtils.clamp((focus.x - x) * 0.5, -1.4, 1.4),
      y + THREE.MathUtils.clamp((focus.y - y) * 0.4, -0.7, 0.6),
      0,
    );
  }

  function drawBeam() {
    const carrying = job?.state === "carried";
    beam.visible = carrying;
    flame.visible = !carrying;
    if (!job || !carrying) return;

    beam.position.set(0, -0.72, 0).applyQuaternion(object.quaternion).add(object.position);
    const gap = job.mesh.position.clone().sub(beam.position);
    beam.scale.y = gap.length();
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), gap.normalize());
  }

  return { beam, hold, rest, setEdges, update, look, drawBeam, job: () => job };
}
