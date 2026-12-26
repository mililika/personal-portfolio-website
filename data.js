/*
  All site content lives here. Edit this file and reload the page.

  Languages: the site exists in German (the main version, "/") and English ("/en/").
  A text that differs is written as { de: "…", en: "…" }; a plain "…" is used in both languages.
  This works for every text, list and file path here. Writing only one of the two is an error.

  Dates: "YYYY-MM". end: null means "Present".
  Text in [square brackets] is a placeholder to replace.
  Positions: logo (company logo) and image (your own photo) are both optional.
  The card shows the logo, then the photo under it if there is one; with no logo it shows the company name.
  Images: put files in assets/images/ and set image: "assets/images/<file>".
  Files (PDFs): put them in assets/docs/ and set url: "assets/docs/<file>".
*/
window.PORTFOLIO = {
  site: {
    // browser tab and Google result title
    title: {
      de: "Mykhailo Kazymyr · Software Engineer in München",
      en: "Mykhailo Kazymyr · Software Engineer in Munich",
    },
    // the short text under the title in Google results and link previews (about 150 characters)
    description: {
      de:
        "Mykhailo Kazymyr, Software Engineer in München. Java/Spring Boot, Node.js/TypeScript, SQL und React. B.Sc. Wirtschaftsinformatik (TUM). Offen für Vollzeitstellen.",
      en:
        "Mykhailo Kazymyr, Software Engineer in Munich. Java/Spring Boot, Node.js/TypeScript, SQL and React. " +
        "B.Sc. Information Systems (TUM). Open to full-time roles.",
    },
    url: "https://kazymyr-mykhailo.de/", // the live address, used for links in search results and previews
    jobTitle: "Software Engineer",
    // Umami visit statistics: paste the website ID from cloud.umami.is → Settings → Websites → Edit
    // (the value of data-website-id in the tracking code). Empty = no analytics.
    umamiWebsiteId: "9da078fb-d54f-4389-b1da-32eaa1def335",
    accent: "#2445D6", // try "#121212", "#C2410C" or "#0F766E"
  },

  person: {
    name: "Mykhailo Kazymyr",
    // one entry per line
    headline: {
      de: ["Software Engineer", "mit Fokus auf", "zuverlässige Systeme."],
      en: ["Software Engineer", "focused on building", "reliable systems."],
    },
    intro: {
      de:
        "Hallo, ich bin Mykhailo, Software Engineer mit 4 Jahren Erfahrung in Java/Spring Boot, Node.js/TypeScript, SQL und React sowie einem B.Sc. in Wirtschaftsinformatik von der TUM.",
      en:
        "Hi, I'm Mykhailo, a software engineer with 4 years of experience in " +
        "Java/Spring Boot, Node.js/TypeScript, SQL and React, and a B.Sc. in Information Systems from TUM.",
    },
    location: { de: "München & Nürnberg, Deutschland", en: "Munich & Nuremberg, Germany" },
    locationFlag: "de",
    // flag: "de", "gb" or "ua" (drawn in the page)
    languages: [
      { flag: "de", text: { de: "Deutsch C1", en: "German C1" } },
      { flag: "gb", text: { de: "Englisch fließend", en: "English fluent" } },
      { flag: "ua", text: { de: "Ukrainisch Muttersprache", en: "Ukrainian native" } },
    ],
    status: { de: "Offen für Vollzeitstellen", en: "Open to full-time roles" }, // shown in the accent colour; set to "" to hide
    portrait: "assets/images/portrait.jpeg",
    portraitPosition: "47% 30%", // which part of the photo stays in the frame
    portraitPlaceholder: { de: "[Porträtfoto]", en: "[Portrait photo]" },
    portraitCaption: { de: "Abb. 00 — Mykhailo Kazymyr, München", en: "Fig. 00 — Mykhailo Kazymyr, Munich" },
  },

  contact: {
    heading: { de: "Gemeinsam etwas bauen.", en: "Let's build something." },
    email: "mykhailokazymyr@gmail.com",
    linkedin: "https://linkedin.com/in/mykhailo-kazymyr-a6524624a",
    linkedinLabel: "mykhailo-kazymyr",
    github: "https://github.com/mililika",
    githubLabel: "mililika",
    basedIn: { de: "München & Nürnberg, Deutschland", en: "Munich & Nuremberg, Germany" },
    cv: "assets/docs/kazymyr-mykhailo-cv.pdf", // null shows a placeholder
    // text of the download link. The PDF is in English; once there is a German one, use cv: { de: "…", en: "…" }
    cvLabel: { de: "CV herunterladen (PDF, Englisch)", en: "Download CV (PDF)" },
  },

  /*
    Work: drawn on the chronology and as detail cards (ordered by end date, newest first).
    row: "main" = the main role, drawn in the accent colour; "side" = part-time roles.
    The chronology shows each job on its own row: "role at org", then dates · type · place.
    points: plain strings, or { lead, text } for a bold lead-in.
    at: optional, the word between role and org if "bei"/"at" doesn't fit (e.g. "an der TUM").
    stack: names; the 2-letter badge comes from `abbreviations` below.
  */
  work: [
    {
      id: "retcor",
      row: "main",
      role: "Software Engineer, Java/React",
      org: "retcor GmbH",
      place: { de: "Remote, Deutschland", en: "Remote, Germany" },
      type: { de: "Werkstudententätigkeit", en: "Working student" },
      start: "2023-04",
      end: null,
      tab: "retcor GmbH",
      summary: {
        de: "Interne Plattform für Ledger-Analysen und Steuerreports, im Einsatz für große Banken und Trader.",
        en: "Internal ledger analytics and tax reporting platform serving major banks and traders.",
      },
      points: [
        {
          de: "Eigenständigen GuV-Rechner zu einer mehrbenutzerfähigen React/TypeScript-Webanwendung mit editierbaren Tabellen wie in Excel ausgebaut",
          en: "Turned a standalone P&L calculator into a multi-user React/TypeScript web app with Excel-like editable tables",
        },
        {
          de: "Ledger-Import (Upload, Normalisierung, Speicherung in PostgreSQL) und Steuerreports als Excel-Download entwickelt",
          en: "Built ledger import (upload, normalization, PostgreSQL storage) and downloadable Excel tax reports",
        },
        {
          de: "Import von Asset-Kursen (Dateien, ZIP-Archive) mit täglicher Synchronisierung von zwei großen Kryptobörsen ergänzt",
          en: "Added asset-rate import (files, ZIP archives) with daily sync from two major crypto exchanges",
        },
        {
          de: "Benutzerverwaltung mit Keycloak (JWT-Authentifizierung) und ACL-basierten Berechtigungen für Organisations-Admins umgesetzt",
          en: "Implemented Keycloak user management (JWT auth) with ACL-based permissions for organization admins",
        },
        {
          de: "KI-Wissensbasis aus der Team-Dokumentation aufgebaut, damit Coding-Agenten unsere Konventionen einhalten",
          en: "Created an AI knowledge base from team docs so coding agents follow our conventions",
        },
      ],
      stack: ["Java", "Spring Boot", "JPA/Hibernate", "PostgreSQL", "SQL", "React", "TypeScript", "Redux", "Keycloak", "Jenkins", "Docker", "Git"],
      logo: "assets/images/retcor-logo.png",
      logoHeight: 96, // logo height in px (default 56)
      image: null,
      caption: { de: "Plattform für Ledger-Analysen", en: "Ledger analytics platform" },
    },
    {
      id: "tum-seba",
      row: "side",
      role: "Tutor, Software Engineering for Business Applications",
      org: { de: "Technische Universität München", en: "Technical University of Munich" },
      place: { de: "München", en: "Munich" },
      short: "TUM", // shorter name for the chronology
      at: { de: "an der", en: "at" },
      type: { de: "Teilzeit", en: "Part-time" },
      start: "2025-10",
      end: "2026-03",
      tab: { de: "TUM · Tutor SEBA", en: "TUM · SEBA Tutor" },
      summary: {
        de: "Zwei Gruppen mit je rund 20 Studierenden in wöchentlichen Übungen betreut, Code geprüft und Lösungen erklärt.",
        en: "Taught two groups of about 20 students in weekly sessions, reviewing code and explaining solutions.",
      },
      points: [
        {
          de: "Themen: Spring Boot, JPA/Hibernate, SQL, REST-APIs und Spring Security",
          en: "Covered Spring Boot, JPA/Hibernate, SQL, REST APIs and Spring Security",
        },
      ],
      stack: ["Spring Boot", "JPA/Hibernate", "SQL", "REST APIs", "Spring Security"],
      logo: "assets/images/tum-logo.png",
      image: "assets/images/tum-seba-tutor.jpeg",
      imagePosition: "50% 30%",
      caption: {
        de: "Als Tutor an der TUM. Ein Spaßfoto, nicht mein ernstes Gesicht :)",
        en: "Tutoring at TUM. A joke photo, not my serious face :)",
      },
    },
    {
      id: "tum-se",
      row: "side",
      role: "Tutor, Introduction to Software Engineering",
      org: { de: "Technische Universität München", en: "Technical University of Munich" },
      place: { de: "München", en: "Munich" },
      short: "TUM",
      at: { de: "an der", en: "at" },
      type: { de: "Teilzeit", en: "Part-time" },
      start: "2025-04",
      end: "2025-09",
      tab: { de: "TUM · Tutor SE", en: "TUM · SE Tutor" },
      summary: {
        de: "Zwei Gruppen mit je rund 20 Studierenden in wöchentlichen Übungen betreut, Code geprüft und Lösungen erklärt.",
        en: "Taught two groups of about 20 students in weekly sessions, reviewing code and explaining solutions.",
      },
      points: [
        {
          de: "Themen: Microservices, MVC, Design Patterns, TDD und Unit-Tests mit JUnit",
          en: "Covered microservices, MVC, design patterns, TDD and unit testing with JUnit",
        },
      ],
      stack: ["Microservices", "MVC", "Design patterns", "TDD", "JUnit"],
      logo: "assets/images/tum-logo.png",
      image: null,
    },
    {
      id: "pitchpower",
      row: "side",
      role: "Software Engineer, Node.js/React",
      org: "PitchPower.ai",
      place: "Remote, USA",
      type: { de: "Teilzeit", en: "Part-time" },
      start: "2024-06",
      end: "2024-10",
      tab: "PitchPower.ai",
      summary: {
        de: "B2B-Plattform für KI-generierte Sales-Pitches.",
        en: "B2B platform for AI-generated sales pitches.",
      },
      points: [
        {
          de: "Prompts und LLM-Kontext für OpenAI-Aufrufe entwickelt und Pitches so mit Kundendaten und News angereichert",
          en: "Engineered prompts and LLM context for OpenAI calls, enriching pitches with customer data and news",
        },
        {
          de: "Team-Workspaces zum gemeinsamen Teilen von Pitches durchgängig umgesetzt (Datenbank, Node.js-Backend, Next.js-Frontend)",
          en: "Built team workspaces end to end (database, Node.js back end, Next.js front end) for sharing pitches in groups",
        },
        {
          de: "Onboarding und UI-Komponenten mit Next.js, React und Tailwind CSS neu gestaltet",
          en: "Redesigned the onboarding flow and UI components with Next.js, React and Tailwind CSS",
        },
      ],
      stack: ["Node.js", "TypeScript", "JavaScript", "Next.js", "React", "Firebase", "Tailwind CSS", "OpenAI API", "Vercel", "Git"],
      logo: "assets/images/pitchpower-icon.svg",
      image: null,
      caption: { de: "KI-Sales-Pitches", en: "AI sales pitches" },
    },
    {
      id: "writemore",
      row: "side",
      role: { de: "Praktikum Software Engineering, React", en: "Software Engineering Intern, React" },
      org: "WriteMore.io",
      place: "Remote, USA",
      type: { de: "Teilzeit", en: "Part-time" },
      start: "2023-05",
      end: "2023-09",
      tab: "WriteMore.io",
      summary: {
        de: "Cloudbasierte Schreibplattform mit KI-gestützter Schreibhilfe.",
        en: "Cloud-based writing platform with AI-powered writing assistance.",
      },
      points: [
        {
          de: "React/TypeScript-Features und Bugfixes für einen Notion-ähnlichen Editor umgesetzt, darunter Firebase-Benachrichtigungen und Badges für Nutzende",
          en: "Delivered React/TypeScript features and fixes for a Notion-like editor, including Firebase notifications and user badges",
        },
      ],
      stack: ["React", "TypeScript", "Next.js", "BlockNote.js", "Firebase", "Tailwind CSS"],
      logo: "assets/images/writemore-logo-white.png",
      image: null,
      caption: { de: "Notion-ähnlicher Editor", en: "Notion-like editor" },
    },
  ],

  // Stack overview shown right after About. `core` items are highlighted as what I use every day.
  stack: {
    title: { de: "Womit ich entwickle", en: "What I build with" },
    note: { de: "Hervorgehoben: täglich im Einsatz", en: "Highlighted: what I use every day" },
    groups: [
      { label: "Backend", items: ["Java", "Spring Boot", "Spring Security", "JPA/Hibernate", "Node.js", "NestJS", "REST APIs", "Microservices", "JUnit"] },
      { label: "Frontend", items: ["React", "TypeScript", "JavaScript", "Redux", "Next.js", "Tailwind CSS", "Jest"] },
      { label: { de: "Daten", en: "Data" }, items: ["PostgreSQL", "SQL", "Supabase", "Firebase"] },
      { label: { de: "Infra & Tools", en: "Infra & tooling" }, items: ["Docker", "Git", "CI/CD", "GitHub Actions", "Jenkins", "Keycloak", "Google Cloud", "Linux", "Nginx", "Vim / Neovim"] },
      { label: { de: "KI", en: "AI" }, items: ["Claude Code", "OpenCode", "Codex", "Google Gemini", "OpenAI API", "Claude", "n8n"] },
    ],
    core: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL", "SQL", "Docker", "Git", "Claude Code"],
  },

  ai: {
    title: { de: "Wie ich mit KI arbeite", en: "How I work with AI" },
    // one-sentence position, shown as a quote under the title
    quote: {
      de:
        "Agentische Entwicklung bringt enorme Vorteile für die Softwareentwicklung, doch die Verantwortung dafür, dass Software zuverlässig, robust und einfach zu bedienen ist, liegt weiterhin beim Menschen.",
      en:
        "Agentic development brings immense gains to software delivery, but the responsibility for making " +
        "software reliable, robust and easy to use still lies with humans.",
    },
    // a short essay, one string per paragraph
    essay: {
      de: [
        "Mit diesem Ansatz gehe ich in jedes Projekt: Kritischen Code prüfe ich selbst, ich verifiziere und teste die Ergebnisse und behalte ein konzeptionelles Verständnis des Systems, an dem ich arbeite. Ich möchte jede Änderung, die ich einbringe, durchgehen und erklären können, wie und warum sie so umgesetzt wurde.",
        "Mein Hauptaugenmerk liegt auf der Balance zwischen der Arbeit mit Menschen im Team und mit Agenten: Änderungen für alle verständlich machen und die Dokumentation direkt im Repository pflegen, laufend prüfen und verbessern, damit alle das System verstehen. KI ist Teil jedes Schritts, vom Beginn eines Features bis zum Abschluss. Das ist der Workflow, dem ich folge:",
      ],
      en: [
        "That's the approach I bring to every project: I check the critical code myself, verify and test the " +
          "output, and keep a conceptual understanding of the system I'm working on. I want to be able to walk through every change " +
          "I bring, and explain how it was done and why it was done that way.",
        "My main focus is finding the balance between working with human colleagues and with agents: making " +
          "changes understandable for everyone and keeping documentation at the repo level, constantly reviewing " +
          "and improving it, so everyone can understand the system. AI is part of every step, from the start of " +
          "a feature to its finish. This is the workflow I follow:",
      ],
    },
    workflowTitle: { de: "Der Loop", en: "The loop" },
    // who: "me", "ai" or "both"
    workflow: [
      {
        who: "both",
        title: { de: "Planung und Recherche", en: "Planning and research" },
        text: {
          de: "Ich definiere Problem, Ziel und Randfälle. KI hilft, die Codebasis und die Optionen zu untersuchen.",
          en: "I define the problem, the outcome and the edge cases. AI helps research the codebase and the options.",
        },
      },
      {
        who: "ai",
        title: { de: "Umsetzung", en: "Implementation" },
        text: {
          de: "Der Agent schreibt den Code nach dem vereinbarten Plan.",
          en: "The agent writes the code against the agreed plan.",
        },
      },
      {
        who: "ai",
        title: { de: "Review und Zusammenfassung", en: "Review and summary" },
        text: {
          de: "Ein zweiter Durchgang prüft die Änderung und fasst zusammen, was sie bewirkt.",
          en: "A second pass reviews the change and summarises what it does.",
        },
      },
      {
        who: "me",
        title: { de: "Abschließende Prüfung", en: "Final verification" },
        text: {
          de: "Ich prüfe das Ergebnis und führe die Checks aus, bevor etwas gemergt wird.",
          en: "I verify the result and run the checks before anything is merged.",
        },
      },
    ],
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
      title: { de: "B.Sc. Wirtschaftsinformatik", en: "B.Sc. Information Systems" },
      tag: { de: "Information Systems", en: "Wirtschaftsinformatik" },
      org: {
        de: "Technische Universität München (TUM) · München",
        en: "Technical University of Munich (TUM) · Munich",
      },
      timelineTitle: { de: "B.Sc. Wirtschaftsinformatik, TUM", en: "B.Sc. Information Systems, TUM" },
      start: "2023-04",
      end: "2026-11",
      endNote: { de: "Abschluss", en: "graduated" },
      thesis: "Adaptivity between ACID and BASE in Concurrent Updates",
      thesisNote: { de: "verteidigt im Oktober 2026", en: "defended October 2026" },
      summary: {
        de: "Informatik kombiniert mit BWL, VWL und Mathematik. Stärkster Bereich: Software Engineering, mit Einführung in die Softwaretechnik (1,0), Bachelorprojekt und Bachelorarbeit (beide 1,3) sowie einem Praktikum zur Datenanalyse mit generativer KI (1,3).",
        en: "Computer science combined with business, economics and maths. Strongest in software engineering: Introduction to Software Engineering (1.0), the bachelor project and thesis (both 1.3), and a practical course on data analysis with generative AI (1.3).",
      },
      logo: "assets/images/tum-logo.png",
      files: [
        { label: { de: "Bachelorarbeit", en: "Bachelor's thesis" }, url: "assets/docs/kazymyr-bachelor-thesis.pdf" },
        { label: { de: "Vorläufiges Abschlusszeugnis", en: "Preliminary degree certificate" }, url: "assets/docs/tum-preliminary-degree-certificate.pdf" },
      ],
    },
  ],

  projectsTitle: { de: "Was ich gebaut habe", en: "Things I've built" },
  // stack: names drawn with their icon from `tech` below (or a plain string)
  // image: a square picture shown before the title; glyph: a drawn icon instead ("server", "agent")
  // url: the title links here; repo: an extra "Code" link
  projects: [
    {
      title: "Orava",
      text: {
        de:
          "Hackathon-Projekt von der Junction 2026 (S-Bank-Challenge), das ich produktionsreif neu geschrieben habe. Ein Eichhörnchen als Finanzcoach, das den Monat bewertet und die Bewertung mit Google Gemini erklärt. Staging- und Produktionsumgebung, API auf Google Cloud Run, Web-App auf Vercel, Deployment über GitHub Actions, mit KI-Zusammenfassungen zu jedem Pull Request.",
        en:
          "Hackathon project from Junction 2026 (S-Bank challenge) that I rewrote to be production-ready. " +
          "A squirrel money coach that scores your month and explains it with Google Gemini. " +
          "Staging and production environments, API on Google Cloud Run, web app on Vercel, " +
          "deployed through GitHub Actions, with AI-written summaries on every pull request.",
      },
      stack: ["TypeScript", "Expo", "NestJS", "PostgreSQL", "Supabase", "Google Gemini", "Google Cloud", "Docker", "GitHub Actions", "Vercel"],
      year: { de: "Nov. 2026", en: "Nov 2026" },
      image: "assets/images/orava-icon.png",
      url: "https://orava-theta.vercel.app/",
      repo: "https://github.com/mililika/Orava",
    },
    {
      title: { de: "Dieses Portfolio", en: "This portfolio" },
      text: {
        de:
          "Diese Website: eine statische Seite auf Deutsch und Englisch, gerendert aus einer einzigen Datendatei, ohne Framework. Bei jedem Push auf main rendert GitHub Actions sie zu reinem HTML (lesbar für Suchmaschinen und KI-Agenten) und veröffentlicht sie auf GitHub Pages unter meiner eigenen Domain. Gebaut mit Claude Code nach dem unten beschriebenen Loop.",
        en:
          "The site you're on: one static page in German and English, rendered from a single data file, no framework. " +
          "On every push to main, GitHub Actions renders it to plain HTML (readable by search engines and AI agents) " +
          "and deploys it to GitHub Pages on my own domain. Built with Claude Code using the loop below.",
      },
      stack: ["HTML & CSS", "JavaScript", "GitHub Pages", "Claude Code"],
      year: { de: "Nov. 2026", en: "Nov 2026" },
      image: "assets/icons/favicon.svg",
      url: "https://github.com/mililika/personal-portfolio-website",
    },
    {
      title: "Homeserver",
      text: {
        de: "Selbst gehostete Dienste auf meinem eigenen kleinen Server zu Hause: PhotoPrism, n8n und Obsidian LiveSync, hinter Nginx mit SSL auf eigener Domain.",
        en: "Self-hosted services on my own small physical server at home: PhotoPrism, n8n and Obsidian LiveSync, behind Nginx with SSL on my own domain.",
      },
      stack: ["Linux", "Docker", "Nginx", "Cloudflare", "n8n", "Obsidian"],
      glyph: "server",
      ongoing: true,
      url: null,
    },
    {
      title: { de: "Agentengeführte Wissensbasis", en: "Agent-managed knowledge base" },
      text: {
        de: "Ein KI-Agent hält eine Wissensbasis meiner Projekte aktuell und führt meine persönlichen Automatisierungen aus.",
        en: "An AI agent keeps a knowledge base of my projects up to date and runs my personal automations.",
      },
      stack: ["Notion", "Claude"],
      glyph: "agent",
      ongoing: true,
      url: null,
    },
    {
      title: "Loquela",
      text: {
        de:
          "Uni-Projekt: ein KI-Assistent zum Sprachenlernen für Englisch, Deutsch und Ukrainisch, mit generierten Schreib-, Lese-, Grammatik- und Wortschatzaufgaben, ausführlichem Feedback, Einstufungstests und täglicher Übungsserie.",
        en:
          "University project: an AI language-learning assistant for English, German and Ukrainian: generated writing, reading, " +
          "grammar and vocabulary tasks with detailed feedback, level checks and a daily practice streak.",
      },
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
  eventsTitle: { de: "Hackathons & Treffen", en: "Hackathons & gatherings" },
  events: [
    {
      featured: true,
      title: "Junction 2026",
      kind: "Hackathon",
      date: { de: "Nov. 2026", en: "Nov 2026" },
      place: { de: "Espoo, Finnland", en: "Espoo, Finland" },
      text: {
        de: "Mit meinem Team Orava für die Challenge „Personal Economic Trainer“ der S-Bank gebaut: ein Konzept mit einem Maskottchen als Finanzcoach.",
        en: "Built Orava with my team for S-Bank's “Personal Economic Trainer” challenge: a money-coach mascot concept.",
      },
      photos: ["assets/images/hackathon-image.jpeg"],
      photoCaption: { de: "Mein Team", en: "My team" },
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
    "Jest": { glyph: "check", color: "#C21325" },
    "CI/CD": { glyph: "loop", color: "#0E7490" },
    "Vim / Neovim": { glyph: "vim", color: "#019733" },
    "OpenCode": { glyph: "terminal", color: "#121212" },
    "HTML & CSS": { glyph: "api", color: "#E34F26" },
    "GitHub Pages": { glyph: "layers", color: "#121212" },
  },
};
