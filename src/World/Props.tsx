import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { FOOD_CART, HOUSES, PALMS, SPARKS, TREES, toWorld } from "./grid";
import { useGame } from "../store";
import { toon, reducedMotion } from "./toon";

function Palm({ tile }: { tile: [number, number] }) {
  const [x, z] = toWorld(...tile);
  return (
    <group position={[x, 0, z]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[i * 0.03, 0.12 + i * 0.22, 0]} material={toon(i % 2 ? "#B57A45" : "#C98A55")}>
          <cylinderGeometry args={[0.07 - i * 0.008, 0.08 - i * 0.008, 0.22, 8]} />
        </mesh>
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[0.1, 0.95, 0]} rotation={[0, (i / 5) * Math.PI * 2, 0.5]} material={toon(i % 2 ? "#2FAE5A" : "#3CC46A")}>
          <boxGeometry args={[0.6, 0.04, 0.16]} />
        </mesh>
      ))}
    </group>
  );
}

// Street-food cart (chai/biryani) with a striped canopy and a pot.
function FoodCart({ tile }: { tile: [number, number] }) {
  const [x, z] = toWorld(...tile);
  return (
    <group position={[x, 0, z]} rotation-y={0.3}>
      <RoundedBox args={[0.7, 0.34, 0.42]} radius={0.05} position-y={0.32} material={toon("#FFB020")} />
      {[-0.26, 0.26].map((dx) => (
        <mesh key={dx} position={[dx, 0.12, 0.22]} rotation-x={Math.PI / 2} material={toon("#14151A")}>
          <cylinderGeometry args={[0.11, 0.11, 0.04, 14]} />
        </mesh>
      ))}
      {[-0.3, 0.3].map((dx) => (
        <mesh key={dx} position={[dx, 0.72, -0.15]} material={toon("#9AA0AA")}>
          <cylinderGeometry args={[0.015, 0.015, 0.5, 6]} />
        </mesh>
      ))}
      {[-0.24, -0.08, 0.08, 0.24].map((dx, i) => (
        <mesh key={dx} position={[dx, 0.98, 0]} material={toon(i % 2 ? "#FFFFFF" : "#FF5C5C")}>
          <boxGeometry args={[0.16, 0.05, 0.56]} />
        </mesh>
      ))}
      <mesh position={[0.1, 0.56, 0]} material={toon("#8A8F98")}>
        <cylinderGeometry args={[0.12, 0.1, 0.14, 14]} />
      </mesh>
      <mesh position={[-0.16, 0.54, 0.05]} material={toon("#FFFFFF")}>
        <cylinderGeometry args={[0.04, 0.035, 0.1, 10]} />
      </mesh>
    </group>
  );
}

function Boat() {
  const g = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime;
    g.current.position.y = -0.72 + Math.sin(t * 1.4) * 0.04;
    g.current.rotation.z = Math.sin(t * 1.1) * 0.06;
  });
  return (
    <group ref={g} position={[-9.2, -0.72, 3.4]} rotation-y={0.5}>
      <RoundedBox args={[0.9, 0.22, 0.4]} radius={0.08} material={toon("#FF7A59")} />
      <mesh position-y={0.12} material={toon("#FFFFFF")}>
        <boxGeometry args={[0.72, 0.04, 0.3]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={toon("#C98A55")}>
        <cylinderGeometry args={[0.02, 0.02, 0.7, 6]} />
      </mesh>
      <mesh position={[0.14, 0.5, 0]} rotation-z={-Math.PI / 2} scale={[1, 1, 0.1]} material={toon("#FFFFFF")}>
        <coneGeometry args={[0.24, 0.3, 3]} />
      </mesh>
    </group>
  );
}

const WALLS = ["#FFD9C7", "#D7E3FF", "#FFF1C9", "#D9F5E0", "#F3DCFF", "#FFE0EC"];
const ROOFS = ["#FF8A6B", "#6E8BFF", "#FFB020", "#3CC46A", "#A77BFF", "#FF6FA8"];

// Pastel town house: wall, flat roof slab, door, window, and a roof box on some.
function House({ tile, i }: { tile: [number, number]; i: number }) {
  const [x, z] = toWorld(...tile);
  const h = 0.7 + ((i * 7) % 3) * 0.22;
  const k = (i * 5) % 6;
  return (
    <group position={[x, 0, z]}>
      <RoundedBox args={[0.88, h, 0.8]} radius={0.05} position-y={h / 2} material={toon(WALLS[k])} />
      <mesh position-y={h + 0.04} material={toon(ROOFS[k])}>
        <boxGeometry args={[0.96, 0.1, 0.88]} />
      </mesh>
      <mesh position={[-0.2, 0.17, 0.405]} material={toon(ROOFS[k])}>
        <boxGeometry args={[0.18, 0.34, 0.02]} />
      </mesh>
      <mesh position={[0.17, h - 0.26, 0.405]} material={toon("#FFFFFF")}>
        <boxGeometry args={[0.3, 0.22, 0.02]} />
      </mesh>
      <mesh position={[0.17, h - 0.26, 0.41]} material={toon("#9CC4FF")}>
        <boxGeometry args={[0.24, 0.16, 0.02]} />
      </mesh>
      {i % 2 === 0 && (
        <mesh position={[0.2, h + 0.19, -0.15]} material={toon("#FFFFFF")}>
          <boxGeometry args={[0.22, 0.2, 0.22]} />
        </mesh>
      )}
    </group>
  );
}

function Tree({ tile, i }: { tile: [number, number]; i: number }) {
  const [x, z] = toWorld(...tile);
  const s = 0.85 + (i % 3) * 0.12;
  return (
    <group position={[x, 0, z]} scale={s} rotation-y={i}>
      <mesh position-y={0.2} material={toon("#B57A45")}>
        <cylinderGeometry args={[0.06, 0.08, 0.4, 8]} />
      </mesh>
      <mesh position-y={0.62} material={toon("#3CC46A")}>
        <icosahedronGeometry args={[0.36, 0]} />
      </mesh>
      <mesh position={[0.1, 0.92, 0.05]} material={toon("#55D67F")}>
        <icosahedronGeometry args={[0.22, 0]} />
      </mesh>
    </group>
  );
}

// A hidden spark: a spinning bolt-yellow gem that reveals a fun fact when you walk onto it.
function Spark({ tile, i }: { tile: [number, number]; i: number }) {
  const g = useRef<THREE.Group>(null!);
  const [x, z] = toWorld(...tile);
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime + i;
    g.current.position.y = 0.55 + Math.sin(t * 2.4) * 0.08;
    g.current.rotation.y = t * 1.8;
  });
  return (
    <group position={[x, 0, z]}>
      <mesh rotation-x={-Math.PI / 2} position-y={0.012} material={sparkGlow}>
        <ringGeometry args={[0.2, 0.3, 24]} />
      </mesh>
      <group ref={g} position-y={0.55}>
        <mesh scale={[0.17, 0.27, 0.17]} material={toon("#FFC83D")}>
          <octahedronGeometry args={[1, 0]} />
        </mesh>
      </group>
    </group>
  );
}
const sparkGlow = new THREE.MeshBasicMaterial({ color: "#FFC83D", transparent: true, opacity: 0.55, depthWrite: false });

export function Sparks() {
  const found = useGame((s) => s.found);
  return <>{SPARKS.map((t, i) => (found.includes(i) ? null : <Spark key={i} tile={t} i={i} />))}</>;
}

export function Decor() {
  return (
    <>
      {HOUSES.map((t, i) => <House key={`h${i}`} tile={t} i={i} />)}
      {TREES.map((t, i) => <Tree key={`t${i}`} tile={t} i={i} />)}
      {PALMS.map((t, i) => <Palm key={`p${i}`} tile={t} />)}
      <FoodCart tile={FOOD_CART} />
      <Boat />
    </>
  );
}
