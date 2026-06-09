"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  PerspectiveCamera,
  Stars,
} from "@react-three/drei";

function Warehouse() {
  return (
    <group position={[0, 0, -3]}>
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[5, 2.4, 3]} />
        <meshStandardMaterial color="#0b2a3a" metalness={0.45} roughness={0.35} />
      </mesh>

      <mesh position={[0, 2.55, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[3.2, 1.2, 4]} />
        <meshStandardMaterial color="#c75a1c" metalness={0.65} roughness={0.25} />
      </mesh>

      <mesh position={[0, 0.55, 1.55]}>
        <boxGeometry args={[1.4, 1.1, 0.12]} />
        <meshStandardMaterial color="#111111" metalness={0.4} roughness={0.3} />
      </mesh>
    </group>
  );
}

function MaterialBlocks() {
  const blocks: [number, number, number][] = [
    [-4, 0.35, 0],
    [-3.1, 0.35, 0],
    [-4, 1.05, 0],
    [3.2, 0.35, 0.6],
    [4.1, 0.35, 0.6],
    [3.2, 1.05, 0.6],
  ];

  return (
    <>
      {blocks.map((pos, index) => (
        <mesh key={index} position={pos}>
          <boxGeometry args={[0.8, 0.7, 0.8]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#d86a21" : "#b8b8b8"}
            metalness={0.25}
            roughness={0.45}
          />
        </mesh>
      ))}
    </>
  );
}

function Road() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#06131d" roughness={0.85} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, 2]}>
        <planeGeometry args={[6, 18]} />
        <meshStandardMaterial color="#111111" roughness={0.65} />
      </mesh>
    </>
  );
}

function Crane() {
  return (
    <group position={[4.5, 0, -3.8]}>
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[0.15, 5, 0.15]} />
        <meshStandardMaterial color="#d86a21" metalness={0.4} roughness={0.3} />
      </mesh>

      <mesh position={[-1.5, 5, 0]}>
        <boxGeometry args={[3, 0.12, 0.12]} />
        <meshStandardMaterial color="#d86a21" metalness={0.4} roughness={0.3} />
      </mesh>

      <mesh position={[-2.9, 4.55, 0]}>
        <boxGeometry args={[0.08, 0.9, 0.08]} />
        <meshStandardMaterial color="#f8fafc" metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}

function FloatingLogoCore() {
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh position={[0, 4.2, -1]}>
        <octahedronGeometry args={[0.9, 0]} />
        <meshStandardMaterial color="#d86a21" metalness={0.9} roughness={0.18} />
      </mesh>
    </Float>
  );
}

function WorldScene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 3.2, 6.5]} fov={48} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={2.5} />
      <pointLight position={[-3, 3, 2]} intensity={2} color="#d86a21" />
      <pointLight position={[3, 4, -2]} intensity={2} color="#0ea5e9" />

      <Stars radius={80} depth={40} count={1200} factor={4} fade />

      <Road />
      <Warehouse />
      <MaterialBlocks />
      <Crane />
      <FloatingLogoCore />

      <Environment preset="city" />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.55}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

export default function ConstructionWorld() {
  return (
    <div className="absolute inset-0 bg-[#06131d]">
      <Canvas shadows>
        <WorldScene />
      </Canvas>
    </div>
  );
}