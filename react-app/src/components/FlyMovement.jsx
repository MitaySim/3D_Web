import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function FlyMovement({ active }) {
  const { camera } = useThree();
  const keys = useRef({});
  const speed = 5;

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

    const moveDir = new THREE.Vector3();
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);

    // Horizontal movement
    if (keys.current["w"]) moveDir.add(forward);
    if (keys.current["s"]) moveDir.add(forward.clone().negate());
    if (keys.current["a"]) moveDir.add(right.clone().negate());
    if (keys.current["d"]) moveDir.add(right);

    // Vertical movement
    if (keys.current[" "]) moveDir.y += 1; // Space = up
    if (keys.current["control"]) moveDir.y -= 1; // Ctrl = down

    moveDir.normalize();
    moveDir.multiplyScalar(speed * delta);

    camera.position.add(moveDir);
  });

  return null;
}
