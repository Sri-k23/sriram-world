// Heads-up display: XP pill, map, and the reward moments (stamp toast, "Aha!" card, World Explorer badge).
import { useEffect, useMemo, type CSSProperties } from "react";
import { isLocked, travelTo, useGame, useXP, XP_SPARK } from "./store";
import { placeById } from "./places";
import { places, type Place } from "./places";
import { profile } from "./content";
import { COLS, ROWS, HOUSES, SPARKS, isRoad, landTiles, placeFootprint } from "./World/grid";
import { Button3D } from "./UI/Button3D";
import { EnterKey } from "./UI/EnterKey";
import { Art, art } from "./UI/Art";
import { Stamp } from "./UI/Stamp";
import { PixelText } from "./UI/PixelText";

const Bolt = () => (
  <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true"><path d="M8.5 0 0 10h5.2L4 18l10-11H8.2z" fill="currentColor" /></svg>
);

export function TopBar() {
  const xp = useXP();
  const stamps = useGame((s) => s.visited.length);
  const setMap = useGame((s) => s.setMap);
  return (
    <div className="topbar">
      <span className="xp" aria-label={`${xp} XP`} key={xp}><Bolt /> {xp}</span>
      <button type="button" className="chip-btn" onClick={() => setMap(true)} aria-haspopup="dialog">
        Map <span className="count">{stamps}/{places.length}</span> <kbd className="k-desk">M</kbd>
      </button>
    </div>
  );
}

function go(p: Place) {
  useGame.getState().setMap(false);
  travelTo(p.tile);
}

export function MapOverlay() {
  const open = useGame((s) => s.mapOpen);
  const setMap = useGame((s) => s.setMap);
  const tile = useGame((s) => s.tile);
  const visited = useGame((s) => s.visited);
  const found = useGame((s) => s.found.length);
  const locked = useGame((s) => places.filter((p) => isLocked(p.id, s)).map((p) => p.id).join(",")).split(",");
  if (!open) return null;
  return (
    <div className="scrim" onClick={(e) => e.target === e.currentTarget && setMap(false)}>
      <div className="panel map-panel" role="dialog" aria-modal="true" aria-label="City map">
        <header className="panel-head">
          <div className="banner"><span className="caps">{visited.length} of {places.length} stamps · {found} of {SPARKS.length} sparks</span><h2 className="banner-title">City map</h2></div>
          <Button3D variant="light" className="close" aria-label="Close map (Esc)" onClick={() => setMap(false)}><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></Button3D>
        </header>
        <svg className="map" viewBox={`-0.5 -0.5 ${COLS + 1} ${ROWS + 1}`} aria-hidden="true">
          {landTiles.map(([c, r]) => <rect key={`${c},${r}`} x={c} y={r} width={1.02} height={1.02} fill={isRoad(c, r) ? "#DDE1EC" : "#BFE87A"} />)}
          {HOUSES.map(([c, r]) => <rect key={`h${c},${r}`} x={c + 0.12} y={r + 0.12} width={0.76} height={0.76} rx={0.14} fill="#fff" opacity={0.85} />)}
          {places.map((p) => {
            const f = placeFootprint(p);
            return (
              <g key={p.id} onClick={() => go(p)} style={{ cursor: "pointer" }}>
                <rect x={f[0][0] + 0.08} y={f[0][1] + 0.1} width={f.length - 0.16} height={0.8} rx={0.2} fill={p.accent} stroke={p.base} strokeWidth={0.08} />
                <circle cx={p.tile[0] + 0.5} cy={p.tile[1] + 0.5} r={0.42} fill={visited.includes(p.id) ? p.accent : "#fff"} stroke={p.base} strokeWidth={0.12} />
                {locked.includes(p.id) && <text x={p.tile[0] + 0.5} y={p.tile[1] + 0.68} fontSize={0.5} textAnchor="middle">🔒</text>}
                {visited.includes(p.id) && <path d={`M${p.tile[0] + 0.3} ${p.tile[1] + 0.52}l.14.14.28-.3`} fill="none" stroke="#fff" strokeWidth={0.1} strokeLinecap="round" />}
              </g>
            );
          })}
          <circle className="you" cx={tile[0] + 0.5} cy={tile[1] + 0.5} r={0.3} fill="#14151A" stroke="#fff" strokeWidth={0.12} />
        </svg>
        <ul className="map-list">
          {places.map((p) => (
            <li key={p.id}>
              <button type="button" className="map-row" style={{ "--accent": p.accent, "--accent-base": p.base } as CSSProperties} onClick={() => go(p)}>
                <i className={visited.includes(p.id) ? "disc done" : locked.includes(p.id) ? "disc locked" : "disc"} aria-hidden="true">{visited.includes(p.id) ? "✓" : locked.includes(p.id) ? "🔒" : ""}</i>
                <span><b>{p.section}</b><small>{p.name}{visited.includes(p.id) ? " · stamped" : locked.includes(p.id) ? ` · opens at ${p.unlockXP} XP` : ""}</small></span>
                <span className="go">Walk there →</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="muted">The black dot is you. Sparks are hidden around the city: find them on foot.</p>
        <div className="row">
          <Button3D variant="light" onClick={() => { setMap(false); useGame.getState().setTour(1); }}>Replay the tour</Button3D>
          <Button3D variant="light" onClick={() => useGame.getState().editAvatar()}>Change my avatar</Button3D>
        </div>
      </div>
    </div>
  );
}

/** "Unlocked!" card, shown once nothing else is open, one shop at a time. */
export function UnlockToast() {
  const id = useGame((s) => s.unlocks[0] ?? null);
  const busy = useGame((s) => !!s.openPanel || s.aha !== null || s.badgeOpen || s.tour !== null || s.mapOpen || !!s.toast);
  useEffect(() => {
    if (!id || busy) return;
    const t = setTimeout(() => useGame.setState((s) => ({ unlocks: s.unlocks.slice(1) })), 3400);
    return () => clearTimeout(t);
  }, [id, busy]);
  if (!id || busy) return null;
  const p = placeById[id];
  return (
    <div className="unlock-toast" role="status" key={id} style={{ "--accent": p.accent, "--accent-base": p.base } as CSSProperties}>
      <span className="unlock-icon" aria-hidden="true">🔓</span>
      <span><span className="caps">Unlocked · {p.section}</span><b>{p.name} is open</b></span>
      <button type="button" className="unlock-go" onClick={() => { useGame.setState((s) => ({ unlocks: s.unlocks.slice(1) })); travelTo(p.tile); }}>Walk there →</button>
    </div>
  );
}

/** Green "Correct! +XP"-style toast after stamping a place. */
export function Toast() {
  const toast = useGame((s) => s.toast);
  const panel = useGame((s) => s.openPanel);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => useGame.setState({ toast: null }), 2800);
    return () => clearTimeout(id);
  }, [toast]);
  if (!toast || panel) return null; // inside a panel the stamp slams onto the header instead
  return (
    <div className="toast" role="status">
      {toast.id ? <Stamp id={toast.id} className="toast-stamp" /> : <span className="tick" aria-hidden="true">✓</span>} {toast.title} <b>+{toast.xp} XP</b>
    </div>
  );
}

/** "Aha!" card: a fun fact from content.ts, revealed by walking onto a spark. */
export function Aha() {
  const i = useGame((s) => s.aha);
  const close = useGame((s) => s.close);
  if (i === null) return null;
  return (
    <section className="aha" role="status" aria-label="Spark found">
      <Art src={art.personality(i)} className="aha-art" fallback={<Art src={art.icon("spark")} className="aha-art" />} />
      <span className="caps">Aha! Spark {useGame.getState().found.length} of {SPARKS.length} · +{XP_SPARK} XP</span>
      <p>{profile.personality[i % profile.personality.length]}</p>
      <Button3D accent="#22C55E" base="#15934A" autoFocus onClick={close}>Continue <EnterKey /></Button3D>
    </section>
  );
}

const CONFETTI = ["#FF7A59", "#7C5CFF", "#3D6BFF", "#FFB020", "#22C55E", "#FF5CA8"];

export function Badge() {
  const open = useGame((s) => s.badgeOpen);
  const bits = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ left: `${(i * 37) % 100}%`, delay: `${(i % 10) * 0.12}s`, bg: CONFETTI[i % 6], rot: `${(i * 47) % 360}deg` })), []);
  if (!open) return null;
  return (
    <div className="scrim badge-scrim">
      <div className="confetti" aria-hidden="true">{bits.map((b, i) => <i key={i} style={{ left: b.left, animationDelay: b.delay, background: b.bg, rotate: b.rot }} />)}</div>
      <div className="panel badge" role="dialog" aria-modal="true" aria-labelledby="badge-h">
        <Art src={art.icon("medal")} className="medal-art" fallback={<div className="medal" aria-hidden="true">★</div>} />
        <span className="caps">Badge unlocked</span>
        <PixelText as="h2" id="badge-h" parts={["World Explorer"]} />
        <p>You've stamped every place in the city. Thanks for walking all of it.</p>
        <div className="row">
          <Button3D autoFocus onClick={() => { useGame.setState({ badgeOpen: false }); useGame.getState().jump("contact"); }}>Let's talk <EnterKey /></Button3D>
          <Button3D variant="light" onClick={() => useGame.setState({ badgeOpen: false })}>Keep exploring</Button3D>
        </div>
      </div>
    </div>
  );
}
