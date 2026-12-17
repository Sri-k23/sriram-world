import { useEffect, useState } from "react";
import { Button3D } from "../UI/Button3D";
import { Result } from "./Result";

type Cell = "X" | "O" | null;
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winner = (b: Cell[]) => {
  for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a], line: [a, c, d] };
  return null;
};

/** Computer move: win if it can, block if it must, else centre, corner, anything (with a little randomness). */
function bestMove(b: Cell[]): number {
  const free = b.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
  for (const who of ["O", "X"] as const)
    for (const i of free) {
      const t = [...b];
      t[i] = who;
      if (winner(t)) return i;
    }
  if (b[4] === null && Math.random() < 0.85) return 4;
  const corners = [0, 2, 6, 8].filter((i) => b[i] === null);
  if (corners.length && Math.random() < 0.7) return corners[Math.floor(Math.random() * corners.length)];
  return free[Math.floor(Math.random() * free.length)];
}

export function TicTacToe({ onWin }: { onWin: () => boolean }) {
  const [b, setB] = useState<Cell[]>(Array(9).fill(null));
  const [xp, setXp] = useState(false);
  const w = winner(b);
  const full = b.every(Boolean);
  const done = !!w || full;
  const myTurn = b.filter(Boolean).length % 2 === 0;

  useEffect(() => {
    if (done || myTurn) return;
    const id = setTimeout(() => setB((cur) => { const n = [...cur]; n[bestMove(cur)] = "O"; return n; }), 450);
    return () => clearTimeout(id);
  }, [b, done, myTurn]);

  useEffect(() => {
    if (w?.who === "X") setXp(onWin());
  }, [w?.who]); // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => { setB(Array(9).fill(null)); setXp(false); };
  return (
    <div className="game">
      <p className="game-status" aria-live="polite">{done ? " " : myTurn ? "Your move: you're X" : "Computer is thinking…"}</p>
      <div className="ttt" role="grid" aria-label="Tic-tac-toe board">
        {b.map((v, i) => (
          <button key={i} type="button" className={`ttt-cell ${v ?? ""} ${w?.line.includes(i) ? "win" : ""}`} disabled={!!v || done || !myTurn}
            aria-label={`Square ${i + 1}${v ? `, ${v}` : ""}`} onClick={() => setB((cur) => { const n = [...cur]; n[i] = "X"; return n; })}>
            {v && <span>{v}</span>}
          </button>
        ))}
      </div>
      {done && (
        <Result kind={w?.who === "X" ? "win" : w ? "lose" : "draw"} xp={xp}
          why="Tic-tac-toe is a tiny lesson in affordances: a 3×3 grid needs no instructions because the empty squares invite a tap."
          action={<Button3D onClick={reset}>Play again</Button3D>} />
      )}
    </div>
  );
}
