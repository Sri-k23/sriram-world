// Kenney CC0 3D models (public/models, licence in LICENSE-kenney.txt). Each model is loaded once and cloned per use.
import { useMemo } from "react";
import * as THREE from "three";
import { useGLTF, useTexture } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";

export const HOUSE_TYPES = ["a", "c", "e", "g", "j", "l", "o", "r"].map((t) => `/models/houses/building-type-${t}.glb`);
export const TREE_TYPES = ["tree_default", "tree_oak", "tree_detailed", "tree_fat"].map((t) => `/models/nature/${t}.glb`);
export const PALM = "/models/nature/tree_palmTall.glb";
export const BUSH = "/models/nature/plant_bushLarge.glb";
export const FLOWERS = ["flower_redA", "flower_yellowA", "flower_purpleA"].map((t) => `/models/nature/${t}.glb`);

/** Alternative colour palettes for the suburban houses (roof and wall colours). */
export const HOUSE_SKINS = ["/models/houses/Textures/colormap.png", ...["a", "b", "c"].map((v) => `/models/houses/Textures/variation-${v}.png`)];

const reskinned = new Map<string, THREE.Material>();
/** The same material with a different palette texture (cached, so houses sharing a palette share a material). */
function reskin(m: THREE.MeshStandardMaterial, map: THREE.Texture) {
  const key = `${m.uuid}|${map.uuid}`;
  let out = reskinned.get(key);
  if (!out) {
    const t = map.clone();
    t.flipY = false; // glTF texture convention
    t.colorSpace = THREE.SRGBColorSpace;
    t.magFilter = m.map?.magFilter ?? THREE.NearestFilter;
    t.needsUpdate = true;
    reskinned.set(key, (out = Object.assign(m.clone(), { map: t })));
  }
  return out;
}

/** A static model, cloned so the same file can stand in many places. `skin` swaps its palette texture. */
export function Model({ url, skin, ...props }: { url: string; skin?: string } & ThreeElements["group"]) {
  const { scene } = useGLTF(url);
  const map = useTexture(skin ?? HOUSE_SKINS[0]);
  const copy = useMemo(() => {
    const c = scene.clone(true);
    if (skin)
      c.traverse((o) => {
        if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial && o.material.map) o.material = reskin(o.material, map);
      });
    return c;
  }, [scene, skin, map]);
  return (
    <group {...props}>
      <primitive object={copy} />
    </group>
  );
}

// start fetching the city's models as soon as the world chunk loads
[...HOUSE_TYPES, ...TREE_TYPES, PALM, BUSH, ...FLOWERS].forEach((u) => useGLTF.preload(u));
HOUSE_SKINS.forEach((u) => useTexture.preload(u));
