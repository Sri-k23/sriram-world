// First-visit product tour: offered once, skippable at every step, replayable from the map.
// Each place step walks the explorer to that shop so visitors see the city, not just read about it.
import { useEffect } from "react";
import { travelTo, useGame } from "./store";
import { placeById, places, type PlaceId } from "./places";
import { teasers } from "./Sections";
import { Button3D } from "./UI/Button3D";
import { EnterKey } from "./UI/EnterKey";

const coarse = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;

// a short walking route through the city
const ROUTE: PlaceId[] = ["about", "experience", "contact", "testimonials", "arcade", "projects"];

type Step = { title: string; body: string; caps?: string; target?: string; place?: PlaceId };
const STEPS: Step[] = [
  {
    title: "This is you",
    body: coarse ? "Hold the arrows on the pad to walk, or tap the street to walk there. Let's take a walk." : "Walk with the arrow keys or WASD, or click the street to walk there. Let's take a walk.",
    target: coarse ? ".pad.dpad" : undefined,
  },
  ...ROUTE.map((id, i): Step => ({
    place: id,
    caps: placeById[id].section + (placeById[id].unlockXP ? ` · 🔒 opens at ${placeById[id].unlockXP} XP` : ""),
    title: placeById[id].name,
    body: teasers[id] + (i === 0 ? ` Stand on the coloured disc and ${coarse ? "tap A" : "press Enter"} to step inside any shop.` : ""),
  })),
  {
    title: "Map, stamps and sparks",
    body: `Open the map to walk anywhere in one tap. Every shop you enter stamps your passport (+20 XP) and glowing sparks hide around the streets (+10 XP). Locked shops open as your XP grows: collect all ${places.length} stamps for a badge.`,
    target: ".chip-btn",
  },
];

export function Tour() {
  const step = useGame((s) => s.tour);
  const setTour = useGame((s) => s.setTour);
  const s = step && step > 0 ? STEPS[step - 1] : null;
  const here = useGame((g) => (s?.place ? g.activePlace === s.place : true));

  // While the tour runs, Enter means "Next" (never "enter this shop"), and a held-down Enter
  // can't race through steps or spill into the world after the last one.
  useEffect(() => {
    if (step === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const t = e.target as HTMLElement;
      const onTourButton = !!t.closest?.(".tour");
      if (e.repeat || !onTourButton) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!e.repeat && e.key === "Enter") (document.querySelector(".tour .tour-cta .btn3d:last-child") as HTMLButtonElement | null)?.click();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [step]);

  // walk to this step's place
  useEffect(() => {
    if (s?.place) travelTo(placeById[s.place].tile);
  }, [s]);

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
        <h2 id="tour-h">Want a quick walking tour?</h2>
        <p>I'll walk you past every shop in the city and show you where my work lives.</p>
        <div className="tour-cta">
          <Button3D variant="light" onClick={() => setTour(null)}>Skip, I'll explore</Button3D>
          <Button3D accent="#7C5CFF" base="#5638D6" autoFocus onClick={() => setTour(1)}>Take the tour <EnterKey /></Button3D>
        </div>
      </section>
    );
  }
  const last = step === STEPS.length;
  const accent = s!.place ? placeById[s!.place].accent : "#7C5CFF";
  return (
    <>
      <div className="tour-progress" role="progressbar" aria-label="Tour progress" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={step}>
        <i style={{ width: `${(step / STEPS.length) * 100}%` }} />
      </div>
      <section className="tour" role="dialog" aria-labelledby="tour-h" key={step} style={{ borderColor: accent }}>
        <span className="caps" style={{ color: accent }}>{s!.place && !here ? "Walking there…" : (s!.caps ?? "Tour")}</span>
        <h2 id="tour-h">{s!.title}</h2>
        <p>{s!.body}</p>
        <div className="tour-cta">
          <button type="button" className="tour-skip" onClick={() => setTour(null)}>Skip tour</button>
          {step > 1 && <Button3D variant="light" onClick={() => setTour(step - 1)}>Back</Button3D>}
          <Button3D accent="#7C5CFF" base="#5638D6" autoFocus onClick={() => setTour(last ? null : step + 1)}>{last ? "Start exploring" : "Next"} <EnterKey /></Button3D>
        </div>
      </section>
    </>
  );
}
