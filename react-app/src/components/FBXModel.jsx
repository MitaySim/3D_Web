import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLoader } from "@react-three/fiber";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader";

export default function FBXModel({ url }) {
  const fbx = useLoader(FBXLoader, url);
  const ref = useRef();

  useEffect(() => {
    if (ref.current) {
      // Optional: scale and position the model
      ref.current.scale.set(0.05, 0.05, 0.05);
      ref.current.position.set(0, 0, 0);

      // Fix material properties
      /*ref.current.traverse((child) => {
        if (child.isMesh) {
          if (child.material) {
            // Check if it's a very dark material
            const isDark = child.material.color && 
                          (child.material.color.r < 0.3 && 
                           child.material.color.g < 0.3 && 
                           child.material.color.b < 0.3);
            
            if (isDark) {
              // Lighten dark materials slightly
              child.material.color.multiplyScalar(0.1);
            }
            
            // Make all materials more responsive to light
            child.material.metalness = 0;
            child.material.roughness = 0.7;
            
            // Fix texture color space
            if (child.material.map) {
              child.material.map.colorSpace = THREE.SRGBColorSpace;
            }
            
            child.material.needsUpdate = true;
          }
        }
      });*/
    }
  }, [fbx]);

  return <primitive ref={ref} object={fbx} />;
}