'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Camera positions for each customizable part
const CAMERA_TARGETS: Record<string, { position: [number, number, number]; lookAt: [number, number, number] }> = {
  'Body Panels': {
    position: [3, 1.8, 3],
    lookAt: [0, 0.6, 0],
  },
  'Seat': {
    position: [1.5, 2.5, 2.5],
    lookAt: [0, 1.1, -0.2],
  },
};

// ---- Procedural Scooter Model ----
function ScooterModel({ partColors }: { partColors: Record<string, string> }) {
  const groupRef = useRef<THREE.Group>(null);

  const bodyColor = useMemo(() => new THREE.Color(partColors['Body Panels'] || '#1a1a2e'), [partColors]);
  const seatColor = useMemo(() => new THREE.Color(partColors['Seat'] || '#2d2d2d'), [partColors]);

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0, -Math.PI / 6, 0]}>
      {/* ---- BODY / FRAME ---- */}
      {/* Main body shell */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[0.6, 0.5, 1.8]} />
        <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Front fairing (upper body) */}
      <mesh position={[0, 1.0, 0.6]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.7]} />
        <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Front fairing (angled top) */}
      <mesh position={[0, 1.3, 0.75]} rotation={[0.4, 0, 0]} castShadow>
        <boxGeometry args={[0.45, 0.3, 0.5]} />
        <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Handlebar stem */}
      <mesh position={[0, 1.55, 0.65]} castShadow>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Handlebar */}
      <mesh position={[0, 1.75, 0.65]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.9, 8]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Left grip */}
      <mesh position={[-0.45, 1.75, 0.65]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.12, 8]} />
        <meshStandardMaterial color="#333333" roughness={0.8} />
      </mesh>

      {/* Right grip */}
      <mesh position={[0.45, 1.75, 0.65]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.12, 8]} />
        <meshStandardMaterial color="#333333" roughness={0.8} />
      </mesh>

      {/* Headlight */}
      <mesh position={[0, 1.35, 1.0]} castShadow>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.3} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Headlight ring */}
      <mesh position={[0, 1.35, 1.02]}>
        <torusGeometry args={[0.13, 0.015, 8, 24]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* ---- SEAT ---- */}
      <mesh position={[0, 1.1, -0.3]} castShadow>
        <boxGeometry args={[0.45, 0.12, 0.9]} />
        <meshStandardMaterial color={seatColor} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Seat back rise */}
      <mesh position={[0, 1.15, -0.7]} rotation={[-0.3, 0, 0]} castShadow>
        <boxGeometry args={[0.42, 0.12, 0.25]} />
        <meshStandardMaterial color={seatColor} roughness={0.7} metalness={0.1} />
      </mesh>

      {/* ---- FOOT PLATFORM ---- */}
      <mesh position={[0, 0.38, 0.15]} castShadow>
        <boxGeometry args={[0.55, 0.06, 0.7]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} metalness={0.3} />
      </mesh>

      {/* ---- REAR SECTION ---- */}
      {/* Rear body panel */}
      <mesh position={[0, 0.75, -0.85]} castShadow>
        <boxGeometry args={[0.45, 0.35, 0.35]} />
        <meshStandardMaterial color={bodyColor} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Tail light */}
      <mesh position={[0, 0.85, -1.03]}>
        <boxGeometry args={[0.3, 0.06, 0.02]} />
        <meshStandardMaterial color="#ff1a1a" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>

      {/* ---- FRONT WHEEL ---- */}
      <group position={[0, 0.28, 0.85]}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.28, 0.08, 16, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
        {/* Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.2, 0.2, 0.06, 16]} />
          <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Axle */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Front fork left */}
        <mesh position={[-0.08, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.03, 0.8, 8]} />
          <meshStandardMaterial color="#555555" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Front fork right */}
        <mesh position={[0.08, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.025, 0.03, 0.8, 8]} />
          <meshStandardMaterial color="#555555" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Disc brake */}
        <mesh position={[0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.17, 0.17, 0.01, 24]} />
          <meshStandardMaterial color="#cccccc" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* ---- REAR WHEEL ---- */}
      <group position={[0, 0.25, -0.75]}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.25, 0.09, 16, 32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
        {/* Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
          <meshStandardMaterial color="#444444" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Axle */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.15, 8]} />
          <meshStandardMaterial color="#333333" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* ---- SUSPENSION ---- */}
      {/* Rear suspension */}
      <mesh position={[0.15, 0.6, -0.55]} rotation={[0.4, 0, 0.15]} castShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
        <meshStandardMaterial color="#FFD700" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Suspension spring */}
      <mesh position={[0.15, 0.6, -0.55]} rotation={[0.4, 0, 0.15]}>
        <torusGeometry args={[0.035, 0.008, 8, 8]} />
        <meshStandardMaterial color="#FFD700" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* ---- EXHAUST ---- */}
      <mesh position={[0.25, 0.35, -0.65]} rotation={[0.1, 0, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 0.4, 12]} />
        <meshStandardMaterial color="#888888" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.25, 0.35, -0.88]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* ---- KICKSTAND ---- */}
      <mesh position={[0.1, 0.08, -0.15]} rotation={[0, 0, 0.25]}>
        <cylinderGeometry args={[0.015, 0.015, 0.35, 6]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* ---- SIDE PANEL ACCENT ---- */}
      <mesh position={[0.31, 0.7, 0.05]}>
        <boxGeometry args={[0.01, 0.25, 0.6]} />
        <meshStandardMaterial color="#FFD700" metalness={0.5} roughness={0.4} emissive="#FFD700" emissiveIntensity={0.1} />
      </mesh>
      <mesh position={[-0.31, 0.7, 0.05]}>
        <boxGeometry args={[0.01, 0.25, 0.6]} />
        <meshStandardMaterial color="#FFD700" metalness={0.5} roughness={0.4} emissive="#FFD700" emissiveIntensity={0.1} />
      </mesh>
    </group>
  );
}

// ---- Camera Controller ----
function CameraController({ selectedPart }: { selectedPart: string }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const targetPos = useRef(new THREE.Vector3(3, 1.8, 3));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.6, 0));

  useEffect(() => {
    const target = CAMERA_TARGETS[selectedPart];
    if (target) {
      targetPos.current.set(...target.position);
      targetLookAt.current.set(...target.lookAt);
    }
  }, [selectedPart]);

  useFrame(() => {
    // Smoothly lerp camera position
    camera.position.lerp(targetPos.current, 0.03);

    if (controlsRef.current) {
      controlsRef.current.target.lerp(targetLookAt.current, 0.03);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={2}
      maxDistance={8}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.2}
      dampingFactor={0.05}
      enableDamping
    />
  );
}

// ---- Main Exported Component ----
interface ScooterViewerProps {
  partColors: Record<string, string>;
  selectedPart: string;
}

export default function ScooterViewer({ partColors, selectedPart }: ScooterViewerProps) {
  return (
    <Canvas
      className="viewer-canvas"
      shadows
      camera={{ position: [3, 1.8, 3], fov: 45 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
    >
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={20}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />
      <directionalLight position={[-3, 3, -3]} intensity={0.4} />
      <pointLight position={[0, 3, 0]} intensity={0.5} />

      {/* Scooter */}
      <ScooterModel partColors={partColors} />

      {/* Ground shadow */}
      <ContactShadows
        position={[0, -0.01, 0]}
        opacity={0.6}
        scale={10}
        blur={2.5}
        far={4}
        color="#000000"
      />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Environment */}
      <Environment preset="city" />

      {/* Camera control */}
      <CameraController selectedPart={selectedPart} />
    </Canvas>
  );
}
