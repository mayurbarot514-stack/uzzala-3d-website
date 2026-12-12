import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Tank({ position, radius, height, color = "#8b9995" }) {
  const levels = [0.18, 0.48, 0.79].map((level) => level * height);

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius, radius, height, 32, 1, false]} />
        <meshStandardMaterial
          color={color}
          metalness={0.58}
          roughness={0.35}
        />
      </mesh>
      {levels.map((level) => (
        <mesh
          key={level}
          position={[0, level, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius + 0.025, 0.045, 8, 40]} />
          <meshStandardMaterial color="#d4dedb" metalness={0.7} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0, height, 0]}>
        <sphereGeometry args={[radius, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#aebbb7"
          metalness={0.56}
          roughness={0.36}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, height + 0.08, 0]}>
        <cylinderGeometry args={[radius * 1.01, radius * 1.01, 0.12, 32]} />
        <meshStandardMaterial color="#73817e" metalness={0.65} roughness={0.32} />
      </mesh>
      <mesh position={[0, height + 0.52, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.82, 12]} />
        <meshStandardMaterial color="#aebbb7" metalness={0.64} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Tower({ position, height, radius = 0.58 }) {
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[radius, radius * 1.08, height, 24]} />
        <meshStandardMaterial color="#a6b0ad" metalness={0.7} roughness={0.29} />
      </mesh>
      {[0.08, 0.18, 0.9, 0.97].map((level) => (
        <mesh
          key={level}
          position={[0, height * level, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[radius * 1.06, 0.035, 8, 28]} />
          <meshStandardMaterial color="#d8e0de" metalness={0.73} roughness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, height + 0.1, 0]}>
        <cylinderGeometry args={[radius * 0.72, radius * 0.72, 0.22, 24]} />
        <meshStandardMaterial color="#65736f" metalness={0.65} roughness={0.34} />
      </mesh>
    </group>
  );
}

function PipeRun({ points, radius = 0.085, color = "#aab6b2" }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(
      points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    );
    return new THREE.TubeGeometry(curve, 56, radius, 10, false);
  }, [points, radius]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} metalness={0.72} roughness={0.27} />
    </mesh>
  );
}

function GasFlow({ count }) {
  const particles = useRef(null);
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-4.7, 4.15, 1.3),
        new THREE.Vector3(-1, 4.15, 1.3),
        new THREE.Vector3(0.85, 5.05, 0.1),
        new THREE.Vector3(3.1, 5.05, 0.1),
      ]),
    [],
  );

  useFrame(({ clock }) => {
    if (!particles.current) return;
    const time = clock.elapsedTime * 0.085;
    particles.current.children.forEach((particle, index) => {
      const progress = (index / count + time) % 1;
      particle.position.copy(curve.getPoint(progress));
    });
  });

  return (
    <group ref={particles}>
      {Array.from({ length: count }, (_, index) => (
        <mesh key={index}>
          <sphereGeometry args={[0.065, 8, 8]} />
          <meshBasicMaterial color="#c5e1a4" />
        </mesh>
      ))}
    </group>
  );
}

function PlantStructure({ isMobile }) {
  const fan = useRef(null);

  useFrame((_, delta) => {
    if (fan.current) fan.current.rotation.z += delta * 0.36;
  });

  return (
    <group position={[1.1, 0, 0]}>
      <mesh position={[0, 0.08, -0.3]}>
        <boxGeometry args={[21, 0.35, 13]} />
        <meshStandardMaterial color="#333c39" metalness={0.25} roughness={0.8} />
      </mesh>

      <Tank position={[3.7, 0.28, 1]} radius={2.25} height={5.8} />
      <Tank
        position={[-0.65, 0.28, -1.65]}
        radius={1.85}
        height={4.9}
        color="#9daaa6"
      />
      <Tank
        position={[-4.5, 0.28, 1]}
        radius={1.38}
        height={4.1}
        color="#83918d"
      />

      <group position={[-5.8, 0.27, -2.35]}>
        <Tower position={[0, 0, 0]} height={5.2} radius={0.63} />
        <Tower position={[1.55, 0, 0]} height={4.4} radius={0.52} />
        {!isMobile && (
          <Tower position={[3.03, 0, 0.1]} height={3.5} radius={0.48} />
        )}
      </group>

      <PipeRun
        points={[
          [-5.8, 2.9, 1.3],
          [-5.8, 4.05, 1.3],
          [-4.3, 4.05, 1.3],
          [-1, 4.05, 1.3],
          [0.85, 5.05, 0.1],
          [3.1, 5.05, 0.1],
        ]}
        color="#b4c0bc"
      />
      <PipeRun
        points={[
          [-2.7, 1.8, 3],
          [-2.7, 3.3, 3],
          [-0.6, 3.3, 3],
          [1.5, 3.3, 3],
          [2.4, 2.7, 3],
        ]}
        radius={0.065}
        color="#82928d"
      />
      <PipeRun
        points={[
          [1.1, 1.25, 4.2],
          [4.1, 1.25, 4.2],
          [5.8, 2.3, 4.2],
          [5.8, 3.8, 4.2],
        ]}
        radius={0.105}
        color="#ad9a79"
      />
      <GasFlow count={isMobile ? 5 : 10} />

      <mesh position={[3.7, 6.62, 1]}>
        <cylinderGeometry args={[0.32, 0.32, 0.15, 24]} />
        <meshStandardMaterial color="#c5d3cf" metalness={0.65} roughness={0.25} />
      </mesh>

      <group ref={fan} position={[-4.18, 4.45, -2.92]}>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.95, 0.1, 0.12]} />
          <meshStandardMaterial color="#bbc5c2" metalness={0.58} roughness={0.32} />
        </mesh>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.95, 0.1, 0.12]} />
          <meshStandardMaterial color="#bbc5c2" metalness={0.58} roughness={0.32} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.15, 16, 12]} />
          <meshStandardMaterial color="#d8e0de" metalness={0.7} roughness={0.26} />
        </mesh>
      </group>

      <mesh position={[1, 0.27, -5.8]}>
        <boxGeometry args={[15.4, 0.24, 0.22]} />
        <meshStandardMaterial color="#687672" metalness={0.64} roughness={0.36} />
      </mesh>
      <mesh position={[1, 1.06, -5.8]}>
        <boxGeometry args={[15.4, 0.08, 0.08]} />
        <meshStandardMaterial color="#bbc6c3" metalness={0.64} roughness={0.3} />
      </mesh>
      {[-5.8, 0, 7.8].map((x) => (
        <mesh key={x} position={[x + 1, 0.68, -5.8]}>
          <boxGeometry args={[0.09, 0.78, 0.09]} />
          <meshStandardMaterial color="#9eaaa6" metalness={0.58} roughness={0.38} />
        </mesh>
      ))}

      {[-7.6, -2, 3.4, 7.9].map((x) => (
        <group key={x} position={[x, 0, -4.4]}>
          <mesh position={[0, 1.1, 0]}>
            <boxGeometry args={[0.16, 2.2, 0.16]} />
            <meshStandardMaterial
              color="#71807b"
              metalness={0.58}
              roughness={0.38}
            />
          </mesh>
          <mesh position={[0, 2.22, 0]}>
            <boxGeometry args={[0.68, 0.14, 0.68]} />
            <meshStandardMaterial
              color="#889691"
              metalness={0.63}
              roughness={0.33}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function PlantScene({ journeyProgress }) {
  const { size, camera } = useThree();
  const isMobile = size.width < 700;
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 5.6, 25),
        new THREE.Vector3(-2.2, 5, 23),
        new THREE.Vector3(1.5, 4.8, 21.5),
        new THREE.Vector3(0.2, 5.2, 19.5),
      ]),
    [],
  );
  const targetCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.4, 3.05, 0),
        new THREE.Vector3(0.8, 3.15, 0),
        new THREE.Vector3(0.3, 3.1, 0),
        new THREE.Vector3(0, 3.05, 0),
      ]),
    [],
  );
  const desiredPosition = useMemo(() => new THREE.Vector3(), []);
  const lookAtPoint = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const progress = THREE.MathUtils.clamp(
      journeyProgress.current.progress,
      0,
      1,
    );
    cameraCurve.getPoint(progress, desiredPosition);
    if (isMobile) desiredPosition.x += 0.18;
    targetCurve.getPoint(progress, lookAtPoint);
    const smoothing = 1 - Math.exp(-delta * 3.5);
    camera.position.lerp(desiredPosition, smoothing);
    camera.lookAt(lookAtPoint);
  });

  return (
    <>
      <color attach="background" args={["#151a18"]} />
      <fog attach="fog" args={["#151a18", 28, 76]} />
      <ambientLight intensity={0.7} color="#c4d2cc" />
      <hemisphereLight args={["#d7e6df", "#27312e", 1.35]} />
      <directionalLight
        position={[-7, 15, 11]}
        intensity={3.4}
        color="#f0eadc"
      />
      <pointLight position={[7, 8, -8]} intensity={180} color="#a6c4ae" />
      <pointLight position={[-9, 5, 5]} intensity={95} color="#b8d7ca" />

      <mesh position={[0, -0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial color="#202725" roughness={0.88} metalness={0.18} />
      </mesh>
      <gridHelper
        args={[100, 64, "#35403d", "#29312f"]}
        position={[0, -0.165, 0]}
      />
      <PlantStructure isMobile={isMobile} />
    </>
  );
}

export default PlantScene;
