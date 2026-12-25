import * as THREE from "three";

type Point = [number, number];

const DIRECTIONS = 160;
const DARK = 0.35;

function isDark({ material }: THREE.Mesh) {
  if (!(material instanceof THREE.MeshStandardMaterial)) return false;
  const { r, g, b } = material.color;
  return r * 0.2126 + g * 0.7152 + b * 0.0722 < DARK;
}

function outerPoints({ geometry }: THREE.Mesh) {
  const { position } = geometry.attributes;
  const found = new Set<number>();
  const direction = new THREE.Vector3();
  const corner = new THREE.Vector3();

  for (let i = 0; i < DIRECTIONS; i++) {
    direction.setFromSphericalCoords(1, Math.acos(1 - (2 * i + 1) / DIRECTIONS), i * 2.39996);
    let furthest = 0;
    let distance = -Infinity;
    for (let j = 0; j < position.count; j++) {
      const reach = corner.fromBufferAttribute(position, j).dot(direction);
      if (reach > distance) [furthest, distance] = [j, reach];
    }
    found.add(furthest);
  }
  return [...found].map((index) => new THREE.Vector3().fromBufferAttribute(position, index));
}

function outline(points: Point[]) {
  points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  function half(ordered: Point[]) {
    const edge: Point[] = [];
    for (const point of ordered) {
      while (edge.length > 1) {
        const [ax, ay] = edge[edge.length - 2];
        const [bx, by] = edge[edge.length - 1];
        if ((bx - ax) * (point[1] - ay) - (by - ay) * (point[0] - ax) > 0) break;
        edge.pop();
      }
      edge.push(point);
    }
    return edge.slice(0, -1);
  }

  return [...half(points), ...half(points.toReversed())];
}

export function createSilhouette(camera: THREE.Camera, objects: THREE.Object3D[], lightText: HTMLElement) {
  const shapes: { mesh: THREE.Mesh; points: THREE.Vector3[] }[] = [];
  for (const object of objects) {
    object.traverse((part) => {
      if (part instanceof THREE.Mesh && isDark(part)) shapes.push({ mesh: part, points: outerPoints(part) });
    });
  }

  const area = { width: 0, height: 0, left: 0, right: 0, top: 0, bottom: 0 };
  const corner = new THREE.Vector3();
  let shown = "";

  function resize() {
    const full = lightText.getBoundingClientRect();
    const words = lightText.querySelector("[data-words]")!.getBoundingClientRect();
    Object.assign(area, {
      width: full.width,
      height: full.height,
      left: words.left - full.left,
      right: words.right - full.left,
      top: words.top - full.top,
      bottom: words.bottom - full.top,
    });
  }

  function update() {
    let path = "";
    for (const { mesh, points } of shapes) {
      const edge = outline(
        points.map((point): Point => {
          corner.copy(point).applyMatrix4(mesh.matrixWorld).project(camera);
          return [((corner.x + 1) / 2) * area.width, ((1 - corner.y) / 2) * area.height];
        }),
      );
      const across = edge.map(([x]) => x);
      const down = edge.map(([, y]) => y);
      const behindWords =
        Math.max(...across) > area.left && Math.min(...across) < area.right &&
        Math.max(...down) > area.top && Math.min(...down) < area.bottom;
      if (behindWords) path += `M${edge.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
    }

    if (path === shown) return;
    shown = path;
    lightText.style.clipPath = path ? `path("${path}")` : "";
  }

  return { resize, update };
}
