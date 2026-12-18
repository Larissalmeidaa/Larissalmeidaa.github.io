document.documentElement.classList.add("js");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Céu estrelado ---------- */
(() => {
  const c = document.getElementById("stars");
  const ctx = c.getContext("2d");
  let stars = [], w, h, dpr;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    const n = Math.round((innerWidth * innerHeight) / 4200);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: (Math.random() * 1.1 + 0.25) * dpr,
      a: Math.random(), s: Math.random() * 0.012 + 0.003,
      v: (Math.random() * 0.06 + 0.01) * dpr
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.a += s.s; s.y -= s.v; if (s.y < 0) s.y = h;
      ctx.globalAlpha = 0.35 + Math.abs(Math.sin(s.a)) * 0.65;
      ctx.fillStyle = "#EDE6FF";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener("resize", () => { size(); if (reduce) draw(); });
})();

/* ---------- Carrossel de fotos ---------- */
document.querySelectorAll(".carousel").forEach((box) => {
  const imgs = [...box.querySelectorAll("img")];
  if (!imgs.length) return;
  imgs[0].classList.add("on");
  if (imgs.length < 2) return;
  let i = 0;
  const pips = document.createElement("div");
  pips.className = "pips";
  imgs.forEach((_, k) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Foto ${k + 1} de ${imgs.length}`);
    b.addEventListener("click", () => go(k));
    pips.appendChild(b);
  });
  const prev = Object.assign(document.createElement("button"), { className: "nav-btn prev", innerHTML: "‹" });
  const next = Object.assign(document.createElement("button"), { className: "nav-btn next", innerHTML: "›" });
  prev.setAttribute("aria-label", "Foto anterior");
  next.setAttribute("aria-label", "Próxima foto");
  prev.addEventListener("click", () => go(i - 1));
  next.addEventListener("click", () => go(i + 1));
  box.append(prev, next, pips);
  function go(k) {
    i = (k + imgs.length) % imgs.length;
    imgs.forEach((im, n) => im.classList.toggle("on", n === i));
    [...pips.children].forEach((p, n) => p.classList.toggle("on", n === i));
  }
  go(0);
});

/* ---------- Filtro de projetos ---------- */
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("active"); chip.setAttribute("aria-pressed", "true");
    const f = chip.dataset.filter;
    cards.forEach((card) => card.classList.toggle("hide", f !== "all" && card.dataset.cat !== f));
  });
});

/* ---------- Aparecer ao rolar ---------- */
if ("IntersectionObserver" in window && !reduce) {
  const els = document.querySelectorAll(".card, .exp-card, .timeline li, .facts li, .about .window, .intro");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

/* ---------- Menu: destaca a seção atual ---------- */
const links = [...document.querySelectorAll(".nav a")];
const secs = links.map((a) => document.querySelector(a.getAttribute("href")));
addEventListener("scroll", () => {
  let cur = -1;
  secs.forEach((s, k) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.35) cur = k; });
  links.forEach((a, k) => a.classList.toggle("here", k === cur));
}, { passive: true });

/* ---------- PT / EN ---------- */
const EN = {
  "skip": "Skip to content",
  "nav1": "Projects", "nav2": "Journey", "nav3": "About", "nav4": "Contact",
  "hero.label": "portfolio · 2026",
  "hero.lead": "Software, data and AI, <em>from problem to product.</em>",
  "hero.roles": "Systems Analysis &amp; Development · CESAR School · Recife, Brazil",
  "hero.intro": "I turn real problems into software, mostly with data and AI. I've been through hackathons, the Porto Digital residency and team projects, usually owning requirements, research and quality.",
  "hero.status": "Looking for an internship · QA, Dev or Data",
  "cta.projects": "See projects →", "cta.talk": "Get in touch",
  "f1": "hackathons and ideathons", "f2": "place at Hacka Vibes Queer", "f3a": "Resident", "f3": "Porto Digital · Capgemini", "f4": "team projects",
  "p.label": "projects", "p.title": "What I've built",
  "p.sub": "Almost everything was built in teams, so the repos live in teammates' accounts. Each card says what my part was.",
  "fl.all": "All", "fl.hack": "Hackathons", "fl.res": "Residency", "fl.acad": "Academic", "fl.pes": "Personal",
  "done": "Completed", "wip": "In progress", "repo": "Repository ↗", "site": "Live site ↗", "proto": "Prototype ↗",
  "c1.ctx": "Capstone project · 2026.2",
  "c1.desc": "Educational game about AI ethical alignment: you're an AI Safety Engineer who must reprogram the AURA-67 model before it collapses. Built in C with Raylib by a squad of 8, across 5 courses.",
  "c1.role": "<b>My part:</b> I led Software Engineering &amp; QA: requirements, Vision and Architecture documents, test cases and validation. Managed in Jira.",
  "c2.win": "🏆 1st place",
  "c2.desc": "Healthcare Welcoming and Governance platform that helps the LGBTQIAPN+ community find inclusive health professionals, with search, booking and trustworthy content.",
  "c2.role": "<b>My part:</b> research on the community's pain points, personas and competitor analysis, organized in a shared Notion.",
  "c3.ctx": "Porto Digital &amp; Capgemini residency",
  "c3.desc": "Smart management of regional campaigns and leads on Salesforce: geographic validation with the ViaCEP API, budget governance and speed-to-lead to raise sales conversion across cities.",
  "c3.role": "<b>My part:</b> team development on the Salesforce platform, with agile management in Jira.",
  "c4.ctx": "Porto Digital residency · Recife City Hall",
  "c4.desc": "Platform to map closed and abandoned buildings in Recife, which become breeding grounds for Aedes aegypti. Separate flows for citizens (reports), field agents (inspections) and managers (dashboard).",
  "c4.role": "<b>My part:</b> data analysis on abandoned properties and building the solution as a team.",
  "c5.ctx": "Avanade Hackathon",
  "c5.desc": "CRM intelligence platform that finds high-value customers, flags churn signals and suggests the next retention action, with an AI assistant (Gemini). Uses public ANAC data and synthetic customers.",
  "c5.role": "<b>My part:</b> built the solution as a pair with Nathalia Lima.",
  "c6.ctx": "Accessibility Ideathon · Recife",
  "c6.title": "DAI: Accessibility and Identification Data",
  "c6.desc": "App that turns essential health information into a medical record accessible by QR Code in emergencies. Designed for visually impaired people: the full record only opens with an ID number, and AI reads it aloud.",
  "c6.role": "<b>My part:</b> competitor analysis (Be My Eyes, MedicAlert and others) and screen flow following WCAG 2.2.",
  "c7.ctx": "Hackathon · Recriando o Recife",
  "c7.desc": "How can we make students' night commutes in Greater Recife safe and autonomous? We surveyed 83 people: <b>81%</b> don't feel safe on the way to college and <b>25%</b> have been robbed or threatened. The proposal combines lit routes, SMS alerts and dashboards for the city.",
  "c7.role": "<b>My part:</b> building the solution as a team, from research to pitch.",
  "c8.ctx": "Academic project · CESAR School",
  "c8.desc": "Urban heat monitoring platform for Recife: maps heat islands neighborhood by neighborhood and tracks tree-planting interventions. As a team, we built the login and authentication module in Python, with MVC and file-based CRUD.",
  "c8.role": "<b>My part:</b> development and code documentation. My first bigger project, with branches and pull requests.",
  "c9.ctx": "Personal project",
  "c9.desc": "2D Python game inspired by Gilmore Girls, where Lorelai chases coffee. My project to practice Python on my own.",
  "t.label": "journey", "t.title": "Education and events", "t.sub": "Where I study and the events where I learned the most.",
  "e1.t": "Systems Analysis and Development", "e1.d": "Imperative and Functional Programming, Software Engineering, HCI, Logic for Computing. Expected graduation: July 2028.",
  "e2.t": "Tech Residency · Software &amp; AI", "e2.o": "Porto Digital · with Capgemini and Recife City Hall", "e2.d": "Real projects with Salesforce, data analysis and AI: GeoLead AI and Cadê o Dono.",
  "e3.t": "Short courses", "e3.d": "AI in Practice (24h) and Full Stack training: logic with Java and MySQL databases.",
  "t.events": "Events and community",
  "d.dez": "dec 2026", "d.nov": "nov 2026", "d.set": "sep 2026", "d.ago": "aug 2026", "d.jun": "jun 2026", "d.mai": "may 2026", "d.always": "ongoing",
  "ev1.t": "Trilha Pós Scientific Paper Hackathon · Porto Digital", "ev1.d": "Team paper on how AI affects children's autonomy and social-emotional development.",
  "ev2.d": "Attended Recife's biggest technology and creative economy festival.",
  "ev3.d": "Built Azul CRM with Nathalia Lima.",
  "ev4.t": "Volunteer staff · Mangue Bit", "ev4.d": "Helped with check-in and organization at the tech event.",
  "ev5.t": "Recriando o Recife Hackathon · LocalizAção", "ev5.d": "Safety solution for students' night commutes, backed by a survey with 83 answers.",
  "ev6.t": "Accessibility Ideathon · DAI", "ev6.d": "QR Code medical record app for emergencies involving visually impaired people.",
  "ev7.d": "Team The Bumpers: we created the fictional brand Araguaia and the Harpia car.",
  "ev8.t": "🏆 Hacka Vibes Queer · 1st place", "ev8.d": "My first hackathon, with GAGS.",
  "ev9.t": "Volunteer staff · CESAR Beat", "ev9.d": "Volunteered at CESAR School's event.",
  "ev10.d": "Support network for women studying tech across several universities.",
  "s.label": "about", "s.title": "Tech, people and a fresh start",
  "s.p1": "Hi! I'm Larissa. I'm from the countryside and used to work in administration and freelance digital customer service. I decided to change course: I took CESAR School's entrance exam, got in and moved to Recife to study technology.",
  "s.p2": "Working with people and processes taught me to start from the problem. That's why, in team projects, I usually take on understanding what needs to be built and making sure it works: research, requirements, documentation and testing. I'm currently studying for the CTFL (ISTQB) and want to grow in QA, data and AI.",
  "sk1": "languages and data", "sk2": "quality and engineering", "sk3": "platforms and tools",
  "ct.label": "contact", "ct.title": "Let's talk?", "ct.sub": "I'm looking for an internship in QA, development or data, in Recife or remote.",
  "ct.cv": "Resume:", "ct.cvqa": "QA version", "ct.cvdev": "Dev/Data version",
  "foot": "made in Recife 💜", "top": "Back to top ↑"
};
const TAGS_EN = {
  "Pesquisa": "Research", "Saúde": "Health", "Requisitos": "Requirements", "Dados": "Data",
  "Setor público": "Public sector", "ODS 3 e 11": "SDG 3 & 11", "Acessibilidade": "Accessibility",
  "Dados abertos": "Open data", "Cidade": "Cities", "Casos de teste": "Test cases"
};
const PT = {};
document.querySelectorAll("[data-i18n]").forEach((el) => { PT[el.dataset.i18n + "|" + [...document.querySelectorAll(`[data-i18n="${el.dataset.i18n}"]`)].indexOf(el)] = el.innerHTML; });
const tagEls = [...document.querySelectorAll(".tags li")];
const tagPT = tagEls.map((t) => t.textContent);

function setLang(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const idx = [...document.querySelectorAll(`[data-i18n="${key}"]`)].indexOf(el);
    if (lang === "en" && EN[key]) el.innerHTML = EN[key];
    else if (lang === "pt") el.innerHTML = PT[key + "|" + idx];
  });
  tagEls.forEach((t, k) => { t.textContent = lang === "en" ? (TAGS_EN[tagPT[k]] || tagPT[k]) : tagPT[k]; });
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.querySelectorAll(".lang button").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
  });
  try { localStorage.setItem("idioma", lang); } catch (e) {}
}
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
try { if (localStorage.getItem("idioma") === "en") setLang("en"); } catch (e) {}

document.getElementById("ano").textContent = new Date().getFullYear();
