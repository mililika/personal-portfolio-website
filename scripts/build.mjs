/*
  Builds the deployed site into dist/:
    - index.html, rendered once to plain HTML (search engines and AI agents read it without JavaScript),
      with data.js inlined, plus title/description, Open Graph tags, canonical link and JSON-LD
    - cv.md and llms.txt: the same content as Markdown, for AI agents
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

/* ---------- 1. render the page ---------- */
const template = await readFile(path.join(ROOT, "index.html"), "utf8");
const dataJs = await readFile(path.join(ROOT, "data.js"), "utf8");
if (!DATA_BLOCK.test(template)) throw new Error("index.html: <!-- data:start --> … <!-- data:end --> block not found");

// data inlined: one request fewer, and no document.write (which Chrome may block on slow connections)
const page = template.replace(DATA_BLOCK, () => "<script>\n" + dataJs.trim() + "\n</script>");

const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => errors.push(e));
vc.on("error", (e) => errors.push(e));
const dom = new JSDOM(page.replace("<head>", "<head><script id=\"prerender-flag\">window.__PRERENDER__ = true;</script>"), {
  runScripts: "dangerously",
  pretendToBeVisual: true,
  url: "http://localhost/",
  virtualConsole: vc,
});
if (errors.length) {
  for (const e of errors) console.error(e);
  throw new Error("The page script failed while rendering (see above).");
}
const { document } = dom.window;
const D = dom.window.PORTFOLIO;
const site = D.site, person = D.person, contact = D.contact;
const BASE = site.url.replace(/\/?$/, "/");
const abs = (p) => (p ? new URL(p, BASE).href : undefined);

// sanity check: the sections must have content, otherwise something in the renderer changed
for (const id of ["about", "stack", "work", "work-details", "projects", "ai", "education", "events", "contact"]) {
  if (!document.getElementById(id)?.innerHTML.trim()) throw new Error(`Section #${id} rendered empty`);
}

document.getElementById("prerender-flag").remove();
document.querySelector("noscript")?.remove();
document.documentElement.setAttribute("data-prerendered", "");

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
linkTag({ rel: "canonical", href: BASE });
linkTag({ rel: "alternate", type: "text/markdown", href: BASE + "cv.md", title: "CV as Markdown" });
meta({ name: "author", content: person.name });
meta({ name: "robots", content: "index, follow, max-image-preview:large" });
meta({ name: "theme-color", content: "#FFFFFF" });
meta({ property: "og:type", content: "profile" });
meta({ property: "og:site_name", content: person.name });
meta({ property: "og:title", content: site.title });
meta({ property: "og:description", content: site.description });
meta({ property: "og:url", content: BASE });
meta({ property: "og:locale", content: "en_US" });
const [firstName, ...rest] = person.name.split(" ");
meta({ property: "profile:first_name", content: firstName });
meta({ property: "profile:last_name", content: rest.join(" ") });
if (person.portrait) {
  meta({ property: "og:image", content: abs(person.portrait) });
  meta({ property: "og:image:alt", content: "Portrait of " + person.name });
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
  url: BASE,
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
    address: { "@type": "PostalAddress", addressLocality: "Munich", addressCountry: "DE" },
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
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await writeFile(path.join(OUT, "index.html"), dom.serialize());
await cp(path.join(ROOT, "CNAME"), path.join(OUT, "CNAME"));
await writeFile(path.join(OUT, ".nojekyll"), "");

/* ---------- 4. assets, with images re-compressed ---------- */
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

/* ---------- 5. Markdown CV and llms.txt for AI agents ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const isYM = (s) => typeof s === "string" && /^\d{4}-\d{2}$/.test(s);
const idx = (s) => { const [y, m] = s.split("-"); return +y * 12 + (+m - 1); };
const fmt = (s) => (s ? (isYM(s) ? MONTHS[+s.split("-")[1] - 1] + " " + s.split("-")[0] : s) : "Present");
function duration(a, b) {
  const now = new Date();
  const m = (b ? idx(b) : now.getFullYear() * 12 + now.getMonth()) - idx(a) + 1;
  const y = Math.floor(m / 12), r = m % 12;
  return [y && y + (y === 1 ? " yr" : " yrs"), r && r + (r === 1 ? " mo" : " mos")].filter(Boolean).join(" ");
}
const point = (p) => (typeof p === "string" ? p : `**${p.lead}**: ${p.text}`);
const jobs = D.work.slice().sort((a, b) => (b.end ? idx(b.end) : Infinity) - (a.end ? idx(a.end) : Infinity) || idx(b.start) - idx(a.start));

const md = [];
md.push(`# ${person.name}`, "");
md.push(`${site.jobTitle} · ${person.location}`, "");
md.push(`- Website: ${BASE}`, `- Email: ${contact.email}`, `- LinkedIn: ${contact.linkedin}`, `- GitHub: ${contact.github}`);
if (contact.cv) md.push(`- CV (PDF): ${abs(contact.cv)}`);
md.push("");
if (person.status) md.push(`**${person.status}**`, "");
md.push("## About", "", person.intro, "");
md.push(`Languages: ${(person.languages || []).map((l) => l.text).join(", ")}`, "");
md.push("## Experience", "");
for (const w of jobs) {
  md.push(`### ${w.role} at ${w.org}`, "");
  md.push(`${fmt(w.start)} – ${fmt(w.end)} (${duration(w.start, w.end)}) · ${[w.type, w.place].filter(Boolean).join(" · ")}`, "");
  if (w.summary) md.push(w.summary, "");
  md.push(...w.points.map((p) => "- " + point(p)), "");
  if (w.stack?.length) md.push(`Stack: ${w.stack.join(", ")}`, "");
}
md.push("## Education", "");
for (const e of D.education) {
  md.push(`### ${e.title}${e.tag ? ` (${e.tag})` : ""}`, "", `${e.org} · ${fmt(e.start)} – ${fmt(e.end)}${e.endNote ? ` (${e.endNote})` : ""}`, "");
  if (e.thesis) md.push(`Thesis: *${e.thesis}*${e.thesisNote ? `, ${e.thesisNote}` : ""}.`, "");
  if (e.summary) md.push(e.summary, "");
  for (const f of e.files || []) if (f.url) md.push(`- ${f.label}: ${abs(f.url)}`);
  md.push("");
}
md.push("## Skills", "");
for (const g of D.stack.groups) md.push(`- **${g.label}**: ${g.items.join(", ")}`);
md.push("", `Used every day: ${D.stack.core.join(", ")}`, "");
md.push("## Projects", "");
for (const p of D.projects) {
  md.push(`### ${p.title}${p.ongoing ? " (ongoing)" : p.year ? ` (${p.year})` : ""}`, "", p.text, "");
  if (p.url) md.push(`- Link: ${p.url}`);
  if (p.repo) md.push(`- Code: ${p.repo}`);
  if (Array.isArray(p.stack)) md.push(`- Stack: ${p.stack.join(", ")}`);
  md.push("");
}
md.push(`## ${D.ai.title}`, "");
if (D.ai.quote) md.push(`> ${D.ai.quote}`, "");
md.push(...D.ai.essay.flatMap((t) => [t, ""]));
D.ai.workflow.forEach((s, i) => md.push(`${i + 1}. **${s.title}** (${s.who === "both" ? "me + AI" : s.who === "me" ? "me" : "AI"}): ${s.text}`));
md.push("");
if (D.events?.length) {
  md.push(`## ${D.eventsTitle}`, "");
  for (const ev of D.events) md.push(`- **${ev.title}** (${ev.kind}, ${ev.date}, ${ev.place}): ${ev.text}`);
  md.push("");
}
await writeFile(path.join(OUT, "cv.md"), md.join("\n"));

const llms = [
  `# ${person.name}`, "",
  `> ${site.description}`, "",
  person.intro, "",
  "## Profile", "",
  `- [Full CV in Markdown](${BASE}cv.md): experience, education, skills, projects`,
  contact.cv && `- [CV (PDF)](${abs(contact.cv)})`,
  `- [Website](${BASE})`, "",
  "## Contact", "",
  `- Email: ${contact.email}`,
  `- [LinkedIn](${contact.linkedin})`,
  `- [GitHub](${contact.github})`, "",
  "## Projects", "",
  ...D.projects.filter((p) => p.url || p.repo).map((p) => `- [${p.title}](${p.url || p.repo}): ${p.text.split(". ")[0].replace(/\.$/, "")}.`),
  "",
].filter((l) => l !== undefined && l !== false && l !== null);
await writeFile(path.join(OUT, "llms.txt"), llms.join("\n"));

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
const urls = [BASE, BASE + "cv.md", contact.cv && abs(contact.cv)].filter(Boolean);
await writeFile(path.join(OUT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n") +
  "\n</urlset>\n");

const kb = (n) => Math.round(n / 1024) + " KB";
console.log(`Built dist/ · images ${kb(before)} → ${kb(after)}`);
