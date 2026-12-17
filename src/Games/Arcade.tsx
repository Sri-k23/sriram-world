// The Arcade Pier: a tiny game hub. Each game's first win earns XP.
import { useState } from "react";
import { useGame } from "../store";
import { TicTacToe } from "./TicTacToe";
import { SnakesLadders } from "./SnakesLadders";

const GAMES = [
  { id: "xoxo", title: "Tic-tac-toe", blurb: "Three in a row beats the computer. Quick, about 30 seconds.", emoji: "❌⭕" },
  { id: "snakes", title: "Snakes & Ladders", blurb: "Race the computer to 100. Climb ladders, dodge snakes.", emoji: "🐍🪜" },
] as const;

export function Arcade() {
  const [game, setGame] = useState<string | null>(null);
  const wins = useGame((s) => s.wins);
  const winGame = useGame((s) => s.winGame);
  if (game) {
    const g = GAMES.find((x) => x.id === game)!;
    return (
      <div className="stack">
        <button type="button" className="back" onClick={() => setGame(null)}>← All games</button>
        <h3 className="game-title">{g.title}</h3>
        {game === "xoxo" ? <TicTacToe onWin={() => winGame("xoxo")} /> : <SnakesLadders onWin={() => winGame("snakes")} />}
      </div>
    );
  }
  return (
    <div className="cards">
      {GAMES.map((g) => (
        <button key={g.id} type="button" className="card pcard game-card" onClick={() => setGame(g.id)}>
          <span className="game-emoji" aria-hidden="true">{g.emoji}</span>
          <span className="caps">{wins.includes(g.id) ? "Won · +15 XP earned" : "First win · +15 XP"}</span>
          <h3>{g.title}</h3>
          <p>{g.blurb}</p>
          <span className="more">Play <i aria-hidden="true">→</i></span>
        </button>
      ))}
    </div>
  );
}
