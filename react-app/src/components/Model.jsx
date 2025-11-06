import React from "react";
import { Canvas } from "@react-three/fiber";

export default function App() {
  return (
    <Canvas camera={{ position: [3, 3, 3] }} style={{ width: "100vw", height: "100vh" }}>
      {/* Light */}
      
      {/* Cube */}
      <mesh rotation={[0.4, 0.2, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </Canvas>
  );
}
