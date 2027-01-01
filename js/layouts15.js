/* Entrelinhas — só dois layouts (Jean, 2026-12-31): Vermelho
   estrela (noturno corrigido e legível) e Blueprint de processo
   (limpo, sem poluição visual). Todos os outros e o Original
   saíram; quem estava num removido cai para o Vermelho estrela,
   quem está num dos dois continua. Favoritos podados para os
   dois, sem apagar notas/dados/marcadores/capas. Sem números
   nos cartões nem nos nomes do seletor. */
const L14_KEY = "entrelinhas-layout15-v1";
const L14_FAV_KEY = "entrelinhas-layout15-favs-v1";
try {
  ["entrelinhas-layout49-v1", "entrelinhas-layout49-favs-v1", "entrelinhas-layout49-prev-v1"]
    .forEach(k => localStorage.removeItem(k));
} catch (e) { /* sem armazenamento local */ }

const L14 = [
  { id: "l11", n: 9, name: "Vermelho estrela", ref: "apresentação vermelha com selos",
    light: { bg: "#f4f1ea", panel: "#ece6da", card: "#ffffff", ink: "#1c1a18", ink2: "#403c38", muted: "#5f574f", accent: "#c2150c", onaccent: "#ffffff", border: "#ddd2c2", soft: "#fbe3df", soft2: "#f6e8d8" },
    dark: { bg: "#1a1210", panel: "#251916", card: "#2e1e19", ink: "#fff3ec", ink2: "#f0d8cc", muted: "#dcb7a6", accent: "#ff7a6b", onaccent: "#2a0a06", border: "#6b4438", soft: "#4d241c", soft2: "#42301a" } },
  { id: "l15", n: 13, name: "Blueprint de processo", ref: "azul com papel quadriculado",
    light: { bg: "#1463ab", panel: "#0f5da6", card: "#0f5da6", ink: "#fdf6e0", ink2: "#e8eef2", muted: "#f4f9ff", accent: "#fdf6e0", onaccent: "#0f5da6", border: "#8fc0e8", soft: "#0f5da6", soft2: "#e9dcbc" },
    dark: { bg: "#0b3f73", panel: "#082f57", card: "#082f57", ink: "#fdf6e0", ink2: "#e8eef2", muted: "#b9cfe2", accent: "#ffd98a", onaccent: "#082f57", border: "#3f74a8", soft: "#082f57", soft2: "#e0d0a4" } },
];
const l14ById = id => L14.find(x => x.id === id) || null;
let l14Current = null;
try { l14Current = localStorage.getItem(L14_KEY) || null; } catch (e) {}
if (!l14ById(l14Current)) l14Current = "l11";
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
  const vars = {
    "--l14-bg": p.bg, "--l14-panel": p.panel, "--l14-card": p.card,
    "--l14-ink": p.ink, "--l14-ink2": p.ink2, "--l14-muted": p.muted,
    "--l14-accent": p.accent, "--l14-onaccent": p.onaccent,
    "--l14-border": p.border, "--l14-soft": p.soft, "--l14-soft2": p.soft2,
    "--l14-glass": `color-mix(in srgb, ${p.card} 88%, transparent)`,
  };
  Object.entries(vars).forEach(([k, v]) => b.style.setProperty(k, v));
  b.dataset.l14 = String(L.n);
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

let l14Sheet = null, l14Query = "", l14Scope = "todas";
const L14_HEART = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.6-3 6.9-9 10.9z"/></svg>';
const l14Norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function l14PrevHTML(L) {
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L.dark : L.light;
  const box = (bg, extra = "") => `<div class="l14-p-box" style="background:${bg};${extra}"></div>`;
  const bar = (w, c = p.ink2) => `<div class="l14-p-bar" style="background:${c};width:${w}%"></div>`;
  let inner = "";
  if (L.id === "l11") {
    inner = `<div class="l14-p-star" style="color:${p.accent}">✦</div>
      <div class="l14-p-title" style="font-family:Inter,sans-serif;font-weight:900;text-transform:uppercase;color:${p.accent};letter-spacing:-.02em;font-size:15px">Entre/linhas.</div>
      <span class="l14-p-oval" style="border-color:${p.ink2};color:${p.ink2}">hoje</span>
      <div class="l14-p-row">${box(p.card, "border-radius:10px")}${box(p.accent, "border-radius:10px")}</div>`;
  } else {
    inner = `<div class="l14-p-blue" style="background:${dark ? "#0b3f73" : "#1673c8"}"><span class="l14-p-bluet">ENTRE<br>LINHAS</span></div>
      <div class="l14-p-graph" style="background:${dark ? "#efe3c2" : "#f3ead2"}"><span class="l14-p-hand">rascunho…</span></div>`;
  }
  return `<div class="l14-prev" style="background:${p.bg}">${inner}</div>`;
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
  const q = l14Norm(l14Query.trim());
  const items = L14.filter(L =>
    (l14Scope !== "favoritos" || l14Favs.has(L.id)) &&
    (!q || l14Norm(L.name).includes(q) || l14Norm(L.ref).includes(q)));
  if (!items.length) return `<div class="l14-empty">${l14Scope === "favoritos" && !l14Favs.size && !q
    ? "Ainda não tens favoritos.<br>Toca no coração de um layout para guardar aqui."
    : "Nenhum layout com essa busca.<br>Limpa a busca para ver os 2."}</div>`;
  return items.map(l14CardHTML).join("");
}
function l14RefreshSheet() {
  if (!l14Sheet) return;
  const grid = l14Sheet.sheet.querySelector(".l14-grid");
  if (grid) { const top = grid.scrollTop; grid.innerHTML = l14GridHTML(); grid.scrollTop = top; }
  l14Sheet.sheet.querySelectorAll("[data-scope]").forEach(f => {
    const on = f.dataset.scope === l14Scope;
    f.classList.toggle("on", on); f.setAttribute("aria-pressed", on);
  });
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
  l14Query = ""; l14Scope = "todas";
  const backdrop = document.createElement("div"); backdrop.className = "l14-backdrop";
  backdrop.setAttribute("aria-hidden", "true"); backdrop.onclick = l14CloseSheet;
  const sheet = document.createElement("div"); sheet.className = "l14-sheet";
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Escolher layout");
  sheet.innerHTML = `
    <div class="l14-head"><div><h2>Layouts</h2><p class="l14-sub"></p></div>
      <button type="button" class="l14-close" aria-label="Fechar layouts">✕</button></div>
    <div class="l14-tools">
      <label class="l14-search"><span aria-hidden="true">⌕</span>
        <input type="search" placeholder="Buscar layout…" aria-label="Buscar layout" value=""></label>
      <div class="l14-seg" role="group" aria-label="Todos ou favoritos">
        <button type="button" class="l14-fam" data-scope="todas" aria-label="Mostrar todos os layouts">Todas</button>
        <button type="button" class="l14-fam" data-scope="favoritos" aria-label="Mostrar só favoritos">${L14_HEART}<span>Favoritos</span></button>
      </div>
    </div>
    <div class="l14-grid"></div>`;
  document.body.append(backdrop, sheet);
  l14Sheet = { backdrop, sheet };
  sheet.querySelector(".l14-close").onclick = l14CloseSheet;
  const input = sheet.querySelector("input");
  input.oninput = () => { l14Query = input.value; l14RefreshSheet(); };
  sheet.querySelector(".l14-seg").onclick = e => {
    const f = e.target.closest("[data-scope]"); if (!f) return;
    l14Scope = f.dataset.scope; l14RefreshSheet();
  };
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
  if (matchMedia("(hover:hover) and (min-width:760px)").matches) input.focus({ preventScroll: true });
}

l14Apply(l14Current, false);
const l14Obs = new MutationObserver(() => l14EnsureButton());
l14Obs.observe(document.body, { childList: true, subtree: true });
l14EnsureButton();
new MutationObserver(() => l14Apply(l14Current, false))
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.__L14__ = { layouts: L14, apply: id => l14Apply(id, true), current: () => l14Current, open: l14OpenSheet };
