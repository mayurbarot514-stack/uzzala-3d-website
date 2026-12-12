import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';

// Procedural high-detail Industrial Bio-CBG & Gas Plant
export default function IndustrialPlant({ scrollProgress = 0 }) {
  const flareRef = useRef();
  const agitatorRef = useRef();
  const particleGroupRef = useRef();

  useFrame((state, delta) => {
    // Subtle flare flame fluctuation
    if (flareRef.current) {
      flareRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 8) * 0.15;
      flareRef.current.scale.x = 1 + Math.cos(state.clock.elapsedTime * 6) * 0.1;
    }
    // Slow agitator motor vibration / rotation on digester top
    if (agitatorRef.current) {
      agitatorRef.current.rotation.y += delta * 1.5;
    }
    // Ambient dust / gas particles slow drift
    if (particleGroupRef.current) {
      particleGroupRef.current.rotation.y += delta * 0.03;
    }
  });

  // Materials
  const stainlessSteel = new THREE.MeshStandardMaterial({
    color: '#D8DCDA',
    metalness: 0.88,
    roughness: 0.22,
    envMapIntensity: 1.2
  });

  const darkSteel = new THREE.MeshStandardMaterial({
    color: '#262A29',
    metalness: 0.85,
    roughness: 0.35
  });

  const industrialGreen = new THREE.MeshStandardMaterial({
    color: '#3B6B48',
    metalness: 0.6,
    roughness: 0.4
  });

  const chromePiping = new THREE.MeshStandardMaterial({
    color: '#E2E8E6',
    metalness: 0.95,
    roughness: 0.15
  });

  const concretePad = new THREE.MeshStandardMaterial({
    color: '#1A1D1C',
    roughness: 0.85,
    metalness: 0.1
  });

  const hazardYellow = new THREE.MeshStandardMaterial({
    color: '#EAB308',
    roughness: 0.5,
    metalness: 0.2
  });

  return (
    <group position={[0, -2, 0]}>
      {/* 1. FOUNDATION / INDUSTRIAL PLINTH */}
      <mesh receiveShadow position={[0, -0.4, 0]}>
        <boxGeometry args={[90, 0.8, 70]} />
        <primitive object={concretePad} attach="material" />
      </mesh>

      {/* Safety perimeter border */}
      <mesh receiveShadow position={[0, 0.02, 34]}>
        <boxGeometry args={[88, 0.05, 0.4]} />
        <primitive object={hazardYellow} attach="material" />
      </mesh>
      <mesh receiveShadow position={[0, 0.02, -34]}>
        <boxGeometry args={[88, 0.05, 0.4]} />
        <primitive object={hazardYellow} attach="material" />
      </mesh>

      {/* 2. MAIN ANAEROBIC DIGESTER TANK (UZZALA BIO ENERGY CSTR) */}
      <group position={[-16, 0, -4]}>
        {/* Main Tank Body */}
        <mesh castShadow receiveShadow position={[0, 7, 0]}>
          <cylinderGeometry args={[8.5, 8.5, 14, 48]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Insulation ring bands */}
        {[-3, 0, 3, 6].map((yOffset, i) => (
          <mesh key={i} position={[0, 7 + yOffset, 0]}>
            <torusGeometry args={[8.55, 0.12, 12, 48]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        ))}

        {/* Geodesic / Biogas Collector Dome Roof */}
        <mesh castShadow position={[0, 14, 0]}>
          <sphereGeometry args={[8.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={industrialGreen} attach="material" />
        </mesh>

        {/* Central Top Agitator Motor Housing */}
        <group position={[0, 18.2, 0]}>
          <mesh castShadow position={[0, 0.6, 0]}>
            <cylinderGeometry args={[1.1, 1.3, 1.2, 24]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
          <mesh ref={agitatorRef} position={[0, 1.3, 0]}>
            <boxGeometry args={[2.2, 0.25, 0.6]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>
        </group>

        {/* Maintenance Walkway Platform on Dome Top */}
        <mesh position={[0, 17.8, 0]}>
          <ringGeometry args={[1.5, 3.2, 24]} />
          <meshStandardMaterial color="#404744" metalness={0.8} roughness={0.4} side={THREE.DoubleSide} />
        </mesh>

        {/* External Access Spiral Ladder / Structure */}
        <mesh position={[8.7, 7, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.3, 14, 0.8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Technical Label Tag */}
        <Html position={[0, 21, 0]} center distanceFactor={28} className="three-label">
          <div
            style={{
              padding: '6px 14px',
              background: 'rgba(15, 18, 17, 0.88)',
              border: '1px solid rgba(73, 125, 87, 0.6)',
              borderRadius: '6px',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              pointerEvents: 'none'
            }}
          >
            <div style={{ color: '#497D57', fontWeight: 700 }}>UZZALA BIO ENERGY</div>
            <div>CSTR DIGESTER · CONCEPT MODEL · NOT TO SCALE</div>
          </div>
        </Html>
      </group>

      {/* 3. SECONDARY DIGESTER / BUFFER DIGESTER */}
      <group position={[-28, 0, 12]}>
        <mesh castShadow receiveShadow position={[0, 5.5, 0]}>
          <cylinderGeometry args={[6.5, 6.5, 11, 36]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 11, 0]}>
          <sphereGeometry args={[6.5, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={industrialGreen} attach="material" />
        </mesh>
      </group>

      {/* 4. AIRSHUDDHI GAS PURIFICATION SKID (TWIN PSA ADSORPTION TOWERS) */}
      <group position={[12, 0, -2]}>
        {/* Foundation Skid Bed */}
        <mesh castShadow position={[0, 0.4, 0]}>
          <boxGeometry args={[14, 0.8, 10]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* PSA Tower 1 */}
        <mesh castShadow receiveShadow position={[-3, 7.5, 0]}>
          <cylinderGeometry args={[1.8, 1.8, 13, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[-3, 14.3, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* PSA Tower 2 */}
        <mesh castShadow receiveShadow position={[3, 7.5, 0]}>
          <cylinderGeometry args={[1.8, 1.8, 13, 32]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[3, 14.3, 0]}>
          <sphereGeometry args={[1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Interconnecting Gas Distribution Manifold */}
        <mesh position={[0, 4, 1.8]}>
          <cylinderGeometry args={[0.3, 0.3, 6.4, 16]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={chromePiping} attach="material" />
        </mesh>
        <mesh position={[0, 11, 1.8]}>
          <cylinderGeometry args={[0.3, 0.3, 6.4, 16]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={chromePiping} attach="material" />
        </mesh>

        {/* Manifold Valves and Gauges */}
        {[-3, 0, 3].map((x, idx) => (
          <group key={idx} position={[x, 7.5, 2.1]}>
            <mesh>
              <cylinderGeometry args={[0.4, 0.4, 0.3, 16]} rotation={[Math.PI / 2, 0, 0]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
            <mesh position={[0, 0, 0.2]}>
              <circleGeometry args={[0.25, 16]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Technical Label Tag */}
        <Html position={[0, 16.8, 0]} center distanceFactor={28} className="three-label">
          <div
            style={{
              padding: '6px 14px',
              background: 'rgba(15, 18, 17, 0.88)',
              border: '1px solid rgba(191, 197, 195, 0.4)',
              borderRadius: '6px',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              pointerEvents: 'none'
            }}
          >
            <div style={{ color: '#60a5fa', fontWeight: 700 }}>AIRSHUDDHI ENGINEERS</div>
            <div>GAS PURIFICATION · CONCEPT MODEL · NOT TO SCALE</div>
          </div>
        </Html>
      </group>

      {/* 5. H2S BIOLOGICAL & CHEMICAL SCRUBBER COLUMN */}
      <group position={[2, 0, 10]}>
        <mesh castShadow receiveShadow position={[0, 8, 0]}>
          <cylinderGeometry args={[1.3, 1.3, 16, 28]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh castShadow position={[0, 16.4, 0]}>
          <sphereGeometry args={[1.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>

        {/* Scrubber Catwalk Rings */}
        {[5, 10, 15].map((y, i) => (
          <mesh key={i} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.35, 2.0, 24]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>
        ))}
      </group>

      {/* 6. HIGH-PRESSURE GAS STORAGE SPHERES (HORTONSPHERES) */}
      <group position={[28, 0, -6]}>
        {/* Spherical Tank 1 */}
        <group position={[0, 8, 0]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[5.2, 36, 24]} />
            <primitive object={stainlessSteel} attach="material" />
          </mesh>

          {/* Equator structural ring */}
          <mesh>
            <torusGeometry args={[5.25, 0.15, 12, 36]} />
            <primitive object={darkSteel} attach="material" />
          </mesh>

          {/* Support Legs */}
          {[0, Math.PI / 3, (2 * Math.PI) / 3, Math.PI, (4 * Math.PI) / 3, (5 * Math.PI) / 3].map(
            (angle, idx) => {
              const x = Math.cos(angle) * 4.6;
              const z = Math.sin(angle) * 4.6;
              return (
                <mesh key={idx} position={[x, -4, z]} rotation={[0, -angle, 0.08]}>
                  <cylinderGeometry args={[0.25, 0.3, 8.2, 12]} />
                  <primitive object={darkSteel} attach="material" />
                </mesh>
              );
            }
          )}
        </group>

        {/* Technical Label Tag */}
        <Html position={[0, 15, 0]} center distanceFactor={28} className="three-label">
          <div
            style={{
              padding: '6px 14px',
              background: 'rgba(15, 18, 17, 0.88)',
              border: '1px solid rgba(191, 197, 195, 0.4)',
              borderRadius: '6px',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              pointerEvents: 'none'
            }}
          >
            <div style={{ color: '#e5e7eb', fontWeight: 700 }}>COMPRESSED BIO-GAS BUFFER</div>
            <div>CONCEPTUAL GAS STORAGE VESSEL · NOT TO SCALE</div>
          </div>
        </Html>
      </group>

      {/* 7. HIGH-ELEVATION SAFETY FLARE STACK */}
      <group position={[0, 0, -22]}>
        <mesh castShadow position={[0, 13, 0]}>
          <cylinderGeometry args={[0.4, 0.9, 26, 16]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Guy-wire support rings */}
        {[8, 16, 22].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <torusGeometry args={[0.8, 0.08, 8, 16]} />
            <primitive object={chromePiping} attach="material" />
          </mesh>
        ))}

        {/* Flare Tip Flame mesh */}
        <group ref={flareRef} position={[0, 26.5, 0]}>
          <mesh>
            <coneGeometry args={[0.7, 2.5, 16]} />
            <meshBasicMaterial color="#ff7a18" transparent opacity={0.88} />
          </mesh>
          <pointLight color="#ff8822" intensity={2.5} distance={18} />
        </group>
      </group>

      {/* 8. EXTENSIVE INDUSTRIAL INTER-UNIT PIPING & PIPE-BRIDGES */}
      <group>
        {/* Pipe from Main Digester to Scrubber */}
        <mesh position={[-7, 12, 3]} rotation={[0, 0.6, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 20, 16]} />
          <primitive object={chromePiping} attach="material" />
        </mesh>

        {/* Pipe from Scrubber to PSA Skid */}
        <mesh position={[7, 9, 4]} rotation={[0, -0.6, Math.PI / 2]}>
          <cylinderGeometry args={[0.35, 0.35, 14, 16]} />
          <primitive object={chromePiping} attach="material" />
        </mesh>

        {/* Pipe from PSA to Storage Sphere */}
        <mesh position={[20, 7, -4]} rotation={[0, 0.2, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 18, 16]} />
          <primitive object={chromePiping} attach="material" />
        </mesh>

        {/* Ground level pipe rack support frames */}
        {[-10, 0, 10, 20].map((x, i) => (
          <group key={i} position={[x, 1.8, 6]}>
            <mesh>
              <boxGeometry args={[0.2, 3.6, 2.2]} />
              <primitive object={darkSteel} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Rack pipes */}
        <mesh position={[5, 3.4, 6]}>
          <cylinderGeometry args={[0.22, 0.22, 32, 16]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={stainlessSteel} attach="material" />
        </mesh>
        <mesh position={[5, 2.4, 6]}>
          <cylinderGeometry args={[0.2, 0.2, 32, 16]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={industrialGreen} attach="material" />
        </mesh>
      </group>

      {/* 9. RAW ORGANIC FEEDER & INTAKE CONVEYOR (SECTION 02 PRELUDE) */}
      <group position={[-32, 0, -18]}>
        {/* Feed Hopper Bin */}
        <mesh castShadow position={[0, 3, 0]}>
          <boxGeometry args={[6, 5, 5]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Conveyor ramp leading to Digester */}
        <mesh castShadow position={[7, 6, 6]} rotation={[0.3, -0.4, -0.28]}>
          <boxGeometry args={[16, 0.6, 1.8]} />
          <primitive object={darkSteel} attach="material" />
        </mesh>

        {/* Technical Label Tag */}
        <Html position={[0, 7.5, 0]} center distanceFactor={28} className="three-label">
          <div
            style={{
              padding: '6px 14px',
              background: 'rgba(15, 18, 17, 0.88)',
              border: '1px solid rgba(73, 125, 87, 0.4)',
              borderRadius: '6px',
              backdropFilter: 'blur(8px)',
              color: '#FFFFFF',
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              whiteSpace: 'nowrap',
              boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
              pointerEvents: 'none'
            }}
          >
            <div style={{ color: '#86efac', fontWeight: 700 }}>BIOMASS FEED INTAKE</div>
            <div>AGRI-RESIDUE & ORGANIC SLURRY</div>
          </div>
        </Html>
      </group>

      {/* 10. SUBTLE AMBIENT INDUSTRIAL DUST / STEAM PARTICLES */}
      <group ref={particleGroupRef}>
        {Array.from({ length: 45 }).map((_, idx) => {
          const px = (Math.sin(idx * 7) * 35);
          const py = 2 + (Math.cos(idx * 3) * 12) + 6;
          const pz = (Math.cos(idx * 5) * 30);
          return (
            <mesh key={idx} position={[px, py, pz]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshBasicMaterial color="#ffffff" transparent opacity={0.35} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
