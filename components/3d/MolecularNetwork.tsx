"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// ── Module-level data (no Math.random in render) ───────────────────────────

const NUM_NODES = 40;
const SPREAD = 6;

const nodePositions: THREE.Vector3[] = [];
for (let i = 0; i < NUM_NODES; i++) {
  nodePositions.push(
    new THREE.Vector3(
      (Math.random() - 0.5) * SPREAD,
      (Math.random() - 0.5) * SPREAD,
      (Math.random() - 0.5) * SPREAD * 0.4
    )
  );
}

const THRESHOLD = 2.2;
const edgePairs: [THREE.Vector3, THREE.Vector3][] = [];
for (let i = 0; i < NUM_NODES; i++) {
  for (let j = i + 1; j < NUM_NODES; j++) {
    if (nodePositions[i].distanceTo(nodePositions[j]) < THRESHOLD) {
      edgePairs.push([nodePositions[i].clone(), nodePositions[j].clone()]);
    }
  }
}

// Build LineSegments geometry for all edges
const edgeSegGeo = (() => {
  const positions = new Float32Array(edgePairs.length * 6);
  edgePairs.forEach(([a, b], i) => {
    positions[i * 6 + 0] = a.x; positions[i * 6 + 1] = a.y; positions[i * 6 + 2] = a.z;
    positions[i * 6 + 3] = b.x; positions[i * 6 + 4] = b.y; positions[i * 6 + 5] = b.z;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geo;
})();

const nodeFloatArray = new Float32Array(NUM_NODES * 3);
nodePositions.forEach((p, i) => {
  nodeFloatArray[i * 3] = p.x;
  nodeFloatArray[i * 3 + 1] = p.y;
  nodeFloatArray[i * 3 + 2] = p.z;
});

// Signal pulse edge
const PULSE_EDGE = edgePairs[Math.floor(edgePairs.length / 2)] ?? [
  new THREE.Vector3(0, 0, 0),
  new THREE.Vector3(1, 1, 0),
];

// ── React component ────────────────────────────────────────────────────────

function MolecularNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);
  const pulseT = useRef(0);

  const edgeLines = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({ color: "#0ea5e9", transparent: true, opacity: 0.3 });
    return new THREE.LineSegments(edgeSegGeo, mat);
  }, []);

  const nodeGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(nodeFloatArray, 3));
    return g;
  }, []);

  const nodeMat = useMemo(
    () => new THREE.PointsMaterial({ color: "#22d3ee", size: 0.12, transparent: true, opacity: 0.8, sizeAttenuation: true }),
    []
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x += delta * 0.05;
    }
    if (pulseRef.current) {
      pulseT.current = (pulseT.current + delta * 0.7) % 1;
      const pos = new THREE.Vector3().lerpVectors(PULSE_EDGE[0], PULSE_EDGE[1], pulseT.current);
      pulseRef.current.position.copy(pos);
      const s = 1 + Math.sin(pulseT.current * Math.PI) * 0.5;
      pulseRef.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={edgeLines} />
      <points geometry={nodeGeo} material={nodeMat} />

      {/* Hub spheres */}
      {nodePositions
        .filter((_, i) => i % 5 === 0)
        .map((p, i) => (
          <mesh key={i} position={p.toArray() as [number, number, number]}>
            <sphereGeometry args={[0.1, 12, 12]} />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.75} />
          </mesh>
        ))}

      {/* Animated signal pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.08, 10, 10]} />
        <meshBasicMaterial color="#f0abfc" transparent opacity={0.95} />
      </mesh>
    </group>
  );
}

export function MolecularNetworkScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={["#050505", 10, 20]} />
        <MolecularNetwork />
      </Canvas>
    </div>
  );
}
