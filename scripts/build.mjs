/*
  Builds the deployed site into dist/:
    - index.html (German, the main version) and en/index.html (English), each rendered once to plain HTML
      (search engines and AI agents read it without JavaScript), with its data inlined, plus
      title/description, Open Graph tags, canonical and hreflang links and JSON-LD
    - cv.md and llms.txt, and the English en/cv.md and en/llms.txt: the same content as Markdown, for AI agents
    - robots.txt and sitemap.xml
    - assets/, with photos and logos re-compressed (the originals in the repo are not touched)
  Everything comes from data.js, so editing that file is still the only thing needed.

  Run: npm run build   (then `npm run preview` to look at dist/ on http://localhost:5179)
*/
import { readFile, writeFile, mkdir, rm, cp, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM, VirtualConsole } from "jsdom";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "dist");
const DATA_BLOCK = /<!-- data:start[\s\S]*?<!-- data:end -->/;

// dir: folder in dist/ and in the URL. The first language is the main one.
const LANGS = [
  { code: "de", dir: "", locale: "de_DE", city: "München" },
  { code: "en", dir: "en/", locale: "en_US", city: "Munich" },
];
// labels of the generated Markdown files (the page's own labels are in index.html)
const LABELS = {
  de: {
    months: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."],
    present: "heute", yr: " J.", yrs: " J.", mo: " Mon.", mos: " Mon.", roleAt: " · ",
    portraitOf: "Porträt von ", cvTitle: "Lebenslauf als Markdown", email: "E-Mail", cvPdf: "CV (PDF, Englisch)",
    otherLang: "Englische Version", about: "Über mich", languages: "Sprachen", experience: "Berufserfahrung", stack: "Stack",
    education: "Ausbildung", thesis: "Bachelorarbeit", skills: "Kenntnisse", daily: "Täglich im Einsatz",
    projects: "Projekte", ongoing: "laufend", link: "Link", code: "Code", me: "ich", both: "ich + KI", ai: "KI",
    profile: "Profil", contact: "Kontakt", fullCv: "Vollständiger Lebenslauf in Markdown", fullCvNote: "Erfahrung, Ausbildung, Kenntnisse, Projekte",
  },
  en: {
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    present: "Present", yr: " yr", yrs: " yrs", mo: " mo", mos: " mos", roleAt: " at ",
    portraitOf: "Portrait of ", cvTitle: "CV as Markdown", email: "Email", cvPdf: "CV (PDF)",
    otherLang: "German version", about: "About", languages: "Languages", experience: "Experience", stack: "Stack",
    education: "Education", thesis: "Thesis", skills: "Skills", daily: "Used every day",
    projects: "Projects", ongoing: "ongoing", link: "Link", code: "Code", me: "me", both: "me + AI", ai: "AI",
    profile: "Profile", contact: "Contact", fullCv: "Full CV in Markdown", fullCvNote: "experience, education, skills, projects",
  },
};

/* ---------- 1. render the page, once per language ---------- */
const template = await readFile(path.join(ROOT, "index.html"), "utf8");
const dataJs = await readFile(path.join(ROOT, "data.js"), "utf8");
if (!DATA_BLOCK.test(template)) throw new Error("index.html: <!-- data:start --> … <!-- data:end --> block not found");

// data inlined: one request fewer, and no document.write (which Chrome may block on slow connections)
const page = template.replace(DATA_BLOCK, () => '<script id="data">\n' + dataJs.trim() + "\n</script>");

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
const sitemapPages = [];
const cvPdfs = new Set();
let BASE;

for (const lang of LANGS) {
  const L = LABELS[lang.code];

  const errors = [];
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e));
  vc.on("error", (e) => errors.push(e));
  const dom = new JSDOM(page.replace(/<html lang="\w+">/, `<html lang="${lang.code}">`).replace("<head>", "<head><script id=\"prerender-flag\">window.__PRERENDER__ = true;</script>"), {
    runScripts: "dangerously",
    pretendToBeVisual: true,
    url: "http://localhost/",
    virtualConsole: vc,
  });
  if (errors.length) {
    for (const e of errors) console.error(e);
    throw new Error(`The page script failed while rendering "${lang.code}" (see above).`);
  }
  const { document } = dom.window;
  const D = dom.window.PORTFOLIO;
  const site = D.site, person = D.person, contact = D.contact;
  BASE = site.url.replace(/\/?$/, "/");
  const HERE = BASE + lang.dir; // this language's address
  const abs = (p) => (p ? new URL(p, BASE).href : undefined);

  // sanity check: the sections must have content, otherwise something in the renderer changed
  for (const id of ["about", "stack", "work", "work-details", "projects", "ai", "education", "events", "contact"]) {
    if (!document.getElementById(id)?.innerHTML.trim()) throw new Error(`Section #${id} rendered empty (${lang.code})`);
  }

  document.getElementById("prerender-flag").remove();
  document.querySelector("noscript")?.remove();
  document.documentElement.setAttribute("data-prerendered", "");
  // only this language's texts stay in the page ("<" escaped so no text can close the script)
  document.getElementById("data").textContent = "\nwindow.PORTFOLIO = " + JSON.stringify(D).replace(/</g, "\\u003c") + ";\n";
  for (const l of LANGS) document.querySelector(`.lang [data-lang="${l.code}"]`).setAttribute("href", "/" + l.dir);

  /* ---------- 2. head: title, description, previews, structured data ---------- */
  const head = document.head;
  document.title = site.title;
  head.querySelector('meta[name="description"]').setAttribute("content", site.description);

  function meta(attrs) {
    const m = document.createElement("meta");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    head.appendChild(m);
  }
  function linkTag(attrs) {
    const l = document.createElement("link");
    for (const [k, v] of Object.entries(attrs)) l.setAttribute(k, v);
    head.appendChild(l);
  }
  linkTag({ rel: "canonical", href: HERE });
  for (const l of LANGS) linkTag({ rel: "alternate", hreflang: l.code, href: BASE + l.dir });
  linkTag({ rel: "alternate", hreflang: "x-default", href: BASE });
  linkTag({ rel: "alternate", type: "text/markdown", href: HERE + "cv.md", title: L.cvTitle });
  meta({ name: "author", content: person.name });
  meta({ name: "robots", content: "index, follow, max-image-preview:large" });
  meta({ name: "theme-color", content: "#FFFFFF" });
  meta({ property: "og:type", content: "profile" });
  meta({ property: "og:site_name", content: person.name });
  meta({ property: "og:title", content: site.title });
  meta({ property: "og:description", content: site.description });
  meta({ property: "og:url", content: HERE });
  meta({ property: "og:locale", content: lang.locale });
  for (const l of LANGS) if (l !== lang) meta({ property: "og:locale:alternate", content: l.locale });
  const [firstName, ...rest] = person.name.split(" ");
  meta({ property: "profile:first_name", content: firstName });
  meta({ property: "profile:last_name", content: rest.join(" ") });
  if (person.portrait) {
    meta({ property: "og:image", content: abs(person.portrait) });
    meta({ property: "og:image:alt", content: L.portraitOf + person.name });
  }
  meta({ name: "twitter:card", content: person.portrait ? "summary_large_image" : "summary" });
  meta({ name: "twitter:title", content: site.title });
  meta({ name: "twitter:description", content: site.description });
  if (person.portrait) meta({ name: "twitter:image", content: abs(person.portrait) });

  const current = D.work.find((w) => !w.end && w.row === "main");
  const degree = D.education.find((e) => e.status === "done");
  const skills = [...new Set(D.stack.groups.flatMap((g) => g.items))];
  const LANG_CODES = { de: "de", gb: "en", ua: "uk" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: HERE,
    inLanguage: lang.code,
    name: site.title,
    dateModified: new Date().toISOString(),
    mainEntity: {
      "@type": "Person",
      "@id": BASE + "#person",
      name: person.name,
      givenName: firstName,
      familyName: rest.join(" "),
      url: BASE,
      image: abs(person.portrait),
      jobTitle: site.jobTitle,
      description: person.intro,
      email: "mailto:" + contact.email,
      address: { "@type": "PostalAddress", addressLocality: lang.city, addressCountry: "DE" },
      worksFor: current ? { "@type": "Organization", name: current.org } : undefined,
      alumniOf: degree ? { "@type": "CollegeOrUniversity", name: degree.org.split(" · ")[0] } : undefined,
      knowsLanguage: (person.languages || []).map((l) => LANG_CODES[l.flag]).filter(Boolean),
      knowsAbout: skills,
      sameAs: [contact.linkedin, contact.github].filter(Boolean),
    },
  };
  const ld = document.createElement("script");
  ld.setAttribute("type", "application/ld+json");
  ld.textContent = JSON.stringify(jsonLd, null, 2);
  head.appendChild(ld);

  // Umami visit statistics: no cookies, so no consent banner needed. data-domains keeps
  // local previews of dist/ from being counted.
  if (site.umamiWebsiteId) {
    const s = document.createElement("script");
    s.setAttribute("defer", "");
    s.setAttribute("src", "https://cloud.umami.is/script.js");
    s.setAttribute("data-website-id", site.umamiWebsiteId);
    s.setAttribute("data-domains", new URL(site.url).hostname);
    document.body.appendChild(s);
  }

  /* ---------- 3. write dist/ ---------- */
  const DIR = path.join(OUT, lang.dir);
  await mkdir(DIR, { recursive: true });
  let html = dom.serialize();
  // pages in a subfolder reach the shared assets one level up
  if (lang.dir) html = html.replace(/((?:src|href)="|url\((?:"|&quot;)?)assets\//g, "$1../assets/");
  await writeFile(path.join(DIR, "index.html"), html);

  /* ---------- 4. Markdown CV and llms.txt for AI agents ---------- */
  const isYM = (s) => typeof s === "string" && /^\d{4}-\d{2}$/.test(s);
  const idx = (s) => { const [y, m] = s.split("-"); return +y * 12 + (+m - 1); };
  const fmt = (s) => (s ? (isYM(s) ? L.months[+s.split("-")[1] - 1] + " " + s.split("-")[0] : s) : L.present);
  function duration(a, b) {
    const now = new Date();
    const m = (b ? idx(b) : now.getFullYear() * 12 + now.getMonth()) - idx(a) + 1;
    const y = Math.floor(m / 12), r = m % 12;
    return [y && y + (y === 1 ? L.yr : L.yrs), r && r + (r === 1 ? L.mo : L.mos)].filter(Boolean).join(" ");
  }
  const point = (p) => (typeof p === "string" ? p : `**${p.lead}**: ${p.text}`);
  const jobs = D.work.slice().sort((a, b) => (b.end ? idx(b.end) : Infinity) - (a.end ? idx(a.end) : Infinity) || idx(b.start) - idx(a.start));

  const md = [];
  md.push(`# ${person.name}`, "");
  md.push(`${site.jobTitle} · ${person.location}`, "");
  md.push(`- Website: ${HERE}`, `- ${L.email}: ${contact.email}`, `- LinkedIn: ${contact.linkedin}`, `- GitHub: ${contact.github}`);
  if (contact.cv) md.push(`- ${L.cvPdf}: ${abs(contact.cv)}`);
  const other = LANGS.find((l) => l !== lang);
  md.push(`- ${L.otherLang}: ${BASE}${other.dir}cv.md`, "");
  if (person.status) md.push(`**${person.status}**`, "");
  md.push(`## ${L.about}`, "", person.intro, "");
  md.push(`${L.languages}: ${(person.languages || []).map((l) => l.text).join(", ")}`, "");
  md.push(`## ${L.experience}`, "");
  for (const w of jobs) {
    md.push(`### ${w.role}${L.roleAt}${w.org}`, "");
    md.push(`${fmt(w.start)} – ${fmt(w.end)} (${duration(w.start, w.end)}) · ${[w.type, w.place].filter(Boolean).join(" · ")}`, "");
    if (w.summary) md.push(w.summary, "");
    md.push(...w.points.map((p) => "- " + point(p)), "");
    if (w.stack?.length) md.push(`${L.stack}: ${w.stack.join(", ")}`, "");
  }
  md.push(`## ${L.education}`, "");
  for (const e of D.education) {
    md.push(`### ${e.title}${e.tag ? ` (${e.tag})` : ""}`, "", `${e.org} · ${fmt(e.start)} – ${fmt(e.end)}${e.endNote ? ` (${e.endNote})` : ""}`, "");
    if (e.thesis) md.push(`${L.thesis}: *${e.thesis}*${e.thesisNote ? `, ${e.thesisNote}` : ""}.`, "");
    if (e.summary) md.push(e.summary, "");
    for (const f of e.files || []) if (f.url) md.push(`- ${f.label}: ${abs(f.url)}`);
    md.push("");
  }
  md.push(`## ${L.skills}`, "");
  for (const g of D.stack.groups) md.push(`- **${g.label}**: ${g.items.join(", ")}`);
  md.push("", `${L.daily}: ${D.stack.core.join(", ")}`, "");
  md.push(`## ${L.projects}`, "");
  for (const p of D.projects) {
    md.push(`### ${p.title}${p.ongoing ? ` (${L.ongoing})` : p.year ? ` (${p.year})` : ""}`, "", p.text, "");
    if (p.url) md.push(`- ${L.link}: ${p.url}`);
    if (p.repo) md.push(`- ${L.code}: ${p.repo}`);
    if (Array.isArray(p.stack)) md.push(`- ${L.stack}: ${p.stack.join(", ")}`);
    md.push("");
  }
  md.push(`## ${D.ai.title}`, "");
  if (D.ai.quote) md.push(`> ${D.ai.quote}`, "");
  md.push(...D.ai.essay.flatMap((t) => [t, ""]));
  D.ai.workflow.forEach((s, i) => md.push(`${i + 1}. **${s.title}** (${s.who === "both" ? L.both : s.who === "me" ? L.me : L.ai}): ${s.text}`));
  md.push("");
  if (D.events?.length) {
    md.push(`## ${D.eventsTitle}`, "");
    for (const ev of D.events) md.push(`- **${ev.title}** (${ev.kind}, ${ev.date}, ${ev.place}): ${ev.text}`);
    md.push("");
  }
  await writeFile(path.join(DIR, "cv.md"), md.join("\n"));

  const llms = [
    `# ${person.name}`, "",
    `> ${site.description}`, "",
    person.intro, "",
    `## ${L.profile}`, "",
    `- [${L.fullCv}](${HERE}cv.md): ${L.fullCvNote}`,
    contact.cv && `- [${L.cvPdf}](${abs(contact.cv)})`,
    `- [Website](${HERE})`,
    `- [${L.otherLang}](${BASE}${other.dir}llms.txt)`, "",
    `## ${L.contact}`, "",
    `- ${L.email}: ${contact.email}`,
    `- [LinkedIn](${contact.linkedin})`,
    `- [GitHub](${contact.github})`, "",
    `## ${L.projects}`, "",
    ...D.projects.filter((p) => p.url || p.repo).map((p) => `- [${p.title}](${p.url || p.repo}): ${p.text.split(". ")[0].replace(/\.$/, "")}.`),
    "",
  ].filter((l) => l !== undefined && l !== false && l !== null);
  await writeFile(path.join(DIR, "llms.txt"), llms.join("\n"));

  sitemapPages.push(HERE);
  if (contact.cv) cvPdfs.add(abs(contact.cv));
  dom.window.close();
} // end of the language loop

await cp(path.join(ROOT, "CNAME"), path.join(OUT, "CNAME"));
await writeFile(path.join(OUT, ".nojekyll"), "");

/* ---------- 5. assets, with images re-compressed ---------- */
await cp(path.join(ROOT, "assets"), path.join(OUT, "assets"), { recursive: true });
let before = 0, after = 0;
async function optimise(dir) {
  for (const name of await readdir(dir)) {
    const file = path.join(dir, name);
    if ((await stat(file)).isDirectory()) { await optimise(file); continue; }
    const ext = path.extname(name).toLowerCase();
    if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;
    const input = await readFile(file);
    // nothing on the page is shown wider than ~720 px; 1400 px keeps it sharp on 2x screens
    let img = sharp(input).rotate().resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true });
    img = ext === ".png" ? img.png({ compressionLevel: 9, palette: true, quality: 90 }) : img.jpeg({ quality: 78, mozjpeg: true, progressive: true });
    const output = await img.toBuffer();
    before += input.length;
    if (output.length < input.length) { await writeFile(file, output); after += output.length; } else after += input.length;
  }
}
await optimise(path.join(OUT, "assets", "images"));

/* ---------- 6. robots.txt and sitemap.xml ---------- */
await writeFile(path.join(OUT, "robots.txt"), [
  "# Everyone, search engines and AI agents included, may read this site.",
  "User-agent: *",
  "Allow: /",
  "",
  `Sitemap: ${BASE}sitemap.xml`,
  "",
].join("\n"));
const today = new Date().toISOString().slice(0, 10);
// each page lists its translations, so search engines show the right one per language
const alternates = [...LANGS.map((l) => [l.code, BASE + l.dir]), ["x-default", BASE]]
  .map(([code, u]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${u}"/>`).join("");
const urls = [
  ...sitemapPages.map((u) => [u, alternates]),
  ...LANGS.map((l) => [BASE + l.dir + "cv.md", ""]),
  ...[...cvPdfs].map((u) => [u, ""]),
];
await writeFile(path.join(OUT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.map(([u, alt]) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod>${alt}</url>`).join("\n") +
  "\n</urlset>\n");

const kb = (n) => Math.round(n / 1024) + " KB";
console.log(`Built dist/ (${LANGS.map((l) => l.code).join(", ")}) · images ${kb(before)} → ${kb(after)}`);
