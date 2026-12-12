import React, { useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';

import ProductionJourneyComplex from './ProductionJourneyComplex';
import EnvironmentLighting from './EnvironmentLighting';

const STAGE_SCROLL_ANCHORS = [
  0.15,
  0.25,
  0.35,
  0.45,
  0.55,
  0.65,
  0.75,
  0.85,
  0.95,
];

const CAMERA_WAYPOINTS = [
  [-74, 11, -36],
  [-65, 9, -29],
  [-42, 10, -20],
  [-25, 16, 24],
  [-2, 16, 14],
  [8, 13, 18],
  [22, 13, 13],
  [31, 10, 12],
  [52, 11, -29],
  [68, 18, -20],
  [70, 20, -16],
];

const FOCUS_WAYPOINTS = [
  [-56, 4, -18],
  [-54, 5, -18],
  [-31, 5, -12],
  [-14, 8, 2],
  [-2, 12, 2],
  [11, 10, 4],
  [24, 8, 0],
  [35, 3, 0],
  [51, 4, -14],
  [54, 4, -14],
  [48, 5, -6],
];

function SceneFallback({ onCreated }) {
  useEffect(() => {
    onCreated();
  }, [onCreated]);

  return (
    <div className="scene-fallback" aria-hidden="true">
      <span>ENGINEERED FOR A CIRCULAR FUTURE</span>
    </div>
  );
}

function getPathProgressAtWaypoints(curve, pointCount) {
  const divisions = 200;
  curve.arcLengthDivisions = divisions;
  const lengths = curve.getLengths(divisions);
  const totalLength = lengths[divisions] || 1;

  return Array.from({ length: pointCount }, (_, index) => {
    const sampleIndex = Math.round((index / (pointCount - 1)) * divisions);
    return lengths[sampleIndex] / totalLength;
  });
}

function mapScrollToPathProgress(scrollProgress, pathProgressAtWaypoints) {
  const progress = THREE.MathUtils.clamp(scrollProgress, 0, 1);
  const scrollAnchors = [0, ...STAGE_SCROLL_ANCHORS, 1];

  for (let index = 0; index < scrollAnchors.length - 1; index += 1) {
    if (progress <= scrollAnchors[index + 1]) {
      const segmentProgress =
        (progress - scrollAnchors[index]) /
        (scrollAnchors[index + 1] - scrollAnchors[index]);
      return THREE.MathUtils.lerp(
        pathProgressAtWaypoints[index],
        pathProgressAtWaypoints[index + 1],
        segmentProgress,
      );
    }
  }

  return 1;
}

function ProductionCameraRig({ journeyProgressRef }) {
  const { camera, size } = useThree();
  const cameraCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        CAMERA_WAYPOINTS.map((point) => new THREE.Vector3(...point)),
        false,
        'centripetal',
      ),
    [],
  );
  const focusCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        FOCUS_WAYPOINTS.map((point) => new THREE.Vector3(...point)),
        false,
        'centripetal',
      ),
    [],
  );
  const cameraPathProgress = useMemo(
    () => getPathProgressAtWaypoints(cameraCurve, CAMERA_WAYPOINTS.length),
    [cameraCurve],
  );
  const focusPathProgress = useMemo(
    () => getPathProgressAtWaypoints(focusCurve, FOCUS_WAYPOINTS.length),
    [focusCurve],
  );
  const cameraPosition = useMemo(() => new THREE.Vector3(), []);
  const lookAtPosition = useMemo(() => new THREE.Vector3(), []);
  const isMobile = size.width < 700;

  useFrame(() => {
    const scrollProgress = THREE.MathUtils.clamp(
      journeyProgressRef.current,
      0,
      1,
    );
    const pathProgress = mapScrollToPathProgress(
      scrollProgress,
      cameraPathProgress,
    );
    const focusProgress = mapScrollToPathProgress(
      scrollProgress,
      focusPathProgress,
    );

    cameraCurve.getPointAt(pathProgress, cameraPosition);
    focusCurve.getPointAt(focusProgress, lookAtPosition);
    camera.position.copy(cameraPosition);
    camera.lookAt(lookAtPosition);

    const targetFov = isMobile ? 52 : 44;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}

export default function PlantCanvas({ journeyProgressRef, onCreated }) {
  const isLowPowerDevice = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 700;
    const hasLimitedCores =
      typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 4;
    const hasLimitedMemory =
      typeof navigator !== 'undefined' && navigator.deviceMemory <= 4;

    return isMobile || hasLimitedCores || hasLimitedMemory;
  }, []);

  return (
    <Canvas
      className="journey-canvas"
      onCreated={onCreated}
      shadows={!isLowPowerDevice}
      dpr={isLowPowerDevice ? 0.8 : [1, 1.35]}
      gl={{
        antialias: false,
        powerPreference: isLowPowerDevice ? 'low-power' : 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1,
      }}
      fallback={<SceneFallback onCreated={onCreated} />}
      camera={{
        fov: 44,
        near: 0.5,
        far: 220,
        position: [-74, 11, -36],
      }}
    >
      <ProductionCameraRig journeyProgressRef={journeyProgressRef} />
      <EnvironmentLighting />
      <ProductionJourneyComplex scrollProgressRef={journeyProgressRef} />
      <AdaptiveDpr pixelated={isLowPowerDevice} />
    </Canvas>
  );
}
