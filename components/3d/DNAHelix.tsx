"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { KernelSize } from "postprocessing";
import * as THREE from "three";

// ── Constants ──────────────────────────────────────────────────────────────
const NUM_BASE_PAIRS = 36;          // more base pairs = denser helix
const HELIX_RADIUS   = 1.6;         // Å-proportional radius
const HELIX_HEIGHT   = 12;          // total height
const TURNS          = 3.5;         // full rotations
const TUBE_SEGMENTS  = 40;          // smoothness of backbone tube

// Base-pair colours (A-T:cyan/sky, G-C:violet/emerald) alternating
const BASE_COLORS_1 = ["#00f0ff", "#7c3aed", "#00f0ff", "#22c55e"] as const;
const BASE_COLORS_2 = ["#38bdf8", "#a855f7", "#38bdf8", "#4ade80"] as const;

// ── Module-level geometry helpers ─────────────────────────────────────────

function helixPoint(t: number, phase: number): THREE.Vector3 {
  const angle = t * TURNS * Math.PI * 2 + phase;
  const y     = t * HELIX_HEIGHT - HELIX_HEIGHT / 2;
  return new THREE.Vector3(
    Math.cos(angle) * HELIX_RADIUS,
    y,
    Math.sin(angle) * HELIX_RADIUS
  );
}

// Pre-sample backbone path points
const N_PATH = 200;
const path1Points: THREE.Vector3[] = [];
const path2Points: THREE.Vector3[] = [];
for (let i = 0; i <= N_PATH; i++) {
  const t = i / N_PATH;
  path1Points.push(helixPoint(t, 0));
  path2Points.push(helixPoint(t, Math.PI));
}

// Base-pair nodes
interface BasePair {
  p1: THREE.Vector3;
  p2: THREE.Vector3;
  color1: string;
  color2: string;
  t: number;
}
const basePairs: BasePair[] = [];
for (let i = 0; i < NUM_BASE_PAIRS; i++) {
  const t  = i / (NUM_BASE_PAIRS - 1);
  const ci = i % 4;
  basePairs.push({
    p1:     helixPoint(t, 0),
    p2:     helixPoint(t, Math.PI),
    color1: BASE_COLORS_1[ci],
    color2: BASE_COLORS_2[ci],
    t,
  });
}

// Floating ambient particles
const NUM_AMBIENT = 120;
const ambientPositions = new Float32Array(NUM_AMBIENT * 3);
for (let i = 0; i < NUM_AMBIENT; i++) {
  const r     = 3 + Math.random() * 4;
  const theta = Math.random() * Math.PI * 2;
  const phi   = Math.acos(2 * Math.random() - 1);
  ambientPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
  ambientPositions[i * 3 + 1] = (Math.random() - 0.5) * HELIX_HEIGHT * 1.2;
  ambientPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
}

// ── Backbone tube component ────────────────────────────────────────────────
function BackboneTube({
  points,
  color,
}: {
  points: THREE.Vector3[];
  color: string;
}) {
  const geo = useMemo(() => {
    const curve    = new THREE.CatmullRomCurve3(points);
    const tubeGeo  = new THREE.TubeGeometry(curve, TUBE_SEGMENTS * 3, 0.04, 8, false);
    return tubeGeo;
  }, [points]);

  return (
    <mesh geometry={geo}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.2}
        roughness={0.15}
        metalness={0.6}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

// ── Nucleotide atom sphere ─────────────────────────────────────────────────
function NucleotideSphere({
  position,
  color,
  size = 0.12,
}: {
  position: THREE.Vector3;
  color: string;
  size?: number;
}) {
  return (
    <mesh position={position.toArray() as [number, number, number]}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.5}
        roughness={0.1}
        metalness={0.3}
      />
    </mesh>
  );
}

// ── Base-pair rung (thin cylinder between strands) ─────────────────────────
function BasePairRung({ bp }: { bp: BasePair }) {
  const mid    = bp.p1.clone().lerp(bp.p2, 0.5);
  const dir    = bp.p2.clone().sub(bp.p1);
  const length = dir.length();
  const axis   = new THREE.Vector3(0, 1, 0);
  const quat   = new THREE.Quaternion().setFromUnitVectors(axis, dir.normalize());

  return (
    <mesh
      position={mid.toArray() as [number, number, number]}
      quaternion={quat}
    >
      <cylinderGeometry args={[0.018, 0.018, length, 8]} />
      <meshStandardMaterial
        color="#7dd3fc"
        emissive="#7dd3fc"
        emissiveIntensity={0.6}
        transparent
        opacity={0.55}
        roughness={0.3}
        metalness={0.4}
      />
    </mesh>
  );
}

// ── Main scene ────────────────────────────────────────────────────────────
function DNAScene() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse, viewport } = useThree();

  const ambientGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(ambientPositions, 3));
    return g;
  }, []);

  const ambientMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#38bdf8",
        size: 0.04,
        transparent: true,
        opacity: 0.45,
        sizeAttenuation: true,
      }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    // Graceful Y-axis rotation like a specimen under a scope
    groupRef.current.rotation.y += delta * 0.3;
    // Breathing scale
    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    groupRef.current.scale.setScalar(breathe);
    // Mouse tilt
    const targetX = mouse.y * 0.4;
    const targetZ = mouse.x * 0.2;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.02;
    // Subtle hover
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 8, 5]}  intensity={3} color="#00e5ff" />
      <pointLight position={[-5, -8, -5]} intensity={2} color="#a855f7" />
      <pointLight position={[0, 0, 8]}   intensity={1} color="#ffffff" />

      <group ref={groupRef}>
        {/* Phosphate-sugar backbone tubes */}
        <BackboneTube points={path1Points} color="#00e5ff" />
        <BackboneTube points={path2Points} color="#a855f7" />

        {/* Base pairs */}
        {basePairs.map((bp, i) => (
          <group key={i}>
            {/* Rung / hydrogen bond */}
            <BasePairRung bp={bp} />
            {/* Strand-1 nucleotide */}
            <NucleotideSphere position={bp.p1} color={bp.color1} size={0.13} />
            {/* Strand-2 nucleotide */}
            <NucleotideSphere position={bp.p2} color={bp.color2} size={0.13} />
            {/* Mid-rung connector atom (phosphate) */}
            <NucleotideSphere
              position={bp.p1.clone().lerp(bp.p2, 0.5)}
              color="#e0f2fe"
              size={0.05}
            />
          </group>
        ))}

        {/* Ambient floating particles */}
        <points geometry={ambientGeo} material={ambientMat} />
      </group>

      {/* Post-processing bloom for the glow effect */}
      <EffectComposer>
        <Bloom
          kernelSize={KernelSize.LARGE}
          luminanceThreshold={0.05}
          luminanceSmoothing={0.9}
          intensity={1.8}
        />
      </EffectComposer>
    </>
  );
}

// ── Exported component ─────────────────────────────────────────────────────
export function DNAHelix() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
        dpr={[1, 2]}
      >
        <DNAScene />
      </Canvas>
    </div>
  );
}
