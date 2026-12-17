import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import type { ThreeEvent } from "@react-three/fiber";
import { isRoad, landTiles, toWorld } from "./grid";
import { toon } from "./toon";
import { travelTo } from "../store";

const TILE_H = 0.5;
const GRASS = ["#B9E86A", "#A8DC5A"]; // checker gives a subtle grid
const ROAD = "#C9CEDC";
const tmp = new THREE.Object3D();
const col = new THREE.Color();

// Lane dashes on straight road tiles (not on crossings).
const dashes = landTiles
  .filter(([c, r]) => isRoad(c, r))
  .map(([c, r]) => ({ c, r, h: isRoad(c - 1, r) || isRoad(c + 1, r), v: isRoad(c, r - 1) || isRoad(c, r + 1) }))
  .filter((d) => d.h !== d.v);

/** Land tiles (grass + streets, one instanced mesh), lane dashes and a soil skirt. */
export function Island() {
  const tiles = useRef<THREE.InstancedMesh>(null!);
  const soil = useRef<THREE.InstancedMesh>(null!);
  const dash = useRef<THREE.InstancedMesh>(null!);

  useLayoutEffect(() => {
    landTiles.forEach(([c, r], i) => {
      const [x, z] = toWorld(c, r);
      const road = isRoad(c, r);
      tmp.rotation.set(0, 0, 0);
      tmp.position.set(x, -TILE_H / 2 - (road ? 0.05 : 0), z);
      tmp.updateMatrix();
      tiles.current.setMatrixAt(i, tmp.matrix);
      tiles.current.setColorAt(i, col.set(road ? ROAD : GRASS[(c + r) % 2]));
      tmp.position.set(x, -TILE_H - 0.35, z);
      tmp.updateMatrix();
      soil.current.setMatrixAt(i, tmp.matrix);
    });
    dashes.forEach((d, i) => {
      const [x, z] = toWorld(d.c, d.r);
      tmp.position.set(x, -0.045, z);
      tmp.rotation.set(0, d.h ? 0 : Math.PI / 2, 0);
      tmp.updateMatrix();
      dash.current.setMatrixAt(i, tmp.matrix);
    });
    tiles.current.instanceMatrix.needsUpdate = true;
    if (tiles.current.instanceColor) tiles.current.instanceColor.needsUpdate = true;
    soil.current.instanceMatrix.needsUpdate = true;
    dash.current.instanceMatrix.needsUpdate = true;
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
      <instancedMesh ref={dash} args={[undefined, undefined, dashes.length]} material={toon("#ffffff")}>
        <boxGeometry args={[0.36, 0.012, 0.07]} />
      </instancedMesh>
      <instancedMesh ref={soil} args={[undefined, undefined, landTiles.length]} material={toon("#E0B07A")}>
        <boxGeometry args={[0.98, 0.7, 0.98]} />
      </instancedMesh>
    </group>
  );
}
