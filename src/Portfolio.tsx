// Recruiter fast path (BRIEF 7 + 12.5): a plain, scrollable page with the same content. No game needed.
import { useEffect } from "react";
import { goWorld, useGame } from "./store";
import { profile } from "./content";
import { placeById, type PlaceId } from "./places";
import { LevelBanner } from "./UI/LevelBanner";
import { Button3D } from "./UI/Button3D";
import { About, CaseStudy, Contact, Experience, ProjectCards, ResumeButton, Testimonials, projectBySlug } from "./Sections";

const SECTIONS: { id: PlaceId; el: () => React.JSX.Element }[] = [
  { id: "projects", el: () => <ProjectCards /> },
  { id: "about", el: About },
  { id: "experience", el: Experience },
  { id: "testimonials", el: Testimonials },
  { id: "contact", el: Contact },
];

export default function Portfolio() {
  const { section, slug } = useGame((s) => s.route);
  const project = section === "projects" ? projectBySlug(slug) : null;

  useEffect(() => {
    const el = !project && section ? document.getElementById(section) : null;
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [section, slug, project]);

  return (
    <div className="page">
      <nav className="page-nav" aria-label="Portfolio">
        <Button3D onClick={goWorld}>Explore my world →</Button3D>
        <ul className="chips">
          {SECTIONS.map(({ id }) => <li key={id}><a href={`#${id}`}>{placeById[id].section}</a></li>)}
        </ul>
      </nav>
      <main className="page-main">
        {project ? (
          <CaseStudy project={project} backHref="#projects" />
        ) : (
          <>
            <header className="hero">
              <span className="caps">{profile.title} · {profile.location}</span>
              <h1>{profile.name}</h1>
              <p className="lead">{profile.headline}</p>
              <p>{profile.bio}</p>
              <ResumeButton />
            </header>
            {SECTIONS.map(({ id, el: El }) => {
              const p = placeById[id];
              return (
                <section key={id} id={id} className="page-section" aria-labelledby={`${id}-h`}>
                  <LevelBanner level={p.name} title={<span id={`${id}-h`}>{p.section}</span>} accent={p.accent} base={p.base} as="h2" />
                  <El />
                </section>
              );
            })}
          </>
        )}
      </main>
    </div>
  );
}
