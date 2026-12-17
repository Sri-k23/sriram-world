import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { toWorld } from "./grid";
import { placeAt } from "../places";
import { DISC_TOP } from "../Places/Place";
import { toon, reducedMotion } from "./toon";
import { motion, nextStep, useGame } from "../store";

const STEP_TIME = 0.18; // seconds per tile
const HOP = 0.22;

/** Chunky avatar: tweens tile to tile with a small hop and squash/stretch. */
export function Avatar() {
  const root = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Group>(null!);

  useFrame((_, dt) => {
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
      if (motion.t === 1) useGame.getState().arrive(motion.to);
    }
    const t = motion.t;
    const [fx, fz] = toWorld(...motion.from);
    const [tx, tz] = toWorld(...motion.to);
    const e = t * t * (3 - 2 * t); // smoothstep
    const arc = Math.sin(Math.PI * t);
    const hf = placeAt(...motion.from) ? DISC_TOP : 0;
    const ht = placeAt(...motion.to) ? DISC_TOP : 0;
    root.current.position.set(fx + (tx - fx) * e, hf + (ht - hf) * e + (reducedMotion ? 0 : arc * HOP), fz + (tz - fz) * e);
    motion.x = root.current.position.x;
    motion.z = root.current.position.z;

    // turn toward travel direction (shortest angle)
    let d = motion.facing - root.current.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    root.current.rotation.y += d * Math.min(1, dt * 18);

    // squash on take-off/landing, stretch mid-air
    const s = reducedMotion || t >= 1 ? 1 : 1 + 0.12 * arc - 0.1 * Math.sin(Math.PI * 2 * t) ** 2;
    body.current.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
  });

  return (
    <group ref={root}>
      {/* soft contact shadow */}
      <mesh rotation-x={-Math.PI / 2} position-y={0.01} material={shadowMat}>
        <circleGeometry args={[0.26, 20]} />
      </mesh>
      <group ref={body}>
        <RoundedBox args={[0.42, 0.42, 0.34]} radius={0.12} position-y={0.3} material={toon("#FF7A59")} />
        <mesh position-y={0.7} material={toon("#F2C29B")}>
          <sphereGeometry args={[0.22, 20, 16]} />
        </mesh>
        {/* cap + brim */}
        <mesh position-y={0.84} material={toon("#14151A")}>
          <sphereGeometry args={[0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <mesh position={[0, 0.83, 0.14]} material={toon("#14151A")}>
          <boxGeometry args={[0.26, 0.03, 0.16]} />
        </mesh>
        {/* eyes */}
        <mesh position={[-0.07, 0.72, 0.2]} material={toon("#14151A")}>
          <sphereGeometry args={[0.03, 8, 8]} />
        </mesh>
        <mesh position={[0.07, 0.72, 0.2]} material={toon("#14151A")}>
          <sphereGeometry args={[0.03, 8, 8]} />
        </mesh>
        {/* backpack */}
        <RoundedBox args={[0.3, 0.32, 0.14]} radius={0.05} position={[0, 0.34, -0.22]} material={toon("#3D6BFF")} />
      </group>
    </group>
  );
}

const shadowMat = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.15, depthWrite: false });
