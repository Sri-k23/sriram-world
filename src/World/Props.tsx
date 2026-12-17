import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { toWorld } from "./grid";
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
    <group ref={g} position={[-3.2, -0.72, 3.2]} rotation-y={0.5}>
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

export function Props() {
  return (
    <>
      <Palm tile={[0, 2]} />
      <Palm tile={[6, 6]} />
      <FoodCart tile={[2, 8]} />
      <Boat />
    </>
  );
}
