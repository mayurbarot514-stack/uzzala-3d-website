import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 2: PRE-PROCESSING MACHINERY (SHREDDER, CONVEYORS, SLURRY MIXER)
export default function PreProcessingFacility({ scrollProgressRef }) {
  const shredderRotorRef = useRef();
  const mixerAgitatorRef = useRef();
  const materialFlowRef = useRef();

  useFrame((state, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.18 || progress > 0.33) return;

    // Rotate industrial shredder shafts
    if (shredderRotorRef.current) {
      shredderRotorRef.current.rotation.x += delta * 4;
    }
    // Rotate slurry tank mixer
    if (mixerAgitatorRef.current) {
      mixerAgitatorRef.current.rotation.y += delta * 2.5;
    }
    // Animate biomass moving along conveyor
    if (materialFlowRef.current) {
      materialFlowRef.current.position.x = ((state.clock.elapsedTime * 2.5) % 12) - 6;
    }
  });

  // Materials
  const [machineGreen, darkSteel, rubberBelt, strawYellow, slurryBrown, stainlessSteel] =
    useDisposableMaterials(() => [
      new THREE.MeshStandardMaterial({ color: '#2B4A34', metalness: 0.65, roughness: 0.35 }),
      new THREE.MeshStandardMaterial({ color: '#222524', metalness: 0.85, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ color: '#151716', roughness: 0.95 }),
      new THREE.MeshStandardMaterial({ color: '#9E7E45', roughness: 0.9 }),
      new THREE.MeshStandardMaterial({ color: '#3E3129', roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: '#CBD5E1', metalness: 0.9, roughness: 0.2 }),
    ]);

  return (
    <group position={[-34, 0, -10]}>
      {/* 1. Inclined Intake Conveyor Belt from Reception Pit */}
      <group position={[-8, 3.2, -4]} rotation={[0.2, 0.4, 0.32]}>
        {/* Conveyor Bed Frame */}
        <mesh castShadow>
          <boxGeometry args={[14, 0.4, 1.8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
        {/* Continuous Rubber Belt */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[13.8, 0.08, 1.5]} />
          <primitive object={rubberBelt} attach="material" />
        </mesh>
        {/* Moving Feedstock Particles along conveyor */}
        <group ref={materialFlowRef}>
          {[-2, -1, 0, 1, 2].map((offset, i) => (
            <mesh key={i} position={[offset * 1.8, 0.4, 0]}>
              <boxGeometry args={[0.8, 0.3, 1.0]} />
              <primitive object={strawYellow} attach="material" />
            </mesh>
          ))}
        </group>
        {/* Support Steel Stanchions */}
        <mesh position={[-4, -2.2, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 4.2, 8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 2. Heavy-Duty Industrial Biomass Shredder House */}
      <group position={[2, 0, -2]}>
        {/* Structural Elevated Foundation */}
        <mesh castShadow position={[0, 2.5, 0]}>
          <boxGeometry args={[6, 5, 5]} />
          <primitive object={machineGreen} attach="material" />
        </mesh>

        {/* Shredder Upper Infeed Chute */}
        <mesh castShadow position={[0, 5.8, 0]}>
          <cylinderGeometry args={[1.8, 1.2, 1.8, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Dual Rotating Counter-Rotating Cutter Blades (Visible Through Grille) */}
        <group ref={shredderRotorRef} position={[0, 4.2, 0]}>
          {[-1, 0, 1].map((x, i) => (
            <mesh key={i} position={[x * 0.8, 0, 0]}>
              <boxGeometry args={[0.2, 1.4, 1.4]} />
              <primitive object={stainlessSteel} attach="material" />
            </mesh>
          ))}
        </group>

        {/* Electric Heavy-Duty Drive Motor */}
        <mesh castShadow position={[3.6, 3.2, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.8, 0.8, 1.8, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 3. Hydro-Cyclonic Slurry Preparation & Blending Tank */}
      <group position={[8, 0, 4]}>
        {/* Cylindrical Slurry Mixing Vat */}
        <mesh castShadow receiveShadow position={[0, 3.5, 0]}>
          <cylinderGeometry args={[3.2, 3.2, 7, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Top Motor Housing */}
        <mesh castShadow position={[0, 7.6, 0]}>
          <cylinderGeometry args={[0.8, 0.9, 1.4, 16]} />
          <primitive object={machineGreen} attach="material" />
        </mesh>

        {/* Vertical Agitator Shaft & Pitched Mixing Impeller */}
        <group ref={mixerAgitatorRef} position={[0, 4, 0]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.12, 6.5, 12]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh position={[0, -2, 0]}>
            <boxGeometry args={[4.5, 0.2, 0.5]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[4.5, 0.2, 0.5]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        </group>

        {/* Inspection Platform & Catwalk with Safety Handrails */}
        <group position={[0, 6.8, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[3.3, 4.4, 24]} />
            <meshStandardMaterial color="#334155" side={THREE.DoubleSide} metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Outer Perimeter Handrail */}
          <mesh position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[4.38, 0.04, 8, 24]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          {/* Vertical Handrail Stanchions */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3].map((angle, idx) => (
            <mesh key={idx} position={[Math.cos(angle) * 4.38, 0.35, Math.sin(angle) * 4.38]}>
              <cylinderGeometry args={[0.03, 0.03, 0.7, 8]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
          ))}
        </group>

        {/* Industrial Access Ladder from Ground to Catwalk */}
        <group position={[3.6, 3.4, 0]}>
          <mesh position={[-0.2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 6.8, 8]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh position={[0.2, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 6.8, 8]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          {/* Ladder Rungs */}
          {[-2.5, -1.8, -1.1, -0.4, 0.3, 1.0, 1.7, 2.4, 3.1].map((yRung, idx) => (
            <mesh key={idx} position={[0, yRung, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
          ))}
        </group>
      </group>

      {/* 4. Positive Displacement Slurry Feed Pump Skid */}
      <group position={[13, 0, 4]}>
        {/* Pump Skid Bed */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[3.5, 0.8, 2.2]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
        {/* Progressive Cavity Pump Body */}
        <mesh castShadow position={[0, 1.1, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.45, 0.45, 2.8, 16]} />
          <primitive object={machineGreen} attach="material" />
        </mesh>
        {/* High-Pressure Slurry Discharge Pipe Leading Directly into Digester */}
        <mesh position={[2.5, 2.2, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 4.5, 16]} rotation={[0, 0, -0.6]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Continuous Slurry Infeed Pipe extending directly into Digester Shell at [-14, 0, 2] */}
        <mesh position={[7.5, 3.6, -1]} rotation={[0, 0.3, -Math.PI / 2]}>
          <cylinderGeometry args={[0.26, 0.26, 7.5, 16]} />
          <meshStandardMaterial color="#4A5568" metalness={0.88} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
