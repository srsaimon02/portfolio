import * as CANNON from "cannon-es";
import * as THREE from "three";
import { LOOSE } from "./physics";

type Point = [number, number];

const SCALE = 0.0068;
const DEPTH = 0.15;
const BEVEL = 0.025;
const CENTRE = { x: 304.5, y: 303.5 };

function square(x: number, y: number, size: number, degrees: number, pivotX: number, pivotY: number): Point[] {
  const angle = THREE.MathUtils.degToRad(degrees);
  const corners: Point[] = [[x, y], [x + size, y], [x + size, y + size], [x, y + size]];

  return corners.map(([cx, cy]) => {
    const dx = cx - pivotX;
    const dy = cy - pivotY;
    return [
      pivotX + dx * Math.cos(angle) - dy * Math.sin(angle),
      pivotY + dx * Math.sin(angle) + dy * Math.cos(angle),
    ];
  });
}

const drawing: { color: string; layer: number; points: Point[] }[] = [
  { color: "#0a1f3d", layer: 0, points: square(120, 200, 280, 18, 260, 340) },
  { color: "#0f8fe8", layer: 1, points: [[340, 90], [525, 285], [340, 465], [195, 285]] },
  { color: "#0b1f3a", layer: 2, points: square(220, 240, 200, 45, 320, 340) },
  { color: "#1aa0f0", layer: 3, points: square(240, 240, 200, 30, 340, 340) },
  { color: "#6b7f96", layer: 4, points: [[185, 455], [262, 215], [300, 215], [223, 455]] },
  { color: "#94a8bc", layer: 5, points: [[292, 205], [320, 205], [243, 458], [215, 458]] },
  { color: "#ffffff", layer: 6, points: [[315, 198], [328, 198], [252, 460], [239, 460]] },
  { color: "#e8192c", layer: 4, points: [[400, 255], [448, 195], [475, 235], [422, 305]] },
  { color: "#c41525", layer: 4, points: [[425, 318], [465, 272], [492, 310], [448, 368]] },
];

export type Piece = {
  mesh: THREE.Mesh;
  body: CANNON.Body;
  home: THREE.Vector3;
  state: "placed" | "loose" | "carried";
  looseFor: number;
};

function createMesh(corners: THREE.Vector2[], color: string) {
  const outline = corners.map((corner) => corner.clone().setLength(corner.length() - BEVEL));
  const geometry = new THREE.ExtrudeGeometry(new THREE.Shape(outline), {
    depth: DEPTH - BEVEL * 2,
    bevelSize: BEVEL,
    bevelThickness: BEVEL,
  });
  geometry.translate(0, 0, BEVEL - DEPTH / 2);

  const mesh = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.32, metalness: 0.05 }),
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createBody(corners: THREE.Vector2[]) {
  const count = corners.length;
  const back = corners.map(({ x, y }) => new CANNON.Vec3(x, y, -DEPTH / 2));
  const front = corners.map(({ x, y }) => new CANNON.Vec3(x, y, DEPTH / 2));

  const indices = corners.map((_, i) => i);
  const sides = indices.map((i) => {
    const next = (i + 1) % count;
    return [i, next, next + count, i + count];
  });
  const faces = [indices.toReversed(), indices.map((i) => i + count), ...sides];

  return new CANNON.Body({
    mass: Math.max(0.25, THREE.ShapeUtils.area(corners) * 0.35),
    shape: new CANNON.ConvexPolyhedron({ vertices: [...back, ...front], faces }),
    linearDamping: 0.1,
    angularDamping: 0.25,
    collisionFilterGroup: LOOSE,
  });
}

function createPiece({ color, layer, points }: (typeof drawing)[number]): Piece {
  const corners = points.map(
    ([x, y]) => new THREE.Vector2((x - CENTRE.x) * SCALE, (CENTRE.y - y) * SCALE),
  );
  if (THREE.ShapeUtils.isClockWise(corners)) corners.reverse();

  const middle = new THREE.Vector2();
  corners.forEach((corner) => middle.add(corner));
  middle.divideScalar(corners.length);
  corners.forEach((corner) => corner.sub(middle));

  return {
    mesh: createMesh(corners, color),
    body: createBody(corners),
    home: new THREE.Vector3(middle.x, middle.y, (layer - 2.6) * (DEPTH + 0.02)),
    state: "placed",
    looseFor: 0,
  };
}

export function createLogo() {
  return drawing.map(createPiece);
}
