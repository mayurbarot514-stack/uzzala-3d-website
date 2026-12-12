import React from 'react';
import * as THREE from 'three';

// SCENE 8: FINAL BIO-CBG PRODUCT & DISPATCH (CASCADE TUBE TRAILER & DISPENSER)
export default function FinalProductDispatch() {
  // Materials
  const asphaltRoad = new THREE.MeshStandardMaterial({ color: '#1B1E1D', roughness: 0.9 });
  const truckCabBlue = new THREE.MeshStandardMaterial({ color: '#1E3A8A', metalness: 0.75, roughness: 0.25 });
  const cylinderSilver = new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.92, roughness: 0.15 });
  const darkChassis = new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.85, roughness: 0.4 });
  const wheelRubber = new THREE.MeshStandardMaterial({ color: '#111211', roughness: 0.9 });
  const dispenserWhite = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.3 });
  const greenBranding = new THREE.MeshStandardMaterial({ color: '#497D57', roughness: 0.4 });

  return (
    <group position={[54, 0, -14]}>
      {/* 1. Heavy Transport Roadway & Bay */}
      <mesh receiveShadow position={[0, 0.05, 0]}>
        <boxGeometry args={[26, 0.1, 16]} />
        <primitive object={asphaltRoad} attach="material" />
      </mesh>

      {/* 2. COMMERCIAL BIO-CBG CASCADE TUBE TRAILER TRUCK (DISPATCH READY) */}
      <group position={[0, 0.2, 2]}>
        {/* Semi-Truck Heavy Tractor Cab */}
        <group position={[-6.8, 1.8, 0]}>
          <mesh castShadow>
            <boxGeometry args={[3.2, 2.4, 2.6]} />
            <primitive object={truckCabBlue} attach="material" />
          </mesh>
          {/* Windshield */}
          <mesh position={[-1.2, 0.4, 0]}>
            <boxGeometry args={[0.8, 1.0, 2.4]} />
            <meshStandardMaterial color="#0F172A" roughness={0.1} metalness={0.9} />
          </mesh>
        </group>

        {/* Long Articulated Trailer Flatbed */}
        <mesh castShadow position={[1.5, 0.9, 0]}>
          <boxGeometry args={[13.5, 0.5, 2.6]} />
          <primitive object={darkChassis} attach="material" />
        </mesh>

        {/* CBG High-Pressure Seamless Steel Cylinder Cascade Bank (250 BAR) */}
        <group position={[1.5, 2.1, 0]}>
          {/* Cylinder Tubes Matrix (3x4 horizontal stack) */}
          {[-0.6, 0, 0.6].map((y, rowIdx) =>
            [-0.8, -0.25, 0.25, 0.8].map((z, colIdx) => (
              <group key={`${rowIdx}-${colIdx}`} position={[0, y, z]}>
                <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.26, 0.26, 12.2, 20]} />
                  <primitive object={cylinderSilver} attach="material" />
                </mesh>
                {/* Hemispherical End Caps */}
                <mesh position={[-6.1, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
                  <sphereGeometry args={[0.26, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <primitive object={cylinderSilver} attach="material" />
                </mesh>
                <mesh position={[6.1, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <sphereGeometry args={[0.26, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
                  <primitive object={cylinderSilver} attach="material" />
                </mesh>
              </group>
            ))
          )}

          {/* Manifold Enclosure Frame */}
          <mesh position={[6.3, 0, 0]}>
            <boxGeometry args={[0.6, 1.8, 2.4]} />
            <primitive object={greenBranding} attach="material" />
          </mesh>
        </group>

        {/* Wheels (3 Rear Axles + 2 Front Axles) */}
        {[-8, -6, 4, 6, 8].map((x, idx) => (
          <group key={idx} position={[x, 0.5, 0]}>
            <mesh castShadow position={[0, 0, 1.4]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.55, 0.55, 0.4, 18]} />
              <primitive object={wheelRubber} attach="material" />
            </mesh>
            <mesh castShadow position={[0, 0, -1.4]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.55, 0.55, 0.4, 18]} />
              <primitive object={wheelRubber} attach="material" />
            </mesh>
          </group>
        ))}
      </group>

      {/* 3. Commercial Bio-CBG Dispensing Station Island */}
      <group position={[0, 0.2, -6]}>
        {/* Raised concrete island */}
        <mesh receiveShadow position={[0, 0.15, 0]}>
          <boxGeometry args={[10, 0.3, 3]} />
          <primitive object={dispenserWhite} attach="material" />
        </mesh>
        {/* Dual-Hose Bio-CNG / CBG Fuel Dispenser */}
        <mesh castShadow position={[0, 1.6, 0]}>
          <boxGeometry args={[1.2, 2.6, 0.8]} />
          <primitive object={greenBranding} attach="material" />
        </mesh>
        {/* Digital Mass Flow Meter Display Screen */}
        <mesh position={[0, 2.2, 0.42]}>
          <boxGeometry args={[0.8, 0.4, 0.05]} />
          <meshBasicMaterial color="#0284C7" />
        </mesh>
      </group>
    </group>
  );
}
