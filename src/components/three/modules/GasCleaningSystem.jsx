import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 5: GAS CLEANING & H2S BIOLOGICAL/CHEMICAL DESULFURIZATION
export default function GasCleaningSystem({ scrollProgressRef }) {
  const impurityDripRef = useRef();

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.48 || progress > 0.62) return;

    // Animate falling condensed moisture & sulfur droplets
    if (impurityDripRef.current) {
      const positions = impurityDripRef.current.geometry.attributes.position.array;
      for (let i = 0; i < 30; i++) {
        positions[i * 3 + 1] -= delta * 3.5; // Fall down
        if (positions[i * 3 + 1] < 0.5) {
          positions[i * 3 + 1] = 9.0; // Reset to top of column
        }
      }
      impurityDripRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Procedural drip positions inside the scrubber pot
  const dripPositions = React.useMemo(() => {
    const arr = new Float32Array(30 * 3);
    for (let i = 0; i < 30; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 1.8;
      arr[i * 3 + 1] = Math.random() * 8.5 + 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
    }
    return arr;
  }, []);

  // Materials
  const [stainlessSteel, darkSteel, chromePipe, pumpBlue] =
    useDisposableMaterials(() => [
      new THREE.MeshStandardMaterial({
        color: '#D8DCDA',
        metalness: 0.9,
        roughness: 0.2,
      }),
      new THREE.MeshStandardMaterial({
        color: '#262A29',
        metalness: 0.85,
        roughness: 0.35,
      }),
      new THREE.MeshStandardMaterial({
        color: '#E2E8E6',
        metalness: 0.95,
        roughness: 0.15,
      }),
      new THREE.MeshStandardMaterial({
        color: '#2563EB',
        metalness: 0.7,
        roughness: 0.35,
      }),
    ]);

  return (
    <group position={[10, 0, 4]}>
      {/* 1. Heavy Equipment Reinforced Concrete Foundation */}
      <mesh receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[14, 0.8, 12]} />
        <meshStandardMaterial color="#1E2221" roughness={0.85} />
      </mesh>

      {/* 2. Moisture Knockout Drum & Gas Chiller Unit */}
      <group position={[-4, 0.8, -2]}>
        {/* Moisture Drum Vessel */}
        <mesh castShadow receiveShadow position={[0, 3.2, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 5.2, 24]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 5.8, 0]}>
          <sphereGeometry args={[1.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Automatic Condensate Drain Trap at Bottom */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 3. Primary Biological Trickling Scrubber Column (Airshuddhi H2S Scrubber) */}
      <group position={[1, 0.8, 0]}>
        {/* Tall Column Shell */}
        <mesh castShadow receiveShadow position={[0, 8.5, 0]}>
          <cylinderGeometry args={[1.4, 1.4, 16.5, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Top Dome Cap */}
        <mesh castShadow position={[0, 16.8, 0]}>
          <sphereGeometry args={[1.4, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Circular Catwalk Platforms for Operator Maintenance */}
        {[5.5, 11, 16].map((y, idx) => (
          <group key={idx} position={[0, y, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.45, 2.3, 24]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
            {/* Safety Perimeter Handrails */}
            <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.28, 0.05, 8, 24]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
          </group>
        ))}

        {/* External Vertical Access Safety Cage Ladder */}
        <mesh position={[1.8, 8.5, 0]}>
          <boxGeometry args={[0.3, 16.5, 0.8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Falling Impurities Particle Simulation inside Scrubbing Stage */}
        <points ref={impurityDripRef} position={[0, 3, 0]}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={30}
              array={dripPositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.28}
            color="#F59E0B"
            transparent
            opacity={0.8}
          />
        </points>
      </group>

      {/* 4. Biological Recirculation Pumps */}
      <group position={[4.2, 0.8, 2.5]}>
        {/* Recirculation Pump 1 */}
        <mesh castShadow position={[0, 0.8, 0]}>
          <boxGeometry args={[1.2, 1.2, 1.6]} />
          <primitive object={pumpBlue} attach="material" />
        </mesh>
        {/* Recirculation Pipe returning biological nutrient wash to column top */}
        <mesh position={[-1.6, 8.5, -1.2]}>
          <cylinderGeometry args={[0.15, 0.15, 16, 12]} />
          <primitive object={chromePipe} attach="material" />
        </mesh>
      </group>

      {/* 5. Secondary Chemical Dry-Bed Iron-Sponge Polishing Vessel */}
      <group position={[4.5, 0.8, -3]}>
        <mesh castShadow receiveShadow position={[0, 4.2, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 7.2, 24]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 7.8, 0]}>
          <sphereGeometry args={[1.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
      </group>

      {/* Interconnecting Gas Pipe to PSA Stage */}
      <mesh position={[8, 11, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 6, 16]} rotation={[0, 0, Math.PI / 2]} />
        <primitive object={chromePipe} attach="material" />
      </mesh>
      {/* Downward drop manifold into PSA skid inlet */}
      <mesh position={[11, 7.2, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 7.6, 16]} />
        <primitive object={chromePipe} attach="material" />
      </mesh>
    </group>
  );
}
