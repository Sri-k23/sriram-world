import { lazy, Suspense } from "react";
import { useKeyboard } from "./useKeyboard";
import { useGame } from "./store";
import { goPortfolio } from "./store";
import { PlacePanel, PlaceSheet } from "./PlaceUI";
import Portfolio from "./Portfolio";
import { DPad } from "./UI/DPad";
import { KeyHint } from "./UI/KeyHint";

// The 3D world is code-split so the page shell (and later the fast path) is interactive without it.
const World = lazy(() => import("./World/World"));

function Loading() {
  return (
    <div className="loading" role="status">
      <div className="level-card">
        <span className="caps">Loading</span>
        <h1>Sriram's World</h1>
        <div className="bar"><i /></div>
      </div>
    </div>
  );
}

export default function App() {
  useKeyboard();
  const mode = useGame((s) => s.route.mode);
  if (mode === "portfolio") return <Portfolio />;
  return (
    <main className="world">
      <h1 className="sr-only">Sriram's World: Sriram Kanakam's playable design portfolio</h1>
      <Suspense fallback={<Loading />}>
        <World />
      </Suspense>
      <button type="button" className="skip" onClick={() => goPortfolio()}>Skip to portfolio</button>
      <PlaceSheet />
      <PlacePanel />
      <KeyHint />
      <DPad />
    </main>
  );
}
