import React from 'react';

export default function EnvironmentLighting() {
  return (
    <>
      {/* Balanced sky/ground industrial ambient tone */}
      <ambientLight intensity={0.7} color="#d4e4db" />

      {/* Primary directional sun casting crisp industrial shadows */}
      <directionalLight
        position={[45, 65, 35]}
        intensity={2.2}
        color="#FAF8F5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={220}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-bias={-0.0004}
      />

      {/* Cool industrial fill light for metallic PBR reflections and shadow softness */}
      <directionalLight position={[-45, 30, -35]} intensity={0.9} color="#94A3B8" />

      {/* Sustainable green environmental ground bounce */}
      <directionalLight position={[0, -20, 0]} intensity={0.35} color="#497D57" />

      {/* Tactical spot light highlighting central CSTR Digester */}
      <spotLight
        position={[10, 38, 22]}
        angle={0.65}
        penumbra={0.85}
        intensity={2.8}
        color="#FFFFFF"
        castShadow
      />

      {/* Industrial status and safety illumination accent lights */}
      <pointLight position={[-15, 14, 5]} intensity={1.8} distance={28} color="#4ade80" />
      <pointLight position={[24, 12, 2]} intensity={1.5} distance={24} color="#60a5fa" />
      <pointLight position={[40, 10, -2]} intensity={1.4} distance={22} color="#38bdf8" />
      <pointLight position={[10, 28, -26]} intensity={3.0} distance={35} color="#fb923c" />

      {/* Atmospheric industrial horizon depth fog */}
      <fog attach="fog" args={['#0F1211', 40, 150]} />
    </>
  );
}
