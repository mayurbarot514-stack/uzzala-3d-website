import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

import RawMaterialIntake from './modules/RawMaterialIntake';
import PreProcessingFacility from './modules/PreProcessingFacility';
import CutawayDigester from './modules/CutawayDigester';
import PipelineManifold from './modules/PipelineManifold';
import GasCleaningSystem from './modules/GasCleaningSystem';
import BiogasUpgradingPSA from './modules/BiogasUpgradingPSA';
import CompressionStorage from './modules/CompressionStorage';
import FinalProductDispatch from './modules/FinalProductDispatch';
import DigestateFertilizerStream from './modules/DigestateFertilizerStream';
import useDisposableMaterials from './useDisposableMaterials';

// THE COMPLETE 9-STAGE PHOTOREALISTIC INDUSTRIAL PRODUCTION JOURNEY COMPLEX
export default function ProductionJourneyComplex({ scrollProgressRef }) {
  const flareFlameRef = useRef();

  useFrame((state) => {
    const progress = scrollProgressRef.current;
    if (progress < 0.4 || progress > 0.62) return;

    // Flare flame organic flutter
    if (flareFlameRef.current) {
      flareFlameRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 9) * 0.18;
      flareFlameRef.current.scale.x = 1 + Math.cos(state.clock.elapsedTime * 7) * 0.12;
    }
  });

  const [concretePad, darkSteel, yellowLine] = useDisposableMaterials(() => [
    new THREE.MeshStandardMaterial({ color: '#1B1E1D', roughness: 0.9, metalness: 0.05 }),
    new THREE.MeshStandardMaterial({ color: '#202423', metalness: 0.88, roughness: 0.32 }),
    new THREE.MeshStandardMaterial({ color: '#CA8A04', roughness: 0.5 }),
  ]);

  return (
    <group position={[0, -2, 0]}>
      {/* 1. MASTER INDUSTRIAL CONCRETE PLINTH & ROADWAYS */}
      <mesh receiveShadow position={[0, -0.45, 0]}>
        <boxGeometry args={[140, 0.9, 85]} />
        <primitive object={concretePad} attach="material" />
      </mesh>

      {/* Safety perimeter boundary lines */}
      <mesh position={[0, 0.02, 41]}>
        <boxGeometry args={[136, 0.02, 0.4]} />
        <primitive object={yellowLine} attach="material" />
      </mesh>
      <mesh position={[0, 0.02, -41]}>
        <boxGeometry args={[136, 0.02, 0.4]} />
        <primitive object={yellowLine} attach="material" />
      </mesh>

      {/* 2. THE 9 SEQUENTIAL INDUSTRIAL MANUFACTURING STAGES */}
      {/* Stage 01: Raw Material Arrival */}
      <RawMaterialIntake />

      {/* Stage 02: Pre-Processing Machinery */}
      <PreProcessingFacility scrollProgressRef={scrollProgressRef} />

      {/* Stage 03: Anaerobic Digester with Cutaway View */}
      <CutawayDigester scrollProgressRef={scrollProgressRef} />

      {/* Stage 04: Raw Biogas Pipeline & Flow */}
      <PipelineManifold scrollProgressRef={scrollProgressRef} />

      {/* Stage 05: Gas Cleaning & H2S Scrubbing */}
      <GasCleaningSystem scrollProgressRef={scrollProgressRef} />

      {/* Stage 06: Biogas Upgrading (PSA & Membrane) */}
      <BiogasUpgradingPSA scrollProgressRef={scrollProgressRef} />

      {/* Stage 07: 250 BAR Compression & Hortonsphere */}
      <CompressionStorage scrollProgressRef={scrollProgressRef} />

      {/* Stage 08: Final Bio-CBG Product & Dispatch */}
      <FinalProductDispatch />

      {/* Stage 09: Digestate Separation & Bio-Fertilizer Stream */}
      <DigestateFertilizerStream scrollProgressRef={scrollProgressRef} />

      {/* 3. HIGH-ELEVATION SAFETY EMERGENCY FLARE STACK */}
      <group position={[10, 0, -26]}>
        <mesh castShadow position={[0, 14, 0]}>
          <cylinderGeometry args={[0.4, 0.9, 28, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>
        {/* Support Guy-Ring */}
        <mesh position={[0, 18, 0]}>
          <torusGeometry args={[0.85, 0.08, 8, 16]} />
          <meshStandardMaterial color="#94A3B8" metalness={0.9} />
        </mesh>
        {/* Flare Flame Tip */}
        <group ref={flareFlameRef} position={[0, 28.5, 0]}>
          <mesh>
            <coneGeometry args={[0.75, 2.8, 16]} />
            <meshBasicMaterial color="#FF7A18" transparent opacity={0.85} />
          </mesh>
          <pointLight color="#FF8822" intensity={2.5} distance={20} />
        </group>
      </group>
    </group>
  );
}
