import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PointerLockControls, Sky } from "@react-three/drei";
import * as THREE from "three";
import FBXModel from "./components/FBXModel";
import FirstPersonMovement from "./components/FirstPersonMovement";
import FlyMovement from "./components/FlyMovement";

export default function App() {
  const [mode, setMode] = useState("orbit");
  const [modelUrl, setModelUrl] = useState(null);
  const [urlInput, setUrlInput] = useState("");

  // Your repository base URL - change this to your repo
  const BASE_REPO_URL = "https://raw.githubusercontent.com/MitaySim/ModelFBX_Test/main/";

  const btnStyle = (active) => ({
    padding: "10px 16px",
    background: active ? "#ff6600" : "#333",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  });

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setModelUrl(url);
    }
  };

  // Handle URL load
  const handleLoadUrl = () => {
    if (urlInput.trim()) {
      const fullUrl = BASE_REPO_URL + urlInput.trim();
      setModelUrl(fullUrl);
    }
  };

  // Clear scene
  const handleClearScene = () => {
    setModelUrl(null);
    setUrlInput("");
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      {/* UI Buttons */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 1,
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          maxWidth: "600px",
        }}
      >
        <button onClick={() => setMode("orbit")} style={btnStyle(mode === "orbit")}>
          Orbit
        </button>
        <button onClick={() => setMode("first")} style={btnStyle(mode === "first")}>
          Fly
        </button>
        <button onClick={() => setMode("walk")} style={btnStyle(mode === "walk")}>
          Walk
        </button>

        {/* File input */}
        <input
          type="file"
          accept=".fbx"
          onChange={handleFileChange}
          style={{ color: "#fff", cursor: "pointer"}}
        />

        {/* URL input - just model name */}
        <input
          type="text"
          placeholder="Enter model name (e.g., model.fbx)"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "6px",
            border: "1px solid #555",
            background: "#222",
            color: "#fff",
            minWidth: "250px",
          }}
        />
        <button onClick={handleLoadUrl} style={btnStyle(false)}>
          Load URL
        </button>

        {/* Clear Scene Button */}
        <button 
          onClick={handleClearScene} 
          style={{
            ...btnStyle(false),
            background: "#d32f2f"
          }}
        >
          Clear Scene
        </button>
      </div>

      {/* 3D Canvas */}
      <Canvas 
        camera={{ position: [3, 3, 3], fov: 60 }}
        /*gl={{
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          outputColorSpace: THREE.SRGBColorSpace,
        }}*/
      >
        {/* Improved lighting setup */}
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />

        {/* Load selected model */}
        <Suspense fallback={null}>
          {modelUrl && <FBXModel url={modelUrl} />}
        </Suspense>

        {/* Controls */}
        {mode === "orbit" && <OrbitControls />}
        {mode === "first" && (
          <>
            <PointerLockControls />
            <FlyMovement active={true} />
          </>
        )}
        {mode === "walk" && (
          <>
            <PointerLockControls />
            <FirstPersonMovement active={true} grounded={true} />
          </>
        )}
      </Canvas>
    </div>
  );
}