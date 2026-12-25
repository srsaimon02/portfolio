import * as CANNON from "cannon-es";

export const STEP = 1 / 120;
export const LOOSE = 1;
export const WALL = 2;
export const PLACED = 4;
export const ROBOT = 8;

export function createPhysics() {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -14, 0) });
  world.defaultContactMaterial.friction = 0.4;
  world.defaultContactMaterial.restitution = 0.25;

  function addWall(rotateX: number, rotateY: number, z = 0) {
    const wall = new CANNON.Body({
      type: CANNON.Body.STATIC,
      shape: new CANNON.Plane(),
      collisionFilterGroup: WALL,
    });
    wall.quaternion.setFromEuler(rotateX, rotateY, 0);
    wall.position.z = z;
    world.addBody(wall);
    return wall;
  }

  addWall(-Math.PI / 2, 0);
  addWall(0, 0, -2.2);
  addWall(0, Math.PI, 2.2);
  const leftWall = addWall(0, Math.PI / 2);
  const rightWall = addWall(0, -Math.PI / 2);

  function setEdges(left: number, right: number) {
    leftWall.position.x = left;
    rightWall.position.x = right;
  }

  return { world, setEdges };
}
