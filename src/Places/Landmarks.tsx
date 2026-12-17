import { RoundedBox } from "@react-three/drei";
import { toon } from "../World/toon";
import type { PlaceId } from "../places";

type P = { accent: string; base: string };
const INK = "#14151A";
const WHITE = "#FFFFFF";
const WOOD = "#C98A55";

/** Small primitive landmark for each place. Footprint stays inside one tile. */
export function Landmark({ id, ...c }: P & { id: PlaceId }) {
  switch (id) {
    case "home": return <DraftingTable {...c} />;
    case "about": return <PassportKiosk {...c} />;
    case "projects": return <Studio {...c} />;
    case "experience": return <Railway {...c} />;
    case "testimonials": return <Cafe {...c} />;
    case "contact": return <PostOffice {...c} />;
    case "arcade": return <ArcadeCabinet {...c} />;
  }
}

// Home Base: drafting table with a hot-air balloon tethered to it.
function DraftingTable({ accent, base }: P) {
  return (
    <group>
      {[[-0.28, -0.18], [0.28, -0.18], [-0.28, 0.18], [0.28, 0.18]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} material={toon(WOOD)}>
          <boxGeometry args={[0.06, 0.44, 0.06]} />
        </mesh>
      ))}
      <group position-y={0.5} rotation-x={0.35}>
        <RoundedBox args={[0.74, 0.05, 0.5]} radius={0.02} material={toon(WHITE)} />
        <mesh position={[0, 0.03, 0]} material={toon("#CFE0FF")}>
          <boxGeometry args={[0.5, 0.01, 0.34]} />
        </mesh>
      </group>
      {/* balloon */}
      <group position={[0.3, 1.6, -0.1]}>
        <mesh material={toon(accent)}>
          <sphereGeometry args={[0.32, 20, 16]} />
        </mesh>
        <mesh position-y={-0.28} material={toon(base)}>
          <coneGeometry args={[0.2, 0.22, 16]} />
        </mesh>
        <mesh position-y={-0.5} material={toon(WOOD)}>
          <boxGeometry args={[0.14, 0.12, 0.14]} />
        </mesh>
      </group>
      <mesh position={[0.3, 0.8, -0.1]} material={toon("#9AA0AA")}>
        <cylinderGeometry args={[0.008, 0.008, 0.7, 4]} />
      </mesh>
    </group>
  );
}

// About: passport-stamp kiosk with a striped awning and a big stamp.
function PassportKiosk({ accent, base }: P) {
  return (
    <group>
      <RoundedBox args={[0.8, 0.5, 0.5]} radius={0.06} position-y={0.25} material={toon(WHITE)} />
      <mesh position={[0, 0.3, 0.26]} material={toon(base)}>
        <boxGeometry args={[0.5, 0.18, 0.02]} />
      </mesh>
      {[-0.3, -0.1, 0.1, 0.3].map((x, i) => (
        <mesh key={x} position={[x, 0.62, 0.05]} rotation-x={0.25} material={toon(i % 2 ? WHITE : accent)}>
          <boxGeometry args={[0.2, 0.05, 0.62]} />
        </mesh>
      ))}
      <mesh position={[0.22, 0.98, 0]} material={toon(INK)}>
        <cylinderGeometry args={[0.04, 0.04, 0.6, 8]} />
      </mesh>
      {/* stamp */}
      <group position={[-0.2, 0.7, 0]}>
        <mesh position-y={0.1} material={toon(accent)}>
          <cylinderGeometry args={[0.13, 0.13, 0.08, 20]} />
        </mesh>
        <mesh position-y={0.22} material={toon(WOOD)}>
          <sphereGeometry args={[0.08, 12, 10]} />
        </mesh>
      </group>
    </group>
  );
}

// Projects: buildings shaped like phone screens / UI frames.
function Studio({ accent, base }: P) {
  const phone = (x: number, h: number, w: number, col: string) => (
    <group position={[x, h / 2, 0]}>
      <RoundedBox args={[w, h, 0.18]} radius={0.06} material={toon(col)} />
      <RoundedBox args={[w - 0.08, h - 0.14, 0.02]} radius={0.01} position-z={0.09} material={toon(WHITE)} />
      <mesh position={[0, h * 0.25, 0.105]} material={toon(accent)}>
        <boxGeometry args={[w - 0.18, h * 0.2, 0.01]} />
      </mesh>
      {[0, -0.12, -0.24].map((y) => (
        <mesh key={y} position={[-0.02, y, 0.105]} material={toon("#D7DBE6")}>
          <boxGeometry args={[w - 0.22, 0.05, 0.01]} />
        </mesh>
      ))}
    </group>
  );
  return (
    <group>
      {phone(-0.2, 1.05, 0.42, base)}
      {phone(0.24, 0.75, 0.36, INK)}
    </group>
  );
}

// Experience: a little train on a rail strip.
function Railway({ accent, base }: P) {
  return (
    <group>
      <mesh position={[0, 0.02, 0]} material={toon("#8C6A4E")}>
        <boxGeometry args={[0.92, 0.04, 0.3]} />
      </mesh>
      <group position-y={0.08}>
        <RoundedBox args={[0.42, 0.34, 0.28]} radius={0.05} position={[-0.14, 0.22, 0]} material={toon(accent)} />
        <RoundedBox args={[0.3, 0.2, 0.26]} radius={0.04} position={[0.2, 0.15, 0]} material={toon(base)} />
        <mesh position={[0.24, 0.34, 0]} material={toon(INK)}>
          <cylinderGeometry args={[0.05, 0.06, 0.18, 10]} />
        </mesh>
        <mesh position={[-0.14, 0.27, 0.141]} material={toon(WHITE)}>
          <boxGeometry args={[0.24, 0.12, 0.01]} />
        </mesh>
        {[-0.26, -0.02, 0.22].map((x) => (
          <mesh key={x} position={[x, 0.04, 0.15]} rotation-x={Math.PI / 2} material={toon(INK)}>
            <cylinderGeometry args={[0.07, 0.07, 0.04, 14]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Testimonials: café with an awning and a speech-bubble sign.
function Cafe({ accent, base }: P) {
  return (
    <group>
      <RoundedBox args={[0.78, 0.6, 0.6]} radius={0.06} position-y={0.3} material={toon("#FFF4E0")} />
      <mesh position={[0, 0.22, 0.31]} material={toon(WOOD)}>
        <boxGeometry args={[0.2, 0.36, 0.02]} />
      </mesh>
      <mesh position={[0, 0.68, 0.22]} rotation-x={0.45} material={toon(accent)}>
        <boxGeometry args={[0.86, 0.05, 0.34]} />
      </mesh>
      <mesh position={[0, 0.66, 0.39]} material={toon(base)}>
        <boxGeometry args={[0.86, 0.08, 0.02]} />
      </mesh>
      {/* speech bubble */}
      <group position={[0.15, 1.05, 0]}>
        <RoundedBox args={[0.52, 0.32, 0.1]} radius={0.08} material={toon(WHITE)} />
        <mesh position={[-0.12, -0.19, 0]} rotation-z={0.5} material={toon(WHITE)}>
          <coneGeometry args={[0.06, 0.14, 4]} />
        </mesh>
        {[-0.12, 0, 0.12].map((x) => (
          <mesh key={x} position={[x, 0, 0.06]} material={toon(base)}>
            <sphereGeometry args={[0.035, 8, 8]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Contact: mailbox and a paper plane.
function PostOffice({ accent, base }: P) {
  return (
    <group>
      <mesh position-y={0.25} material={toon(WOOD)}>
        <boxGeometry args={[0.08, 0.5, 0.08]} />
      </mesh>
      <group position-y={0.62}>
        <mesh material={toon(accent)}>
          <boxGeometry args={[0.32, 0.22, 0.5]} />
        </mesh>
        <mesh position-y={0.11} rotation-x={Math.PI / 2} material={toon(accent)}>
          <cylinderGeometry args={[0.16, 0.16, 0.5, 18, 1, false, Math.PI / 2, Math.PI]} />
        </mesh>
        <mesh position={[0, 0.05, 0.251]} material={toon(base)}>
          <boxGeometry args={[0.2, 0.05, 0.01]} />
        </mesh>
        <mesh position={[0.19, 0.18, -0.1]} material={toon(base)}>
          <boxGeometry args={[0.03, 0.2, 0.08]} />
        </mesh>
      </group>
      {/* paper plane */}
      <mesh position={[-0.25, 1.15, 0.1]} rotation={[Math.PI / 2, 0, 0.6]} scale={[1, 1, 0.25]} material={toon(WHITE)}>
        <coneGeometry args={[0.14, 0.4, 3]} />
      </mesh>
    </group>
  );
}

// Arcade: a chunky arcade cabinet with a glowing screen, joystick and two buttons.
function ArcadeCabinet({ accent, base }: P) {
  return (
    <group>
      <RoundedBox args={[0.5, 0.9, 0.42]} radius={0.05} position-y={0.45} material={toon(base)} />
      <RoundedBox args={[0.54, 0.16, 0.46]} radius={0.04} position-y={0.96} material={toon(accent)} />
      <mesh position={[0, 0.66, 0.2]} rotation-x={-0.25} material={toon(INK)}>
        <boxGeometry args={[0.38, 0.28, 0.02]} />
      </mesh>
      <mesh position={[0, 0.66, 0.215]} rotation-x={-0.25} material={toon("#7CF2A8")}>
        <boxGeometry args={[0.3, 0.2, 0.01]} />
      </mesh>
      <mesh position={[0, 0.42, 0.26]} rotation-x={0.5} material={toon(accent)}>
        <boxGeometry args={[0.46, 0.04, 0.16]} />
      </mesh>
      <mesh position={[-0.1, 0.5, 0.27]} material={toon(INK)}>
        <cylinderGeometry args={[0.015, 0.015, 0.1, 6]} />
      </mesh>
      <mesh position={[-0.1, 0.56, 0.27]} material={toon("#FF5C5C")}>
        <sphereGeometry args={[0.035, 10, 8]} />
      </mesh>
      {[0.06, 0.14].map((x, i) => (
        <mesh key={x} position={[x, 0.47, 0.29]} rotation-x={0.5} material={toon(i ? "#FFB020" : "#3D6BFF")}>
          <cylinderGeometry args={[0.03, 0.03, 0.03, 12]} />
        </mesh>
      ))}
    </group>
  );
}
