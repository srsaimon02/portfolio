import { createLogo } from "./logo";
import { createStage } from "./stage";

export function createHeroScene(section: HTMLElement, spot: HTMLElement) {
  const { renderer, scene, camera, resize, dispose } = createStage(section, spot);

  const logo = createLogo();
  logo.position.set(1.3, 1.72, 0);
  scene.add(logo);

  const observer = new ResizeObserver(() => {
    resize();
    renderer.render(scene, camera);
  });
  observer.observe(section);

  return () => {
    observer.disconnect();
    dispose();
  };
}
