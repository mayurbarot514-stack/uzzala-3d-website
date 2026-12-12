import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as THREE from 'three';

export default function EnvironmentLighting() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const roomEnvironment = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const environmentTarget = pmremGenerator.fromScene(roomEnvironment, 0.04);
    const previousEnvironment = scene.environment;

    scene.environment = environmentTarget.texture;
    roomEnvironment.dispose();
    pmremGenerator.dispose();

    return () => {
      if (scene.environment === environmentTarget.texture) {
        scene.environment = previousEnvironment;
      }
      environmentTarget.dispose();
    };
  }, [gl, scene]);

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
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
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

      {/* Focused fill for the central equipment corridor */}
      <spotLight
        position={[10, 38, 22]}
        angle={0.65}
        penumbra={0.85}
        intensity={1.8}
        color="#FFFFFF"
      />

      {/* Atmospheric industrial horizon depth fog */}
      <fog attach="fog" args={['#0F1211', 40, 150]} />
    </>
  );
}
