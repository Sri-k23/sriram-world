import { useLayoutEffect } from "react";
import * as THREE from "three";
import { Canvas, useThree } from "@react-three/fiber";
import { COLS, ROWS } from "./grid";
import { Island } from "./Island";
import { Props } from "./Props";
import { Avatar } from "./Avatar";
import { Place } from "../Places/Place";
import { places } from "../places";

const ELEV = THREE.MathUtils.degToRad(52); // camera elevation
const DIST = 30;
const DIR = new THREE.Vector3(0, Math.sin(ELEV), Math.cos(ELEV));
const UP = new THREE.Vector3(0, Math.cos(ELEV), -Math.sin(ELEV)); // screen-up in world space

/** Fixed orthographic camera that fits the whole island, leaving room for the HUD. */
function CameraFit() {
  const { camera, size } = useThree();
  useLayoutEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const top = 64; // chips / status pill
    const bottom = coarse ? 290 : 24; // D-pad + compact sheet on touch devices
    const w = COLS + 1.2;
    const h = ROWS * Math.sin(ELEV) + 2.2 * Math.cos(ELEV) + 1.2; // ground depth + landmark height
    const availH = Math.max(200, size.height - top - bottom);
    const zoom = Math.min(size.width / w, availH / h);
    // shift so the island centres in the free area (between HUD top and bottom)
    const shift = (bottom - top) / 2 / zoom;
    const target = new THREE.Vector3(0, 0.3, 0).addScaledVector(UP, -shift);
    camera.position.copy(target).addScaledVector(DIR, DIST);
    camera.up.set(0, 1, 0);
    camera.lookAt(target);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

export default function World() {
  return (
    <Canvas
      orthographic
      flat
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ near: 0.1, far: 100 }}
      aria-hidden
    >
      <CameraFit />
      <ambientLight intensity={1.3} />
      <directionalLight position={[-4, 10, 6]} intensity={1.8} />
      <Island />
      <Props />
      {places.map((p) => (
        <Place key={p.id} place={p} />
      ))}
      <Avatar />
    </Canvas>
  );
}
