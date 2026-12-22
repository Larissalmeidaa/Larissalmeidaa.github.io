document.documentElement.classList.add("js");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Céu estrelado interativo ---------- */
(() => {
  const c = document.getElementById("stars");
  const ctx = c.getContext("2d");
  const COLORS = ["#EDE6FF", "#F5D0FE", "#DDD6FE", "#FFE4C7"];
  let stars = [], shooters = [], w, h, dpr;
  let mx = 0, my = 0, tmx = 0, tmy = 0;          // mouse (suavizado)
  let sy = scrollY, vScroll = 0, lastScroll = scrollY; // rolagem
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr;
    const n = Math.round((innerWidth * innerHeight) / 2600);
    stars = Array.from({ length: n }, () => {
      const z = Math.random();                    // profundidade: 0 longe, 1 perto
      return {
        x: Math.random() * w, y: Math.random() * h, z,
        r: (0.25 + z * 1.35) * dpr,
        a: Math.random() * 6.28, s: 0.006 + Math.random() * 0.02,
        fall: (0.04 + z * 0.22) * dpr,            // estrelas descendo devagar
        col: COLORS[(Math.random() * COLORS.length) | 0]
      };
    });
  }
  function shoot() {
    if (reduce || document.hidden) return;
    const fromLeft = Math.random() < 0.5;
    shooters.push({
      x: (fromLeft ? Math.random() * 0.5 : 0.5 + Math.random() * 0.5) * w,
      y: Math.random() * h * 0.45,
      vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5) * dpr,
      vy: (3 + Math.random() * 2.5) * dpr,
      life: 1
    });
  }
  setInterval(() => { if (Math.random() < 0.7) shoot(); }, 2600);
  addEventListener("mousemove", (e) => { tmx = (e.clientX / innerWidth - 0.5); tmy = (e.clientY / innerHeight - 0.5); }, { passive: true });
  addEventListener("scroll", () => { const d = scrollY - lastScroll; lastScroll = scrollY; vScroll += d * 0.1; }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
    vScroll *= 0.88;                               // velocidade da rolagem vai amortecendo
    for (const s of stars) {
      s.a += s.s;
      // cai devagar + passa junto com a rolagem (mais rápido as estrelas de perto)
      s.y += s.fall - vScroll * (0.15 + s.z * 0.9) * dpr;
      if (s.y > h + 4) { s.y = -4; s.x = Math.random() * w; }
      if (s.y < -4) { s.y = h + 4; s.x = Math.random() * w; }
      const px = s.x + mx * 40 * s.z * dpr, py = s.y + my * 30 * s.z * dpr; // parallax do mouse
      const tw = 0.35 + Math.abs(Math.sin(s.a)) * 0.65;
      ctx.globalAlpha = tw;
      ctx.fillStyle = s.col;
      // rastro quando a página rola rápido
      const stretch = Math.min(Math.abs(vScroll) * (0.12 + s.z * 0.6) * dpr, 16 * dpr);
      if (stretch > 1.5) {
        ctx.fillRect(px - s.r * 0.5, py - (vScroll > 0 ? 0 : stretch), s.r, stretch);
      } else {
        ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2); ctx.fill();
      }
      if (s.z > 0.85 && stretch <= 1.5) {                            // brilho nas estrelas mais próximas
        ctx.globalAlpha = tw * 0.25;
        ctx.beginPath(); ctx.arc(px, py, s.r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
    }
    // estrelas cadentes
    for (let k = shooters.length - 1; k >= 0; k--) {
      const t = shooters[k];
      t.x += t.vx; t.y += t.vy; t.life -= 0.012;
      if (t.life <= 0 || t.x < -200 || t.x > w + 200 || t.y > h + 200) { shooters.splice(k, 1); continue; }
      const len = 18;
      const g = ctx.createLinearGradient(t.x, t.y, t.x - t.vx * len, t.y - t.vy * len);
      g.addColorStop(0, "rgba(255,255,255," + t.life + ")");
      g.addColorStop(0.3, "rgba(240,171,252," + t.life * 0.6 + ")");
      g.addColorStop(1, "rgba(196,181,253,0)");
      ctx.globalAlpha = 1; ctx.strokeStyle = g; ctx.lineWidth = 1.8 * dpr; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(t.x, t.y); ctx.lineTo(t.x - t.vx * len, t.y - t.vy * len); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255," + t.life + ")";
      ctx.beginPath(); ctx.arc(t.x, t.y, 1.6 * dpr, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  size(); draw();
  addEventListener("resize", () => { size(); if (reduce) draw(); });

  // planeta e brilhos acompanham o mouse de leve
  const orb = document.querySelector(".orb");
  const glows = document.querySelectorAll(".glow");
  if (!reduce) (function follow() {
    if (orb) orb.style.translate = `${mx * 26}px ${my * 20}px`;
    glows.forEach((g, n) => g.style.translate = `${mx * (n ? -60 : 60)}px ${my * (n ? -40 : 40)}px`);
    requestAnimationFrame(follow);
  })();
})();

/* ---------- Brilho que segue o cursor ---------- */
if (!reduce && matchMedia("(pointer: fine)").matches) {
  const cg = document.createElement("div");
  cg.className = "cursor-glow"; cg.setAttribute("aria-hidden", "true");
  document.body.appendChild(cg);
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  (function loop() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; cg.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); })();
}

/* ---------- Cards inclinam de leve com o mouse ---------- */
if (!reduce && matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".card, .skill-card, .side-nav").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 4}deg) rotateY(${x * 5}deg) translateY(-4px)`;
      el.style.setProperty("--mx", (x + 0.5) * 100 + "%"); el.style.setProperty("--my", (y + 0.5) * 100 + "%");
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}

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

/* ---------- Barra do topo aparece depois do hero ---------- */
const topbar = document.querySelector(".topbar");
const onScrollBar = () => topbar && topbar.classList.toggle("show", scrollY > innerHeight * 0.6 || !document.querySelector(".hero"));
addEventListener("scroll", onScrollBar, { passive: true }); onScrollBar();

/* ---------- Menu: destaca a seção atual ---------- */
const links = [...document.querySelectorAll('.nav a[href^="#"], .side-nav a')];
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
  "hero.lead": "from problem to <em>product.</em>",
  "hero.roles": "QA · Data · AI · Software Engineering", "navlabel": "navigation", "chip3": "Data &amp; AI",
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
  "c2.role": "<b>My part:</b> research on the community's pain points, the 3 personas and the competitor analysis, organized in a shared Notion.",
  "c3.ctx": "Porto Digital &amp; Capgemini residency",
  "c3.desc": "Smart management of regional campaigns and leads on Salesforce: geographic validation with the ViaCEP API, budget governance and speed-to-lead to raise sales conversion across cities.",
  "c3.role": "<b>My part:</b> team development on the Salesforce platform, with agile management in Jira.",
  "c4.ctx": "Porto Digital residency · Recife City Hall",
  "c4.desc": "Platform to map closed and abandoned buildings in Recife, which become breeding grounds for Aedes aegypti. Separate flows for citizens (reports), field agents (inspections) and managers (dashboard).",
  "c4.role": "<b>My part:</b> data analysis on abandoned properties and building the solution as a team.",
  "c5.ctx": "Avanade Hackathon",
  "c5.desc": "CRM intelligence platform that finds high-value customers, flags churn signals and suggests the next retention action, with an AI assistant (Gemini). Uses public ANAC data and synthetic customers.",
  "c5.role": "<b>My part:</b> the data pipeline, the personas and the bias audit.",
  "c6.ctx": "Accessibility Ideathon · Recife",
  "c6.title": "DAI: Accessibility and Identification Data",
  "c6.desc": "App that turns essential health information into a medical record accessible by QR Code in emergencies. Designed for visually impaired people: the full record only opens with an ID number, and AI reads it aloud.",
  "c6.role": "<b>My part:</b> competitor analysis (Be My Eyes, MedicAlert and others) and screen flow following WCAG 2.2.",
  "c7.ctx": "Recriando a Cidade Hackathon · Recife City Hall",
  "c7.desc": "How can we make students' night commutes in Greater Recife safe and autonomous? We surveyed 83 people: <b>81%</b> don't feel safe on the way to college and <b>21%</b> have been robbed or threatened. We built report collection and a live dashboard so the city can decide where to act.",
  "c7.role": "<b>My part:</b> field research with students, competitor and B2G business analysis, slides and pitch.",
  "c8.ctx": "Academic project · CESAR School",
  "c8.desc": "Urban heat monitoring platform for Recife: maps heat islands neighborhood by neighborhood and tracks tree-planting interventions. As a team, we built the login and authentication module in Python, with MVC and file-based CRUD.",
  "c8.role": "<b>My part:</b> development and code documentation. My first bigger project, with branches and pull requests.",
  "c10.ctx": "Group challenge · SEAL selection process (UFPE)",
"c10.desc": "System to help a logistics company move away from WhatsApp and spreadsheets: orders registered with all required data and delivery status visible to those who need it. We did requirements, architecture and prototype in four days.",
"c10.role": "<b>My part:</b> customer (merchant) area screens in Figma with Figma Make, and presenting those screens and the software engineering techniques.",
"c9.ctx": "Personal project",
  "c9.desc": "2D Python game inspired by Gilmore Girls, where Lorelai chases coffee. My project to practice Python on my own.",
  "t.label": "journey", "t.title": "Education and events", "t.sub": "Where I study and the events where I learned the most.",
  "e1.t": "Systems Analysis and Development", "e1.d": "Imperative and Functional Programming, Software Engineering, HCI, Logic for Computing. Expected graduation: July 2028.",
  "e2.t": "Tech Residency · Software &amp; AI", "e2.o": "Porto Digital · with Capgemini and Recife City Hall", "e2.d": "Real projects with Salesforce, data analysis and AI: GeoLead AI and Cadê o Dono.",
  "e3.t": "Short courses", "e3.d": "AI in Practice (24h) and Full Stack training: logic with Java and MySQL databases.",
  "t.events": "Events and community",
  "d.dez": "dec 2026", "d.nov": "nov 2026", "d.set": "sep 2026", "d.ago": "aug 2026", "d.jun": "jun 2026", "d.mai": "may 2026", "d.always": "ongoing",
  "ev1.t": "Trilha Pós Scientific Paper Hackathon · Porto Digital", "ev1.d": "Team paper on how AI affects children's autonomy and social-emotional development. I presented the research at Porto Digital.",
  "ev2.d": "Attended Recife's biggest technology and creative economy festival.",
  "ev3.d": "Built Azul CRM with Nathalia Lima and Luan Ventura.",
  "ev4.t": "Volunteer staff · Mangue Bit", "ev4.d": "Helped with check-in and organization at the tech event.",
  "ev5.t": "Recriando a Cidade Hackathon · LocalizAção", "ev5.d": "Dashboard on students' commute insecurity, backed by a survey with 83 answers.",
  "ev6.t": "Accessibility Ideathon · DAI", "ev6.d": "QR Code medical record app for emergencies involving visually impaired people.",
  "ev7.d": "Team The Bumpers: we created the fictional brand Araguaia and the Harpia car.",
  "ev8.t": "🏆 Hacka Vibes Queer · 1st place", "ev8.d": "My first hackathon, with GAGS.",
  "ev9.t": "Volunteer staff · CESAR Beat", "ev9.d": "Volunteered at CESAR School's event.",
  "ev10.d": "Support network for women studying tech across several universities.",
  "s.label": "about", "s.title": "Tech, people and a fresh start",
  "s.quote": "Before tech, I worked with administrative routines and customer service. Dealing with people and processes made me realize I wanted to build the tools, not just use them.",
  "s.p1": "Hi, I'm <b>Larissa Almeida</b>! I'm from the countryside, took CESAR School's entrance exam, got in and moved to Recife to study Systems Analysis and Development. I was part of the Porto Digital residency with Capgemini and Recife City Hall.",
  "s.p2": "In team projects, I usually take on understanding the problem and making sure the solution works: research, requirements, documentation and testing. I'm studying for the CTFL (ISTQB) and want to grow in QA, data and AI.",
  "sk1": "Quality &amp; requirements", "sk2": "Research &amp; product", "sk3": "Development &amp; data", "sk4": "Tools",
  "ct.label": "contact", "ct.title": "Let's talk?", "ct.sub": "I'm looking for an internship in QA, development or data, in Recife or remote.",
  "ct.cv": "Resume:", "ct.cvqa": "QA version", "ct.cvdev": "Dev/Data version",
  "foot": "made in Recife 💜", "top": "Back to top ↑", "case": "Read case study →", "backall": "← All projects"
};
const TAGS_EN = {
  "Pesquisa": "Research", "Saúde": "Health", "Requisitos": "Requirements", "Dados": "Data",
  "Setor público": "Public sector", "ODS 3 e 11": "SDG 3 & 11", "Acessibilidade": "Accessibility",
  "Dados abertos": "Open data", "Cidade": "Cities", "Casos de teste": "Test cases", "Documento de Visão": "Vision document", "Análise de concorrentes": "Competitor analysis", "Pesquisa de campo": "Field research", "Acessibilidade · WCAG": "Accessibility · WCAG"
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
  if (window.renderCase) window.renderCase(lang);
}
/* ---------- Página de estudo de caso ---------- */
if (window.CASOS && document.getElementById("caso")) {
  const slug = new URLSearchParams(location.search).get("p");
  const ordem = window.CASOS_ORDEM;
  const C = window.CASOS[slug] || window.CASOS[ordem[0]];
  const key = window.CASOS[slug] ? slug : ordem[0];
  const L = {
    pt: { back: "← Projetos", ctx: "Contexto", role: "Meu papel", time: "Quando", status: "Status", stack: "Tecnologias", repo: "Repositório ↗", site: "Ver online ↗", next: "Próximo projeto", problem: "o problema", solution: "a solução", mine: "minha parte", results: "resultados", gallery: "telas e bastidores", click: "Clique nas imagens pra ampliar" },
    en: { back: "← Projects", ctx: "Context", role: "My role", time: "When", status: "Status", stack: "Tech", repo: "Repository ↗", site: "Live ↗", next: "Next project", problem: "the problem", solution: "the solution", mine: "my part", results: "results", gallery: "screens and behind the scenes", click: "Click the images to enlarge" }
  };
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  window.renderCase = (lang) => {
    const d = C[lang] || C.pt, l = L[lang] || L.pt, isEn = lang === "en";
    const nextKey = ordem[(ordem.indexOf(key) + 1) % ordem.length];
    const N = window.CASOS[nextKey], Nd = N[lang] || N.pt;
    document.title = `${d.title.split(":")[0]} · Larissa Almeida`;
    const num = (n, t) => `<p class="label"><i>${String(n).padStart(2, "0")}</i> / <span>${t}</span></p>`;
    document.getElementById("caso").innerHTML = `
      <section class="case-hero">
        <a class="back" href="index.html#projetos">${l.back}</a>
        <p class="label"><span class="dot"></span> ${esc(d.tag)}</p>
        <h1 class="case-title">${esc(d.title)}</h1>
        <p class="case-tagline">${esc(d.tagline)}</p>
        <div class="window case-cover${C.light ? " light" : ""}">
          <div class="bar"><span class="dots"><b></b><b></b><b></b></span><span class="file">${C.file}</span></div>
          <img src="${C.cover}" alt="" data-lb="0">
        </div>
        <dl class="meta">
          <div><dt>${l.ctx}</dt><dd>${esc(d.meta.ctx)}</dd></div>
          <div><dt>${l.role}</dt><dd>${esc(d.meta.role)}</dd></div>
          <div><dt>${l.time}</dt><dd>${esc(d.meta.time)}</dd></div>
          <div><dt>${l.status}</dt><dd>${esc(d.meta.status)}</dd></div>
        </dl>
        <div class="case-links">
          ${C.site ? `<a class="btn primary" href="${C.site}" target="_blank" rel="noopener">${l.site}</a>` : ""}
          ${C.repo ? `<a class="btn" href="${C.repo}" target="_blank" rel="noopener">${l.repo}</a>` : ""}
        </div>
      </section>

      <section class="case-sec split">
        <div>${num(1, l.problem)}<h2>${esc(d.problem.t)}</h2></div>
        <p class="big">${esc(d.problem.p)}</p>
      </section>

      <section class="case-sec">
        ${num(2, l.solution)}<h2>${esc(d.solution.t)}</h2>
        <p class="big narrow">${esc(d.solution.p)}</p>
        <ol class="steps">${d.solution.items.map((it, i) => `<li class="window"><span class="n">${String(i + 1).padStart(2, "0")}</span><p>${esc(it)}</p></li>`).join("")}</ol>
      </section>

      <section class="case-sec split">
        <div>${num(3, l.mine)}<h2>${esc(d.mine.t)}</h2></div>
        <ul class="mine">${d.mine.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>
      </section>

      <section class="case-sec">
        ${num(4, l.gallery)}<h2>${esc(d.gallery)}</h2>
        <p class="hint">${l.click}</p>
        <div class="gallery${C.light ? " light" : ""}">${C.shots.map((s, i) => `<figure class="window"><button class="shot" data-lb="${i}" aria-label="${esc(isEn ? s[2] : s[1])}"><img src="${s[0]}" alt="${esc(isEn ? s[2] : s[1])}" loading="lazy"></button><figcaption>${esc(isEn ? s[2] : s[1])}</figcaption></figure>`).join("")}</div>
      </section>

      <section class="case-sec">
        ${num(5, l.results)}<h2>${esc(d.results.t)}</h2>
        <p class="big narrow">${esc(d.results.p)}</p>
        <ul class="stats">${d.results.stats.map((s) => `<li class="window"><strong>${esc(s[0])}</strong><span>${esc(s[1])}</span></li>`).join("")}</ul>
        <p class="label stack-label">${l.stack}</p>
        <ul class="tags">${C.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      </section>

      <a class="window next-case" href="caso.html?p=${nextKey}">
        <span class="label">${l.next} →</span>
        <strong>${esc(Nd.title.split(":")[0])}</strong>
        <img src="${N.cover}" alt="" loading="lazy">
      </a>`;
    // lightbox
    const lb = document.getElementById("lightbox"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("figcaption");
    let cur = 0;
    const show = (i) => { cur = (i + C.shots.length) % C.shots.length; const s = C.shots[cur]; lbImg.src = s[0]; lbImg.alt = isEn ? s[2] : s[1]; lbCap.textContent = isEn ? s[2] : s[1]; };
    const open = (i) => { show(i); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); };
    const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
    document.querySelectorAll("#caso [data-lb]").forEach((el) => el.addEventListener("click", () => open(+el.dataset.lb)));
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
    lb.querySelector(".lb-next").onclick = () => show(cur + 1);
    lb.onclick = (e) => { if (e.target === lb) close(); };
    document.onkeydown = (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); };
  };
  window.renderCase("pt");
}

document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
try { if (localStorage.getItem("idioma") === "en") setLang("en"); } catch (e) {}

document.getElementById("ano").textContent = new Date().getFullYear();
