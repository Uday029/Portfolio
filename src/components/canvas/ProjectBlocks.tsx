"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, RoundedBox, PerspectiveCamera, Environment, Text } from "@react-three/drei";
import * as THREE from "three";

function ProjectBlock({ position, color, title, ...props }: any) {
  const mesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = Math.cos(t / 4) / 8;
      mesh.current.rotation.y = Math.sin(t / 4) / 8;
      mesh.current.rotation.z = Math.sin(t / 1.5) / 20;
      mesh.current.position.y = position[1] + Math.sin(t / 1.5) / 10;
    }
  });

  return (
    <group position={position} {...props}>
      <RoundedBox ref={mesh} args={[3, 2, 0.5]} radius={0.1} smoothness={4}>
        <MeshDistortMaterial
          color={color}
          speed={2}
          distort={0.2}
          roughness={0}
          metalness={0.8}
          envMapIntensity={1}
        />
      </RoundedBox>
      <Text
        position={[0, 0, 0.3]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
      >
        {title}
      </Text>
    </group>
  );
}

export default function ProjectBlocks() {
  return (
    <div className="h-[300px] md:h-[500px] w-full">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Suspense fallback={null}>
          <ProjectBlock position={[-3.5, 0, 0]} color="#1d1d1f" title="Outcome Prediction" />
          <ProjectBlock position={[0, 0.5, 1]} color="#2d2d2f" title="Bank Management" />
          <ProjectBlock position={[3.5, 0, 0]} color="#1d1d1f" title="E-commerce" />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { Suspense } from "react";
