// Content sections, shared by the world panels and the fast-path page. All copy comes from content.ts.
import type { CSSProperties, MouseEvent } from "react";
import { contact, experience, profile, projects, testimonials, type Project } from "./content";
import { placeById, type PlaceId } from "./places";
import { hasAsset } from "./assets";
import { SafeImg } from "./UI/SafeImg";
import { Button3D } from "./UI/Button3D";

/** Renders "TODO:" copy as a subtle, easy-to-spot placeholder (BRIEF 12.1). */
export function T({ text }: { text: string }) {
  return text.startsWith("TODO:") ? <span className="todo">{text}</span> : <>{text}</>;
}

const accentVars = (id: PlaceId) =>
  ({ "--accent": placeById[id].accent, "--accent-base": placeById[id].base }) as CSSProperties;

/** Featured case studies first (Freemium Portal V2 leads), then locked ones. */
const ORDER = ["freemium-portal", "detour"];
export const orderedProjects = [...projects].sort((a, b) => {
  const ia = ORDER.indexOf(a.slug), ib = ORDER.indexOf(b.slug);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});
export const projectBySlug = (slug: string | null) => projects.find((p) => p.slug === slug && p.caseStudy) ?? null;

export const teasers: Record<PlaceId, string> = {
  home: "Welcome to my world. Walk to a shop and open it to see that part of my portfolio.",
  about: profile.headline,
  projects: `Case studies: ${orderedProjects.filter((p) => p.featured).map((p) => p.client).join(" and ")}, with more on the way.`,
  experience: experience.map((r) => r.company).join(" · "),
  testimonials: "Kind words from people I've worked with.",
  contact: contact.cta,
};

export function ResumeButton() {
  return hasAsset(contact.resume) ? (
    <a className="btn3d" href={contact.resume} download>Download resume</a>
  ) : (
    <span className="btn3d light is-disabled" aria-disabled="true">Resume coming soon</span>
  );
}

export function HomeIntro({ onMap }: { onMap: () => void }) {
  return (
    <div className="stack" style={accentVars("home")}>
      <p className="lead">Hi, I'm {profile.name}, a {profile.title.toLowerCase()} in {profile.location}.</p>
      <p>{profile.headline}</p>
      <h3>How to play</h3>
      <p>
        Walk with the arrow keys, WASD or the on-screen pad. Tap or click a place to walk there. Press Enter (or A) to open it and Esc to close. Every place you open earns a stamp, and there are sparks hidden around the city.
      </p>
      <div><Button3D onClick={onMap}>Open the map</Button3D></div>
    </div>
  );
}

export function About() {
  return (
    <div className="stack" style={accentVars("about")}>
      <p className="lead">{profile.headline}</p>
      <p>{profile.bio}</p>
      <p><T text={profile.outsideWork} /></p>
      <ul className="ticks">{profile.personality.map((x) => <li key={x}><T text={x} /></li>)}</ul>
      <h3>What I do</h3>
      <ul className="chips">{profile.capabilities.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3>Tools</h3>
      <ul className="chips">{profile.stack.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

export function ProjectCards({ onOpen }: { onOpen?: (slug: string) => void }) {
  return (
    <div className="cards" style={accentVars("projects")}>
      {orderedProjects.map((p) =>
        p.caseStudy ? (
          <a
            key={p.slug}
            className="card pcard"
            href={`#projects/${p.slug}`}
            onClick={onOpen && ((e: MouseEvent) => { e.preventDefault(); onOpen(p.slug); })}
          >
            <span className="caps">{p.client} · {p.industry}</span>
            <h3>{p.title}</h3>
            <p><T text={p.tagline} /></p>
            <span className="more">Read case study →</span>
          </a>
        ) : (
          <div key={p.slug} className="card pcard locked" aria-label={`${p.title}: coming soon`}>
            <span className="caps">🔒 Coming soon · {p.industry}</span>
            <h3>{p.title}</h3>
            <p><T text={p.tagline} /></p>
          </div>
        ),
      )}
    </div>
  );
}

/** One shared case-study layout (BRIEF 12.2): process as a path of disc nodes, scenarios as cards. */
export function CaseStudy({ project: p, onBack, backHref }: { project: Project; onBack?: () => void; backHref?: string }) {
  const c = p.caseStudy!;
  const [cover, ...gallery] = c.images;
  return (
    <article className="stack case" style={accentVars("projects")}>
      {onBack ? (
        <button type="button" className="back" onClick={onBack}>← All projects</button>
      ) : (
        <a className="back" href={backHref}>← All projects</a>
      )}
      <span className="caps">{p.client} · {p.industry}</span>
      <h2 className="case-title">{p.title}</h2>
      <p className="lead"><T text={p.tagline} /></p>
      <dl className="meta">
        <div><dt>Role</dt><dd>{p.role}</dd></div>
        <div><dt>Platform</dt><dd>{p.platform}</dd></div>
        <div><dt>Industry</dt><dd>{p.industry}</dd></div>
      </dl>
      {cover && <SafeImg {...cover} />}
      <p>{c.intro}</p>
      <div className="wwh">
        <section><h3>Who?</h3><p>{c.problem}</p></section>
        <section><h3>What?</h3><p>{c.solution}</p></section>
        <section><h3>Why?</h3><p>{c.why}</p></section>
      </div>
      <h3>Design brief</h3>
      <p>{c.designBrief}</p>
      <h3>Requirement</h3>
      <p>{c.requirement}</p>
      <h3>Process</h3>
      <ol className="path">
        {c.process.map((s, i) => (
          <li key={s}><span className="disc" aria-hidden>{i + 1}</span><span>{s}</span></li>
        ))}
      </ol>
      <h3>Scenarios</h3>
      <div className="cards">
        {c.scenarios.map((s, i) => (
          <div key={s} className="card"><span className="caps">Scenario {i + 1}</span><p>{s}</p></div>
        ))}
      </div>
      {gallery.length > 0 && <div className="gallery">{gallery.map((im) => <SafeImg key={im.src} {...im} />)}</div>}
      <h3>What I learned</h3>
      <ul className="ticks">{c.learnings.map((x) => <li key={x}>{x}</li>)}</ul>
    </article>
  );
}

export function Experience() {
  return (
    <ol className="timeline" style={accentVars("experience")}>
      {experience.map((r) => (
        <li key={r.company + r.year} className="card">
          <span className="caps">{r.year}</span>
          <h3>{r.title}, {r.company}</h3>
          <ul>{r.bullets.map((b) => <li key={b}><T text={b} /></li>)}</ul>
        </li>
      ))}
    </ol>
  );
}

export function Testimonials() {
  return (
    <div className="cards" style={accentVars("testimonials")}>
      {testimonials.map((t) => (
        <figure key={t.name} className="card quote">
          <blockquote>“{t.quote}”</blockquote>
          <figcaption><strong>{t.name}</strong>{t.role ? `, ${t.role}` : ""} · {t.company}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Contact() {
  const links: [string, string][] = [
    ["LinkedIn", contact.linkedin], ["X / Twitter", contact.twitter], ["Dribbble", contact.dribbble], ["Medium", contact.medium],
  ];
  return (
    <div className="stack" style={accentVars("contact")}>
      <p className="lead">{contact.cta}</p>
      <div className="row">
        <a className="btn3d" href={`mailto:${contact.email}`}>Email me</a>
        <ResumeButton />
      </div>
      <p className="muted">{contact.email}</p>
      <ul className="chips links">
        {links.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></li>)}
      </ul>
    </div>
  );
}
