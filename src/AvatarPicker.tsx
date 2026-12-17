// Avatar builder: pick skin, hair, outfit and an accessory. The 3D avatar updates live and spins behind it.
import type { CSSProperties } from "react";
import { LOOK, PRESETS, randomLook, useGame, type Look } from "./store";
import { hasAsset } from "./assets";
import { Button3D } from "./UI/Button3D";
import { PixelText } from "./UI/PixelText";

type Key = keyof Look;
const ROWS: { key: Key; label: string; kind: "swatch" | "chip" }[] = [
  { key: "skin", label: "Skin", kind: "swatch" },
  { key: "hair", label: "Hair", kind: "chip" },
  { key: "hairColor", label: "Hair colour", kind: "swatch" },
  { key: "outfit", label: "Outfit", kind: "swatch" },
  { key: "extra", label: "Extra", kind: "chip" },
];

export function AvatarPicker() {
  const draft = useGame((s) => s.draft);
  const setDraft = useGame((s) => s.setDraft);
  const save = useGame((s) => s.saveAvatar);
  const editing = useGame((s) => !!s.look);
  return (
    <section className="builder" aria-labelledby="builder-h">
      <span className="caps">Step 1 of 1</span>
      <PixelText as="h2" id="builder-h" parts={["Make your explorer"]} />
      {PRESETS.some((_, i) => hasAsset(`/art/skins/${i}.png`)) && (
        <fieldset className="opt-row">
          <legend>Pick a look</legend>
          <div className="presets">
            {PRESETS.map((p, i) => {
              const src = `/art/skins/${i}.png`;
              if (!hasAsset(src)) return null;
              const on = (Object.keys(p) as Key[]).every((k) => p[k] === draft[k]);
              return (
                <button key={i} type="button" className={`preset ${on ? "on" : ""}`} aria-label={`Preset look ${i + 1}`} aria-pressed={on} onClick={() => setDraft(p)}>
                  <img src={src} alt="" />
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      {ROWS.map(({ key, label, kind }) => (
        <fieldset key={key} className="opt-row">
          <legend>{label}</legend>
          <div className="opts">
            {LOOK[key].map((v, i) => {
              const on = draft[key] === i;
              return kind === "swatch" ? (
                <button key={v} type="button" className={`swatch ${on ? "on" : ""}`} style={{ "--sw": v } as CSSProperties} aria-label={`${label} ${i + 1}`} aria-pressed={on} onClick={() => setDraft({ ...draft, [key]: i })} />
              ) : (
                <button key={v} type="button" className={`opt-chip ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setDraft({ ...draft, [key]: i })}>{v}</button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <div className="builder-cta">
        <Button3D variant="light" onClick={() => setDraft(randomLook())}>🎲 Surprise me</Button3D>
        <Button3D accent="#7C5CFF" base="#5638D6" onClick={save}>{editing ? "Save look" : "Start exploring"} <span aria-hidden="true">▸</span></Button3D>
      </div>
    </section>
  );
}
