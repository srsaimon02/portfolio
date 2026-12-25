import { createNxtiii } from "nxtiii";
import * as THREE from "three";
import { createStage } from "./stage";

const STEP = 1 / 120;

export function createLostScene(section: HTMLElement, spot: HTMLElement) {
  const { renderer, scene, camera, resize, dispose } = createStage(section, spot);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nxtiii = createNxtiii();
  nxtiii.object.traverse((part) => (part.castShadow = part !== nxtiii.flame));
  nxtiii.object.position.set(0, calm ? 2 : 7, 0);
  nxtiii.feel("dizzy", 3.5);
  scene.add(nxtiii.object);

  const canvas = renderer.domElement;
  const raycaster = new THREE.Raycaster();
  const front = new THREE.Plane(new THREE.Vector3(0, 0, 1), -1.6);
  const mouse = new THREE.Vector3();
  let mouseMovedAt = -Infinity;

  function aim({ clientX, clientY }: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((clientX - box.left) / box.width) * 2 - 1,
      1 - ((clientY - box.top) / box.height) * 2,
    );
    raycaster.setFromCamera(pointer, camera);
  }

  function onMove(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    aim(event);
    raycaster.ray.intersectPlane(front, mouse);
    mouseMovedAt = performance.now();
    nxtiii.mouseMoved(event.movementX);
    canvas.style.cursor = raycaster.intersectObject(nxtiii.object).length ? "pointer" : "";
  }

  function onPoke(event: PointerEvent) {
    aim(event);
    if (raycaster.intersectObject(nxtiii.object).length) nxtiii.feel("dizzy", 2.5);
  }

  addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onPoke);

  let clock = 0;
  function step() {
    clock += STEP;
    nxtiii.mouseMoved(0);
    nxtiii.flyTo.set(0, 2 + (calm ? 0 : Math.sin(clock * 2.6) * 0.09), 0);

    const followsMouse = performance.now() - mouseMovedAt < 2500;
    const searching = calm ? 0 : Math.sin(clock * 1.3) * 1.5;
    nxtiii.lookAt.set(
      followsMouse ? THREE.MathUtils.clamp(mouse.x * 0.5, -1.6, 1.6) : searching,
      followsMouse ? 2 + THREE.MathUtils.clamp((mouse.y - 2) * 0.4, -0.7, 0.6) : 1.8,
      0,
    );
    nxtiii.update(STEP);
  }

  let last = 0;
  let owed = 0;
  function frame(time: number) {
    owed = Math.min(owed + (time - last) / 1000, 0.05);
    last = time;
    for (; owed >= STEP; owed -= STEP) step();
    renderer.render(scene, camera);
  }

  const sizes = new ResizeObserver(resize);
  sizes.observe(section);
  renderer.setAnimationLoop(frame);

  return () => {
    removeEventListener("pointermove", onMove);
    sizes.disconnect();
    renderer.setAnimationLoop(null);
    dispose();
  };
}
