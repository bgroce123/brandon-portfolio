"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function Nodes({ count = 5 }: { count?: number }) {
  const group = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  const positions = useMemo(() => {
    // vertices scattered on a sphere - "attention, traffic, community, conversion" nodes
    const pts: [number, number, number][] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      pts.push([Math.cos(theta) * radius * 1.6, y * 1.6, Math.sin(theta) * radius * 1.6]);
    }
    return pts;
  }, [count]);

  const lines = useMemo(() => {
    const segs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const a = new THREE.Vector3(...positions[i]);
        const b = new THREE.Vector3(...positions[j]);
        if (a.distanceTo(b) < 2.1) segs.push([a, b]);
      }
    }
    return segs;
  }, [positions]);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = t * 0.09;
    group.current.rotation.x = Math.sin(t * 0.06) * 0.15;
    const px = (state.pointer.x * viewport.width) / 40;
    const py = (state.pointer.y * viewport.height) / 40;
    group.current.rotation.y += px * 0.02;
    group.current.rotation.x += -py * 0.02;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.62, 1]} />
        <meshBasicMaterial
          color="#4b57ff"
          wireframe
          transparent
          opacity={0.16}
        />
      </mesh>
      {lines.map(([a, b], i) => (
        <line key={i}>
          <bufferGeometry
            attach="geometry"
            onUpdate={(g) => g.setFromPoints([a, b])}
          />
          <lineBasicMaterial
            attach="material"
            color={i % 3 === 0 ? "#e8a33d" : "#4b57ff"}
            transparent
            opacity={0.35}
          />
        </line>
      ))}
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 ? 0.09 : 0.055, 16, 16]} />
          <meshBasicMaterial color={i === 0 ? "#e8a33d" : "#f3f1ea"} />
        </mesh>
      ))}
    </group>
  );
}

export default function SystemsSphere() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Nodes count={9} />
      </Canvas>
    </div>
  );
}
