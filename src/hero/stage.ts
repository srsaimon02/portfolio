import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createStage(section: HTMLElement, spot: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.domElement.className = "absolute inset-0 size-full touch-pan-y";
  section.append(renderer.domElement);

  const scene = new THREE.Scene();
  const room = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.6;

  const sun = new THREE.DirectionalLight("#ffffff", 2.2);
  sun.position.set(-4, 9, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 7;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -13, right: 9, top: 9, bottom: -8 });
  scene.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.ShadowMaterial({ opacity: 0.2 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

  function resize() {
    const full = section.getBoundingClientRect();
    const frame = spot.getBoundingClientRect();
    const aspect = frame.width / frame.height;
    const distance = Math.max(11.6, 11.4 / Math.max(aspect, 0.6));

    camera.position.set(0, distance * 0.17, distance);
    camera.lookAt(0, 1.95, 0);
    camera.aspect = aspect;
    camera.setViewOffset(
      frame.width, frame.height,
      full.left - frame.left, full.top - frame.top,
      full.width, full.height,
    );
    camera.updateMatrixWorld();
    renderer.setSize(full.width, full.height, false);
  }

  function edge(side: -1 | 1) {
    const ray = new THREE.Vector3(side, -0.5, 0.5).unproject(camera).sub(camera.position);
    return camera.position.x - (ray.x * camera.position.z) / ray.z;
  }

  function dispose() {
    renderer.dispose();
    renderer.domElement.remove();
  }

  return { renderer, scene, camera, resize, edge, dispose };
}
