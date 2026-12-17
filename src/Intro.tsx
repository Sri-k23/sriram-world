// First impressions: the loader (while the 3D city downloads) and the welcome opener over the orbiting city.
import { useEffect, useState } from "react";
import { useGame } from "./store";
import { profile } from "./content";
import { Button3D } from "./UI/Button3D";

export function Loader() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    // eases toward 95% and holds; the loader unmounts the moment the city has rendered
    const id = setInterval(() => setPct((p) => Math.min(95, p + Math.max(1, Math.round((95 - p) / 9)))), 120);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="loading" role="status" aria-label="Loading">
      <div className="level-card">
        <span className="caps">Building the city · {String(pct).padStart(2, "0")}%</span>
        <h1>Sriram's World</h1>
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
        <span className="caps">{profile.name} · {profile.title}</span>
        <h1 id="opener-h">Welcome to a <em>design engineer's</em> world.</h1>
        <p>{profile.headline}</p>
        <div className="opener-cta">
          <Button3D autoFocus onClick={enter}>Enter the world <span aria-hidden="true">▸</span></Button3D>
          <span className="muted">Walk the city. Every shop opens a part of my work.</span>
        </div>
      </div>
    </section>
  );
}
