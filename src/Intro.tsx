// First impressions: the passport loader (while the 3D city downloads) and the welcome opener.
import { useEffect, useRef, useState } from "react";
import { useGame } from "./store";
import { profile } from "./content";
import { places } from "./places";
import { Button3D } from "./UI/Button3D";
import { EnterKey } from "./UI/EnterKey";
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
          <span className="caps">Passport</span>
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

const HEADLINE: { t: string; c?: string }[] = [{ t: "Welcome To A " }, { t: "Design Engineer's", c: "#7C5CFF" }, { t: " World" }];
const HEADLINE_TEXT = HEADLINE.map((p) => p.t).join("");

/**
 * Types the headline out letter by letter with a blinking block cursor. The untyped rest is
 * laid out but invisible, so the lines never reflow while typing. Screen readers get the full text.
 */
function TypedHeadline() {
  const [n, setN] = useState(reducedMotion ? HEADLINE_TEXT.length : 0);
  useEffect(() => {
    if (n >= HEADLINE_TEXT.length) return;
    const id = setTimeout(() => setN((k) => k + 1), n === 0 ? 550 : HEADLINE_TEXT[n - 1] === " " ? 90 : 55);
    return () => clearTimeout(id);
  }, [n]);
  let left = n;
  return (
    <h1 id="opener-h" className="pixel typed" aria-label={HEADLINE_TEXT}>
      {HEADLINE.map((p, i) => {
        const shown = Math.max(0, Math.min(p.t.length, left));
        const cursorHere = left >= 0 && left <= p.t.length && (left < p.t.length || i === HEADLINE.length - 1);
        left -= p.t.length;
        return (
          <span key={i} style={p.c ? { color: p.c } : undefined} aria-hidden="true">
            {cursorHere ? (
              <>
                {/* the cursor is glued to its neighbouring letter (nowrap) so it can never wrap onto a line of its own */}
                {p.t.slice(0, Math.max(0, shown - 1))}
                <span className="type-glue">
                  {shown > 0 ? p.t[shown - 1] : null}
                  <i className={`type-cursor ${n >= HEADLINE_TEXT.length ? "done" : ""}`} />
                  {shown === 0 && <span className="type-rest">{p.t[0]}</span>}
                </span>
                <span className="type-rest">{p.t.slice(shown === 0 ? 1 : shown)}</span>
              </>
            ) : (
              <>
                {p.t.slice(0, shown)}
                <span className="type-rest">{p.t.slice(shown)}</span>
              </>
            )}
          </span>
        );
      })}
    </h1>
  );
}

export function Opener() {
  const enter = useGame((s) => s.enter);
  return (
    <section className="opener" aria-labelledby="opener-h">
      <div className="opener-in">
        <Art src={art.avatar("wave")} className="opener-avatar" />
        <TypedHeadline />
        <p>{profile.headline}</p>
        <Button3D autoFocus onClick={enter}>Enter the world <EnterKey /></Button3D>
      </div>
    </section>
  );
}
