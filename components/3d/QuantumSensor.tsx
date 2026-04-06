"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { KernelSize } from "postprocessing";
import * as THREE from "three";

// ── Constants ─────────────────────────────────────────────────────────────
const NUM_DIAMONDS   = 26;   // fluorescent nanodiamonds orbiting the sensor
const NUM_ORBITALS   = 3;    // orbital rings
const NUM_PARTICLES  = 180;  // background quantum noise particles

// Fluorescence diamond color palette (cyan ↔ violet — NV-center emission)
const DIAMOND_COLORS = [
  "#00f0ff", "#38bdf8", "#a855f7",
  "#22d3ee", "#7c3aed", "#06b6d4",
  "#818cf8", "#00e5ff",
] as const;

// ── Pre-compute diamond orbit positions ───────────────────────────────────
interface DiamondData {
  radius:  number;
  angle:   number;
  speed:   number;
  tilt:    number;
  color:   string;
  size:    number;
  ring:    number;
}

const diamonds: DiamondData[] = Array.from({ length: NUM_DIAMONDS }, (_, i) => {
  const ring   = i % NUM_ORBITALS;
  const radii  = [2.0, 3.1, 4.2];
  const speeds = [0.55, 0.35, 0.22];
  return {
    radius: radii[ring] + (Math.random() - 0.5) * 0.25,
    angle:  (i / NUM_DIAMONDS) * Math.PI * 2 + Math.random() * 0.4,
    speed:  speeds[ring] * (Math.random() > 0.5 ? 1 : -1),
    tilt:   (ring * Math.PI) / (NUM_ORBITALS * 1.5) + (Math.random() - 0.5) * 0.3,
    color:  DIAMOND_COLORS[i % DIAMOND_COLORS.length],
    size:   0.07 + Math.random() * 0.07,
    ring,
  };
});

// ── Particle field (quantum noise / biofluid analogy) ─────────────────────
const particlePositions = new Float32Array(NUM_PARTICLES * 3);
for (let i = 0; i < NUM_PARTICLES; i++) {
  const r     = 1.8 + Math.random() * 5.5;
  const theta = Math.random() * Math.PI * 2;
  const phi   = Math.acos(2 * Math.random() - 1);
  particlePositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
  particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  particlePositions[i * 3 + 2] = r * Math.cos(phi);
}

// ── Electrochemical sensing core (multi-shell sphere) ────────────────────
function SensingCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (outerRef.current) outerRef.current.rotation.y = t * 0.2;
    if (outerRef.current) outerRef.current.rotation.x = Math.sin(t * 0.15) * 0.3;
    if (innerRef.current) innerRef.current.rotation.y = -t * 0.35;
    if (pulseRef.current) {
      const s = 1 + Math.sin(t * 1.8) * 0.06;
      pulseRef.current.scale.setScalar(s);
      (pulseRef.current.material as THREE.MeshStandardMaterial).opacity =
        0.12 + Math.sin(t * 1.8) * 0.08;
    }
  });

  return (
    <>
      {/* Outer wireframe shell (sensor lattice) */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.0, 1]} />
        <meshStandardMaterial
          color="#00e5ff"
          emissive="#00e5ff"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Inner solid core (biomarker detection zone) */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[0.6, 2]} />
        <meshStandardMaterial
          color="#7c3aed"
          emissive="#a855f7"
          emissiveIntensity={1.4}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Pulsing detection halo */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[1.35, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.5}
          transparent
          opacity={0.12}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Solid core nucleus */}
      <mesh>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#e0f2fe"
          emissiveIntensity={3.5}
          roughness={0.0}
          metalness={1.0}
        />
      </mesh>
    </>
  );
}

// ── Orbital ring line ─────────────────────────────────────────────────────
function OrbitalRing({ radius, tilt, color }: { radius: number; tilt: number; color: string }) {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const N = 128;
    for (let i = 0; i <= N; i++) {
      const a = (i / N) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius]);

  return (
    <line rotation={[tilt, 0, tilt * 0.4]}>
      <bufferGeometry {...geo} />
      <lineBasicMaterial color={color} transparent opacity={0.18} />
    </line>
  );
}

// ── Fluorescent nanodiamond ───────────────────────────────────────────────
function NanoDiamond({ data, time }: { data: DiamondData; time: number }) {
  const angle = data.angle + time * data.speed;
  const x = Math.cos(angle) * data.radius;
  const z = Math.sin(angle) * data.radius;
  const y = Math.sin(angle * 1.7 + data.tilt) * 0.45;

  // NV-center fluorescence emission animation (flicker)
  const flicker = 1.8 + Math.sin(time * 4.1 + data.angle * 13) * 0.7;

  return (
    <mesh position={[x, y, z]}>
      <octahedronGeometry args={[data.size, 0]} />
      <meshStandardMaterial
        color={data.color}
        emissive={data.color}
        emissiveIntensity={flicker}
        roughness={0.0}
        metalness={0.4}
      />
    </mesh>
  );
}

// ── Connection lines (sensor network / biomarker detection paths) ─────────
function ConnectionLines() {
  const geo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const pairs = [
      [0, 0, 0], [1.2, 0.6, 0.8],
      [0, 0, 0], [-1.0, -0.5, 1.1],
      [0, 0, 0], [0.8, -0.9, -1.0],
      [0, 0, 0], [-1.1, 0.8, -0.6],
    ];
    pairs.forEach((p) => pts.push(new THREE.Vector3(p[0], p[1], p[2])));
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  return (
    <lineSegments>
      <bufferGeometry {...geo} />
      <lineBasicMaterial color="#00f0ff" transparent opacity={0.25} />
    </lineSegments>
  );
}

// ── Main animated scene ───────────────────────────────────────────────────
function QuantumSensorScene() {
  const groupRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();
  const timeRef = useRef(0);

  const particleGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    return g;
  }, []);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#38bdf8",
        size: 0.03,
        transparent: true,
        opacity: 0.35,
        sizeAttenuation: true,
      }),
    []
  );

  useFrame((state, delta) => {
    timeRef.current += delta;
    if (!groupRef.current) return;

    // Slow majestic Y-rotation
    groupRef.current.rotation.y += delta * 0.12;

    // Breathing scale
    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.4) * 0.015;
    groupRef.current.scale.setScalar(breathe);

    // Mouse-responsive tilt
    groupRef.current.rotation.x +=
      (mouse.y * 0.3 - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.z +=
      (mouse.x * 0.15 - groupRef.current.rotation.z) * 0.025;

    // Gentle vertical hover
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
  });

  const orbitRings = [
    { radius: 2.0, tilt: 0.3,  color: "#00e5ff" },
    { radius: 3.1, tilt: 1.05, color: "#a855f7" },
    { radius: 4.2, tilt: 1.8,  color: "#22d3ee" },
  ];

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[6, 8, 5]}   intensity={4}   color="#00e5ff" />
      <pointLight position={[-6, -8, -4]} intensity={2.5} color="#a855f7" />
      <pointLight position={[0, 0, 9]}   intensity={1.5} color="#ffffff" />
      <pointLight position={[0, 6, -6]}  intensity={1.2} color="#7c3aed" />

      <group ref={groupRef}>
        {/* Electrochemical biosensor core */}
        <SensingCore />

        {/* Orbital ring guides */}
        {orbitRings.map((r, i) => (
          <OrbitalRing key={i} radius={r.radius} tilt={r.tilt} color={r.color} />
        ))}

        {/* Fluorescent nanodiamonds */}
        {diamonds.map((d, i) => (
          <NanoDiamond key={i} data={d} time={timeRef.current} />
        ))}

        {/* Sensor network connection lines */}
        <ConnectionLines />

        {/* Ambient quantum particles */}
        <points geometry={particleGeo} material={particleMat} />
      </group>

      {/* Bloom post-processing — NV-center glow effect */}
      <EffectComposer>
        <Bloom
          kernelSize={KernelSize.LARGE}
          luminanceThreshold={0.04}
          luminanceSmoothing={0.85}
          intensity={2.2}
        />
      </EffectComposer>
    </>
  );
}

// ── Exported component ────────────────────────────────────────────────────
export function QuantumSensor() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 52 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        dpr={[1, 2]}
      >
        <QuantumSensorScene />
      </Canvas>
    </div>
  );
}
