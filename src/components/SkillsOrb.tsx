"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Float, Sphere, Text } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

const skills = [
  "React", "Next.js", "TypeScript", "Three.js", "WebGL", "GSAP",
  "Framer", "Tailwind", "Node.js", "tRPC", "Postgres", "Prisma",
  "GraphQL", "Redis", "Docker", "AWS", "Vercel", "Figma",
  "Zustand", "Vitest", "Playwright", "Rust",
];

function fibSphere(n: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * radius * r, y * r, Math.sin(theta) * radius * r));
  }
  return pts;
}

function Cloud() {
  const group = useRef<THREE.Group>(null!);
  const points = useMemo(() => fibSphere(skills.length, 2.2), []);
  useFrame((s, dt) => {
    if (group.current) {
      group.current.rotation.y += dt * 0.25;
      group.current.rotation.x += dt * 0.08;
    }
  });
  return (
    <group ref={group}>
      {points.map((p, i) => (
        <Billboard key={i} position={[p.x, p.y, p.z]}>
          <Text
            font="/skill-font.ttf"
            fontSize={0.22}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.005}
            outlineColor="#000000"
          >
            {skills[i]}
          </Text>
        </Billboard>
      ))}
      <Sphere args={[2.18, 48, 48]}>
        <meshBasicMaterial color="#0b0b12" transparent opacity={0.35} />
      </Sphere>
    </group>
  );
}

export default function SkillsOrb() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#a855f7" />
        <pointLight position={[-5, -5, -5]} intensity={0.6} color="#06b6d4" />
        <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
          <Cloud />
        </Float>
      </Suspense>
    </Canvas>
  );
}
