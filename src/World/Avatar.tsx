import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { toWorld } from "./grid";
import { placeAt } from "../places";
import { DISC_TOP } from "../Places/Place";
import { reducedMotion } from "./toon";
import { CHARACTERS, DEFAULT_LOOK, motion, nextStep, useGame } from "../store";

const STEP_TIME = 0.2; // seconds per tile
const HOP = 0.05;
const charUrl = (i: number) => `/models/people/character-${CHARACTERS[i] ?? CHARACTERS[0]}.glb`;

/** The visitor's explorer: tweens tile to tile and plays the character's walk/idle animations. */
export function Avatar() {
  const root = useRef<THREE.Group>(null!);
  const lastMove = useRef(0);

  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, 0.05);
    if (motion.t >= 1) {
      const n = nextStep();
      if (n) {
        motion.from = motion.to;
        motion.to = n;
        motion.t = 0;
      }
    }
    if (motion.t < 1) {
      motion.t = Math.min(1, motion.t + dt / STEP_TIME);
      lastMove.current = clock.elapsedTime;
      if (motion.t === 1) useGame.getState().arrive(motion.to);
    }
    const t = motion.t;
    const [fx, fz] = toWorld(...motion.from);
    const [tx, tz] = toWorld(...motion.to);
    const hf = placeAt(...motion.from) ? DISC_TOP : 0;
    const ht = placeAt(...motion.to) ? DISC_TOP : 0;
    const arc = reducedMotion ? 0 : Math.sin(Math.PI * t) * HOP;
    root.current.position.set(fx + (tx - fx) * t, hf + (ht - hf) * t + arc, fz + (tz - fz) * t);
    motion.x = root.current.position.x;
    motion.z = root.current.position.z;
    motion.walking = clock.elapsedTime - lastMove.current < 0.1;

    if (useGame.getState().phase === "avatar") {
      root.current.rotation.y += dt * 0.9; // slow turntable while choosing a character
      motion.facing = root.current.rotation.y;
    }
    let d = motion.facing - root.current.rotation.y; // turn toward travel direction (shortest angle)
    d = Math.atan2(Math.sin(d), Math.cos(d));
    root.current.rotation.y += d * Math.min(1, dt * 14);
  });

  const char = useGame((s) => (s.phase === "avatar" ? s.draft : (s.look ?? DEFAULT_LOOK)).char);
  return (
    <group ref={root}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.01} material={shadowMat}>
        <circleGeometry args={[0.26, 20]} />
      </mesh>
      <Suspense fallback={null}>
        <Character key={char} url={charUrl(char)} />
      </Suspense>
    </group>
  );
}

function Character({ url }: { url: string }) {
  const g = useRef<THREE.Group>(null!);
  const { scene, animations } = useGLTF(url);
  const { actions } = useAnimations(animations, g);
  const current = useRef<string>("");

  // play the "wave hello" (emote-yes) once when a character appears, then idle
  useEffect(() => {
    const hi = actions["emote-yes"];
    if (!hi || reducedMotion) return;
    hi.reset().setLoop(THREE.LoopOnce, 1).fadeIn(0.1).play();
    current.current = "emote-yes";
    const id = setTimeout(() => (current.current = ""), 1100);
    return () => clearTimeout(id);
  }, [actions]);

  useFrame(() => {
    if (current.current === "emote-yes") return;
    const want = motion.walking && !reducedMotion ? "walk" : "idle";
    if (want === current.current) return;
    actions[current.current]?.fadeOut(0.15);
    actions[want]?.reset().fadeIn(0.15).play();
    current.current = want;
  });

  return (
    <group ref={g} scale={1.2}>
      <primitive object={scene} />
    </group>
  );
}

const shadowMat = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.16, depthWrite: false });
CHARACTERS.forEach((_, i) => i < 2 && useGLTF.preload(charUrl(i)));
