import { Canvas } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as THREE from "three";
import PlantScene from "./PlantScene.jsx";

function ThreeExperience({ journeyProgress, onCreated }) {
  return (
    <Canvas
      className="hero-canvas"
      camera={{ position: [0, 5.4, 25], fov: 34, near: 0.1, far: 140 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      fallback={
        <div className="scene-fallback" aria-hidden="true">
          <span>ENGINEERED FOR A CIRCULAR FUTURE</span>
        </div>
      }
      onCreated={onCreated}
    >
      <AdaptiveDpr pixelated />
      <PlantScene journeyProgress={journeyProgress} />
    </Canvas>
  );
}

export default ThreeExperience;
