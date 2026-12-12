import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 4: RAW BIOGAS OVERHEAD PIPELINE MANIFOLD & STREAMING PARTICLES
export default function PipelineManifold({ scrollProgressRef }) {
  const gasStreamRef = useRef();

  // Create stream of animated glowing gas particles along the pipe trajectory
  const particleCount = 45;
  const initialPositions = React.useMemo(() => {
    const arr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const progress = i / particleCount;
      arr[i * 3] = -9.5 + progress * 16.5;         // X along bridge
      arr[i * 3 + 1] = 12.8 + Math.sin(progress * 4) * 0.15; // Y height
      arr[i * 3 + 2] = 2.0 + (Math.random() - 0.5) * 0.15;   // Z within pipe
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.38 || progress > 0.52) return;

    if (gasStreamRef.current) {
      const positions = gasStreamRef.current.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += delta * 6.5; // Flow along X from digester to scrubber
        if (positions[i * 3] > 7.0) {
          positions[i * 3] = -9.5; // Loop back
        }
      }
      gasStreamRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Materials
  const [chromePiping, pipeSteel, darkSupport, valveRed] = useDisposableMaterials(
    () => [
      new THREE.MeshStandardMaterial({
        color: '#E2E8E6',
        metalness: 0.95,
        roughness: 0.15,
      }),
      new THREE.MeshStandardMaterial({
        color: '#94A3B8',
        metalness: 0.88,
        roughness: 0.25,
      }),
      new THREE.MeshStandardMaterial({
        color: '#1E293B',
        metalness: 0.8,
        roughness: 0.4,
      }),
      new THREE.MeshStandardMaterial({
        color: '#DC2626',
        metalness: 0.5,
        roughness: 0.3,
      }),
    ],
  );

  return (
    <group position={[-1, 0, 2]}>
      {/* 1. Pipe Bridge Structural Gallows / Support Trestles */}
      {[-8, -2, 4].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          {/* Vertical Twin Columns */}
          <mesh castShadow position={[0, 6.2, -1.2]}>
            <boxGeometry args={[0.25, 12.4, 0.25]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
          <mesh castShadow position={[0, 6.2, 1.2]}>
            <boxGeometry args={[0.25, 12.4, 0.25]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
          {/* Horizontal Cross-Beam */}
          <mesh castShadow position={[0, 12.4, 0]}>
            <boxGeometry args={[0.3, 0.35, 2.8]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
        </group>
      ))}

      {/* 2. Main High-Volume Stainless Steel Biogas Pipe */}
      <mesh castShadow position={[-1.5, 12.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.38, 0.38, 20, 24]} />
        <primitive object={chromePiping} attach="material" />
      </mesh>

      {/* Elbow connector to Digester Dome outlet */}
      <mesh position={[-11.8, 13.6, 0]} rotation={[0, 0, -0.6]}>
        <cylinderGeometry args={[0.36, 0.36, 3.0, 20]} />
        <primitive object={chromePiping} attach="material" />
      </mesh>

      {/* Elbow connector delivering gas into Gas Cleaning Scrubber */}
      <mesh position={[8.8, 12.0, 0.8]} rotation={[0.2, 0, 0.7]}>
        <cylinderGeometry args={[0.34, 0.34, 3.4, 20]} />
        <primitive object={chromePiping} attach="material" />
      </mesh>

      {/* Flange Connection Rings */}
      {[-7, -3.5, 0, 3.5, 6.5].map((x, idx) => (
        <mesh key={idx} position={[x, 12.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.48, 0.08, 12, 24]} />
          <primitive object={pipeSteel} attach="material" />
        </mesh>
      ))}

      {/* 3. Inline Pressure Gauges and Isolation Wheel Valves */}
      {[-4, 2].map((x, idx) => (
        <group key={idx} position={[x, 12.8, 0]}>
          {/* Valve Body */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.6, 12]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
          {/* Red Manual Handwheel */}
          <mesh position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.4, 0.06, 8, 16]} />
            <primitive object={valveRed} attach="material" />
          </mesh>
          {/* Dial Pressure Gauge */}
          <mesh position={[0.7, 0.6, 0.35]}>
            <cylinderGeometry args={[0.22, 0.22, 0.1, 16]} rotation={[Math.PI / 2, 0, 0]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
          <mesh position={[0.7, 0.6, 0.41]}>
            <circleGeometry args={[0.18, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}

      {/* 4. Realistic Industrial Gas Flow Indicators inside pipe corridor */}
      <points ref={gasStreamRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={initialPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.24}
          color="#A7F3D0"
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Structural Sway-Bracing between Gallows Columns */}
      {[-5, 1].map((xMid, idx) => (
        <group key={idx} position={[xMid, 6.2, 0]}>
          <mesh rotation={[0, 0, 0.42]}>
            <cylinderGeometry args={[0.04, 0.04, 6.5, 8]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
          <mesh rotation={[0, 0, -0.42]}>
            <cylinderGeometry args={[0.04, 0.04, 6.5, 8]} />
            <primitive object={darkSupport} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Secondary Bottom Condensate Drain Pot */}
      <group position={[-5, 7, 0]}>
        <mesh position={[0, 2.5, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 5, 12]} />
          <primitive object={pipeSteel} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 1.2, 16]} />
          <primitive object={darkSupport} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
