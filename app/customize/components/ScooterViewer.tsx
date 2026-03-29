'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment, useGLTF } from '@react-three/drei';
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
  'Wheels': {
    position: [2.5, 0.5, 2.5],
    lookAt: [0, 0.3, 0.5],
  },
};

// ---- Custom GLTF Scooter Model ----
function ScooterModel({ partConfigs }: { partConfigs: Record<string, any> }) {
  const { scene, materials } = useGLTF('/scooterModel/scene.gltf') as any;
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child: any) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  useEffect(() => {
    if (materials) {
      if (materials.Moto_Pintura && partConfigs['Body Panels']) {
        const conf = partConfigs['Body Panels'];
        materials.Moto_Pintura.color.set(conf.color);
        if (conf.roughness !== undefined) materials.Moto_Pintura.roughness = conf.roughness;
        if (conf.metalness !== undefined) materials.Moto_Pintura.metalness = conf.metalness;
      }
      if (materials.Moto_Couro && partConfigs['Seat']) {
        const conf = partConfigs['Seat'];
        materials.Moto_Couro.color.set(conf.color);
        if (conf.roughness !== undefined) materials.Moto_Couro.roughness = conf.roughness;
        if (conf.metalness !== undefined) materials.Moto_Couro.metalness = conf.metalness;
      }
      if (materials.Moto_Roda_1 && partConfigs['Wheels']) {
        const conf = partConfigs['Wheels'];
        materials.Moto_Roda_1.color.set(conf.color);
        if (conf.roughness !== undefined) materials.Moto_Roda_1.roughness = conf.roughness;
        if (conf.metalness !== undefined) materials.Moto_Roda_1.metalness = conf.metalness;
      }
    }
  }, [partConfigs, materials]);

  return (
    <group position={[0, 0.6, 0]} rotation={[0, -Math.PI / 6, 0]} scale={[0.8, 0.8, 0.8]}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload('/scooterModel/scene.gltf');

// ---- Camera Controller ----
function CameraController({ selectedPart }: { selectedPart: string }) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const targetPos = useRef(new THREE.Vector3(3, 1.8, 3));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.6, 0));
  const isAnimating = useRef(false);

  useEffect(() => {
    const target = CAMERA_TARGETS[selectedPart];
    if (target) {
      targetPos.current.set(...target.position);
      targetLookAt.current.set(...target.lookAt);
      isAnimating.current = true;
      
      // Auto-unlock camera after 1.2s to guarantee the user can drag it even if lerp asymptotes
      const timer = setTimeout(() => {
        isAnimating.current = false;
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [selectedPart]);

  useFrame(() => {
    if (!isAnimating.current || !controlsRef.current) return;

    // Smoothly lerp camera position & lookAt target
    camera.position.lerp(targetPos.current, 0.05);
    controlsRef.current.target.lerp(targetLookAt.current, 0.05);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom={true}
      minDistance={1.5}
      maxDistance={20}
      minPolarAngle={0} 
      maxPolarAngle={Math.PI / 2 + 0.1}
      dampingFactor={0.05}
      enableDamping
      // Immediate unlock on user interaction
      onStart={() => { isAnimating.current = false; }} 
    />
  );
}

// ---- Main Exported Component ----
interface ScooterViewerProps {
  partConfigs: Record<string, any>;
  selectedPart: string;
}

export default function ScooterViewer({ partConfigs, selectedPart }: ScooterViewerProps) {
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
      <ScooterModel partConfigs={partConfigs} />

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
