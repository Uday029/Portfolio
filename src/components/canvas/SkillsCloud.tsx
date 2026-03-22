"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, Float, TrackballControls, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

const skills = [
  "C++", "C", "Python", "Java", "JavaScript",
  "React.js", "Next.js", "TailwindCSS", "HTML", "CSS",
  "Git", "GitHub", "VS Code", "MS Excel", "Power BI",
  "Jupyter", "AutoCAD", "ML", "SHAP", "UI/UX"
];

function Word({ children, ...props }: { children: string } & any) {
  const color = new THREE.Color();
  const fontProps = { font: '/fonts/Inter-Bold.woff', fontSize: 0.25, letterSpacing: -0.05, lineHeight: 1, 'material-toneMapped': false };
  const ref = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.quaternion.copy(state.camera.quaternion);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Text ref={ref} {...props} {...fontProps} children={children} onPointerOver={() => {}} onPointerOut={() => {}} />
    </Float>
  );
}

function Cloud({ count = 4, radius = 20 }) {
  const words = useMemo(() => {
    const temp = [];
    const spherical = new THREE.Spherical();
    const phiSpan = Math.PI / (skills.length / 2);
    const thetaSpan = (Math.PI * 2) / (skills.length / 2);
    
    for (let i = 0; i < skills.length; i++) {
        // Uniform distribution on sphere
        const phi = Math.acos(-1 + (2 * i) / skills.length);
        const theta = Math.sqrt(skills.length * Math.PI) * phi;
        const pos = new THREE.Vector3().setFromSphericalCoords(radius, phi, theta);
        temp.push([pos, skills[i]]);
    }
    return temp;
  }, [radius]);
  
  return (
    <group>
      {words.map(([pos, word], index) => (
        <Word key={index} position={pos} children={word as string} />
      ))}
    </group>
  );
}

export default function SkillsCloud() {
  return (
    <div className="h-[400px] md:h-[600px] w-full cursor-grab active:cursor-grabbing">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 35]} fov={75} />
        <fog attach="fog" args={["#000000", 0, 80]} />
        <Suspense fallback={null}>
          <group rotation={[10, 10, 10]}>
            <Cloud radius={20} />
          </group>
        </Suspense>
        <TrackballControls noPan noZoom rotateSpeed={2} />
      </Canvas>
    </div>
  );
}

import { Suspense } from "react";
