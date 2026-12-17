// content.ts — all portfolio copy lives here. Edit text here, not in components.
// Source: https://sriramkanakam23.designfolio.me/ (as of 17 Dec 2026).
// Lines marked TODO need Sriram's input before or after deploy.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  client: string;
  industry: string;
  role: string;
  platform: string;
  featured: boolean; // true = has a full case-study panel in v1
  caseStudy?: CaseStudy;
  comingSoon?: boolean;
};

export type CaseStudy = {
  intro: string;
  problem: string;      // "Who?"
  solution: string;     // "What?"
  why: string;          // "Why?"
  designBrief: string;
  requirement: string;
  process: string[];    // steps shown as a Brilliant-style path of disc nodes
  scenarios: string[];
  learnings: string[];
  images: { src: string; alt: string }[]; // placeholders, Sriram to add exports
};

export type Role = {
  year: string;
  company: string;
  title: string;
  bullets: string[];
};

export type Testimonial = {
  name: string;
  company: string;
  role?: string;
  quote: string;
};

export const profile = {
  name: "Sriram Kanakam",
  title: "Product Designer",
  location: "Hyderabad, India",
  headline:
    "I am driven by a hunger for problem-solving through delightful experiences.",
  bio:
    "I am currently shaping the user experience for an Ed-tech product. My experience includes designing impactful experiences for B2C, B2B, Healthcare and Fintech applications.",
  // Personality — shown in "The Passport Office". TODO: confirm/edit.
  outsideWork:
    "Outside work you will find me exploring places, food and more.",
  personality: [
    "Travelling: Sri Lanka and Vietnam so far",
    "Trying new food wherever I go",
    "Running 10Ks",
    "Dancing and 2000s/2010s Bollywood music",
    "Speaks English, Hindi, Telugu, Arabic and German",
  ],
  // Photos in the About panel: a portrait, then a fan of travel photos (public/art/about).
  photo: { src: "/art/about/me.jpg", alt: "Sriram smiling on a boat deck with a lit-up city skyline behind" },
  travel: [
    { src: "/art/about/travel-1.jpg", alt: "Sriram in sunglasses on a bridge, tall towers and birds behind" },
    { src: "/art/about/travel-2.jpg", alt: "A tower lit up in red with yellow stars at night" },
    { src: "/art/about/travel-3.jpg", alt: "Sriram on a green hilltop above the sea" },
    { src: "/art/about/travel-4.jpg", alt: "Calm blue sea and a far-off city skyline seen over bushes" },
  ],
  // "Hello" in each language above, cycled in the About panel.
  greetings: ["Hello", "नमस्ते", "నమస్తే", "مرحبا", "Hallo"],
  capabilities: [
    "UI/UX Design",
    "Interaction Design",
    "HTML/CSS",
    "Market Research",
    "Information Architecture",
  ],
  stack: [
    "Figma",
    "Framer",
    "Jitter",
    "Cursor",
    "Notion",
    "Miro",
    "Whimsical",
    "Balsamiq",
    "Adobe Illustrator",
    "GitHub",
    "Vercel",
  ],
};

export const projects: Project[] = [
  {
    slug: "detour",
    title: "Detour — Your travel companion",
    tagline:
      "An app that helps tourists explore unique, less crowded destinations by solving the lack of information about offbeat spots.",
    client: "Detour",
    industry: "Travel",
    role: "UX Researcher",
    platform: "Android",
    featured: true,
    caseStudy: {
      intro:
        "Designed as part of Designathon'24 by Lollypop Design Studio, Bangalore, in under 24 hours, with a team of 8 designers. I led UX research: a curated questionnaire, interviews with 4 users, 3 personas, a user journey map and ideation.",
      problem:
        "Tourists want to explore unique, less crowded places, but a lack of information about offbeat spots pushes them to overcrowded tourist sites.",
      solution:
        "Detour, a mobile app to discover offbeat places with full details. It runs on \"the more you give, the more you get\": a community where travellers share insights and recommendations for others.",
      why:
        "To help travellers discover hidden gems and experience the essence of local culture, changing how travel information is shared and consumed.",
      designBrief:
        "Meet Raj, a 26-year-old remote-working professional who loves travelling and does his best creative work on the move. Popular spots always steal the spotlight, so Raj misses the hidden gems and the real local culture of each new city.",
      requirement:
        "Create a digital platform that acts like a personal guide and helps travellers like Raj have richer experiences.",
      process: [
        "Primary research",
        "Secondary research",
        "Competitive analysis",
        "Persona",
        "User journey map",
        "Ideation",
        "Information architecture",
        "Wireframing",
        "High-fidelity screens",
      ],
      scenarios: [
        "Raj wants to discover a hidden gem in Bangalore",
        "Raj wants to share a hidden gem with the community",
      ],
      learnings: [
        "Gamification isn't the answer to every design problem.",
        "Simple solutions that meet business needs beat hypothetical ones.",
        "Research has to translate into visually engaging UI, not stay stuck in research.",
      ],
      images: [
        // TODO: export from Designfolio/Figma into /public/projects/detour/
        { src: "/projects/detour/cover.png", alt: "Detour app cover" },
        { src: "/projects/detour/persona.png", alt: "Persona" },
        { src: "/projects/detour/journey-map.png", alt: "User journey map" },
        { src: "/projects/detour/ia.png", alt: "Information architecture" },
        { src: "/projects/detour/hifi.png", alt: "High-fidelity screens" },
      ],
    },
  },
  // NxtWave work. TODO: confirm this is OK to show publicly; blur or remove any internal numbers/screens.
  {
    slug: "freemium-portal",
    title: "Freemium Portal V2: from free sign-ups to real takeaways",
    tagline:
      "Redesigning NxtWave's free learning portal so engineering students from Tier 2/3 colleges leave every session with something they can use, and find their way into paid programmes.",
    client: "NxtWave",
    industry: "Ed-tech",
    role: "Product Designer (research, PRDs, design, copy)",
    platform: "Web + PWA",
    featured: true,
    caseStudy: {
      intro:
        "The Freemium Portal is NxtWave's free entry point for engineering and BCA students from Tier 2/3 colleges in India. I've owned it across the full product loop: user research, personas, PRDs, prototyping, copy and data validation, working with PMs, business stakeholders and developers.",
      problem:
        "Students were signing up for free content but leaving without a clear takeaway. After research calls with about 13 students, the pattern was clear: a \"zero-takeaway problem\". Students couldn't see what they had gained or what to do next, so few came back and few moved on to paid programmes.",
      solution:
        "Reframe the portal around quick, visible wins: easier discovery of the right content, entry points from the places students already land, a way to keep the portal one tap away, and a self-assessment that tells each student where they stand.",
      why:
        "For a free product, every session has to earn the next one. If a student leaves with a clear takeaway, they return, and the business gets warmer, better-qualified leads.",
      designBrief:
        "Three personas from the research shaped every decision: The Drifter (signs up out of curiosity, has no clear goal), The Striver (motivated but unsure what to learn next), and The Placement-Ready Builder (wants proof of skills for placements).",
      requirement:
        "Help each persona get a meaningful takeaway in their first sessions, and create natural paths from free learning into NxtWave's paid offerings.",
      process: [
        "Research questionnaire",
        "13 student interviews",
        "Synthesis: the zero-takeaway problem",
        "Personas",
        "Opportunity mapping",
        "PRDs",
        "Prototyping & copy",
        "Data validation",
      ],
      scenarios: [
        "Discovery: a typeahead search with better empty states on the Bonus Courses page, so students find relevant content fast instead of hitting dead ends.",
        "Entry points: freemium entry points on organic surfaces (the Academy landing page and blog pages), so readers move straight into hands-on learning.",
        "Staying close: a PWA install nudge with iOS and Android flows and display logic. Copy direction: \"Learn, build and grow, on every device.\"",
        "Know where you stand: a placement readiness quiz as a lead magnet, capturing lead details up front so even drop-offs still count, with a free report as the hook.",
      ],
      learnings: [
        "Talking to 13 students taught me more than any dashboard: the problem wasn't content, it was the missing takeaway.",
        "In freemium, the free experience is the marketing. Design every session to end with a visible win.",
        "Writing PRDs, copy and prompts myself made the handoff to developers faster and kept intent intact.",
      ],
      // TODO: add outcomes once confirmed shareable (e.g. return rate, lead conversion, PWA installs).
      images: [
        // TODO: export from the Freemium Portal V2 Figma file into /public/projects/freemium-portal/
        { src: "/projects/freemium-portal/cover.png", alt: "Freemium Portal V2 cover" },
        { src: "/projects/freemium-portal/personas.png", alt: "The Drifter, The Striver, The Placement-Ready Builder" },
        { src: "/projects/freemium-portal/search.png", alt: "Typeahead search and empty states" },
        { src: "/projects/freemium-portal/pwa-nudge.png", alt: "PWA install nudge on iOS and Android" },
        { src: "/projects/freemium-portal/readiness-quiz.png", alt: "Placement readiness quiz flow" },
      ],
    },
  },
  {
    slug: "binocs-redesign",
    title: "Binocs SaaS redesign",
    tagline: "TODO: one line on the full SaaS redesign during the 0-to-1 phase.",
    client: "Binocs",
    industry: "Fintech / B2B SaaS",
    role: "Founding Product Designer",
    platform: "Web",
    featured: false,
    comingSoon: true,
  },
];

export const experience: Role[] = [
  {
    year: "2025 – Present",
    company: "NxtWave",
    title: "Product Designer",
    bullets: [
      // TODO: add 2–3 outcome bullets (the Designfolio site has none for this role)
      "TODO: Freemium portal onboarding & discovery",
      "TODO: Growth initiatives / lead-generation pages",
      "TODO: User research with Tier 2/3 engineering students",
    ],
  },
  {
    year: "2024",
    company: "Binocs",
    title: "Product Designer",
    bullets: [
      "Led a full SaaS application redesign that helped convert 3–4 key customers during the 0-to-1 growth period.",
      "Grew from solo founding product designer to a team of 3.",
      "Ran usability testing with a diverse customer base and iterated on prototypes, raising app adoption by over 30% in two quarters.",
      "Turned complex Fintech concepts into user-centred designs through research, yielding a 40% key-customer conversion.",
      "Created and led a design system with style guides and documentation for two major product lines.",
      "Designed visual assets (standees, reports, website graphics) that lifted demo conversions by roughly 50%.",
    ],
  },
  {
    year: "2023",
    company: "Ambula",
    title: "Product Design Intern",
    bullets: [
      "Designed 100+ mobile screens, interactive prototypes and streamlined flows for a healthcare app, cutting onboarding time by 30% and lifting retention by 20% within the ABDM ecosystem.",
      "Designed a website for a digital healthcare service in the ABDM ecosystem, driving a 40% increase in app downloads.",
      "Introduced agile practices across functions, improving team efficiency by 30% and enabling consistent on-time delivery.",
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Abhishek Kumar Gautam",
    company: "Ambula",
    quote:
      "Sriram Kanakam demonstrated exceptional dedication, professionalism, and a strong work ethic. One of Sriram's notable strengths is his adaptability. He tackled challenges with a problem solving mindset, showcasing resilience and creativity. His proactive approach and attention to detail were particularly commendable. Sriram's positive attitude and eagerness to learn were evident throughout his internship. He actively sought feedback, consistently met deadlines, and took on additional responsibilities with enthusiasm.",
  },
  // TODO: add 1–2 more (e.g. from Binocs or NxtWave) so the café isn't a single quote.
];

export const contact = {
  email: "sriramkanakam23@gmail.com",
  linkedin: "https://www.linkedin.com/in/sriram-kanakam/",
  twitter: "https://x.com/ec20b1060",
  dribbble: "https://dribbble.com/sriramk23",
  medium: "https://medium.com/@sriramkanakam23",
  // TODO: download your resume from Designfolio and save it as /public/resume.pdf
  // (the Designfolio resume link is a temporary signed URL that expires after an hour)
  resume: "/resume.pdf",
  cta: "Got a project in mind or just curious? Let's talk.",
};
