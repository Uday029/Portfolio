"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sphere, MeshReflectorMaterial } from "@react-three/drei";
import { Suspense } from "react";
import Particles from "./Particles";

export default function Scene() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full bg-black">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Particles count={3000} />
          
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <Sphere args={[1, 100, 100]} scale={1.4}>
              <MeshDistortMaterial
                color="#222"
                speed={3}
                distort={0.3}
                radius={1}
                roughness={0}
                metalness={1}
                envMapIntensity={2}
              />
            </Sphere>
          </Float>
          
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
