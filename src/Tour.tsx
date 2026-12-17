// First-visit product tour: offered once, skippable at every step, replayable from the map.
import { useEffect } from "react";
import { useGame } from "./store";
import { places } from "./places";
import { Button3D } from "./UI/Button3D";

const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

type Step = { title: string; body: string; target?: string };
const STEPS: Step[] = [
  { title: "This is you", body: coarse ? "Hold the arrows on the pad to walk, or tap anywhere on the street to walk there." : "Walk with the arrow keys or WASD, or click anywhere on the street to walk there.", target: coarse ? ".pad.dpad" : undefined },
  { title: "Every shop is a part of my work", body: `Walk onto the coloured disc in front of a shop and ${coarse ? "tap A" : "press Enter"} to step inside. Projects, experience, kind words and more.`, target: coarse ? ".pad.action" : undefined },
  { title: "Lost? Open the map", body: "See the whole city and tap any place to walk straight there.", target: ".chip-btn" },
  { title: "Collect stamps and XP", body: `Each shop you open stamps your passport. Stamp all ${places.length} to unlock a badge.`, target: ".xp" },
  { title: "Hunt for sparks", body: "Glowing yellow gems hide around the streets. Step on one for a little aha about me." },
  { title: "Take a break at the Arcade", body: "Tic-tac-toe and Snakes & Ladders are waiting at the Arcade Pier. Have fun!" },
];

export function Tour() {
  const step = useGame((s) => s.tour);
  const setTour = useGame((s) => s.setTour);
  const s = step && step > 0 ? STEPS[step - 1] : null;

  // highlight the UI element this step talks about
  useEffect(() => {
    if (!s?.target) return;
    const el = document.querySelector(s.target);
    el?.classList.add("tour-target");
    return () => el?.classList.remove("tour-target");
  }, [s]);

  if (step === null) return null;
  if (step === 0) {
    return (
      <section className="tour" role="dialog" aria-labelledby="tour-h">
        <span className="caps">Welcome, explorer</span>
        <h2 id="tour-h">Want a 30-second tour?</h2>
        <p>I'll show you how to get around, where my work lives, and a few secrets.</p>
        <div className="tour-cta">
          <Button3D variant="light" onClick={() => setTour(null)}>Skip, I'll explore</Button3D>
          <Button3D accent="#7C5CFF" base="#5638D6" autoFocus onClick={() => setTour(1)}>Take the tour</Button3D>
        </div>
      </section>
    );
  }
  const last = step === STEPS.length;
  return (
    <section className="tour" role="dialog" aria-labelledby="tour-h" key={step}>
      <div className="tour-top">
        <span className="caps">Tour · {step} of {STEPS.length}</span>
        <button type="button" className="tour-skip" onClick={() => setTour(null)}>Skip tour</button>
      </div>
      <h2 id="tour-h">{s!.title}</h2>
      <p>{s!.body}</p>
      <div className="tour-dots" aria-hidden="true">{STEPS.map((_, i) => <i key={i} className={i < step ? "on" : ""} />)}</div>
      <div className="tour-cta">
        {step > 1 && <Button3D variant="light" onClick={() => setTour(step - 1)}>Back</Button3D>}
        <Button3D accent="#7C5CFF" base="#5638D6" autoFocus onClick={() => setTour(last ? null : step + 1)}>{last ? "Start exploring" : "Next"}</Button3D>
      </div>
    </section>
  );
}
