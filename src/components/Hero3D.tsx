"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
  Stars,
  Torus,
  TorusKnot,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function MorphingBlob() {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.x = t * 0.15;
      ref.current.rotation.y = t * 0.2;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.35, 8]}>
        <MeshDistortMaterial
          color="#5b4bb8"
          emissive="#1e1b3a"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.5}
          distort={0.38}
          speed={1.8}
        />
      </Icosahedron>
    </Float>
  );
}

function OrbitRings() {
  const g1 = useRef<THREE.Group>(null!);
  const g2 = useRef<THREE.Group>(null!);
  useFrame((s) => {
    const t = s.clock.getElapsedTime();
    if (g1.current) {
      g1.current.rotation.x = t * 0.3;
      g1.current.rotation.y = t * 0.25;
    }
    if (g2.current) {
      g2.current.rotation.x = -t * 0.2;
      g2.current.rotation.z = t * 0.3;
    }
  });
  return (
    <>
      <group ref={g1}>
        <Torus args={[2.2, 0.012, 16, 200]}>
          <meshStandardMaterial color="#8b7cf6" emissive="#8b7cf6" emissiveIntensity={0.8} transparent opacity={0.7} />
        </Torus>
      </group>
      <group ref={g2}>
        <Torus args={[2.6, 0.008, 16, 200]} rotation={[Math.PI / 3, 0, 0]}>
          <meshStandardMaterial color="#c4bdf0" emissive="#c4bdf0" emissiveIntensity={0.5} transparent opacity={0.5} />
        </Torus>
      </group>
    </>
  );
}

function FloatingKnots() {
  return (
    <>
      <Float speed={1.3} rotationIntensity={1} floatIntensity={1.6}>
        <TorusKnot args={[0.24, 0.07, 120, 16]} position={[2.7, 1.4, -1]}>
          <meshStandardMaterial color="#8b7cf6" emissive="#2a2550" emissiveIntensity={0.4} metalness={0.7} roughness={0.3} />
        </TorusKnot>
      </Float>
      <Float speed={1.1} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh position={[-2.8, -1.2, -0.5]}>
          <icosahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#6b6478" emissive="#1a1824" emissiveIntensity={0.3} metalness={0.6} roughness={0.35} />
        </mesh>
      </Float>
    </>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
        <pointLight position={[-5, -5, -5]} intensity={0.7} color="#8b7cf6" />
        <pointLight position={[5, -3, 2]} intensity={0.4} color="#c4bdf0" />

        <Stars radius={60} depth={30} count={2200} factor={3} saturation={0} fade speed={0.4} />
        <Sparkles count={40} scale={8} size={2} speed={0.4} color="#b8aef0" />

        <MorphingBlob />
        <OrbitRings />
        <FloatingKnots />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
          rotateSpeed={0.4}
        />
      </Suspense>
    </Canvas>
  );
}
