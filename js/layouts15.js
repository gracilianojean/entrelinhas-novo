/* Entrelinhas — só dois layouts (Jean, 2026-12-31): o
   Principal (o Original 3.37 restaurado, branco e cinza no
   claro e cinzas no noturno, nome dourado) e o Vermelho
   estrela. Todos os outros layouts
   saíram sem resíduo; quem estava num removido cai para o
   Principal, quem está no Vermelho estrela continua nele.
   Favoritos podados só para os dois, sem apagar notas/dados/
   marcadores/capas. Sem números nos cartões nem no seletor. */
const L14_KEY = "entrelinhas-layout15-v1";
const L14_FAV_KEY = "entrelinhas-layout15-favs-v1";
try {
  ["entrelinhas-layout49-v1", "entrelinhas-layout49-favs-v1", "entrelinhas-layout49-prev-v1"]
    .forEach(k => localStorage.removeItem(k));
} catch (e) { /* sem armazenamento local */ }

const L14 = [
  { id: "original", name: "Principal", ref: "o original, branco e cinza",
    light: { bg: "#f4f4f4", panel: "#ffffff", card: "#ffffff", ink: "#2b2f33", ink2: "#3c4248", muted: "#5a6066", accent: "#b8860b", onaccent: "#ffffff", border: "#d7d9db", soft: "#ececec", soft2: "#f0e6cc" },
    dark: { bg: "#26282c", panel: "#2e3136", card: "#33363c", ink: "#f5f5f5", ink2: "#e8e8e8", muted: "#b9bfc5", accent: "#c9a227", onaccent: "#26282c", border: "#3a4046", soft: "#33363c", soft2: "#3d3620" } },
  { id: "l11", n: 9, name: "Vermelho estrela", ref: "apresentação vermelha com selos",
    light: { bg: "#f4f1ea", panel: "#ece6da", card: "#ffffff", ink: "#1c1a18", ink2: "#403c38", muted: "#5f574f", accent: "#c2150c", onaccent: "#ffffff", border: "#ddd2c2", soft: "#fbe3df", soft2: "#f6e8d8" },
    dark: { bg: "#000000", panel: "#0a0a0a", card: "#111111", ink: "#ffffff", ink2: "#f2f2f2", muted: "#d9d9d9", accent: "#ff3b30", onaccent: "#000000", border: "#ffffff", soft: "#2a0505", soft2: "#1a1a1a" } },
];
const l14ById = id => L14.find(x => x.id === id) || null;
let l14Current = null;
try { l14Current = localStorage.getItem(L14_KEY) || null; } catch (e) {}
if (!l14ById(l14Current)) l14Current = "original";
let l14Favs = new Set();
try {
  const f = JSON.parse(localStorage.getItem(L14_FAV_KEY) || "[]");
  if (Array.isArray(f)) l14Favs = new Set(f.filter(id => l14ById(id)));
} catch (e) {}
function l14Persist() {
  try {
    localStorage.setItem(L14_KEY, l14Current);
    localStorage.setItem(L14_FAV_KEY, JSON.stringify([...l14Favs]));
  } catch (e) {}
}
l14Persist();

function l14Apply(id, announce) {
  const L = l14ById(id) || L14[0];
  l14Current = L.id; l14Persist();
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L.dark : L.light;
  const b = document.body;
  if (L.id === "original") {
    /* Principal: sem camada — volta ao layout 3.37 como era */
    b.removeAttribute("data-l14");
    [...b.style].filter(prop => prop.startsWith("--l14-"))
      .forEach(prop => b.style.removeProperty(prop));
  } else {
    const vars = {
      "--l14-bg": p.bg, "--l14-panel": p.panel, "--l14-card": p.card,
      "--l14-ink": p.ink, "--l14-ink2": p.ink2, "--l14-muted": p.muted,
      "--l14-accent": p.accent, "--l14-onaccent": p.onaccent,
      "--l14-border": p.border, "--l14-soft": p.soft, "--l14-soft2": p.soft2,
      "--l14-glass": `color-mix(in srgb, ${p.card} 88%, transparent)`,
    };
    Object.entries(vars).forEach(([k, v]) => b.style.setProperty(k, v));
    b.dataset.l14 = String(L.n);
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = p.bg;
  if (announce) {
    b.classList.remove("l14-switching"); void b.offsetWidth;
    b.classList.add("l14-switching");
    setTimeout(() => b.classList.remove("l14-switching"), 420);
  }
  l14RefreshButton(); l14RefreshSheet();
}
function l14RefreshButton() {
  const btn = document.getElementById("l14Btn");
  if (!btn) return;
  const L = l14ById(l14Current);
  btn.innerHTML = `<span class="l14-dot" aria-hidden="true"></span><span>Layouts · ${L.name}</span>`;
  btn.title = `Layout ${L.name} — tocar para trocar`;
}
function l14EnsureButton() {
  const under = document.querySelector(".d37-under");
  if (!under || document.getElementById("l14Btn")) return;
  const btn = document.createElement("button");
  btn.id = "l14Btn"; btn.className = "l14-open"; btn.type = "button";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-label", "Escolher layout — 2 layouts");
  btn.title = "2 layouts";
  btn.onclick = e => { e.stopPropagation(); l14OpenSheet(); };
  const apoie = under.querySelector("#apoieBtn");
  if (apoie) under.insertBefore(btn, apoie); else under.appendChild(btn);
  l14RefreshButton();
}

let l14Sheet = null;
const L14_HEART = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.6-3 6.9-9 10.9z"/></svg>';

function l14PrevHTML(L) {
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L.dark : L.light;
  const box = (bg, extra = "") => `<div class="l14-p-box" style="background:${bg};${extra}"></div>`;
  let inner = "";
  if (L.id === "original") {
    inner = `<div class="l14-p-date">sexta-feira · 01:09</div>
      <div class="l14-p-title" style="font-family:'EB Garamond',serif;color:${p.ink}">“Entre<span style="color:${p.accent}">/linhas.</span></div>
      <div class="l14-p-row"><span class="l14-p-pill">MODOS</span><span class="l14-p-pill">LAYOUTS</span></div>
      ${box(p.card, "border-radius:10px;border:1px solid " + p.border)}`;
  } else {
    inner = `<div class="l14-p-star" style="color:${p.accent}">✦</div>
      <div class="l14-p-title" style="font-family:Inter,sans-serif;font-weight:900;text-transform:uppercase;color:${p.accent};letter-spacing:-.02em;font-size:15px">Entre/linhas.</div>
      <span class="l14-p-oval" style="border-color:${p.ink2};color:${p.ink2}">hoje</span>
      <div class="l14-p-row">${box(p.card, "border-radius:10px")}${box(p.accent, "border-radius:10px")}</div>`;
  }
  return `<div class="l14-prev" style="background:${p.bg};color:${p.ink}">${inner}</div>`;
}
function l14CardHTML(L) {
  const on = l14Current === L.id, fav = l14Favs.has(L.id);
  return `<div class="l14-cardwrap${on ? " on" : ""}" data-l14-pick="${L.id}">
    <button type="button" class="l14-card" aria-pressed="${on}" aria-label="Aplicar layout ${L.name}">${l14PrevHTML(L)}</button>
    <div class="l14-namerow"><span class="l14-name">${L.name}</span>
      <button type="button" class="l14-fav${fav ? " on" : ""}" data-l14-fav="${L.id}" aria-pressed="${fav}" aria-label="${fav ? "Desfavoritar" : "Favoritar"} layout ${L.name}" title="${fav ? "Desfavoritar" : "Favoritar"}">${L14_HEART}</button></div>
    <div class="l14-sublabel"><span>${L.ref}</span>${on ? '<span class="l14-now">Atual</span>' : ""}</div></div>`;
}
function l14GridHTML() {
  return L14.map(l14CardHTML).join("");
}
function l14RefreshSheet() {
  if (!l14Sheet) return;
  const grid = l14Sheet.sheet.querySelector(".l14-grid");
  if (grid) { const top = grid.scrollTop; grid.innerHTML = l14GridHTML(); grid.scrollTop = top; }
  const sub = l14Sheet.sheet.querySelector(".l14-sub");
  if (sub) sub.textContent = `2 layouts · atual: ${l14ById(l14Current).name}`;
}
function l14CloseSheet() {
  if (!l14Sheet) return;
  const { backdrop, sheet } = l14Sheet; l14Sheet = null;
  sheet.classList.add("l14-closing"); backdrop.classList.add("l14-closing");
  setTimeout(() => { backdrop.remove(); sheet.remove(); }, 190);
  document.removeEventListener("keydown", l14Esc);
  const btn = document.getElementById("l14Btn"); if (btn) btn.focus();
}
function l14Esc(e) { if (e.key === "Escape") l14CloseSheet(); }
function l14OpenSheet() {
  if (l14Sheet) return;
  const backdrop = document.createElement("div"); backdrop.className = "l14-backdrop";
  backdrop.setAttribute("aria-hidden", "true"); backdrop.onclick = l14CloseSheet;
  const sheet = document.createElement("div"); sheet.className = "l14-sheet";
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Escolher layout");
  sheet.innerHTML = `
    <div class="l14-head"><div><h2>Layouts</h2><p class="l14-sub"></p></div>
      <button type="button" class="l14-close" aria-label="Fechar layouts">✕</button></div>
    <div class="l14-grid"></div>`;
  document.body.append(backdrop, sheet);
  l14Sheet = { backdrop, sheet };
  sheet.querySelector(".l14-close").onclick = l14CloseSheet;
  sheet.querySelector(".l14-grid").onclick = e => {
    const f = e.target.closest("[data-l14-fav]");
    if (f) {
      const id = f.dataset.l14Fav;
      if (l14Favs.has(id)) l14Favs.delete(id); else l14Favs.add(id);
      l14Persist(); l14RefreshSheet();
      const again = sheet.querySelector(`[data-l14-fav="${id}"]`);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const c = e.target.closest("[data-l14-pick]"); if (!c) return;
    l14Apply(c.dataset.l14Pick, true); l14CloseSheet();
  };
  document.addEventListener("keydown", l14Esc);
  l14RefreshSheet();
}

l14Apply(l14Current, false);
let l14EnsureRaf = 0;
const l14Obs = new MutationObserver(() => {
  if (document.getElementById("l14Btn") || l14EnsureRaf) return;
  l14EnsureRaf = requestAnimationFrame(() => { l14EnsureRaf = 0; l14EnsureButton(); });
});
l14Obs.observe(document.getElementById("side") || document.body, { childList: true, subtree: true });
l14EnsureButton();
new MutationObserver(() => l14Apply(l14Current, false))
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.__L14__ = { layouts: L14, apply: id => l14Apply(id, true), current: () => l14Current, open: l14OpenSheet };
