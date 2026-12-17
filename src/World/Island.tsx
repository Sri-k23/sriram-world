import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import type { ThreeEvent } from "@react-three/fiber";
import { landTiles, toWorld } from "./grid";
import { toon } from "./toon";
import { travelTo } from "../store";

const TILE_H = 0.5;
const GRASS = ["#B9E86A", "#A8DC5A"]; // checker gives a subtle grid
const tmp = new THREE.Object3D();
const col = new THREE.Color();

/** Land tiles (one instanced mesh), a soil skirt and the water around the island. */
export function Island() {
  const tiles = useRef<THREE.InstancedMesh>(null!);
  const soil = useRef<THREE.InstancedMesh>(null!);

  useLayoutEffect(() => {
    landTiles.forEach(([c, r], i) => {
      const [x, z] = toWorld(c, r);
      tmp.position.set(x, -TILE_H / 2, z);
      tmp.scale.set(1, 1, 1);
      tmp.updateMatrix();
      tiles.current.setMatrixAt(i, tmp.matrix);
      tiles.current.setColorAt(i, col.set(GRASS[(c + r) % 2]));
      tmp.position.set(x, -TILE_H - 0.35, z);
      tmp.updateMatrix();
      soil.current.setMatrixAt(i, tmp.matrix);
    });
    tiles.current.instanceMatrix.needsUpdate = true;
    if (tiles.current.instanceColor) tiles.current.instanceColor.needsUpdate = true;
    soil.current.instanceMatrix.needsUpdate = true;
  }, []);

  const onTap = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (e.instanceId !== undefined) travelTo(landTiles[e.instanceId]);
  };

  return (
    <group>
      <instancedMesh ref={tiles} args={[undefined, undefined, landTiles.length]} material={toon("#ffffff")} onClick={onTap}>
        <boxGeometry args={[1, TILE_H, 1]} />
      </instancedMesh>
      <instancedMesh ref={soil} args={[undefined, undefined, landTiles.length]} material={toon("#E0B07A")}>
        <boxGeometry args={[0.98, 0.7, 0.98]} />
      </instancedMesh>
      {/* water: pale disc with a darker rim, Brilliant-style */}
      <mesh position={[0, -1.05, 0]} material={toon("#7CC4F2")}>
        <cylinderGeometry args={[8.6, 8.6, 0.3, 48]} />
      </mesh>
      <mesh position={[0, -0.95, 0]} material={toon("#A8DBFF")}>
        <cylinderGeometry args={[8.3, 8.3, 0.3, 48]} />
      </mesh>
    </group>
  );
}
