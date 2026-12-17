import { lazy, Suspense } from "react";
import { useKeyboard } from "./useKeyboard";
import { useGame } from "./store";
import { PlacePanel, PlaceSheet } from "./PlaceUI";
import { Loader, Opener } from "./Intro";
import { Aha, Badge, MapOverlay, Toast, TopBar } from "./Hud";
import { DPad } from "./UI/DPad";
import { KeyHint } from "./UI/KeyHint";

// The 3D city is code-split so the loader paints immediately.
const World = lazy(() => import("./World/World"));

export default function App() {
  useKeyboard();
  const phase = useGame((s) => s.phase);
  return (
    <main className="world">
      <h1 className="sr-only">Sriram's World: Sriram Kanakam's playable design portfolio</h1>
      <Suspense fallback={null}>
        <World />
      </Suspense>
      {phase === "loading" && <Loader />}
      {phase === "intro" && <Opener />}
      {phase === "play" && (
        <>
          <TopBar />
          <PlaceSheet />
          <Aha />
          <KeyHint />
          <DPad />
          <PlacePanel />
          <MapOverlay />
          <Toast />
          <Badge />
        </>
      )}
    </main>
  );
}
