import { useEffect, useRef, useState } from "react";
import { Button3D } from "../UI/Button3D";
import { Result } from "./Result";
import { Die3D } from "./Die3D";
import { EnterKey } from "../UI/EnterKey";
import { hasAsset } from "../assets";

/** Snake art from ASSETS.md section 10: drawn head at the top, tail at the bottom, 2:3 portrait, transparent. */
const SNAKE_ART = [1, 2, 3].map((n) => `/art/snakes/snake-${n}.png`);

// Classic jumps: ladders climb, snakes slide.
const LADDERS: Record<number, number> = { 3: 22, 8: 30, 28: 84, 58: 77, 75: 86, 80: 99 };
const SNAKES: Record<number, number> = { 17: 7, 54: 34, 62: 19, 87: 24, 93: 73, 98: 79 };
const JUMP: Record<number, number> = { ...LADDERS, ...SNAKES };

/** Board centre of square n (1–100) in a 10×10 viewBox, numbered boustrophedon from the bottom-left. */
function xy(n: number) {
  const r = Math.floor((n - 1) / 10);
  const c = r % 2 === 0 ? (n - 1) % 10 : 9 - ((n - 1) % 10);
  return { x: c + 0.5, y: 9 - r + 0.5 };
}
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function SnakesLadders({ onWin }: { onWin: () => boolean }) {
  const [pos, setPos] = useState<[number, number]>([1, 1]); // [you, computer]
  const [turn, setTurn] = useState<0 | 1>(0);
  const [die, setDie] = useState(1);
  const [spins, setSpins] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("Roll to start. First to 100 wins (you need the exact number).");
  const [win, setWin] = useState<0 | 1 | null>(null);
  const [xp, setXp] = useState(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true; // reset on (re)mount: React dev mode mounts twice
    return () => { alive.current = false; };
  }, []);

  async function play(who: 0 | 1) {
    setBusy(true);
    const roll = 1 + Math.floor(Math.random() * 6);
    setSpins((n) => n + 1);
    setDie(roll);
    await wait(900); // let the cube tumble and land
    if (!alive.current) return;
    let p = pos[who];
    const name = who === 0 ? "You" : "Computer";
    if (p + roll > 100) {
      setMsg(`${name} rolled ${roll}: need exactly ${100 - p}.`);
    } else {
      for (let s = 0; s < roll; s++) {
        p += 1;
        setPos((cur) => (who === 0 ? [p, cur[1]] : [cur[0], p]));
        await wait(140);
        if (!alive.current) return;
      }
      const to = JUMP[p];
      if (to) {
        setMsg(to > p ? `${name} rolled ${roll}: a ladder, up to ${to}!` : `${name} rolled ${roll}: a snake, down to ${to}.`);
        await wait(380);
        p = to;
        setPos((cur) => (who === 0 ? [p, cur[1]] : [cur[0], p]));
      } else setMsg(`${name} rolled ${roll}.`);
    }
    await wait(300);
    if (!alive.current) return;
    if (p === 100) {
      setWin(who);
      if (who === 0) setXp(onWin());
      setBusy(false);
      return;
    }
    setTurn(who === 0 ? 1 : 0);
    setBusy(false);
  }

  // Enter or Space rolls on your turn, no clicking needed
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== "Enter" && e.key !== " ") || turn !== 0 || busy || win !== null) return;
      const t = e.target as HTMLElement;
      if (t.tagName === "BUTTON" && !t.classList.contains("sl-roll")) return; // let other focused buttons work
      e.preventDefault();
      play(0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // computer plays its turn automatically
  useEffect(() => {
    if (turn === 1 && win === null && !busy) {
      const id = setTimeout(() => play(1), 600);
      return () => clearTimeout(id);
    }
  }, [turn, win, busy]); // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => { setPos([1, 1]); setTurn(0); setWin(null); setXp(false); setMsg("Roll to start. First to 100 wins (you need the exact number)."); };
  return (
    <div className="game">
      <div className="sl-wrap">
        <div className="sl-board" aria-hidden="true">
          {Array.from({ length: 10 }, (_, row) =>
            Array.from({ length: 10 }, (_, col) => {
              const r = 9 - row;
              const n = r * 10 + (r % 2 === 0 ? col + 1 : 10 - col);
              return <span key={n} className={`sl-cell ${(row + col) % 2 ? "alt" : ""}`}>{n}</span>;
            }),
          )}
          <svg viewBox="0 0 10 10" className="sl-svg">
            {Object.entries(LADDERS).map(([a, b]) => {
              const p = xy(+a), q = xy(+b);
              const dx = q.x - p.x, dy = q.y - p.y, len = Math.hypot(dx, dy), nx = (-dy / len) * 0.16, ny = (dx / len) * 0.16;
              const rungs = Math.floor(len / 0.45);
              return (
                <g key={a} className="ladder">
                  <line x1={p.x + nx} y1={p.y + ny} x2={q.x + nx} y2={q.y + ny} />
                  <line x1={p.x - nx} y1={p.y - ny} x2={q.x - nx} y2={q.y - ny} />
                  {Array.from({ length: rungs }, (_, i) => {
                    const t = (i + 0.5) / rungs;
                    return <line key={i} x1={p.x + dx * t + nx} y1={p.y + dy * t + ny} x2={p.x + dx * t - nx} y2={p.y + dy * t - ny} />;
                  })}
                </g>
              );
            })}
            {Object.entries(SNAKES).map(([a, b], i) => {
              const p = xy(+a), q = xy(+b);
              const art = SNAKE_ART[i % SNAKE_ART.length];
              if (hasAsset(art)) {
                // stand the sprite on the head square, rotate it to point at the tail, scale it to the snake's length
                const len = Math.hypot(q.x - p.x, q.y - p.y) + 0.9;
                const deg = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI - 90;
                return (
                  <g key={a} transform={`translate(${p.x} ${p.y}) rotate(${deg})${i >= SNAKE_ART.length ? " scale(-1 1)" : ""}`}>
                    <image href={art} x={(-len * 2) / 3 / 2} y={-0.45} width={(len * 2) / 3} height={len} preserveAspectRatio="none" />
                  </g>
                );
              }
              const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
              const d = `M${p.x} ${p.y} C ${mx + 1.4} ${p.y + (q.y - p.y) * 0.25}, ${mx - 1.4} ${p.y + (q.y - p.y) * 0.75}, ${q.x} ${q.y}`;
              return (
                <g key={a} className="snake">
                  <path d={d} />
                  <circle cx={p.x} cy={p.y} r={0.2} />
                </g>
              );
            })}
          </svg>
          <div className={`sl-die ${busy ? "rolling" : ""}`}><Die3D value={die} spins={spins} rolling={busy} /></div>
          {[0, 1].map((who) => {
            const { x, y } = xy(pos[who]);
            return <i key={who} className={`sl-token t${who}`} style={{ left: `${(x / 10) * 100}%`, top: `${(y / 10) * 100}%` }} />;
          })}
        </div>
        <div className="sl-side">
          <div className="sl-legend"><span><i className="sl-token t0 static" /> You · {pos[0]}</span><span><i className="sl-token t1 static" /> Computer · {pos[1]}</span></div>
          
          <p className="game-status" aria-live="polite">{msg}</p>
          {win === null && <Button3D className="sl-roll" accent="#22C55E" base="#15934A" disabled={busy || turn === 1} onClick={() => play(0)}>{turn === 1 ? "Computer's turn…" : <>Roll the die <EnterKey /></>}</Button3D>}
        </div>
      </div>
      {win !== null && (
        <Result kind={win === 0 ? "win" : "lose"} xp={xp}
          why="Snakes & Ladders is pure chance, so it feels fair to everyone. Good onboarding works the same way: small, frequent wins keep people moving forward even when progress is random."
          action={<Button3D onClick={reset}>Play again</Button3D>} />
      )}
    </div>
  );
}
