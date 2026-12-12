import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useDisposableMaterials from '../useDisposableMaterials';

// SCENE 3: LARGE ANAEROBIC DIGESTER WITH CUTAWAY INTERNAL PROCESS
export default function CutawayDigester({ scrollProgressRef }) {
  const agitatorShaftRef = useRef();
  const bubbleParticlesRef = useRef();
  const gasHeadspaceRef = useRef();

  // Procedural gas micro-bubbles rising inside the slurry
  const bubbleCount = 75;
  const bubblePositions = React.useMemo(() => {
    const pos = new Float32Array(bubbleCount * 3);
    for (let i = 0; i < bubbleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;      // X within tank
      pos[i * 3 + 1] = Math.random() * 8 + 1;       // Y rising from bottom
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;  // Z within tank
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    const scrollProgress = scrollProgressRef.current;
    const isCutawayActive = scrollProgress >= 0.3 && scrollProgress <= 0.4;

    if (bubbleParticlesRef.current) {
      bubbleParticlesRef.current.visible = isCutawayActive;
    }
    if (!isCutawayActive) return;

    // Internal agitator shaft rotation
    if (agitatorShaftRef.current) {
      agitatorShaftRef.current.rotation.y += delta * 1.8;
    }
    // Subtle gas headspace breathing pulsation
    if (gasHeadspaceRef.current) {
      gasHeadspaceRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.03;
    }
    // Animate rising methane bubbles
    if (bubbleParticlesRef.current) {
      const positions = bubbleParticlesRef.current.geometry.attributes.position.array;
      for (let i = 0; i < bubbleCount; i++) {
        positions[i * 3 + 1] += delta * 2.2;
        if (positions[i * 3 + 1] > 9.5) {
          positions[i * 3 + 1] = 1.0;
        }
      }
      bubbleParticlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Materials
  const [
    stainlessSteel,
    darkSteel,
    domeGreen,
    liquidSlurry,
    heatingCoilBronze,
  ] = useDisposableMaterials(() => [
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
      color: '#3B6B48',
      metalness: 0.55,
      roughness: 0.4,
    }),
    new THREE.MeshStandardMaterial({
      color: '#3F3127',
      roughness: 0.6,
      metalness: 0.1,
    }),
    new THREE.MeshStandardMaterial({
      color: '#B45309',
      metalness: 0.8,
      roughness: 0.3,
    }),
  ]);

  return (
    <group position={[-14, 0, 2]}>
      {/* --- EXTERNAL TANK SHELL (PARTIAL CYLINDER FOR CUTAWAY VIEW) --- */}
      {/* 270-degree main cylinder shell */}
      <mesh castShadow receiveShadow position={[0, 7.5, 0]}>
        <cylinderGeometry args={[8.5, 8.5, 15, 48, 1, false, 0, Math.PI * 1.45]} />
        <primitive object={stainlessSteel} attach="material" />
      </mesh>

      {/* Tank external insulation reinforcement bands */}
      {[-4, -1, 2, 5].map((y, idx) => (
        <mesh key={idx} position={[0, 7.5 + y, 0]}>
          <torusGeometry args={[8.56, 0.12, 12, 48, Math.PI * 1.45]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      ))}

      {/* --- CUTAWAY INTERIOR REVEAL --- */}
      {/* 1. Internal Digestion Liquid / Biomass Substrate Level */}
      <mesh position={[0, 4.8, 0]}>
        <cylinderGeometry args={[8.2, 8.2, 9.2, 36]} />
        <primitive object={liquidSlurry} attach="material" />
      </mesh>

      {/* 2. Internal Hot Water Heating Coils along circumference wall */}
      {[2, 4, 6, 8].map((yCoil, idx) => (
        <mesh key={idx} position={[0, yCoil, 0]}>
          <torusGeometry args={[8.15, 0.08, 10, 36]} />
          <primitive object={heatingCoilBronze} attach="material" />
        </mesh>
      ))}

      {/* 3. Central Vertical Agitator Shaft with Mixing Impeller Blades */}
      <group ref={agitatorShaftRef} position={[0, 8.5, 0]}>
        {/* Heavy central steel drive shaft */}
        <mesh castShadow>
          <cylinderGeometry args={[0.22, 0.22, 14, 16]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Lower Slurry Impeller Blades */}
        <group position={[0, -4.5, 0]}>
          <mesh castShadow>
            <boxGeometry args={[7.2, 0.4, 0.8]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh castShadow rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[7.2, 0.4, 0.8]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        </group>

        {/* Upper Scum-Breaking Pitch Propeller */}
        <group position={[0, 0.2, 0]}>
          <mesh castShadow rotation={[0, 0.4, 0.3]}>
            <boxGeometry args={[5.8, 0.3, 0.6]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh castShadow rotation={[0, 0.4 + Math.PI / 2, -0.3]}>
            <boxGeometry args={[5.8, 0.3, 0.6]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        </group>
      </group>

      {/* 4. Rising Methane Gas Bubbles Nucleating from Microbes */}
      <points ref={bubbleParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={bubbleCount}
            array={bubblePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.25}
          color="#86EFAC"
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 5. Translucent Raw Biogas Headspace Gas Dome (60% CH4, 40% CO2) */}
      <group ref={gasHeadspaceRef} position={[0, 15, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[8.5, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={domeGreen} attach="material" />
        </mesh>
        {/* Semi-transparent gas collector cushion visual */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[8.3, 8.3, 1.6, 32]} />
          <meshStandardMaterial
            color="#A7F3D0"
            transparent
            opacity={0.35}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* 6. Top Agitator Drive Gearbox & Motor */}
      <group position={[0, 19.8, 0]}>
        <mesh castShadow position={[0, 0.6, 0]}>
          <cylinderGeometry args={[1.2, 1.4, 1.4, 24]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[1.4, 0.8, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.5, 0.5, 1.2, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 7. Top Safety Rupture Disc & Biogas Discharge Neck */}
      <mesh position={[4.5, 18.2, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 2.2, 16]} />
        <primitive object={stainlessSteel} attach="material" />
      </mesh>
      {/* Pressure Relief Valve Assembly */}
      <mesh position={[4.5, 19.4, 0]}>
        <boxGeometry args={[0.7, 0.5, 0.5]} />
        <meshStandardMaterial color="#DC2626" roughness={0.4} />
      </mesh>

      {/* 8. External Spiral Catwalk Platform around Digester Tank */}
      <group position={[0, 9.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[8.6, 9.8, 36]} />
          <meshStandardMaterial color="#334155" side={THREE.DoubleSide} metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Safety Handrail */}
        <mesh position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[9.75, 0.04, 8, 36]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
      </group>

      {/* 9. Heavy-Duty Side Sampling Manholes & Thermowell Probes */}
      {[-2, 2].map((angleOff, idx) => (
        <group key={idx} position={[Math.cos(angleOff) * 8.6, 3.5, Math.sin(angleOff) * 8.6]}>
          <mesh rotation={[0, -angleOff, Math.PI / 2]}>
            <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh position={[0, 0, 0]} rotation={[0, -angleOff, Math.PI / 2]}>
            <torusGeometry args={[0.42, 0.05, 8, 16]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
