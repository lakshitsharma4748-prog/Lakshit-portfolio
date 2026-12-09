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
          color="#a855f7"
          emissive="#4c1d95"
          emissiveIntensity={0.4}
          roughness={0.15}
          metalness={0.6}
          distort={0.45}
          speed={2.2}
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
        <Torus args={[2.2, 0.015, 16, 200]}>
          <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={1.5} />
        </Torus>
      </group>
      <group ref={g2}>
        <Torus args={[2.6, 0.01, 16, 200]} rotation={[Math.PI / 3, 0, 0]}>
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={1.4} />
        </Torus>
      </group>
    </>
  );
}

function FloatingKnots() {
  return (
    <>
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <TorusKnot args={[0.25, 0.08, 120, 16]} position={[2.6, 1.4, -1]}>
          <meshStandardMaterial color="#06b6d4" emissive="#0e7490" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
        </TorusKnot>
      </Float>
      <Float speed={1.2} rotationIntensity={1.4} floatIntensity={1.8}>
        <TorusKnot args={[0.22, 0.07, 120, 16]} position={[-2.8, -1.2, -0.5]}>
          <meshStandardMaterial color="#ec4899" emissive="#9d174d" emissiveIntensity={0.8} metalness={0.8} roughness={0.2} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} rotationIntensity={0.8} floatIntensity={1.5}>
        <mesh position={[-2.5, 1.6, -1.5]}>
          <boxGeometry args={[0.35, 0.35, 0.35]} />
          <meshStandardMaterial color="#f59e0b" emissive="#92400e" emissiveIntensity={0.6} metalness={0.7} roughness={0.25} />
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
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#a855f7" />
        <pointLight position={[5, -3, 2]} intensity={0.6} color="#06b6d4" />

        <Stars radius={60} depth={30} count={2500} factor={3} saturation={0} fade speed={0.5} />
        <Sparkles count={60} scale={8} size={2.4} speed={0.5} color="#a855f7" />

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
