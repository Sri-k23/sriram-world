import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { BUSH, FLOWERS, HOUSE_SKINS, HOUSE_TYPES, Model, PALM, TREE_TYPES } from "./Models";
import { FOOD_CART, HOUSES, PALMS, SPARKS, TREES, toWorld } from "./grid";
import { useGame } from "../store";
import { toon, reducedMotion } from "./toon";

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

/** Scatter decoration: bushes and flowers on a few open lawn tiles. */
const BUSHES: [number, number][] = [[6, 4], [12, 4], [0, 8], [8, 7], [12, 10], [6, 11], [2, 7]];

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
      {HOUSES.map((t, i) => {
        const [x, z] = toWorld(...t);
        return <Model key={`h${i}`} url={HOUSE_TYPES[(i * 5) % HOUSE_TYPES.length]} skin={HOUSE_SKINS[i % HOUSE_SKINS.length]} position={[x, 0, z]} scale={0.72} />;
      })}
      {TREES.map((t, i) => {
        const [x, z] = toWorld(...t);
        return <Model key={`t${i}`} url={TREE_TYPES[i % TREE_TYPES.length]} position={[x, 0, z]} rotation-y={i * 1.7} scale={0.55 + (i % 3) * 0.06} />;
      })}
      {PALMS.map((t, i) => {
        const [x, z] = toWorld(...t);
        return <Model key={`p${i}`} url={PALM} position={[x, 0, z]} rotation-y={i * 2} scale={0.8} />;
      })}
      {BUSHES.map((t, i) => {
        const [x, z] = toWorld(...t);
        return (
          <group key={`b${i}`} position={[x + 0.3, 0, z - 0.3]}>
            <Model url={BUSH} scale={1.1} rotation-y={i} />
            <Model url={FLOWERS[i % FLOWERS.length]} position={[-0.25, 0, 0.3]} scale={1.4} />
          </group>
        );
      })}
      <FoodCart tile={FOOD_CART} />
      <Boat />
    </>
  );
}
