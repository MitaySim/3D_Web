import React, { useEffect, useRef } from "react";
import { OrbitControls, useThree, useFrame } from "@react-three/fiber";
import { FirstPersonControls as ThreeFirstPersonControls } from "three/examples/jsm/controls/FirstPersonControls.js";

export default function CameraControls({ mode }) {
  const { camera, gl } = useThree();
  const fpControls = useRef();

  useEffect(() => {
    if (mode === "first") {
      fpControls.current = new ThreeFirstPersonControls(camera, gl.domElement);
      fpControls.current.lookSpeed = 0.05;
      fpControls.current.movementSpeed = 10;
      fpControls.current.lookVertical = true;
      fpControls.current.constrainVertical = false;
      fpControls.current.enabled = true;
    } else {
      if (fpControls.current) {
        fpControls.current.dispose();
        fpControls.current = null;
      }
    }
  }, [mode, camera, gl]);

  useFrame((_, delta) => {
    if (mode === "first" && fpControls.current) {
      fpControls.current.update(delta);
    }
  });

  // Render OrbitControls only in orbit mode
  if (mode === "orbit") {
    const DreiOrbitControls = require("@react-three/drei").OrbitControls;
    return <DreiOrbitControls />;
  }

  return null;
}
