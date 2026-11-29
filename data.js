/*
  All site content lives here. Edit this file and reload the page.

  Dates: "YYYY-MM". end: null means "Present".
  Text in [square brackets] is a placeholder to replace.
  Positions: logo (company logo) and image (your own photo) are both optional.
  The card shows the logo, then the photo under it if there is one; with no logo it shows the company name.
  Images: put files in assets/images/ and set image: "assets/images/<file>".
  Files (PDFs): put them in assets/docs/ and set url: "assets/docs/<file>".
*/
window.PORTFOLIO = {
  site: {
    title: "Mykhailo Kazymyr — Portfolio",
    accent: "#2445D6", // try "#121212", "#C2410C" or "#0F766E"
  },

  person: {
    name: "Mykhailo Kazymyr",
    headline: ["Full Stack Developer", "building data-heavy", "web apps."], // one entry per line
    intro:
      "Hi, I'm Mykhailo — 3.5 years of working-student experience in Java/Spring Boot, Node.js/TypeScript, SQL and React. " +
      "TUM Information Systems graduate, based in Munich, fluent in German and English.",
    location: "Munich, Germany",
    languages: "German C1 · English fluent · Ukrainian native",
    status: "Open to full-time roles from Jan 2027", // shown in the accent colour; set to "" to hide
    portrait: "assets/images/portrait.jpeg",
    portraitPosition: "47% 30%", // which part of the photo stays in the frame
    portraitPlaceholder: "[Portrait photo]",
    portraitCaption: "Fig. 00 — Mykhailo Kazymyr, Munich",
  },

  contact: {
    heading: "Let's build something.",
    email: "mykhailokazymyr@gmail.com",
    linkedin: "https://linkedin.com/in/mykhailo-kazymyr-a6524624a",
    linkedinLabel: "mykhailo-kazymyr",
    github: "https://github.com/mililika",
    githubLabel: "mililika",
    basedIn: "Munich, Germany",
    cv: "assets/docs/kazymyr-mykhailo-cv.pdf", // null shows a placeholder
  },

  chronologyIntro:
    "One main role running since April 2023, with part-time positions in parallel, alongside my studies. Select a line to jump to its details.",

  /*
    Work: drawn on the chronology and as detail cards (ordered by end date, newest first).
    row: "main" = the top lane (long-running role), "side" = the part-time lane below it.
    timeline: the label on the chronology line.
    points: plain strings, or { lead, text } for a bold lead-in.
    stack: names; the 2-letter badge comes from `abbreviations` below.
  */
  work: [
    {
      id: "retcor",
      row: "main",
      role: "Full Stack Developer, Java/React",
      org: "retcor GmbH",
      place: "Remote, Germany",
      type: "Working student",
      start: "2023-04",
      end: null,
      timeline: { title: "retcor GmbH — Full Stack Developer, Java/React" },
      tab: "retcor GmbH",
      summary: "Internal ledger analytics and tax reporting platform serving major banks and traders.",
      points: [
        "Turned a standalone P&L calculator into a multi-user React/TypeScript web app with Excel-like editable tables",
        "Built ledger import (upload, normalization, PostgreSQL storage) and downloadable Excel tax reports",
        "Added asset-rate import (files, ZIP archives) with daily sync from two major crypto exchanges",
        "Implemented Keycloak user management (JWT auth) with ACL-based permissions for organization admins",
        "Created an AI knowledge base from team docs so coding agents follow our conventions",
      ],
      stack: ["Java", "Spring Boot", "JPA/Hibernate", "PostgreSQL", "SQL", "React", "TypeScript", "Redux", "Keycloak", "Jenkins", "Docker", "Git"],
      logo: "assets/images/retcor-logo.png",
      logoHeight: 96, // logo height in px (default 56)
      image: null,
      caption: "Ledger analytics platform",
    },
    {
      id: "tum",
      row: "side",
      role: "Software Engineering Tutor",
      org: "Technical University of Munich",
      place: "Munich",
      type: "Part-time",
      start: "2025-04",
      end: "2026-03",
      timeline: { title: "Technical University of Munich", note: "SE Tutor" },
      tab: "TUM — SE Tutor",
      summary: "Taught two groups of about 20 students each per semester in weekly sessions, reviewing code and explaining solutions.",
      points: [
        { lead: "Software Engineering for Business Applications", text: "Spring Boot, JPA/Hibernate, SQL, REST APIs, Spring Security" },
        { lead: "Introduction to Software Engineering", text: "microservices, MVC, design patterns, TDD and unit testing with JUnit" },
      ],
      stack: ["Spring Boot", "JPA/Hibernate", "SQL", "REST APIs", "Spring Security", "Microservices", "MVC", "Design patterns", "TDD", "JUnit"],
      logo: "assets/images/tum-logo.png",
      image: "assets/images/tum-seba-tutor.jpeg",
      imagePosition: "50% 30%",
      caption: "Tutoring at TUM",
    },
    {
      id: "pitchpower",
      row: "side",
      role: "Software Engineer, Node.js/React",
      org: "PitchPower.ai",
      place: "Remote, USA",
      type: "Part-time",
      start: "2024-06",
      end: "2024-10",
      timeline: { title: "PitchPower.ai", note: "Engineer" },
      tab: "PitchPower.ai",
      summary: "B2B platform for AI-generated sales pitches.",
      points: [
        "Engineered prompts and LLM context for OpenAI calls, enriching pitches with customer data and news",
        "Built team workspaces end to end (database, Node.js back end, Next.js front end) for sharing pitches in groups",
        "Redesigned the onboarding flow and UI components with Next.js, React and Tailwind CSS",
      ],
      stack: ["Node.js", "TypeScript", "JavaScript", "Next.js", "React", "Firebase", "Tailwind CSS", "OpenAI API", "Vercel", "Git"],
      logo: "assets/images/pitchpower-icon.svg",
      image: null,
      caption: "AI sales pitches",
    },
    {
      id: "writemore",
      row: "side",
      role: "Software Engineering Intern, React",
      org: "WriteMore.io",
      place: "Remote, USA",
      type: "Part-time",
      start: "2023-05",
      end: "2023-09",
      timeline: { title: "WriteMore.io", note: "Intern" },
      tab: "WriteMore.io",
      summary: "Cloud-based writing platform with AI-powered writing assistance.",
      points: [
        "Delivered React/TypeScript features and fixes for a Notion-like editor, including Firebase notifications and user badges",
      ],
      stack: ["React", "TypeScript", "Next.js", "BlockNote.js", "Firebase", "Tailwind CSS"],
      logo: "assets/images/writemore-logo.png",
      image: null,
      caption: "Notion-like editor",
    },
  ],

  ai: {
    title: "How I work with AI",
    subtitle: "Where it earns its place in my daily work.",
    uses: [
      { title: "Agentic coding", text: "Claude Code and Codex for implementation, refactoring and reviews." },
      { title: "Team knowledge base for agents", text: "Skills and reference files built from team docs at retcor, so agents follow our conventions." },
      { title: "LLM features in products", text: "Prompt and context engineering for OpenAI calls at PitchPower.ai." },
      { title: "Personal automation", text: "n8n workflows on my homeserver, e.g. Telegram → Gemini → TickTick tasks." },
    ],
    policyTitle: "My policy",
    policy: [
      { title: "Review", text: "[How you check AI-written code before it ships]" },
      { title: "Data", text: "[What you never share with a model]" },
      { title: "Disclosure", text: "[When and how you mention AI help]" },
    ],
    tools: ["Claude Code", "Codex", "OpenAI API", "n8n"],
  },

  /*
    Education, newest first.
    status: "planned" draws a dashed card; featured: true gets the accent dot, shadow and "Pinned files" grid.
    start/end: "YYYY-MM" or any text (e.g. "[Start]"). endNote is the small word under the end date.
    Entries with real dates and status "done" are also drawn on the chronology.
  */
  education: [
    {
      id: "msc",
      status: "planned",
      title: "M.Sc. [Praktische Informatik / Wirtschaftsinformatik]",
      org: "FernUniversität in Hagen",
      start: "[Start]",
      end: "Ongoing",
      endNote: "next",
      summary: "[One-line summary — remove this entry if you prefer]",
      files: [],
    },
    {
      id: "bsc",
      status: "done",
      featured: true,
      title: "B.Sc. Information Systems",
      tag: "Wirtschaftsinformatik",
      org: "Technical University of Munich (TUM) · Munich",
      timelineTitle: "B.Sc. Information Systems — TUM",
      start: "2023-10",
      end: "2026-11",
      endNote: "graduated",
      thesis: "Adaptivity between ACID and BASE in Concurrent Updates",
      thesisNote: "defended October 2026",
      summary: "[Short summary — focus areas, favourite courses, grade]",
      files: [
        { label: "Bachelor's thesis", url: null },
        { label: "B.Sc. diploma", url: null },
        { label: "Transcript of records", url: null },
      ],
    },
    {
      id: "earlier",
      status: "done",
      title: "[Previous degree or school]",
      org: "[Institution · City]",
      start: "[Start]",
      end: "[End]",
      endNote: "finished",
      summary: "[Short summary]",
      files: [{ label: "[Certificate — PDF]", url: null }],
    },
  ],

  projectsTitle: "Things I've built",
  projects: [
    {
      title: "Orava",
      text: "Money-coach mascot concept for S-Bank's “Personal Economic Trainer” challenge, built with my team at Junction 2026.",
      stack: "[Stack]",
      year: "2026",
      url: null,
    },
    {
      title: "Homeserver",
      text: "Self-hosted side projects and files on a Linux VPS — PhotoPrism, n8n and Obsidian LiveSync on my own domain.",
      stack: "Docker · Nginx · SSL · Cloudflare Tunnels",
      ongoing: true,
      url: null,
    },
    {
      title: "Inbox-to-task bot",
      text: "n8n pipeline that turns Telegram messages into TickTick tasks using an LLM.",
      stack: "n8n · Gemini · Telegram",
      year: "[Year]",
      url: null,
    },
    {
      title: "Loquela",
      text: "University project — an adaptive language-learning platform with AI-generated exercises.",
      stack: "React · Firebase",
      year: "[Year]",
      url: null,
    },
    {
      placeholder: true,
      title: "[Project]",
      text: "[One-line description]",
      stack: "[Stack]",
      year: "[Year]",
      url: null,
    },
  ],

  /*
    Events, newest first. featured: true gets the accent marker.
    photos: one entry per photo slot; a path shows the image, null shows a placeholder.
    Three or more photos render as a row under the text; one renders beside it.
  */
  eventsTitle: "Hackathons & gatherings",
  events: [
    {
      featured: true,
      title: "Junction 2026",
      kind: "Hackathon",
      date: "Nov 2026",
      place: "Espoo, Finland",
      text: "Built Orava with my team for S-Bank's “Personal Economic Trainer” challenge — a money-coach mascot concept. [Result / what you took away]",
      logo: "assets/images/junction-logo.jpg",
      photos: ["assets/images/hackathon-image.jpeg"],
      photoCaption: "My team at Junction 2026",
    },
    {
      placeholder: true,
      title: "[Event name]",
      kind: "[Meetup / Conference]",
      date: "[Date]",
      place: "[City]",
      text: "[What it was and what you did there]",
      photos: [null],
    },
    {
      placeholder: true,
      title: "[Event name]",
      kind: "[Gathering]",
      date: "[Date]",
      place: "[City]",
      text: "[What it was and what you did there]",
      photos: [null],
    },
  ],

  /*
    Technology logos for the stack chips. icon = file in assets/icons/ (Simple Icons, MIT/CC0),
    drawn in `color`. glyph = a small drawn symbol for things without a logo.
    Names not listed here get a plain coloured dot.
  */
  tech: {
    "Java": { icon: "openjdk", color: "#E76F00" },
    "Spring Boot": { icon: "springboot", color: "#6DB33F" },
    "Spring Security": { icon: "springsecurity", color: "#6DB33F" },
    "JPA/Hibernate": { icon: "hibernate", color: "#59666C" },
    "PostgreSQL": { icon: "postgresql", color: "#4169E1" },
    "SQL": { glyph: "database", color: "#0E7490" },
    "React": { icon: "react", color: "#00A8D6" },
    "TypeScript": { icon: "typescript", color: "#3178C6" },
    "JavaScript": { icon: "javascript", color: "#E0B700" },
    "Redux": { icon: "redux", color: "#764ABC" },
    "Keycloak": { icon: "keycloak", color: "#4D6B8A" },
    "Jenkins": { icon: "jenkins", color: "#D24939" },
    "Docker": { icon: "docker", color: "#2496ED" },
    "Git": { icon: "git", color: "#F05032" },
    "REST APIs": { glyph: "api", color: "#E11D74" },
    "Microservices": { glyph: "cubes", color: "#7C3AED" },
    "MVC": { glyph: "layers", color: "#0D9488" },
    "Design patterns": { glyph: "puzzle", color: "#D97706" },
    "TDD": { glyph: "check", color: "#16A34A" },
    "JUnit": { icon: "junit5", color: "#25A162" },
    "Node.js": { icon: "nodedotjs", color: "#5FA04E" },
    "Next.js": { icon: "nextdotjs", color: "#121212" },
    "Firebase": { icon: "firebase", color: "#F5820D" },
    "Tailwind CSS": { icon: "tailwindcss", color: "#06B6D4" },
    "OpenAI API": { icon: "openai", color: "#10A37F" },
    "Vercel": { icon: "vercel", color: "#121212" },
    "BlockNote.js": { glyph: "blocks", color: "#2563EB" },
    "Claude Code": { icon: "claude", color: "#D97757" },
    "Codex": { icon: "openai", color: "#412991" },
    "n8n": { icon: "n8n", color: "#EA4B71" },
  },
};
