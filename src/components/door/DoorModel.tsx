import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import type { Door, Metal } from "@/lib/doors";

const LEAF_W = 0.9;
const LEAF_H = 2.1;
const LEAF_T = 0.045;
const FRAME_W = 0.09;
const FRAME_D = 0.15;
const TRANSOM_H = 0.32;
const OPEN_ANGLE = 1.25;

type Vec3 = [number, number, number];

/** Paints a wood surface; the seed keeps each door's grain the same on every draw. */
function paintWood({ base, grain, strength }: Door["wood"]): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 620; i++) {
      const x = random() * 512;
      const drift = (random() - 0.5) * 14;
      ctx.strokeStyle = random() > 0.28 ? grain : "#ffffff";
      ctx.globalAlpha = strength * random() * (ctx.strokeStyle === "#ffffff" ? 0.12 : 0.55);
      ctx.lineWidth = 0.4 + random() * 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.bezierCurveTo(x + drift, 340, x - drift, 680, x + drift / 2, 1024);
      ctx.stroke();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

const METALS: Record<Metal, { color: string; roughness: number; metalness: number }> = {
  silver: { color: "#c9c4bb", roughness: 0.28, metalness: 1 },
  gold: { color: "#d3a546", roughness: 0.24, metalness: 1 },
  black: { color: "#141414", roughness: 0.42, metalness: 0.6 },
};

interface Materials {
  wood: THREE.Material;
  groove: THREE.Material;
  metal: THREE.Material;
  gold: THREE.Material;
}

function useMaterials(door: Door): Materials {
  const materials = useMemo(() => {
    const map = paintWood(door.wood);
    return {
      map,
      wood: new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 0.6, roughness: 0.52 }),
      groove: new THREE.MeshStandardMaterial({
        color: new THREE.Color(door.wood.grain).multiplyScalar(0.55),
        roughness: 0.9,
      }),
      metal: new THREE.MeshStandardMaterial(METALS[door.metal]),
      gold: new THREE.MeshStandardMaterial(METALS.gold),
    };
  }, [door]);
  useEffect(
    () => () => {
      for (const item of Object.values(materials)) item.dispose();
    },
    [materials],
  );
  return materials;
}

function Box({
  at,
  size,
  material,
  turn = 0,
}: {
  at: Vec3;
  size: Vec3;
  material: THREE.Material;
  turn?: number;
}) {
  return (
    <mesh position={at} rotation-z={turn} material={material} castShadow receiveShadow>
      <boxGeometry args={size} />
    </mesh>
  );
}

/** Four strips around a rectangle: a raised moulding or a cut line. */
function Outline({
  y,
  w,
  h,
  strip,
  depth,
  material,
}: {
  y: number;
  w: number;
  h: number;
  strip: number;
  depth: number;
  material: THREE.Material;
}) {
  return (
    <>
      <Box at={[0, y + h / 2, depth / 2]} size={[w + strip, strip, depth]} material={material} />
      <Box at={[0, y - h / 2, depth / 2]} size={[w + strip, strip, depth]} material={material} />
      <Box at={[w / 2, y, depth / 2]} size={[strip, h - strip, depth]} material={material} />
      <Box at={[-w / 2, y, depth / 2]} size={[strip, h - strip, depth]} material={material} />
    </>
  );
}

function RaisedPanel({ y, w, h, m }: { y: number; w: number; h: number; m: Materials }) {
  return (
    <>
      <Outline y={y} w={w} h={h} strip={0.034} depth={0.016} material={m.wood} />
      <Outline y={y} w={w - 0.044} h={h - 0.044} strip={0.012} depth={0.009} material={m.wood} />
      <Outline y={y} w={w + 0.042} h={h + 0.042} strip={0.004} depth={0.0015} material={m.groove} />
      <Outline y={y} w={w - 0.06} h={h - 0.06} strip={0.004} depth={0.0015} material={m.groove} />
    </>
  );
}

function Inlay({
  from,
  to,
  material,
}: {
  from: [number, number];
  to: [number, number];
  material: THREE.Material;
}) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  return (
    <Box
      at={[(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, 0.002]}
      size={[Math.hypot(dx, dy), 0.007, 0.004]}
      turn={Math.atan2(dy, dx)}
      material={material}
    />
  );
}

const RIBS = Array.from({ length: 35 }, (_, i) => -0.425 + i * 0.025);
const BEADS = Array.from({ length: 7 }, (_, i) => -0.255 + i * 0.085);

/** Surface decoration for one face, drawn on z = 0 and facing +z. */
function FaceDesign({ door, m }: { door: Door; m: Materials }) {
  switch (door.design) {
    case "panels":
      return (
        <>
          <RaisedPanel y={0.33} w={0.46} h={1.0} m={m} />
          <RaisedPanel y={-0.61} w={0.46} h={0.58} m={m} />
        </>
      );
    case "beads":
      return (
        <>
          <Outline y={0} w={0.68} h={1.86} strip={0.005} depth={0.0015} material={m.groove} />
          {BEADS.map((x) => (
            <Box key={x} at={[x, 0, 0.0008]} size={[0.005, 1.85, 0.0015]} material={m.groove} />
          ))}
        </>
      );
    case "diagonal":
      return (
        <>
          <Outline y={0} w={0.68} h={1.86} strip={0.004} depth={0.0015} material={m.groove} />
          <Inlay from={[-0.338, 0.26]} to={[0.338, -0.62]} material={m.metal} />
          <Inlay from={[-0.17, 0.04]} to={[0.338, 0.52]} material={m.metal} />
        </>
      );
    case "goldLines":
      return (
        <>
          <Outline y={0} w={0.68} h={1.86} strip={0.004} depth={0.0015} material={m.groove} />
          {[0.76, 0.66, 0.05, -0.05, -0.64, -0.74].map((y) => (
            <Inlay key={y} from={[-0.336, y]} to={[0.336, y]} material={m.gold} />
          ))}
        </>
      );
    case "goldVertical":
      return (
        <>
          <Outline y={0} w={0.68} h={1.86} strip={0.004} depth={0.0015} material={m.groove} />
          {[0.09, 0.19].map((x) => (
            <Inlay key={x} from={[x, -0.92]} to={[x, 0.92]} material={m.gold} />
          ))}
        </>
      );
    case "armoured":
      return (
        <>
          {RIBS.map((x) => (
            <Box
              key={x}
              at={[x, 0, 0.003]}
              size={[0.015, LEAF_H - 0.03, 0.006]}
              material={m.wood}
            />
          ))}
          <Box at={[-0.225, 0.7, 0.006]} size={[0.026, 0.68, 0.012]} material={m.gold} />
          <Box at={[0.15, -0.68, 0.006]} size={[0.026, 0.72, 0.012]} material={m.gold} />
        </>
      );
    case "flat":
      return <Outline y={0} w={0.68} h={1.86} strip={0.005} depth={0.0015} material={m.groove} />;
  }
}

function Knob({
  at,
  radius,
  depth,
  material,
}: {
  at: Vec3;
  radius: number;
  depth: number;
  material: THREE.Material;
}) {
  return (
    <mesh position={at} rotation-x={Math.PI / 2} material={material} castShadow>
      <cylinderGeometry args={[radius, radius, depth, 32]} />
    </mesh>
  );
}

/** `side` is where the lock edge sits on this face: -1 left, 1 right. */
function Handle({ door, m, side }: { door: Door; m: Materials; side: 1 | -1 }) {
  const x = side * 0.385;
  if (door.design === "armoured") {
    return (
      <>
        <Box at={[side * 0.31, 0.05, 0.062]} size={[0.034, 0.72, 0.024]} material={m.metal} />
        <Knob at={[side * 0.31, 0.32, 0.03]} radius={0.011} depth={0.05} material={m.metal} />
        <Knob at={[side * 0.31, -0.22, 0.03]} radius={0.011} depth={0.05} material={m.metal} />
        <Knob at={[side * 0.4, 0.42, 0.014]} radius={0.032} depth={0.028} material={m.metal} />
        <Knob at={[side * 0.4, -0.18, 0.014]} radius={0.032} depth={0.028} material={m.metal} />
        <mesh position={[0, 0.47, 0.02]} material={m.metal} castShadow>
          <torusGeometry args={[0.05, 0.011, 16, 40]} />
        </mesh>
        <Knob at={[0, 0.52, 0.012]} radius={0.02} depth={0.024} material={m.metal} />
      </>
    );
  }
  return (
    <>
      <Box at={[x, -0.05, 0.005]} size={[0.054, 0.054, 0.01]} material={m.metal} />
      <Knob at={[x, -0.05, 0.03]} radius={0.01} depth={0.05} material={m.metal} />
      <Box at={[x - side * 0.055, -0.05, 0.055]} size={[0.135, 0.019, 0.013]} material={m.metal} />
      <Box at={[x, -0.145, 0.005]} size={[0.054, 0.054, 0.01]} material={m.metal} />
      <Knob at={[x, -0.145, 0.013]} radius={0.012} depth={0.008} material={m.groove} />
    </>
  );
}

function Frame({ door, m }: { door: Door; m: Materials }) {
  const transom = door.transom ? TRANSOM_H : 0;
  const height = LEAF_H + 0.01 + transom;
  const jambX = LEAF_W / 2 + 0.006 + FRAME_W / 2;
  const outer = LEAF_W + 0.012 + FRAME_W * 2;
  return (
    <>
      <Box at={[-jambX, height / 2, 0]} size={[FRAME_W, height, FRAME_D]} material={m.wood} />
      <Box at={[jambX, height / 2, 0]} size={[FRAME_W, height, FRAME_D]} material={m.wood} />
      <Box at={[0, height + FRAME_W / 2, 0]} size={[outer, FRAME_W, FRAME_D]} material={m.wood} />
      {/* The stop the leaf closes against */}
      <Box at={[-0.447, LEAF_H / 2, -0.012]} size={[0.016, LEAF_H, 0.03]} material={m.wood} />
      {door.transom && (
        <group position={[0, LEAF_H + 0.01 + TRANSOM_H / 2, 0]}>
          <Box at={[0, 0, 0]} size={[LEAF_W + 0.012, TRANSOM_H, 0.09]} material={m.wood} />
          {door.design === "goldLines" &&
            [1, -1].map((face) => (
              <group key={face} position-z={face * 0.045} rotation-y={face === 1 ? 0 : Math.PI}>
                <Inlay from={[-0.44, 0.05]} to={[0.44, 0.05]} material={m.gold} />
                <Inlay from={[-0.44, -0.05]} to={[0.44, -0.05]} material={m.gold} />
              </group>
            ))}
        </group>
      )}
    </>
  );
}

export function DoorModel({ door, open }: { door: Door; open: boolean }) {
  const materials = useMaterials(door);
  const hinge = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!hinge.current) return;
    hinge.current.rotation.y = THREE.MathUtils.damp(
      hinge.current.rotation.y,
      open ? OPEN_ANGLE : 0,
      4,
      Math.min(delta, 0.05),
    );
  });

  const leafZ = 0.03;
  return (
    <group>
      <Frame door={door} m={materials} />
      <group ref={hinge} position={[LEAF_W / 2, 0, leafZ + LEAF_T / 2]}>
        <group position={[-LEAF_W / 2, LEAF_H / 2 + 0.004, -LEAF_T / 2]}>
          <Box
            at={[0, 0, 0]}
            size={[LEAF_W - 0.004, LEAF_H - 0.004, LEAF_T]}
            material={materials.wood}
          />
          <group position-z={LEAF_T / 2}>
            <FaceDesign door={door} m={materials} />
            <Handle door={door} m={materials} side={-1} />
          </group>
          <group position-z={-LEAF_T / 2} rotation-y={Math.PI}>
            <FaceDesign door={door} m={materials} />
            <Handle door={door} m={materials} side={1} />
          </group>
        </group>
        {[0.25, 1.05, 1.85].map((y) => (
          <mesh key={y} position={[0.004, y, 0.004]} material={materials.metal} castShadow>
            <cylinderGeometry args={[0.009, 0.009, 0.11, 16]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
