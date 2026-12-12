import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 8: FINAL BIO-CBG PRODUCT & DISPATCH (CASCADE TUBE TRAILER & DISPENSER)
function TubeCascade({ material, greenBranding }) {
  const tubesRef = useRef();
  const endCapsRef = useRef();
  const tubeGeometry = useMemo(
    () => new THREE.CylinderGeometry(0.26, 0.26, 12.2, 12),
    [],
  );
  const capGeometry = useMemo(
    () => new THREE.SphereGeometry(0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    [],
  );

  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();
    const scale = new THREE.Vector3(1, 1, 1);
    const rotation = new THREE.Euler();
    let tubeIndex = 0;
    let capIndex = 0;

    [-0.6, 0, 0.6].forEach((y) => {
      [-0.8, -0.25, 0.25, 0.8].forEach((z) => {
        position.set(0, y, z);
        rotation.set(0, 0, Math.PI / 2);
        quaternion.setFromEuler(rotation);
        matrix.compose(position, quaternion, scale);
        tubesRef.current.setMatrixAt(tubeIndex, matrix);
        tubeIndex += 1;

        [-1, 1].forEach((end) => {
          position.set(end * 6.1, y, z);
          rotation.set(0, 0, end * -Math.PI / 2);
          quaternion.setFromEuler(rotation);
          matrix.compose(position, quaternion, scale);
          endCapsRef.current.setMatrixAt(capIndex, matrix);
          capIndex += 1;
        });
      });
    });

    tubesRef.current.instanceMatrix.needsUpdate = true;
    endCapsRef.current.instanceMatrix.needsUpdate = true;
    tubesRef.current.computeBoundingSphere();
    endCapsRef.current.computeBoundingSphere();

    return () => {
      tubeGeometry.dispose();
      capGeometry.dispose();
    };
  }, [capGeometry, tubeGeometry]);

  return (
    <group position={[1.5, 2.1, 0]}>
      <instancedMesh
        ref={tubesRef}
        args={[tubeGeometry, material, 12]}
        castShadow
      />
      <instancedMesh
        ref={endCapsRef}
        args={[capGeometry, material, 24]}
        castShadow
      />
      <mesh position={[6.3, 0, 0]}>
        <boxGeometry args={[0.6, 1.8, 2.4]} />
        <primitive object={greenBranding} attach="material" />
      </mesh>
    </group>
  );
}

export default function FinalProductDispatch() {
  const [
    asphaltRoad,
    truckCabBlue,
    cylinderSilver,
    darkChassis,
    wheelRubber,
    dispenserWhite,
    greenBranding,
  ] = useDisposableMaterials(() => [
    new THREE.MeshStandardMaterial({ color: '#1B1E1D', roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: '#1E3A8A', metalness: 0.75, roughness: 0.25 }),
    new THREE.MeshStandardMaterial({ color: '#E2E8F0', metalness: 0.92, roughness: 0.15 }),
    new THREE.MeshStandardMaterial({ color: '#1E293B', metalness: 0.85, roughness: 0.4 }),
    new THREE.MeshStandardMaterial({ color: '#111211', roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.3 }),
    new THREE.MeshStandardMaterial({ color: '#497D57', roughness: 0.4 }),
  ]);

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
        <TubeCascade material={cylinderSilver} greenBranding={greenBranding} />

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
