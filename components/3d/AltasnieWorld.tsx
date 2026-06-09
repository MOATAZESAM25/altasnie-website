"use client";

import { Canvas } from "@react-three/fiber";
import {
  Environment,
  Float,
  OrbitControls,
  PerspectiveCamera,
  Stars,
  Text,
} from "@react-three/drei";

type Zone = "materials" | "projects" | "trust" | "rfq";

interface Props {
  activeZone: Zone | null;
  onSelectZone: (zone: Zone) => void;
}

function Building({
  position,
  color,
  label,
  zone,
  onSelectZone,
}: {
  position: [number, number, number];
  color: string;
  label: string;
  zone: Zone;
  onSelectZone: (zone: Zone) => void;
}) {
  return (
    <group
      position={position}
      onClick={() => onSelectZone(zone)}
    >
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[2.2, 3, 2.2]} />
        <meshStandardMaterial
          color={color}
          metalness={0.4}
          roughness={0.35}
        />
      </mesh>

      <mesh position={[0, 3.4, 0]}>
        <coneGeometry args={[1.8, 1.2, 4]} />
        <meshStandardMaterial
          color="#d86a21"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <Text
        position={[0, 5, 0]}
        fontSize={0.35}
        color="white"
        anchorX="center"
      >
        {label}
      </Text>
    </group>
  );
}

function IndustrialFloor() {
  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.05, 0]}
      >
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial
          color="#06131d"
          roughness={0.9}
        />
      </mesh>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.01, 0]}
      >
        <ringGeometry args={[6, 6.25, 80]} />
        <meshStandardMaterial
          color="#d86a21"
          emissive="#d86a21"
          emissiveIntensity={0.4}
        />
      </mesh>
    </>
  );
}

function Containers() {
  return (
    <group position={[-8, 0, -5]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[i * 1.8, 0.5, 0]}>
          <boxGeometry args={[1.6, 1, 1]} />
          <meshStandardMaterial
            color={i % 2 ? "#d86a21" : "#0b2a3a"}
          />
        </mesh>
      ))}
    </group>
  );
}

function Crane() {
  return (
    <group position={[8, 0, -6]}>
      <mesh position={[0, 3.5, 0]}>
        <boxGeometry args={[0.2, 7, 0.2]} />
        <meshStandardMaterial color="#d86a21" />
      </mesh>

      <mesh position={[-3, 7, 0]}>
        <boxGeometry args={[6, 0.2, 0.2]} />
        <meshStandardMaterial color="#d86a21" />
      </mesh>

      <mesh position={[-5.8, 6.2, 0]}>
        <boxGeometry args={[0.08, 1.5, 0.08]} />
        <meshStandardMaterial color="white" />
      </mesh>
    </group>
  );
}

function CoreOrb() {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.6}
      floatIntensity={1}
    >
      <mesh position={[0, 5, 0]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#d86a21"
          metalness={1}
          roughness={0.15}
          emissive="#d86a21"
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

function Scene({
  onSelectZone,
}: {
  onSelectZone: (zone: Zone) => void;
}) {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 10, 16]}
        fov={50}
      />

      <ambientLight intensity={0.6} />

      <directionalLight
        position={[8, 10, 8]}
        intensity={2.5}
      />

      <pointLight
        position={[0, 5, 0]}
        intensity={4}
        color="#d86a21"
      />

      <pointLight
        position={[-5, 5, 3]}
        intensity={2}
        color="#38bdf8"
      />

      <Stars
        radius={100}
        depth={50}
        count={2000}
        factor={4}
        fade
      />

      <IndustrialFloor />
      <Containers />
      <Crane />
      <CoreOrb />

      <Building
        position={[-5, 0, 2]}
        color="#0b2a3a"
        label="MATERIALS"
        zone="materials"
        onSelectZone={onSelectZone}
      />

      <Building
        position={[5, 0, 2]}
        color="#13384d"
        label="PROJECTS"
        zone="projects"
        onSelectZone={onSelectZone}
      />

      <Building
        position={[-5, 0, -4]}
        color="#1f2937"
        label="TRUST"
        zone="trust"
        onSelectZone={onSelectZone}
      />

      <Building
        position={[5, 0, -4]}
        color="#7c2d12"
        label="RFQ"
        zone="rfq"
        onSelectZone={onSelectZone}
      />

      <Environment preset="night" />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.25}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
}

export default function AltasnieWorld({
  activeZone,
  onSelectZone,
}: Props) {
  return (
    <div className="absolute inset-0">
      <Canvas shadows>
        <Scene onSelectZone={onSelectZone} />
      </Canvas>
    </div>
  );
}