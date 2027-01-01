/* Entrelinhas — só o tema 9 · Vermelho estrela (Jean, 2026-12-31:
   "Só tema 9 noturno"). Todos os outros layouts e o Original saíram;
   quem estava noutro layout migra para o 9, favoritos são podados
   para só o 9, sem apagar notas/dados/marcadores/capas. Sem botão
   nem seletor de layouts: sobra um tema só. Noturno corrigido e
   legível: título em vermelho vivo/claro sobre o fundo escuro. */
const L14_KEY = "entrelinhas-layout15-v1";
const L14_FAV_KEY = "entrelinhas-layout15-favs-v1";
try {
  ["entrelinhas-layout49-v1", "entrelinhas-layout49-favs-v1", "entrelinhas-layout49-prev-v1"]
    .forEach(k => localStorage.removeItem(k));
} catch (e) { /* sem armazenamento local */ }

const L9 = { id: "l11", n: 9, name: "Vermelho estrela", ref: "apresentação vermelha com selos",
  light: { bg: "#f4f1ea", panel: "#ece6da", card: "#ffffff", ink: "#1c1a18", ink2: "#403c38", muted: "#5f574f", accent: "#c2150c", onaccent: "#ffffff", border: "#ddd2c2", soft: "#fbe3df", soft2: "#f6e8d8" },
  dark: { bg: "#1a1210", panel: "#251916", card: "#2e1e19", ink: "#fff3ec", ink2: "#f0d8cc", muted: "#dcb7a6", accent: "#ff7a6b", onaccent: "#2a0a06", border: "#6b4438", soft: "#4d241c", soft2: "#42301a" } };

/* migração: qualquer layout antigo (ou nenhum) cai para o 9;
   quem já está no 9 continua. Favoritos podados para só o 9. */
try {
  localStorage.setItem(L14_KEY, L9.id);
  const f = JSON.parse(localStorage.getItem(L14_FAV_KEY) || "[]");
  const favs = Array.isArray(f) && f.includes(L9.id) ? [L9.id] : [];
  localStorage.setItem(L14_FAV_KEY, JSON.stringify(favs));
} catch (e) { /* sem armazenamento local */ }

function l9Apply() {
  const dark = document.documentElement.dataset.theme === "dark";
  const p = dark ? L9.dark : L9.light;
  const b = document.body;
  const vars = {
    "--l14-bg": p.bg, "--l14-panel": p.panel, "--l14-card": p.card,
    "--l14-ink": p.ink, "--l14-ink2": p.ink2, "--l14-muted": p.muted,
    "--l14-accent": p.accent, "--l14-onaccent": p.onaccent,
    "--l14-border": p.border, "--l14-soft": p.soft, "--l14-soft2": p.soft2,
    "--l14-glass": `color-mix(in srgb, ${p.card} 88%, transparent)`,
  };
  Object.entries(vars).forEach(([k, v]) => b.style.setProperty(k, v));
  b.dataset.l14 = String(L9.n);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = p.bg;
}
l9Apply();
/* claro/noturno do app troca a paleta do tema junto */
new MutationObserver(l9Apply)
  .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
window.__L14__ = { layouts: [L9], current: () => L9.id };
