// Character select: flip through the 13 explorers with ◀ ▶ (or the arrow keys). The 3D character spins and waves behind it.
import { useEffect } from "react";
import { CHARACTERS, randomLook, useGame } from "./store";
import { Button3D } from "./UI/Button3D";
import { EnterKey } from "./UI/EnterKey";
import { PixelText } from "./UI/PixelText";

/** Face portraits rendered from each 3D explorer (public/art/faces/N.png). */
const face = (i: number) => `/art/faces/${i}.png`;

export function AvatarPicker() {
  const char = useGame((s) => s.draft.char);
  const setDraft = useGame((s) => s.setDraft);
  const save = useGame((s) => s.saveAvatar);
  const editing = useGame((s) => !!s.look && !s.entering); // from the map: "Save"; from the landing: "Start exploring"
  const n = CHARACTERS.length;
  const go = (d: number) => setDraft({ char: (char + d + n) % n });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") go(-1);
      else if (e.key === "ArrowRight" || e.key === "d") go(1);
      else if (e.key === "Enter") {
        e.preventDefault(); // Enter always starts, even if an arrow button has focus
        save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <section className="builder" aria-labelledby="builder-h">
      <span className="caps">Choose your explorer</span>
      <PixelText as="h2" id="builder-h" parts={["Who's exploring?"]} />
      <div className="char-select">
        <button type="button" className="char-arrow" aria-label="Previous explorer" onClick={() => go(-1)}>◀</button>
        <div className="char-count" aria-live="polite">
          <img className="char-face big" src={face(char)} alt="" key={char} />
          <span>Explorer {char + 1} of {n}</span>
        </div>
        <button type="button" className="char-arrow" aria-label="Next explorer" onClick={() => go(1)}>▶</button>
      </div>
      <div className="char-grid" role="group" aria-label="All explorers">
        {CHARACTERS.map((_, i) => (
          <button key={i} type="button" className={`char-pick ${i === char ? "on" : ""}`} aria-label={`Explorer ${i + 1}`} aria-pressed={i === char} onClick={() => setDraft({ char: i })}>
            <img className="char-face" src={face(i)} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <div className="builder-cta">
        <Button3D variant="light" onClick={() => setDraft(randomLook())}>🎲 Surprise me</Button3D>
        <Button3D accent="#7C5CFF" base="#5638D6" onClick={save}>{editing ? "Save" : "Start exploring"} <EnterKey /></Button3D>
      </div>
    </section>
  );
}
