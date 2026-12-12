import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 9: DIGESTATE SEPARATION & BIO-FERTILIZER SUB-PRODUCT STREAM (FOM & LFOM)
export default function DigestateFertilizerStream({ scrollProgressRef }) {
  const screwAugerRef = useRef();

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.88 || progress > 1) return;

    // Rotate screw press auger shaft
    if (screwAugerRef.current) {
      screwAugerRef.current.rotation.x += delta * 3;
    }
  });

  // Materials
  const [darkSteel, stainlessSteel, compostBrown, concretePad, tankBlue] =
    useDisposableMaterials(() => [
      new THREE.MeshStandardMaterial({ color: '#262A29', metalness: 0.85, roughness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: '#CBD5E1', metalness: 0.9, roughness: 0.2 }),
      new THREE.MeshStandardMaterial({ color: '#3A2E26', roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ color: '#1E2221', roughness: 0.85 }),
      new THREE.MeshStandardMaterial({ color: '#1E40AF', metalness: 0.6, roughness: 0.35 }),
    ]);

  return (
    <group position={[-16, 0, 20]}>
      {/* Heavy-duty Digestate Slurry Infeed Pipe directly from base of Digester Tank [-14, 0, 2] */}
      <mesh position={[2, 1.2, -10]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.32, 0.32, 12, 16]} />
        <meshStandardMaterial color="#4A3B32" roughness={0.7} metalness={0.4} />
      </mesh>
      {/* Secondary Slurry Transfer Valve */}
      <mesh position={[2, 1.2, -4]}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <primitive object={darkSteel} attach="material" />
      </mesh>

      {/* 1. Heavy Reinforced Concrete Separation Pad */}
      <mesh receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[16, 0.8, 12]} />
        <primitive object={concretePad} attach="material" />
      </mesh>

      {/* 2. Industrial Screw-Press Decanter Centrifuge Separator */}
      <group position={[-4, 0.8, 0]}>
        {/* Support Steel Stillage Frame */}
        <mesh position={[0, 1.8, 0]}>
          <boxGeometry args={[4.2, 3.6, 2.2]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Cylindrical Separator Screen Barrel */}
        <mesh castShadow position={[0, 3.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.7, 0.7, 4.4, 20]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Rotating Internal Extrusion Screw Auger */}
        <group ref={screwAugerRef} position={[0, 3.8, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.15, 0.15, 4.2, 12]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        </group>

        {/* Drive Motor Gearbox */}
        <mesh castShadow position={[2.6, 3.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 1.0, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 3. Solid Fraction: Fermented Organic Manure (FOM) Storage Bay */}
      <group position={[4, 0.8, -2]}>
        {/* Concrete Three-Sided Bunker Bay */}
        <mesh castShadow position={[0, 1.2, -2.4]}>
          <boxGeometry args={[5, 2.4, 0.4]} />
          <primitive object={concretePad} attach="material" />
        </mesh>
        <mesh castShadow position={[2.4, 1.2, 0]}>
          <boxGeometry args={[0.4, 2.4, 4.8]} />
          <primitive object={concretePad} attach="material" />
        </mesh>

        {/* High-Nutrient Organic Manure (FOM) Compost Heap */}
        <mesh castShadow receiveShadow position={[0, 1.0, 0]}>
          <coneGeometry args={[2.2, 2.0, 14]} />
          <primitive object={compostBrown} attach="material" />
        </mesh>
      </group>

      {/* 4. Liquid Fraction: Liquid FOM (LFOM) Fertilizer Storage Tank */}
      <group position={[4, 0.8, 3.2]}>
        <mesh castShadow receiveShadow position={[0, 2.8, 0]}>
          <cylinderGeometry args={[2.2, 2.2, 5.6, 24]} />
          <primitive object={tankBlue} attach="material" />
        </mesh>
        {/* Overhead Tanker Loading Arm */}
        <mesh position={[0, 5.8, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 2.5, 12]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh position={[1.2, 7.0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 2.4, 12]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
