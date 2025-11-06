import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function FirstPersonMovement({ active, grounded }) {
  const { camera, scene } = useThree();
  const velocity = useRef(new THREE.Vector3());
  const keys = useRef({});
  const raycaster = useRef(new THREE.Raycaster());

  const baseSpeed = 3;
  const sprintMultiplier = 4;
  const jumpHeight = 5;
  const gravity = 9.81;
  const capsuleHeight = 1.6;
  const capsuleRadius = 0.3;

  useEffect(() => {
    const handleKeyDown = (e) => (keys.current[e.key.toLowerCase()] = true);
    const handleKeyUp = (e) => (keys.current[e.key.toLowerCase()] = false);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((_, delta) => {
    if (!active) return;

    const speed = keys.current["shift"] ? baseSpeed * sprintMultiplier : baseSpeed;

    // Camera relative directions
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    right.y = 0;
    right.normalize();

    const moveDir = new THREE.Vector3();
    if (keys.current["w"]) moveDir.add(forward);
    if (keys.current["s"]) moveDir.add(forward.clone().negate());
    if (keys.current["a"]) moveDir.add(right.clone().negate());
    if (keys.current["d"]) moveDir.add(right);
    moveDir.normalize();
    moveDir.multiplyScalar(speed * delta);

    // Tentative new position
    const newPos = camera.position.clone();
    newPos.x += moveDir.x;
    newPos.z += moveDir.z;

    // Simple capsule collision
    let collision = false;
    for (let yOffset of [0, capsuleHeight / 2, capsuleHeight]) {
      raycaster.current.set(
        new THREE.Vector3(newPos.x, newPos.y + yOffset, newPos.z),
        new THREE.Vector3(0, 0, 0)
      );
      const intersects = raycaster.current.intersectObjects(scene.children, true);
      if (intersects.some((i) => i.distance < capsuleRadius)) {
        collision = true;
        break;
      }
    }

    if (!collision) {
      camera.position.x = newPos.x;
      camera.position.z = newPos.z;
    }

    // Gravity & jump
    if (grounded) {
      velocity.current.y -= gravity * delta;

      const downRay = new THREE.Raycaster(camera.position, new THREE.Vector3(0, -1, 0));
      const intersects = downRay.intersectObjects(scene.children, true);
      if (intersects.length > 0) {
        const distance = intersects[0].distance;
        if (distance < capsuleHeight) {
          camera.position.y = intersects[0].point.y + capsuleHeight;
          velocity.current.y = 0;

          if (keys.current[" "]) velocity.current.y = jumpHeight;
        }
      }

      camera.position.y += velocity.current.y * delta;
    }
  });

  return null;
}
