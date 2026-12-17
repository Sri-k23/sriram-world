// First impressions: the passport loader (while the 3D city downloads) and the welcome opener.
import { useEffect, useRef, useState } from "react";
import { useGame } from "./store";
import { profile } from "./content";
import { places } from "./places";
import { Button3D } from "./UI/Button3D";
import { Art, art } from "./UI/Art";
import { Stamp } from "./UI/Stamp";
import { PixelText } from "./UI/PixelText";
import { hasAsset } from "./assets";
import { reducedMotion } from "./World/toon";

const LINES = [
  "Brewing the chai…",
  "Snapping streets to an 8pt grid…",
  "Kerning the shop signs…",
  "Planting palm trees…",
  "Waking up the train…",
  "Stacking the biryani pots…",
  "Polishing the 3D buttons…",
  "Inflating the hot-air balloon…",
];
const MIN_MS = reducedMotion ? 800 : 5200; // long enough to enjoy the turntable and every stamp landing

/** Avatar turntable: cycles the 6 angle frames from ASSETS.md like a flipbook. Falls back to a CSS globe. */
function Turntable() {
  const frames = [0, 1, 2, 3, 4, 5].filter((i) => hasAsset(art.avatar(i)));
  const [f, setF] = useState(0);
  useEffect(() => {
    if (frames.length < 2 || reducedMotion) return;
    const id = setInterval(() => setF((x) => (x + 1) % frames.length), 140);
    return () => clearInterval(id);
  }, [frames.length]);
  if (!frames.length) return <div className="globe" aria-hidden="true"><i /><i /><i /></div>;
  return (
    <div className="turntable" aria-hidden="true">
      {frames.map((n, i) => <img key={n} src={art.avatar(n)} alt="" style={{ opacity: i === f ? 1 : 0 }} />)}
    </div>
  );
}

export function Loader() {
  const worldReady = useGame((s) => s.worldReady);
  const start = useGame((s) => s.start);
  const [pct, setPct] = useState(0);
  const [line, setLine] = useState(0);
  const [done, setDone] = useState(false);
  const t0 = useRef(performance.now());

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const k = Math.min(1, (performance.now() - t0.current) / MIN_MS);
      // time-based ease up to 100% once the city is ready, otherwise hold at 92%
      const target = Math.round((1 - (1 - k) ** 2) * 100);
      setPct((p) => Math.max(p, Math.min(worldReady ? target : 92, target)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [worldReady]);

  useEffect(() => {
    const id = setInterval(() => setLine((l) => (l + 1) % LINES.length), 1100);
    return () => clearInterval(id);
  }, []);

  const finished = pct >= 100;
  useEffect(() => {
    if (!finished) return;
    setDone(true);
    const id = setTimeout(start, reducedMotion ? 0 : 900);
    return () => clearTimeout(id);
  }, [finished, start]);

  const stamped = Math.floor((pct / 100) * places.length);
  return (
    <div className={`loading ${done ? "out" : ""}`} role="status" aria-label={`Loading, ${pct}%`}>
      <div className="passport">
        <div className="passport-top">
          <span className="caps">Passport · {profile.name}</span>
          <span className="pct">{String(pct).padStart(2, "0")}%</span>
        </div>
        <Turntable />
        <PixelText parts={[done ? "Ready. Let's go!" : "Sriram's World"]} className="loader-title" />
        <p className="loading-line" key={done ? "done" : line}>{done ? "Opening the gates" : LINES[line]}</p>
        <div className="stamp-row">
          {places.map((p, i) => (
            <span key={p.id} className="slot">{i < stamped && <Stamp id={p.id} slam />}</span>
          ))}
        </div>
        <div className="bar"><i style={{ width: `${pct}%` }} /></div>
      </div>
    </div>
  );
}

export function Opener() {
  const enter = useGame((s) => s.enter);
  return (
    <section className="opener" aria-labelledby="opener-h">
      <div className="opener-in">
        <Art src={art.avatar("wave")} className="opener-avatar" />
        <span className="caps">{profile.name} · {profile.title}</span>
        <PixelText id="opener-h" parts={["Welcome to a ", { t: "design engineer's", c: "#9D85FF", o: "#2A1580" }, " world."]} />
        <p>{profile.headline}</p>
        <div className="opener-cta">
          <Button3D autoFocus onClick={enter}>Enter the world <span aria-hidden="true">▸</span></Button3D>
          <span className="muted">Walk the city. Every shop opens a part of my work.</span>
        </div>
      </div>
    </section>
  );
}
