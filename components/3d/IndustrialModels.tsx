"use client";

import { Clone, useGLTF } from "@react-three/drei";

export function TowerCraneModel() {
  const { scene } = useGLTF("/models/tower-crane.glb");

  return (
    <primitive
      object={scene}
      position={[8.5, -4.2, -14]}
      scale={0.32}
      rotation={[0, -0.8, 0]}
    />
  );
}

export function ContainerModel({
  position,
  rotation = [0, 0.15, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const { scene } = useGLTF("/models/shipping-container.glb");

  return (
    <Clone
      object={scene}
      position={position}
      scale={0.55}
      rotation={rotation}
    />
  );
}

export function WarehouseModel() {
  const { scene } = useGLTF("/models/warehouse.glb");

  return (
    <primitive
      object={scene}
      position={[1.8, -3.3, -11.5]}
      scale={0.72}
      rotation={[0, -0.05, 0]}
    />
  );
}