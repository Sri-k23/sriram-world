import { Suspense, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Island } from "./Island";
import { Decor, Sparks } from "./Props";
import { Avatar } from "./Avatar";
import { Place } from "../Places/Place";
import { places } from "../places";
import { motion, useGame } from "../store";
import { reducedMotion, toon } from "./toon";

const SKY = "#CFE8FF";
const smooth = (t: number) => t * t * (3 - 2 * t);
const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

/**
 * One camera, two shots: a slow orbit over the whole city (opener) and a follow shot behind the
 * avatar (play). `fly` blends between them, so pressing "Enter the world" swoops down to street level.
 */
function CameraRig() {
  const fly = useRef(useGame.getState().phase === "play" ? 1 : 0);
  const ang = useRef(0.55);
  const follow = useRef(new THREE.Vector3(motion.x, 0.4, motion.z));
  const v = useRef({ over: new THREE.Vector3(), near: new THREE.Vector3(), look: new THREE.Vector3(), want: new THREE.Vector3() }).current;

  useFrame(({ camera, size }, dt) => {
    dt = Math.min(dt, 0.05);
    const phase = useGame.getState().phase;
    const play = phase === "play" || phase === "avatar";
    const build = phase === "avatar";
    const touring = useGame.getState().tour !== null; // keep the explorer above the tour card
    fly.current = reducedMotion ? (play ? 1 : 0) : THREE.MathUtils.clamp(fly.current + (play ? dt : -dt) / 2, 0, 1);
    const e = smooth(fly.current);
    const portrait = size.width < size.height;
    if (!play && !reducedMotion) ang.current += dt * 0.07;

    const R = portrait ? 30 : 19;
    v.over.set(Math.sin(ang.current) * R, R * 0.7, Math.cos(ang.current) * R);
    const k = (portrait ? 1.3 : 1) * (build ? 0.42 : 1); // builder: close-up on the avatar
    v.near.set(0, 7.2 * k, 7.4 * k);

    // look slightly ahead of the avatar on touch so the D-pad and sheet don't cover it
    v.want.set(motion.x + (build && !portrait ? 0.9 : 0), build ? 0.55 : 0.4, motion.z + (build ? (portrait ? 1.9 : 0) : touring ? (portrait ? 3.4 : 1.4) : coarse ? 1.6 : 0.4));
    follow.current.lerp(v.want, 1 - Math.exp(-dt * 6));
    v.look.set(0, portrait ? -9 : -5, 0).lerp(follow.current, e); // opener: push the city into the top half, above the headline
    camera.position.copy(v.over).lerp(v.near, e).add(v.look);
    camera.lookAt(v.look);
  });
  return null;
}

export default function World() {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 40, near: 0.1, far: 160, position: [10, 14, 16] }}
      onCreated={() => requestAnimationFrame(() => useGame.getState().ready())}
      aria-hidden
    >
      <color attach="background" args={[SKY]} />
      <fog attach="fog" args={[SKY, 30, 85]} />
      <CameraRig />
      <ambientLight intensity={1.3} />
      <directionalLight position={[-4, 10, 6]} intensity={1.8} />
      {/* sea */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.85} material={toon("#7FCBF2")}>
        <circleGeometry args={[90, 48]} />
      </mesh>
      <Island />
      <Suspense fallback={null}>
        <Decor />
      </Suspense>
      <Sparks />
      {places.map((p) => (
        <Place key={p.id} place={p} />
      ))}
      <Avatar />
    </Canvas>
  );
}
