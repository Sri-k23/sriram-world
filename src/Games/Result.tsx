import { useState, type ReactNode } from "react";

/** Brilliant-style feedback bar after a game: green on a win, with an optional "Why?" design note. */
export function Result({ kind, xp, why, action }: { kind: "win" | "lose" | "draw"; xp: boolean; why: string; action: ReactNode }) {
  const [open, setOpen] = useState(false);
  const title = kind === "win" ? "You win!" : kind === "lose" ? "The computer wins this one." : "It's a draw!";
  return (
    <div className={`result ${kind}`} role="status">
      <div className="result-top">
        <strong>{title}{xp && " +15 XP"}</strong>
        <button type="button" className="why" onClick={() => setOpen((o) => !o)} aria-expanded={open}>Why?</button>
      </div>
      {open && <p>{why}</p>}
      <div className="result-cta">{action}</div>
    </div>
  );
}
