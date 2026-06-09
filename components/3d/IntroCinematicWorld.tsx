"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera, Stars } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import {
  ContainerModel,
  TowerCraneModel,
  WarehouseModel,
} from "@/components/3d/IndustrialModels";

function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  useFrame(({ clock }) => {
    if (!cameraRef.current) return;

    const t = clock.getElapsedTime();

    cameraRef.current.position.x = Math.sin(t * 0.18) * 0.6;
    cameraRef.current.position.y = 0.35 + Math.sin(t * 0.12) * 0.12;
    cameraRef.current.position.z = 8.5 + Math.cos(t * 0.15) * 0.25;

    cameraRef.current.lookAt(0, -1.2, -11);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 0.80, 10]}
      fov={45}
    />
  );
}

function IndustrialPlatform() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.05, -6.4]}>
        <planeGeometry args={[20, 12]} />
        <meshBasicMaterial color="#06131d" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.0, -6.2]}>
        <ringGeometry args={[3.4, 3.55, 96]} />
        <meshBasicMaterial color="#d86a21" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.99, -6.2]}>
        <ringGeometry args={[5.6, 5.68, 96]} />
        <meshBasicMaterial color="#334155" />
      </mesh>
    </group>
  );
}

function RealIndustrialScene() {
  return (
    <Suspense fallback={null}>
      <WarehouseModel />
      <TowerCraneModel />

      <ContainerModel
        position={[-6.5, -3.2, -10]}
        rotation={[0, 0.4, 0]}
      />

      <ContainerModel
        position={[-4.2, -3.2, -10]}
        rotation={[0, 0.4, 0]}
      />

      <ContainerModel
        position={[-5.3, -1.9, -10]}
        rotation={[0, 0.4, 0]}
      />

      <ContainerModel
        position={[5.5, -3.2, -10.5]}
        rotation={[0, -0.4, 0]}
      />

      <ContainerModel
        position={[7.8, -3.2, -10.5]}
        rotation={[0, -0.4, 0]}
      />
    </Suspense>
  );
}

function Scene() {
  return (
    <>
      <CameraRig />

      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 6, 5]} intensity={2.4} />
      <pointLight position={[0, 0.5, 1.5]} intensity={3} color="#d86a21" />
      <pointLight position={[-4, 1, 1]} intensity={1.5} color="#38bdf8" />

      <Stars radius={80} depth={40} count={1400} factor={4} fade />

      <IndustrialPlatform />
      <RealIndustrialScene />
    </>
  );
}

export default function IntroCinematicWorld() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-100">
      <Canvas gl={{ alpha: true, antialias: true }}>
        <Scene />
      </Canvas>
    </div>
  );
}