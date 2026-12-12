import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 6: BIOGAS UPGRADING (TWIN-TOWER PSA WITH CMS 3K & MEMBRANE SEPARATION)
export default function BiogasUpgradingPSA({ scrollProgressRef }) {
  const co2VentParticlesRef = useRef();

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.58 || progress > 0.72) return;

    // Animate CO2 tail-gas vented overhead from regeneration tower
    if (co2VentParticlesRef.current) {
      const positions = co2VentParticlesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < 25; i++) {
        positions[i * 3 + 1] += delta * 4; // Vent upwards
        if (positions[i * 3 + 1] > 20) {
          positions[i * 3 + 1] = 16.5; // Reset to vent stack
        }
      }
      co2VentParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const co2Positions = React.useMemo(() => {
    const arr = new Float32Array(25 * 3);
    for (let i = 0; i < 25; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 0.8;
      arr[i * 3 + 1] = Math.random() * 3.5 + 16.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    }
    return arr;
  }, []);

  // Materials
  const [stainlessSteel, darkSteel, chromePipe, actuatorBlue] =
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
        color: '#E2E8E6',
        metalness: 0.95,
        roughness: 0.12,
      }),
      new THREE.MeshStandardMaterial({
        color: '#1D4ED8',
        metalness: 0.6,
        roughness: 0.3,
      }),
    ]);

  return (
    <group position={[24, 0, 0]}>
      {/* 1. Heavy Skid Platform Bed */}
      <mesh receiveShadow position={[0, 0.4, 0]}>
        <boxGeometry args={[16, 0.8, 10]} />
        <primitive object={darkSteel} attach="material" />
      </mesh>

      {/* 2. AIRSHUDDHI TWIN-TOWER PSA ADSORPTION VESSELS (CMS 3K ADSORBENT) */}
      {/* Tower A (Adsorption Phase: Methane Concentrated) */}
      <group position={[-3.5, 0.8, 0]}>
        {/* Main Pressure Vessel Column */}
        <mesh castShadow receiveShadow position={[0, 7.5, 0]}>
          <cylinderGeometry args={[1.8, 1.8, 13.5, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Top Hemispherical Head */}
        <mesh castShadow position={[0, 14.3, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Bottom Hemispherical Head */}
        <mesh castShadow position={[0, 0.7, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
      </group>

      {/* Tower B (Regeneration / Vacuum Desorption Phase: CO2 Released) */}
      <group position={[3.5, 0.8, 0]}>
        {/* Main Pressure Vessel Column */}
        <mesh castShadow receiveShadow position={[0, 7.5, 0]}>
          <cylinderGeometry args={[1.8, 1.8, 13.5, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Top Hemispherical Head */}
        <mesh castShadow position={[0, 14.3, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        {/* Bottom Hemispherical Head */}
        <mesh castShadow position={[0, 0.7, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
      </group>

      {/* 3. Automatic Pneumatic Changeover Manifold & Actuator Valves */}
      {/* Lower Feed & Desorption Manifold */}
      <mesh position={[0, 3.2, 1.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 7.4, 16]} />
        <primitive object={chromePipe} attach="material" />
      </mesh>
      {/* Upper Pure Gas Manifold */}
      <mesh position={[0, 12.5, 1.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 7.4, 16]} />
        <primitive object={chromePipe} attach="material" />
      </mesh>

      {/* Pneumatic Angle-Seat Actuator Valves */}
      {[-3.5, -1.2, 1.2, 3.5].map((x, idx) => (
        <group key={idx} position={[x, 3.2, 2.3]}>
          <mesh>
            <cylinderGeometry args={[0.35, 0.35, 0.4, 16]} rotation={[Math.PI / 2, 0, 0]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          {/* Blue Pneumatic Solenoid Top */}
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.5, 12]} />
            <primitive object={actuatorBlue} attach="material" />
          </mesh>
          {/* Valve Position Indicator Flag */}
          <mesh position={[0, 0.72, 0]}>
            <boxGeometry args={[0.08, 0.15, 0.08]} />
            <meshBasicMaterial color="#EAB308" />
          </mesh>
        </group>
      ))}

      {/* Skid-Mounted PLC / SCADA Control Automation Cabinet */}
      <group position={[-6.8, 0.8, 2.5]}>
        <mesh castShadow position={[0, 1.6, 0]}>
          <boxGeometry args={[1.4, 2.8, 0.8]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Front Panel Touch Screen HMI */}
        <mesh position={[0, 2.0, 0.42]}>
          <boxGeometry args={[0.8, 0.6, 0.04]} />
          <meshBasicMaterial color="#0284C7" />
        </mesh>
        {/* Warning Hazard Stripe */}
        <mesh position={[0, 0.4, 0.42]}>
          <boxGeometry args={[1.2, 0.15, 0.02]} />
          <meshStandardMaterial color="#EAB308" roughness={0.5} />
        </mesh>
      </group>

      {/* 4. Overhead CO2 Tail-Gas Vent Stack */}
      <mesh position={[0, 16.5, -2]}>
        <cylinderGeometry args={[0.25, 0.25, 5, 16]} />
        <primitive object={darkSteel} attach="material" />
      </mesh>

      {/* Animated Carbon Dioxide Tail-Gas Molecules Venting to Atmosphere */}
      <points ref={co2VentParticlesRef} position={[0, 0, -2]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={25}
            array={co2Positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.3}
          color="#94A3B8"
          transparent
          opacity={0.65}
        />
      </points>

      {/* 5. Parallel Polymeric Membrane Separation Skid Option */}
      <group position={[0, 0.8, -4]}>
        {/* Membrane Rack Frame */}
        <mesh position={[0, 2.8, 0]}>
          <boxGeometry args={[8, 4.8, 1.2]} />
          <meshStandardMaterial color="#334155" wireframe />
        </mesh>
        {/* Horizontal Polymeric Membrane Tubes */}
        {[-1.2, 0, 1.2].map((y, i) => (
          <mesh key={i} position={[0, 2.8 + y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.25, 0.25, 7.6, 16]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        ))}
      </group>

      {/* 6. Purified Biomethane (>98.8% CH4) High-Volume Delivery Pipe to Compressor Skid */}
      <group position={[8, 3.2, 1.9]}>
        <mesh position={[2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.28, 0.28, 6.5, 16]} />
          <primitive object={chromePipe} attach="material" />
        </mesh>
        {/* Flange ring */}
        <mesh position={[4.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.38, 0.06, 8, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
