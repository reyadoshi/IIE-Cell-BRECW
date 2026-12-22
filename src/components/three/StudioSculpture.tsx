"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface StudioSculptureProps {
  progressRef: React.MutableRefObject<number>;
}

/**
 * Crystal-clear refractive 3D glass infinity ribbon with subtle iridescent
 * dispersion, casting soft warm shadows onto the #F7F5F0 alabaster canvas.
 */
export function StudioSculpture({ progressRef }: StudioSculptureProps) {
  const ribbonRef = useRef<THREE.Mesh>(null);

  const ribbonGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const segments = 120;
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      // Lemniscate / figure-8 infinity curve angled diagonally like the reference
      const x = Math.sin(t) * 2.85;
      const y = Math.sin(t * 2) * 0.72 + Math.sin(t) * 0.45;
      const z = Math.cos(t) * 0.95;
      points.push(new THREE.Vector3(x, y, z));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    const geom = new THREE.TubeGeometry(curve, 240, 0.22, 32, true);
    // Slightly flatten cross-section for an architectural glass ribbon look
    geom.scale(1, 0.78, 1.15);
    return geom;
  }, []);

  useFrame((state, delta) => {
    const p = progressRef.current;
    const t = state.clock.getElapsedTime();

    if (ribbonRef.current) {
      const targetRotY = state.pointer.x * 0.16 + p * Math.PI * 0.65 + Math.sin(t * 0.25) * 0.08;
      const targetRotX = -state.pointer.y * 0.1 + 0.18 + p * 0.25;
      const targetRotZ = 0.16 + Math.cos(t * 0.2) * 0.04;

      ribbonRef.current.rotation.y = THREE.MathUtils.damp(
        ribbonRef.current.rotation.y,
        targetRotY,
        4,
        delta
      );
      ribbonRef.current.rotation.x = THREE.MathUtils.damp(
        ribbonRef.current.rotation.x,
        targetRotX,
        4,
        delta
      );
      ribbonRef.current.rotation.z = THREE.MathUtils.damp(
        ribbonRef.current.rotation.z,
        targetRotZ,
        4,
        delta
      );
    }
  });

  return (
    <>
      <color attach="background" args={["#F7F5F0"]} />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#FFFFFF"
          position={[5, 6, 5]}
          scale={[10, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#DBEAFE"
          position={[-6, 4, 2]}
          scale={[8, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={2.0}
          color="#FEF3C7"
          position={[3, -3, 4]}
          scale={6}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.85} color="#FFFDF9" />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.8}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, -2, 3]} intensity={0.7} color="#E0E7FF" />

      <mesh ref={ribbonRef} geometry={ribbonGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.95}
          opacity={1}
          transparent
          ior={1.52}
          thickness={1.1}
          roughness={0.04}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.03}
          iridescence={0.65}
          iridescenceIOR={1.32}
          attenuationColor="#F7F5F0"
          attenuationDistance={3.5}
        />
      </mesh>

      <ContactShadows
        position={[0, -1.65, 0]}
        opacity={0.18}
        scale={14}
        blur={2.6}
        far={5}
        color="#57534E"
      />
    </>
  );
}
