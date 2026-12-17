// Content sections, shared by the world panels and the fast-path page. All copy comes from content.ts.
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { contact, experience, profile, projects, testimonials, type Project } from "./content";
import { placeById, places, type PlaceId } from "./places";
import { useGame } from "./store";
import { Art, art } from "./UI/Art";
import { Stamp } from "./UI/Stamp";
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
  arcade: "Take a break: tic-tac-toe and Snakes & Ladders against the computer.",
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
      <Passport />
      <h3>How to play</h3>
      <p>
        Walk with the arrow keys, WASD or the on-screen pad. Tap or click a place to walk there. Press Enter (or A) to open it and Esc to close. Every place you open earns a stamp, and there are sparks hidden around the city.
      </p>
      <div><Button3D onClick={onMap}>Open the map</Button3D></div>
    </div>
  );
}

/** Your stamps so far: six slots, filled as you open places. */
function Passport() {
  const visited = useGame((s) => s.visited);
  return (
    <div className="passport-strip">
      <span className="caps">Your passport · {visited.length} of {places.length} stamps</span>
      <div className="stamp-row">
        {places.map((p) => <span key={p.id} className="slot" title={p.section}>{visited.includes(p.id) && <Stamp id={p.id} />}</span>)}
      </div>
    </div>
  );
}

/** "Hello" cycling through the languages Sriram speaks. */
function Greeting() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % profile.greetings.length), 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="greeting" aria-label={profile.greetings.join(", ")}>
      <span className="hello" key={i} aria-hidden="true">{profile.greetings[i]}</span>
      <span className="muted" aria-hidden="true">in {profile.greetings.length} languages</span>
    </p>
  );
}

/** Logos for the Stack carousel (Simple Icons, CC0). Tools without one there get a monogram. */
const STACK_LOGO: Record<string, string> = {
  Figma: "figma", Framer: "framer", Cursor: "cursor", Notion: "notion", Miro: "miro", GitHub: "github", Vercel: "vercel",
};
const monogram = (name: string) => (name === "Adobe Illustrator" ? "Ai" : name.slice(0, 2));

function StackItem({ name }: { name: string }) {
  const logo = STACK_LOGO[name];
  return (
    <li className="stack-item">
      {logo
        ? <i className="stack-logo" style={{ "--logo": `url(/art/stack/${logo}.svg)` } as CSSProperties} aria-hidden="true" />
        : <i className="stack-logo mono" aria-hidden="true">{monogram(name)}</i>}
      {name}
    </li>
  );
}

/** Tools scrolling past in an endless loop (the list is drawn twice so the seam never shows). */
function StackMarquee() {
  return (
    <div className="marquee" aria-label={`Stack: ${profile.stack.join(", ")}`}>
      <ul className="marquee-track" aria-hidden="true">
        {[...profile.stack, ...profile.stack].map((x, i) => <StackItem key={i} name={x} />)}
      </ul>
    </div>
  );
}

export function About() {
  return (
    <div className="stack" style={accentVars("about")}>
      <div className="about-top">
        <img className="about-photo" src={profile.photo.src} alt={profile.photo.alt} />
        <Greeting />
      </div>
      <p className="lead">{profile.headline}</p>
      <p>{profile.bio}</p>
      <h3><T text={profile.outsideWork} /></h3>
      <ul className="photo-fan">
        {profile.travel.map((x) => <li key={x.src}><img src={x.src} alt={x.alt} loading="lazy" /></li>)}
      </ul>
      <h3>What I do</h3>
      <ul className="chips">{profile.capabilities.map((x) => <li key={x}>{x}</li>)}</ul>
      <h3>Stack</h3>
      <StackMarquee />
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
            {p.caseStudy.images[0] && hasAsset(p.caseStudy.images[0].src) && <img className="pcard-cover" src={p.caseStudy.images[0].src} alt="" loading="lazy" />}
            <span className="caps">{p.client} · {p.industry}</span>
            <h3>{p.title}</h3>
            <p><T text={p.tagline} /></p>
            <span className="more">Read case study <i aria-hidden="true">→</i></span>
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
    <ol className="rail" style={accentVars("experience")}>
      {experience.map((r, i) => (
        <li key={r.company + r.year} className="station">
          <span className="stop" aria-hidden="true">{i === 0 ? "▶" : ""}</span>
          <div className="card ticket">
            <span className="caps">Station {i + 1} · {r.year}</span>
            <h3>{r.title}, {r.company}</h3>
            <ul>{r.bullets.map((b) => <li key={b}><T text={b} /></li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Testimonials() {
  return (
    <div className="bubbles" style={accentVars("testimonials")}>
      {testimonials.map((t) => (
        <figure key={t.name} className="bubble quote">
          <blockquote>{t.quote}</blockquote>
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
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(contact.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }, () => {});
  };
  return (
    <div className="stack" style={accentVars("contact")}>
      <div className="postcard">
        <div className="pc-msg">
          <span className="caps">Postcard</span>
          <p className="lead">{contact.cta}</p>
          <div className="row">
            <a className="btn3d" href={`mailto:${contact.email}`}>Email me</a>
            <ResumeButton />
          </div>
        </div>
        <div className="pc-addr">
          <span className="pc-line"><small>To</small> {profile.name}</span>
          <button type="button" className="pc-line pc-email" onClick={copy} aria-label={`Copy email address ${contact.email}`}>
            <small>At</small> <span className="pc-addr-text">{contact.email}</span>
            <span className={copied ? "copy-btn on" : "copy-btn"} aria-hidden="true">
              {copied
                ? <svg width="14" height="14" viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                : <svg width="14" height="14" viewBox="0 0 16 16"><rect x="5" y="5" width="9" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M11 3.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v6.5A1.5 1.5 0 0 0 3 11h.5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>}
              {copied ? "Copied!" : "Copy"}
            </span>
            <span className="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</span>
          </button>
          <span className="pc-line"><small>From</small> you, hopefully</span>
        </div>
      </div>
      <ul className="socials">
        {links.map(([label, href]) => <li key={label}><a className="social" href={href} target="_blank" rel="noreferrer">{label} <i aria-hidden="true">↗</i></a></li>)}
      </ul>
    </div>
  );
}
