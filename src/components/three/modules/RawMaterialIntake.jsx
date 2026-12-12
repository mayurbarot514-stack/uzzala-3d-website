import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// SCENE 1: RAW MATERIAL ARRIVAL & UNLOADING
export default function RawMaterialIntake() {
  const truckWheelsRef = useRef();

  // Materials
  const asphaltRoad = new THREE.MeshStandardMaterial({ color: '#1B1E1D', roughness: 0.9 });
  const concretePad = new THREE.MeshStandardMaterial({ color: '#252928', roughness: 0.8 });
  const strawYellow = new THREE.MeshStandardMaterial({ color: '#A38144', roughness: 0.95 });
  const pressmudBrown = new THREE.MeshStandardMaterial({ color: '#4A3B32', roughness: 0.95 });
  const truckCabRed = new THREE.MeshStandardMaterial({ color: '#3A5A40', metalness: 0.7, roughness: 0.3 });
  const truckBedMetal = new THREE.MeshStandardMaterial({ color: '#5A605D', metalness: 0.8, roughness: 0.4 });
  const wheelRubber = new THREE.MeshStandardMaterial({ color: '#111211', roughness: 0.9 });
  const steelSafety = new THREE.MeshStandardMaterial({ color: '#EAB308', metalness: 0.3, roughness: 0.5 });

  return (
    <group position={[-52, 0, -18]}>
      {/* Access Road & Arrival Weighbridge */}
      <mesh receiveShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[32, 0.1, 16]} />
        <primitive object={asphaltRoad} attach="material" />
      </mesh>

      {/* Safety perimeter line */}
      <mesh position={[0, 0.11, 7.8]}>
        <boxGeometry args={[30, 0.02, 0.3]} />
        <primitive object={steelSafety} attach="material" />
      </mesh>

      {/* Weighbridge scale platform */}
      <mesh receiveShadow position={[-8, 0.12, 0]}>
        <boxGeometry args={[14, 0.15, 6]} />
        <primitive object={concretePad} attach="material" />
      </mesh>

      {/* TRUCK 01: Multi-Axle Biomass Tipper Truck (Arriving with Pressmud & Crop Straw) */}
      <group position={[-6, 0.2, 0]}>
        {/* Truck Chassis */}
        <mesh castShadow position={[0, 0.9, 0]}>
          <boxGeometry args={[10.5, 0.5, 2.6]} />
          <primitive object={truckBedMetal} attach="material" />
        </mesh>

        {/* Truck Driver Cab */}
        <group position={[4.2, 1.8, 0]}>
          <mesh castShadow>
            <boxGeometry args={[2.4, 2.2, 2.5]} />
            <primitive object={truckCabRed} attach="material" />
          </mesh>
          {/* Windshield */}
          <mesh position={[0.7, 0.3, 0]}>
            <boxGeometry args={[0.9, 0.9, 2.3]} />
            <meshStandardMaterial color="#1E293B" roughness={0.1} metalness={0.9} />
          </mesh>
          {/* Headlights */}
          <mesh position={[1.22, -0.6, 0.8]}>
            <boxGeometry args={[0.1, 0.3, 0.4]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
          <mesh position={[1.22, -0.6, -0.8]}>
            <boxGeometry args={[0.1, 0.3, 0.4]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        </group>

        {/* Tipping Cargo Bed (Loaded with Biomass) */}
        <group position={[-1.2, 2.1, 0]} rotation={[0, 0, 0.08]}>
          {/* Metal Dump Box */}
          <mesh castShadow>
            <boxGeometry args={[7.2, 1.9, 2.6]} />
            <primitive object={truckBedMetal} attach="material" />
          </mesh>
          {/* Feedstock Payload (Sugarcane Pressmud & Agricultural Straw) */}
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[6.8, 0.7, 2.4]} />
            <primitive object={strawYellow} attach="material" />
          </mesh>
        </group>

        {/* Truck Wheels (3 Axles) */}
        {[-3.6, -1.8, 3.2].map((x, idx) => (
          <group key={idx} position={[x, 0.5, 0]}>
            {/* Left wheel */}
            <mesh castShadow position={[0, 0, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.55, 0.55, 0.4, 18]} />
              <primitive object={wheelRubber} attach="material" />
            </mesh>
            {/* Right wheel */}
            <mesh castShadow position={[0, 0, -1.4]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.55, 0.55, 0.4, 18]} />
              <primitive object={wheelRubber} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Raw Feedstock Storage Bunkers / Heaps */}
      <group position={[10, 0.1, 0]}>
        {/* Concrete storage bunker retaining walls */}
        <mesh castShadow position={[0, 1.8, -5]}>
          <boxGeometry args={[14, 3.6, 0.6]} />
          <primitive object={concretePad} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 1.8, 5]}>
          <boxGeometry args={[14, 3.6, 0.6]} />
          <primitive object={concretePad} attach="material" />
        </mesh>

        {/* Large Biomass Heaps (Paddy Straw, Pressmud, Napier Grass) */}
        <mesh castShadow receiveShadow position={[-2, 1.5, 0]}>
          <coneGeometry args={[4.2, 3.2, 16]} />
          <primitive object={strawYellow} attach="material" />
        </mesh>
        <mesh castShadow receiveShadow position={[3.5, 1.2, -1.5]}>
          <coneGeometry args={[3.2, 2.6, 14]} />
          <primitive object={pressmudBrown} attach="material" />
        </mesh>
        <mesh castShadow receiveShadow position={[4, 1.0, 2]}>
          <coneGeometry args={[2.8, 2.2, 14]} />
          <primitive object={strawYellow} attach="material" />
        </mesh>
      </group>

      {/* Underground Intake Reception Pit & Hopper */}
      <group position={[16, 0, 0]}>
        <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
          <boxGeometry args={[4.5, 1.2, 4.5]} />
          <primitive object={truckBedMetal} attach="material" />
        </mesh>
        {/* Heavy Steel Safety Grating with Structural Stiffeners */}
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[4.2, 0.1, 4.2]} />
          <meshStandardMaterial color="#475569" wireframe roughness={0.6} metalness={0.8} />
        </mesh>
        {/* Hopper Infeed Flange Lip */}
        <mesh position={[0, 1.18, 0]}>
          <boxGeometry args={[4.5, 0.08, 0.3]} />
          <primitive object={steelSafety} attach="material" />
        </mesh>
        <mesh position={[0, 1.18, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[4.5, 0.08, 0.3]} />
          <primitive object={steelSafety} attach="material" />
        </mesh>

        {/* Industrial Control Console & E-Stop Pedestal */}
        <group position={[3.2, 0, 2.8]}>
          <mesh castShadow position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 1.6, 12]} />
            <primitive object={truckBedMetal} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 1.7, 0]} rotation={[-0.2, 0, 0]}>
            <boxGeometry args={[0.6, 0.5, 0.3]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.3} />
          </mesh>
          {/* Status Indicator Lamps */}
          <mesh position={[-0.15, 1.8, 0.16]}>
            <circleGeometry args={[0.05, 12]} />
            <meshBasicMaterial color="#22C55E" />
          </mesh>
          <mesh position={[0.15, 1.8, 0.16]}>
            <circleGeometry args={[0.05, 12]} />
            <meshBasicMaterial color="#EF4444" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
