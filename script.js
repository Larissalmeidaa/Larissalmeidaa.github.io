// Tema claro/escuro (lembra a escolha)
const root = document.documentElement;
try {
  const saved = localStorage.getItem("tema");
  if (saved) root.dataset.theme = saved;
} catch (e) {}

document.getElementById("theme").addEventListener("click", () => {
  const isDark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("tema", root.dataset.theme); } catch (e) {}
});

// Filtro de projetos
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("active");
    chip.setAttribute("aria-pressed", "true");
    const f = chip.dataset.filter;
    cards.forEach((card) => card.classList.toggle("hide", f !== "all" && card.dataset.cat !== f));
  });
});

// Elementos aparecem suavemente ao rolar
if ("IntersectionObserver" in window) {
  const els = document.querySelectorAll(".card, .exp-card, .timeline li, .facts li");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
