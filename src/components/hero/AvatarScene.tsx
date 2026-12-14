"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { createAvatar, type AvatarHandle } from "@/lib/avatar/createAvatar";

// Cena 3D do hero: o boneco, a luz nas cores da marca e uma nuvem de partículas que reage ao mouse.
// Este arquivo só roda no navegador (é carregado com next/dynamic e ssr: false).

export type Aim = { x: number; y: number };
export type SceneApi = { hop: () => void; nod: () => void };

type Props = {
  aim: MutableRefObject<Aim>;
  docked: boolean;
  low: boolean;
  active: boolean;
  onReady: (api: SceneApi) => void;
};

function Framing({ docked, headY }: { docked: boolean; headY: number }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const span = docked ? 1.95 : 3.0; // altura visível: só o rosto no canto; da cintura para cima no topo
    const targetY = docked ? headY - 0.05 : 3.0;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const fitH = span / 2 / tan;
    const fitW = (span * 0.62) / 2 / tan / (size.width / size.height);
    cam.position.set(0, targetY + 0.15, Math.max(fitH, fitW) * 1.08);
    cam.lookAt(0, targetY, 0);
    cam.updateProjectionMatrix();
  }, [camera, size, docked, headY]);
  return null;
}

function Avatar({ aim, low, onLoaded }: { aim: MutableRefObject<Aim>; low: boolean; onLoaded: (a: AvatarHandle) => void }) {
  const [avatar, setAvatar] = useState<AvatarHandle | null>(null);
  const t = useRef(0);

  useEffect(() => {
    let alive = true;
    createAvatar({ low }).then((a) => {
      if (!alive) return;
      setAvatar(a);
      onLoaded(a);
    });
    return () => {
      alive = false;
    };
  }, [low, onLoaded]);

  useFrame((_, dt) => {
    if (!avatar) return;
    const d = Math.min(dt, 0.05);
    t.current += d;
    avatar.update(t.current, d, aim.current);
  });

  return avatar ? <primitive object={avatar.object} /> : null;
}

// nuvem de pontos azuis e laranja em volta do boneco (aleatória, mas sempre igual: semente fixa)
function makeParticles(count: number) {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const pos = new Float32Array(count * 3),
    col = new Float32Array(count * 3);
  const blue = new THREE.Color("#6d9bff"),
    orange = new THREE.Color("#ff9a4d");
  for (let i = 0; i < count; i++) {
    const a = rand() * Math.PI * 2,
      r = 1.5 + rand() * 1.8;
    pos.set([Math.cos(a) * r, 1.6 + rand() * 2.9, Math.sin(a) * r - 0.8], i * 3);
    col.set((rand() < 0.7 ? blue : orange).toArray(), i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

function Particles({ aim, count }: { aim: MutableRefObject<Aim>; count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => makeParticles(count), [count]);

  useFrame((_, dt) => {
    const p = ref.current;
    if (!p) return;
    // gira devagar e inclina na direção do mouse
    p.rotation.y += dt * 0.05;
    p.rotation.x += (aim.current.y * 0.12 - p.rotation.x) * Math.min(1, dt * 3);
    p.position.x += (aim.current.x * 0.25 - p.position.x) * Math.min(1, dt * 3);
  });

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.035} vertexColors transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}

export default function AvatarScene({ aim, docked, low, active, onReady }: Props) {
  const [headY, setHeadY] = useState(3.4);
  const onLoaded = useCallback(
    (a: AvatarHandle) => {
      setHeadY(a.headCenter.y);
      onReady({ hop: a.hop, nod: a.nod });
    },
    [onReady],
  );

  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      resize={{ offsetSize: true, scroll: false }}
      dpr={[1, low ? 1.5 : 2]}
      gl={{ antialias: !low, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 30, near: 0.1, far: 100, position: [0, 3, 9] }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      {/* luz: chave branca, contraluz laranja e azul (cores da marca) */}
      <hemisphereLight args={["#e6eeff", "#1a2547", 1.25]} />
      <directionalLight position={[2.5, 5, 6]} intensity={2.3} />
      <directionalLight position={[-5, 3, -3]} intensity={3.2} color="#ff8a3d" />
      <directionalLight position={[5, 2.5, -3]} intensity={3.4} color="#4d86ff" />
      <Framing docked={docked} headY={headY} />
      <Avatar aim={aim} low={low} onLoaded={onLoaded} />
      {!docked && <Particles aim={aim} count={low ? 70 : 150} />}
    </Canvas>
  );
}
