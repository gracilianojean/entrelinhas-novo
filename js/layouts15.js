/* Entrelinhas — Principal, Ultra e Menta ameixa (Jean, 3.56): o Principal
   (branco/cinza no claro, cinzas no noturno, nome dourado)
   e o Ultra minimalista sofisticado. O layout anterior saiu
   por completo; quem estava nele ou em qualquer removido cai
   para o Principal. Favoritos podados só para os dois, sem
   apagar notas/dados/marcadores/capas. Sem números. */
const LAY_KEY = "entrelinhas-layout15-v1";
const LAY_FAV_KEY = "entrelinhas-layout15-favs-v1";
try {
  ["entrelinhas-layout49-v1", "entrelinhas-layout49-favs-v1", "entrelinhas-layout49-prev-v1"]
    .forEach(k => localStorage.removeItem(k));
} catch (e) { /* sem armazenamento local */ }

const LAY = [
  { id: "original", name: "Principal", ref: "o original, branco e cinza",
    light: { bg: "#f4f4f4", panel: "#ffffff", card: "#ffffff", ink: "#2b2f33", muted: "#5a6066", accent: "#b8860b", border: "#d7d9db" },
    dark: { bg: "#26282c", panel: "#2e3136", card: "#33363c", ink: "#f5f5f5", muted: "#b9bfc5", accent: "#c9a227", border: "#3a4046" } },
  { id: "ultra", name: "Ultra minimalista", ref: "respiro, linhas finas, serifada contida",
    light: { bg: "#f7f6f2", panel: "#fbfaf7", card: "#fbfaf7", ink: "#232422", muted: "#6a6c64", accent: "#9a8a5f", border: "#e2dfd5" },
    dark: { bg: "#111211", panel: "#171817", card: "#171817", ink: "#ecebe6", muted: "#a3a49d", accent: "#c2b28a", border: "#2b2c2a" } },
  { id: "menta", name: "Menta ameixa", ref: "menta clara de dia, ameixa funda à noite",
    light: { bg: "#C6F0E4", panel: "#A7E8D7", card: "#C6F0E4", ink: "#171317", muted: "#64165D", accent: "#64165D", border: "#8A176E" },
    dark: { bg: "#171317", panel: "#64165D", card: "#64165D", ink: "#C6F0E4", muted: "#A7E8D7", accent: "#A7E8D7", border: "#8A176E" } },
];
const layById = id => LAY.find(x => x.id === id) || null;
let layCurrent = null;
try { layCurrent = localStorage.getItem(LAY_KEY) || null; } catch (e) {}
if (!layById(layCurrent)) layCurrent = "original";
let layFavs = new Set();
try {
  const f = JSON.parse(localStorage.getItem(LAY_FAV_KEY) || "[]");
  if (Array.isArray(f)) layFavs = new Set(f.filter(id => layById(id)));
} catch (e) {}
function layPersist() {
  try {
    localStorage.setItem(LAY_KEY, layCurrent);
    localStorage.setItem(LAY_FAV_KEY, JSON.stringify([...layFavs]));
  } catch (e) {}
}
layPersist();

function layApply(id, announce) {
  const L = layById(id) || LAY[0];
  layCurrent = L.id; layPersist();
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L.dark : L.light;
  const b = document.body;
  if (L.id === "original") {
    b.removeAttribute("data-lay");
  } else {
    b.dataset.lay = L.id;
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = p.bg;
  if (announce) {
    b.classList.remove("lay-switching"); void b.offsetWidth;
    b.classList.add("lay-switching");
    setTimeout(() => b.classList.remove("lay-switching"), 420);
  }
  layRefreshButton(); layRefreshSheet();
  /* 3.54: altura dos cartoes muda com o layout/tema — reencaixa
     o masonry (senao ficam sobrepostos/agarrados). */
  if (window.__elPackGrid) window.__elPackGrid();
}
function layRefreshButton() {
  const btn = document.getElementById("layBtn");
  if (!btn) return;
  btn.innerHTML = `<span class="lay-dot" aria-hidden="true"></span><span>Layouts</span>`;
  btn.title = "Layouts — tocar para trocar";
}
function layEnsureButton() {
  const under = document.querySelector(".d37-under");
  if (!under || document.getElementById("layBtn")) return;
  const btn = document.createElement("button");
  btn.id = "layBtn"; btn.className = "lay-open"; btn.type = "button";
  btn.setAttribute("aria-haspopup", "dialog");
  btn.setAttribute("aria-label", `Escolher layout — ${LAY.length} layouts`);
  btn.title = `${LAY.length} layouts`;
  btn.onclick = e => { e.stopPropagation(); layOpenSheet(); };
  const apoie = under.querySelector("#apoieBtn");
  if (apoie) under.insertBefore(btn, apoie); else under.appendChild(btn);
  layRefreshButton();
}

let laySheet = null;
const LAY_HEART = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.6-3 6.9-9 10.9z"/></svg>';

function layPrevHTML(L) {
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L.dark : L.light;
  let inner = "";
  if (L.id === "original") {
    inner = `<div class="lay-p-date">sexta-feira · 01:09</div>
      <div class="lay-p-title" style="font-family:'EB Garamond',serif;color:${p.ink}">“Entre<span style="color:${p.accent}">/linhas.</span></div>
      <div class="lay-p-row"><span class="lay-p-pill">MODOS</span><span class="lay-p-pill">LAYOUTS</span></div>
      <div class="lay-p-box" style="background:${p.card};border-radius:10px;border:1px solid ${p.border}"></div>`;
  } else {
    inner = `<div class="lay-p-date" style="color:${p.accent}">sexta-feira · 01:09</div>
      <div class="lay-p-title" style="font-family:'EB Garamond',serif;font-weight:600;color:${p.ink}">Entre<span style="color:${p.accent};font-style:italic">/linhas.</span></div>
      <div class="lay-p-line"></div>
      <div class="lay-p-txt"></div><div class="lay-p-txt short"></div>
      <div class="lay-p-line"></div>`;
  }
  return `<div class="lay-prev" style="background:${p.bg};color:${p.ink}">${inner}</div>`;
}
function layCardHTML(L) {
  const on = layCurrent === L.id, fav = layFavs.has(L.id);
  return `<div class="lay-cardwrap${on ? " on" : ""}" data-lay-pick="${L.id}">
    <button type="button" class="lay-card" aria-pressed="${on}" aria-label="Aplicar layout ${L.name}">${layPrevHTML(L)}</button>
    <div class="lay-namerow"><span class="lay-name">${L.name}</span>
      <button type="button" class="lay-fav${fav ? " on" : ""}" data-lay-fav="${L.id}" aria-pressed="${fav}" aria-label="${fav ? "Desfavoritar" : "Favoritar"} layout ${L.name}" title="${fav ? "Desfavoritar" : "Favoritar"}">${LAY_HEART}</button></div>
    <div class="lay-sublabel"><span>${L.ref}</span>${on ? '<span class="lay-now">Atual</span>' : ""}</div></div>`;
}
function layRefreshSheet() {
  if (!laySheet) return;
  const grid = laySheet.sheet.querySelector(".lay-grid");
  if (grid) { const top = grid.scrollTop; grid.innerHTML = LAY.map(layCardHTML).join(""); grid.scrollTop = top; }
  const sub = laySheet.sheet.querySelector(".lay-sub");
  if (sub) sub.textContent = `${LAY.length} layouts · atual: ${layById(layCurrent).name}`;
}
function layCloseSheet() {
  if (!laySheet) return;
  const { backdrop, sheet } = laySheet; laySheet = null;
  sheet.classList.add("lay-closing"); backdrop.classList.add("lay-closing");
  setTimeout(() => { backdrop.remove(); sheet.remove(); }, 190);
  document.removeEventListener("keydown", layEsc);
  const btn = document.getElementById("layBtn"); if (btn) btn.focus();
}
function layEsc(e) { if (e.key === "Escape") layCloseSheet(); }
function layOpenSheet() {
  if (laySheet) return;
  const backdrop = document.createElement("div"); backdrop.className = "lay-backdrop";
  backdrop.setAttribute("aria-hidden", "true"); backdrop.onclick = layCloseSheet;
  const sheet = document.createElement("div"); sheet.className = "lay-sheet";
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Escolher layout");
  sheet.innerHTML = `
    <div class="lay-head"><div><h2>Layouts</h2><p class="lay-sub"></p></div>
      <button type="button" class="lay-close" aria-label="Fechar layouts">✕</button></div>
    <div class="lay-grid"></div>`;
  document.body.append(backdrop, sheet);
  laySheet = { backdrop, sheet };
  sheet.querySelector(".lay-close").onclick = layCloseSheet;
  sheet.querySelector(".lay-grid").onclick = e => {
    const f = e.target.closest("[data-lay-fav]");
    if (f) {
      const id = f.dataset.layFav;
      if (layFavs.has(id)) layFavs.delete(id); else layFavs.add(id);
      layPersist(); layRefreshSheet();
      const again = sheet.querySelector(`[data-lay-fav="${id}"]`);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    const c = e.target.closest("[data-lay-pick]"); if (!c) return;
    layApply(c.dataset.layPick, true); layCloseSheet();
  };
  document.addEventListener("keydown", layEsc);
  layRefreshSheet();
}

layApply(layCurrent, false);
let layEnsureRaf = 0;
const layObs = new MutationObserver(() => {
  if (document.getElementById("layBtn") || layEnsureRaf) return;
  layEnsureRaf = requestAnimationFrame(() => { layEnsureRaf = 0; layEnsureButton(); });
});
layObs.observe(document.getElementById("side") || document.body, { childList: true, subtree: true });
layEnsureButton();
new MutationObserver(() => layApply(layCurrent, false))
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.__LAY__ = { layouts: LAY, apply: id => layApply(id, true), current: () => layCurrent, open: layOpenSheet };

/* Calendário fofo (Jean, 3.46): tocar no dia/data abre o mês
   atual, hoje destacado, navegação de meses, fechar fácil.
   Nos dois layouts; relógio e rolagem intactos. */
let calSheet = null, calCursor = null, calPicked = null;
const CAL_MONTHS = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const CAL_DOW = ["dom","seg","ter","qua","qui","sex","sáb"];
function calItems() {
  try {
    if (window.__elCalendar && window.__elCalendar.items) return window.__elCalendar.items();
    const db = JSON.parse(localStorage.getItem("entrelinhas-novo") || "null");
    return (db && db.notes ? db.notes : []).filter(n => !n.trashed && !n.archived)
      .map(n => ({ id: n.id, title: n.title || "Sem título", reminder: n.reminder || null, repeat: n.reminderRepeat || "", updated: n.updated || 0 }));
  } catch (e) { return []; }
}
function calEscHtml(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function calSameDay(t, y, m, d) { const x = new Date(t); return x.getFullYear() === y && x.getMonth() === m && x.getDate() === d; }
function calHTML() {
  const now = new Date();
  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  const lead = first.getDay();
  const items = calItems();
  const sel = calPicked && calPicked.getFullYear() === y && calPicked.getMonth() === m
    ? calPicked.getDate()
    : (y === now.getFullYear() && m === now.getMonth() ? now.getDate() : 1);
  let cells = CAL_DOW.map(d => `<span class="cal-dow">${d}</span>`).join("");
  for (let i = 0; i < lead; i++) cells += `<span class="cal-day cal-empty"></span>`;
  for (let d = 1; d <= days; d++) {
    const isToday = d === now.getDate() && m === now.getMonth() && y === now.getFullYear();
    const isPicked = d === sel;
    const rems = items.filter(n => n.reminder && calSameDay(n.reminder, y, m, d));
    const notes = items.filter(n => n.updated && calSameDay(n.updated, y, m, d));
    const dots = (rems.length ? `<i class="cal-dot cal-dot-rem" aria-hidden="true"></i>` : "")
      + (notes.length ? `<i class="cal-dot cal-dot-note" aria-hidden="true"></i>` : "");
    const label = `${d} de ${CAL_MONTHS[m]} de ${y}${isToday ? " (hoje)" : ""}`
      + (rems.length ? `, ${rems.length} lembrete${rems.length > 1 ? "s" : ""}` : "")
      + (notes.length ? `, ${notes.length} nota${notes.length > 1 ? "s" : ""}` : "");
    cells += `<button type="button" style="--i:${d}" class="cal-day${isToday ? " cal-today" : ""}${isPicked ? " cal-picked" : ""}" data-cal-day="${d}" aria-label="${label}"><span>${d}</span>${dots ? `<span class="cal-dots">${dots}</span>` : ""}</button>`;
  }
  const dayRems = items.filter(n => n.reminder && calSameDay(n.reminder, y, m, sel))
    .sort((a, b) => a.reminder - b.reminder);
  const dayNotes = items.filter(n => n.updated && calSameDay(n.updated, y, m, sel))
    .sort((a, b) => b.updated - a.updated);
  const time = t => new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const list = (dayRems.length || dayNotes.length)
    ? `<div class="cal-list">
        ${dayRems.map((n,ix) => `<button type="button" style="--i:${ix}" class="cal-item cal-item-rem" data-cal-open="${calEscHtml(n.id)}"><span class="cal-item-dot" aria-hidden="true"></span><span class="cal-item-tx"><b>${calEscHtml(n.title)}</b><small>${n.kind === "tarefa" ? "tarefa · " + calEscHtml(n.noteTitle || "") : "lembrete · " + time(n.reminder) + (n.repeat ? " · repete" : "")}</small></span></button>`).join("")}
        ${dayNotes.slice(0, 6).map((n,ix) => `<button type="button" style="--i:${dayRems.length + ix}" class="cal-item" data-cal-open="${calEscHtml(n.id)}"><span class="cal-item-dot cal-item-dot-note" aria-hidden="true"></span><span class="cal-item-tx"><b>${calEscHtml(n.title)}</b><small>editada · ${time(n.updated)}</small></span></button>`).join("")}
        ${dayNotes.length > 6 ? `<p class="cal-none">+ ${dayNotes.length - 6} notas editadas neste dia</p>` : ""}
      </div>`
    : `<p class="cal-none">Nada marcado neste dia.</p>`;
  return `<div class="cal-head">
      <button type="button" class="cal-nav" data-cal-nav="-1" aria-label="Mês anterior">‹</button>
      <div class="cal-title"><span class="cal-month">${CAL_MONTHS[m]}</span><span class="cal-year">${y}</span></div>
      <button type="button" class="cal-nav" data-cal-nav="1" aria-label="Próximo mês">›</button>
      <button type="button" class="cal-close" aria-label="Fechar calendário">✕</button>
    </div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-daylab">${sel} de ${CAL_MONTHS[m]}</div>
    ${list}
    <button type="button" class="cal-todaybtn">voltar para hoje</button>`;
}
function calRender() { if (calSheet) calSheet.sheet.innerHTML = calHTML(); }
function calClose() {
  if (!calSheet) return;
  const { backdrop, sheet } = calSheet; calSheet = null;
  sheet.classList.add("cal-closing"); backdrop.classList.add("cal-closing");
  setTimeout(() => { backdrop.remove(); sheet.remove(); }, 190);
  document.removeEventListener("keydown", calEsc);
}
function calEsc(e) { if (e.key === "Escape") calClose(); }
function calOpen() {
  if (calSheet) return;
  calCursor = new Date(); calCursor.setDate(1);
  const backdrop = document.createElement("div"); backdrop.className = "cal-backdrop";
  backdrop.setAttribute("aria-hidden", "true"); backdrop.onclick = calClose;
  const sheet = document.createElement("div"); sheet.className = "cal-sheet";
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Calendário");
  document.body.append(backdrop, sheet);
  calSheet = { backdrop, sheet };
  calRender();
  sheet.onclick = e => {
    if (e.target.closest(".cal-close")) { calClose(); return; }
    const nav = e.target.closest("[data-cal-nav]");
    if (nav) {
      calCursor.setMonth(calCursor.getMonth() + Number(nav.dataset.calNav));
      sheet.classList.remove("cal-flip"); void sheet.offsetWidth; sheet.classList.add("cal-flip");
      calRender(); return;
    }
    if (e.target.closest(".cal-todaybtn")) {
      calCursor = new Date(); calCursor.setDate(1); calPicked = new Date(); calRender(); return;
    }
    const item = e.target.closest("[data-cal-open]");
    if (item) {
      const id = item.dataset.calOpen; calClose();
      if (window.__elCalendar && window.__elCalendar.open) window.__elCalendar.open(id);
      return;
    }
    const day = e.target.closest("[data-cal-day]");
    if (day) {
      calPicked = new Date(calCursor.getFullYear(), calCursor.getMonth(), Number(day.dataset.calDay));
      calRender();
    }
  };
  document.addEventListener("keydown", calEsc);
}
document.addEventListener("click", e => {
  const hit = e.target.closest(".d37-wd");
  if (hit) { e.stopPropagation(); calOpen(); }
});
window.__CAL__ = { open: calOpen, close: calClose };

/* Marcar lembrete (Jean, 3.46): um clique/toque simples no
   horário abre a folha; salva pelo sistema de lembretes que
   já existe (nota com lembrete, dispara e aparece no
   calendário fofo). Dia/data: um clique abre o calendário. */
let remSheet = null;
function remClose() {
  if (!remSheet) return;
  const { backdrop, sheet } = remSheet; remSheet = null;
  sheet.classList.add("cal-closing"); backdrop.classList.add("cal-closing");
  setTimeout(() => { backdrop.remove(); sheet.remove(); }, 190);
  document.removeEventListener("keydown", remEsc);
}
function remEsc(e) { if (e.key === "Escape") remClose(); }
function remOpen() {
  if (remSheet) return;
  const d = new Date(Date.now() + 36e5); d.setSeconds(0, 0);
  const local = new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
  const backdrop = document.createElement("div"); backdrop.className = "cal-backdrop";
  backdrop.setAttribute("aria-hidden", "true"); backdrop.onclick = remClose;
  const sheet = document.createElement("div"); sheet.className = "cal-sheet rem-sheet";
  sheet.setAttribute("role", "dialog"); sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Marcar lembrete");
  sheet.innerHTML = `
    <div class="cal-head"><div class="cal-title" style="text-align:left">
      <span class="cal-month">Lembrete</span><span class="cal-year">toca na hora, marca aqui</span></div>
      <button type="button" class="cal-close" aria-label="Fechar">✕</button></div>
    <label class="rem-lab">O que lembrar
      <input type="text" class="rem-text" maxlength="120" placeholder="ex.: ligar para a mãe" autocomplete="off"></label>
    <label class="rem-lab">Data e hora
      <input type="datetime-local" class="rem-when" value="${local}"></label>
    <p class="rem-hint">Fica guardado numa nota com lembrete — aparece no calendário e avisa na hora.</p>
    <div class="rem-actions">
      <button type="button" class="rem-cancel">Cancelar</button>
      <button type="button" class="rem-save">Salvar lembrete</button>
    </div>`;
  document.body.append(backdrop, sheet);
  remSheet = { backdrop, sheet };
  sheet.querySelector(".cal-close").onclick = remClose;
  sheet.querySelector(".rem-cancel").onclick = remClose;
  sheet.querySelector(".rem-save").onclick = () => {
    const text = sheet.querySelector(".rem-text").value.trim();
    const when = sheet.querySelector(".rem-when").value;
    if (!text) { sheet.querySelector(".rem-text").focus(); return; }
    if (!when) { sheet.querySelector(".rem-when").focus(); return; }
    const at = new Date(when).getTime();
    if (!isFinite(at)) return;
    if (window.__elCalendar && window.__elCalendar.addReminder) {
      window.__elCalendar.addReminder(text, at);
    }
    remClose();
  };
  document.addEventListener("keydown", remEsc);
  setTimeout(() => { const i = sheet.querySelector(".rem-text"); if (i) i.focus(); }, 60);
}
document.addEventListener("click", e => {
  const clock = e.target.closest(".d37-clock");
  if (clock) { e.stopPropagation(); remOpen(); }
});
window.__REM__ = { open: remOpen, close: remClose };
