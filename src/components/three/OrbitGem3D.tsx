"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import * as THREE from "three";

function GemMesh({ hovered }: { hovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (hovered ? 0.9 : 0.32);
      const targetScale = hovered ? 1.07 : 1;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 6, delta)
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.6) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.25}>
        {/* Refractive Glass Octahedron */}
        <mesh castShadow>
          <octahedronGeometry args={[0.92, 0]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transmission={0.92}
            ior={1.5}
            thickness={0.9}
            roughness={0.05}
            clearcoat={1}
            iridescence={0.5}
          />
        </mesh>

        {/* Electric Cobalt Orbital Ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[1.38, 0.032, 20, 96]} />
          <meshStandardMaterial color="#2563EB" roughness={0.25} metalness={0.4} />
        </mesh>

        {/* Sunlit Terracotta Accent Sphere */}
        <mesh position={[1.15, 0.52, 0.32]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial color="#D97706" roughness={0.28} metalness={0.35} />
        </mesh>
      </Float>
    </group>
  );
}

export function OrbitGem3D() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-[320px] w-full overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--bg-travertine)] sm:h-[380px]"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.2, 4.2], fov: 40 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#EDE9DF"]} />
        <Environment resolution={128} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFFFFF"
            position={[3, 4, 4]}
            scale={[6, 6, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#DBEAFE"
            position={[-4, -2, 2]}
            scale={[6, 6, 1]}
            target={[0, 0, 0]}
          />
        </Environment>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFFFFF" />
        <GemMesh hovered={hovered} />
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-[var(--muted)] uppercase">
        <span>Discover · Create · Grow</span>
        <span className="text-[var(--cobalt)]">Interactive 3D</span>
      </div>
    </div>
  );
}
