/* Entrelinhas — 15 layouts novos (espaço de teste).
   Camada de apresentação inspirada nas 15 referências do Jean
   (estilo/estrutura, sem copiar marca, texto nem arte).
   Não lê nem altera notas/dados; a escolha e os favoritos vivem
   em chaves próprias. "Original" remove a camada e volta ao
   layout idêntico ao site publicado 3.37.
   Os 50 layouts antigos foram removidos por completo: as chaves
   deles são apagadas aqui, uma vez, sem tocar em mais nada. */
const L14_KEY = "entrelinhas-layout15-v1";
const L14_FAV_KEY = "entrelinhas-layout15-favs-v1";
try {
  ["entrelinhas-layout49-v1", "entrelinhas-layout49-favs-v1", "entrelinhas-layout49-prev-v1"]
    .forEach(k => localStorage.removeItem(k));
} catch (e) { /* sem armazenamento local */ }

/* paletas próprias, conferidas para leitura no claro e no noturno */
const L14 = [
  { id: "l1", n: 1, name: "Pôster quebrado", ref: "pôster tipográfico gigante",
    light: { bg: "#f4f4ec", panel: "#ecece0", card: "#fdfdf6", ink: "#171713", ink2: "#3c3c34", muted: "#5c5c50", accent: "#4d6b00", onaccent: "#ffffff", border: "#c9c9b4", soft: "#e6f0c8", soft2: "#eef3da" },
    dark: { bg: "#14150f", panel: "#1d1e16", card: "#22231a", ink: "#f2f2e4", ink2: "#d8d8c4", muted: "#a9a98f", accent: "#c6f04a", onaccent: "#171a08", border: "#3a3b2c", soft: "#2a3312", soft2: "#232a10" } },
  { id: "l2", n: 2, name: "Sépia rasgado", ref: "editorial vintage sépia",
    light: { bg: "#efe3d0", panel: "#e7d7bd", card: "#f8efdd", ink: "#45301d", ink2: "#5f4630", muted: "#75593d", accent: "#7a4a21", onaccent: "#fff7ea", border: "#c8ab84", soft: "#ead9ba", soft2: "#f1e4c9" },
    dark: { bg: "#241a12", panel: "#2f2115", card: "#352619", ink: "#f0e2cc", ink2: "#dec7a4", muted: "#bfa27c", accent: "#d9a05b", onaccent: "#2a1a08", border: "#5a422a", soft: "#40301d", soft2: "#382a19" } },
  { id: "l3", n: 3, name: "Colagem recortada", ref: "colagem com formas rasgadas",
    light: { bg: "#f3ead9", panel: "#eadfc6", card: "#fffaf0", ink: "#22201c", ink2: "#45413a", muted: "#655e52", accent: "#b83e02", onaccent: "#ffffff", border: "#d8c8a6", soft: "#f6ddc8", soft2: "#e6def6" },
    dark: { bg: "#211c16", panel: "#2b251d", card: "#2e2820", ink: "#f5ecdc", ink2: "#e2d4ba", muted: "#bfae90", accent: "#ff8a4c", onaccent: "#2a1404", border: "#57493a", soft: "#4a2c18", soft2: "#37304f" } },
  { id: "l5", n: 4, name: "Preto e branco", ref: "manchete enorme com grade fina",
    light: { bg: "#f5f5f3", panel: "#ececea", card: "#ffffff", ink: "#111111", ink2: "#333333", muted: "#5a5a5a", accent: "#111111", onaccent: "#ffffff", border: "#cfcfca", soft: "#e7e7e2", soft2: "#efefeb" },
    dark: { bg: "#0a0a0a", panel: "#141414", card: "#161616", ink: "#f5f5f3", ink2: "#d8d8d2", muted: "#a3a39b", accent: "#ffffff", onaccent: "#111111", border: "#333330", soft: "#1e1e1c", soft2: "#191917" } },
  { id: "l7", n: 5, name: "Painel numerado", ref: "dashboard denso e organizado",
    light: { bg: "#f6f1e3", panel: "#efe6cf", card: "#fffdf4", ink: "#161616", ink2: "#38342a", muted: "#5d5747", accent: "#c81e1e", onaccent: "#ffffff", border: "#161616", soft: "#ffe45c", soft2: "#dbeafe" },
    dark: { bg: "#141311", panel: "#1e1c18", card: "#23211c", ink: "#f6f1e3", ink2: "#e3dac2", muted: "#b8ad90", accent: "#ff6b5e", onaccent: "#2a0a06", border: "#f6f1e3", soft: "#4a3f08", soft2: "#1c2f4a" } },
  { id: "l8", n: 6, name: "Neon ingresso", ref: "neon ácido com código de barras",
    light: { bg: "#d9f527", panel: "#cdea1a", card: "#efff8a", ink: "#101204", ink2: "#2c3008", muted: "#454a12", accent: "#101204", onaccent: "#d9f527", border: "#101204", soft: "#e8fb5e", soft2: "#f2ffc0" },
    dark: { bg: "#0d0f06", panel: "#171a0c", card: "#20260f", ink: "#f2ffc0", ink2: "#dde8a8", muted: "#aeb877", accent: "#d9f527", onaccent: "#101204", border: "#3a4016", soft: "#232a0e", soft2: "#1a200a" } },
  { id: "l9", n: 7, name: "Respiro arredondado", ref: "apresentação limpa com pílulas",
    light: { bg: "#f7f7f5", panel: "#efefec", card: "#ffffff", ink: "#1d2126", ink2: "#3d434b", muted: "#626a74", accent: "#5b3fb8", onaccent: "#ffffff", border: "#e0e0da", soft: "#e9e2fb", soft2: "#fde8d8" },
    dark: { bg: "#17181c", panel: "#1f2026", card: "#22242b", ink: "#f2f3f5", ink2: "#d4d8de", muted: "#a2aab5", accent: "#b79cff", onaccent: "#1c1233", border: "#34363f", soft: "#2d2750", soft2: "#45301c" } },
  { id: "l10", n: 8, name: "Bordô editorial", ref: "portfólio bordô e creme",
    light: { bg: "#f5efe3", panel: "#eee3d0", card: "#fdf8ec", ink: "#4a0f22", ink2: "#64263c", muted: "#7d4a5c", accent: "#7a1030", onaccent: "#fdf3e0", border: "#d9c3ac", soft: "#f0dfc8", soft2: "#e9e8b8" },
    dark: { bg: "#2a0a16", panel: "#380f1e", card: "#3d1222", ink: "#f7ead9", ink2: "#e8cfb8", muted: "#c39a8a", accent: "#e8e33c", onaccent: "#2a2404", border: "#63304a", soft: "#4d1a2e", soft2: "#44400f" } },
  { id: "l11", n: 9, name: "Vermelho estrela", ref: "apresentação vermelha com selos",
    light: { bg: "#f4f1ea", panel: "#ece6da", card: "#ffffff", ink: "#1c1a18", ink2: "#403c38", muted: "#665f58", accent: "#c2150c", onaccent: "#ffffff", border: "#e0d8ca", soft: "#fbe3df", soft2: "#f6e8d8" },
    dark: { bg: "#1a1210", panel: "#251916", card: "#2a1d19", ink: "#fff1ea", ink2: "#ecd2c6", muted: "#c09a8c", accent: "#ff6a5c", onaccent: "#2a0a06", border: "#4d332c", soft: "#47201a", soft2: "#3d2c16" } },
  { id: "l12", n: 10, name: "Revista em faixa", ref: "revista com faixa vertical",
    light: { bg: "#f2ede3", panel: "#e9e2d2", card: "#fdfaf2", ink: "#21323a", ink2: "#3c545f", muted: "#4c626c", accent: "#27606f", onaccent: "#ffffff", border: "#cfc4ac", soft: "#d8e6e8", soft2: "#eee5d2" },
    dark: { bg: "#142126", panel: "#1b2c33", card: "#1e3038", ink: "#eaf2f2", ink2: "#c8dcde", muted: "#97b2b8", accent: "#7fc4d4", onaccent: "#0c2229", border: "#38525c", soft: "#24404a", soft2: "#2c3324" } },
  { id: "l13", n: 11, name: "Diário de campo", ref: "scrapbook com fita e polaroides",
    light: { bg: "#f3ead8", panel: "#e9dcc0", card: "#fffdf4", ink: "#3a2e22", ink2: "#57453a", muted: "#75604e", accent: "#7c4d1e", onaccent: "#fff7ea", border: "#d3bf9c", soft: "#eedfc2", soft2: "#f6e3d3" },
    dark: { bg: "#2b2118", panel: "#382a1e", card: "#3d2f21", ink: "#f3e6d0", ink2: "#e0cbae", muted: "#bfa27e", accent: "#e0aa6e", onaccent: "#2c1c08", border: "#5f4a33", soft: "#4a3823", soft2: "#453126" } },
  { id: "l14", n: 12, name: "Natureza orgânica", ref: "pôsteres com formas orgânicas",
    light: { bg: "#f7f4ec", panel: "#efe9da", card: "#fffefa", ink: "#173b3a", ink2: "#335855", muted: "#55716e", accent: "#0b6e64", onaccent: "#ffffff", border: "#d8d2bd", soft: "#d9efe9", soft2: "#fde3d8" },
    dark: { bg: "#10201f", panel: "#172c2a", card: "#1a322f", ink: "#eaf5ef", ink2: "#c9e2d8", muted: "#97bcb0", accent: "#5fd3c4", onaccent: "#07231f", border: "#33544f", soft: "#1f453e", soft2: "#453026" } },
  { id: "l15", n: 13, name: "Blueprint de processo", ref: "pôster azul com régua e papel quadriculado",
    light: { bg: "#1673c8", panel: "#0f5da6", card: "#0f5da6", ink: "#fdf6e0", ink2: "#e8eef2", muted: "#f4f9ff", accent: "#fdf6e0", onaccent: "#0f5da6", border: "#8fc0e8", soft: "#0f5da6", soft2: "#e9dcbc" },
    dark: { bg: "#0b3f73", panel: "#082f57", card: "#082f57", ink: "#fdf6e0", ink2: "#e8eef2", muted: "#b9cfe2", accent: "#ffd98a", onaccent: "#082f57", border: "#3f74a8", soft: "#082f57", soft2: "#e0d0a4" } },
  { id: "l16", n: 14, name: "Aqua e vermelho", ref: "paleta em colunas verticais numeradas",
    light: { bg: "#f1faee", panel: "#e2f0e0", card: "#ffffff", ink: "#1d3557", ink2: "#2c4a6b", muted: "#47617d", accent: "#c1121f", onaccent: "#ffffff", border: "#b9d6d8", soft: "#a8dadc", soft2: "#fde8e9" },
    dark: { bg: "#10222e", panel: "#16303f", card: "#1a3647", ink: "#f1faee", ink2: "#cfe6e8", muted: "#9fc3c9", accent: "#ff6b74", onaccent: "#2a0a0c", border: "#2e5266", soft: "#1f4a5c", soft2: "#4a1f24" } },
  { id: "l17", n: 15, name: "Verde floresta", ref: "blocos arredondados verde, marfim e carvão",
    light: { bg: "#f3ecda", panel: "#eadfc6", card: "#fdf8ec", ink: "#272928", ink2: "#3d4340", muted: "#5c665f", accent: "#2f5240", onaccent: "#f3ecda", border: "#d3c5a4", soft: "#dbe5d8", soft2: "#efe6cf" },
    dark: { bg: "#1b1e1c", panel: "#232825", card: "#272c29", ink: "#f3ecda", ink2: "#ddd2b8", muted: "#b3a888", accent: "#8fc7a8", onaccent: "#12241a", border: "#3d4741", soft: "#2c4237", soft2: "#33302a" } },
];
const l14ById = id => L14.find(x => x.id === id) || null;
let l14Current = null;
try { l14Current = localStorage.getItem(L14_KEY) || null; } catch (e) {}
if (l14Current && !l14ById(l14Current)) l14Current = null;
let l14Favs = new Set();
try {
  const f = JSON.parse(localStorage.getItem(L14_FAV_KEY) || "[]");
  if (Array.isArray(f)) l14Favs = new Set(f.filter(id => id === "original" || l14ById(id)));
} catch (e) {}
function l14SaveFavs() {
  try { localStorage.setItem(L14_FAV_KEY, JSON.stringify([...l14Favs])); } catch (e) {}
}
function l14Name() { const L = l14ById(l14Current); return L ? L.n + " · " + L.name : "Original"; }

function l14Apply(id, announce) {
  const L = l14ById(id);
  l14Current = L ? L.id : null;
  try {
    if (L) localStorage.setItem(L14_KEY, L.id);
    else localStorage.removeItem(L14_KEY);
  } catch (e) {}
  const b = document.body;
  if (!L) {
    b.removeAttribute("data-l14");
    [...b.style].filter(p => p.startsWith("--l14-")).forEach(p => b.style.removeProperty(p));
  } else {
    const dark = document.documentElement.dataset.theme === "dark";
    const p = dark ? L.dark : L.light;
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
  }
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
  btn.innerHTML = `<span class="l14-dot" aria-hidden="true"></span><span>Layouts · ${L ? L.n : "Original"}</span>`;
  btn.title = L ? `Layout ${L.n} · ${L.name} — tocar para trocar` : "Layout Original 3.37 — tocar para trocar";
}
function l14EnsureButton() {
  const under = document.querySelector(".d37-under");
  if (!under || document.getElementById("l14Btn")) return;
  const btn = document.createElement("button");
  btn.id = "l14Btn"; btn.className = "l14-open"; btn.type = "button";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-label", "Escolher layout — 15 layouts novos mais o Original");
  btn.title = "15 layouts novos + Original";
  btn.onclick = e => { e.stopPropagation(); l14OpenSheet(); };
  const apoie = under.querySelector("#apoieBtn");
  if (apoie) under.insertBefore(btn, apoie); else under.appendChild(btn);
  l14RefreshButton();
}

/* ---------- seletor organizado ---------- */
let l14Sheet = null, l14Query = "", l14Scope = "todas";
const L14_HEART = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.6-3 6.9-9 10.9z"/></svg>';
const l14Norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* prévia fiel e distinta de cada layout (miniatura da estrutura) */
function l14PrevHTML(L) {
  const dark = document.documentElement.dataset.theme === "dark";
  if (!L) return `<div class="l14-prev" style="background:${dark ? "#26282c" : "#f4f4f4"};color:${dark ? "#f5f5f5" : "#2b2f33"}">
    <div class="l14-p-date">sexta-feira · 01:09</div>
    <div class="l14-p-title" style="font-family:'EB Garamond',serif">“Entre<span style="color:#b8860b">/linhas.</span></div>
    <div class="l14-p-row"><span class="l14-p-pill">MODOS</span><span class="l14-p-pill">LAYOUTS</span></div>
    <div class="l14-p-box" style="background:${dark ? "#33363c" : "#ffffff"};border-radius:12px"></div></div>`;
  const p = dark ? L.dark : L.light;
  const box = (bg, extra = "") => `<div class="l14-p-box" style="background:${bg};${extra}"></div>`;
  const bar = (w, c = p.ink2) => `<div class="l14-p-bar" style="background:${c};width:${w}%"></div>`;
  const T = (extra = "", txt = "Entre/linhas.") =>
    `<div class="l14-p-title" style="color:${p.ink};${extra}">${txt}</div>`;
  let inner = "";
  switch (L.n) {
    case 1: inner = `<div class="l14-p-spray"></div>${T("font-family:Inter,sans-serif;font-weight:900;letter-spacing:-.04em;line-height:.85;font-size:21px;text-transform:uppercase", "Entre<br>linhas")}<div class="l14-p-italic" style="color:${p.accent}">memorável</div>${bar(70)}${bar(52)}`; break;
    case 2: inner = `<div style="text-align:center">${T("font-family:'Playfair Display',serif;letter-spacing:.06em;text-transform:uppercase")}<div class="l14-p-rule" style="color:${p.accent}">— ∞ —</div></div><div class="l14-p-quote" style="color:${p.ink2}">“escrever é guardar o instante…”</div>${bar(84)}`; break;
    case 3: inner = `<div class="l14-p-collage"><span class="l14-p-shape" style="background:#a794d8"></span><span class="l14-p-circle" style="background:#f06414"></span></div>${T("font-family:Inter,sans-serif;font-weight:900;letter-spacing:-.03em")}${bar(56)}${box(p.card, "transform:rotate(-1deg);border-radius:3px")}`; break;
    case 4: inner = `<div class="l14-p-grid"></div>${T("font-family:Inter,sans-serif;font-weight:800;text-transform:uppercase;line-height:.95;letter-spacing:-.01em", "Entre<br>linhas")}${bar(88)}${bar(64)}<div class="l14-p-foot" style="color:${p.muted}">NOTAS + POESIA</div>`; break;
    case 5: inner = `<div class="l14-p-dash" style="background:${dark ? "#000" : "#161616"};color:#fff">Painel</div><div class="l14-p-row">${box("#ffe45c", "border:2px solid #161616;border-radius:6px")}${box("#7dd3fc", "border:2px solid #161616;border-radius:6px")}${box("#86efac", "border:2px solid #161616;border-radius:6px")}</div>${bar(80)}`; break;
    case 6: inner = `${T("font-family:'Nunito Sans',sans-serif;font-weight:900;text-transform:uppercase;transform:rotate(-2deg);letter-spacing:-.02em")}<div class="l14-p-ticket" style="background:${dark ? "#d9f527" : "#101204"};color:${dark ? "#101204" : "#d9f527"}">ingresso<div class="l14-p-barcode"></div></div>`; break;
    case 7: inner = `${T("font-family:Inter,sans-serif;font-weight:700")}<div class="l14-p-row"><span class="l14-p-pill" style="background:#f97316;color:#fff">índice</span><span class="l14-p-pill" style="background:#8b5cf6;color:#fff">notas</span></div><div class="l14-p-row">${box("#f97316", "border-radius:14px")}${box("#a3e635", "border-radius:14px")}</div>`; break;
    case 8: inner = `<div class="l14-p-bordo" style="background:${dark ? "#1d0610" : "#5c0e2a"}"><span class="l14-p-sun"></span><span style="position:relative">ENTRELINHAS</span></div><div class="l14-p-row">${box(p.card, "border-radius:2px")}${box(p.soft2, "border-radius:2px")}</div><div class="l14-p-quote" style="color:${p.ink2}">legenda itálica</div>`; break;
    case 9: inner = `<div class="l14-p-star" style="color:${p.accent}">✦</div>${T(`font-family:Inter,sans-serif;font-weight:900;text-transform:uppercase;color:${p.accent};letter-spacing:-.02em`)}<span class="l14-p-oval" style="border-color:${p.ink};color:${p.ink}">hoje</span><div class="l14-p-row">${box(p.card, "border-radius:10px")}${box(p.accent, "border-radius:10px")}</div>`; break;
    case 10: inner = `<span class="l14-p-rail" style="background:${p.accent}"></span><div style="padding-left:16px">${T("font-family:Inter,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:-.01em")}${bar(76)}<div class="l14-p-row">${box("#9aa3a8", "border-radius:2px;filter:grayscale(1)")}${box(p.card, "border-radius:2px")}</div><div class="l14-p-bignum" style="color:${p.accent}">10</div></div>`; break;
    case 11: inner = `<div class="l14-p-kraft" style="background:${p.soft}">${T("font-family:Caveat,cursive;font-size:19px")}</div><div class="l14-p-polaroid" style="background:${dark ? "#f3e6d0" : "#ffffff"}"><span style="background:${p.soft2}"></span></div>${bar(58)}`; break;
    case 12: inner = `<span class="l14-p-blob" style="background:#f0644a"></span><span class="l14-p-blob2" style="background:${p.accent}"></span>${T("font-family:'EB Garamond',serif;position:relative")}${box(p.card, `border-radius:22px 6px 22px 6px;outline:1px solid ${p.accent};outline-offset:3px;position:relative`)}<div class="l14-p-foot" style="color:${p.muted}">NOTAS · 12</div>`; break;
    case 13: inner = `<div class="l14-p-blue" style="background:${dark ? "#0b3f73" : "#1673c8"}"><span class="l14-p-ruler"></span><span class="l14-p-num">13</span><span class="l14-p-bluet">ENTRE<br>LINHAS</span></div><div class="l14-p-graph" style="background:${dark ? "#efe3c2" : "#f3ead2"}"><span class="l14-p-hand">rascunho…</span></div>`; break;
    case 14: inner = `<span class="l14-p-cols"><i style="background:#a8dadc"></i><i style="background:#457b9d"></i><i style="background:#f1faee"></i><i style="background:#e63946"></i></span><div style="padding-right:52px">${T("font-family:'EB Garamond',serif;font-style:italic")}${bar(64)}${box(p.card, "border-left:8px solid #457b9d;border-radius:10px")}</div>`; break;
    case 15: inner = `<div class="l14-p-forest" style="background:#3d634d;color:#f3ecda">Entrelinhas</div><div class="l14-p-ivory" style="background:#f3ecda;color:#272928">nota · #f3ecda</div><div class="l14-p-char" style="background:#272928;color:#f3ecda">nota · #272928</div>`; break;
    default: inner = `${T()}${bar(80)}${box(p.card)}`;
  }
  return `<div class="l14-prev" style="background:${p.bg}">${inner}</div>`;
}
function l14CardHTML(L) {
  const id = L ? L.id : null, on = (l14Current || null) === id;
  const name = L ? `${L.n}. ${L.name}` : "Original · 3.37";
  const sub = L ? L.ref : "layout do site publicado";
  const fav = l14Favs.has(L ? L.id : "original");
  return `<div class="l14-cardwrap${on ? " on" : ""}" data-l14-pick="${id || ""}">
    <button type="button" class="l14-card" aria-pressed="${on}" aria-label="Aplicar layout ${name}">${l14PrevHTML(L)}</button>
    <div class="l14-namerow"><span class="l14-name">${name}</span>
      <button type="button" class="l14-fav${fav ? " on" : ""}" data-l14-fav="${L ? L.id : "original"}" aria-pressed="${fav}" aria-label="${fav ? "Desfavoritar" : "Favoritar"} layout ${L ? L.name : "Original"}" title="${fav ? "Desfavoritar" : "Favoritar"}">${L14_HEART}</button></div>
    <div class="l14-sublabel"><span>${sub}</span>${on ? '<span class="l14-now">Atual</span>' : ""}</div></div>`;
}
function l14Matches(num, name, ref, q) {
  return !q || l14Norm(name).includes(q) || l14Norm(ref).includes(q) || String(num) === q;
}
function l14GridHTML() {
  const q = l14Norm(l14Query.trim());
  const items = L14.filter(L =>
    (l14Scope !== "favoritos" || l14Favs.has(L.id)) && l14Matches(L.n, L.name, L.ref, q));
  const orig = ((l14Scope !== "favoritos" || l14Favs.has("original")) &&
    l14Matches(0, "Original 3.37", "layout do site publicado", q)) ? l14CardHTML(null) : "";
  if (!items.length && !orig) return `<div class="l14-empty">${l14Scope === "favoritos" && !l14Favs.size && !q
    ? "Ainda não tens favoritos.<br>Toca no coração de um layout para guardar aqui."
    : "Nenhum layout com essa busca.<br>Limpa a busca para ver os 15."}</div>`;
  return orig + items.map(l14CardHTML).join("");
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
  if (sub) sub.textContent = `15 layouts novos + Original · atual: ${l14Name()}`;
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
      l14SaveFavs(); l14RefreshSheet();
      const again = sheet.querySelector(`[data-l14-fav="${id}"]`);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const c = e.target.closest("[data-l14-pick]"); if (!c) return;
    l14Apply(c.dataset.l14Pick || null, true); l14CloseSheet();
  };
  document.addEventListener("keydown", l14Esc);
  l14RefreshSheet();
  if (matchMedia("(hover:hover) and (min-width:760px)").matches) input.focus({ preventScroll: true });
}

/* arranque: aplica antes do app desenhar e vigia o cabeçalho */
l14Apply(l14Current, false);
const l14Obs = new MutationObserver(() => l14EnsureButton());
l14Obs.observe(document.body, { childList: true, subtree: true });
l14EnsureButton();
/* claro/noturno do app troca a paleta do layout junto */
new MutationObserver(() => { if (l14Current) l14Apply(l14Current, false); })
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.__L14__ = { layouts: L14, apply: id => l14Apply(id, true), current: () => l14Current, open: l14OpenSheet };
