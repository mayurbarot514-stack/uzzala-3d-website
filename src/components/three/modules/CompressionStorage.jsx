import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 7: MULTI-STAGE COMPRESSION (250 BAR) & HIGH-PRESSURE HORTONSPHERE STORAGE
export default function CompressionStorage({ scrollProgressRef }) {
  const compressorFlywheelRef = useRef();

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.68 || progress > 0.82) return;

    // Fast flywheel rotation of reciprocating compressor
    if (compressorFlywheelRef.current) {
      compressorFlywheelRef.current.rotation.z += delta * 6;
    }
  });

  // Materials
  const [stainlessSteel, darkSteel, compressorGreen, highPressureRed] =
    useDisposableMaterials(() => [
      new THREE.MeshStandardMaterial({
        color: '#D8DCDA',
        metalness: 0.92,
        roughness: 0.18,
      }),
      new THREE.MeshStandardMaterial({
        color: '#262A29',
        metalness: 0.85,
        roughness: 0.35,
      }),
      new THREE.MeshStandardMaterial({
        color: '#234E35',
        metalness: 0.7,
        roughness: 0.3,
      }),
      new THREE.MeshStandardMaterial({
        color: '#B91C1C',
        metalness: 0.4,
        roughness: 0.4,
      }),
    ]);

  return (
    <group position={[40, 0, 0]}>
      {/* 1. Heavy Reciprocating Multi-Stage Compressor House */}
      <group position={[-5, 0, 0]}>
        {/* Concrete Compressor Plinth */}
        <mesh receiveShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[7, 0.8, 6]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Acoustic Soundproof Enclosure Body */}
        <mesh castShadow position={[0, 2.8, 0]}>
          <boxGeometry args={[6, 4, 4.8]} />
          <primitive object={compressorGreen} attach="material" />
        </mesh>

        {/* External Intercooler Heat Exchanger & Fan Grid */}
        <mesh position={[0, 4.9, 0]}>
          <boxGeometry args={[4.5, 0.6, 3.6]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* High-Speed Rotating Compressor Flywheel (Visible on side) */}
        <group ref={compressorFlywheelRef} position={[2.2, 2.5, 2.4]}>
          <mesh>
            <torusGeometry args={[1.2, 0.15, 12, 24]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 2.3, 8]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        </group>

        {/* High-Pressure Pulsation Dampener Bottles */}
        {[-1.5, 1.5].map((z, idx) => (
          <mesh key={idx} position={[-2.8, 2.5, z]}>
            <cylinderGeometry args={[0.3, 0.3, 2.4, 16]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        ))}
      </group>

      {/* 2. HIGH-PRESSURE 250 BAR SPHERICAL STORAGE TANK (HORTONSPHERE) */}
      <group position={[7, 0, 0]}>
        {/* Central Pressure Sphere (10.5m Diameter) */}
        <group position={[0, 8.5, 0]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[5.25, 40, 28]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>

          {/* Equator Structural Reinforcement Girdle */}
          <mesh>
            <torusGeometry args={[5.32, 0.16, 16, 40]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>

          {/* High-Pressure Warning Stripe Band */}
          <mesh>
            <torusGeometry args={[5.33, 0.08, 12, 40]} />
            <primitive object={highPressureRed} attach="material" />
          </mesh>

          {/* Cross-Braced Steel Tubular Support Legs */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3].map(
            (angle, idx) => {
              const x = Math.cos(angle) * 4.6;
              const z = Math.sin(angle) * 4.6;
              return (
                <mesh key={idx} position={[x, -4.5, z]} rotation={[0, -angle, 0.08]}>
                  <cylinderGeometry args={[0.26, 0.32, 9, 14]} />
                  <primitive object={darkSteel} attach="material" />
                </mesh>
              );
            }
          )}

          {/* Top Safety Relief Valve (SRV) Assembly */}
          <mesh position={[0, 5.6, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 1.2, 12]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        </group>
      </group>

      {/* 3. 250 BAR High-Pressure Stainless Pipe connecting compressor to sphere */}
      <mesh position={[1, 6.5, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.18, 0.18, 6.2, 16]} />
        <primitive object={stainlessSteel} attach="material" />
      </mesh>

      {/* 4. High-Pressure 250 BAR Bio-CBG Pipeline to Dispenser & Tube Trailer Bay */}
      <group position={[7, 1.5, 0]}>
        {/* Pipe extending along Z towards dispatch bay */}
        <mesh position={[4, 0.4, -6]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 12, 16]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* High-Pressure warning yellow markers */}
        {[-3, -8].map((zPos, i) => (
          <mesh key={i} position={[4, 0.4, zPos]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.18, 0.04, 8, 16]} />
            <meshStandardMaterial color="#EAB308" roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
