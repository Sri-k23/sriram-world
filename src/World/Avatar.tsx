import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { toWorld } from "./grid";
import { placeAt } from "../places";
import { DISC_TOP } from "../Places/Place";
import { toon, reducedMotion } from "./toon";
import { DEFAULT_LOOK, LOOK, motion, nextStep, useGame } from "../store";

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

    if (useGame.getState().phase === "avatar") {
      root.current.rotation.y += dt * 0.9; // slow turntable while building the avatar
      motion.facing = root.current.rotation.y;
    }
    // turn toward travel direction (shortest angle)
    let d = motion.facing - root.current.rotation.y;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    root.current.rotation.y += d * Math.min(1, dt * 18);

    // squash on take-off/landing, stretch mid-air
    const s = reducedMotion || t >= 1 ? 1 : 1 + 0.12 * arc - 0.1 * Math.sin(Math.PI * 2 * t) ** 2;
    body.current.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s));
  });

  const look = useGame((s) => (s.phase === "avatar" ? s.draft : s.look ?? DEFAULT_LOOK));
  const skin = LOOK.skin[look.skin];
  const hairC = LOOK.hairColor[look.hairColor];
  const outfit = LOOK.outfit[look.outfit];
  const hair = LOOK.hair[look.hair];
  const extra = LOOK.extra[look.extra];

  return (
    <group ref={root}>
      {/* soft contact shadow */}
      <mesh rotation-x={-Math.PI / 2} position-y={0.01} material={shadowMat}>
        <circleGeometry args={[0.26, 20]} />
      </mesh>
      <group ref={body}>
        {/* legs + shoes */}
        {[-0.09, 0.09].map((x) => (
          <group key={x}>
            <mesh position={[x, 0.12, 0]} material={toon("#2B2E3A")}>
              <boxGeometry args={[0.12, 0.18, 0.14]} />
            </mesh>
            <RoundedBox args={[0.14, 0.07, 0.2]} radius={0.03} position={[x, 0.035, 0.02]} material={toon("#FFFFFF")} />
          </group>
        ))}
        {/* hoodie + arms + hands */}
        <RoundedBox args={[0.4, 0.34, 0.3]} radius={0.1} position-y={0.37} material={toon(outfit)} />
        {[-0.24, 0.24].map((x) => (
          <group key={x}>
            <RoundedBox args={[0.1, 0.26, 0.12]} radius={0.04} position={[x, 0.36, 0]} material={toon(outfit)} />
            <mesh position={[x, 0.21, 0]} material={toon(skin)}>
              <sphereGeometry args={[0.05, 10, 8]} />
            </mesh>
          </group>
        ))}
        {/* head */}
        <mesh position-y={0.73} material={toon(skin)}>
          <sphereGeometry args={[0.22, 20, 16]} />
        </mesh>
        <mesh position={[-0.07, 0.74, 0.2]} material={toon("#14151A")}>
          <sphereGeometry args={[0.028, 8, 8]} />
        </mesh>
        <mesh position={[0.07, 0.74, 0.2]} material={toon("#14151A")}>
          <sphereGeometry args={[0.028, 8, 8]} />
        </mesh>
        <mesh position={[0, 0.67, 0.205]} rotation-x={Math.PI / 2} material={toon("#B5523B")}>
          <torusGeometry args={[0.04, 0.01, 6, 12, Math.PI]} />
        </mesh>
        <Hair style={hair} color={hairC} />
        <Extra kind={extra} outfit={outfit} />
      </group>
    </group>
  );
}

function Hair({ style, color }: { style: string; color: string }) {
  const m = toon(color);
  if (style === "Shaved") {
    return (
      <mesh position-y={0.75} scale={1.02} material={m}>
        <sphereGeometry args={[0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.6]} />
      </mesh>
    );
  }
  return (
    <group>
      <mesh position-y={0.76} scale={1.08} material={m}>
        <sphereGeometry args={[0.22, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2.1]} />
      </mesh>
      {style === "Long" && (
        <RoundedBox args={[0.44, 0.36, 0.14]} radius={0.06} position={[0, 0.62, -0.13]} material={m} />
      )}
      {style === "Bun" && (
        <mesh position={[0, 1.0, -0.06]} material={m}>
          <sphereGeometry args={[0.1, 14, 10]} />
        </mesh>
      )}
      {style === "Curly" &&
        [[-0.14, 0.9, 0.05], [0.14, 0.9, 0.05], [0, 0.97, 0], [-0.1, 0.95, -0.12], [0.1, 0.95, -0.12], [0, 0.88, 0.14]].map((p, i) => (
          <mesh key={i} position={p as [number, number, number]} material={m}>
            <sphereGeometry args={[0.08, 10, 8]} />
          </mesh>
        ))}
    </group>
  );
}

function Extra({ kind, outfit }: { kind: string; outfit: string }) {
  if (kind === "Backpack") return <RoundedBox args={[0.3, 0.3, 0.14]} radius={0.05} position={[0, 0.4, -0.2]} material={toon("#3D6BFF")} />;
  if (kind === "Cap")
    return (
      <group>
        <mesh position-y={0.86} material={toon(outfit)}>
          <sphereGeometry args={[0.21, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        </mesh>
        <mesh position={[0, 0.87, 0.16]} material={toon(outfit)}>
          <boxGeometry args={[0.26, 0.03, 0.18]} />
        </mesh>
      </group>
    );
  if (kind === "Camera")
    return (
      <group position={[0, 0.42, 0.17]}>
        <RoundedBox args={[0.18, 0.12, 0.08]} radius={0.02} material={toon("#14151A")} />
        <mesh position-z={0.05} rotation-x={Math.PI / 2} material={toon("#9AA0AA")}>
          <cylinderGeometry args={[0.04, 0.04, 0.04, 14]} />
        </mesh>
      </group>
    );
  if (kind === "Headphones")
    return (
      <group position-y={0.76}>
        <mesh rotation-z={Math.PI / 2} position-y={0.04} material={toon("#14151A")}>
          <torusGeometry args={[0.24, 0.025, 6, 20, Math.PI]} />
        </mesh>
        {[-0.24, 0.24].map((x) => (
          <mesh key={x} position={[x, -0.02, 0]} rotation-z={Math.PI / 2} material={toon("#FF5CA8")}>
            <cylinderGeometry args={[0.07, 0.07, 0.06, 14]} />
          </mesh>
        ))}
      </group>
    );
  return null;
}

const shadowMat = new THREE.MeshBasicMaterial({ color: "#000", transparent: true, opacity: 0.15, depthWrite: false });
