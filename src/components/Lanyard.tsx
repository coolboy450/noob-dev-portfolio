"use client";

/* 3D ID card on a lanyard. Rope is three rigid bodies joined by rope joints; the card
   hangs from the last one on a spherical joint, and can be grabbed and flung. */

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, extend, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import { site } from "@/lib/content";

extend({ MeshLineGeometry, MeshLineMaterial });

declare module "@react-three/fiber" {
  interface ThreeElements {
    meshLineGeometry: object;
    meshLineMaterial: object & {
      color?: string;
      depthTest?: boolean;
      resolution?: [number, number];
      useMap?: boolean | number;
      map?: THREE.Texture;
      repeat?: [number, number];
      lineWidth?: number;
    };
  }
}

import { CARD_PHOTO } from "./cardPhoto";

const W = 1.6;
const H = 2.25;

type Body = RapierRigidBody & { lerped?: THREE.Vector3 };

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

/** Draws the card front. Uses the owner's photo when /card/photo.jpg exists, otherwise the n_ mark. */
async function drawFront(photo: HTMLImageElement | null) {
  await document.fonts?.ready;
  const cw = 800;
  const ch = 1125;
  const cv = document.createElement("canvas");
  cv.width = cw;
  cv.height = ch;
  const c = cv.getContext("2d")!;
  const accent = "#A3E635";
  const ink = "#0D1117";
  const mono = `"IBM Plex Mono", ${getComputedStyle(document.body).fontFamily}`;
  const sans = getComputedStyle(document.body).fontFamily;

  c.fillStyle = ink;
  c.fillRect(0, 0, cw, ch);

  // dot grid, like the site background
  c.fillStyle = "#2A313C";
  for (let x = 20; x < cw; x += 40) for (let y = 20; y < ch; y += 40) c.fillRect(x, y, 3, 3);

  // header strip + slot hole
  c.fillStyle = accent;
  c.fillRect(0, 0, cw, 150);
  c.fillStyle = ink;
  roundRect(c, cw / 2 - 70, 40, 140, 26, 13);
  c.fill();
  c.font = `600 34px ${mono}`;
  c.textAlign = "left";
  c.fillText("DEV PASS", 48, 125);
  c.textAlign = "right";
  c.fillText("2026", cw - 48, 125);

  // photo frame
  const fx = 150;
  const fy = 210;
  const fs = 500;
  c.save();
  roundRect(c, fx, fy, fs, fs, 40);
  // dark frame with a green glow behind the cut-out photo
  const glow = c.createRadialGradient(fx + fs / 2, fy + fs * 0.45, 20, fx + fs / 2, fy + fs * 0.45, fs * 0.7);
  glow.addColorStop(0, "#2f4a14");
  glow.addColorStop(1, "#161B22");
  c.fillStyle = glow;
  c.fill();
  c.clip();
  if (photo) {
    const s = Math.max(fs / photo.width, fs / photo.height);
    const w = photo.width * s;
    const h = photo.height * s;
    // keep head and shoulders in frame: centre the crop at ~25% down the photo
    const oy = Math.min(fy, Math.max(fy + fs - h, fy + fs / 2 - h * 0.25));
    c.drawImage(photo, fx + (fs - w) / 2, oy, w, h);
  } else {
    c.fillStyle = "#E6EDF3";
    c.font = `600 260px ${mono}`;
    c.textAlign = "center";
    c.fillText("n", fx + fs / 2 - 60, fy + fs / 2 + 90);
    c.fillStyle = accent;
    c.fillText("_", fx + fs / 2 + 90, fy + fs / 2 + 90);
  }
  c.restore();
  c.strokeStyle = accent;
  c.lineWidth = 6;
  roundRect(c, fx, fy, fs, fs, 40);
  c.stroke();

  // name + role
  c.textAlign = "center";
  c.font = `600 84px ${mono}`;
  c.textAlign = "left";
  const parts: [string, string][] = [["noob", "#E6EDF3"], ["_", accent], ["dev", "#E6EDF3"]];
  let nx = cw / 2 - parts.reduce((w, [t]) => w + c.measureText(t).width, 0) / 2;
  for (const [t, col] of parts) {
    c.fillStyle = col;
    c.fillText(t, nx, 830);
    nx += c.measureText(t).width;
  }
  c.textAlign = "center";
  c.fillStyle = "#8B949E";
  c.font = `500 38px ${sans}`;
  c.fillText("Full-stack developer", cw / 2, 895);
  c.font = `400 30px ${mono}`;
  c.fillText("bots · web · automation", cw / 2, 945);

  // footer
  c.fillStyle = "#161B22";
  c.fillRect(0, ch - 120, cw, 120);
  c.fillStyle = accent;
  c.font = `400 30px ${mono}`;
  c.fillText(`> github.com/${site.githubUser}`, cw / 2, ch - 48);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function drawBack() {
  const cv = document.createElement("canvas");
  cv.width = 400;
  cv.height = 562;
  const c = cv.getContext("2d")!;
  c.fillStyle = "#161B22";
  c.fillRect(0, 0, 400, 562);
  c.fillStyle = "#2A313C";
  for (let x = 10; x < 400; x += 20) for (let y = 10; y < 562; y += 20) c.fillRect(x, y, 2, 2);
  c.fillStyle = "#A3E635";
  c.font = `600 120px "IBM Plex Mono", monospace`;
  c.textAlign = "center";
  c.fillText("n_", 200, 320);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawBand() {
  const cv = document.createElement("canvas");
  cv.width = 512;
  cv.height = 64;
  const c = cv.getContext("2d")!;
  c.fillStyle = "#A3E635";
  c.fillRect(0, 0, 512, 64);
  c.fillStyle = "#0D1117";
  c.font = `600 34px "IBM Plex Mono", monospace`;
  c.textBaseline = "middle";
  c.fillText("noob_dev  ·  noob_dev  ·", 10, 33);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function useCardTextures() {
  const [front, setFront] = useState<THREE.Texture | null>(null);
  const back = useMemo(() => drawBack(), []);
  const band = useMemo(() => drawBand(), []);
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => drawFront(img).then((t) => alive && setFront(t));
    img.onerror = () => drawFront(null).then((t) => alive && setFront(t));
    img.src = CARD_PHOTO;
    return () => {
      alive = false;
    };
  }, []);
  return { front, back, band };
}

function Band({ onGrab }: { onGrab?: () => void }) {
  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<Body>(null!);
  const j1 = useRef<Body>(null!);
  const j2 = useRef<Body>(null!);
  const j3 = useRef<Body>(null!);
  const card = useRef<Body>(null!);
  const { front, back, band: bandTex } = useCardTextures();

  const [vec] = useState(() => new THREE.Vector3());
  const [ang] = useState(() => new THREE.Vector3());
  const [rot] = useState(() => new THREE.Vector3());
  const [dir] = useState(() => new THREE.Vector3());
  const [curve] = useState(() => {
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]);
    c.curveType = "chordal";
    return c;
  });
  const size = useThree((s) => s.size);
  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  const seg = { type: "dynamic" as const, canSleep: true, colliders: false as const, angularDamping: 2, linearDamping: 2 };

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, H / 2 + 0.3, 0],
  ]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = dragged ? "grabbing" : "grab";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged && card.current) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp());
      card.current.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (!fixed.current || !j1.current || !j2.current || !j3.current || !card.current || !band.current) return;
    // smooth the middle points so the band doesn't jitter
    for (const r of [j1.current, j2.current]) {
      const t = r.translation();
      if (!r.lerped) r.lerped = new THREE.Vector3(t.x, t.y, t.z);
      const d = Math.max(0.1, Math.min(1, r.lerped.distanceTo(t as THREE.Vector3)));
      r.lerped.lerp(t as THREE.Vector3, Math.min(1, delta * (10 + d * 40)));
    }
    curve.points[0].copy(j3.current.translation() as THREE.Vector3);
    curve.points[1].copy(j2.current.lerped!);
    curve.points[2].copy(j1.current.lerped!);
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
    (band.current.geometry as unknown as MeshLineGeometry).setPoints(curve.getPoints(32));
    // gently turn the card back to face the viewer
    ang.copy(card.current.angvel() as THREE.Vector3);
    rot.copy(card.current.rotation() as unknown as THREE.Vector3);
    card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
  });

  const down = (e: ThreeEvent<PointerEvent>) => {
    if (!card.current) return;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const t = card.current.translation();
    drag(new THREE.Vector3().copy(e.point).sub(vec.set(t.x, t.y, t.z)));
    onGrab?.();
  };
  const up = (e: ThreeEvent<PointerEvent>) => {
    (e.target as Element).releasePointerCapture?.(e.pointerId);
    drag(false);
  };

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...seg} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...seg}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...seg} type={dragged ? "kinematicPosition" : "dynamic"}>
          <CuboidCollider args={[W / 2, H / 2, 0.01]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={up}
            onPointerDown={down}
          >
            <RoundedBox args={[W, H, 0.03]} radius={0.08} smoothness={4}>
              <meshPhysicalMaterial color="#161B22" roughness={0.4} clearcoat={1} clearcoatRoughness={0.2} />
            </RoundedBox>
            {front && (
              <mesh position={[0, 0, 0.0155]}>
                <planeGeometry args={[W - 0.04, H - 0.04]} />
                <meshPhysicalMaterial map={front} roughness={0.35} clearcoat={1} clearcoatRoughness={0.15} />
              </mesh>
            )}
            <mesh position={[0, 0, -0.0155]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[W - 0.04, H - 0.04]} />
              <meshPhysicalMaterial map={back} roughness={0.5} />
            </mesh>
            {/* metal clip */}
            <mesh position={[0, H / 2 + 0.12, 0]}>
              <boxGeometry args={[0.26, 0.22, 0.05]} />
              <meshStandardMaterial color="#8B949E" metalness={0.9} roughness={0.25} />
            </mesh>
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={[size.width, size.height]}
          useMap
          map={bandTex}
          repeat={[-3, 1]}
          lineWidth={1}
        />
      </mesh>
    </>
  );
}

export default function Lanyard({ onGrab }: { onGrab?: () => void }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 13], fov: 25 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent", touchAction: "pan-y" }}
      aria-hidden="true"
    >
      <ambientLight intensity={Math.PI} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60}>
        <Band onGrab={onGrab} />
      </Physics>
      <Environment blur={0.75}>
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#A3E635" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  );
}
