import { useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { toWorld } from "../World/grid";
import { toon, reducedMotion } from "../World/toon";
import { travelTo, useGame } from "../store";
import type { Place as PlaceT } from "../places";
import { Landmark } from "./Landmarks";

export const DISC_TOP = 0.2;

/** A Brilliant-style disc platform with its landmark on the tile behind it. */
export function Place({ place }: { place: PlaceT }) {
  const active = useGame((s) => s.activePlace === place.id);
  const marker = useRef<THREE.Group>(null!);
  const lm = useRef<THREE.Group>(null!);
  const [x, z] = toWorld(...place.tile);
  const phase = place.tile[0] + place.tile[1];

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    lm.current.position.y = Math.sin(t * 1.6 + phase) * 0.04;
    if (marker.current) marker.current.position.y = 1.35 + Math.sin(t * 3) * 0.08;
  });

  const onTap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    travelTo(place.tile);
  };
  const hover = (on: boolean) => () => (document.body.style.cursor = on ? "pointer" : "");

  return (
    <group position={[x, 0, z]} onClick={onTap} onPointerOver={hover(true)} onPointerOut={hover(false)}>
      {/* disc: darker base + coloured top (the 3D "coin") */}
      <mesh position-y={0.06} material={toon(place.base)}>
        <cylinderGeometry args={[0.46, 0.46, 0.12, 32]} />
      </mesh>
      <mesh position-y={0.15} material={toon(place.accent)}>
        <cylinderGeometry args={[0.44, 0.44, 0.1, 32]} />
      </mesh>
      <mesh position-y={DISC_TOP + 0.001} rotation-x={-Math.PI / 2} material={toon("#ffffff")}>
        <ringGeometry args={[0.3, 0.36, 32]} />
      </mesh>
      {active && (
        <>
          <mesh position-y={0.04} rotation-x={-Math.PI / 2} material={glow(place.accent)}>
            <ringGeometry args={[0.5, 0.62, 40]} />
          </mesh>
          <group ref={marker} position-y={1.35}>
            <mesh rotation-x={Math.PI} material={toon(place.accent)}>
              <coneGeometry args={[0.12, 0.22, 4]} />
            </mesh>
          </group>
        </>
      )}
      <group ref={lm} position-z={-1}>
        <Landmark id={place.id} accent={place.accent} base={place.base} />
      </group>
    </group>
  );
}

const glowCache = new Map<string, THREE.MeshBasicMaterial>();
function glow(color: string) {
  let m = glowCache.get(color);
  if (!m) glowCache.set(color, (m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false })));
  return m;
}
