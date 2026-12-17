import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { toWorld } from "../World/grid";
import { toon, reducedMotion } from "../World/toon";
import { isLocked, travelTo, useGame } from "../store";
import type { Place as PlaceT } from "../places";
import { Landmark } from "./Landmarks";

export const DISC_TOP = 0.2;
const SHOP_H = 1.3;

/** Shop sign: the section name painted on a canvas texture. */
function useSign(text: string, bg: string) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const g = c.getContext("2d")!;
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 96);
    g.fillStyle = "#fff";
    g.font = '800 54px "Inter Tight", system-ui, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text.toUpperCase(), 256, 52);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t });
  }, [text, bg]);
}

/** Three-tile-wide shop front: wall, roof slab, striped awning, door, windows and a sign. */
function ShopFront({ place }: { place: PlaceT }) {
  const sign = useSign(place.section, place.base);
  return (
    <group>
      <RoundedBox args={[2.72, SHOP_H, 0.84]} radius={0.06} position-y={SHOP_H / 2} material={toon("#FFF8EE")} />
      <mesh position-y={SHOP_H + 0.05} material={toon(place.base)}>
        <boxGeometry args={[2.84, 0.12, 0.94]} />
      </mesh>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[i * 0.38, 0.78, 0.58]} rotation-x={0.4} material={toon(i % 2 ? "#FFFFFF" : place.accent)}>
          <boxGeometry args={[0.38, 0.05, 0.42]} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0.425]} material={toon(place.base)}>
        <boxGeometry args={[0.36, 0.6, 0.02]} />
      </mesh>
      {[-0.85, 0.85].map((x) => (
        <mesh key={x} position={[x, 0.36, 0.425]} material={toon("#BFD9FF")}>
          <boxGeometry args={[0.62, 0.4, 0.02]} />
        </mesh>
      ))}
      <mesh position={[0, 1.08, 0.426]} material={sign}>
        <planeGeometry args={[1.9, 0.36]} />
      </mesh>
    </group>
  );
}

/** A Brilliant-style disc on the street, with its shop behind it and the landmark as a giant rooftop sign. */
export function Place({ place }: { place: PlaceT }) {
  const active = useGame((s) => s.activePlace === place.id);
  const visited = useGame((s) => s.visited.includes(place.id));
  const locked = useGame((s) => isLocked(place.id, s));
  const building = useGame((s) => s.phase === "avatar"); // keep the builder close-up clean
  const marker = useRef<THREE.Group>(null!);
  const lm = useRef<THREE.Group>(null!);
  const [x, z] = toWorld(...place.tile);
  const phase = place.tile[0] + place.tile[1];
  const roof = place.shop ? SHOP_H + 0.11 : 0;

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    const l = lm.current;
    l.position.y = roof + Math.sin(t * 1.6 + phase) * 0.04;
    if (place.id === "experience") l.position.x = Math.sin(t * 0.7) * 0.75; // the train shuttles along the roof
    else if (place.id === "contact") l.rotation.y = Math.sin(t * 0.8) * 0.35;
    else if (place.id === "testimonials") l.rotation.z = Math.sin(t * 1.3) * 0.04;
    else if (place.id === "projects") l.scale.setScalar(1.3 + Math.sin(t * 1.2) * 0.03);
    else if (place.id === "arcade") l.rotation.y = Math.sin(t * 2.2) * 0.12;
    if (marker.current) {
      marker.current.position.y = 1.2 + Math.sin(t * 3 + phase) * 0.08;
      marker.current.rotation.y = t * 1.5;
    }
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
      <mesh position-y={0.15} material={toon(locked ? "#B9BECB" : place.accent)}>
        <cylinderGeometry args={[0.44, 0.44, 0.1, 32]} />
      </mesh>
      <mesh position-y={DISC_TOP + 0.001} rotation-x={-Math.PI / 2} material={toon("#ffffff")}>
        <ringGeometry args={[0.3, 0.36, 32]} />
      </mesh>
      {active && (
        <mesh position-y={0.04} rotation-x={-Math.PI / 2} material={glow(place.accent)}>
          <ringGeometry args={[0.5, 0.62, 40]} />
        </mesh>
      )}
      {/* floating marker: shown on the place you're at and on every place not stamped yet */}
      {!building && (active || !visited) && (
        <group ref={marker} position-y={1.2}>
          {locked ? (
            /* padlock: gold body + steel shackle */
            <group scale={0.9}>
              <mesh material={toon("#FFB020")}><boxGeometry args={[0.3, 0.24, 0.12]} /></mesh>
              <mesh position-y={0.12} material={toon("#8A90A0")}><torusGeometry args={[0.09, 0.028, 8, 16, Math.PI]} /></mesh>
              <mesh position={[0, -0.01, 0.065]} material={toon("#7A5200")}><cylinderGeometry args={[0.03, 0.03, 0.02, 12]} /></mesh>
            </group>
          ) : (
            <mesh rotation-x={Math.PI} material={toon(place.accent)}>
              <coneGeometry args={[0.12, 0.22, 4]} />
            </mesh>
          )}
        </group>
      )}
      {place.shop ? (
        <group position-z={-1}>
          <ShopFront place={place} />
          <group ref={lm} position-y={roof} scale={1.3}>
            <Landmark id={place.id} accent={place.accent} base={place.base} />
          </group>
        </group>
      ) : (
        <group ref={lm} position-x={-1} scale={1.2}>
          <Landmark id={place.id} accent={place.accent} base={place.base} />
        </group>
      )}
    </group>
  );
}

const glowCache = new Map<string, THREE.MeshBasicMaterial>();
function glow(color: string) {
  let m = glowCache.get(color);
  if (!m) glowCache.set(color, (m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false })));
  return m;
}
