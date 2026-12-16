"use client";

/* Lightweight React Three Fiber scene: Scratch-style code blocks floating
   behind the hero editor. Loaded lazily, desktop-only, never with reduced motion,
   and paused whenever the hero is off-screen. */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

const COLORS = ["#4C97FF", "#9966FF", "#FFAB19", "#59C059", "#FF8C1A", "#CF63CF", "#4AA8CF", "#F5B400", "#1D5BF0"];

type BlockDef = { pos: [number, number, number]; rot: [number, number, number]; color: string; w: number; speed: number; phase: number };

function Block({ def }: { def: BlockDef }) {
  const ref = useRef<Group>(null);
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.getElapsedTime() * def.speed + def.phase;
    g.position.y = def.pos[1] + Math.sin(t) * 0.25;
    g.rotation.x = def.rot[0] + Math.sin(t * 0.7) * 0.15;
    g.rotation.y = def.rot[1] + t * 0.12;
  });
  return (
    <group ref={ref} position={def.pos} rotation={def.rot}>
      {/* block body */}
      <mesh castShadow={false}>
        <boxGeometry args={[def.w, 0.46, 0.34]} />
        <meshStandardMaterial color={def.color} roughness={0.45} metalness={0.05} />
      </mesh>
      {/* the little "notch" tab that makes it read as a Scratch block */}
      <mesh position={[-def.w / 2 + 0.38, -0.27, 0]}>
        <boxGeometry args={[0.3, 0.1, 0.34]} />
        <meshStandardMaterial color={def.color} roughness={0.45} />
      </mesh>
      {/* white input pill */}
      <mesh position={[def.w * 0.18, 0, 0.175]}>
        <boxGeometry args={[def.w * 0.32, 0.2, 0.02]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Star() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.z = t * 0.6;
    ref.current.rotation.y = Math.sin(t * 0.8) * 0.5;
    ref.current.position.y = 2.1 + Math.sin(t * 1.3) * 0.15;
  });
  return (
    <mesh ref={ref} position={[3.3, 2.1, -0.5]}>
      <octahedronGeometry args={[0.38, 0]} />
      <meshStandardMaterial color="#FFC531" emissive="#E59A00" emissiveIntensity={0.25} roughness={0.3} metalness={0.2} />
    </mesh>
  );
}

function Rig() {
  const group = useRef<Group>(null);
  const { pointer } = useThree();
  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += (pointer.x * 0.18 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.y * 0.1 - group.current.rotation.x) * 0.04;
  });
  const blocks = useMemo<BlockDef[]>(() => {
    const spots: [number, number, number][] = [
      [-3.4, 2.0, -1.5], [-2.6, -1.9, -0.8], [3.6, -1.6, -1.2], [2.4, 2.6, -2.2],
      [-4.2, 0.1, -2.6], [4.4, 0.6, -2.8], [0.2, -2.7, -2.4], [-0.9, 2.9, -3],
    ];
    return spots.map((pos, i) => ({
      pos,
      rot: [0.2 * (i % 3), 0.5 * i, 0.12 * ((i % 2) ? 1 : -1)],
      color: COLORS[i % COLORS.length],
      w: 1.2 + (i % 3) * 0.35,
      speed: 0.55 + (i % 4) * 0.12,
      phase: i * 1.3,
    }));
  }, []);
  return (
    <group ref={group}>
      {blocks.map((b, i) => <Block key={i} def={b} />)}
      <Star />
    </group>
  );
}

export default function HeroBlocks3D({ active }: { active: boolean }) {
  return (
    <Canvas
      className="sx-hero-canvas"
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} />
      <directionalLight position={[-5, -3, 2]} intensity={0.35} color="#BFD6FF" />
      <Rig />
    </Canvas>
  );
}
