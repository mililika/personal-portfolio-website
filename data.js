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
    title: "Mykhailo Kazymyr",
    accent: "#2445D6", // try "#121212", "#C2410C" or "#0F766E"
  },

  person: {
    name: "Mykhailo Kazymyr",
    headline: ["Software Engineer", "building data-heavy", "web apps."], // one entry per line
    intro:
      "Hi, I'm Mykhailo, a software engineer with 3 years of experience in " +
      "Java/Spring Boot, Node.js/TypeScript, SQL and React, and a B.Sc. in Information Systems from TUM.",
    location: "Munich & Nuremberg, Germany",
    locationFlag: "de",
    // flag: "de", "gb" or "ua" (drawn in the page)
    languages: [
      { flag: "de", text: "German C1" },
      { flag: "gb", text: "English fluent" },
      { flag: "ua", text: "Ukrainian native" },
    ],
    status: "Open to full-time roles", // shown in the accent colour; set to "" to hide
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
    basedIn: "Munich & Nuremberg, Germany",
    cv: "assets/docs/kazymyr-mykhailo-cv.pdf", // null shows a placeholder
  },

  /*
    Work: drawn on the chronology and as detail cards (ordered by end date, newest first).
    row: "main" = the main role, drawn in the accent colour; "side" = part-time roles.
    The chronology shows each job on its own row: "role at org", then dates · type · place.
    points: plain strings, or { lead, text } for a bold lead-in.
    stack: names; the 2-letter badge comes from `abbreviations` below.
  */
  work: [
    {
      id: "retcor",
      row: "main",
      role: "Software Engineer, Java/React",
      org: "retcor GmbH",
      place: "Remote, Germany",
      type: "Working student",
      start: "2023-04",
      end: null,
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
      short: "TUM", // shorter name for the chronology
      type: "Part-time",
      start: "2025-04",
      end: "2026-03",
      tab: "TUM · SE Tutor",
      summary: "Taught two groups of about 20 students each per semester in weekly sessions, reviewing code and explaining solutions.",
      points: [
        { lead: "Software Engineering for Business Applications", text: "Spring Boot, JPA/Hibernate, SQL, REST APIs, Spring Security" },
        { lead: "Introduction to Software Engineering", text: "microservices, MVC, design patterns, TDD and unit testing with JUnit" },
      ],
      stack: ["Spring Boot", "JPA/Hibernate", "SQL", "REST APIs", "Spring Security", "Microservices", "MVC", "Design patterns", "TDD", "JUnit"],
      logo: "assets/images/tum-logo.png",
      image: "assets/images/tum-seba-tutor.jpeg",
      imagePosition: "50% 30%",
      caption: "Tutoring at TUM. A joke photo, not my serious face :)",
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
      tab: "WriteMore.io",
      summary: "Cloud-based writing platform with AI-powered writing assistance.",
      points: [
        "Delivered React/TypeScript features and fixes for a Notion-like editor, including Firebase notifications and user badges",
      ],
      stack: ["React", "TypeScript", "Next.js", "BlockNote.js", "Firebase", "Tailwind CSS"],
      logo: "assets/images/writemore-logo-white.png",
      image: null,
      caption: "Notion-like editor",
    },
  ],

  ai: {
    title: "How I work with AI",
    // a short essay, one string per paragraph
    essay: [
      "AI writes most of my code now, but it doesn't own any of it. My part moved up a level: " +
        "understanding the problem, deciding what a good result looks like, and saying yes or no to what comes back.",
      "What an agent produces is only as good as what it's given. So I put the time in up front: a clearly " +
        "defined outcome, the edge cases written down, and a project an agent can find its way around, with " +
        "enough context on how things should and shouldn't be done.",
      "That's how I turned Orava from a hackathon prototype into a production app with staging, CI and " +
        "automated deploys in a few days, and it's how we work at retcor GmbH.",
    ],
    workflowTitle: "The loop",
    // who: "me" or "ai"
    workflow: [
      { who: "me", title: "Concept", text: "Understand the problem, define a clear outcome, think through the edge cases." },
      { who: "ai", title: "Implementation", text: "The agent writes the code against that brief." },
      { who: "ai", title: "Review and summary", text: "A second pass reviews the change and summarises it, with a risk rating." },
      { who: "me", title: "Decision", text: "I read the summary, check the risky parts and decide what ships." },
    ],
    toolsTitle: "Tools I use",
    tools: ["Claude Code", "Codex", "Claude", "Google Gemini", "OpenAI API", "GitHub Actions", "n8n"],
    // closing statement at the very end of the section
    closing:
      "I truly believe we're still responsible for the results. An agent can take on the work, " +
      "but not the responsibility: nothing ships without me checking the output.",
  },

  /*
    Education, newest first.
    status: "planned" draws a dashed card; featured: true gets the accent dot, shadow and "Pinned files" grid.
    start/end: "YYYY-MM" or any text (e.g. "[Start]"). endNote is the small word under the end date.
    logo: optional image shown next to the title.
    Entries with real dates and status "done" are also drawn on the chronology, unless timeline: false.
  */
  education: [
    {
      id: "bsc",
      status: "done",
      featured: true,
      title: "B.Sc. Information Systems",
      tag: "Wirtschaftsinformatik",
      org: "Technical University of Munich (TUM) · Munich",
      timelineTitle: "B.Sc. Information Systems, TUM",
      start: "2023-10",
      end: "2026-11",
      endNote: "graduated",
      thesis: "Adaptivity between ACID and BASE in Concurrent Updates",
      thesisNote: "defended October 2026",
      summary: "Computer science combined with business, economics and maths. Strongest in software engineering: Introduction to Software Engineering (1.0), the bachelor project and thesis (both 1.3), and a practical course on data analysis with generative AI (1.3).",
      logo: "assets/images/tum-logo.png",
      files: [
        { label: "Bachelor's thesis", url: "assets/docs/kazymyr-bachelor-thesis.pdf" },
        { label: "Preliminary degree certificate", url: "assets/docs/tum-preliminary-degree-certificate.pdf" },
      ],
    },
    {
      id: "tum-informatik",
      status: "done",
      title: "B.Sc. Informatik",
      org: "Technical University of Munich (TUM) · Munich",
      start: "2021-09",
      end: "2023-09",
      logo: "assets/images/tum-logo.png",
      timeline: false,
      files: [],
    },
    {
      id: "kpi",
      status: "done",
      title: "Faculty of Informatics and Computer Technology",
      org: "Igor Sikorsky Kyiv Polytechnic Institute (KPI) · Kyiv",
      start: "2020-09",
      end: "2021-06",
      logo: "assets/images/kpi-logo.png",
      timeline: false,
      files: [],
    },
  ],

  projectsTitle: "Things I've built",
  // stack: names drawn with their icon from `tech` below (or a plain string)
  // image: a square picture shown before the title; glyph: a drawn icon instead ("server", "agent")
  // url: the title links here; repo: an extra "Code" link
  projects: [
    {
      title: "Orava",
      text:
        "Hackathon project from Junction 2026 (S-Bank challenge) that I rewrote to be production-ready. " +
        "A squirrel money coach that scores your month and explains it with Google Gemini. " +
        "Staging and production environments, API on Google Cloud Run, web app on Vercel, " +
        "deployed through GitHub Actions, with AI-written summaries on every pull request.",
      stack: ["TypeScript", "Expo", "NestJS", "PostgreSQL", "Supabase", "Google Gemini", "Google Cloud", "Docker", "GitHub Actions", "Vercel"],
      year: "Nov 2026",
      image: "assets/images/orava-icon.png",
      url: "https://orava-theta.vercel.app/",
      repo: "https://github.com/mililika/Orava",
    },
    {
      title: "This portfolio",
      text:
        "The site you're on: one static page rendered from a single data file, no framework or build step. " +
        "Hosted on GitHub Pages on my own domain, every push to main goes live. Built with Claude Code using the loop below.",
      stack: ["HTML & CSS", "JavaScript", "GitHub Pages", "Claude Code"],
      year: "Nov 2026",
      image: "assets/icons/favicon.svg",
      url: "https://github.com/mililika/personal-portfolio-website",
    },
    {
      title: "Homeserver",
      text: "Self-hosted services on my own small physical server at home: PhotoPrism, n8n and Obsidian LiveSync, behind Nginx with SSL on my own domain.",
      stack: ["Linux", "Docker", "Nginx", "Cloudflare", "n8n", "Obsidian"],
      glyph: "server",
      ongoing: true,
      url: null,
    },
    {
      title: "Agent-managed knowledge base",
      text: "An AI agent keeps a knowledge base of my projects up to date and runs my personal automations.",
      stack: ["Notion", "Claude"],
      glyph: "agent",
      ongoing: true,
      url: null,
    },
    {
      title: "Loquela",
      text:
        "University project: an AI language-learning assistant for English, German and Ukrainian: generated writing, reading, " +
        "grammar and vocabulary tasks with detailed feedback, level checks and a daily practice streak.",
      stack: ["React", "Firebase"],
      year: "2023",
      image: "assets/images/loquela-icon.png",
      url: "https://loquela.mililika.uk/",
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
      text: "Built Orava with my team for S-Bank's “Personal Economic Trainer” challenge: a money-coach mascot concept. [Result / what you took away]",
      photos: ["assets/images/hackathon-image.jpeg"],
      photoCaption: "My team",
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
    "Expo": { icon: "expo", color: "#121212" },
    "NestJS": { icon: "nestjs", color: "#E0234E" },
    "Supabase": { icon: "supabase", color: "#3ECF8E" },
    "Google Gemini": { icon: "googlegemini", color: "#8E75B2" },
    "Google Cloud": { icon: "googlecloud", color: "#4285F4" },
    "GitHub Actions": { icon: "githubactions", color: "#2088FF" },
    "Linux": { icon: "linux", color: "#121212" },
    "Nginx": { icon: "nginx", color: "#009639" },
    "Cloudflare": { icon: "cloudflare", color: "#F38020" },
    "Obsidian": { icon: "obsidian", color: "#7C3AED" },
    "Notion": { icon: "notion", color: "#121212" },
    "Claude": { icon: "claude", color: "#D97757" },
    "HTML & CSS": { glyph: "api", color: "#E34F26" },
    "GitHub Pages": { glyph: "layers", color: "#121212" },
  },
};
