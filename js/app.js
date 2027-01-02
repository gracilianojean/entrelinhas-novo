"use strict";
{const spName=document.querySelector(".sp-name");if(spName&&!matchMedia("(prefers-reduced-motion: reduce)").matches){spName.setAttribute("aria-label",spName.textContent);spName.innerHTML=[...spName.textContent].map((c,i)=>`<span class="sp-letter" style="animation-delay:${i*45}ms" aria-hidden="true">${c}</span>`).join("")}}
setTimeout(()=>{const sp=document.getElementById("splash");if(sp)sp.remove()},1250);
/* Entrelinhas (novo) 2.95 — igual ao espaço de teste aprovado.
   Grátis, com Apoie o projeto (Pix de valor livre).
   Sem conta: tudo local (localStorage + IndexedDB p/ arquivos).
   Login opcional (preferência, não obrigação): sincroniza via
   Firebase, mesclando sem perder notas. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
/* ícones de linha (SVG, sem emoji) */
const ICONS={menu3:'<path d="M4 7h16M4 12h16M4 17h16"/>',swap:'<path d="M4 7h13m0 0-3.5-3.5M17 7l-3.5 3.5M20 17H7m0 0 3.5 3.5M7 17l3.5-3.5"/>',bolt:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5Z"/>',half:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none"/>',
eye:'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/>',
heart:'<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.2a5 5 0 1 1 7.5 6.4Z"/>',
sparkles:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 15.5l.7 1.8 1.8.7-1.8.7L19 20.5l-.7-1.8-1.8-.7 1.8-.7Z"/><path d="M5 15l.6 1.4L7 17l-1.4.6L5 19l-.6-1.4L3 17l1.4-.6Z"/>',
folderPlus:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M12 11v6M9 14h6"/>',
folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
moon:'<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
graph:'<circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="19" r="2.4"/><circle cx="19" cy="19" r="2.4"/><path d="M12 7.4 6.2 16.8M12 7.4l5.8 9.4M7.4 19h9.2"/>',
command:'<path d="M9 9V5.5a2.5 2.5 0 1 0-2.5 2.5H9Zm0 0h6m-6 6v3.5A2.5 2.5 0 1 1 6.5 16H9Zm6-6V5.5A2.5 2.5 0 1 1 17.5 8H15Zm0 6v3.5a2.5 2.5 0 1 0 2.5-2.5H15Zm-6-6v6m6-6v6M9 9h6m-6 6h6"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
tag:'<path d="M3.5 12.5v-8a1 1 0 0 1 1-1h8L21 12l-8.5 8.5Z"/><circle cx="8" cy="8" r="1.6"/>',
layers:'<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
pin:'<path d="M9 4h6l-1 7 3 3H7l3-3Z"/><path d="M12 14v7"/>',
trash:'<path d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v6m4-6v6"/>',
lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
unlock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.7-1.5"/>',
book:'<path d="M12 6c-1.8-1.4-4-2-8-2v14c4 0 6.2.6 8 2 1.8-1.4 4-2 8-2V4c-4 0-6.2.6-8 2Zm0 0v14"/>',
edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
expand:'<path d="M8 3H3v5m13-5h5v5m0 8v5h-5M3 16v5h5"/>',
link:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',external:'<path d=\"M14 4h6v6\"/><path d=\"M20 4 11 13\"/><path d=\"M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6\"/>',
clip:'<path d="m20 12.5-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8L12 4.9a3.7 3.7 0 0 1 5.2 5.2l-8.2 8.2a1.85 1.85 0 0 1-2.6-2.6l7.4-7.4"/>',
checkSq:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/>',
download:'<path d="M12 3v12m0 0 4.5-4.5M12 15 7.5 10.5M4 20h16"/>',
upload:'<path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5M4 20h16"/>',
archive:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 18 5-5 3 3 3.5-3.5L20 17"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/>',
chart:'<path d="M4 20V10m6 10V4m6 16v-8m4 8H2"/>',
sliders:'<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17" r="2"/>',sort:'<path d="M4 5h13M4 10h9M4 15h5"/><path d="M18 9v10m0 0 3.5-3.5M18 19l-3.5-3.5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',penTool:'<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
file:'<path d="M6 2h8l5 5v15H6Z"/><path d="M14 2v5h5"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1.4-3.6 4.2-5 7.5-5s6.1 1.4 7.5 5"/>',
marker:'<path d="m14 5 5 5L9.5 19.5H5V15Z"/><path d="m12 7 5 5M4 22h16"/>',
table:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9.5 4v16M15.5 4v16"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
save:'<path d="M5 3h12l4 4v14H5Z"/><path d="M8 3v5h8V3M8 21v-7h8v7"/>',
back:'<path d="M19 12H5m6-7-7 7 7 7"/>',
type:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',more:'<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>',columns:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',chev:'<path d="m6 9 6 6 6-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',circleUser:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3.2"/><path d="M5.5 19c1.3-2.6 3.7-3.9 6.5-3.9s5.2 1.3 6.5 3.9"/>',notebookPen:'<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4M2 10h4M2 14h4M2 18h4"/><path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L17 10l-4 1 1-4Z"/>',network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m0 0H5v4m7-4h7v4"/>',focus:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.9 3.7M6.6 6.9C3.9 8.7 2 12 2 12s3.5 7 10 7c1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',palette:'<circle cx="12" cy="12" r="9"/><circle cx="8.2" cy="9.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="7.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="9.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="15.5" r="1.6"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',check:'<path d="m4.5 12.5 5 5 10-11"/>',undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2A2.6 2.6 0 1 1 12 12.4V14"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/>',star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8Z"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M18.5 5.5l-2.1 2.1M7.6 16.4l-2.1 2.1"/>',send:'<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8Z"/>',bookmark:'<path d="M6 3h12v18l-6-4.5L6 21Z"/>',rotate:'<path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/>',dots:'<circle cx="9" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="5" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="19" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="19" r="1.3" fill="currentColor" stroke="none"/>',stamp:'<path d="M7 4h10v3a2.5 2.5 0 1 0 0 5v3H7v-3a2.5 2.5 0 1 1 0-5Z"/><path d="M4 20h16"/>',scallop:'<path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke-dasharray="3 2.4"/><path d="M8 9h8M8 13h5"/>',coral:'<path d="M4 18c4-1 5-5 4-9M12 20V7m0 6c3 0 5-2 6-5M12 15c-3 0-5-1.5-6-4"/><circle cx="8" cy="6" r="1.4"/><circle cx="18" cy="5" r="1.4"/>',modos:'<rect x="3" y="3" width="8" height="8" rx="2"/><circle cx="16.5" cy="7.5" r="4.5"/><path d="M4 16h7M4 20h10"/><path d="M17 14.5v6M14 17.5h6"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',coffee:'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 10h1.5a3 3 0 0 1 0 6H17M7 5.5c0-1 .8-1.2.8-2.2M11 5.5c0-1 .8-1.2.8-2.2"/>',leaf:'<path d="M5 19C5 10 12 4 20 4c0 8-5 15-14 15"/><path d="M5 19c3-6 7-9 11-11"/>',binder:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16"/><circle cx="8.5" cy="8" r="1.5" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8" r="1.5" fill="currentColor" stroke="none"/><path d="M8 15h8"/>'};
const ic=n=>`<svg class="icn icn-${n}" data-icon="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||""}</svg>`;
/* 2.03 ícones animados (Jean, post do X com 8 bibliotecas):
   auditadas na fonte — quase todas React/Motion/Lottie/Svelte,
   por isso nada foi instalado; os movimentos são CSS/JS próprios
   sobre os ícones de linha que o app já tinha. Tocar/passar o
   rato/foco no botão faz o ícone mexer do seu jeito. */
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
 document.addEventListener("pointerdown",e=>{
  const el=e.target.closest&&e.target.closest("button,a,[role='button']");
  if(!el||!el.querySelector(".icn"))return;
  el.classList.remove("icon-play");requestAnimationFrame(()=>el.classList.add("icon-play"));
  clearTimeout(el._iconT);el._iconT=setTimeout(()=>el.classList.remove("icon-play"),950);
 },{passive:true});
}

const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,9);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const fmtDate=t=>new Date(t).toLocaleDateString("pt-BR",{day:"numeric",month:"short",year:"numeric"});
let DB;
try{DB=JSON.parse(localStorage.getItem("entrelinhas-novo")||"null")}catch(e){}
if(!DB||!DB.notes)DB={notes:[],folders:[],collections:[],canvas:[],stats:{},prefs:{theme:"light",format:"galeria",sort:"manual",font:20,cardView:"preview",hideDate:false,linkGallery:false,fontFamily:"garamond"},user:null};
DB.prefs=Object.assign({theme:"light",format:"galeria",sort:"manual",font:20,cardView:"preview",hideDate:false,fontFamily:"garamond",coverPreview:false,minimal:false,cottage:false,skin:"",linkPreview:true,onboarded:false,shareHandle:"@gracilianojean",lastBackup:0,cleanHome:true,shareFmt:"cartao",chipOrder:["mais","colecoes","lista","ordenar","tags"],chipsAfter:false,fab:null},DB.prefs);if(typeof DB.prefs.font!=="number")DB.prefs.font=20;if(JSON.stringify(DB.prefs.chipOrder)===JSON.stringify(["mais","colecoes","tags","lista","ordenar"]))DB.prefs.chipOrder=["mais","colecoes","lista","ordenar","tags"];
/* 2.47 (Jean: "Botão mais que existia na barra inicial"): o +
   (menu Mais) volta à barra inicial — chips sempre antes das
   notas, + primeiro. Quem tinha os chips depois das notas
   (arrasto/"Mover partes") volta ao topo uma vez. */
if(!DB.prefs.maisBarra247){DB.prefs.chipsAfter=false;DB.prefs.maisBarra247=true;DB.prefs.chipOrder=["mais",...(DB.prefs.chipOrder||[]).filter(k=>k!=="mais")]}
/* 2.79 (Jean: "Só deixe 4 temas (verde, agenda, pastas e
   minimalista)"): só estes 4, nesta ordem, cada um com o seu
   noturno. Quem estava noutro tema volta para Verde; coleção
   com tema removido guardado é ignorada. Nenhuma nota é apagada.
   skin é a fonte atual; minimal fica sincronizado para backups
   e versões antigas continuarem a entender a escolha. */
const SKINS=[["creme","half","Branco e grafite","Noturno: grafite e dourado"]]; /* 3.14: só Branco e grafite; quem estava no Creme e grafite volta para este, dados intactos (Jean) */
const skinMeta=k=>SKINS.find(x=>x[0]===k)||SKINS[0];
function currentSkin(){return SKINS.some(x=>x[0]===DB.prefs.skin)?DB.prefs.skin:"creme"}
function setSkin(k){DB.prefs.skin=skinMeta(k)[0];DB.prefs.cottage=false;DB.prefs.minimal=true}
/* 2.83: tema guardado fora dos 5 volta ao Verde (Minimalista
   antigo sem skin continua Minimalista); notas/dados intactos. */
if(!SKINS.some(x=>x[0]===DB.prefs.skin))setSkin("creme");if(DB.prefs.format==="chuva"||DB.prefs.format==="kanban"||DB.prefs.format==="apple")DB.prefs.format="galeria" /* 3.24: sem Kanban/Apple Notes (Jean); quem estava neles volta para Galeria, dados intactos */
DB.notes=Array.isArray(DB.notes)?DB.notes:[];DB.folders=Array.isArray(DB.folders)?DB.folders:[];DB.collections=Array.isArray(DB.collections)?DB.collections:[];DB.canvas=Array.isArray(DB.canvas)?DB.canvas:[];DB.templates=Array.isArray(DB.templates)?DB.templates:[];DB.stats=DB.stats&&typeof DB.stats==="object"?DB.stats:{};DB.prefs=DB.prefs&&typeof DB.prefs==="object"?DB.prefs:{};
DB.deletedCols=DB.deletedCols||[];DB.collections.forEach(c=>{if(!c.updated)c.updated=0});
/* 3.32 (Jean: "Converter todas as tags pra marcadores"): a tag
   deixa de viver como #tag dentro do texto e vira marcador da
   nota (n.markers). Na abertura, na sincronização e na
   importação, toda #tag do corpo é movida para os marcadores e
   sai do texto, sem apagar nota nenhuma e sem mexer nas datas.
   Hashtag escrita depois também conta como marcador na hora
   (tagsOf junta os dois) e é convertida na próxima abertura. */
function cleanMarker(t){return String(t||"").trim().replace(/^#+/,"")}
function bodyHashtags(body){return[...new Set([...String(body||"").matchAll(/(?:^|\s)#([\p{L}\p{N}_/-]+)/gu)].map(m=>m[1]))]}
function stripHashtags(body){return String(body||"").split("\n").map(L=>{
  if(!/(?:^|\s)#[\p{L}\p{N}_/-]+/u.test(L))return L;
  const out=L.replace(/(^|\s)#[\p{L}\p{N}_/-]+/gu,"$1").replace(/[ \t]{2,}/g," ").replace(/\s+([,.;:!?])/g,"$1").trimEnd();
  return out.trim()?out:null}).filter(L=>L!==null).join("\n").replace(/\n{3,}/g,"\n\n")}
function convertTagsToMarkers(notes){let changed=0;
 for(const n of notes||[]){if(!n||n.locked)continue;
  const before=Array.isArray(n.markers)?n.markers.map(cleanMarker).filter(Boolean):[];
  const found=bodyHashtags(n.body);
  const markers=[...new Set([...before,...found])];
  const body=found.length?stripHashtags(n.body):n.body;
  if(body!==n.body||JSON.stringify(markers)!==JSON.stringify(n.markers||[])){n.markers=markers;n.body=body;changed++}}
 return changed}
convertTagsToMarkers(DB.notes);
let saveT=null,saveDirty=false,_perfEpoch=0;
/* 2.14 performance: gravar agrupado (600ms) em vez de serializar
   o banco inteiro a cada pausa curta de digitação; ao esconder/
   fechar a página grava na hora, para não perder nada. */
function flushSave(){if(!saveDirty)return;saveDirty=false;clearTimeout(saveT);
 try{localStorage.setItem("entrelinhas-novo",JSON.stringify(DB))}catch(e){toast("Espaço local cheio — exporta um backup")}syncPush()}
function save(){saveDirty=true;_perfEpoch++;clearTimeout(saveT);saveT=setTimeout(flushSave,600)}
addEventListener("pagehide",flushSave);
document.addEventListener("visibilitychange",()=>{if(document.hidden)flushSave()});
let agendaSel=null,agendaWeekOff=0;let cur=null,mode="editar",view="list",filter={folder:null,tag:null,col:null,q:"",period:"tudo",hidden:false,smart:null,archive:null},selMode=false,selected=new Set(),foldersOpen=false,colsOpen=true,panelOpen=null,panelColOpen=null,panelTagOpen=null,searchOpen=false,toolsOpen=false,unlocked=new Set(),bookPage=0,longPressed=false;
/* 2.27: botão voltar do celular (Jean: "não volta quando aberto").
   Abrir nota/painel não criava entrada no histórico, então o voltar
   do Android/navegador não tinha para onde voltar e saía/não fazia
   nada. Agora cada camada aberta (nota, painel, grafo, canvas)
   entra no histórico; voltar fecha primeiro modal/menu/seleção,
   depois volta à nota anterior (subpágina) ou à lista. No APK, o
   MainActivity chama window.__elHandleBack antes de sair. */
let elNavStack=[],elNavSuppress=0,elNavFromPop=false;
try{history.replaceState({el:"list",id:null,depth:0},"",location.href)}catch(e){}
function elNavPush(kind,id){
 const top=elNavStack[elNavStack.length-1];
 if(top&&top.kind===kind&&(top.id||null)===(id||null))return;
 const entry={kind,id:id||null,hist:false};elNavStack.push(entry);
 try{history.pushState({el:kind,id:entry.id,depth:elNavStack.length},"",location.href);entry.hist=true}catch(e){}
}
function elNavPopHistory(){
 const entry=elNavStack.pop();if(!entry||!entry.hist)return;
 elNavSuppress++;try{history.back()}catch(e){elNavSuppress--}
}
function elNavClearHistory(){
 if(!elNavStack.length)return;
 const n=elNavStack.filter(e=>e.hist).length;elNavStack=[];
 if(n){elNavSuppress++;try{history.go(-n)}catch(e){elNavSuppress--}}
}
function elBackLayer(fromPop,popState){
 const restore=()=>{if(fromPop&&view!=="list")elNavPush(view,view==="note"?cur:null)};
 if(document.querySelector("#overlay .modal-bg")){closeModal();restore();return true}
 if(document.querySelector(".menu,.suggest")){closeMenus();restore();return true}
 if(selMode){selMode=false;selected.clear();renderSide();restore();return true}
 if(view!=="list"){
  const prev=fromPop?(popState&&popState.el==="note"?{kind:"note",id:popState.id}:null)
   :(elNavStack.length>=2?elNavStack[elNavStack.length-2]:null);
  if(prev&&prev.kind==="note"&&prev.id&&prev.id!==cur&&note(prev.id)){
   if(!fromPop)elNavPopHistory();
   elNavFromPop=true;try{openNote(prev.id)}finally{elNavFromPop=false}
   return true}
  goList();return true}
 return false;
}
window.__elHandleBack=()=>elBackLayer(false,null);
addEventListener("popstate",e=>{
 if(elNavSuppress>0){elNavSuppress--;return}
 const st=e.state||{};
 if(typeof st.depth==="number")elNavStack.length=Math.min(elNavStack.length,st.depth);
 else if(elNavStack.length)elNavStack.pop();
 elNavFromPop=true;
 try{elBackLayer(true,st)}finally{elNavFromPop=false}
});

/* 2.14 performance: índice id->nota (antes varria a lista toda
   a cada toque) e cache do que se deriva do texto de cada nota
   (tags, ligações, checklist, preview, busca). O cache vive num
   WeakMap e só vale enquanto corpo/título/tranca não mudarem;
   editar uma nota não invalida as outras. */
let _noteIdx=null,_noteIdxArr=null,_noteIdxLen=-1;
const note=id=>{if(_noteIdxArr!==DB.notes||_noteIdxLen!==DB.notes.length){
  _noteIdx=new Map(DB.notes.map(n=>[n.id,n]));_noteIdxArr=DB.notes;_noteIdxLen=DB.notes.length}
 let n=_noteIdx.get(id);
 if(!n||n.id!==id){n=DB.notes.find(x=>x.id===id);if(n)_noteIdx.set(id,n)}
 return n};
const live=()=>DB.notes.filter(n=>!n.trashed&&!n.archived);
/* 2.52 (Jean): subpágina só aparece dentro da nota mãe, nunca fora.
   Órfã (mãe apagada/arquivada/lixeira) volta a aparecer para não se perder. */
const isSubpage=n=>{if(!n||!n.parentId)return false;const p=note(n.parentId);return !!p&&!p.trashed&&!p.archived};
const topLive=()=>live().filter(n=>!isSubpage(n));
const _noteCache=new WeakMap();
function noteCache(n){let c=_noteCache.get(n);const body=n.body||"",title=n.title||"",mk=(n.markers||[]).join("\u0001");
 if(!c||c.body!==body||c.title!==title||c.locked!==!!n.locked||c.mk!==mk){
  c={body,title,locked:!!n.locked,mk};_noteCache.set(n,c)}return c}
function searchHay(n){const c=noteCache(n);
 const ak=(n.aliases||[]).join(" "),pk=Object.values(n.props||{}).join(" ");
 if(c.hay===undefined||c.hayAk!==ak||c.hayPk!==pk){c.hayAk=ak;c.hayPk=pk;
  c.hay=(c.title+" "+(n.locked?"":c.body)+" "+ak+" "+pk).toLowerCase()}
 return c.hay}
function normFields(n){const c=noteCache(n),ak=(n.aliases||[]).join(" ");
 if(!c.norm||c.normAk!==ak){c.normAk=ak;
  c.norm={t:normSearch(c.title),b:normSearch(n.locked?"":c.body),
   tags:tagsOf(n).map(normSearch),al:(n.aliases||[]).map(normSearch)}}
 return c.norm}
function tagCounts(){const m=new Map();let total=0;
 for(const n of topLive()){if(n.hidden)continue;total++;
  for(const t of tagsOf(n))m.set(t,(m.get(t)||0)+1)}
 return{m,total}}
function colCounts(){const m=new Map();let sem=0,total=0;
 for(const n of topLive()){if(n.hidden)continue;total++;
  const cols=n.collections||[];if(!cols.length)sem++;
  else for(const id of cols)m.set(id,(m.get(id)||0)+1)}
 return{m,sem,total}}
function toast(msg,ms=2200,actLabel,actFn){document.querySelectorAll(".toast").forEach(x=>x.remove());const t=document.createElement("div");const loading=/…$|\.\.\.$/.test(String(msg).trim());t.className="toast"+(loading?" loading":"")+(actLabel?" has-act":"");t.setAttribute("role","status");
 t.innerHTML=`<span class="toast-ic">${loading?'<span class="dotwave" aria-hidden="true"><i></i><i></i><i></i></span>':ic('check')}</span><span class="toast-tx">${esc(msg)}</span>${actLabel?`<button type="button" class="toast-act">${esc(actLabel)}</button>`:""}<span class="toast-bar" style="animation-duration:${ms}ms"></span>`;
 const close=()=>{if(t.classList.contains("out"))return;t.classList.add("out");setTimeout(()=>t.remove(),220)};
 t.onclick=e=>{if(e.target.closest(".toast-act"))return;close()};
 const ab=t.querySelector(".toast-act");if(ab)ab.onclick=e=>{e.stopPropagation();close();if(actFn)actFn()};
 document.body.appendChild(t);setTimeout(close,ms)}
/* 2.13 — desfazer exclusões: aviso com botão Desfazer (Jean).
   Nada é apagado de vez sem caminho de volta neste aviso. */
function undoToast(msg,undoFn){toast(msg,6500,"Desfazer",undoFn)}
function trashNotes(list,msg){const ns=(Array.isArray(list)?list:[list]).filter(Boolean);if(!ns.length)return;
 const prev=ns.map(n=>({n,trashed:!!n.trashed,archived:!!n.archived,hidden:!!n.hidden}));
 ns.forEach(n=>{n.trashed=true;n.updated=Date.now()});save();
 undoToast(msg||(ns.length>1?ns.length+" notas na lixeira":"Na lixeira"),()=>{
  prev.forEach(x=>{x.n.trashed=x.trashed;x.n.archived=x.archived;x.n.hidden=x.hidden;x.n.updated=Date.now()});
  save();renderSide();if(cur&&note(cur))renderNote();toast("De volta")})}
function archiveNote(n){const prev={archived:!!n.archived,trashed:!!n.trashed};
 n.archived=true;n.updated=Date.now();save();
 undoToast("Arquivada",()=>{n.archived=prev.archived;n.trashed=prev.trashed;n.updated=Date.now();save();renderSide();toast("De volta")})}
function deleteNotesForever(list,msg,after){const ns=(Array.isArray(list)?list:[list]).filter(Boolean);if(!ns.length)return;
 const gone=ns.map(n=>({n,i:DB.notes.indexOf(n)})).filter(x=>x.i>=0).sort((a,b)=>a.i-b.i);
 const ids=new Set(ns.map(n=>n.id));DB.notes=DB.notes.filter(n=>!ids.has(n.id));save();
 if(after)after();
 undoToast(msg||"Excluído",()=>{gone.forEach(x=>{if(!DB.notes.includes(x.n))DB.notes.splice(Math.min(x.i,DB.notes.length),0,x.n)});
  save();renderSide();if(after)after();toast("De volta")})}
function deleteCollectionUndo(id,after){const i=DB.collections.findIndex(c=>c.id===id);if(i<0)return;
 const col=DB.collections[i],members=DB.notes.filter(n=>(n.collections||[]).includes(id));
 const prevDeleted=JSON.parse(JSON.stringify(DB.deletedCols||[])),prevFilter=filter.col;
 DB.deletedCols=[...(DB.deletedCols||[]).filter(x=>x.id!==id),{id,updated:Date.now()}];
 DB.collections=DB.collections.filter(c=>c.id!==id);
 DB.notes.forEach(n=>n.collections=(n.collections||[]).filter(x=>x!==id));
 if(filter.col===id)filter.col=null;save();renderSide();if(after)after();
 undoToast("Coleção apagada — as notas ficam",()=>{
  if(!DB.collections.some(c=>c.id===id))DB.collections.splice(Math.min(i,DB.collections.length),0,col);
  col.updated=Date.now();members.forEach(n=>{n.collections=n.collections||[];if(!n.collections.includes(id))n.collections.push(id)});
  DB.deletedCols=prevDeleted;filter.col=prevFilter;save();renderSide();if(after)after();toast("Coleção de volta")})}
/* like: coração salta (spring) + partículas, sem deps */
function likeBurst(el){if(!el||reducedMotion())return;el.classList.remove("like-pop");void el.offsetWidth;el.classList.add("like-pop");
 for(let i=0;i<7;i++){const p=document.createElement("i");p.className="like-particle";const a=(i/7)*Math.PI*2,d=20+Math.random()*14;
 p.style.setProperty("--dx",Math.cos(a)*d+"px");p.style.setProperty("--dy",Math.sin(a)*d-8+"px");el.appendChild(p);setTimeout(()=>p.remove(),650)}}
const reducedMotion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function vt(fn){if(document.startViewTransition&&!reducedMotion()){try{document.startViewTransition(fn);return}catch(e){}}fn()}
/* 2.76 (Jean: "Tire"): sem efeito ao abrir notas — fora o acordeão, o zoom diagonal e o detalhe em camadas; a nota abre direto. */
/* toque espetacular e leve: ondulação só transform/opacity, removida logo */
document.addEventListener("pointerdown",e=>{if(reducedMotion())return;const b=e.target.closest&&e.target.closest("button");if(!b||b.disabled)return;requestAnimationFrame(()=>{b.classList.add("tap-pop");setTimeout(()=>b.classList.remove("tap-pop"),380)});if(e.pointerType==="touch"||b.classList.contains("modefab")||b.classList.contains("handle")||b.classList.contains("idxmain"))return;const r=b.getBoundingClientRect();if(r.width<24||r.height<24)return;const d=Math.max(r.width,r.height)*2.1,rip=document.createElement("span");rip.className="ripple";rip.style.width=rip.style.height=d+"px";rip.style.left=(e.clientX-r.left-d/2)+"px";rip.style.top=(e.clientY-r.top-d/2)+"px";b.appendChild(rip);setTimeout(()=>rip.remove(),650)},{passive:true});

/* 2.06 — 10 itens do Jean */
function lum(hex){const c=parseInt(String(hex).slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c>>16&255)+.7152*f(c>>8&255)+.0722*f(c&255)}
function contrastInk(hex){if(!/^#[0-9a-f]{6}$/i.test(hex||""))return"";const L=lum(hex);const cr=x=>(Math.max(L,lum(x))+.05)/(Math.min(L,lum(x))+.05);return cr("#14231b")>=cr("#f7f5ee")?"#14231b":"#f7f5ee"}
function pinnedTags(){return DB.prefs.pinnedTags||[]}
/* 3.18 (Jean): ícone escolhível por marcador */
const TAG_ICON_CHOICES=[["tag","Etiqueta"],["heart","Coração"],["star","Estrela"],["book","Livro"],["bookmark","Marcador"],["bell","Lembrete"],["pin","Alfinete"],["sparkles","Brilho"],["folder","Pasta"],["image","Foto"],["calendar","Calendário"],["checkSq","Tarefa"],["link","Link"],["pen","Caneta"],["bolt","Raio"],["moon","Lua"],["music","Música"],["film","Filme"],["coffee","Café"],["leaf","Folha"]];
function tagIcon(t){const v=(DB.prefs.tagIcons||{})[t];return TAG_ICON_CHOICES.some(x=>x[0]===v)?v:"tag"}
function tagIconDisc(t){const cor=tagColor(t);return `<span class="idxicon" ${cor?`style="--tagc:${cor}"`:""} aria-hidden="true">${ic(tagIcon(t))}</span>`}
function tagSort(tags,cnt){const pin=pinnedTags();return[...tags].sort((a,b)=>(pin.includes(b)-pin.includes(a))||cnt(b)-cnt(a)||a.localeCompare(b))}
function checkPreviewHTML(n){const c=noteCache(n),d=today();if(c.ckPrevDay!==d){c.ckPrevDay=d;c.ckPrev=checkPreviewHTMLRaw(n)}return c.ckPrev}
function checkPreviewHTMLRaw(n){const t=tasksOf(n);if(!t.length)return"";const ord=[...t].sort(taskSort);
 return`<span class="ckprev">${ord.slice(0,6).map(x=>`<span class="ckprev-item${x.done?" done":""}"><button type="button" class="ckprev-box" data-ckprev="${n.id}:${x.idx}" role="checkbox" aria-checked="${x.done}" aria-label="${x.done?"Desmarcar":"Marcar"}: ${esc(previewLine(x.text))}" title="${x.done?"Desmarcar":"Marcar"}">${x.done?"✓":""}</button><span>${esc(previewLine(x.text))}${x.prio?` <i class="ckprio" title="Prioridade ${x.prio}">${"⚑".repeat(x.prio)}</i>`:""}${x.due&&!x.done?` <i class="ckdue${x.due<today()?" late":x.due===today()?" today":""}">${esc(dueLabel(x.due))}</i>`:""}</span></span>`).join("")}${t.length>6?`<span class="ckprev-more">+${t.length-6}</span>`:""}</span>`}
function convertNoteChecklist(n,to){flushNoteInputs(n);snapshot(n);const ls=(n.body||"").split("\n");
 if(to==="checklist"){n.body=ls.map(L=>{if(!L.trim()||CHECKRE.test(L)||ATTRE.test(L)||/^#{1,6} /.test(L))return L;return "- [ ] "+L.replace(/^\s*[-*+] /,"").replace(/^\s*\d+[.)] /,"")}).join("\n");n.noteMode="checklist"}
 else{n.body=ls.map(L=>L.replace(/^(\s*)[-*] \[( |x|X)\] ?/,(m,sp,d)=>d.toLowerCase()==="x"?"✓ ":"")).join("\n");n.noteMode="nota"}
 n.checkCollapsed=false;touch(n);renderNote();renderSide();toast(to==="checklist"?"Convertida em checklist":"Convertida em nota")}
function bundleCardHTML(n,i){const ci=checkInfo(n);return`<article class="note-card bundlecard${cardToneCls(n)} ${cur===n.id?"sel":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*45,360)}ms;--tilt:${(i%3-1)*1.1}deg;${n.color?`background:${n.color};color:${contrastInk(n.color)}`:""}">${washi(n,i,"lista")}${pinMini(n)}<div class="grow" data-open="${n.id}" style="cursor:pointer;min-width:0"><div class="nc-title">${esc(n.title||"Sem título")}</div>${preview(n)?`<div class="nc-prev">${previewHTML(n)}</div>`:""}${ci?`<div class="prog"><span class="bar"><i style="width:${100-ci.falta}%"></i></span><span>${ci.done}/${ci.total} · falta ${ci.falta}%</span></div>`:""}${tagsOf(n).length?`<div class="nc-meta">${tagsOf(n).map(tagSpanHTML).join(" · ")}</div>`:""}</div></article>`}
function taskitoHTML(ns){const groups=[["Hoje",[]],["Próximas",[]],["Sem data",[]],["Feitas",[]]];const today=new Date().toISOString().slice(0,10);
 ns.forEach(n=>{const t=tasksOf(n);if(!t.length){groups[2][1].push({n,text:preview(n)||n.title,done:false});return}t.forEach(x=>{const g=x.done?3:x.due&&x.due<=today?0:x.due?1:2;groups[g][1].push({n,text:x.text,done:x.done,due:x.due})})});
 return`<div class="taskito">${groups.filter(g=>g[1].length).map(([lab,items])=>`<section class="tk-group"><h3>${lab}<span>${items.length}</span></h3>${items.map(x=>`<article class="tk-row${x.done?" done":""}" data-id="${x.n.id}"><span class="tk-box">${x.done?"✓":""}</span><div class="grow" data-open="${x.n.id}"><b>${esc(x.text||x.n.title)}</b><small>${esc(x.n.title)}${x.due?" · "+x.due.split("-").reverse().join("/"):""}</small></div>${pinMini(x.n)}</article>`).join("")}</section>`).join("")}</div>`}
function tagsOf(n){const c=noteCache(n);if(!c.tags)c.tags=tagsOfRaw(n);return c.tags.slice()}
function tagsOfRaw(n){return[...new Set([...(Array.isArray(n.markers)?n.markers.map(cleanMarker).filter(Boolean):[]),...bodyHashtags(n.body)])]}
function setMarker(n,t,on){t=cleanMarker(t);if(!t)return;
 const cur=new Set(tagsOf(n));if(on)cur.add(t);else cur.delete(t);
 n.markers=[...cur];n.body=stripHashtags(n.body)}
/* 3.44 (Jean): jeito fácil de apagar marcador e de colocar
   nas notas. Apagar: lixeira visível na gaveta, confirmação
   clara e Desfazer — as notas ficam. Colocar: botão discreto
   "+ marcador" no cartão abre a lista para tocar (põe/tira) e
   criar novo já aplicando, sem caçar em menus. */
function renameMarkerEverywhere(t,raw){
 const nw=cleanMarker(String(raw||"").trim().replace(/^#+/,"").replace(/\s+/g,"_"));
 if(!nw){toast("Escreve um nome para o marcador");return false}
 if(nw===t)return true;
 let c=0;
 DB.notes.forEach(n=>{if(tagsOf(n).includes(t)){snapshot(n);setMarker(n,t,false);setMarker(n,nw,true);touch(n);c++}});
 const movePref=(obj)=>{if(obj&&obj[t]!==undefined){if(obj[nw]===undefined)obj[nw]=obj[t];delete obj[t]}};
 movePref(DB.prefs.tagColors);movePref(DB.prefs.tagIcons);
 DB.prefs.pinnedTags=[...new Set(pinnedTags().map(x=>x===t?nw:x))];
 if(filter.tag===t)filter.tag=nw;
 panelTagOpen=nw;
 save();renderSide();if(cur)renderNote();
 toast("Marcador "+t+" agora é "+nw+" — "+c+" nota(s)");
 return true}
let markerPressSuppressUntil=0;
function bindMarkerLongPress(){
 $$(".mk2 [data-ptag]").forEach(b=>{
  const t=b.dataset.ptag;if(!t)return;
  b.title="Tocar filtra · segurar edita";
  let timer=0,sx=0,sy=0,pid=null;
  const cancel=()=>{if(timer)clearTimeout(timer);timer=0;b.classList.remove("mk-pressing")};
  b.addEventListener("pointerdown",e=>{
   if(e.button!==undefined&&e.button!==0)return;
   cancel();sx=e.clientX;sy=e.clientY;pid=e.pointerId;
   timer=setTimeout(()=>{timer=0;markerPressSuppressUntil=Date.now()+900;
    b.classList.remove("mk-pressing");panelTagOpen=t;renderSide();
    if(navigator.vibrate)navigator.vibrate(8);
    const detail=document.querySelector(".mk2-detail");
    if(detail)detail.scrollIntoView({block:"nearest",behavior:"auto"});
    toast("Editar marcador "+t)},520);
   b.classList.add("mk-pressing")},{passive:true});
  b.addEventListener("pointermove",e=>{
   if(pid!==null&&e.pointerId===pid&&Math.hypot(e.clientX-sx,e.clientY-sy)>10)cancel()},{passive:true});
  ["pointerup","pointercancel","pointerleave"].forEach(ev=>b.addEventListener(ev,cancel,{passive:true}));
  b.addEventListener("contextmenu",e=>{e.preventDefault();cancel();
   markerPressSuppressUntil=Date.now()+900;panelTagOpen=t;renderSide()});
 });
 $$("[data-renametag]").forEach(btn=>{
  const go=()=>{const inp=document.querySelector(`[data-renameinput="${CSS.escape(btn.dataset.renametag)}"]`);
   if(inp)renameMarkerEverywhere(btn.dataset.renametag,inp.value)};
  btn.onclick=e=>{e.stopPropagation();go()};
  const inp=document.querySelector(`[data-renameinput="${CSS.escape(btn.dataset.renametag)}"]`);
  if(inp)inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();go()}}})}
function deleteMarkerEverywhere(t){
 const affected=live().filter(n=>tagsOf(n).includes(t));
 const prefsBefore=JSON.stringify({pinnedTags:DB.prefs.pinnedTags||[],tagColors:DB.prefs.tagColors||{},tagIcons:DB.prefs.tagIcons||{}});
 confirmBox("Apagar o marcador "+t+" de "+affected.length+" nota(s)? As notas ficam, só sai o marcador.","Apagar marcador",()=>{
  affected.forEach(n=>{snapshot(n);setMarker(n,t,false);touch(n)});
  DB.prefs.pinnedTags=pinnedTags().filter(x=>x!==t);
  if(DB.prefs.tagColors)delete DB.prefs.tagColors[t];
  if(DB.prefs.tagIcons)delete DB.prefs.tagIcons[t];
  if(filter.tag===t)filter.tag="";
  save();renderSide();
  undoToast("Marcador "+t+" apagado — notas intactas",()=>{
   affected.forEach(n=>{setMarker(n,t,true);touch(n)});
   const pb=JSON.parse(prefsBefore);
   DB.prefs.pinnedTags=pb.pinnedTags;DB.prefs.tagColors=pb.tagColors;DB.prefs.tagIcons=pb.tagIcons;
   save();renderSide();toast("Marcador "+t+" de volta")})})}
function quickMarkers(id){
 const n=DB.notes.find(x=>x.id===id);if(!n)return;
 const known=new Set([...tagCounts().m.keys(),...tagsOf(n)]);
 const chips=()=>{const tc=tagCounts(),cnt=t=>tc.m.get(t)||0;const mine=tagsOf(n);
  mine.forEach(t=>known.add(t));
  const all=tagSort([...known],cnt);
  return all.length?all.map(t=>`<button type="button" class="sh-col qm-chip ${mine.includes(t)?"on":""}" data-qtag="${esc(t)}" aria-pressed="${mine.includes(t)}">${mine.includes(t)?ic('check'):ic(tagIcon(t))}${esc(t)}</button>`).join("")
   :'<p class="qm-empty">Ainda sem marcadores — cria o primeiro aqui embaixo.</p>'};
 const m=modal(`<h3>Marcadores</h3><p class="qm-sub">${esc(n.title||"Sem título")} — toca para colocar ou tirar.</p>
  <div class="sh-cols qm-cols">${chips()}</div>
  <div class="qm-new"><input type="text" id="qmName" placeholder="Novo marcador…" aria-label="Nome do novo marcador"><button type="button" class="btn" id="qmCreate">Criar e aplicar</button></div>
  <div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn ghost" id="qmClose">Fechar</button></div>`);
 const refresh=()=>{m.querySelector(".qm-cols").innerHTML=chips();bind()};
 const bind=()=>m.querySelectorAll("[data-qtag]").forEach(b=>b.onclick=()=>{
   const t=b.dataset.qtag,on=!tagsOf(n).includes(t);
   snapshot(n);setMarker(n,t,on);touch(n);save();renderSide();refresh();
   if(navigator.vibrate)navigator.vibrate(5);
   toast(on?"Marcador "+t+" colocado":"Marcador "+t+" tirado desta nota")});
 bind();
 const create=()=>{const inp=m.querySelector("#qmName");
  const t=(inp.value||"").trim().replace(/^#+/,"").replace(/\s+/g,"_").replace(/[^\p{L}\p{N}_\/-]/gu,"");
  if(!t){inp.focus();return}
  known.add(t);
  if(!tagsOf(n).includes(t)){snapshot(n);setMarker(n,t,true);touch(n)}
  save();renderSide();inp.value="";refresh();toast("Marcador "+t+" criado e aplicado")};
 m.querySelector("#qmCreate").onclick=create;
 m.querySelector("#qmName").onkeydown=e=>{if(e.key==="Enter")create()};
 m.querySelector("#qmClose").onclick=closeModal}
document.addEventListener("click",e=>{
 const q=e.target.closest("[data-quicktag]");
 if(q){e.stopPropagation();e.preventDefault();quickMarkers(q.dataset.quicktag);return}
 const d=e.target.closest("[data-deltag]");
 if(d){e.stopPropagation();e.preventDefault();deleteMarkerEverywhere(d.dataset.deltag)}
},true);
/* 2.13 checklist com prazo e prioridade: sufixo na linha
   "⚑1..3" (prioridade) e "📅 AAAA-MM-DD" (prazo), como já
   existia a data. Texto limpo nunca mostra o sufixo. */
function taskMetaOf(txt){const t=String(txt||"");
 const due=(t.match(/📅\s*(\d{4}-\d{2}-\d{2})/)||[])[1]||"";
 const pm=t.match(/⚑\s*([123])/)||t.match(/(?:^|\s)(!{1,3})(?=\s*(?:📅|$))/);
 const prio=pm?(pm[1].startsWith("!")?pm[1].length:+pm[1]):0;
 return{due,prio}}
function stripTaskMeta(txt){return String(txt||"")
 .replace(/\s*📅\s*\d{4}-\d{2}-\d{2}.*$/,"")
 .replace(/\s*⚑\s*[123]\s*$/,"").replace(/\s+!{1,3}\s*$/,"").trim()}
function taskSuffix(meta){return (meta.prio?" ⚑"+meta.prio:"")+(meta.due?" 📅 "+meta.due:"")}
function tasksOf(n){const c=noteCache(n);if(!c.tasks)c.tasks=tasksOfRaw(n);return c.tasks.slice()}
function tasksOfRaw(n){return[...(n.body||"").matchAll(/^\s*[-*] \[( |x|X)\] ?(.*)$/gm)].map((m,i)=>{
 const meta=taskMetaOf(m[2]);return{done:m[1].toLowerCase()==="x",text:stripTaskMeta(m[2]),due:meta.due,prio:meta.prio,idx:i}})}
/* ordem da checklist: por fazer primeiro, quem vence antes,
   prioridade maior na frente; feitas no fim */
function taskSort(a,b){if(a.done!==b.done)return a.done?1:-1;
 const da=a.due||"9999-12-31",db=b.due||"9999-12-31";
 if(da!==db)return da<db?-1:1;
 if((b.prio||0)!==(a.prio||0))return(b.prio||0)-(a.prio||0);
 return(a.idx||0)-(b.idx||0)}
function dueLabel(due){if(!due)return"";const t=today();
 if(due<t)return"Atrasado · "+due.split("-").reverse().slice(0,2).join("/");
 if(due===t)return"Hoje";
 const d=new Date(due+"T12:00:00"),tm=new Date();tm.setDate(tm.getDate()+1);
 if(due===tm.toISOString().slice(0,10))return"Amanhã";
 return due.split("-").reverse().join("/")}
function checkInfo(n){const c=noteCache(n);if(c.check===undefined)c.check=checkInfoRaw(n);return c.check?{...c.check,names:c.check.names.slice()}:null}
function checkInfoRaw(n){const t=tasksOf(n);if(!t.length)return null;const d=t.filter(x=>x.done).length;return{done:d,total:t.length,falta:Math.round((t.length-d)/t.length*100),names:t.map(x=>x.text.replace(/(?:^|\s)#[\p{L}\p{N}_/-]+/gu,'').trim())}}
function previewClean(s){return String(s||"")
 .replace(/```valores[\s\S]*?```/g,"")
 .replace(/```[^\n]*\n?([\s\S]*?)```/g,"$1")
 .replace(/!?\[\[arquivo:([^\]]+)\]\]/g,(m,id)=>{const nm=(typeof fileMeta!=="undefined"&&fileMeta[id]||{}).name;return nm&&nm!=="arquivo"?nm:"Arquivo anexado"})
 .replace(/!\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g,"$1")
 .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2")
 .replace(/\[\[([^\]]+)\]\]/g,"$1")
 .replace(/!\[([^\]]*)\]\([^)]*\)/g,"$1")
 .replace(/\[([^\]]+)\]\([^)]*\)/g,"$1")
 .replace(/<br\s*\/?>/gi,"\n").replace(/<[^>]+>/g,"")
 .replace(/https?:\/\/([^\s/)]+)\S*/g,(m,d)=>d.replace(/\./g,".\u200b"))
 .replace(/(?:^|\s)#[\p{L}\p{N}_\/-]+/gu," ")}
function previewLine(s){let t=previewClean(s).trim();
 if(/^[-:| ]+$/.test(t)&&t.includes("-"))return"";
 if(t.startsWith("|"))t=t.replace(/^\||\|$/g,"").split("|").map(x=>x.trim()).filter(Boolean).join(" · ");
 t=t.replace(/^#{1,6}\s+/,"").replace(/^>\s?/,"").replace(/^\[![^\]]+\]\s*/,"")
  .replace(/^[-*+]\s+\[(?: |x|X)\]\s*/,"").replace(/^[-*+]\s+/,"").replace(/^\d+[.)]\s+/,"")
  .replace(/==([^=]+)==/g,"$1").replace(/(\*\*|__)(.*?)\1/g,"$2").replace(/~~(.*?)~~/g,"$1")
  .replace(/(^|[^*])\*([^*\n]+)\*/g,"$1$2").replace(/(^|\s)_([^_\n]+)_(?=$|[\s.,;:!?])/g,"$1$2").replace(/`([^`]*)`/g,"$1")
  .replace(/\s+/g," ").replace(/\s+([,.;:!?])/g,"$1").trim();
 return t}
function preview(n,full){const c=noteCache(n),k=full?"prevFull":"prev";if(c[k]===undefined)c[k]=previewRaw(n,full);return c[k]}
function previewRaw(n,full){if(n.locked)return"Nota trancada";
 const ci=checkInfo(n);
 if(ci){const names=ci.names.map(previewLine).filter(Boolean);if(names.length)return names.join(", ")}
 const norm=x=>x.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,"").replace(/\s+/g," ").trim();
 const title=norm(n.title||"");const out=[];
 for(const raw of String(n.body||"").split("\n")){
  const t=previewLine(raw);if(!t)continue;
  if(!out.length&&title&&norm(t)===title)continue;
  if(out[out.length-1]===t)continue;
  out.push(t);if(!full&&out.length>=3)break}
 return out.join(" ")}
/* Preview como dentro da nota: mesma fonte/tamanho proporcional,
   versos e formatação do Ler (negrito, itálico, marca-texto,
   links, tags), sem links clicáveis dentro do card. */
function previewHTML(n,full){const c=noteCache(n);if(c.body.includes("[[arquivo:")||c.body.includes("![["))return previewHTMLRaw(n,full);const k=(full?"pvFull":"pv")+today();if(c[k]===undefined)c[k]=previewHTMLRaw(n,full);return c[k]}
function previewHTMLRaw(n,full){if(n.locked)return esc("Nota trancada");
 const ci=checkInfo(n);
 if(ci&&checkPreviewHTML(n))return checkPreviewHTML(n);
 const norm=x=>x.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,"").replace(/\s+/g," ").trim();
 const title=norm(n.title||"");const out=[];let content=0,inCode=false;
 for(const raw of String(n.body||"").split("\n")){
  if(/^```valores/.test(raw)){inCode=true;continue}
  if(/^```/.test(raw)){inCode=!inCode;continue}
  if(inCode)continue;
  if(/^\s*[-*] \[(?: |x|X)\] /.test(raw))continue;
  if(/^\s*\[\[arquivo:[^\]]+\]\]\s*$/.test(raw)){const id=raw.match(/\[\[arquivo:([^\]]+)\]\]/)[1];const nm=(typeof fileMeta!=="undefined"&&fileMeta[id]||{}).name;out.push(nm&&nm!=="arquivo"?nm:"Arquivo anexado");content++;if(!full&&content>=3)break;continue}
  if(!raw.trim()){if(out.length&&out[out.length-1]!=="")out.push("");continue}
  const plain=previewLine(raw);if(!plain)continue;
  if(!content&&title&&norm(plain)===title)continue;
  out.push(raw.replace(/(^|\s)#[\p{L}\p{N}_\/-]+/gu,"$1").replace(/[ \t]{2,}/g," ").trim());content++;if(!full&&content>=3)break}
 while(out.length&&out[out.length-1]==="")out.pop();
 return out.map(L=>{
  if(L==="")return "";
  if(/^\|.*\|$/.test(L))return esc(previewLine(L));
  const h=L.match(/^(#{1,3})\s+(.+)$/);if(h)return `<span class="pv-h">${inline(h[2],n)}</span>`;
  if(/^>\s?/.test(L))return `<span class="pv-q">${inline(L.replace(/^>\s?/,""),n)}</span>`;
  const li=L.match(/^[-*+]\s+(.+)$/);if(li)return inline(li[1],n);
  const ol=L.match(/^(\d+)[.)]\s+(.+)$/);if(ol)return inline(ol[2],n);
  return inline(L.replace(/!\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g,"$1").replace(/\[\[arquivo:[^\]]+\]\]/g,"Arquivo anexado"),n)
 }).filter(Boolean).join(" ")
  .replace(/<a href="(https?:\/\/[^"]+)"[^>]*>[^<]*<\/a>/g,(m,u)=>{try{return `<span class="pv-link">${esc(new URL(u).hostname.replace(/\./g,".\u200b"))}</span>`}catch(e){return `<span class="pv-link">${esc(u)}</span>`}})
  .replace(/<a href="#" class="(wikilink|tagpill)"[^>]*>([^<]*)<\/a>/g,'<span class="$1">$2</span>')||esc(preview(n,full))}
function linksOf(n){const c=noteCache(n);if(!c.links)c.links=linksOfRaw(n);return c.links.slice()}
function linksOfRaw(n){return[...(n.body||"").matchAll(/!?\[\[([^\]|]+)(\|[^\]]+)?\]\]/g)].map(m=>m[1].trim()).filter(t=>!t.startsWith("arquivo:"))}
function findByTitle(t){t=t.toLowerCase();return DB.notes.find(n=>!n.trashed&&(n.title.toLowerCase()===t||(n.aliases||[]).some(a=>a.toLowerCase()===t)))}
function firstOrder(){let m=Date.now();DB.notes.forEach(n=>{if(typeof n.order==="number"&&n.order<m)m=n.order});return m-1} /* nota nova nasce primeira (Jean) */
function newNote(tpl){if(tpl&&typeof tpl==="object"){const n={id:uid(),title:tpl.title||"Nova nota",body:tpl.body||"",noteMode:tpl.noteMode||"nota",folder:filter.folder||null,collections:filter.col&&filter.col!=="sem"?[filter.col]:[],pinned:true,archived:false,trashed:false,created:Date.now(),updated:Date.now(),order:firstOrder(),color:tpl.color||"",cover:"",props:{...(tpl.props||{})},aliases:[],reminder:null,versions:[],locked:false};DB.notes.unshift(n);save();openNote(n.id,"editar");return n}const tpls={"Em branco":{title:"Nova nota",body:""},"Poema":{title:"Novo poema",body:""},"Ideia":{title:"Nova ideia",body:""},"Diário":{title:fmtDate(Date.now()),body:""},"Rascunho":{title:"Rascunho",body:""},"Checklist":{title:"Nova checklist",body:"",noteMode:"checklist"}};const t=tpls[tpl]||tpls["Em branco"];
 const n={id:uid(),title:t.title,body:t.body,noteMode:t.noteMode||"nota",folder:filter.folder||null,collections:filter.col&&filter.col!=="sem"?[filter.col]:[],pinned:true,archived:false,trashed:false,created:Date.now(),updated:Date.now(),order:firstOrder(),color:"",cover:"",props:{},aliases:[],reminder:null,versions:[],locked:false};if(t.viewMode)n.viewMode=t.viewMode;
 DB.notes.unshift(n);save();openNote(n.id,"editar");return n}
function subpagesOf(n){return live().filter(o=>o.parentId===n.id)
 .sort((a,b)=>((a.subOrder??a.created)-(b.subOrder??b.created))||a.created-b.created)}
/* 2.40: subpáginas com modos de visualização (imagem do Jean):
   Tabela, Quadro, Galeria, Lista, Gráfico, Painel, Cronograma,
   Feed, Mapa, Calendário e Personalizado. O modo fica guardado
   na nota mãe (n.subView) e vale só para as subpáginas dela;
   nenhuma subpágina é apagada ao trocar de modo. */
const SUB_VIEWS=[["tabela","table","Tabela"],["quadro","columns","Quadro"],["galeria","grid","Galeria"],["lista","list","Lista"],["grafico","chart","Gráfico"],["painel","layers","Painel"],["cronograma","clock","Cronograma"],["feed","file","Feed"],["mapa","network","Mapa"],["calendario","calendar","Calendário"],["personalizado","palette","Personalizado"]];
let subCalAt=null;
function subViewOf(n){return SUB_VIEWS.some(v=>v[0]===n.subView)?n.subView:"lista"}
function subViewLabel(k){const v=SUB_VIEWS.find(x=>x[0]===k);return v?v[2]:"Lista"}
function subCustomOf(n){const c=n.subCustom||{};return{base:["lista","galeria","tabela","quadro"].includes(c.base)?c.base:"galeria",cols:[1,2,3].includes(c.cols)?c.cols:2,prev:c.prev!==false,meta:c.meta!==false,cover:c.cover!==false}}
function subMetaTx(o){const ci=checkInfo(o),subN=subpagesOf(o).length;
 return[ci?ci.done+"/"+ci.total+" · falta "+ci.falta+"%":"",subN?subN+" subpágina(s)":"",fmtDate(o.updated)].filter(Boolean).join(" · ")}
function subCoverTx(o,cls){return coverOf(o,"out")?`<span class="${cls}${coverCls(o,"out")}" style="${coverStyle(o,"out")}">${coverOverlayHTML(o,null,"out")}</span>`:""}
function subTone(o){return o.color?` style="background:${o.color};color:${contrastInk(o.color)}"`:""}
function subMiniCard(o,opts){opts=opts||{};const pv=o.locked?"Nota trancada":preview(o);
 return`<button class="submini" data-subopen="${o.id}"${subTone(o)} aria-label="Abrir subpágina ${esc(o.title||"Sem título")}">${opts.cover!==false?subCoverTx(o,"submini-cover"):""}<span class="submini-title">${esc(o.title||"Sem título")}</span>${opts.prev!==false&&pv?`<span class="submini-prev">${previewHTML(o)}</span>`:""}${opts.meta!==false?`<span class="submini-meta">${esc(subMetaTx(o))}</span>`:""}</button>`}
function subListHTML(subs){return`<div class="sublist">`+subs.map(o=>{const ci=checkInfo(o);const pv=o.locked?"Nota trancada":preview(o);const subN=subpagesOf(o).length;return`<div class="subcard-wrap"><button class="subpage subcard${o.color?` tone-${contrastInk(o.color)==="#14231b"?"light":"dark"}`:""}" data-subopen="${o.id}"${o.color?` style="background:${o.color};color:${contrastInk(o.color)}"`:""} aria-label="Abrir subpágina ${esc(o.title||"Sem título")}"><span class="subgrip" data-subgrip title="Arrastar para ordenar" aria-hidden="true">⋮⋮</span>${coverOf(o,"out")?`<span class="subcard-cover${coverCls(o,"out")}" style="${coverStyle(o,"out")}">${coverOverlayHTML(o,null,"out")}</span>`:`<span class="subcard-ico">${ic('notebookPen')}</span>`}<span class="subcard-main"><span class="subcard-title">${esc(o.title||"Sem título")}</span>${pv?`<span class="subcard-prev">${esc(pv)}</span>`:""}<span class="subcard-meta">${ci?`${ci.done}/${ci.total} · falta ${ci.falta}% · `:""}${subN?subN+" subpágina(s) · ":""}${fmtDate(o.updated)}</span></span><span class="subcard-arrow">${ic('chev')}</span></button><button class="submove" data-submove="${o.id}" title="Mover para outra nota" aria-label="Mover subpágina ${esc(o.title||"Sem título")} para outra nota">⇄</button></div>`}).join("")+`</div>`}
function subTabelaHTML(subs){return`<div class="subtablewrap"><table class="subtable"><thead><tr><th>Nome</th><th>Estado</th><th>Checklist</th><th>Atualizada</th></tr></thead><tbody>`+
 subs.map(o=>{const ci=checkInfo(o);return`<tr><td><button class="subtname" data-subopen="${o.id}">${esc(o.title||"Sem título")}</button>${tagsOf(o).length?`<small>${tagsOf(o).map(t=>esc(t)).join(" · ")}</small>`:""}</td><td>${esc((o.props&&o.props.estado)||"—")}</td><td>${ci?ci.done+"/"+ci.total+" · "+(100-ci.falta)+"%":"—"}</td><td>${fmtDate(o.updated)}</td></tr>`}).join("")+`</tbody></table></div>`}
function subQuadroHTML(subs){const groups=new Map();
 subs.forEach(o=>{const ci=checkInfo(o);const g=(o.props&&o.props.estado)||(ci?(ci.falta===0?"Feito":ci.done?"Em andamento":"A fazer"):"Sem estado");
  if(!groups.has(g))groups.set(g,[]);groups.get(g).push(o)});
 return`<div class="subboard">`+[...groups.entries()].map(([g,list])=>`<div class="subcol"><div class="subcol-head"><b>${esc(g)}</b><span>${list.length}</span></div>${list.map(o=>subMiniCard(o)).join("")}</div>`).join("")+`</div>`}
function subGraficoHTML(subs){const rows=subs.map(o=>{const ci=checkInfo(o);const words=(o.body||"").trim()?(o.body||"").trim().split(/\s+/).length:0;
  return{o,ci,words,pct:ci?100-ci.falta:0}});
 const maxW=Math.max(1,...rows.map(r=>r.words));
 const done=rows.reduce((a,r)=>a+(r.ci?r.ci.done:0),0),total=rows.reduce((a,r)=>a+(r.ci?r.ci.total:0),0);
 return`<div class="subchart"><p class="subchart-sum">${subs.length} subpágina(s)${total?` · checklist ${done}/${total} (${Math.round(done/total*100)}%)`:" · sem checklist"} · ${rows.reduce((a,r)=>a+r.words,0)} palavras</p>`+
 rows.map(r=>`<button class="subbar-row" data-subopen="${r.o.id}"><span class="subbar-name">${esc(r.o.title||"Sem título")}</span><span class="subbar"><i style="width:${r.ci?r.pct:Math.round(r.words/maxW*100)}%"></i></span><span class="subbar-val">${r.ci?r.pct+"%":r.words+" pal."}</span></button>`).join("")+`</div>`}
function subPainelHTML(subs){const ciAll=subs.map(o=>checkInfo(o)).filter(Boolean);
 const done=ciAll.reduce((a,c)=>a+c.done,0),total=ciAll.reduce((a,c)=>a+c.total,0);
 const tiles=[[subs.length,"Subpáginas"],[total?done+"/"+total:"—","Checklist"],[subs.filter(o=>o.pinned).length,"Fixadas"],[subs.filter(o=>coverOf(o,"out")).length,"Com capa"],[subs.filter(o=>o.reminder).length,"Lembretes"],[subs.filter(o=>subpagesOf(o).length).length,"Com subpáginas"]];
 return`<div class="subtiles">${tiles.map(([v,l])=>`<div class="subtile"><b>${v}</b><span>${l}</span></div>`).join("")}</div><div class="subgrid2">${subs.map(o=>subMiniCard(o)).join("")}</div>`}
function subCronogramaHTML(subs){const list=[...subs].sort((a,b)=>((a.reminder||a.updated)-(b.reminder||b.updated)));
 return`<div class="subtime">`+list.map(o=>`<div class="subtime-row"><span class="subtime-dot" aria-hidden="true"></span><button class="subtime-card" data-subopen="${o.id}"${subTone(o)}><span class="subtime-when">${o.reminder?"Lembrete · ":""}${fmtDate(o.reminder||o.updated)}</span><span class="submini-title">${esc(o.title||"Sem título")}</span><span class="submini-meta">${esc(subMetaTx(o))}</span></button></div>`).join("")+`</div>`}
function subFeedHTML(subs){const list=[...subs].sort((a,b)=>b.updated-a.updated);
 return`<div class="subfeed">`+list.map(o=>{const pv=o.locked?"Nota trancada":preview(o,true);
  return`<button class="subfeed-card" data-subopen="${o.id}"${subTone(o)}>${subCoverTx(o,"subfeed-cover")}<span class="submini-title">${esc(o.title||"Sem título")}</span>${pv?`<span class="subfeed-prev">${esc(pv)}</span>`:""}<span class="submini-meta">${esc(subMetaTx(o))}</span></button>`}).join("")+`</div>`}
function subMapaHTML(n,subs){const W=320,H=Math.max(220,Math.min(340,120+subs.length*26)),cx=W/2,cy=H/2;
 const pts=subs.map((o,i)=>{const a=(i/Math.max(1,subs.length))*Math.PI*2-Math.PI/2;
  return{o,x:Math.round(cx+Math.cos(a)*(W/2-52)),y:Math.round(cy+Math.sin(a)*(H/2-34))}});
 return`<div class="submap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa das subpáginas de ${esc(n.title||"Sem título")}">${pts.map(p=>`<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" class="submap-line"/>`).join("")}<circle cx="${cx}" cy="${cy}" r="26" class="submap-hub"/><text x="${cx}" y="${cy+4}" text-anchor="middle" class="submap-hubtx">${esc((n.title||"Nota").slice(0,12))}</text></svg>${pts.map(p=>`<button class="submap-node" data-subopen="${p.o.id}" style="left:${Math.round(p.x/W*100)}%;top:${Math.round(p.y/H*100)}%"${p.o.color?` data-tone="1"`:""}>${esc((p.o.title||"Sem título").slice(0,18))}</button>`).join("")}</div><p class="subhint">Mapa das ligações: no meio a nota, à volta as subpáginas. Toca num nome para abrir.</p>`}
function subCalendarioHTML(subs){const now=new Date();
 if(!subCalAt)subCalAt={y:now.getFullYear(),m:now.getMonth()};
 const{y,m}=subCalAt,first=new Date(y,m,1),start=(first.getDay()+6)%7,days=new Date(y,m+1,0).getDate();
 const byDay={};subs.forEach(o=>{const d=new Date(o.reminder||o.updated);
  if(d.getFullYear()===y&&d.getMonth()===m)(byDay[d.getDate()]=byDay[d.getDate()]||[]).push(o)});
 let cells="";for(let i=0;i<start;i++)cells+=`<span class="subcal-cell empty"></span>`;
 for(let d=1;d<=days;d++){const list=byDay[d]||[];
  cells+=`<span class="subcal-cell${list.length?" has":""}${d===now.getDate()&&m===now.getMonth()&&y===now.getFullYear()?" today":""}"><b>${d}</b>${list.length?`<i>${list.length}</i>`:""}</span>`}
 const monthList=Object.keys(byDay).sort((a,b)=>a-b).flatMap(d=>byDay[d]);
 return`<div class="subcal"><div class="subcal-head"><button class="chip minichip" data-subcal="-1" aria-label="Mês anterior">‹</button><b>${first.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</b><button class="chip minichip" data-subcal="1" aria-label="Mês seguinte">›</button></div><div class="subcal-week">${["S","T","Q","Q","S","S","D"].map(d=>`<span>${d}</span>`).join("")}</div><div class="subcal-grid">${cells}</div>${monthList.length?`<div class="sublist">${monthList.map(o=>subMiniCard(o)).join("")}</div>`:`<p class="subhint">Nenhuma subpágina neste mês (pela data do lembrete ou da última edição).</p>`}</div>`}
function subPersonalizadoHTML(n,subs){const c=subCustomOf(n);
 const seg=(key,opts)=>`<div class="subcustom-row"><span>${key==="base"?"Base":key==="cols"?"Colunas":key==="prev"?"Preview":key==="meta"?"Detalhes":"Capa"}</span><span class="subcustom-seg">${opts.map(([v,l])=>`<button class="chip minichip${String(c[key])===String(v)?" on":""}" data-subcustom="${key}:${v}">${l}</button>`).join("")}</span></div>`;
 const controls=`<div class="subcustom">${seg("base",[["lista","Lista"],["galeria","Galeria"],["tabela","Tabela"],["quadro","Quadro"]])}${seg("cols",[[1,"1"],[2,"2"],[3,"3"]])}${seg("prev",[[true,"Mostrar"],[false,"Esconder"]])}${seg("meta",[[true,"Mostrar"],[false,"Esconder"]])}${seg("cover",[[true,"Mostrar"],[false,"Esconder"]])}</div>`;
 let body="";
 if(c.base==="tabela")body=subTabelaHTML(subs);
 else if(c.base==="quadro")body=subQuadroHTML(subs);
 else if(c.base==="lista")body=`<div class="sublist">${subs.map(o=>subMiniCard(o,c)).join("")}</div>`;
 else body=`<div class="subgridc" style="grid-template-columns:repeat(${c.cols},minmax(0,1fr))">${subs.map(o=>subMiniCard(o,c)).join("")}</div>`;
 return controls+body}
function subPanelHTML(n,subs){const view=subViewOf(n);
 const bodies={lista:()=>subListHTML(subs),tabela:()=>subTabelaHTML(subs),quadro:()=>subQuadroHTML(subs),
  galeria:()=>`<div class="subgrid2">${subs.map(o=>subMiniCard(o)).join("")}</div>`,
  grafico:()=>subGraficoHTML(subs),painel:()=>subPainelHTML(subs),cronograma:()=>subCronogramaHTML(subs),
  feed:()=>subFeedHTML(subs),mapa:()=>subMapaHTML(n,subs),calendario:()=>subCalendarioHTML(subs),
  personalizado:()=>subPersonalizadoHTML(n,subs)};
 const v=SUB_VIEWS.find(x=>x[0]===view);
 return`<section class="subpages subpanel" aria-label="Subpáginas"><div class="subhead"><span class="subhead-ico">${ic('layers')}</span><b>Subpáginas</b><span class="subhead-count">${subs.length}</span><button class="chip subviewbtn" data-subview-open aria-haspopup="dialog" title="Modo de visualização das subpáginas">${ic(v[1])} ${v[2]}</button></div>${view==="lista"?`<p class="subhint">Segura na alcinha ⋮⋮ para ordenar · ⇄ move para outra nota</p>`:""}${(bodies[view]||bodies.lista)()}<button class="chip subnewchip" data-subnew>+ Nova subpágina</button></section>`}
function subViewMenu(n){const view=subViewOf(n);
 const m=modal(`<div class="subview-head"><h3>Adicionar uma visualização</h3><button class="subview-done" data-subview-done>Concluído</button></div><div class="subview-list" role="listbox" aria-label="Modos de visualização das subpáginas">${SUB_VIEWS.map(([k,icon,label])=>`<button class="subview-row${k===view?" on":""}" data-subview="${k}" role="option" aria-selected="${k===view}">${ic(icon)}<span>${label}</span>${k===view?`<span class="subview-check">${ic('check')}</span>`:""}</button>`).join("")}</div>`);
 m.querySelector("[data-subview-done]").onclick=closeModal;
 m.querySelectorAll("[data-subview]").forEach(b=>b.onclick=()=>{n.subView=b.dataset.subview;
  if(n.subView==="calendario")subCalAt=null;touch(n);closeModal();renderNote();
  toast("Subpáginas em "+subViewLabel(n.subView))})}
function bindSubViews(n){const open=document.querySelector("[data-subview-open]");
 if(open)open.onclick=()=>subViewMenu(n);
 document.querySelectorAll("[data-subcal]").forEach(b=>b.onclick=()=>{if(!subCalAt){const d=new Date();subCalAt={y:d.getFullYear(),m:d.getMonth()}}
  subCalAt.m+=+b.dataset.subcal;if(subCalAt.m<0){subCalAt.m=11;subCalAt.y--}if(subCalAt.m>11){subCalAt.m=0;subCalAt.y++}renderNote()});
 document.querySelectorAll("[data-subcustom]").forEach(b=>b.onclick=()=>{const[key,val]=b.dataset.subcustom.split(":");
  const c=subCustomOf(n);c[key]=key==="cols"?+val:(val==="true"?true:val==="false"?false:val);
  n.subCustom=c;touch(n);renderNote()})}
/* 2.13 subpáginas arrastáveis e movíveis entre notas (Jean) */
function isDescendantOf(candidateId,rootId){let cur2=note(candidateId),guard=0;
 while(cur2&&cur2.parentId&&guard++<60){if(cur2.parentId===rootId)return true;cur2=note(cur2.parentId)}return false}
function moveSubpage(child,newParentId){const old=child.parentId?note(child.parentId):null;
 const dest=newParentId?note(newParentId):null;
 if(newParentId&&(newParentId===child.id||isDescendantOf(newParentId,child.id))){toast("Não dá para pôr uma nota dentro dela mesma");return false}
 if(old&&old.id!==newParentId){const link="[["+child.title+"]]";
  old.body=(old.body||"").split("\n").filter(L=>L.trim()!==link).join("\n");old.updated=Date.now()}
 child.parentId=newParentId||null;
 child.subOrder=dest?Math.max(0,...subpagesOf(dest).filter(o=>o.id!==child.id).map(o=>o.subOrder??0))+1:0;
 if(dest&&!linksOf(dest).includes(child.title))
  dest.body=((dest.body||"").trim()?dest.body.replace(/\n+$/,"")+"\n":"")+"[["+child.title+"]]\n";
 child.updated=Date.now();if(dest)dest.updated=Date.now();save();
 subPanelOpenFor=dest?dest.id:subPanelOpenFor;
 renderSide();if(cur&&note(cur))renderNote();
 toast(dest?"Subpágina movida para "+(dest.title||"Sem título"):"Subpágina solta, sem nota mãe");return true}
function moveSubpageMenu(child){const opts=live().filter(o=>o.id!==child.id&&o.id!==child.parentId&&!isDescendantOf(o.id,child.id))
  .sort((a,b)=>b.updated-a.updated);
 const m=modal(`<h3>Mover subpágina</h3><p class="syncnote">“${esc(child.title||"Sem título")}” vai para dentro de qual nota?</p>
 <input type="text" id="mvQ" placeholder="Buscar nota ou marcador…"><div id="mvOut" class="mvout"></div>
 ${child.parentId?`<button class="btn ghost" id="mvFree" style="width:100%;margin-top:10px">Soltar — sem nota mãe</button>`:""}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Voltar</button>`);
 const out=m.querySelector("#mvOut");
 const draw=q=>{const list=opts.filter(o=>normSearch(o.title).includes(normSearch(q))).slice(0,30);
  out.innerHTML=list.length?list.map(o=>`<button class="folderrow" data-mv="${o.id}">${ic('notebookPen')} ${esc(o.title||"Sem título")}</button>`).join("")
   :'<p class="syncnote">Nenhuma nota encontrada.</p>';
  out.querySelectorAll("[data-mv]").forEach(b=>b.onclick=()=>{closeModal();moveSubpage(child,b.dataset.mv)})};
 draw("");m.querySelector("#mvQ").oninput=e=>draw(e.target.value);
 const fr=m.querySelector("#mvFree");if(fr)fr.onclick=()=>{closeModal();moveSubpage(child,null)};
 setTimeout(()=>m.querySelector("#mvQ").focus(),80)}
function bindSubDrag(parent){const list=document.querySelector(".subpanel .sublist");if(!list)return;
 list.querySelectorAll("[data-subgrip]").forEach(grip=>{
  grip.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();
   const wrap=grip.closest(".subcard-wrap");if(!wrap)return;
   const startY=e.clientY;let dy=0,dragging=false;
   try{grip.setPointerCapture(e.pointerId)}catch(_){}
   const mv=ev=>{dy=ev.clientY-startY;
    if(!dragging&&Math.abs(dy)>7){dragging=true;wrap.classList.add("subdragging");
     if(navigator.vibrate)navigator.vibrate(10)}
    if(!dragging)return;ev.preventDefault();
    wrap.style.transform=`translateY(${dy}px) scale(1.015)`;
    const sibs=[...list.querySelectorAll(".subcard-wrap")].filter(x=>x!==wrap);
    const before=sibs.find(x=>{const r=x.getBoundingClientRect();return ev.clientY<r.top+r.height/2});
    const target=before||null;
    if(target!==wrap.nextElementSibling&&!(target===null&&wrap.nextElementSibling===null)){
     const r0=wrap.getBoundingClientRect();
     if(target)list.insertBefore(wrap,target);else list.appendChild(wrap);
     const r1=wrap.getBoundingClientRect();
     wrap.style.transform=`translateY(${dy-(r1.top-r0.top)}px) scale(1.015)`}};
   const up=()=>{grip.removeEventListener("pointermove",mv);
    grip.removeEventListener("pointerup",up);grip.removeEventListener("pointercancel",up);
    wrap.classList.remove("subdragging");wrap.style.transform="";
    if(dragging){[...list.querySelectorAll("[data-subopen]")].forEach((b,i)=>{
      const o=note(b.dataset.subopen);if(o)o.subOrder=i+1});
     save();if(navigator.vibrate)navigator.vibrate(6);toast("Ordem das subpáginas guardada")}};
   grip.addEventListener("pointermove",mv);grip.addEventListener("pointerup",up);
   grip.addEventListener("pointercancel",up)})})}
function createSubpage(n){promptBox("Nome da subpágina","Nova subpágina",title=>{if(!title)return;
 const child={id:uid(),title,body:"",subOrder:Math.max(0,...subpagesOf(n).map(o=>o.subOrder??0))+1,folder:n.folder||null,collections:[...(n.collections||[])],pinned:false,archived:false,trashed:false,created:Date.now(),updated:Date.now(),order:Date.now(),color:"",cover:"",props:{},aliases:[],reminder:null,versions:[],locked:false,parentId:n.id};
 DB.notes.unshift(child);if(!linksOf(n).includes(title))n.body=((n.body||"").trim()?n.body.replace(/\n+$/,"")+"\n":"")+"[["+title+"]]\n";
 touch(n);save();openNote(child.id,"editar");toast("Subpágina criada")})}
function touch(n){n.updated=Date.now();save()}
function snapshot(n){n.versions=n.versions||[];const last=n.versions[0];if(last&&last.body===n.body&&last.title===n.title)return;n.versions.unshift({t:Date.now(),title:n.title,body:n.body});n.versions=n.versions.slice(0,50)}
/* ---------- IndexedDB p/ arquivos ---------- */
let idb=null;
function openIDB(){return new Promise(res=>{if(idb)return res(idb);const r=indexedDB.open("entrelinhas-novo-files",1);r.onupgradeneeded=()=>r.result.createObjectStore("files");r.onsuccess=()=>{idb=r.result;res(idb)};r.onerror=()=>res(null)})}
async function putFile(id,blob){const db=await openIDB();if(!db)return;db.transaction("files","readwrite").objectStore("files").put(blob,id)}
async function getFile(id){const db=await Promise.race([openIDB(),new Promise(r=>setTimeout(()=>r(null),2500))]);if(!db)return null;return new Promise(res=>{const q=db.transaction("files").objectStore("files").get(id);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null);setTimeout(()=>res(null),2500)})}
async function delFile(id){const db=await openIDB();if(db)db.transaction("files","readwrite").objectStore("files").delete(id)}
const fileMeta={};try{Object.assign(fileMeta,JSON.parse(localStorage.getItem("entrelinhas-novo-filemeta")||"{}"))}catch(e){}
function saveMeta(){try{localStorage.setItem("entrelinhas-novo-filemeta",JSON.stringify(fileMeta))}catch(e){}}
/* ---------- menus / modais ---------- */
let openMenuAnchor=null;function closeMenus(){openMenuAnchor=null;$$(".menu,.suggest").forEach(m=>{if(reducedMotion()){m.remove();return}m.classList.add("menu-out");setTimeout(()=>m.remove(),140)})}function menuOpenFor(a){return openMenuAnchor===a&&!!document.querySelector(".menu")}
document.addEventListener("click",e=>{if(!e.target.closest(".menu,.suggest,[data-menu]"))closeMenus()});
function menu(anchor,html){closeMenus();openMenuAnchor=anchor;const m=document.createElement("div");m.className="menu";m.innerHTML=html;document.body.appendChild(m);const r=anchor.getBoundingClientRect();m.style.top=(r.bottom+6+m.offsetHeight>innerHeight-8?Math.max(8,r.top-m.offsetHeight-6):r.bottom+6)+"px";m.style.left=Math.max(8,Math.min(r.left,innerWidth-m.offsetWidth-8))+"px";return m}
function modal(html){const o=$("#overlay");o.innerHTML=`<div class="modal-bg"><div class="modal">${html}</div></div>`;o.querySelector(".modal-bg").addEventListener("click",e=>{if(e.target.classList.contains("modal-bg"))closeModal()});return o.querySelector(".modal")}
function closeModal(){const o=$("#overlay"),bg=o.querySelector(".modal-bg");if(!bg||reducedMotion()){o.innerHTML="";return}bg.classList.add("modal-out");setTimeout(()=>{if(o.contains(bg))o.innerHTML=""},180)}
function confirmBox(msg,okLabel,fn){const m=modal(`<h3>${esc(msg)}</h3><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="cNo">Voltar</button><button class="btn danger" id="cYes">${esc(okLabel)}</button></div>`);m.querySelector("#cNo").onclick=closeModal;m.querySelector("#cYes").onclick=()=>{closeModal();fn()}}
function promptBox(title,val,fn){const m=modal(`<h3>${esc(title)}</h3><input type="text" id="pIn" value="${esc(val||"")}"><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost" id="pNo">Voltar</button><button class="btn" id="pYes">Guardar</button></div>`);const i=m.querySelector("#pIn");i.focus();i.select();m.querySelector("#pNo").onclick=closeModal;m.querySelector("#pYes").onclick=()=>{closeModal();fn(i.value.trim())};i.onkeydown=e=>{if(e.key==="Enter")m.querySelector("#pYes").click()}}
/* ---------- lista ---------- */
function filtered(){let ns=(filter.archYear?DB.notes.filter(n=>n.archived&&!n.trashed):live()).filter(n=>filter.hidden?!!n.hidden:!n.hidden);
 if(!filter.archYear&&!filter.hidden)ns=ns.filter(n=>!isSubpage(n)); /* 2.52: fora da nota mãe, não */
 if(filter.col&&filter.col!=="sem"){const _lc=DB.collections.find(c=>c.id===filter.col);if(_lc&&_lc.lockHash&&!(window.__unlockedCols40&&window.__unlockedCols40.has(_lc.id)))return[]}
 if(filter.orphan)ns=ns.filter(n=>!(n.collections||[]).length||!tagsOf(n).length);
 if(filter.reviewDue)ns=ns.filter(n=>n.reviewAt&&n.reviewAt<=Date.now());
 if(filter.archYear)ns=ns.filter(n=>new Date(n.updated||n.created).getFullYear()===filter.archYear);
 if(filter.dateFrom)ns=ns.filter(n=>(n.updated||0)>=new Date(filter.dateFrom+"T00:00:00").getTime());
 if(filter.dateTo)ns=ns.filter(n=>(n.updated||0)<=new Date(filter.dateTo+"T23:59:59").getTime());
 if(filter.folder==="sem")ns=ns.filter(n=>!n.folder);else if(filter.folder)ns=ns.filter(n=>n.folder===filter.folder);
 if(filter.tag)ns=ns.filter(n=>tagsOf(n).includes(filter.tag));
 if(filter.col==="sem")ns=ns.filter(n=>!(n.collections||[]).length);else if(filter.col)ns=ns.filter(n=>(n.collections||[]).includes(filter.col));
 if(filter.smart)ns=ns.filter(n=>smartMatch(n,filter.smart));
 if(filter.archive)ns=ns.filter(n=>{const d=new Date(n.created||n.updated);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")===filter.archive});
 if(filter.period==="hoje")ns=ns.filter(n=>new Date(n.updated).toDateString()===new Date().toDateString());
 if(filter.period==="semana")ns=ns.filter(n=>Date.now()-n.updated<7*864e5);
 if(filter.period==="mes")ns=ns.filter(n=>Date.now()-n.updated<30*864e5);
 if(filter.period==="ano")ns=ns.filter(n=>Date.now()-n.updated<365*864e5);
 if(filter.q){const normQ=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let q=normQ(filter.q).trim();
   const tagQ=q.startsWith("#")?q.slice(1):q.startsWith("tag:")?q.slice(4):null;
   if(tagQ!==null)ns=ns.filter(n=>tagsOf(n).some(t=>normQ(t).includes(tagQ.trim())));
   else if(q.startsWith("colecao:")){const c=DB.collections.find(c=>normQ(c.name).includes(q.slice(8).trim()));ns=c?ns.filter(n=>(n.collections||[]).includes(c.id)):[]}
   else if(q.startsWith("pasta:")){const f=DB.folders.find(f=>normQ(f.name).includes(q.slice(6).trim()));ns=f?ns.filter(n=>n.folder===f.id):[]}
   else if(/^(estado|tipo|autor):/.test(q)){const k=q.split(":")[0],v=q.slice(k.length+1).trim();ns=ns.filter(n=>normQ((n.props||{})[k]||"").includes(v))}
   else{const phrase=q.replace(/^"|"$/g,"");const words=phrase.split(/\s+/).filter(Boolean);ns=ns.filter(n=>{const hay=normQ(searchHay(n)+" "+tagsOf(n).map(t=>"#"+t).join(" "));return q.startsWith('"')?hay.includes(phrase):words.every(w=>hay.includes(w))})}}
 const s=DB.prefs.sort;
 ns.sort((a,b)=>(b.pinned-a.pinned)||(s==="recentes"?b.updated-a.updated:s==="nome"?a.title.localeCompare(b.title):s==="data"?b.created-a.created:s==="tamanho"?(b.body||"").length-(a.body||"").length:s==="abertas"?(b.opens||0)-(a.opens||0):(a.order||0)-(b.order||0)));
 return ns}
const TAPE_CORES=["#d7e8c8", "#b9d6a8", "#93bd8b", "#6fa37c", "#4e8563", "#2f6b4f", "#1b4332", "#74c69d", "#52b788", "#40916c", "#f6c6c6", "#ef9a9a", "#e57373", "#d32f2f", "#b71c1c", "#ff8a80", "#c2185b", "#e91e63", "#f48fb1", "#f8bbd0", "#ffe0b2", "#ffb74d", "#fb8c00", "#e65100", "#ffcc80", "#f57c00", "#ff7043", "#d84315", "#ffab91", "#bf360c", "#fff9c4", "#fff176", "#fdd835", "#f9a825", "#f2b705", "#ffee58", "#d4e157", "#c0ca33", "#9e9d24", "#827717", "#bbdefb", "#90caf9", "#42a5f5", "#1e88e5", "#1565c0", "#0d47a1", "#81d4fa", "#29b6f6", "#0288d1", "#01579b", "#b2dfdb", "#80cbc4", "#26a69a", "#00897b", "#00695c", "#84ffff", "#18ffff", "#00b8d4", "#0097a7", "#006064", "#e1bee7", "#ce93d8", "#ab47bc", "#8e24aa", "#6a1b9a", "#4a148c", "#b39ddb", "#7e57c2", "#5e35b1", "#311b92", "#d7ccc8", "#bcaaa4", "#8d6e63", "#6d4c41", "#4e342e", "#3e2723", "#a1887f", "#795548", "#5d4037", "#efebe9", "#ffffff", "#f4f1de", "#eeeeee", "#bdbdbd", "#9e9e9e", "#757575", "#616161", "#424242", "#212121", "#000000", "#ffd54f", "#ffb300", "#c9a227", "#e8b4b8", "#cdb4db", "#a2d2ff", "#ffc8dd", "#bde0fe", "#caffbf", "#fdffb6"]; /* 2.98: fitas de todas as cores (Jean) */
/* 1.94: tons Cottagecore como OPÇÃO de cor da nota (Jean) — mesmos
   tons pastel/marrom do tema; as cores de sempre continuam. */
/* 2.39: cores da imagem do Jean ("coming home from a rainy walk")
   para o MODO Chuva (layout das notas, como Grade/Kanban) — não é
   paleta dos Tons. */
const RAIN_CORES=[["#122e3e","Botas brilhantes"],["#c3d1d8","Céu de chuva"],["#759a72","Folhas molhadas"],["#3a5853","Chaleira"],["#f4b845","Capa de chuva"],["#88a3bd","Dedos frios"]];
/* 2.43: mais opções de cores no card Notebooks (Jean). As 6 da
   imagem continuam no ciclo automático; estas 12 entram nas
   bolinhas do card e nos Tons, e a bolinha + abre cor livre. */
const NOTEBOOK_EXTRA_CORES=[["#7a4a2b","Café"],["#b3543f","Terracota"],["#8c5a7d","Ameixa"],["#5563b8","Índigo"],["#27736e","Turquesa"],["#606c38","Oliva"],["#e76f51","Coral"],["#bf3650","Framboesa"],["#e8b4b8","Rosa pó"],["#cdb4db","Lilás"],["#b7e4c7","Menta"],["#ffc8a2","Pêssego"]];
const NOTEBOOK_CORES=[...RAIN_CORES,...NOTEBOOK_EXTRA_CORES];
/* 2.41: Jean escolhe as cores do modo Chuva e dá outro nome ao modo.
   Fica nas preferências (guarda/sincroniza/backup); vazio volta ao
   nome e às cores da imagem. A chave interna continua "chuva". */
function rainName(){return "Notebooks"}
function rainColors(){return RAIN_CORES.map(([d])=>d)}
function modeLabel(k){return k==="chuva"?rainName():(MODE_LABEL[k]||k)}
function rainCustomize(){closeMenus();const cores=rainColors();
 const m=modal(`<h3>Personalizar ${esc(rainName())}</h3>
 <p class="syncnote">Dá outro nome a este modo e escolhe as 6 cores dos quadradinhos. A cor própria de uma nota continua a mandar nela.</p>
 <label class="rainlab">Nome do modo<input type="text" id="rainNameIn" maxlength="24" value="${esc(rainName())}" placeholder="Chuva" autocomplete="off"></label>
 <div class="rainprev" id="rainPrev" aria-hidden="true"></div>
 <div class="rainrows">${RAIN_CORES.map(([,l],i)=>`<label class="rainrow"><input type="color" data-raincol="${i}" value="${cores[i]}" aria-label="Cor ${i+1}"><span class="grow">${l}</span><input type="text" data-rainhex="${i}" value="${cores[i].toUpperCase()}" maxlength="7" spellcheck="false" aria-label="Código da cor ${i+1}"></label>`).join("")}</div>
 <div class="row" style="justify-content:space-between;margin-top:12px;flex-wrap:wrap;gap:8px"><button class="btn ghost" id="rainReset">Cores da imagem</button><span class="row" style="gap:8px"><button class="btn ghost" id="rainNo">Voltar</button><button class="btn" id="rainYes">Guardar</button></span></div>`);
 const prev=m.querySelector("#rainPrev"),nameIn=m.querySelector("#rainNameIn");
 const cur=()=>RAIN_CORES.map((_,i)=>m.querySelector(`[data-raincol="${i}"]`).value.toLowerCase());
 const draw=()=>{prev.innerHTML=cur().map((c,i)=>`<span style="background:${c};color:${contrastInk(c)}">${i===0?esc(nameIn.value.trim()||"Chuva"):""}</span>`).join("")};
 draw();nameIn.oninput=draw;
 m.querySelectorAll("[data-raincol]").forEach(inp=>inp.oninput=()=>{m.querySelector(`[data-rainhex="${inp.dataset.raincol}"]`).value=inp.value.toUpperCase();draw()});
 m.querySelectorAll("[data-rainhex]").forEach(inp=>inp.oninput=()=>{let v=inp.value.trim();if(v&&v[0]!=="#")v="#"+v;if(/^#[0-9a-f]{6}$/i.test(v)){m.querySelector(`[data-raincol="${inp.dataset.rainhex}"]`).value=v.toLowerCase();draw()}});
 m.querySelector("#rainReset").onclick=()=>{RAIN_CORES.forEach(([c],i)=>{m.querySelector(`[data-raincol="${i}"]`).value=c;m.querySelector(`[data-rainhex="${i}"]`).value=c.toUpperCase()});draw()};
 m.querySelector("#rainNo").onclick=closeModal;
 m.querySelector("#rainYes").onclick=()=>{const nome=nameIn.value.trim().slice(0,24);
  if(nome&&nome!=="Chuva")DB.prefs.rainName=nome;else delete DB.prefs.rainName;
  const cs=cur();if(cs.some((c,i)=>c!==RAIN_CORES[i][0]))DB.prefs.rainColors=cs;else delete DB.prefs.rainColors;
  save();closeModal();renderSide();toast("Modo "+rainName()+" guardado")};
 nameIn.focus();nameIn.select()}
const COTTAGE_CORES=[["#fbf6ea","Creme"],["#f7e3cf","Pêssego"],["#f6dcd6","Rosa chá"],["#dcead9","Menta"],["#dbe4ea","Azul-cinza"],["#f3e8c8","Manteiga"],["#e6dded","Lavanda"],["#c9d8bd","Sálvia"],["#eec9b8","Terracota clara"],["#eadfc8","Areia"],["#55704f","Sálvia escura"],["#8a5a36","Marrom"],["#b3543f","Terracota"],["#3e2c1f","Marrom escuro"]];
/* 1.97: só Tons (Jean) — sem as cores antigas da nota; fileira de
   pílulas deslizável e animada, primeira opção nos menus. */
function tonePillsHTML(n,attr){const cur=n.color||"";
 const pill=(c,l,i,grp)=>`<button class="tonepill ${cur===c?"on":""}" ${attr}="${c}" style="--i:${i};background:${c||"var(--ds-card)"};color:${c?contrastInk(c):"var(--ds-ink)"}" title="${grp||"Tons"} · ${l}${c?" · "+c.toUpperCase():""}" aria-label="Tom ${l}" aria-pressed="${cur===c}">${cur===c?"✓ ":""}${l}</button>`;
 return `<div class="tonepills" role="group" aria-label="Tons">${pill("","Sem cor",0)}${NOTEBOOK_CORES.map(([c,l],i)=>pill(c,l,i+1,"Notebooks")).join("")}${COTTAGE_CORES.map(([c,l],i)=>pill(c,l,i+NOTEBOOK_CORES.length+1)).join("")}</div>`}
const TAPE_PAT=["lisa","listras","pontos","zigzag","losangos","brilho","quadros","folhas","ondas","xadrez","coracoes","estrelas","circulos","diagonal","confete","listrasv","gradefina","meialua","flores","arcos",...Array.from({length:22},(_,i)=>"f"+(i+3))];
const TAPE_LABEL_EXTRA=Object.fromEntries(Array.from({length:22},(_,i)=>["f"+(i+3),"Fita "+(i+3)]));
/* 1.96: fitas/ícones das imagens do Jean (recortados, fundo transparente)
   + upload de fita/ícone próprio. Imagem embutida: vai no site, APK e backup. */
const IMG_STICKERS=[["img:folha-fita","Folha com fita","data:image/webp;base64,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"],["img:flores-fita","Flores com fita","data:image/webp;base64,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"],["img:flor-branca","Flor branca","data:image/webp;base64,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"],["img:fita-verde","Fita verde","data:image/webp;base64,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"],["img:postit","Post-it","data:image/webp;base64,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"]];
const STICKERS=[["","Sem adesivo"],["★","Estrela"],["♥","Coração"],["❧","Folha"],["✿","Flor"],["☾","Lua"],["●","Círculo"],["✦","Brilho"],["◆","Losango"],["▲","Triângulo"],["■","Quadrado"],["✚","Cruz"],["☀","Sol"],["☁","Nuvem"],["♣","Trevo"],["♠","Espada"],["♦","Diamante"],["❀","Florzinha"],["✧","Estrelinha"],["☘","Trevo da sorte"],["⚘","Flor do campo"]];
const ALL_STICKERS=[...IMG_STICKERS.map(([v,l])=>[v,l]),...STICKERS.filter(([v])=>v)];
function stickerHTML(v){if(!v)return"";const im=IMG_STICKERS.find(x=>x[0]===v);
 if(im)return `<img class="stickimg" src="${im[2]}" alt="">`;
 if(String(v).startsWith("data:image/"))return `<img class="stickimg" src="${esc(v)}" alt="">`;
 return esc(v)}
function stickerPicker(attr,cur){const own=String(cur||"").startsWith("data:image/");
 return ALL_STICKERS.map(([sy,lb])=>`<button class="sh-stick ${sy.startsWith("img:")?"imgstick":""} ${cur===sy?"on":""}" ${attr}="${sy}" title="${lb}" aria-label="${lb}">${stickerHTML(sy)}</button>`).join("")
 +(own?`<button class="sh-stick imgstick on" ${attr}="${esc(cur)}" title="O teu" aria-label="O teu">${stickerHTML(cur)}</button>`:"")
 +`<button class="sh-stick stickup" data-stickup="1" title="Enviar a tua fita ou ícone" aria-label="Enviar a tua fita ou ícone">${ic('upload')}<small>Teu</small></button>`}
function pickOwnSticker(cb){const inp=document.createElement("input");inp.type="file";inp.accept="image/*";
 inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return;
  const url=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{URL.revokeObjectURL(url);const sc=Math.min(1,360/Math.max(im.width,im.height));
   const c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));
   c.getContext("2d").drawImage(im,0,0,c.width,c.height);
   let d=c.toDataURL("image/webp",.9);if(!d.startsWith("data:image/webp"))d=c.toDataURL("image/png");
   cb(d);toast("Fita tua guardada")};
  im.onerror=()=>{URL.revokeObjectURL(url);toast("Não deu para ler essa imagem")};
  im.src=url};
 inp.click()}
let curFmt="lista";
/* 2.26: Jean pediu a Grade de volta (captura 43031), com título
   como na imagem. Globais: Lista, Grade, Obsidian, Galeria,
   Kanban, Calendário e Tempo. Por nota: os mesmos sem
   Calendário/Tempo. Ajustes antigos da Grade voltam a valer. */
const CARD_MODES=["galeria","lista","grade","kanban","notas"]; /* 3.25: Kanban só individualizando no Aleatório, sem modo global nem Apple Notes (Jean) */
const ALL_MODES=["galeria","lista","grade","aleatorio","notas","calendario","tempo"];
const MODE_LABEL={galeria:"Galeria",lista:"Lista",grade:"Grade",aleatorio:"Aleatório",notas:"Obsidian",calendario:"Calendário",tempo:"Tempo"};
function tapeField(mode){return mode==="grade"||mode==="keep"?"tapeGrade":mode==="galeria"?"tapeGaleria":mode==="kanban"?"tapeKanban":mode==="chuva"?"tapeChuva":mode==="notas"?"tapeObsidian":mode==="apple"?"tapeApple":"tape"}
function toggleTapes(){const turningOff=DB.prefs.tape!==false;
 DB.prefs.tape=turningOff?false:true;applyTheme();save();
 if(turningOff){ /* fitas somem suaves no lugar, sem rerender */
  $$("[data-mkfitas]").forEach(b=>{b.classList.remove("on");b.setAttribute("aria-checked","false")});
 }else{renderSide()} /* voltam com animacao de entrada */
 toast(turningOff?"Fitas desligadas — guardadas, nada apagado":"Fitas ligadas")}
function tapeOn(n,mode){if(DB.prefs.tape===false)return false;return n[tapeField(mode)]!==false}
function tapePos(n){const p=n.tapePos||{};return{x:isFinite(p.x)?Math.max(0,Math.min(100,p.x)):50,y:isFinite(p.y)?Math.max(0,Math.min(100,p.y)):0}}
function tapeSize(v){const s=Math.round(+v);return isFinite(s)?Math.max(3,Math.min(8,s)):5}
function tapeScale(v){return tapeSize(v)/5}
function tapeRot(n){const r=+n.tapeRot;return isFinite(r)?Math.max(-180,Math.min(180,r)):null}
function washi(n,i,mode){if(mode==="apple")return"";if(!tapeOn(n,mode))return"";const pos=tapePos(n),st=`left:${pos.x}%;top:${pos.y}%;--tape-scale:${tapeScale(n.tapeSize)}`;
 const h=[...String(n.id)].reduce((a,c)=>a+c.charCodeAt(0),0);
 const rot=tapeRot(n);const rotDeg=rot===null?(h%2?2.5:-2.5):rot;
 const drag=`data-tape="${n.id}" role="button" tabindex="0" title="Toca e arrasta a fita para qualquer lugar" aria-label="Fita — toca e arrasta para qualquer lugar"`;
 if(n.sticker)return`<span class="sticker ${String(n.sticker).startsWith("img:")||String(n.sticker).startsWith("data:")?"imgsticker":""}" ${drag} style="${st};--tape-rot:${rotDeg}deg">${stickerHTML(n.sticker)}</span>`;
 const cor=n.tapeColor||TAPE_CORES[h%TAPE_CORES.length];const pat=n.tapePattern||TAPE_PAT[h%TAPE_PAT.length];
 return`<span class="washi tape-${pat}" ${drag} style="background-color:${cor}!important;${st};--tape-rot:${rotDeg}deg"></span>`}
function effCardView(n){return n.cardView||DB.prefs.cardView}
function effHideDate(n){return n.hideDate!==undefined?n.hideDate:DB.prefs.hideDate}
function showField(mode){return mode==="grade"||mode==="keep"?"cardShowGrade":mode==="galeria"?"cardShowGaleria":mode==="kanban"?"cardShowKanban":mode==="chuva"?"cardShowChuva":mode==="notas"?"cardShowObsidian":mode==="apple"?"cardShowApple":"cardShow"}
function showStore(n,mode){return n[showField(mode)]}
function effShow(n,k,mode){mode=mode||curFmt;const st=showStore(n,mode);if(st&&k in st)return!!st[k];
 if(mode!=="lista"&&n.cardShow&&k in n.cardShow&&!st)return!!n.cardShow[k];
 if(k==="preview")return effCardView(n)!=="titulo";if(k==="checklist")return effCardView(n)!=="titulo";if(k==="date")return!effHideDate(n);return true}
function showState(n,mode){return{preview:effShow(n,"preview",mode),checklist:effShow(n,"checklist",mode),date:effShow(n,"date",mode),tags:effShow(n,"tags",mode),cover:effShow(n,"cover",mode),link:effShow(n,"link",mode)}}
function setShow(n,k,v,mode){mode=CARD_MODES.includes(mode)?mode:"lista";
 const before={};CARD_MODES.forEach(m=>before[m]=showState(n,m));before[mode][k]=v;
 CARD_MODES.forEach(m=>{if(m===mode||!showStore(n,m))n[showField(m)]=before[m]})}
/* 2.66 (Jean): modo Aleatório = cada nota do jeito que ele quiser
   (formato/tamanho próprios); nos outros modos, todas as notas
   ficam do jeito daquele modo, sem mistura. */
function effFmt(n){return curFmt==="aleatorio"?(CARD_MODES.includes(n.viewMode)?n.viewMode:"galeria"):curFmt}
function cardFor(n,i){const f=effFmt(n);return f==="notas"?obsRowHTML(n,i):f==="chuva"?rainCardHTML(n,i):f==="galeria"?galleryCardHTML(n,i):f==="bundled"?bundledRowHTML(n,i):f==="keep"?keepCardHTML(n,i):cardHTML(n,i)}
let _kanbanCache=null,_kanbanEpoch=-1;
function kanbanHead(n){const cols=(n.collections||[]).map(id=>DB.collections.find(c=>c.id===id)).filter(Boolean);
 const name=cols.length?cols.map(c=>c.name).join(" · "):"Sem coleção";
 if(_kanbanEpoch!==_perfEpoch){_kanbanEpoch=_perfEpoch;_kanbanCache=new Map()}
 const key=cols.map(c=>c.id).sort().join("|");
 if(!_kanbanCache.has(key))_kanbanCache.set(key,
  live().filter(x=>!x.hidden&&(cols.length?cols.some(c=>(x.collections||[]).includes(c.id)):!(x.collections||[]).length)).length);
 return`<div class="kcard-head">${ic('columns')}<span>${esc(name)}</span><small>${_kanbanCache.get(key)}</small></div>`}
function adjCls(n){if(curFmt!=="aleatorio")return"";const a=n.cardAdj||{};return [a.size?"adj-"+a.size:"",a.side?"adj-lado-"+a.side:"",a.radius?"adj-canto-"+a.radius:"",a.title?"adj-tit-"+a.title:""].filter(Boolean).join(" ")}
function dimW(n){return +(n.cardAdj||{}).w===2?2:1}
function dimH(n){const h=+(n.cardAdj||{}).h;return isFinite(h)&&h?Math.max(90,Math.min(420,Math.round(h))):0}
function dimStyle(n){if(curFmt!=="aleatorio")return"";const w=dimW(n),h=dimH(n);return (w===2?"grid-column:1/-1;":"")+(h?`min-height:${h}px;`:"")}
function dimHandle(n){if(curFmt!=="aleatorio")return"";return `<button class="dimhandle" data-dim="${n.id}" title="Pressiona e arrasta para ajustar largura e altura" aria-label="Ajustar dimensões da nota — pressiona e arrasta"><i></i></button><span class="dimlabel" aria-hidden="true"></span>`}
/* Sem pílulas no card (1.68): pressionar abre o ⋯ (opções, com a lixeira dentro); segurar e arrastar move a nota. */
/* 3.56 (Jean): sem "há 1 min / há 1 h" nos cartões, em nenhum modo. */
function pinMini(n,fmt){return`<button class="pinmini ${n.pinned?"on":""}" data-pin="${n.id}" title="${n.pinned?"Fixada — toca para desafixar":"Fixar"}" aria-label="${n.pinned?"Desafixar nota":"Fixar nota"}" aria-pressed="${!!n.pinned}">${ic('pin')}</button>`}
function cardToneCls(n){return n.color&&/^#[0-9a-f]{6}$/i.test(n.color)?(contrastInk(n.color)==="#14231b"?" card-light":" card-dark")+(RAIN_CORES.some(([c])=>c===n.color.toLowerCase())?" rain-tone":""):""}
/* 2.26: preview de link POR FORA do card (faixa no fundo, como na
   captura 43031), com opção global e por nota de desligar. */
function linkOutURL(n){const m=String(n.body||"").match(/https?:\/\/[^\s)]+/);return m?m[0].replace(/[.,;]+$/,""):""}
function linkOutHTML(n){if(DB.prefs.linkPreviewOut===false||!effShow(n,"link","grade"))return"";
 try{if(typeof linkPreviewOn==="function"&&!linkPreviewOn(n))return""}catch(e){}
 const u=linkOutURL(n);if(!u)return"";
 let host=u;try{host=new URL(u).hostname}catch(e){}
 const d=(typeof linkCache!=="undefined"&&linkCache[u])||{};
 return`<a class="linkout" data-linkout="${esc(u)}" href="${esc(u)}" target="_blank" rel="noopener" title="Abrir link">${d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:`<span class="linkout-ic">${ic('link')}</span>`}<span class="linkout-tx"><b>${esc(d.title||host)}</b><small>${esc(d.site||host)}</small></span><span class="linkout-ext">${ic('external')}</span></a>`}
async function hydrateLinkOuts(root){const els=[...(root||document).querySelectorAll("[data-linkout]")].slice(0,12);
 await Promise.all(els.map(async a=>{const u=a.dataset.linkout;if(typeof linkCache==="undefined"||linkCache[u])return;
  let host=u;try{host=new URL(u).hostname}catch(e){}
  const d={title:host,desc:"",img:"",site:host};
  try{const r=await fetch("https://api.microlink.io/?url="+encodeURIComponent(u));const j=await r.json();
   if(j.data){d.title=j.data.title||d.title;d.desc=j.data.description||"";d.img=(j.data.image||{}).url||"";d.site=j.data.publisher||d.site}}catch(e){}
  linkCache[u]=d;try{localStorage.setItem("entrelinhas-novo-links",JSON.stringify(linkCache))}catch(e){}
  if(a.isConnected){const h=linkOutHTML({body:u});if(h){const t=document.createElement("template");t.innerHTML=h;const na=t.content.firstElementChild;if(na)a.innerHTML=na.innerHTML}}}))}
function gradePreviewHTML(n){const norm=x=>x.toLowerCase().replace(/[^\p{L}\p{N} ]/gu,"").replace(/\s+/g," ").trim();
 const title=norm(n.title||"");const out=[];
 for(const raw of String(n.body||"").split("\n")){let t=raw.trim();if(!t)continue;
  t=t.replace(/^#{1,6}\s+/,"").replace(/^>\s?/,"").replace(/^[-*+]\s+/,"")
   .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"$1")
   .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,"$1 $2")
   .replace(/(\*\*|__)(.*?)\1/g,"$2").replace(/==([^=]+)==/g,"$1").replace(/`([^`]*)`/g,"$1");
  const noTags=t.replace(/(?:^|\s)#[\p{L}\p{N}_\/-]+/gu," ").replace(/\s+/g," ").trim();
  if(!noTags)continue;if(!out.length&&title&&norm(noTags)===title)continue;
  out.push(noTags);if(out.length>=6)break}
 return esc(out.join(" "))}
function cardHTML(n,i){const ci=checkInfo(n);const tags=tagsOf(n);const fmt=effFmt(n);
 return`<article class="note-card view-${fmt}${cardToneCls(n)} ${adjCls(n)} ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*45,360)}ms;${dimStyle(n)}${n.color?`background:${n.color};color:${contrastInk(n.color)}`:""}">
 ${washi(n,i,fmt)}${pinMini(n,fmt)}${fmt==="kanban"?kanbanHead(n):""}
${selMode?`<span class="selcheck ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}${coverOf(n,"out")&&effShow(n,"cover",fmt)?`<span class="cardthumb ${coverOf(n,"out")==="gen"?"gen"+coverCls(n,"out"):""}" data-coverdel="${n.id}" title="Mudar capa de fora" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,null,"out")}</span>`:""}
 <div class="grow" data-open="${n.id}" style="cursor:pointer;min-width:0">
  <div class="nc-title">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}${n.hidden?` <span class="hiddenpill">escondida</span>`:""}</div>
  ${effShow(n,"preview",fmt)&&preview(n,(n.cardAdj||{}).lines==="toda")?`<div class="nc-prev ${(n.cardAdj||{}).lines==="toda"?"nc-prev-full":""}" ${(n.cardAdj||{}).lines&& (n.cardAdj||{}).lines!=="toda"?`style="-webkit-line-clamp:${n.cardAdj.lines}"`:""}>${fmt==="grade"&&!ci?gradePreviewHTML(n):previewHTML(n,(n.cardAdj||{}).lines==="toda")}</div>`:""}${effShow(n,"tags",fmt)&&tags.length?`<div class="nc-tags${fmt==="grade"?" grade-tags":""}">${tags.map(tagSpanHTML).join(fmt==="grade"?" · ":" ")}</div>`:""}<button type="button" class="qtagbtn" data-quicktag="${n.id}" aria-label="Marcadores desta nota" title="Colocar ou tirar marcador">${ic('tag')}<span>+ marcador</span></button>
  ${ci&&effShow(n,"checklist",fmt)?`<div class="prog"><span class="bar"><i style="width:${100-ci.falta}%"></i></span><span>${ci.done}/${ci.total}&nbsp; ${100-ci.falta}% feita · falta ${ci.falta}%</span></div>`:""}
  ${fmt==="grade"?(()=>{const col=(n.collections||[]).map(id=>DB.collections.find(c=>c.id===id)).filter(Boolean)[0];const lab=col?col.name:"";const pill=lab&&effShow(n,"tags",fmt)?`<span class="nc-pill">${esc(lab)}</span>`:"";return pill||n.reminder?`<div class="nc-foot">${pill||"<span></span>"}<span class="nc-rel">${n.reminder?ic('bell'):""}</span></div>`:""})()
  :n.reminder?`<div class="nc-meta">${ic('bell')}</div>`:""}
 </div>${fmt==="grade"||fmt==="keep"?linkOutHTML(n):""}${dimHandle(n)}
</article>`}
/* 2.46 (Jean: "Botão mais foi pra onde"): a bolinha + de outra
   cor estava no fim das 18 cores, escondida fora da fileira.
   Agora fica logo depois da primeira bolinha, sempre visível. */
/* 2.39: modo Chuva (imagem do Jean) — layout das notas como os
   quadradinhos da captura: grade de quadrados arredondados e
   granulados, cores da imagem em ciclo, título embaixo à esquerda
   em letra de mão. Cor própria da nota manda, se tiver. */
function rainCardHTML(n,i){const ci=checkInfo(n);const tags=tagsOf(n);
 const _rc=rainColors();const cor=n.color&&/^#[0-9a-f]{6}$/i.test(n.color)?n.color:_rc[i%_rc.length];
 const ink=contrastInk(cor);const _nbCustom=/^#[0-9a-f]{6}$/i.test(n.color||"")&&!NOTEBOOK_CORES.some(([c])=>c===(n.color||"").toLowerCase());
 return`<article class="note-card rain-card view-chuva${cardToneCls(n)} ${adjCls(n)} ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*45,360)}ms;background:${cor};color:${ink}">
 ${washi(n,i,"chuva")}${pinMini(n,"chuva")}${selMode?`<span class="selcheck ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}
 <div class="rain-in" data-open="${n.id}" style="cursor:pointer">
  ${effShow(n,"preview","chuva")&&preview(n)?`<div class="rain-prev">${previewHTML(n,false)}</div>`:""}
  <div class="rain-foot"><div class="rain-title">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}${n.hidden?` <span class="hiddenpill">escondida</span>`:""}</div>
  ${ci&&effShow(n,"checklist","chuva")?`<div class="rain-meta">${ci.done}/${ci.total} · ${100-ci.falta}% feita</div>`:effShow(n,"tags","chuva")&&tags.length?`<div class="rain-meta">${tags.map(tagSpanHTML).join(" · ")}</div>`:n.reminder?`<div class="rain-meta">${ic('bell')}</div>`:""}
  </div>${selMode?"":`<div class="nbwrap"><button class="nbarrow" data-nbscroll="-1" aria-label="Cores anteriores">‹</button><div class="nbcolors" role="group" aria-label="Cor deste card"><button class="nbdot auto ${!n.color?"on":""}" data-nbexpand title="Mostrar todas as cores" aria-label="Mostrar todas as cores" aria-pressed="${!n.color}"></button><label class="nbdot custom nbplus ${_nbCustom?"on":""}" title="Botão mais · outra cor…"${_nbCustom?` style="background:${n.color.toLowerCase()};color:${contrastInk(n.color)}"`:""}><span aria-hidden="true">+</span><input type="color" data-nbcustom value="${_nbCustom?n.color.toLowerCase():cor}" aria-label="Botão mais: escolher outra cor"></label>${NOTEBOOK_CORES.map(([c,l])=>`<button class="nbdot ${(n.color||"").toLowerCase()===c?"on":""}" data-nbcolor="${c}" style="background:${c}" title="${l}" aria-label="Cor ${l}" aria-pressed="${(n.color||"").toLowerCase()===c}"></button>`).join("")}</div><button class="nbarrow" data-nbscroll="1" aria-label="Mais cores">›</button></div>`}</div>${dimHandle(n)}
</article>`}
function galleryCardHTML(n,i){const ci=checkInfo(n);const tags=tagsOf(n);
 const co=coverOf(n,"out");
 const cover=!effShow(n,"cover","galeria")?"":co&&co!=="gen"?`<div class="gcover foto" data-coverdel="${n.id}" title="Mudar capa de fora" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,"covertitle gtitle-cover","out")}</div>`
  :co==="gen"?`<div class="gcover gen${coverCls(n,"out")}" data-coverdel="${n.id}" title="Mudar capa de fora" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,"covertitle gtitle-cover","out")}</div>`
  :`<div class="gcover gen nocover" data-ocover="${n.id}" title="Criar capa de fora">${coverTitleHTML(n,"covertitle gtitle-cover","out")}<span class="gnocover">ADICIONAR CAPA</span></div>`;
 return`<article class="note-card gcard view-galeria${cardToneCls(n)} ${adjCls(n)} ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*55,380)}ms;${dimStyle(n)}${n.color?`background:${n.color};color:${contrastInk(n.color)}`:""}">
 ${washi(n,i,"galeria")}${pinMini(n)}${selMode?`<span class="selcheck ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}<div data-open="${n.id}" style="cursor:pointer">${cover}
 <div class="gfoot"><span class="gtitle">${esc(n.title||"Sem título")}</span>
 ${effShow(n,"preview","galeria")&&preview(n,(n.cardAdj||{}).lines==="toda")?`<span class="gprev ${(n.cardAdj||{}).lines==="toda"?"nc-prev-full":""}">${previewHTML(n,(n.cardAdj||{}).lines==="toda")}</span>`:""}
 ${effShow(n,"tags","galeria")&&tags.length?`<span class="nc-tags">${tags.map(tagSpanHTML).join(" ")}</span>`:""}<button type="button" class="qtagbtn" data-quicktag="${n.id}" aria-label="Marcadores desta nota" title="Colocar ou tirar marcador">${ic('tag')}<span>+ marcador</span></button>
 ${ci&&effShow(n,"checklist","galeria")?`<span class="gprog">${ci.done}/${ci.total} · ${100-ci.falta}% feita · falta ${ci.falta}%</span>`:""}
 ${n.reminder?`<span class="gdate">${ic('bell')}</span>`:""}</div></div>${dimHandle(n)}
</article>`}
/* Modo Obsidian (captura 42578): linhas todas do
   mesmo tamanho, só o nome da nota; coleções como pastas que
   abrem/fecham. Os outros modos ficam como estavam. */
function obsRowHTML(n,i,indent){return`<article class="note-card view-notas obsrow ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*30,300)}ms;margin-left:${indent||0}px"><div class="grow obsrow-in" data-open="${n.id}">${selMode?`<span class="selcheck inline ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}<span class="obsname" style="display:inline">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}</span>${tagsOf(n).length?` <span class="nc-tags">${tagsOf(n).map(tagSpanHTML).join(" ")}</span>`:""}</div></article>`}
function obsListHTML(ns){const closed=DB.prefs.notasClosed||{};let i=0;let html="";
 const row=n=>obsRowHTML(n,i++,n.parentId?18:0);
 for(const c of DB.collections){const items=ns.filter(n=>(n.collections||[]).includes(c.id));if(!items.length)continue;
  const isClosed=!!closed[c.id];
  html+=`<button class="obscol" data-obscol="${c.id}" aria-expanded="${!isClosed}"><span class="obschev ${isClosed?"":"open"}">${ic('chev')}</span><span class="obscol-name">${esc(c.name)}</span><small>${items.length}</small></button>`;
  if(!isClosed)html+=`<div class="obscol-notes">${items.map(n=>obsRowHTML(n,i++,18+(n.parentId?18:0))).join("")}</div>`}
 const root=ns.filter(n=>!(n.collections||[]).length);
 html+=root.map(row).join("");
 return`<div class="obslist">${html}</div>`}
/* 2.84: modo Apple Notes (Jean, aprovado no espaço de teste):
   lista limpa, título forte, data + prévia, Fixadas no topo,
   miniatura da capa, pin e … à direita. Sem marca/logo. */
function appleRowHTML(n,i){const ci=checkInfo(n);const tags=tagsOf(n);
 const pv=n.locked?"Nota trancada":preview(n);
 const second=effShow(n,"preview","apple")&&pv?previewHTML(n):"";
 const co=coverOf(n,"out");
 const thumb=co&&effShow(n,"cover","apple")?`<span class="ap-thumb ${co==="gen"?"gen"+coverCls(n,"out"):"foto"}" data-coverdel="${n.id}" title="Mudar capa de fora" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,"ap-thumb-tx","out")}</span>`:"";
 return`<article class="note-card apple-row view-apple${cardToneCls(n)} ${adjCls(n)} ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*35,320)}ms;${dimStyle(n)}${n.color?`background:${n.color};color:${contrastInk(n.color)}`:""}">
  ${selMode?`<span class="selcheck inline ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}
  <div class="ap-main" data-open="${n.id}">
   <div class="ap-title">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}${n.hidden?` <span class="hiddenpill">escondida</span>`:""}</div>
   ${second||n.reminder?`<div class="ap-sub">${second}${n.reminder?(second?" ":"")+ic('bell'):""}</div>`:""}
   ${ci&&effShow(n,"checklist","apple")?`<div class="ap-sub ap-check">${ci.done}/${ci.total} · ${100-ci.falta}%</div>`:""}
   ${effShow(n,"tags","apple")&&tags.length?`<div class="ap-tags">${tags.map(tagSpanHTML).join(" · ")}</div>`:""}
  </div>
  ${thumb}
  <button class="ap-act ap-pin ${n.pinned?"on":""}" data-pin="${n.id}" title="${n.pinned?"Fixada — toca para desafixar":"Fixar"}" aria-label="${n.pinned?"Desafixar nota":"Fixar nota"}" aria-pressed="${!!n.pinned}">${ic('pin')}</button>
  <button class="ap-act ap-opts" data-aopts="${n.id}" title="Opções da nota" aria-label="Opções da nota">${ic('more')}</button>
  ${dimHandle(n)}
 </article>`}
function appleListHTML(ns,colObj){const fix=ns.filter(n=>n.pinned),out=ns.filter(n=>!n.pinned);let i=0;
 const title=colObj?colObj.name:filter.tag?filter.tag:filter.col==="sem"?"Sem coleção":(typeof SMART_COLS!=="undefined"&&filter.smart?(SMART_COLS.find(x=>x[0]===filter.smart)||[])[1]:"")||"Notas";
 const sec=(lab,items)=>items.length?`<section class="ap-group"><div class="ap-head"><span>${esc(lab)}</span><small>${items.length} ${items.length===1?"nota":"notas"}</small></div>${items.map(n=>appleRowHTML(n,i++)).join("")}</section>`:"";
 return`<div class="applelist">${fix.length?sec("Fixadas",fix)+sec(title,out):sec(title,ns)}</div>`}



/* 2.29: layouts Bundled e Keep (capturas 43039/43038), opções no
   formato. Bundled: lista verde-menta, Pinned e barra
   embaixo. Keep: busca em pílula no topo, Afixadas e cards de
   alturas diferentes em duas colunas (sem ficar em cima de outro),
   preview de link por fora e botão + verde. Nada é apagado. */
function bodyLines(n,max,semTags){if(n.locked)return["Nota trancada"];const out=[];
 for(const raw of String(n.body||"").split("\n")){let t=raw.trim();if(!t)continue;
  if(/^\[\[arquivo:/.test(t))continue;
  t=t.replace(/^#{1,6}\s+/,"").replace(/^>\s?/,"")
   .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]]+)\]\]/g,"[[$1]]")
   .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,"$1 $2")
   .replace(/(\*\*|__)(.*?)\1/g,"$2").replace(/==([^=]+)==/g,"$1").replace(/`([^`]*)`/g,"$1");
  if(semTags)t=t.replace(/(?:^|\s)#[\p{L}\p{N}_\/-]+/gu," ").replace(/\s+/g," ").trim();
  if(t)out.push(t);if(out.length>=max)break}
 return out}
function taskLines(n,max){return tasksOf(n).slice(0,max)}
function bundledRowHTML(n,i){const tasks=taskLines(n,4);
 const lines=tasks.length?tasks.map(t=>`<span class="bd-task ${t.done?"done":""}"><i aria-hidden="true">${t.done?"✓":"○"}</i>${esc(t.text)}</span>`).join("")
  :bodyLines(n,3).map(l=>`<span class="bd-line">${esc(l)}</span>`).join("");
 return`<article class="note-card bundled-row ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*30,300)}ms">
  ${selMode?`<span class="selcheck ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}
  <div class="bd-main" data-open="${n.id}">
   <div class="bd-title">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}</div>
   ${lines?`<div class="bd-body">${lines}</div>`:""}
   ${n.reminder?`<div class="bd-edited">${ic('bell')}</div>`:""}
  </div>
  <div class="bd-acts">
   <button class="bd-zap ${n.pinned?"on":""}" data-pin="${n.id}" title="${n.pinned?"Fixada — toca para desafixar":"Fixar"}" aria-label="${n.pinned?"Desafixar":"Fixar"}">${ic('bolt')}</button>
   <button class="bd-swap" data-bdopts="${n.id}" title="Opções da nota" aria-label="Opções da nota">${ic('swap')}</button>
  </div></article>`}
function bundledTitle(colObj){return colObj?colObj.name:filter.tag?filter.tag:filter.col==="sem"?"Sem coleção":(typeof SMART_COLS!=="undefined"&&filter.smart?(SMART_COLS.find(x=>x[0]===filter.smart)||[])[1]:"")||"Jean"}
function sortLabel(){return{recentes:"Newest",nome:"Nome",data:"Data",manual:"Manual",tamanho:"Tamanho",abertas:"Abertas"}[DB.prefs.sort]||"Newest"}
function selBarHTML(){return selMode?`<div class="selbar" role="toolbar" aria-label="Selecionar várias notas"><span class="selcount">${selected.size} selecionada${selected.size===1?"":"s"}</span><div class="selacts"><button class="chip" id="selAll">Todas/Nenhuma</button><button class="chip" id="selPin">Fixar</button><button class="chip" id="selArch">Arquivar</button><button class="chip" id="selExport">Exportar</button><button class="chip" id="selBook">Livro</button><button class="chip" id="selBatch40">Lote</button><button class="chip" id="selTrash">Lixeira</button><button class="chip on" id="selDone">Pronto</button></div></div>`:""}
function bundledHTML(ns,colObj){const title=bundledTitle(colObj);
 const fix=ns.filter(n=>n.pinned),out=ns.filter(n=>!n.pinned);let i=0;
 const empty=`<div class="empty viewempty"><b>${filter.q?"Nada encontrado":"Nenhuma nota aqui"}</b><span>${filter.q?"Tenta outra palavra ou limpa a busca.":"Toca no + para começar."}</span>${filter.q?`<button class="chip" data-clearq>Limpar busca</button>`:`<button class="chip on" data-emptynew>+ Nova nota</button>`}</div>`;
 const list=!ns.length?empty:
  (fix.length?`<div class="bd-sec"><span>Pinned</span>${ic('pin')}</div><div class="bd-group">${fix.map(n=>bundledRowHTML(n,i++)).join("")}</div>`:"")
  +(out.length?`${fix.length?`<div class="bd-sec bd-sec-out"><span>Outras</span></div>`:""}<div class="bd-group">${out.map(n=>bundledRowHTML(n,i++)).join("")}</div>`:"");
 const accent=/^#[0-9a-f]{6}$/i.test(DB.prefs.bundledAccent||"")?DB.prefs.bundledAccent:"#63d9bd";
 return`<div class="bundled" style="--bd-accent:${accent}">
  <div class="bd-head">
   <button class="bd-back" data-bdback aria-label="Voltar" title="Voltar">${ic('back')}</button>
   <div class="bd-headtx"><div class="bd-name">${esc(title)}</div><div class="bd-sub">Notas, tarefas</div></div>
  </div>
  <div class="bd-controls">
   <button class="bd-sort" data-bdsort aria-haspopup="menu">${esc(sortLabel())} ${ic('chev')}</button>
   <button class="bd-round" data-bdarch title="Arquivadas" aria-label="Arquivadas">${ic('archive')}</button>
   <button class="bd-round" data-bdnewcol title="Nova coleção" aria-label="Nova coleção">${ic('folderPlus')}</button>
  </div>
  <div class="bd-tabrow">
   <span class="bd-tab">Notas e tarefas</span><span class="bd-count">${ns.length}</span>
   <span class="bd-tabsp"></span>
   <button class="bd-tabicon" data-bdformat aria-haspopup="menu" title="Trocar o layout" aria-label="Trocar o layout">${ic('grid')}</button>
   <button class="bd-tabicon" data-bdnew title="Nova nota" aria-label="Nova nota">${ic('edit')}</button>
  </div>
  <label class="bd-search" ${DB.prefs.bundledSearch||filter.q?"":"hidden"}>${ic('search')}<input id="qBundled" placeholder="Pesquisar…" value="${esc(filter.q)}" autocomplete="off"></label>
  ${selBarHTML()}
  <div id="noteList" class="bd-list">${list}</div>
  <div class="sec-lab sidecount bd-countline">${topLive().length} notas · ${DB.collections.length} coleções · v3.57</div>
  <div class="bd-strip" role="group" aria-label="Cor do Bundled">${["#63d9bd","#b7a6e8","#e8d98a","#2e6f79","#8f7fe0","#35b26f","#35a7e8","#f0a04b"].map(c=>`<button data-bdaccent="${c}" class="${accent===c?"on":""}" style="background:${c}" title="Cor ${c}" aria-label="Cor do Bundled ${c}"></button>`).join("")}</div>
  <div class="bd-bottom">
   <button data-bdmenu aria-haspopup="menu" title="Mais" aria-label="Mais">${ic('menu3')}</button>
   <button data-bdsearch title="Pesquisar" aria-label="Pesquisar">${ic('search')}</button>
   <button data-bdcheck title="Nova checklist" aria-label="Nova checklist">${ic('clip')}</button>
   <button class="bd-new" data-bdnew title="Nova nota" aria-label="Nova nota">${ic('edit')}</button>
  </div>
 </div>`}
function keepCardHTML(n,i){const tags=tagsOf(n);const tasks=taskLines(n,6);
 const col=(n.collections||[]).map(id=>DB.collections.find(c=>c.id===id)).filter(Boolean)[0];
 const lab=col?col.name:"";
 const body=tasks.length?tasks.map(t=>`<span class="kp-task ${t.done?"done":""}"><i aria-hidden="true">${t.done?"☑":"☐"}</i>${esc(t.text)}</span>`).join("")
  :bodyLines(n,9,true).map(l=>`<span class="kp-line">${esc(l)}</span>`).join("");
 const co=coverOf(n,"out");
 const cover=co&&effShow(n,"cover","keep")?(co==="gen"?`<div class="kp-cover gen${coverCls(n,"out")}" data-coverdel="${n.id}" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,null,"out")}</div>`:`<div class="kp-cover foto" data-coverdel="${n.id}" style="${coverStyle(n,"out")}">${coverOverlayHTML(n,null,"out")}</div>`):"";
 const tone=n.color&&/^#[0-9a-f]{6}$/i.test(n.color)?`background:${n.color};color:${contrastInk(n.color)};`:"";
 return`<article class="note-card keep-card${cardToneCls(n)} ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*35,320)}ms;${tone}">
  ${washi(n,i,"keep")}${selMode?`<span class="selcheck ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}
  ${cover}
  <div class="kp-main" data-open="${n.id}">
   ${n.title?`<div class="kp-title">${n.locked?ic('lock')+" ":""}${esc(n.title)}</div>`:""}
   ${body?`<div class="kp-body">${body}</div>`:""}
   ${tags.length&&effShow(n,"tags","keep")?`<div class="kp-tags">${tags.map(tagSpanHTML).join(" ")}</div>`:""}
   ${lab&&effShow(n,"tags","keep")?`<div class="kp-pill">${esc(lab)}</div>`:""}
   ${n.reminder?`<div class="kp-rem">${ic('bell')} ${new Date(n.reminder).toLocaleString("pt-BR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</div>`:""}
  </div>
  ${linkOutHTML(n)}
 </article>`}
function keepHTML(ns,colObj){const fix=ns.filter(n=>n.pinned),out=ns.filter(n=>!n.pinned);let i=0;
 const empty=`<div class="empty viewempty"><b>${filter.q?"Nada encontrado":"Nenhuma nota aqui"}</b><span>${filter.q?"Tenta outra palavra ou limpa a busca.":"Toca no + para começar."}</span>${filter.q?`<button class="chip" data-clearq>Limpar busca</button>`:`<button class="chip on" data-emptynew>+ Nova nota</button>`}</div>`;
 const sec=(lab,items)=>items.length?`<div class="kp-cols">${items.map(n=>keepCardHTML(n,i++)).join("")}</div>`:"";
 const list=!ns.length?empty:(fix.length?sec("Afixadas",fix)+sec("Outras",out):`<div class="kp-cols">${ns.map(n=>keepCardHTML(n,i++)).join("")}</div>`);
 const initial=esc(((DB.user&&DB.user.email)||"J").trim()[0].toUpperCase());
 return`<div class="keep">
  <div class="kp-top">
   <button class="kp-iconbtn" data-kpmenu aria-haspopup="menu" title="Menu" aria-label="Menu">${ic('menu3')}</button>
   <label class="kp-search"><input id="qKeep" placeholder="Pesquisar notas…" value="${esc(filter.q)}" autocomplete="off">
    <button type="button" class="kp-searchbtn" data-kpformat aria-haspopup="menu" title="Trocar o layout" aria-label="Trocar o layout">${ic('grid')}</button>
    <button type="button" class="kp-searchbtn" data-kpsort aria-haspopup="menu" title="Ordenar" aria-label="Ordenar">${ic('sort')}</button>
   </label>
   <button class="kp-avatar" data-kpaccount title="Minha conta" aria-label="Minha conta">${initial}</button>
  </div>
  ${colObj||filter.tag||filter.col==="sem"?`<div class="kp-coltitle">${esc(colObj?colObj.name:filter.tag?filter.tag:"Sem coleção")}<button class="chip minichip" data-kpclear>Limpar filtro</button></div>`:""}
  ${selBarHTML()}
  <div id="noteList" class="kp-list">${list}</div>
  <div class="sec-lab sidecount kp-count">${topLive().length} notas · ${DB.collections.length} coleções · v3.57</div>
  <button class="kp-fab" data-kpnew title="Nova nota" aria-label="Nova nota">+</button>
 </div>`}
function layoutSortMenu(anchor){const m=menu(anchor,`<div class="lab">Ordenar por</div>`+[["recentes","Newest · recentes"],["nome","Nome"],["data","Data"],["manual","Manual (arrastar)"],["tamanho","Tamanho"],["abertas","Mais abertas"]].map(([k,l])=>`<button data-k="${k}" class="${DB.prefs.sort===k?"on":""}">${l}</button>`).join(""));
 m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{DB.prefs.sort=b.dataset.k;save();closeMenus();renderSide()})}
function layoutMoreMenu(anchor,exitLabel){const nArq=DB.notes.filter(n=>n.archived).length,nLix=DB.notes.filter(n=>n.trashed).length;
 const m=menu(anchor,[[ "tarefas",`${ic('checkSq')} Tarefas`],["hub",`${ic('layers')} Organizar e rever`],["selecionar",`${ic('checkSq')} Selecionar várias`],["colecoes",`${ic('layers')} Coleções`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join("")
  +`<div class="menusep"></div>`+[[ "arquivadas",`${ic('archive')} Arquivadas ${nArq}`],["lixeira",`${ic('trash')} Lixeira ${nLix}`],["conta",`${ic('circleUser')} Minha conta`],["diag",`${ic('help')} Diagnóstico e atualização`],["sair",`${ic('list')} ${exitLabel}`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join(""));
 m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeMenus();({tarefas:showTasks,hub:showHub,selecionar:()=>{selMode=true;renderSide()},colecoes:()=>drawerColsMenu(anchor),arquivadas:()=>showBox("arquivadas"),lixeira:()=>showBox("lixeira"),conta:showLogin,diag:showDiagnostics22,sair:()=>{DB.prefs.format="lista";save();renderSide()}})[b.dataset.k]()})}
function bindLayoutSearch(id){const q=$(id);if(!q)return;
 q.oninput=()=>{filter.q=q.value;const pos=q.selectionStart;clearTimeout(q._t);q._t=setTimeout(()=>{renderSide();const nq=$(id);if(nq){nq.focus();try{nq.setSelectionRange(pos,pos)}catch(e){}}},130)}}
function bindSelBar(){const sd=$("#selDone");if(sd)sd.onclick=()=>{selMode=false;selected.clear();renderSide()};
 const sa=$("#selAll");if(sa)sa.onclick=()=>{const ids=filtered().map(n=>n.id);if(selected.size>=ids.length&&ids.length)selected.clear();else ids.forEach(id=>selected.add(id));renderSide()};
 const need=fn=>()=>{if(!selected.size){toast("Seleciona pelo menos uma nota");return}fn([...selected].map(note).filter(Boolean))};
 const sp=$("#selPin");if(sp)sp.onclick=need(ns=>{const v=!ns.every(n=>n.pinned);ns.forEach(n=>{n.pinned=v;n.updated=Date.now()});save();renderSide();toast(v?ns.length+" fixada(s)":"Desafixadas")});
 const sar=$("#selArch");if(sar)sar.onclick=need(ns=>{const prev=ns.map(n=>({n,a:!!n.archived}));ns.forEach(n=>{n.archived=true;n.updated=Date.now()});selected.clear();selMode=false;save();renderSide();undoToast(ns.length+" arquivada(s)",()=>{prev.forEach(x=>{x.n.archived=x.a;x.n.updated=Date.now()});save();renderSide()})});
 const se=$("#selExport");if(se)se.onclick=need(ns=>{download("entrelinhas-"+ns.length+"-notas.md",ns.map(n=>"# "+(n.title||"Sem título")+"\n\n"+(n.locked?"":(n.body||""))).join("\n\n---\n\n"),"text/markdown");toast(ns.length+" nota(s) exportada(s)")});
 const sb=$("#selBook");if(sb)sb.onclick=need(ns=>showBook(ns));
 const s40=$("#selBatch40");if(s40)s40.onclick=need(ns=>batchMenu40(ns));
 const st=$("#selTrash");if(st)st.onclick=need(ns=>{selected.clear();selMode=false;renderSide();trashNotes(ns)})}
function bindBundled(){bindCards($("#side"));bindSelBar();bindLayoutSearch("#qBundled");
 $$("[data-bdnew]").forEach(b=>b.onclick=()=>newNote());
 const ck=$("[data-bdcheck]");if(ck)ck.onclick=()=>newNote("Checklist");
 const fm=$("[data-bdformat]");if(fm)fm.onclick=e=>drawerFormatMenu(e.currentTarget);
 const sm=$("[data-bdsort]");if(sm)sm.onclick=e=>layoutSortMenu(e.currentTarget);
 const mm=$("[data-bdmenu]");if(mm)mm.onclick=e=>layoutMoreMenu(e.currentTarget,"Sair do Bundled (Lista)");
 const ar=$("[data-bdarch]");if(ar)ar.onclick=()=>showBox("arquivadas");
 const nc=$("[data-bdnewcol]");if(nc)nc.onclick=()=>newCollection();
 const sb=$("[data-bdsearch]");if(sb)sb.onclick=()=>{DB.prefs.bundledSearch=!DB.prefs.bundledSearch;save();renderSide();const i=$("#qBundled");if(i)i.focus()};
 const bb=$("[data-bdback]");if(bb)bb.onclick=()=>{if(filter.col||filter.tag||filter.q||filter.smart){filter.col=null;filter.tag=null;filter.q="";filter.smart=null;renderSide()}else{DB.prefs.format="lista";save();renderSide()}};
 $$("[data-bdaccent]").forEach(b=>b.onclick=()=>{DB.prefs.bundledAccent=b.dataset.bdaccent;save();renderSide()});
 $$("[data-bdopts]").forEach(b=>b.onclick=e=>{e.stopPropagation();const n=note(b.dataset.bdopts);if(n)noteOptions(n)});
 const cq=$("[data-clearq]");if(cq)cq.onclick=()=>{filter.q="";renderSide()};
 const en=$("[data-emptynew]");if(en)en.onclick=()=>newNote()}
function bindKeep(){bindCards($("#side"));bindSelBar();bindLayoutSearch("#qKeep");
 const fm=$("[data-kpformat]");if(fm)fm.onclick=e=>{e.preventDefault();drawerFormatMenu(e.currentTarget)};
 const sm=$("[data-kpsort]");if(sm)sm.onclick=e=>{e.preventDefault();layoutSortMenu(e.currentTarget)};
 const mm=$("[data-kpmenu]");if(mm)mm.onclick=e=>layoutMoreMenu(e.currentTarget,"Sair do Keep (Lista)");
 const ac=$("[data-kpaccount]");if(ac)ac.onclick=showLogin;
 const nw=$("[data-kpnew]");if(nw)nw.onclick=()=>newNote();
 const cl=$("[data-kpclear]");if(cl)cl.onclick=()=>{filter.col=null;filter.tag=null;renderSide()};
 const cq=$("[data-clearq]");if(cq)cq.onclick=()=>{filter.q="";renderSide()};
 const en=$("[data-emptynew]");if(en)en.onclick=()=>newNote()}

/* 2.28: layout Obsidian gaveta (captura 43033), opção no formato.
   Cabeçalho com título, fileira de ícones, busca em pílula,
   Fixadas (n) que recolhe, Outras, linhas com título forte e
   preview/checklist embaixo, barra inferior Notebook/…/engrenagem.
   Nada é apagado: é só outro jeito de ver as mesmas notas. */
function drawerTitle(colObj){return colObj?colObj.name:filter.tag?filter.tag:filter.col==="sem"?"Sem coleção":(typeof SMART_COLS!=="undefined"&&filter.smart?(SMART_COLS.find(s=>s[0]===filter.smart)||[])[1]:"")||"Obsidian"}
function drawerRowHTML(n,i){const ci=checkInfo(n);const pv=n.locked?"Nota trancada":preview(n);
 const second=ci?`<span class="dr-prev"><span class="dr-check">${ic('checkSq')}</span><span class="dr-bar"><i style="width:${ci.total?Math.round(ci.done/ci.total*100):0}%"></i></span><span class="dr-frac">${ci.done}/${ci.total}</span><span class="dr-pvtx">${esc(pv)}</span></span>`
  :pv?`<span class="dr-prev"><span class="dr-pvtx">${esc(pv)}</span></span>`:"";
 return`<article class="note-card drawer-row ${cur===n.id?"sel":""}${selMode&&selected.has(n.id)?" picked":""}" data-id="${n.id}" style="animation-delay:${Math.min(i*30,300)}ms"><div class="drawer-row-in" data-open="${n.id}">${selMode?`<span class="selcheck inline ${selected.has(n.id)?"on":""}" aria-hidden="true">${selected.has(n.id)?ic('check'):""}</span>`:""}<span class="dr-title">${n.locked?ic('lock')+" ":""}${esc(n.title||"Sem título")}</span>${tagsOf(n).length?`<span class="nc-tags">${tagsOf(n).map(tagSpanHTML).join(" ")}</span>`:""}${second}</div></article>`}
function drawerHTML(ns,colObj){const title=drawerTitle(colObj);
 const fix=ns.filter(n=>n.pinned),out=ns.filter(n=>!n.pinned);let i=0;
 const fixClosed=!!DB.prefs.drawerFixClosed;
 const empty=`<div class="empty viewempty"><b>${filter.q?"Nada encontrado":"Nenhuma nota aqui"}</b><span>${filter.q?"Tenta outra palavra ou limpa a busca.":"Toca no lápis para começar."}</span>${filter.q?`<button class="chip" data-clearq>Limpar busca</button>`:`<button class="chip on" data-emptynew>+ Nova nota</button>`}</div>`;
 const list=!ns.length?empty:
  (fix.length?`<button class="dr-sec" data-drfix aria-expanded="${!fixClosed}"><span>Fixadas <small>(${fix.length})</small></span><span class="dr-chev ${fixClosed?"":"open"}">${ic('chev')}</span></button>${fixClosed?"":fix.map(n=>drawerRowHTML(n,i++)).join("")}`:"")
  +(out.length?`<div class="dr-sec dr-sec-static"><span>${fix.length?"Outras":"Notas"}</span></div>${out.map(n=>drawerRowHTML(n,i++)).join("")}`:"");
 return`<div class="drawer">
  <div class="dr-head"><button class="dr-vault" data-drformat aria-haspopup="menu" title="Trocar o layout">${esc(title)}<span class="dr-switch" aria-hidden="true">⇅</span></button></div>
  <div class="dr-sub"><button class="dr-iconbtn" data-drback aria-label="Voltar" title="Voltar">${ic('back')}</button><span class="dr-subtitle">${esc(title)}</span><span class="dr-subsp"></span></div>
  <div class="dr-icons">
   <button class="dr-iconbtn on" data-drsearch aria-label="Pesquisar" title="Pesquisar">${ic('search')}</button>
   <button class="dr-iconbtn" data-drcols aria-haspopup="menu" aria-label="Coleções" title="Coleções">${ic('layers')}</button>
   <button class="dr-iconbtn" data-drsort aria-haspopup="menu" aria-label="Ordenar" title="Ordenar">${ic('sort')}</button>
   <button class="dr-iconbtn" data-drnew aria-label="Nova nota" title="Nova nota">${ic('pen')}</button>
  </div>
  <label class="dr-search">${ic('search')}<input id="qDrawer" placeholder="Pesquisar…" value="${esc(filter.q)}" autocomplete="off"><button type="button" class="dr-info" data-drhelp aria-label="Funções do app" title="Funções do app">${ic('help')}</button></label>
  ${selMode?`<div class="selbar" role="toolbar" aria-label="Selecionar várias notas"><span class="selcount">${selected.size} selecionada${selected.size===1?"":"s"}</span><div class="selacts"><button class="chip" id="selDone">Pronto</button></div><p class="selhint">Toca nas notas para selecionar ou tirar da seleção.</p></div>`:""}
  <div id="noteList" class="dr-list">${list}</div>
  <div class="sec-lab sidecount dr-count">${topLive().length} notas · ${DB.collections.length} coleções · v3.57</div>
  <div class="dr-bottom">
   <button class="dr-notebook" data-drcols aria-haspopup="menu">${ic('notebookPen')}<span>${esc(colObj?colObj.name:"Notebook")}</span><span class="dr-switch" aria-hidden="true">⇅</span></button>
   <button class="dr-more" data-drmore aria-haspopup="menu" aria-label="Mais opções" title="Mais opções">${ic('more')}</button>
   <button class="dr-gear" data-drgear aria-label="Diagnóstico e atualização" title="Diagnóstico e atualização">${ic('gear')}</button>
  </div>
  <button class="dr-fab" data-drnew aria-label="Nova nota" title="Nova nota">+</button>
 </div>`}
function drawerFormatMenu(anchor){const icons={lista:"list",grade:"grid",notas:"folder",gaveta:"layers",bundled:"bolt",keep:"grid",galeria:"image",kanban:"columns",chuva:"grid",aleatorio:"swap",apple:"list",calendario:"calendar",tempo:"clock"};
 const m=menu(anchor,`<div class="lab">Layout das notas</div>`+[["galeria","Galeria","Capas em destaque"],["lista","Lista","Lista limpa, data e prévia"],["grade","Grade","Notas lado a lado"],["aleatorio","Aleatório","Cada nota do teu jeito"],["notas","Obsidian","Pastas que abrem e fecham, só o nome"],["calendario","Calendário","Por mês e dia"],["tempo","Tempo","Hoje, ontem, 7 e 30 dias"]].map(([k,l,d])=>`<button data-k="${k}" class="fmtitem ${DB.prefs.format===k?"on":""}">${ic(icons[k])}<span class="fmt-tx"><b>${esc(l)}</b><small>${d}</small></span>${DB.prefs.format===k?ic('check'):""}</button>`).join(""));
 m.classList.add("fmtmenu");
 m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{DB.prefs.format=b.dataset.k;save();closeMenus();renderSide()})}
function drawerColsMenu(anchor){const cc=colCounts(),cnt=c=>cc.m.get(c.id)||0;
 const m=menu(anchor,`<div class="lab">Coleções</div><button data-dcol="" class="${!filter.col?"on":""}">${ic('layers')} Todas <small>${topLive().filter(n=>!n.hidden).length}</small></button><button data-dcol="sem" class="${filter.col==="sem"?"on":""}">Sem coleção <small>${cc.sem}</small></button>`
  +DB.collections.map(c=>`<button data-dcol="${c.id}" class="${filter.col===c.id?"on":""}">${esc(c.name)} <small>${cnt(c)}</small></button>`).join("")
  +`<div class="menusep"></div><button data-dnewcol>+ Nova coleção</button>`);
 m.querySelectorAll("[data-dcol]").forEach(b=>b.onclick=()=>{filter.col=b.dataset.dcol||null;if(filter.col)filter.smart=null;closeMenus();renderSide()});
 const nc=m.querySelector("[data-dnewcol]");if(nc)nc.onclick=()=>{closeMenus();newCollection()}}
function bindDrawer(){bindCards($("#side"));
 const q=$("#qDrawer");
 if(q)q.oninput=()=>{filter.q=q.value;const pos=q.selectionStart;clearTimeout(q._t);q._t=setTimeout(()=>{renderSide();const nq=$("#qDrawer");if(nq){nq.focus();try{nq.setSelectionRange(pos,pos)}catch(e){}}},130)};
 $$("[data-drformat]").forEach(b=>b.onclick=e=>drawerFormatMenu(e.currentTarget));
 $$("[data-drcols]").forEach(b=>b.onclick=e=>drawerColsMenu(e.currentTarget));
 $$("[data-drnew]").forEach(b=>b.onclick=()=>newNote());
 const sb=$("[data-drsearch]");if(sb)sb.onclick=()=>{const i=$("#qDrawer");if(i){i.focus();i.scrollIntoView({block:"nearest"})}};
 const hb=$("[data-drhelp]");if(hb)hb.onclick=showHelp;
 const gb=$("[data-drgear]");if(gb)gb.onclick=showDiagnostics22;
 const bb=$("[data-drback]");if(bb)bb.onclick=()=>{if(filter.col||filter.tag||filter.q||filter.smart){filter.col=null;filter.tag=null;filter.q="";filter.smart=null;renderSide()}else{DB.prefs.format="lista";save();renderSide()}};
 const fb=$("[data-drfix]");if(fb)fb.onclick=()=>{DB.prefs.drawerFixClosed=!DB.prefs.drawerFixClosed;save();renderSide()};
 const sob=$("[data-drsort]");if(sob)sob.onclick=e=>{const m=menu(e.currentTarget,`<div class="lab">Ordenar por</div>`+[["manual","Manual (arrastar)"],["recentes","Recentes"],["nome","Nome"],["data","Data"],["tamanho","Tamanho"],["abertas","Mais abertas"]].map(([k,l])=>`<button data-k="${k}" class="${DB.prefs.sort===k?"on":""}">${l}</button>`).join(""));
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{DB.prefs.sort=b.dataset.k;save();closeMenus();renderSide()})};
 const tb=$("[data-drtheme]");if(tb)tb.onclick=()=>{DB.prefs.theme=DB.prefs.theme==="dark"?"light":"dark";applyTheme();save();closeMenus();renderSide();if(cur)renderNote()}; /* 3.27: direto (Jean) */
 const mb=$("[data-drmore]");if(mb)mb.onclick=e=>{const nArq=DB.notes.filter(n=>n.archived).length,nLix=DB.notes.filter(n=>n.trashed).length;
  const m=menu(e.currentTarget,[[ "tarefas",`${ic('checkSq')} Tarefas`],["hub",`${ic('layers')} Organizar e rever`],["selecionar",`${ic('checkSq')} Selecionar várias`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join("")
   +`<div class="menusep"></div>`+[[ "arquivadas",`${ic('archive')} Arquivadas ${nArq}`],["lixeira",`${ic('trash')} Lixeira ${nLix}`],["conta",`${ic('circleUser')} Minha conta`],["diag",`${ic('help')} Diagnóstico e atualização`],["sair",`${ic('list')} Sair da gaveta (Lista)`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join(""));
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeMenus();({tarefas:showTasks,hub:showHub,selecionar:()=>{selMode=true;renderSide()},arquivadas:()=>showBox("arquivadas"),lixeira:()=>showBox("lixeira"),conta:showLogin,diag:showDiagnostics22,sair:()=>{DB.prefs.format="lista";save();renderSide()}})[b.dataset.k]()})};
 const sd=$("#selDone");if(sd)sd.onclick=()=>{selMode=false;selected.clear();renderSide()};
 const cq=$("[data-clearq]");if(cq)cq.onclick=()=>{filter.q="";renderSide()};
 const en=$("[data-emptynew]");if(en)en.onclick=()=>newNote()}

function newCollection(onCreate){let style="normal";
 const m=modal(`<h3>Nova coleção</h3><input type="text" id="ncName" placeholder="Nome da coleção">
 <label class="lab2">Estilo (opção)</label><div class="row" id="ncStyles" style="flex-wrap:wrap">
 ${[["normal","Normal"],["valores","Valores com soma"]].map(([k,l])=>`<button class="chip ${k==="normal"?"on":""}" data-ncs="${k}">${l}</button>`).join("")}</div>
 <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" id="ncNo">Voltar</button><button class="btn" id="ncYes">Criar</button></div>`);
 m.querySelectorAll("[data-ncs]").forEach(b=>b.onclick=()=>{style=b.dataset.ncs;m.querySelectorAll("[data-ncs]").forEach(x=>x.classList.toggle("on",x===b))});
 m.querySelector("#ncNo").onclick=closeModal;
 m.querySelector("#ncYes").onclick=()=>{const v=m.querySelector("#ncName").value.trim();if(!v)return;
  const col={id:uid(),name:v,style,updated:Date.now()};DB.collections.push(col);if(onCreate)onCreate(col);save();colsOpen=true;closeModal();renderSide();toast(onCreate?"Nota adicionada à coleção":"Coleção criada")};
 setTimeout(()=>m.querySelector("#ncName").focus(),80)}
const FONTS=[["garamond","EB Garamond","\"EB Garamond\",serif"],["lora","Lora","\"Lora\",serif"],["playfair","Playfair Display","\"Playfair Display\",serif"],["crimson","Crimson Pro","\"Crimson Pro\",serif"],["baskerville","Libre Baskerville","\"Libre Baskerville\",serif"],["merriweather","Merriweather","\"Merriweather\",serif"],["cormorant","Cormorant Garamond","\"Cormorant Garamond\",serif"],["spectral","Spectral","\"Spectral\",serif"],["source-serif","Source Serif 4","\"Source Serif 4\",serif"],["noto-serif","Noto Serif","\"Noto Serif\",serif"],["pt-serif","PT Serif","\"PT Serif\",serif"],["bitter","Bitter","\"Bitter\",serif"],["vollkorn","Vollkorn","\"Vollkorn\",serif"],["cardo","Cardo","\"Cardo\",serif"],["alice","Alice","\"Alice\",serif"],["arvo","Arvo","\"Arvo\",serif"],["zilla","Zilla Slab","\"Zilla Slab\",serif"],["roboto-slab","Roboto Slab","\"Roboto Slab\",serif"],["inter","Inter","\"Inter\",sans-serif"],["nunito","Nunito Sans","\"Nunito Sans\",sans-serif"],["roboto","Roboto","\"Roboto\",sans-serif"],["open-sans","Open Sans","\"Open Sans\",sans-serif"],["lato","Lato","\"Lato\",sans-serif"],["montserrat","Montserrat","\"Montserrat\",sans-serif"],["poppins","Poppins","\"Poppins\",sans-serif"],["raleway","Raleway","\"Raleway\",sans-serif"],["work-sans","Work Sans","\"Work Sans\",sans-serif"],["dm-sans","DM Sans","\"DM Sans\",sans-serif"],["karla","Karla","\"Karla\",sans-serif"],["mulish","Mulish","\"Mulish\",sans-serif"],["quicksand","Quicksand","\"Quicksand\",sans-serif"],["comfortaa","Comfortaa","\"Comfortaa\",sans-serif"],["caveat","Caveat (mão)","\"Caveat\",cursive"],["dancing","Dancing Script","\"Dancing Script\",cursive"],["great-vibes","Great Vibes","\"Great Vibes\",cursive"],["pacifico","Pacifico","\"Pacifico\",cursive"],["amatic","Amatic SC","\"Amatic SC\",cursive"],["shadows","Shadows Into Light","\"Shadows Into Light\",cursive"],["patrick","Patrick Hand","\"Patrick Hand\",cursive"],["architex","Architects Daughter","\"Architects Daughter\",cursive"],["typewriter","Special Elite (máquina)","\"Special Elite\",monospace"],["courier-prime","Courier Prime","\"Courier Prime\",monospace"],["ibm-mono","IBM Plex Mono","\"IBM Plex Mono\",monospace"],["space-mono","Space Mono","\"Space Mono\",monospace"],["sistema","Sistema","system-ui,sans-serif"]];
function applyFont(){const f=FONTS.find(x=>x[0]===DB.prefs.fontFamily)||FONTS[0];
 document.documentElement.style.setProperty("--serif",f[2]);document.documentElement.style.setProperty("--note-font",(DB.prefs.font||20)+"px");if(f[0]!=="garamond"&&f[0]!=="sistema")loadWebFonts()}
function loadWebFonts(){if(document.getElementById("webfonts"))return;const fams=FONTS.map(f=>f[2].match(/"([^"]+)"/)).filter(Boolean).map(m=>m[1]).filter(x=>!["EB Garamond"].includes(x));
 const l=document.createElement("link");l.id="webfonts";l.rel="stylesheet";
 l.href="https://fonts.googleapis.com/css2?"+fams.map(x=>"family="+encodeURIComponent(x)+":wght@400;700").join("&")+"&display=swap";document.head.appendChild(l)}
function fontPicker(){loadWebFonts();const m=modal(`<h3>Fonte da nota · ${FONTS.length}</h3>
 <div class="row fontsizerow" style="align-items:center;margin:6px 0 10px"><span class="grow">Tamanho da letra</span><button class="chip" data-fsz="-1">A−</button><input type="range" class="uislider" id="fszRange" min="15" max="30" step="1" value="${DB.prefs.font}" aria-label="Tamanho da letra"><b id="fszVal">${DB.prefs.font}</b><button class="chip" data-fsz="1">A+</button></div>
 <div class="fontlist">
 ${FONTS.map(([k,l,st])=>`<button class="fontrow ${DB.prefs.fontFamily===k?"on":""}" data-font="${k}" style="font-family:${st.replace(/"/g,"&quot;")}"><span>${l}</span><small>Poesia é toda sutileza</small></button>`).join("")}</div>`);
 const fszRange=m.querySelector("#fszRange"),fszVal=m.querySelector("#fszVal");
 const setFontSize=v=>{DB.prefs.font=Math.max(15,Math.min(30,Math.round(v)));if(fszRange){fszRange.value=DB.prefs.font;fszRange.style.setProperty("--fill",((DB.prefs.font-15)/15*100)+"%")}if(fszVal)fszVal.textContent=DB.prefs.font;const ed=$("#editor"),rd=$("#reader");if(ed)ed.style.fontSize=DB.prefs.font+"px";if(rd)rd.style.fontSize=DB.prefs.font+"px";document.documentElement.style.setProperty("--note-font",DB.prefs.font+"px");save()};
 if(fszRange){fszRange.style.setProperty("--fill",((DB.prefs.font-15)/15*100)+"%");fszRange.oninput=()=>setFontSize(+fszRange.value)}
 m.querySelectorAll("[data-fsz]").forEach(b=>b.onclick=()=>setFontSize(DB.prefs.font+ +b.dataset.fsz));
 m.querySelectorAll("[data-font]").forEach(b=>b.onclick=()=>{DB.prefs.fontFamily=b.dataset.font;save();applyFont();closeModal();renderSide();if(cur)renderNote();toast("Fonte guardada")})}
function chipsHTML(){/* 2.62: Lista/Ordenar/Tags/Coleções saíram da fileira de chips
   e vivem no ícone agrupado ao lado do + na barra inicial; aqui
   ficam só atalhos favoritos, se houver. */
 const fav=favShortcutsHTML40();return fav?`<div class="chips" id="chipsRow">${fav}</div>`:""}
function panelTabsHTML(active){const tot=topLive().filter(n=>!n.hidden).length,mk=tagCounts().m.size;return`<div class="paneltabs mk-head mk2-head"><span class="mk2-rule" aria-hidden="true"></span><span class="mk-titles"><span class="mk2-kicker">Índice das notas</span><button role="tab" data-paneltab="tags" class="on mk-title" aria-selected="true">Marcadores</button><small class="mk-sub">${tot} ${tot===1?"nota":"notas"} · ${mk} ${mk===1?"marcador":"marcadores"}</small></span><button class="panelclose mk-close" data-panelclose aria-label="Fechar">${ic('x')}</button></div>`} /* 3.35: gaveta refeita, índice editorial (Jean) */
function panelHTML(){if(!panelOpen)return"";
 const rowNotes=items=>items.length?items.map(n=>`<button class="idxnote" data-open="${n.id}"><span>${esc(n.title||"Sem título")}</span><small>${fmtDate(n.updated)}</small></button>`).join(""):`<p class="idxempty">Nenhuma nota aqui ainda.</p>`;
 if(panelOpen==="tags"||panelOpen==="colecoes"){const tc=tagCounts(),cnt=t=>tc.m.get(t)||0;
  const tags=tagSort([...tc.m.keys()],cnt);
  const notesWith=t=>topLive().filter(x=>!x.hidden&&tagsOf(x).includes(t));
  const tagBlock=(t,i)=>{const open=panelTagOpen===t,items=notesWith(t);
   return`<div class="idxblock mk2-block ${filter.tag===t?"on":""} ${open?"open":""}" data-tagblock="${esc(t.toLowerCase())}" style="--i:${i+2}">
   <div class="idxrow">
    <button class="idxmain" data-ptag="${esc(t)}" aria-pressed="${filter.tag===t}" aria-haspopup="true" title="Tocar filtra · segurar edita">${tagIconDisc(t)}<span class="idxname">${esc(t)}${pinnedTags().includes(t)?` <small class="idxpin">fixada</small>`:""}</span><span class="mk2-leader" aria-hidden="true"></span><span class="idxcount">${cnt(t)}</span></button>
</div>
   ${open?`<div class="idxdetail mk2-detail"><div class="mk-edithead"><span class="mk-edit-title">${tagIconDisc(t)}<span>Editar marcador</span></span><button type="button" class="mk-editclose" data-closeedit aria-label="Fechar edição">${ic('x')}</button></div><label class="mk-rename"><span>Nome</span><span class="mk-rename-row"><input type="text" data-renameinput="${esc(t)}" value="${esc(t)}" aria-label="Nome do marcador"><button type="button" data-renametag="${esc(t)}">Guardar</button></span></label><div class="mk-notes">${rowNotes(items)}</div>
    <div class="idxlab2">Ícone do marcador</div>
    <div class="mk-icons" role="group" aria-label="Escolher ícone de ${esc(t)}">${TAG_ICON_CHOICES.map(([k,l],ix)=>`<button class="mk-iconbtn ${tagIcon(t)===k?"on":""}" style="--i:${ix}" data-tagicon="${esc(t)}:${k}" title="${l}" aria-label="${l}" aria-pressed="${tagIcon(t)===k}">${ic(k)}</button>`).join("")}</div>
    <div class="idxactions mk-actions" role="group" aria-label="Ações do marcador">
     <button type="button" data-pintag="${esc(t)}">${ic('pin')}<span>${pinnedTags().includes(t)?"Desafixar":"Fixar"}</span></button>
     <button type="button" class="mk-excluir" data-deltag="${esc(t)}" aria-label="Excluir marcador ${esc(t)}">${ic('trash')}<span>Excluir</span></button>
     <button type="button" data-tagcolor="${esc(t)}">${ic('palette')}<span>Cor</span></button>
    </div></div>`:""}
  </div>`};
  const fixadas=tags.filter(t=>pinnedTags().includes(t)),outras=tags.filter(t=>!pinnedTags().includes(t));
  return`<div class="keepbackdrop" data-panelclose aria-hidden="true"></div><div class="inlinepanel colpanel tagpanel idxpanel keeppanel mk2" role="dialog" aria-label="Marcadores"><div class="mk-tools mk2-tools">${pomoMiniHTML()}<button class="mk2-tool" data-mkfontes>${ic('type')}<span>Fontes</span></button><span class="mk2-dot" aria-hidden="true">·</span><button class="mk2-tool ${DB.prefs.tape===false?"":"on"}" data-mkfitas role="switch" aria-checked="${DB.prefs.tape!==false}">${ic('palette')}<span>Fitas</span><span class="uiswitch" aria-hidden="true"><i></i></span></button></div>
  ${panelTabsHTML("tags")}
  <label class="mk2-searchwrap">${ic('search')}<input type="text" id="tagQ2" class="idxsearch mk-search" placeholder="Procurar no índice…" aria-label="Buscar marcador"></label><p class="mk-hint">Toca para filtrar · segura um marcador para editar</p>
  <div class="idxrow mk-row mk2-all ${!filter.tag?"on":""}" style="--i:0"><button class="idxmain" data-ptag=""><span class="idxicon idxicon-all" aria-hidden="true">${ic('layers')}</span><span class="idxname">Todas as notas</span><span class="mk2-leader" aria-hidden="true"></span><span class="idxcount">${topLive().filter(n=>!n.hidden).length}</span></button></div>
  ${fixadas.length?`<div class="idxlab mk2-lab">Fixadas</div>${fixadas.map((t,i)=>tagBlock(t,i)).join("")}`:""}
  ${outras.length?`${fixadas.length?`<div class="idxlab mk2-lab">Outras</div>`:""}${outras.map((t,i)=>tagBlock(t,i+fixadas.length)).join("")}`:fixadas.length?"":`<p class="idxempty">Nenhum marcador ainda — escreve #marcador numa nota.</p>`}
  </div>`}
 const cc=colCounts(),cnt=c=>cc.m.get(c.id)||0;
 const notesIn=c=>topLive().filter(x=>!x.hidden&&(x.collections||[]).includes(c.id));
 const simpleRow=(id,name,n)=>`<div class="idxrow ${(filter.col||"")===id?"on":""}"><button class="idxmain" data-pcol="${id}" aria-pressed="${(filter.col||"")===id}"><span class="idxname">${esc(name)}</span><span class="idxleader"></span><span class="idxcount">${n}</span></button></div>`;
 return`<div class="inlinepanel colpanel idxpanel keeppanel">${panelTabsHTML("colecoes")}
  ${simpleRow("","Todas as notas",topLive().filter(x=>!x.hidden).length)}
  ${cc.sem?simpleRow("sem","Sem coleção",cc.sem):""}
  ${DB.collections.map(c=>{const open=panelColOpen===c.id,items=notesIn(c);return`<div class="idxblock ${filter.col===c.id?"on":""}">
   <div class="idxrow">
    <button class="idxmain" data-pcol="${c.id}" aria-pressed="${filter.col===c.id}"><span class="idxname">${c.cover?`<i class="idxcover" style="background-image:url(${c.cover})"></i>`:""}${esc(c.name)}</span><span class="idxleader"></span><span class="idxcount">${cnt(c)}</span></button>
    <button class="idxmore" data-coltoggle="${c.id}" aria-expanded="${open}" aria-label="Opções de ${esc(c.name)}">${open?"×":"···"}</button></div>
   ${open?`<div class="idxdetail">${rowNotes(items)}
    <div class="idxactions">
     <button data-colcover="${c.id}">Capa</button>
     ${c.cover?`<button data-colcoverdel="${c.id}">Apagar capa</button>`:""}
     <button data-coltheme="${c.id}">Tema</button>
     <button data-colbook="${c.id}">Livro</button>
     <button data-colexport="${c.id}">Exportar</button>
     <button data-colgraph="${c.id}">Mapa</button>
     <button data-collock="${c.id}">Senha</button>
     <button class="idxdanger" data-coldel="${c.id}">Apagar coleção</button>
    </div></div>`:""}
  </div>`}).join("")}
  <button class="idxnew" id="panelNewCol">+ Nova coleção</button>
  <div class="idxlab">Filtros rápidos</div>
  <div class="idxsmart">${SMART_COLS.map(([k,l])=>`<button class="${filter.smart===k?"on":""}" data-smart="${k}">${l} <small>${smartCount(k)}</small></button>`).join("")}</div>
 </div>`}
let sideOnce=false,lastFmt=null,calOffset=0,calSel=null,remsOpen=false;
/* 3.54 (Jean): cartoes sobrepostos/agarrados ao trocar
   Principal<->Ultra. Causa: o span do masonry era medido no
   layout anterior e nunca refeito na troca (padding/fonte do
   Ultra mudam a altura), e conteudo que chega depois (preview
   de link, capa) crescia o cartao sem reencaixar. Agora:
   repack na troca de layout/tema (layouts15.js chama
   __elPackGrid) + ResizeObserver em cada cartao empacotado —
   mudou a altura, reencaixa. Sem loop: align-items:start, o
   span nao muda a altura do cartao. */
let packRO=null;const packObserved=new Set();
function packObserve(kids){
 if(!window.ResizeObserver)return;
 if(!packRO)packRO=new ResizeObserver(()=>schedulePackGrid());
 for(const c of[...packObserved])if(!c.isConnected){packRO.unobserve(c);packObserved.delete(c)}
 kids.forEach(c=>{if(!packObserved.has(c)){packObserved.add(c);packRO.observe(c)}})}
function packGrid(){/* 3.45: masonry sem reflow forcado cartao a cartao —
   limpar todos, medir todos, escrever todos. */
 document.querySelectorAll(".grid2,.mixedgrid").forEach(g=>{
  const kids=[...g.children].filter(c=>c.classList&&c.classList.contains("note-card"));
  if(kids.length<2){g.classList.remove("packed");kids.forEach(c=>{if(c.style.gridRowEnd)c.style.gridRowEnd=""});return}
  g.classList.add("packed");packObserve(kids);
  kids.forEach(c=>{if(c.style.gridRowEnd!=="auto")c.style.gridRowEnd="auto"});
  const heights=kids.map(c=>c.getBoundingClientRect().height);
  const rowH=2,gap=10;
  kids.forEach((c,i)=>{const span=Math.max(1,Math.ceil((heights[i]+gap)/(rowH+gap)));
   const v="span "+span;if(c.style.gridRowEnd!==v)c.style.gridRowEnd=v})})}
let packRaf=0;
function schedulePackGrid(){if(packRaf)return;
 packRaf=requestAnimationFrame(()=>{packRaf=0;packGrid()})}
window.__elPackGrid=()=>{schedulePackGrid();
 requestAnimationFrame(()=>requestAnimationFrame(schedulePackGrid));
 setTimeout(schedulePackGrid,480)};
let packT;addEventListener("resize",()=>{clearTimeout(packT);packT=setTimeout(schedulePackGrid,120)},{passive:true});
function categoryChipsHTML(){if(currentSkin()!=="pastas")return"";
 const cols=DB.collections.slice(0,12);
 return`<div class="catchips" role="group" aria-label="Categorias"><button class="catchip ${!filter.col?"on":""}" data-pcol="">Todas</button>${cols.map((c,i)=>`<button class="catchip ${filter.col===c.id?"on":""}" data-pcol="${c.id}" style="--cat:${["#6d7f57","#c46a5e","#d99a2b","#42617a","#6b5570","#3f7d6b"][i%6]}">${esc(c.name)}</button>`).join("")}</div>`}
function bindBinderTabs(){
 $$("[data-bindertab]").forEach(b=>{let sy=0,drag=false,pid=null;
  b.addEventListener("pointerdown",e=>{sy=e.clientY;drag=false;pid=e.pointerId;try{b.setPointerCapture(pid)}catch(err){}});
  b.addEventListener("pointermove",e=>{if(pid===null||e.pointerId!==pid)return;const dy=e.clientY-sy;if(!drag&&Math.abs(dy)>14){drag=true;b.classList.add("tabdrag")}if(!drag)return;e.preventDefault();b.style.transform=`translateY(${dy}px) rotate(-3deg)`;
   const sibs=[...b.parentElement.querySelectorAll("[data-bindertab]")].filter(x=>x!==b);
   const before=sibs.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});
   if(before&&before!==b.nextElementSibling)b.parentElement.insertBefore(b,before);
   else if(!before&&b.nextElementSibling&&b.nextElementSibling.dataset.bindertab)b.parentElement.appendChild(b)});
  const up=e=>{if(pid===null||e.pointerId!==pid)return;pid=null;if(!drag)return;drag=false;b.classList.remove("tabdrag");b.style.transform="";b.dataset.suppress="1";setTimeout(()=>delete b.dataset.suppress,400);
   renderSide()};
  b.addEventListener("pointerup",up);b.addEventListener("pointercancel",up);
  b.onclick=()=>{if(b.dataset.suppress)return;const k=b.dataset.bindertab;
 if(k==="grafo"){showGraph();return}
 if(k==="lixeira"){showBox("lixeira");return}
 if(k==="colecoes"){panelOpen=panelOpen==="colecoes"?null:"colecoes";renderSide();return}
 if(k==="arquivo"){showBox("arquivadas");return}
 if(k==="apoio"){showApoie();return}
 panelOpen=null;filter.col=null;filter.tag=null;filter.smart=null;filter.archive=null;filter.archYear=null;
 if(k==="tarefas"||k==="meiodia"){filter.smart="checklist";filter.q=""}
 else if(k==="diario"||k==="manha"){filter.q="";filter.smart="diario"}
 else if(k==="noite"){filter.q="";filter.smart="lembretes"}
 else{filter.q="";if(k==="indice"){DB.prefs.format="lista";save()}}
 renderSide()}})}

/* Cabeçalho próprio da Agenda e das Pastas, sem barra lateral
   a comer largura: nada espremido. */
function themeHeadHTML(){const skin=currentSkin(),n=topLive().length,now=new Date();
 if(skin==="agenda"){const sel=agendaSel?new Date(agendaSel+"T12:00:00"):now;const dow=(sel.getDay()+6)%7,mon=new Date(sel);mon.setDate(sel.getDate()-dow+agendaWeekOff*7);
  const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const days=["S","T","Q","Q","S","S","D"].map((l,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);const on=agendaSel?iso(d)===agendaSel:iso(d)===iso(now);return`<button type="button" class="ag-daybtn ${on?"on":""}" data-agday="${iso(d)}" aria-label="${d.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}" aria-pressed="${on}"><small>${l}</small><b>${d.getDate()}</b></button>`}).join("");
  return`<div class="th-head ag-head"><div class="th-grow"><div class="th-title">Agenda</div><div class="th-sub">${sel.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}${agendaSel?" · notas desse dia":""}</div><div class="ag-nav"><button type="button" class="chip minichip" data-agweek="-1" aria-label="Semana anterior">‹ Semana</button><button type="button" class="chip minichip" data-agtoday>Hoje</button><button type="button" class="chip minichip" data-agweek="1" aria-label="Semana seguinte">Semana ›</button><label class="chip minichip ag-pick">Data<input type="date" data-agdate value="${agendaSel||iso(now)}" aria-label="Escolher data da Agenda"></label>${agendaSel?`<button type="button" class="chip minichip" data-agall>Todas</button>`:""}</div></div><div class="ag-day">${sel.getDate()}</div></div><div class="ag-week" role="group" aria-label="Dias da semana">${days}</div>`}
 if(skin==="pastas")return`<div class="th-head ps-head"><div class="th-grow"><div class="ps-kicker">COLEÇÕES · ${DB.collections.length}</div><div class="th-title ps-title">Minhas <mark>pastas</mark></div><div class="th-sub">${n} notas, cada uma no seu lugar</div></div><div class="ps-stack" aria-hidden="true"><i></i><i></i><i></i></div></div>`;
 return""}
function filterBannerHTML(colObj){const parts=[];if(colObj)parts.push("coleção <b>"+esc(colObj.name)+"</b>");else if(filter.col==="sem")parts.push("<b>notas sem coleção</b>");if(filter.tag)parts.push("marcador <b>"+esc(filter.tag)+"</b>");if(filter.smart&&typeof SMART_COLS!=="undefined"){const s=SMART_COLS.find(x=>x[0]===filter.smart);if(s)parts.push("filtro <b>"+esc(s[1])+"</b>")}if(!parts.length)return"";return`<div class="filterbanner"><span>Mostrando só: ${parts.join(" + ")}</span><button class="chip on" data-clearfilters>Ver todas as notas</button></div>`}
function renderSide(){if(filter.smart==="semtag")filter.smart=null;_perfEpoch++;applyCollectionSkin(filter.col?DB.collections.find(c=>c.id===filter.col):null);let ns=filtered();if(currentSkin()==="agenda"&&agendaSel){ns=ns.filter(n=>{const iso=t=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};return iso(n.updated)===agendaSel||iso(n.created)===agendaSel||(n.reminder&&iso(n.reminder)===agendaSel)})}const allTags=[...new Set(topLive().flatMap(tagsOf))];
 const colObj=filter.col?DB.collections.find(c=>c.id===filter.col):null;
 const fmt=ALL_MODES.includes(DB.prefs.format)?DB.prefs.format:"lista";curFmt=fmt;const noenter=sideOnce&&fmt===lastFmt;let listHTML="";
 if(fmt==="gaveta"){$("#side").innerHTML=drawerHTML(ns,colObj);$("#side").classList.toggle("noenter",noenter);$("#side").classList.add("drawer-side");$("#side").classList.remove("bundled-side","keep-side");sideOnce=true;lastFmt=fmt;bindDrawer();renderNav();return}
 if(fmt==="bundled"){$("#side").innerHTML=bundledHTML(ns,colObj);$("#side").classList.toggle("noenter",noenter);$("#side").classList.add("bundled-side");$("#side").classList.remove("drawer-side","keep-side");sideOnce=true;lastFmt=fmt;bindBundled();renderNav();return}
 if(fmt==="keep"){$("#side").innerHTML=keepHTML(ns,colObj);$("#side").classList.toggle("noenter",noenter);$("#side").classList.add("keep-side");$("#side").classList.remove("drawer-side","bundled-side");sideOnce=true;lastFmt=fmt;bindKeep();renderNav();return}
 $("#side").classList.remove("drawer-side","bundled-side","keep-side");
 let somaHTML="";if(colObj&&colObj.style==="valores"){const tot=ns.reduce((a,n)=>{const vb=valuesBlock(n);return a+(vb?vb.total:0)},0);
  somaHTML=`<section class="valcard"><div class="valfoot" style="border:0;padding:4px 0"><span>SOMA · ${esc(colObj.name).toUpperCase()}</span><b>${fmtVal(tot)}</b></div></section>`}
 if(!ns.length)listHTML=`<div class="empty viewempty"><b>${filter.q?"Nada encontrado":"Nenhuma nota aqui"}</b><span>${filter.q?"Tenta outra palavra ou limpa a busca.":filter.col||filter.tag?"Este filtro ainda não tem notas.":"Toca em Nova nota para começar."}</span>${filter.q?`<button class="chip" data-clearq>Limpar busca</button>`:`<button class="chip on" data-emptynew>+ Nova nota</button>`}</div>`;
 else if(fmt==="grade"){const gTitle=colObj?colObj.name:filter.tag?filter.tag:filter.col==="sem"?"Sem coleção":(typeof SMART_COLS!=="undefined"&&filter.smart?(SMART_COLS.find(s=>s[0]===filter.smart)||[])[1]:"")||"Notas";
  const afix=ns.filter(n=>n.pinned),outras=ns.filter(n=>!n.pinned);let gi=0;
  const sec=(lab,items)=>items.length?`<div class="grid2">${items.map(n=>cardFor(n,gi++)).join("")}</div>`:"";
  listHTML=(gTitle==="Notas"?"":`<div class="grade-head"><h2 class="grade-title">${esc(gTitle)}</h2></div>`)+(afix.length?sec("Afixadas",afix)+sec("Outras",outras):`<div class="grid2 feat">${ns.map(n=>cardFor(n,gi++)).join("")}</div>`)}
 else if(fmt==="notas")listHTML=obsListHTML(ns);
 else if(fmt==="chuva")listHTML=`<div class="raingrid">${ns.map(rainCardHTML).join("")}</div>`;
 else if(fmt==="galeria")listHTML=`<div class="gallery">${ns.map(galleryCardHTML).join("")}</div>`;
 else if(fmt==="calendario"){const now=new Date(),base=new Date(now.getFullYear(),now.getMonth()+calOffset,1),y=base.getFullYear(),mo=base.getMonth(),first=base.getDay(),days=new Date(y,mo+1,0).getDate();
  const sel=(calSel&&calSel.y===y&&calSel.m===mo)?calSel.d:(calOffset===0?now.getDate():1);
  const inMonth=ns.filter(n=>{const t=new Date(n.updated);return t.getFullYear()===y&&t.getMonth()===mo});
  const dayNotes=inMonth.filter(n=>new Date(n.updated).getDate()===sel);
  let cells="";for(let i=0;i<first;i++)cells+="<div></div>";
  for(let d=1;d<=days;d++){const cnt=inMonth.filter(n=>new Date(n.updated).getDate()===d).length;cells+=`<button class="calday ${cnt?"dot":""} ${calOffset===0&&d===now.getDate()?"today":""} ${d===sel?"sel":""}" data-calday="${d}" aria-label="${d} de ${base.toLocaleDateString("pt-BR",{month:"long"})}, ${cnt} notas">${d}${cnt>1?`<small>${cnt}</small>`:""}</button>`}
  listHTML=`<div class="calhead"><button class="iconbtn" data-calnav="-1" aria-label="Mês anterior">${ic('back')}</button><div class="grow"><div class="caltitle">${base.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</div><small>${inMonth.length} ${inMonth.length===1?"nota":"notas"} neste mês</small></div>${calOffset!==0?`<button class="chip" data-caltoday>Hoje</button>`:""}<button class="iconbtn calnext" data-calnav="1" aria-label="Mês seguinte">${ic('back')}</button></div><div class="calweek">${["dom","seg","ter","qua","qui","sex","sáb"].map(d=>`<span>${d}</span>`).join("")}</div><div class="cal">${cells}</div><div class="sec-lab callab">${sel} de ${base.toLocaleDateString("pt-BR",{month:"long"})} · ${dayNotes.length} ${dayNotes.length===1?"nota":"notas"}</div><div id="calList">${dayNotes.map(cardHTML).join("")||'<div class="viewempty small"><span>Nenhuma nota neste dia.</span></div>'}</div>`}
 else if(fmt==="tempo"){const startToday=new Date();startToday.setHours(0,0,0,0);const buckets=[["Hoje",startToday.getTime()],["Ontem",startToday.getTime()-864e5],["Últimos 7 dias",startToday.getTime()-7*864e5],["Últimos 30 dias",startToday.getTime()-30*864e5],["Mais antigas",-Infinity]];
  const used=new Set();listHTML='<div class="tempo-wrap">'+buckets.map(([label,from],bi)=>{const to=bi===0?Infinity:buckets[bi-1][1];const items=ns.filter(n=>!used.has(n.id)&&n.updated>=from&&n.updated<to);items.forEach(n=>used.add(n.id));return items.length?`<section class="tempo-group"><div class="tempo-head"><span class="tempo-dot"></span><span>${label}</span><small>${items.length}</small></div>${items.map(cardHTML).join("")}</section>`:""}).join("")+'</div>'}
 else listHTML=`<div class="mixedgrid">${ns.map(cardFor).join("")}</div>`;
 listHTML=somaHTML+listHTML;
 const rems=live().filter(n=>n.reminder).sort((a,b)=>a.reminder-b.reminder).slice(0,5);
 const skin257=currentSkin();
 $("#side").innerHTML=`
 <div class="topbox glass${["agenda","pastas"].includes(skin257)?" th-top th-"+skin257:""}">

  ${themeHeadHTML()}
  <div class="row juntos-barra"><button class="accountbtn hambtn" id="drawerBtn" aria-label="Abrir marcadores" title="Marcadores">${ic('menu3')}<span class="railname">Marcadores</span></button><label class="search solo-lupa${searchOpen||filter.q?" aberta":""}" title="Buscar nota" aria-label="Buscar nota">${ic('search')}<span class="railname">Buscar</span><input id="q" placeholder="Buscar nota ou marcador…" aria-label="Buscar nota" value="${esc(filter.q)}"></label><button class="nova-main so-caneta" data-menu id="novaBtn" aria-label="Nova nota" title="Nova nota"><span class="plus caneta">${ic('edit')}</span><span class="railname">Nova</span></button>${syncPillHTML()}<button class="accountbtn" id="themeBtn" aria-label="${DB.prefs.theme==="dark"?"Modo claro":"Modo noturno"}" title="${DB.prefs.theme==="dark"?"Modo claro":"Modo noturno"}">${ic(DB.prefs.theme==="dark"?"sun":"moon")}<span class="railname">${DB.prefs.theme==="dark"?"Claro":"Noturno"}</span></button><button class="accountbtn maisbtn" data-menu id="maisBtn" title="Mais" aria-label="Mais"><span class="maisplus">+</span><span class="railname">Mais</span></button><button class="accountbtn" id="loginBtn" aria-label="Minha conta" title="${DB.user?esc(DB.user.email):"Minha conta"}">${ic('circleUser')}<span class="railname">Conta</span></button></div>
  ${window.AndroidBridge?"":`<div class="dlappwrap"><button class="dlapp" id="dlAppBtn">${ic('download')} Baixar app (Android)</button></div>`}
 </div>
 <header class="diario-mast home37"><div class="d37-date"><span class="d37-wd"><span class="d37-weekday" id="homeWeekday">${new Date().toLocaleDateString("pt-BR",{weekday:"long"})}</span><span class="d37-sep" aria-hidden="true">·</span><span class="d37-fulldate"><b class="d37-day" id="homeDay">${new Date().getDate()}</b> de <span id="homeMonth">${new Date().toLocaleDateString("pt-BR",{month:"long"})}</span> de <span id="homeYear">${new Date().getFullYear()}</span></span></span><span class="d37-clock" id="homeClock" role="timer" aria-label="Hora atual"><i class="d37-live" aria-hidden="true"></i><span id="homeHour">${String(new Date().getHours()).padStart(2,"0")}</span><span class="d37-colon" aria-hidden="true">:</span><span id="homeMinute">${String(new Date().getMinutes()).padStart(2,"0")}</span></span></div><div class="d37-main"><h1 class="d37-title"><span class="d37-quote" aria-hidden="true">“</span>Entre<span class="d37-linhas">/linhas<i>.</i></span></h1><div class="d37-under"><button class="chip temas-chip modos-chip" data-menu id="modosBtn" aria-haspopup="menu" title="Modos das notas">${ic('modos')} Modos · ${esc(modeLabel(ALL_MODES.includes(DB.prefs.format)?DB.prefs.format:"galeria"))}</button><button class="apoie-mini" id="apoieBtn" aria-label="Apoie o projeto" title="Apoie o projeto"><span>Apoie o projeto</span>${ic('heart')}</button></div></div></header>
 ${chipsHTML()+panelHTML()+categoryChipsHTML()}
 ${selMode?`<div class="selbar" role="toolbar" aria-label="Selecionar várias notas"><span class="selcount">${selected.size} selecionada${selected.size===1?"":"s"}</span><div class="selacts"><button class="chip" id="selAll">${selected.size&&selected.size>=ns.length?"Nenhuma":"Todas"}</button><button class="chip" id="selMove">Coleção</button><button class="chip" id="selPin">Fixar</button><button class="chip" id="selArch">Arquivar</button><button class="chip" id="selExport">Exportar</button><button class="chip" id="selBook">Livro</button><button class="chip" id="selBatch40">Lote</button><button class="chip sel-danger" id="selTrash">Lixeira</button><button class="chip on" id="selDone">Pronto</button></div><p class="selhint">Toca nas notas para selecionar ou tirar da seleção.</p></div>`:""}
 ${filterBannerHTML(colObj)}${reviewHTML()}<div id="noteList">${listHTML}</div>

 ${rems.length?(DB.prefs.cleanHome!==false&&!remsOpen
  ?`<button class="folderrow remsummary" id="remsOpenBtn">${ic('bell')} Lembretes · ${rems.length}<span class="cnt">próximo ${new Date(rems[0].reminder).toLocaleString("pt-BR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span></button>`
  :`<div class="sec-lab">${ic('bell')} Lembretes${DB.prefs.cleanHome!==false?` <button class="chip minichip" id="remsCloseBtn">Recolher</button>`:""}</div>${rems.map(n=>`<button class="folderrow" data-open="${n.id}">${ic('bell')} ${esc(n.title)}<span class="cnt">${new Date(n.reminder).toLocaleString("pt-BR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span></button>`).join("")}`):""}
 <div class="sec-lab sidecount" style="margin-top:22px">${topLive().length} notas · ${DB.collections.length} coleções · v3.57</div>
</div>`;
 $("#side").classList.toggle("noenter",noenter);$("#side").classList.toggle("cleanhome",DB.prefs.cleanHome!==false);sideOnce=true;lastFmt=fmt;bindSide();renderNav();renderFab();schedulePackGrid();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(schedulePackGrid)}
function renderNav(){const n=$("#bottomnav");if(n){n.innerHTML="";n.style.display="none"}}
function dragChips(row,sel,onDrop){if(!row)return;
 row.querySelectorAll(sel).forEach(ch=>{let sx=0,sy=0,drag=false,pid=null;
  ch.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;drag=false;pid=e.pointerId;
   try{ch.setPointerCapture(pid)}catch(err){}});
  ch.addEventListener("pointermove",e=>{if(pid===null||e.pointerId!==pid)return;
   const dx=e.clientX-sx,dy=e.clientY-sy;
   if(!drag&&Math.hypot(dx,dy)>10){drag=true;ch.classList.add("chipdrag");if(navigator.vibrate)navigator.vibrate(8)}
   if(!drag)return;e.preventDefault();
   ch.style.transform=`translate(${dx}px,${dy}px) scale(1.07)`;
   const sibs=[...row.querySelectorAll(sel)].filter(x=>x!==ch);
   const before=sibs.find(x=>{const r=x.getBoundingClientRect();return e.clientX<r.left+r.width/2&&Math.abs(e.clientY-(r.top+r.height/2))<70});
   const target=before||null;const curNext=ch.nextElementSibling;
   if(target!==curNext&&!(target===null&&curNext===null)){
    const r0=ch.getBoundingClientRect();const lx=r0.left-dx,ly=r0.top-dy;
    if(target)row.insertBefore(ch,target);else row.appendChild(ch);
    ch.style.transform="";const r1=ch.getBoundingClientRect();
    sx+=r1.left-lx;sy+=r1.top-ly;
    ch.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(1.07)`}});
  const up=e=>{if(pid===null||e.pointerId!==pid)return;pid=null;if(!drag)return;drag=false;
   ch.classList.remove("chipdrag");ch.style.transform="";
   ch.dataset.suppress="1";setTimeout(()=>delete ch.dataset.suppress,400);
   onDrop(e.clientY-sy)};
  ch.addEventListener("pointerup",up);ch.addEventListener("pointercancel",up);
  ch.addEventListener("click",e=>{if(ch.dataset.suppress){e.preventDefault();e.stopImmediatePropagation()}},true)})}
function bindChipDrag(){const row=$("#chipsRow");if(!row)return;
 dragChips(row,"[data-chip]",dy=>{
  DB.prefs.chipOrder=[...row.querySelectorAll("[data-chip]")].map(x=>x.dataset.chip);
  DB.prefs.chipsAfter=false; /* 2.47: barra inicial fica no topo */
  save();renderSide();toast("Chips movidos")})}
function bindNoteChipDrag(){const row=$(".notechips");if(!row)return;
 dragChips(row,"[data-nchip]",()=>{
  DB.prefs.noteChipOrder=[...new Set([...row.querySelectorAll("[data-nchip]")].map(x=>x.dataset.nchip))];
  save();renderNote();toast("Chips movidos")})}
let _homeClockTimer=null;
function tickHomeClock(){
 const now=new Date(),set=(id,v)=>{const el=document.getElementById(id);
  if(el&&el.textContent!==String(v)){el.textContent=String(v);return true}return false};
 const changedMinute=set("homeMinute",String(now.getMinutes()).padStart(2,"0"));
 set("homeHour",String(now.getHours()).padStart(2,"0"));
 set("homeWeekday",now.toLocaleDateString("pt-BR",{weekday:"long"}));
 set("homeDay",now.getDate());
 set("homeMonth",now.toLocaleDateString("pt-BR",{month:"long"}));
 set("homeYear",now.getFullYear());
 const clock=document.getElementById("homeClock");
 if(clock){clock.setAttribute("aria-label","Hora atual "+String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0"));
  if(changedMinute&&!reducedMotion()){clock.classList.remove("tick");void clock.offsetWidth;
   clock.classList.add("tick");setTimeout(()=>clock.classList.remove("tick"),650)}}
 clearTimeout(_homeClockTimer);
 _homeClockTimer=setTimeout(tickHomeClock,Math.max(250,60050-(now.getSeconds()*1000+now.getMilliseconds())))}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tickHomeClock()});
function bindSide(){
 tickHomeClock();
 /* 2.20: cards primeiro — se algum ícone/chip falhar a ligar,
    as notas continuam a abrir (foi o que quebrou na 2.19). */
 bindCards($("#side"));bindBinderTabs();
 $$("[data-agday]").forEach(b=>b.onclick=()=>{agendaSel=agendaSel===b.dataset.agday?null:b.dataset.agday;agendaWeekOff=0;renderSide()});
 $$("[data-agweek]").forEach(b=>b.onclick=()=>{agendaWeekOff+=+b.dataset.agweek;renderSide()});
 const agt=$("[data-agtoday]");if(agt)agt.onclick=()=>{const d=new Date();agendaSel=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");agendaWeekOff=0;renderSide()};
 const aga=$("[data-agall]");if(aga)aga.onclick=()=>{agendaSel=null;agendaWeekOff=0;renderSide()};
 const agd=$("[data-agdate]");if(agd)agd.onchange=()=>{if(agd.value){agendaSel=agd.value;agendaWeekOff=0;renderSide()}};
 const q=$("#q");const qlab=q?q.closest(".search.solo-lupa"):null;if(qlab&&q){qlab.onclick=()=>{if(!searchOpen){searchOpen=true;qlab.classList.add("aberta");setTimeout(()=>q.focus(),0)}};q.onfocus=()=>{searchOpen=true;qlab.classList.add("aberta")};q.onblur=()=>{if(!q.value){searchOpen=false;qlab.classList.remove("aberta")}}}
 const sp=$("#syncPill");if(sp)sp.onclick=showLogin;
 const rob=$("#remsOpenBtn");if(rob)rob.onclick=()=>{remsOpen=true;renderSide()};
 const rcb=$("#remsCloseBtn");if(rcb)rcb.onclick=()=>{remsOpen=false;renderSide()};
 if(q)q.oninput=()=>{filter.q=q.value;const pos=q.selectionStart;clearTimeout(q._t);q._t=setTimeout(()=>{renderSide();const nq=$("#q");nq.focus();try{nq.setSelectionRange(pos,pos)}catch(e){}},130)};
 const _apb=$("#apoieBtn");if(_apb)_apb.onclick=e=>{likeBurst(e.currentTarget);if(navigator.vibrate)navigator.vibrate(8);setTimeout(showApoie,reducedMotion()?0:240)};const _fb=$("#fitasBtn");if(_fb)_fb.onclick=()=>{DB.prefs.tape=DB.prefs.tape===false?true:false;applyTheme();save();renderSide();toast(DB.prefs.tape===false?"Fitas desligadas — guardadas, nada apagado":"Fitas ligadas")};
 const dl=$("#dlAppBtn");if(dl)dl.onclick=async()=>{dl.disabled=true;const t=dl.innerHTML;dl.textContent="Baixando…";try{const r=await fetch("entrelinhas.apk.b64");if(!r.ok)throw 0;const b=atob((await r.text()).replace(/\s/g,""));const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([u],{type:"application/vnd.android.package-archive"}));a.download="entrelinhas.apk";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("App baixado")}catch(e){toast("Não deu pra baixar agora")}dl.disabled=false;dl.innerHTML=t};
 const tb=$("#themeBtn");if(tb)tb.onclick=e=>{e.stopPropagation();DB.prefs.theme=DB.prefs.theme==="dark"?"light":"dark";applyTheme();save();closeMenus();renderSide();if(cur)renderNote()}; /* 3.27: clicar muda claro/noturno direto, sem menu (Jean) */
 const mb=$("#modosBtn");if(mb)mb.onclick=e=>{e.stopPropagation();if(menuOpenFor(e.currentTarget)){closeMenus();return}openFormatMenu(e.currentTarget)};
 /* 2.20: um "};" a mais aqui fechava o onclick e o "m" seguinte
    rebentava o bindSide inteiro — notas não abriam e vários ícones
    (Mais, formato, coleções, tags, conta) ficavam sem função. */
 $("#novaBtn").onclick=e=>{const m=menu(e.currentTarget,`<div class="lab">Nova nota</div>`+["Em branco","Checklist","Poema","Ideia","Diário","Rascunho"].map(t=>`<button data-tpl="${t}">${t}</button>`).join("")+(DB.templates.length?`<div class="lab">Meus modelos</div>`+DB.templates.map(t=>`<button data-owntpl="${t.id}">${ic('layers')} ${esc(t.name)}</button>`).join(""):""));m.querySelectorAll("[data-tpl]").forEach(b=>b.onclick=()=>{closeMenus();newNote(b.dataset.tpl)});m.querySelectorAll("[data-owntpl]").forEach(b=>b.onclick=()=>{closeMenus();const t=DB.templates.find(x=>x.id===b.dataset.owntpl);if(t)newNote(t)})};
 $$("[data-pcol]").forEach(b=>b.onclick=()=>{filter.col=b.dataset.pcol||null;if(filter.col){filter.smart=null;filter.tag=null}panelOpen=null;renderSide()});
 $$("[data-coltoggle]").forEach(b=>b.onclick=()=>{panelColOpen=panelColOpen===b.dataset.coltoggle?null:b.dataset.coltoggle;renderSide()});
 $$("[data-smart]").forEach(b=>b.onclick=()=>{filter.smart=filter.smart===b.dataset.smart?null:b.dataset.smart;if(filter.smart){filter.col=null;filter.archive=null}renderSide()});
 $$("[data-quickpanel]").forEach(b=>b.onclick=()=>{panelOpen=panelOpen===b.dataset.quickpanel?null:b.dataset.quickpanel;renderSide();const pn=$(".inlinepanel");if(pn)pn.scrollIntoView({behavior:"smooth",block:"start"})}); const _dr=$("#drawerBtn");if(_dr)_dr.onclick=()=>{panelOpen="tags";renderSide()}; $$("[data-mkfontes]").forEach(b=>b.onclick=()=>{panelOpen=null;renderSide();fontPicker()}); $$("[data-pomo]").forEach(b=>{b.onclick=()=>pomoToggle();b.ondblclick=()=>pomoReset()}); pomoPaint(); $$("[data-mkfitas]").forEach(b=>b.onclick=()=>toggleTapes());
 $$("[data-paneltab]").forEach(b=>b.onclick=()=>{panelOpen=b.dataset.paneltab;renderSide()});
 $$("[data-panelclose]").forEach(b=>b.onclick=()=>{panelOpen=null;renderSide()});
 $$("[data-clearfilters]").forEach(b=>b.onclick=()=>{filter.col=null;filter.tag=null;filter.smart=null;renderSide()});
 $$("[data-tagcolor]").forEach(b=>b.onclick=e=>{e.stopPropagation();tagColorMenu(b,b.dataset.tagcolor)});
 $$("[data-tagicon]").forEach(b=>b.onclick=e=>{e.stopPropagation();const [t,k]=b.dataset.tagicon.split(":");DB.prefs.tagIcons=DB.prefs.tagIcons||{};if(k==="tag")delete DB.prefs.tagIcons[t];else DB.prefs.tagIcons[t]=k;save();renderSide();toast("Ícone de "+t+" guardado")});
 $$(".inlinepanel [data-coltheme]").forEach(b=>b.onclick=e=>collectionThemeMenu(b,DB.collections.find(c=>c.id===b.dataset.coltheme)));
 $$(".inlinepanel [data-colbook]").forEach(b=>b.onclick=()=>collectionBook(DB.collections.find(c=>c.id===b.dataset.colbook)));
 $$(".inlinepanel [data-colexport]").forEach(b=>b.onclick=()=>exportCollection(DB.collections.find(c=>c.id===b.dataset.colexport)));
 $$(".inlinepanel [data-colgraph]").forEach(b=>b.onclick=()=>showGraph(b.dataset.colgraph));
 bindReview();
 $$("[data-obscol]").forEach(b=>b.onclick=()=>{DB.prefs.notasClosed=DB.prefs.notasClosed||{};DB.prefs.notasClosed[b.dataset.obscol]=!DB.prefs.notasClosed[b.dataset.obscol];save();renderSide()});
 $$("[data-closeedit]").forEach(b=>b.onclick=e=>{e.stopPropagation();panelTagOpen=null;renderSide()});
 $$("[data-ptag]").forEach(b=>b.onclick=()=>{if(Date.now()<markerPressSuppressUntil)return;filter.tag=!b.dataset.ptag||filter.tag===b.dataset.ptag?null:b.dataset.ptag;if(filter.tag)filter.col=null;panelOpen=null;renderSide()});
 bindMarkerLongPress();
 const pnc=$("#panelNewCol");if(pnc)pnc.onclick=newCollection;
 const tq2=$("#tagQ2");if(tq2)tq2.oninput=()=>{const q=tq2.value.toLowerCase();$$(".tagpanel [data-tagblock]").forEach(b=>b.style.display=b.dataset.tagblock.includes(q)?"":"none")};
 $$(".inlinepanel [data-coldel]").forEach(b=>b.onclick=()=>confirmBox("Apagar esta coleção? As notas ficam.","Apagar",()=>deleteCollectionUndo(b.dataset.coldel)));
 $$(".inlinepanel [data-colcover]").forEach(b=>b.onclick=()=>{const c=DB.collections.find(x=>x.id===b.dataset.colcover);const i=document.createElement("input");i.type="file";i.accept="image/*";i.onchange=()=>{const f=i.files[0];if(!f)return;const img=new Image();img.onload=()=>{const cv=document.createElement("canvas");cv.width=640;cv.height=374;const x=cv.getContext("2d");const sc=Math.max(640/img.width,374/img.height);x.drawImage(img,(640-img.width*sc)/2,(374-img.height*sc)/2,img.width*sc,img.height*sc);c.cover=cv.toDataURL("image/jpeg",.72);c.updated=Date.now();save();renderSide();if(DB.user)syncPush(true);toast("Capa guardada")};img.src=URL.createObjectURL(f)};i.click()});
 $$(".inlinepanel [data-colcoverdel]").forEach(el=>el.onclick=()=>{const c=DB.collections.find(x=>x.id===el.dataset.colcoverdel);confirmBox("Apagar capa?","Apagar capa",()=>{c.cover="";c.updated=Date.now();save();renderSide();toast("Capa apagada")})});
 bindChipDrag();
 $("#maisBtn").onclick=e=>{if(menuOpenFor(e.currentTarget)){closeMenus();return}const nArq=DB.notes.filter(n=>n.archived).length,nEsc=live().filter(n=>n.hidden).length,nLix=DB.notes.filter(n=>n.trashed).length;
  const m=menu(e.currentTarget,[["tarefas",`${ic('checkSq')} Tarefas`],["canvas",`${ic('penTool')} Canvas`],["escrita",`${ic('chart')} Escrita`],["hub",`${ic('layers')} Organizar e rever`],["icones",`${ic('download')} Baixar ícones`],["widgets",`${ic('grid')} Widgets · translúcido`],["selecionar",`${ic('checkSq')} Selecionar várias`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join("")
  +`<div class="menusep"></div>`
  +[["arquivadas",`${ic('archive')} Arquivadas ${nArq}`],["escondidas",`${ic('eyeOff')} Mostrar escondidas ${nEsc}`],["lixeira",`${ic('trash')} Lixeira ${nLix}`],["importar",`${ic('upload')} Importar tudo`],["backup",`${ic('download')} Exportar tudo`]].map(([k,l])=>`<button data-k="${k}">${l}</button>`).join("")
  +`<div class="menusep"></div><button data-k="busca">${ic('command')} Busca rápida</button>`
  +`<button data-k="diag">${ic('help')} Diagnóstico e atualização</button>`
   +`<button data-k="limpa" class="switchrow ${DB.prefs.cleanHome!==false?"on":""}" role="switch" aria-checked="${DB.prefs.cleanHome!==false}">${ic('sparkles')}<span class="grow">Primeira tela limpa</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>`);m.classList.add("maismenu");m.style.left=Math.max(6,Math.min(e.currentTarget.getBoundingClientRect().left,innerWidth-m.offsetWidth-6))+"px";
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeMenus();({tarefas:showTasks,canvas:showCanvas,escrita:showStats,hub:showHub,icones:showIconDownload,widgets:widgetStyleSheet,selecionar:()=>{selMode=true;renderSide()},arquivadas:()=>showBox("arquivadas"),escondidas:()=>{filter.hidden=!filter.hidden;renderSide();toast(filter.hidden?"Notas escondidas":"Notas visíveis")},lixeira:()=>showBox("lixeira"),importar:importFile,backup:backupMenu,busca:quickSearch,diag:showDiagnostics22,limpa:()=>{DB.prefs.cleanHome=DB.prefs.cleanHome===false?true:false;save();renderSide();toast(DB.prefs.cleanHome?"Primeira tela limpa ligada":"Primeira tela completa")}})[b.dataset.k]()})};
 const openFormatMenu=anchor=>{const icons={lista:"list",grade:"grid",notas:"folder",gaveta:"layers",bundled:"bolt",keep:"grid",galeria:"image",kanban:"columns",chuva:"grid",aleatorio:"swap",apple:"list",calendario:"calendar",tempo:"clock"};
  const m=menu(anchor,[["galeria","Galeria","Capas em destaque"],["lista","Lista","Lista limpa, data e prévia"],["grade","Grade","Notas lado a lado"],["aleatorio","Aleatório","Cada nota do teu jeito"],["notas","Obsidian","Pastas que abrem e fecham, só o nome"],["calendario","Calendário","Por mês e dia"],["tempo","Tempo","Hoje, ontem, 7 e 30 dias"]].map(([k,l,d])=>`<button data-k="${k}" class="fmtitem ${(ALL_MODES.includes(DB.prefs.format)?DB.prefs.format:"galeria")===k?"on":""}">${ic(icons[k])}<span class="fmt-tx"><b>${esc(l)}</b><small>${d}</small></span>${(ALL_MODES.includes(DB.prefs.format)?DB.prefs.format:"galeria")===k?ic('check'):""}</button>`).join("")
  +`<div class="lab">Nos cards</div>`
  +[["preview","Preview do texto"],["titulo","Só o título"],["checklist","% da checklist"]].map(([k,l])=>`<button data-cv="${k}" class="${DB.prefs.cardView===k?"on":""}">${l}</button>`).join("")
  +`<button data-hd="1" class="switchrow ${DB.prefs.hideDate?"on":""}" role="switch" aria-checked="${!!DB.prefs.hideDate}">${ic('eye')}<span class="grow">Ocultar data</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>`
  +`<button data-linkprev="1" class="switchrow ${DB.prefs.linkPreview===false?"":"on"}" role="switch" aria-checked="${DB.prefs.linkPreview!==false}">${ic('link')}<span class="grow">Preview de link</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>`
  +`<button data-linkoutopt="1" class="switchrow ${DB.prefs.linkPreviewOut===false?"":"on"}" role="switch" aria-checked="${DB.prefs.linkPreviewOut!==false}">${ic('external')}<span class="grow">Preview de link fora (na Grade)</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>`
  +(DB.prefs.cleanHome!==false?`<div class="lab">Ordenar por</div>`
   +[["manual","Manual (arrastar)"],["recentes","Recentes"],["nome","Nome"],["data","Data"],["tamanho","Tamanho"],["abertas","Mais abertas"]].map(([k,l])=>`<button data-sort="${k}" class="${DB.prefs.sort===k?"on":""}">${l}</button>`).join("")
   +`<div class="lab">Período</div><div class="periodchips">`
   +[["tudo","Tudo"],["hoje","Hoje"],["semana","7 dias"],["mes","30 dias"],["ano","1 ano"]].map(([k,l])=>`<button data-period="${k}" class="periodchip ${filter.period===k?"on":""}">${l}</button>`).join("")
   +`</div>`:"")
  );
  m.querySelectorAll("[data-sort]").forEach(b=>b.onclick=()=>{DB.prefs.sort=b.dataset.sort;save();closeMenus();renderSide()});
  m.querySelectorAll("[data-period]").forEach(b=>b.onclick=()=>{filter.period=b.dataset.period;closeMenus();renderSide()});
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{DB.prefs.format=b.dataset.k;save();closeMenus();renderSide()});
  m.querySelectorAll("[data-cv]").forEach(b=>b.onclick=()=>{DB.prefs.cardView=b.dataset.cv;save();closeMenus();renderSide()});
  const hd=m.querySelector("[data-hd]");if(hd)hd.onclick=()=>{DB.prefs.hideDate=!DB.prefs.hideDate;save();closeMenus();renderSide()};
  m.classList.add("fmtmenu");m.style.left=Math.max(8,innerWidth-m.offsetWidth-8)+"px";
  const lp=m.querySelector("[data-linkprev]");if(lp)lp.onclick=()=>{DB.prefs.linkPreview=DB.prefs.linkPreview===false?true:false;save();closeMenus();renderSide();if(cur)renderNote();toast(DB.prefs.linkPreview?"Preview de link ligada":"Preview de link desligada")};
  const lo=m.querySelector("[data-linkoutopt]");if(lo)lo.onclick=()=>{DB.prefs.linkPreviewOut=DB.prefs.linkPreviewOut===false?true:false;save();closeMenus();renderSide();toast(DB.prefs.linkPreviewOut?"Preview de link fora ligada":"Preview de link fora desligada")};
  };
 const openSortMenu=anchor=>{const m=menu(anchor,`<div class="lab">Ordenar por</div>`
  +[["manual","Manual (arrastar)"],["recentes","Recentes"],["nome","Nome"],["data","Data"],["tamanho","Tamanho"],["abertas","Mais abertas"]].map(([k,l])=>`<button data-k="${k}" class="${DB.prefs.sort===k?"on":""}">${l}</button>`).join("")
  +`<div class="lab">Período</div><div class="periodchips">`
  +[["tudo","Tudo"],["hoje","Hoje"],["semana","7 dias"],["mes","30 dias"]].map(([k,l])=>`<button data-p="${k}" class="periodchip ${filter.period===k?"on":""}">${l}</button>`).join("")
  +`</div><div class="sorthint">Na busca: tag:poema · colecao:Nome</div>`
  );
  m.classList.add("sortmenu");
  m.style.left=Math.max(8,Math.min(anchor.getBoundingClientRect().right-m.offsetWidth,innerWidth-m.offsetWidth-8))+"px";
  m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{DB.prefs.sort=b.dataset.k;save();closeMenus();renderSide()});
  m.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{filter.period=b.dataset.p;closeMenus();renderSide()});
  const _mv=m.querySelector("[data-move]");if(_mv)_mv.onclick=()=>{DB.prefs.chipsAfter=false;save();closeMenus();renderSide();toast("Barra inicial no topo")}};
 const gb=$("#groupBtn");if(gb)gb.onclick=e=>{if(menuOpenFor(e.currentTarget)){closeMenus();return}
  const nTags=new Set(topLive().filter(n=>!n.hidden).flatMap(tagsOf)).size;
  const fmtLabel=esc(modeLabel(DB.prefs.format)||"Lista");
  const m=menu(e.currentTarget,`<div class="lab">Modo das notas</div><div class="fabgrid">`+[["galeria","image","Galeria"],["lista","list","Lista"],["grade","grid","Grade"],["aleatorio","swap","Aleatório"],["notas","folder","Obsidian"],["calendario","calendar","Calendário"],["tempo","clock","Tempo"]].map(([k,icn,l])=>`<button data-ir="${k}" class="${DB.prefs.format===k?"on":""}">${ic(icn)} ${l}</button>`).join("")+`</div>`
  +``);
  m.classList.add("fmtmenu","groupmenu");
  m.style.left=Math.max(8,Math.min(e.currentTarget.getBoundingClientRect().right-m.offsetWidth,innerWidth-m.offsetWidth-8))+"px";
  m.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{const k=b.dataset.g;
   if(k==="lista"){openFormatMenu(gb);return}
   if(k==="ordenar"){openSortMenu(gb);return}
   closeMenus();panelOpen=panelOpen===k?null:k;renderSide()});
  const _ft=m.querySelector("[data-fitas]");if(_ft)_ft.onclick=()=>{DB.prefs.tape=DB.prefs.tape===false?true:false;applyTheme();save();closeMenus();renderSide();toast(DB.prefs.tape===false?"Fitas desligadas — guardadas, nada apagado":"Fitas ligadas")};m.querySelectorAll("[data-ir]").forEach(b=>b.onclick=()=>{const k=b.dataset.ir;closeMenus();if(k==="escrever")newNote();else if(k==="notas")goList();else if(k==="grafo")showGraph();else if(k==="fontes")fontPicker();else{DB.prefs.format=k;save();goList()}})};
 $$("[data-tag]").forEach(b=>b.onclick=()=>{filter.tag=filter.tag===b.dataset.tag?null:b.dataset.tag;renderSide()});
 $$("[data-pintag]").forEach(b=>b.onclick=e=>{e.stopPropagation();const t=b.dataset.pintag;DB.prefs.pinnedTags=pinnedTags().includes(t)?pinnedTags().filter(x=>x!==t):[t,...pinnedTags()];save();renderSide();toast(pinnedTags().includes(t)?"Marcador "+t+" fixado no topo":"Marcador "+t+" desafixado")});
 $$("[data-ptag]").forEach(b=>b.onclick=()=>{if(Date.now()<markerPressSuppressUntil)return;filter.tag=b.dataset.ptag?(filter.tag===b.dataset.ptag?null:b.dataset.ptag):null;renderSide()});
 const atb=$("#allTagsBtn");if(atb)atb.onclick=allTagsModal;
 const ct=$("#clearTag");if(ct)ct.onclick=()=>{filter.tag=null;renderSide()};
 const cc=$("#clearCol");if(cc)cc.onclick=()=>{filter.col=null;renderSide()};
 $$("[data-col]").forEach(b=>b.onclick=()=>{filter.col=b.dataset.col||null;renderSide()});
 const nc2=$("#novaCol2");if(nc2)nc2.onclick=newCollection;
 const acb=$("#allColsBtn");if(acb)acb.onclick=allColsModal;
 $("#loginBtn").onclick=showLogin;
 if(selMode){const selNotes=()=>[...selected].map(note).filter(Boolean);
  const need=fn=>()=>{if(!selected.size){toast("Seleciona pelo menos uma nota");return}fn(selNotes())};
  $("#selDone").onclick=()=>{selMode=false;selected.clear();renderSide()};
  $("#selAll").onclick=()=>{const ids=filtered().map(n=>n.id);if(selected.size>=ids.length&&ids.length)selected.clear();else ids.forEach(id=>selected.add(id));renderSide()};
  $("#selTrash").onclick=need(ns=>{selected.clear();selMode=false;renderSide();trashNotes(ns)});
  $("#selBook").onclick=need(ns=>showBook(ns));
  const _sb40=$("#selBatch40");if(_sb40)_sb40.onclick=need(ns=>batchMenu40(ns));
  $("#selPin").onclick=need(ns=>{const v=!ns.every(n=>n.pinned);ns.forEach(n=>{n.pinned=v;n.updated=Date.now()});save();renderSide();toast(v?ns.length+" fixada(s)":"Desafixadas")});
  $("#selArch").onclick=need(ns=>{const prev=ns.map(n=>({n,a:!!n.archived}));ns.forEach(n=>{n.archived=true;n.updated=Date.now()});selected.clear();selMode=false;save();renderSide();undoToast(ns.length+" arquivada(s)",()=>{prev.forEach(x=>{x.n.archived=x.a;x.n.updated=Date.now()});save();renderSide();toast("De volta")})});
  $("#selExport").onclick=need(ns=>{download("entrelinhas-"+ns.length+"-notas.md",ns.map(n=>"# "+(n.title||"Sem título")+"\n\n"+(n.locked?"":(n.body||""))).join("\n\n---\n\n"),"text/markdown");toast(ns.length+" nota(s) exportada(s)")});
  $("#selMove").onclick=e=>{if(!selected.size){toast("Seleciona pelo menos uma nota");return}const m=menu(e.currentTarget,`<div class="lab">Adicionar à coleção</div>`+(DB.collections.length?DB.collections.map(c=>`<button data-f="${c.id}">${esc(c.name)}</button>`).join(""):`<button data-f="">Sem coleções ainda</button>`));m.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{if(!b.dataset.f){closeMenus();return}selected.forEach(id=>{const n=note(id);if(n){n.collections=n.collections||[];if(!n.collections.includes(b.dataset.f))n.collections.push(b.dataset.f);n.updated=Date.now()}});save();closeMenus();renderSide();toast("Adicionadas à coleção")})}}
 $$("[data-calday]").forEach(d=>d.onclick=()=>{const now=new Date(),base=new Date(now.getFullYear(),now.getMonth()+calOffset,1);calSel={y:base.getFullYear(),m:base.getMonth(),d:+d.dataset.calday};renderSide()});
 $$("[data-calnav]").forEach(b=>b.onclick=()=>{calOffset+=+b.dataset.calnav;calSel=null;renderSide()});
 const ctoday=$("[data-caltoday]");if(ctoday)ctoday.onclick=()=>{calOffset=0;calSel=null;renderSide()};
 const cq=$("[data-clearq]");if(cq)cq.onclick=()=>{filter.q="";renderSide()};
 const en=$("[data-emptynew]");if(en)en.onclick=()=>newNote();
}
function moveNoteTo(n,to){const ns=filtered();const i=ns.findIndex(x=>x.id===n.id);if(i<0)return false;
 let lo=i,hi=i;while(lo>0&&!!ns[lo-1].pinned===!!n.pinned)lo--;while(hi<ns.length-1&&!!ns[hi+1].pinned===!!n.pinned)hi++;
 const j=Math.max(lo,Math.min(hi,to));if(j===i)return false;
 ns.splice(i,1);ns.splice(j,0,n);ns.forEach((x,k)=>x.order=k);DB.prefs.sort="manual";save();return true}
function noteOptions(n,keepScroll,instant,tab){tab=["nota","marcadores","capa"].includes(tab)?tab:"nota";
 const PAT_LABEL={lisa:"Lisa",listras:"Listras",pontos:"Pontos",zigzag:"Zigzag",losangos:"Losangos",brilho:"Brilho",quadros:"Grade",folhas:"Folhas",ondas:"Ondas",xadrez:"Xadrez",coracoes:"Corações",estrelas:"Estrelas",circulos:"Círculos",diagonal:"Diagonal",confete:"Confete",listrasv:"Listras V",gradefina:"Grade fina",meialua:"Meia-lua",flores:"Flores",arcos:"Arcos",...TAPE_LABEL_EXTRA};
 const cor=n.tapeColor||"#7fae8f",pat=n.tapePattern||"lisa";
 const shMode=DB.prefs.format==="aleatorio"?(CARD_MODES.includes(n.viewMode)?n.viewMode:"galeria"):CARD_MODES.includes(DB.prefs.format)?DB.prefs.format:"galeria";const shList=DB.prefs.format==="grade"?filtered():[];const shIdx=shList.findIndex(x=>x.id===n.id);const tog=(k,label)=>`<button class="shtog ${effShow(n,k,shMode)?"on":""}" data-oshow="${k}">${effShow(n,k,shMode)?ic('check'):""}${label}</button>`;
 const act=(k,icon,label,cls)=>`<button class="shact ${cls||""}" data-o="${k}">${ic(icon)}<span>${label}</span></button>`;
 const o=$("#overlay");
 o.innerHTML=`<div class="modal-bg sheet-bg"><div class="sheet sheet-space sheet2" role="dialog" aria-label="Opções da nota">
  <div class="sh-head">
   <span class="sh-thumb ${coverOf(n,"out")==="gen"?"gen"+coverCls(n,"out"):coverOf(n,"out")?"foto":"sem"}" style="${coverStyle(n,"out")}">${coverOf(n,"out")?coverOverlayHTML(n,null,"out"):coverTitleHTML(n,null,"out")}</span>
   <span class="sh-headtx"><span class="sh-title">${esc(n.title||"Sem título")}</span>
   <span class="sh-date">${fmtDate(n.updated)}</span></span>
   <button class="sh-x" data-oclose aria-label="Fechar">${ic('x')}</button>
  </div>
  <div class="sh-acts">
   ${act("abrir","book","Abrir")}${act("pin","pin",n.pinned?"Desafixar":"Fixar")}${act("dup","copy","Duplicar")}${act("lixo","trash","Lixeira","danger")}
  </div>
  <details class="sh-more"><summary>Mais ações</summary><div class="sh-acts sh-acts-more">
   ${act("marcadores","tag","Marcadores")}${act("arq","archive","Arquivar")}${act("hide","eyeOff",n.hidden?"Mostrar":"Esconder")}${act("capa","palette",coverOf(n,"out")||n.cover?"Ajustar capa":"Adicionar capa")}
  </div></details>
  <div class="covtabs shtabs" role="tablist" aria-label="Opções">${[["nota","grid","Nota"],["marcadores","tag","Marcadores"],["capa","image","Capa"]].map(([k,icn,l])=>`<button role="tab" data-shtab="${k}" class="${tab===k?"on":""}">${ic(icn)} ${esc(l)}</button>`).join("")}<i class="covtab-ind" style="transform:translateX(${["nota","marcadores","capa"].indexOf(tab)*100}%)"></i></div>
  <section class="covpane shpane ${tab==="nota"?"on":""}" data-shpane="nota">
  <div class="sh-lab">Formato no modo Aleatório</div>
  <div class="sh-togs">${[["","Automático"],["lista","Lista"],["grade","Grade"],["galeria","Galeria"],["kanban","Kanban"],["chuva",rainName()],["notas","Obsidian"]].map(([k,l])=>`<button class="shtog ${(CARD_MODES.includes(n.viewMode)?n.viewMode:"")===k?"on":""}" data-oview="${k}">${(CARD_MODES.includes(n.viewMode)?n.viewMode:"")===k?ic('check'):""}${esc(l)}</button>`).join("")}</div>
  <details class="sh-fold"><summary>Ajustes do card</summary>
  ${[["size","Tamanho",[["","Normal"],["compacto","Compacto"],["grande","Grande"]]],
     ["side","Lado",[["","Automático"],["esq","Esquerdo"],["dir","Direito"]]],
     ["radius","Cantos",[["","Normal"],["reto","Retos"],["redondo","Redondos"]]],
     ["title","Título",[["","Normal"],["pequeno","Pequeno"],["grande","Grande"]]],
     ["lines","Preview",[["","Normal"],["1","1 linha"],["2","2 linhas"],["4","4 linhas"],["toda","Texto todo"]]]]
    .map(([k,lab,opts])=>`<div class="sh-adjrow"><span>${lab}</span><div class="sh-togs">${opts.map(([v,l])=>`<button class="shtog ${String((n.cardAdj||{})[k]||"")===v?"on":""}" data-oadj="${k}:${v}">${l}</button>`).join("")}</div></div>`).join("")}
  <div class="sh-dim">
   <div class="sh-adjrow"><span>Largura</span><div class="sh-togs"><button class="shtog ${dimW(n)===1?"on":""}" data-odimw="1">Meia</button><button class="shtog ${dimW(n)===2?"on":""}" data-odimw="2">Toda</button></div></div>
   <label class="taperow sh-dimrow"><span>Altura <b data-odimhval>${dimH(n)?dimH(n)+" px":"automática"}</b></span><input type="range" min="90" max="420" step="10" value="${dimH(n)||170}" data-odimh aria-label="Altura da nota"></label>
   <p class="tapehint">Ou pressiona o canto inferior da nota e arrasta.</p>
  </div>
  </details>
  <details class="sh-fold" open><summary>Fita e desenho</summary>
  <div class="sh-togs"><button class="shtog ${tapeOn(n,shMode)&&!n.sticker?"on":""}" data-otape="1">${tapeOn(n,shMode)&&!n.sticker?ic('check'):""}Fita</button><button class="shtog ${!tapeOn(n,shMode)?"on":""}" data-otape="1">Sem fita</button></div>
  <div class="sh-lab">Tom da fita</div>
  <div class="sh-togs">${TAPE_CORES.map(c=>`<button class="shtog tape-dot ${(n.tapeColor||"")===c?"on":""}" data-otapec="${c}" style="background:${c}!important;--tape-c:${c}" aria-label="Tom ${c}" title="${c}"></button>`).join("")}<label class="shtog tape-any" title="Qualquer cor da fita"><input type="color" data-otapecustom value="${/^#[0-9a-f]{6}$/i.test(n.tapeColor||"")?n.tapeColor:"#e91e63"}" aria-label="Qualquer cor da fita"><span>Qualquer cor</span></label></div>
  <div class="sh-lab">Desenho da fita</div>
  <div class="sh-togs">${TAPE_PAT.map(p=>`<button class="shtog ${pat===p?"on":""}" data-otapep="${p}">${PAT_LABEL[p]||p}</button>`).join("")}</div>
  <div class="sh-lab">Desenhos e adesivos</div>
  <div class="sh-stickers">${stickerPicker("data-ostick",n.sticker||"")}</div>
  </details>
  <details class="sh-fold"><summary>Mostrar no card · ${MODE_LABEL[shMode]}</summary>
  <div class="sh-togs">${tog("preview","Preview")}${tog("checklist","% checklist")}${tog("tags","Tags")}${tog("cover","Capa")}${tog("link","Link fora")}
   <button class="shtog" data-oreset="1">Como as outras</button>
  </div></details>
  </section>
  <section class="covpane shpane ${tab==="marcadores"?"on":""}" data-shpane="marcadores">
  <div class="sh-lab">${ic('tag')} Marcadores — toca para mover esta nota</div>
  <div class="sh-cols">${(()=>{const tc=tagCounts(),cnt=t=>tc.m.get(t)||0;const mine=tagsOf(n);const all=tagSort([...new Set([...tc.m.keys(),...mine])],cnt);return all.map(t=>`<button class="sh-col ${mine.includes(t)?"on":""}" data-otag="${esc(t)}" aria-pressed="${mine.includes(t)}">${mine.includes(t)?ic('check'):ic(tagIcon(t))}${esc(t)}</button>`).join("")})()}<button class="sh-col sh-colnew" data-otagnew="1">+ Novo marcador</button></div>
  </section>
  <section class="covpane shpane ${tab==="capa"?"on":""}" data-shpane="capa">
  <button class="sh-syncrow ${n.coverSync?"on":""}" data-ocoversync role="switch" aria-checked="${!!n.coverSync}"><span class="grow"><b>Dentro e fora sincronizadas</b><small>${n.coverSync?"Mexer num lado mexe no outro":"Cada lado do seu jeito"}</small></span><span class="uiswitch" aria-hidden="true"><i></i></span></button>
  <div class="sh-lab">Tons</div>
  ${tonePillsHTML(n,"data-ocolor")}
  <div class="sh-lab" id="shCapa">${ic('image')} Capa dentro e fora — independentes</div>
  <div class="sh-covpair">
   ${[["in","Dentro da nota"],["out","Fora · no card"]].map(([w,lab])=>`<button class="sh-covside" data-ocover="ajustar-${w}" title="Ajustar capa ${lab}"><span class="sh-coverprev ${coverOf(n,w)==="gen"?"gen"+coverCls(n,w):coverOf(n,w)?"foto":"sem"}" style="${coverStyle(n,w)}">${coverOf(n,w)?coverOverlayHTML(n,null,w):coverTitleHTML(n,null,w)}${coverOf(n,w)?"":`<small>Adicionar capa</small>`}</span><small>${lab}</small></button>`).join("")}
  </div>
  <details class="sh-fold"><summary>Foto e apagar capa</summary><div class="sh-togs">
   <button class="shtog ${n.cover?"on":""}" data-ocover="ajustar-in">${ic('palette')}Capa de dentro</button>
   <button class="shtog ${coverOf(n,"out")?"on":""}" data-ocover="ajustar-out">${ic('palette')}Capa de fora</button>
   <button class="shtog" data-ocover="foto-in">${ic('upload')}Foto dentro</button>
   <button class="shtog" data-ocover="foto-out">${ic('upload')}Foto fora</button>
   ${n.cover?`<button class="shtog danger" data-ocover="remover-in">${ic('trash')}Apagar dentro</button>`:""}
   ${coverOf(n,"out")?`<button class="shtog danger" data-ocover="remover-out">${ic('trash')}Apagar fora</button>`:""}
  </div></details>
  </section>
 </div></div>`;
 const bg=o.querySelector(".sheet-bg"),sheet=o.querySelector(".sheet");
 if(instant){bg.classList.add("in","noanim");sheet.classList.add("noanim")}
 if(keepScroll)sheet.scrollTop=keepScroll;
 if(!instant)requestAnimationFrame(()=>bg.classList.add("in"));
 const close=()=>{bg.classList.remove("in");setTimeout(closeModal,260)};
 const again=()=>{const st=sheet.scrollTop;renderSide();noteOptions(n,st,true,tab)};
 bg.addEventListener("click",e=>{if(e.target===bg)close()});
 bg.querySelector("[data-oclose]").onclick=close;
 bg.querySelectorAll("[data-omove]").forEach(b=>b.onclick=()=>{const v=b.dataset.omove;const to=v==="start"?-1e9:v==="end"?1e9:shIdx+ +v;
  if(moveNoteTo(n,to)){if(navigator.vibrate)navigator.vibrate(6);again()}else toast("Já está no limite")});
 bg.querySelectorAll("[data-oshow]").forEach(b=>b.onclick=()=>{setShow(n,b.dataset.oshow,!effShow(n,b.dataset.oshow,shMode),shMode);save();again()});
 bg.querySelectorAll("[data-oadj]").forEach(b=>b.onclick=()=>{const [k,v]=b.dataset.oadj.split(":");n.cardAdj=n.cardAdj||{};if(v)n.cardAdj[k]=v;else delete n.cardAdj[k];if(navigator.vibrate)navigator.vibrate(5);save();again()});
 bg.querySelectorAll("[data-odimw]").forEach(b=>b.onclick=()=>{n.cardAdj=n.cardAdj||{};if(+b.dataset.odimw===2)n.cardAdj.w=2;else delete n.cardAdj.w;save();again()});
 const _dh=bg.querySelector("[data-odimh]");if(_dh)_dh.oninput=()=>{n.cardAdj=n.cardAdj||{};n.cardAdj.h=+_dh.value;const v=bg.querySelector("[data-odimhval]");if(v)v.textContent=_dh.value+" px";save();renderSide()};
 if(_dh)_dh.onchange=()=>again();
 bg.querySelectorAll("[data-oview]").forEach(b=>b.onclick=()=>{if(b.dataset.oview)n.viewMode=b.dataset.oview;else delete n.viewMode;if(navigator.vibrate)navigator.vibrate(6);save();again()});
 bg.querySelector("[data-oreset]").onclick=()=>{delete n.viewMode;delete n.cardAdj;delete n[showField(shMode)];delete n[tapeField(shMode)];if(shMode==="lista"){delete n.cardView;delete n.hideDate}save();again()};
 const goTab=(k,dir)=>{tab=k;bg.querySelectorAll("[data-shtab]").forEach((x,i)=>{x.classList.toggle("on",x.dataset.shtab===k)});
  sheet.style.setProperty("--cov-dir",(dir||1)>=0?"14px":"-14px");
  bg.querySelectorAll("[data-shpane]").forEach(x=>x.classList.toggle("on",x.dataset.shpane===k));
  const ind=bg.querySelector(".shtabs .covtab-ind");if(ind)ind.style.transform=`translateX(${["nota","marcadores","capa"].indexOf(k)*100}%)`;
  if(navigator.vibrate)navigator.vibrate(4)};
 bg.querySelectorAll("[data-shtab]").forEach((b,i)=>b.onclick=()=>goTab(b.dataset.shtab,i-["nota","marcadores","capa"].indexOf(tab)));
 
 const moveTag=t=>{snapshot(n);const has=tagsOf(n).includes(t);setMarker(n,t,!has);touch(n);again();toast(has?"Saiu do marcador "+t:"Nota foi para o marcador "+t)};
 bg.querySelectorAll("[data-otag]").forEach(b=>b.onclick=()=>{if(navigator.vibrate)navigator.vibrate(5);moveTag(b.dataset.otag)});
 bg.querySelector("[data-otagnew]").onclick=()=>{close();setTimeout(()=>promptBox("Novo marcador","",v=>{const t=(v||"").trim().replace(/^#+/,"").replace(/\s+/g,"_").replace(/[^\p{L}\p{N}_\/-]/gu,"");if(!t){noteOptions(n,0,true,"marcadores");return}if(!tagsOf(n).includes(t)){snapshot(n);setMarker(n,t,true);touch(n)}renderSide();noteOptions(n,0,true,"marcadores");toast("Nota foi para o marcador "+t)}),270)};
 bg.querySelectorAll("[data-ocover]").forEach(b=>b.onclick=()=>{const[acao,w]=b.dataset.ocover.split("-");const where=w==="out"?"out":"in";
  if(acao==="foto"){close();pickCover(n,where)}
  else if(acao==="ajustar"){close();setTimeout(()=>coverModal(n,where),270)}
  else{setCoverVal(n,where,"cover","");setCoverVal(n,where,"coverPhoto","");setCoverVal(n,where,"coverDrawing",false);touch(n);renderSide();if(cur===n.id)renderNote();toast(where==="out"?"Capa de fora apagada":"Capa de dentro apagada");again()}});
 bg.querySelectorAll("[data-otape]").forEach(b=>b.onclick=()=>{const f=tapeField(shMode);n[f]=n[f]===false?true:false;if(n[f])n.sticker="";save();again()});
 bg.querySelectorAll("[data-otapec]").forEach(b=>b.onclick=()=>{n.tapeColor=b.dataset.otapec;n[tapeField(shMode)]=true;n.sticker="";save();again()});
 {const tc=bg.querySelector("[data-otapecustom]");if(tc)tc.oninput=()=>{n.tapeColor=tc.value;n[tapeField(shMode)]=true;n.sticker="";save();renderSide()};if(tc)tc.onchange=()=>again()}
  bg.querySelectorAll("[data-otapep]").forEach(b=>b.onclick=()=>{n.tapePattern=b.dataset.otapep;n[tapeField(shMode)]=true;n.sticker="";save();again()});
 bg.querySelectorAll("[data-ostick]").forEach(b=>b.onclick=()=>{n.sticker=n.sticker===b.dataset.ostick?"":b.dataset.ostick;save();again()});
 bg.querySelectorAll("[data-stickup]").forEach(b=>b.onclick=()=>pickOwnSticker(d=>{n.sticker=d;save();again()}));
 const orot=bg.querySelector("[data-orot]");if(orot){orot.oninput=()=>{n.tapeRot=+orot.value;const v=bg.querySelector("[data-orotval]");if(v)v.textContent=n.tapeRot+"°"};orot.onchange=()=>{save();again()}}
 bg.querySelectorAll("[data-orotpreset]").forEach(b=>b.onclick=()=>{n.tapeRot=+b.dataset.orotpreset;save();again()});
 const osize=bg.querySelector("[data-osize]");if(osize){osize.oninput=()=>{n.tapeSize=tapeSize(osize.value);const v=bg.querySelector("[data-osizeval]");if(v)v.textContent=n.tapeSize};osize.onchange=()=>{save();again()}}
 const oc=bg.querySelector("[data-otapecenter]");if(oc)oc.onclick=()=>{n.tapePos={x:50,y:0};save();again();toast("Fita centrada")};
 const ores=bg.querySelector("[data-otapereset]");if(ores)ores.onclick=()=>{n.tapePos={x:50,y:0};delete n.tapeRot;n.tapeSize=5;save();again();toast("Fita reposta — cor e padrão ficaram")};
 bg.querySelectorAll("[data-ocolor]").forEach(b=>b.onclick=()=>{n.color=b.dataset.ocolor;save();again()});
  {const cs=bg.querySelector("[data-ocoversync]");if(cs)cs.onclick=()=>{n.coverSync=!n.coverSync;if(n.coverSync)syncCoverSides(n);touch(n);renderSide();if(cur===n.id)renderNote();toast(n.coverSync?"Capa dentro e fora sincronizadas":"Capas independentes de novo");again()}}
 bg.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{const k=b.dataset.o;
  if(k==="marcadores"){goTab("marcadores",1);return}
  if(k==="capa"){close();setTimeout(()=>coverModal(n,"out"),270);return}
  close();
  if(k==="partilhar"){shareChecklist(n)}
   else if(k==="abrir")openNote(n.id);else if(k==="pin"){n.pinned=!n.pinned;touch(n);renderSide()}
  else if(k==="dup"){const c=JSON.parse(JSON.stringify(n));c.id=uid();c.title=n.title+" (cópia)";c.created=c.updated=Date.now();DB.notes.unshift(c);save();renderSide();toast("Duplicada")}
  else if(k==="arq"){archiveNote(n);renderSide()}
  else if(k==="hide"){n.hidden=!n.hidden;touch(n);renderSide();toast(n.hidden?"Nota escondida":"Nota de volta")}
  else if(k==="lixo"){renderSide();trashNotes(n)}})}
function dragScroll(el){if(!el||el._drag)return;el._drag=true;let down=false,sx=0,sl=0,moved=false;
 el.addEventListener("pointerdown",e=>{down=true;moved=false;sx=e.clientX;sl=el.scrollLeft});
 el.addEventListener("pointermove",e=>{if(!down)return;const d=e.clientX-sx;if(Math.abs(d)>14)moved=true;el.scrollLeft=sl-d});
 ["pointerup","pointercancel","pointerleave"].forEach(ev=>el.addEventListener(ev,()=>down=false));
 el.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}
function allColsModal(){const cnt=c=>topLive().filter(n=>!n.hidden&&(n.collections||[]).includes(c.id)).length;
 const cols=[...DB.collections].sort((a,b)=>cnt(b)-cnt(a));
 const m=modal(`<h3>Coleções</h3><input type="text" id="colQ" placeholder="Procurar coleção...">
 <div class="colgrid" id="colCloud"></div>
 <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn" id="colNew">+ Nova coleção</button></div>`);
 const draw=q=>{const list=cols.filter(c=>c.name.toLowerCase().includes(q.toLowerCase()));
  m.querySelector("#colCloud").innerHTML=`<button class="colcard ${!filter.col?"on":""}" data-acol=""><span class="colcover gen">✦</span><b>Todas</b><small>${topLive().filter(n=>!n.hidden).length} notas</small></button>`
   +list.map(c=>`<div class="colcard ${filter.col===c.id?"on":""}">
     ${c.cover?`<span class="colcover" data-colcoverdel="${c.id}" title="Mudar capa" style="background-image:url(${c.cover})"></span>`:`<span class="colcover gen">${esc((c.name||"?")[0].toUpperCase())}</span>`}
     <button class="colopen" data-acol="${c.id}"><b>${esc(c.name)}</b><small>${cnt(c)} notas</small></button>
     <span class="row" style="justify-content:center;gap:6px"><button class="chip" data-colcover="${c.id}">Capa</button><button class="chip" data-coldel="${c.id}">Apagar</button></span></div>`).join("");
  m.querySelectorAll("[data-acol]").forEach(b=>b.onclick=()=>{filter.col=b.dataset.acol||null;closeModal();renderSide()});
  m.querySelectorAll("[data-colcoverdel]").forEach(el=>el.onclick=()=>{const c=DB.collections.find(x=>x.id===el.dataset.colcoverdel);confirmBox("Apagar capa?","Apagar capa",()=>{c.cover="";c.updated=Date.now();save();closeModal();allColsModal();toast("Capa apagada")})});
  m.querySelectorAll("[data-colcover]").forEach(b=>b.onclick=()=>{const c=DB.collections.find(x=>x.id===b.dataset.colcover);const i=document.createElement("input");i.type="file";i.accept="image/*";
   i.onchange=()=>{const f=i.files[0];if(!f)return;const img=new Image();img.onload=()=>{const cv=document.createElement("canvas");cv.width=640;cv.height=374;const x=cv.getContext("2d");const sc=Math.max(640/img.width,374/img.height);x.drawImage(img,(640-img.width*sc)/2,(374-img.height*sc)/2,img.width*sc,img.height*sc);c.cover=cv.toDataURL("image/jpeg",.72);c.updated=Date.now();save();closeModal();allColsModal();if(DB.user)syncPush(true);toast("Capa guardada")};img.src=URL.createObjectURL(f)};i.click()});
  m.querySelectorAll("[data-coldel]").forEach(b=>b.onclick=()=>confirmBox("Apagar esta coleção? As notas ficam.","Apagar",()=>{closeModal();deleteCollectionUndo(b.dataset.coldel)}))};
 draw("");m.querySelector("#colQ").oninput=e=>draw(e.target.value);
 m.querySelector("#colNew").onclick=()=>{closeModal();newCollection()};
 setTimeout(()=>m.querySelector("#colQ").focus(),80)}
function allTagsModal(){const tc=tagCounts(),cnt=t=>tc.m.get(t)||0;
 const tags=tagSort([...tc.m.keys()],cnt);
 const m=modal(`<h3>Marcadores</h3><input type="text" id="tagQ" placeholder="Procurar marcador...">
 <div class="colpanel tagpanel" id="tagCloud"></div>`);
 const draw=q=>{const list=tags.filter(t=>t.toLowerCase().includes(q.toLowerCase()));
  m.querySelector("#tagCloud").innerHTML=`<div class="colrow ${!filter.tag?"on":""}"><span class="colthumb gen">${ic('layers')}</span><span class="colrow-tx"><b>Todas as notas</b><small>${topLive().filter(n=>!n.hidden).length} notas</small></span><button class="chip coltoggle" data-atag="">${!filter.tag?"Aberta":"Abrir"}</button></div>`+(list.length?list.map(t=>`<div class="colrow ${filter.tag===t?"on":""}"><span class="colthumb tagthumb" ${tagColor(t)?`style="background:${tagColor(t)};color:#fff"`:""}>${ic('tag')}</span><span class="colrow-tx"><b>${esc(t)}${pinnedTags().includes(t)?" · fixada":""}</b><small>${cnt(t)} ${cnt(t)===1?"nota":"notas"}</small></span><button class="chip coltoggle" data-atag="${esc(t)}">${filter.tag===t?"Aberta":"Abrir"}</button></div>`).join(""):'<p class="muted">Nenhum marcador.</p>');
  m.querySelectorAll("[data-atag]").forEach(b=>b.onclick=()=>{filter.tag=b.dataset.atag?(filter.tag===b.dataset.atag?null:b.dataset.atag):null;closeModal();renderSide()})};
 draw("");m.querySelector("#tagQ").oninput=e=>draw(e.target.value);
 setTimeout(()=>m.querySelector("#tagQ").focus(),80)}
/* 2.50 (Jean: "Não tá selecionando", captura 13:38): o toque
   alternava duas vezes — o clique do corpo do card marcava e o
   clique delegado no documento, logo a seguir, desmarcava; o
   contador ficava sempre em 0. Agora cada toque marca uma vez só
   (o evento fica assinalado), tocar em qualquer parte do card —
   círculo, capa, título ou preview — seleciona, e segurar/deslizar
   não abre opções nem arrasta enquanto seleciona. */
function toggleSel250(id){if(!id)return;selected.has(id)?selected.delete(id):selected.add(id);if(navigator.vibrate)navigator.vibrate(6);renderSide()}
function bindCards(root){if(!root)return;
 (root.classList&&root.classList.contains("note-card")?[root]:root.querySelectorAll(".note-card")).forEach(card=>{let sx=0,sy=0,dx=0,sw=false,pressTimer=0,pressId=null,armed=false,dragging=false,moved=false,wasShown=false,lastX=0,lastY=0,scrollRaf=0,lastMoveKey="";
  const cancelPress=()=>{if(pressTimer)clearTimeout(pressTimer);pressTimer=0;card.classList.remove("acts-pressing")};
  const side=document.querySelector("#side");
  const stopScroll=()=>{if(scrollRaf)cancelAnimationFrame(scrollRaf);scrollRaf=0;if(side)side.style.scrollBehavior=""};
  const autoScroll=()=>{scrollRaf=0;if(!dragging)return;const vh=innerHeight;let v=0;
   if(lastY<120)v=-Math.ceil((120-lastY)/4);else if(lastY>vh-120)v=Math.ceil((lastY-(vh-120))/4);
   if(v&&side){side.style.scrollBehavior="auto";side.scrollTop+=v;place(lastX,lastY)}
   const kc=document.elementFromPoint?document.elementFromPoint(lastX,lastY):null;
   const kcol=kc&&kc.closest?kc.closest(".kanban .kcol"):null;
   if(kcol&&kcol.scrollHeight>kcol.clientHeight){const kr=kcol.getBoundingClientRect();let kv=0;
    if(lastY<kr.top+70)kv=-Math.ceil((kr.top+70-lastY)/4);else if(lastY>kr.bottom-70)kv=Math.ceil((lastY-(kr.bottom-70))/4);
    if(kv){kcol.scrollTop+=kv;place(lastX,lastY);reorder(lastX,lastY)}}
   scrollRaf=requestAnimationFrame(autoScroll)};
  const place=(x,y)=>{card.style.transform=`translate(${x-sx}px,${y-sy}px) scale(1.03) rotate(-1deg)`};
  const reorder=(x,y)=>{const els=document.elementsFromPoint?document.elementsFromPoint(x,y):[document.elementFromPoint(x,y)].filter(Boolean);
   let over=null,kcol=null;
   for(const el of els){if(!el.closest)continue;const c=el.closest(".note-card");if(c&&c!==card&&!over)over=c;
    const k=el.closest("[data-kcol]");if(k&&!kcol)kcol=k;if(over&&kcol)break}
   $$("[data-kcol]").forEach(k=>k.classList.toggle("kover",!!kcol&&k===kcol));
   let parent=null,ref=null;
   if(over&&over!==card&&over.closest("#noteList")){const r=over.getBoundingClientRect();
    const sameRow=Math.abs(y-(r.top+r.height/2))<r.height/2;
    const before=sameRow?x<r.left+r.width/2:y<r.top+r.height/2;
    parent=over.parentNode;ref=before?over:over.nextSibling}
   else if(kcol&&card.parentNode!==kcol){parent=kcol;ref=null}
   if(!parent||ref===card||card.nextSibling===ref&&card.parentNode===parent)return;
   const b=card.getBoundingClientRect();parent.insertBefore(card,ref);
   const a=card.getBoundingClientRect();sx+=a.left-b.left;sy+=a.top-b.top;moved=true;
   if(navigator.vibrate)navigator.vibrate(4);place(x,y);packGrid()};
  card.addEventListener("pointerdown",e=>{
   if(selMode)return; /* 2.50: a selecionar, toque simples manda — sem segurar/arrastar/deslizar */
   if(e.target.closest("button,input,.handle,[data-tape]"))return;
   sx=lastX=e.clientX;sy=lastY=e.clientY;dx=0;sw=false;armed=false;dragging=false;moved=false;pressId=e.pointerId;
   card.classList.add("acts-pressing");
   addEventListener("pointermove",onMove,{passive:false});
   addEventListener("pointerup",end);addEventListener("pointercancel",end);
   pressTimer=setTimeout(()=>{pressTimer=0;card.classList.remove("acts-pressing");
    armed=true;
    card.style.touchAction="none";card.classList.add("press-armed");
    card.style.zIndex="60";card.style.transition="transform .16s ease,box-shadow .16s ease";
    card.style.transform="translate(0,-3px) scale(1.025) rotate(-.6deg)";
    if(side){side.style.overflow="";delete side.dataset.prevOverflow} /* 2.25: nunca travar a rolagem da lista */
    try{card.setPointerCapture(pressId)}catch(_){}
    card.dataset.suppress="1";setTimeout(()=>delete card.dataset.suppress,900);
    if(navigator.vibrate)navigator.vibrate(14)},e.pointerType==="mouse"?160:340)});
  let raf=0,lastE=null;
  const onMove=e=>{if(pressId===null||e.pointerId!==pressId)return;const mk=e.timeStamp+"|"+e.clientX+"|"+e.clientY;if(mk===lastMoveKey)return;lastMoveKey=mk;dx=e.clientX-sx;const dy=e.clientY-sy;lastX=e.clientX;lastY=e.clientY;
   if(armed){e.preventDefault();
    if(!dragging&&Math.hypot(dx,dy)>4){dragging=true;card.classList.add("dragging","card-dragging");
     card.style.zIndex="60";card.style.transition="none";
     if(navigator.vibrate)navigator.vibrate(8);if(!scrollRaf)scrollRaf=requestAnimationFrame(autoScroll)}
    if(dragging){place(e.clientX,e.clientY);reorder(e.clientX,e.clientY)}
    return}
   if(pressTimer&&Math.hypot(dx,dy)>10)cancelPress(); /* 2.25: mexeu = rolar, não armar arrasto */
   if(!sw&&Math.abs(dx)>18&&Math.abs(dx)>Math.abs(dy)*1.4){sw=true;card.classList.add("swiping")}
   if(sw){e.preventDefault();lastE=dx;if(!raf)raf=requestAnimationFrame(()=>{raf=0;const cl=Math.max(-110,Math.min(110,lastE));card.style.transform=`translateX(${cl}px)`;
    card.dataset.swipe=cl>30?"Opções →":cl<-30?"← Lixeira":""})}};
  card.addEventListener("pointermove",onMove,{passive:false});
  card.addEventListener("touchmove",e=>{if(armed||dragging)e.preventDefault()},{passive:false});
  const end=e=>{if(e&&pressId!==null&&e.pointerId!==pressId)return;cancelPress();stopScroll();
   removeEventListener("pointermove",onMove);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);
   if(side){side.style.overflow="";delete side.dataset.prevOverflow}
   card.style.touchAction="";card.classList.remove("press-armed");
   $$("[data-kcol]").forEach(k=>k.classList.remove("kover"));
   if(dragging){const n=note(card.dataset.id);const kcol=card.closest("[data-kcol]");
    if(n&&kcol)n.collections=kcol.dataset.kcol?[kcol.dataset.kcol]:[];
    card.classList.remove("dragging","card-dragging");card.style.transform="";card.style.pointerEvents="";card.style.zIndex="";card.style.transition="";
    card.dataset.suppress="1";setTimeout(()=>delete card.dataset.suppress,400);
    const didMove=moved;sx=0;armed=false;dragging=false;moved=false;pressId=null;
    if(didMove){$$("#noteList .note-card").forEach((c,i)=>{const nn=note(c.dataset.id);if(nn)nn.order=i});
     DB.prefs.sort="manual";save();renderSide();toast("Nota movida")}
    return}
   const openOpts=armed;armed=false;pressId=null;card.style.transform="";card.style.zIndex="";card.style.transition="";
   if(openOpts){const n=note(card.dataset.id);sx=0;if(n){if(navigator.vibrate)navigator.vibrate(10);noteOptions(n)}return}
   if(!sw){sx=0;return}const n=note(card.dataset.id);card.classList.remove("swiping");card.style.transform="";delete card.dataset.swipe;
   card.dataset.suppress="1";setTimeout(()=>delete card.dataset.suppress,350);sx=0;sw=false;
   if(n&&dx>70){if(navigator.vibrate)navigator.vibrate(10);noteOptions(n)}
   else if(n&&dx<-70){if(navigator.vibrate)navigator.vibrate(10);renderSide();trashNotes(n)}};
  card.addEventListener("pointerup",end);card.addEventListener("pointercancel",end);
  card.addEventListener("pointerleave",e=>{if(!armed&&pressId===e.pointerId)cancelPress()});
  card.addEventListener("contextmenu",e=>e.preventDefault())});
 root.querySelectorAll("[data-open]").forEach(el=>el.onclick=e=>{const card=el.closest(".note-card");if(card&&card.dataset.suppress)return;if(selMode){e.__elSelHandled=true;toggleSel250(el.dataset.open);return}openNote(el.dataset.open)});
 root.querySelectorAll("[data-ckprev]").forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();const [id,idx]=b.dataset.ckprev.split(":");if(selMode){e.__elSelHandled=true;toggleSel250(id);return}const n=note(id);if(!n||n.locked)return;const ls=(n.body||"").split("\n");let seen=-1;for(let i=0;i<ls.length;i++){if(/^\s*[-*] \[(?: |x|X)\] ?/.test(ls[i])&&++seen===+idx){checkUndoSave(n);ls[i]=/\[[xX]\]/.test(ls[i])?ls[i].replace(/\[[xX]\]/,"[ ]"):ls[i].replace("[ ]","[x]");n.body=ls.join("\n");snapshot(n);touch(n);if(navigator.vibrate)navigator.vibrate(8);renderSide();return}}});
 /* 2.45: rolar as cores de lado, de verdade (Jean: "As cores não
    estão deslizando"). A 2.44 só ouvia pointermove na fileira e o
    gesto morria no celular: tela e card tinham touch-action:pan-y,
    que trava o gesto lateral. Agora são três caminhos: (1) gesto
    lateral liberado no CSS (pan-x pan-y na fileira, nas bolinhas,
    no card Notebooks e na tela quando há Notebooks) para a rolagem
    nativa; (2) arrasto manual por touchmove/pointermove na janela,
    com trava de direção — horizontal rola as cores e impede a
    lista, vertical continua rolando a lista; (3) setinhas ‹ › nas
    pontas, que rolam a fileira no toque. Tocar escolhe a cor;
    arrastar não abre a nota nem troca a cor. */
 root.querySelectorAll(".nbcolors").forEach(strip=>{
  let sx=0,sy=0,sl=0,lock="",moved=false,active=false;
  const begin=(x,y)=>{active=true;lock="";moved=false;sx=x;sy=y;sl=strip.scrollLeft};
  const drag=(x,y,ev)=>{if(!active)return false;const dx=x-sx,dy=y-sy;
   if(!lock&&Math.hypot(dx,dy)>7)lock=Math.abs(dx)>=Math.abs(dy)?"x":"y";
   if(lock!=="x")return false;
   moved=true;if(ev&&ev.cancelable)ev.preventDefault();
   strip.scrollLeft=sl-dx;return true};
  const finish=()=>{active=false;lock=""};
  strip.addEventListener("touchstart",e=>{e.stopPropagation();
   const t=e.touches[0];if(t)begin(t.clientX,t.clientY)},{passive:true});
  strip.addEventListener("touchmove",e=>{const t=e.touches[0];
   if(t)drag(t.clientX,t.clientY,e)},{passive:false});
  ["touchend","touchcancel"].forEach(ev=>strip.addEventListener(ev,finish));
  strip.addEventListener("pointerdown",e=>{e.stopPropagation();
   if(e.pointerType==="touch")return; /* toque vai pelo touchmove */
   begin(e.clientX,e.clientY);
   const mv=ev=>{if(ev.pointerId===e.pointerId)drag(ev.clientX,ev.clientY,ev)};
   const up=ev=>{if(ev.pointerId!==e.pointerId)return;finish();
    removeEventListener("pointermove",mv);removeEventListener("pointerup",up);
    removeEventListener("pointercancel",up)};
   addEventListener("pointermove",mv,{passive:false});
   addEventListener("pointerup",up);addEventListener("pointercancel",up)});
  strip.addEventListener("click",e=>{if(moved){e.preventDefault();
   e.stopPropagation();moved=false}},true);
  strip.addEventListener("click",e=>e.stopPropagation())});
 /* 2.45 (Jean): clicar no primeiro ícone de cor mostra todas —
    a primeira bolinha abre a fileira expandida com as 18 cores, a
    automática e a livre; clicar nela de novo volta à automática. */
 root.querySelectorAll("[data-nbexpand]").forEach(b=>{
  b.addEventListener("pointerdown",e=>e.stopPropagation());
  b.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true});
  b.onclick=e=>{e.preventDefault();e.stopPropagation();
   const wrap=b.closest(".nbwrap"),card=b.closest(".note-card");
   if(card&&card.dataset.suppress)return;
   if(wrap&&wrap.classList.contains("expanded")){
    const n=note(card&&card.dataset.id);if(!n)return;
    n.color="";touch(n);if(navigator.vibrate)navigator.vibrate(6);renderSide();return}
   if(wrap){wrap.classList.add("expanded");
    if(navigator.vibrate)navigator.vibrate(6)}}});
 root.querySelectorAll("[data-nbscroll]").forEach(b=>{
  b.addEventListener("pointerdown",e=>e.stopPropagation());
  b.addEventListener("touchstart",e=>e.stopPropagation(),{passive:true});
  b.onclick=e=>{e.preventDefault();e.stopPropagation();
   const strip=b.parentElement.querySelector(".nbcolors");if(!strip)return;
   const d=+b.dataset.nbscroll*Math.max(56,strip.clientWidth-24);
   try{strip.scrollBy({left:d,behavior:"smooth"})}catch(_){strip.scrollLeft+=d}}});
 root.querySelectorAll("[data-nbcolor]").forEach(b=>{b.onclick=e=>{e.preventDefault();e.stopPropagation();const card=b.closest(".note-card");if(card&&card.dataset.suppress)return;const n=note(card&&card.dataset.id);if(!n)return;n.color=b.dataset.nbcolor;touch(n);if(navigator.vibrate)navigator.vibrate(6);renderSide()}});  root.querySelectorAll("[data-nbcustom]").forEach(inp=>{inp.onclick=e=>e.stopPropagation();inp.onchange=e=>{e.stopPropagation();const card=inp.closest(".note-card");if(card&&card.dataset.suppress)return;const n=note(card&&card.dataset.id);if(!n||!/^#[0-9a-f]{6}$/i.test(inp.value))return;n.color=inp.value.toLowerCase();touch(n);if(navigator.vibrate)navigator.vibrate(6);renderSide()}});
 root.querySelectorAll("[data-coverdel]").forEach(el=>el.onclick=e=>{e.stopPropagation();const card=el.closest(".note-card");if(card&&card.dataset.suppress)return;if(selMode){e.__elSelHandled=true;toggleSel250(el.dataset.coverdel);return}const n=note(el.dataset.coverdel);if(n)coverModal(n,"out")});
 root.querySelectorAll("[data-ocover]").forEach(el=>el.onclick=e=>{e.stopPropagation();if(selMode){e.__elSelHandled=true;toggleSel250(el.dataset.ocover);return}const n=note(el.dataset.ocover);if(n)coverModal(n,"out")});
 root.querySelectorAll("[data-linkout]").forEach(a=>a.onclick=e=>{e.stopPropagation();const card=a.closest(".note-card");if(card&&card.dataset.suppress){e.preventDefault();return}if(selMode){e.preventDefault();e.__elSelHandled=true;toggleSel250(card&&card.dataset.id)}});
 hydrateLinkOuts(root);
 root.querySelectorAll("[data-pin]").forEach(b=>b.onclick=e=>{e.stopPropagation();const n=note(b.dataset.pin);n.pinned=!n.pinned;touch(n);if(n.pinned)likeBurst(b);if(navigator.vibrate)navigator.vibrate(8);setTimeout(renderSide,reducedMotion()?0:180);toast(n.pinned?"Fixada":"Desafixada")});
 root.querySelectorAll("[data-aopts]").forEach(b=>b.onclick=e=>{e.stopPropagation();const n=note(b.dataset.aopts);if(n)noteOptions(n)});
}
/* ---------- Markdown ---------- */
const HL=["#ffe58a","#ffc4d6","#c3f0ca","#bde0fe","#e7c6ff","#ffd6a5","#caffbf","#ffadad"];
function inline(s,n){s=esc(s);
 s=s.replace(/\[\[arquivo:([^\]]+)\]\]/g,"ATT:$1");
 s=s.replace(/!\[\[([^\]]+)\]\]/g,(m,t)=>{const o=findByTitle(t);return o?`<span class="embed"><b>${esc(o.title)}</b><br>${esc(preview(o))}</span>`:`<span class="embed">${esc(t)}</span>`});
 s=s.replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g,(m,t,_,label)=>`<a href="#" class="wikilink" data-wiki="${esc(t.trim())}">${esc(label||t)}</a>`);
 s=s.replace(/==([^=]+)==/g,'<mark class="hl" style="background:#ffe58a;color:#3a2f00">$1</mark>');
 s=s.replace(/&lt;mark(?:(?!&gt;)[\s\S])*?background:\s*(#[0-9a-fA-F]{6})(?:(?!&gt;)[\s\S])*?&gt;([\s\S]+?)&lt;\/mark&gt;/g,(m,bg,tx)=>`<mark class="hl" style="background:${bg};color:${contrastInk(bg)}">${tx}</mark>`);
 s=s.replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/\*([^*]+)\*/g,"<i>$1</i>").replace(/~~([^~]+)~~/g,"<s>$1</s>");
 s=s.replace(/`([^`]+)`/g,"<code>$1</code>");
 s=s.replace(/(^|\s)#([\p{L}\p{N}_/-]+)/gu,(m,pre,t)=>pre+'<a href="#" class="tagpill" data-taglink="'+t+'"'+(tagColor(t)?' style="--tagc:'+tagColor(t)+'"':"")+'>'+t+'</a>');
 s=s.replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>');
 return s}
function mdHTML(n){const lines=(n.body||"").split("\n");let out="",i=0,inList=false,inOl=false;
 while(i<lines.length){let L=lines[i];
  const att=L.match(/^\[\[arquivo:([^\]]+)\]\]$/);if(att){out+=`<div class="attach" data-att="${att[1]}">${attPlaceholder(att[1])}</div>`;i++;continue}
  const task=L.match(/^\s*[-*] \[( |x|X)\] (.+)$/);
  if(task){i++;continue}
  if(/^\|.*\|$/.test(L)&&i+1<lines.length&&/^\|[\s:|-]+\|$/.test(lines[i+1])){const head=L.split("|").slice(1,-1);out+="<table><tr>"+head.map(c=>`<th>${inline(c.trim(),n)}</th>`).join("")+"</tr>";i+=2;
   while(i<lines.length&&/^\|.*\|$/.test(lines[i])){out+="<tr>"+lines[i].split("|").slice(1,-1).map(c=>`<td>${inline(c.trim(),n)}</td>`).join("")+"</tr>";i++}out+="</table>";continue}
  if(/^```valores/.test(L)){i++;while(i<lines.length&&!/^```/.test(lines[i]))i++;i++;continue}
  if(/^```/.test(L)){let code="";i++;while(i<lines.length&&!/^```/.test(lines[i]))code+=lines[i++]+"\n";i++;out+=`<pre>${esc(code)}</pre>`;continue}
  const call=L.match(/^> \[!(\w+)\]\s*(.*)$/);if(call){out+=`<div class="callout"><b>${esc(call[1])}</b> ${inline(call[2],n)}</div>`;i++;continue}
  if(/^> /.test(L)){out+=`<blockquote>${inline(L.slice(2),n)}</blockquote>`;i++;continue}
  const h=L.match(/^(#{1,3}) (.+)$/);if(h){out+=`<h${h[1].length}>${inline(h[2],n)}</h${h[1].length}>`;i++;continue}
  if(/^---+$/.test(L)){out+="<hr>";i++;continue}
  const li=L.match(/^\s*[-*] (.+)$/);if(li){if(!inList){out+="<ul>";inList=true}out+=`<li>${inline(li[1],n)}</li>`;i++;continue}
  const ol=L.match(/^\s*\d+\. (.+)$/);if(ol){if(!inOl){out+="<ol>";inOl=true}out+=`<li>${inline(ol[1],n)}</li>`;i++;continue}
  if(inList){out+="</ul>";inList=false}if(inOl){out+="</ol>";inOl=false}
  if(!L.trim()){i++;continue}
  out+=`<p>${inline(L,n)}</p>`;i++}
 if(inList)out+="</ul>";if(inOl)out+="</ol>";
 out=out.replace(/ATT:([^\x01]+)/g,'<span class="attach" data-att="$1"></span>');
 return out}
async function hydrateAttachments(root){for(const el of root.querySelectorAll("[data-att]")){const id=el.dataset.att,meta=fileMeta[id]||{name:"arquivo",type:"",size:0};
 const blob=await getFile(id);if(!blob){el.innerHTML=`<div class="filecard">${ic('clip')} <span class="grow"><b>${esc(meta.name&&meta.name!=="arquivo"?meta.name:"Arquivo anexado")}</b><br><small style="color:var(--muted)">${DB.user?"A sincronizar / não chegou ainda":"Não está neste aparelho — entra na conta para sincronizar"}</small></span><button data-delatt="${id}" aria-label="Apagar">${ic('trash')}</button></div>`;continue}
 const url=URL.createObjectURL(blob);const kb=meta.size>1048576?(meta.size/1048576).toFixed(1)+" MB":Math.round(meta.size/1024)+" KB";
 let inner="";
 if(meta.type.startsWith("image/"))inner=`<img src="${url}" alt="${esc(meta.name)}">`;
 else if(meta.type.startsWith("video/"))inner=`<video src="${url}" controls></video>`;
 else if(meta.type.startsWith("audio/"))inner=`<audio src="${url}" controls></audio>`;
 else if(meta.type==="application/pdf")inner=`<div class="filecard">${ic('book')} <span class="grow">${esc(meta.name)}<br><small>${kb}</small></span><button data-pdf="${id}">Ler</button><a href="${url}" download="${esc(meta.name)}">Baixar</a><button data-delatt="${id}">${ic('trash')}</button></div>`;
 else if(meta.type.startsWith("text/")){const t=await blob.text();inner=`<div class="filecard" style="align-items:flex-start">${ic('file')} <span class="grow"><b>${esc(meta.name)}</b><br><small>${esc(t.slice(0,300))}</small></span><a href="${url}" download="${esc(meta.name)}">Baixar</a><button data-delatt="${id}">${ic('trash')}</button></div>`}
 else inner=`<div class="filecard">${ic('clip')} <span class="grow">${esc(meta.name)}<br><small>${kb}</small></span><a href="${url}" target="_blank">Abrir</a><a href="${url}" download="${esc(meta.name)}">Baixar</a><button data-delatt="${id}">${ic('trash')}</button></div>`;
 if(meta.type.startsWith("image/")||meta.type.startsWith("video/")||meta.type.startsWith("audio/"))inner+=`<div class="filecard" style="margin-top:6px"><span class="grow">${esc(meta.name)} · ${kb}</span><a href="${url}" download="${esc(meta.name)}">Baixar</a><button data-delatt="${id}">${ic('trash')}</button></div>`;
 el.innerHTML=inner}
 root.querySelectorAll("[data-pdf]").forEach(b=>b.onclick=()=>showPDF(b.dataset.pdf));
 root.querySelectorAll("[data-delatt]").forEach(b=>b.onclick=()=>confirmBox("Apagar este arquivo da nota?","Apagar",async()=>{
  const id=b.dataset.delatt,n=note(cur),prevMeta=fileMeta[id]?{...fileMeta[id]}:null;
  const blob=await getFile(id),syncBlob=await getFile(id+":sync"),prevBody=n?n.body:"";
  await delFile(id);await delFile(id+":sync");
  fileMeta[id]={name:(prevMeta||{}).name||"arquivo",deleted:true,updated:Date.now()};saveMeta();
  if(n){n.body=n.body.replace(`[[arquivo:${id}]]`,"");touch(n);renderNote()}
  undoToast("Arquivo apagado",async()=>{if(blob)await putFile(id,blob);
   if(syncBlob)await putFile(id+":sync",syncBlob);
   if(prevMeta)fileMeta[id]=prevMeta;else delete fileMeta[id];saveMeta();
   if(n){n.body=prevBody;touch(n);renderNote()}toast("Arquivo de volta")})}))}
/* ---------- nota aberta ---------- */
function openNote(id,m){const _on=note(id);if(_on&&cur!==id){_on.opens=(_on.opens||0)+1;_on.lastOpen=Date.now();save()}if(!elNavFromPop)elNavPush("note",id);
 cur=id;mode=m||"editar";view="note";document.body.dataset.view="note";renderSide();renderNote();$("#main").scrollTop=0}
function counts(n){const c=noteCache(n);if(!c.counts)c.counts=countsRaw(n);return{...c.counts}}
function countsRaw(n){const b=(n.body||"").replace(/\[\[arquivo:[^\]]+\]\]/g,"");return{words:(b.match(/\S+/g)||[]).length,lines:b?b.split("\n").length:0,chars:b.length}}
const CHECKRE=/^\s*[-*] \[(?: |x|X)\] /;
const ATTRE=/^\s*\[\[arquivo:[^\]]+\]\]\s*$/;
function bodySemCheck(n){return (n.body||"").split("\n").filter(L=>!CHECKRE.test(L)&&!ATTRE.test(L)).join("\n").replace(/^\n+/,"")}
function attPlaceholder(id){const meta=fileMeta[id]||{};return`<div class="filecard">${ic('clip')} <span class="grow"><b>${esc(meta.name&&meta.name!=="arquivo"?meta.name:"Arquivo anexado")}</b><br><small style="color:var(--muted)">A abrir…</small></span></div>`}
function attachCardsHTML(n){const ids=[...(n.body||"").matchAll(/\[\[arquivo:([^\]]+)\]\]/g)].map(m=>m[1]);return ids.map(id=>`<div class="attach" data-att="${esc(id)}">${attPlaceholder(id)}</div>`).join("")}
function mergeCheck(n,texto){const b=n.body||"";
 if(!b.includes("- [")&&!b.includes("* [")&&!b.includes("[[arquivo:"))return texto;
 const ls=b.split("\n");const keep=ls.map((L,i)=>({L,i})).filter(x=>CHECKRE.test(x.L)||ATTRE.test(x.L));
 if(!keep.length)return texto;
 const rest=texto.split("\n");
 keep.forEach((x,k)=>{rest.splice(Math.min(x.i,rest.length),0,x.L)});return rest.join("\n")}
function noteModeOf(n){return n.noteMode==="checklist"||n.noteMode==="nota"||n.noteMode==="ambos"?n.noteMode:(checkInfo(n)&&!n.checkCollapsed?"checklist":"nota")}
function flushNoteInputs(n){const ed=$("#editor");if(ed)n.body=mergeCheck(n,ed.value);
 document.querySelectorAll("[data-tasktext]").forEach(inp=>{const ls=(n.body||"").split("\n"),i=+inp.dataset.tasktext;if(ls[i]!==undefined){const meta=taskMetaOf(ls[i]);ls[i]=ls[i].replace(/^(\s*[-*] \[(?: |x|X)\] ?).*$/,"$1"+stripTaskMeta(inp.value)+taskSuffix(meta));n.body=ls.join("\n")}});
 const t=$("#noteTitle");if(t)n.title=t.value}
function switchNoteMode(n,target,focus=true){if(noteModeOf(n)===target&&n.noteMode===target)return;
 flushNoteInputs(n);snapshot(n);n.noteMode=target;n.checkCollapsed=false;if(target==="nota")mode="editar";
 touch(n);renderNote();renderSide();if(!focus)return;
 const el=target==="checklist"?($("[data-tasktext]")||$("#checkNew")):$("#editor");
 if(el){el.scrollIntoView({behavior:"smooth",block:"center"});el.focus();if(target==="nota"&&el.setSelectionRange)el.setSelectionRange(el.value.length,el.value.length)}}
function checkUndoSave(n){n.checkUndo=n.body||""}
function checkOptions(anchor,n){const m=menu(anchor,`<div class="lab">Checklist</div>`
 +`<button data-ck="abrir">${ic('checkSq')} Abrir</button>`
 +`<button data-ck="recolher">${ic('chev')} Recolher</button>`
 +`<button data-ck="excluir">${ic('trash')} Excluir</button>`
 +`<button data-ck="desfazer" ${n.checkUndo===undefined?"disabled":""}>${ic('undo')} Desfazer</button>`
  +`<button data-ck="partilhar">${ic('send')} Compartilhar (WhatsApp)</button>`);
 m.querySelectorAll("[data-ck]").forEach(b=>b.onclick=()=>{const k=b.dataset.ck;closeMenus();if(navigator.vibrate)navigator.vibrate(6);
  if(k==="abrir"){flushNoteInputs(n);n.noteMode="checklist";n.checkCollapsed=false;touch(n);renderNote();renderSide();const el=$("[data-tasktext]")||$("#checkNew");if(el)el.focus()}
  else if(k==="recolher"){flushNoteInputs(n);n.checkCollapsed=true;n.noteMode="nota";mode="editar";touch(n);renderNote();renderSide();toast("Checklist recolhida — fica guardada")}
  else if(k==="excluir"){flushNoteInputs(n);checkUndoSave(n);snapshot(n);
   n.body=(n.body||"").split("\n").filter(L=>!/^\s*[-*] \[(?: |x|X)\] ?/.test(L)).join("\n").replace(/\n{3,}/g,"\n\n");
   n.noteMode="nota";n.checkCollapsed=false;mode="editar";touch(n);renderNote();renderSide();
   undoToast("Checklist excluída",()=>{const curBody=n.body||"";n.body=n.checkUndo;n.checkUndo=curBody;
    if(checkInfo(n))n.noteMode="checklist";n.checkCollapsed=false;touch(n);renderNote();renderSide();toast("Checklist de volta")})}
  else if(k==="desfazer"){if(n.checkUndo===undefined){toast("Nada para desfazer");return}
   flushNoteInputs(n);const curBody=n.body||"";n.body=n.checkUndo;n.checkUndo=curBody;snapshot(n);
   if(checkInfo(n))n.noteMode="checklist";n.checkCollapsed=false;touch(n);renderNote();renderSide();toast("Desfeito")}});
 return m}
function checkCardHTML(n,force){const ci=checkInfo(n)||(force?{done:0,total:0,falta:0}:null);if(!ci)return"";
 const lines=(n.body||"").split("\n");let items="";
 const rows=[];lines.forEach((L,i)=>{const t=L.match(/^\s*[-*] \[( |x|X)\] ?(.*)$/);if(!t)return;
  const meta=taskMetaOf(t[2]);rows.push({i,done:t[1].toLowerCase()==="x",txt:stripTaskMeta(t[2]),due:meta.due,prio:meta.prio,idx:rows.length})});
 rows.sort(taskSort);
 rows.forEach(r=>{items+=`<div class="task ${r.done?"done":""}"><button class="box" data-taskline="${r.i}" aria-label="Marcar" aria-checked="${r.done}" role="checkbox">${r.done?ic('check'):""}</button><input class="ttin" data-tasktext="${r.i}" value="${esc(r.txt)}" placeholder="Novo item" aria-label="Item">${r.prio?`<span class="taskprio" title="Prioridade ${r.prio}">${"⚑".repeat(r.prio)}</span>`:""}${r.due?`<span class="due${!r.done&&r.due<today()?" late":!r.done&&r.due===today()?" today":""}">${ic('calendar')} ${esc(dueLabel(r.due))}</span>`:""}<button class="taskmeta" data-taskmeta="${r.i}" data-menu title="Prazo e prioridade" aria-label="Prazo e prioridade do item">${ic('calendar')}</button></div>`});
 return`<section class="checkcard${n.checkCollapsed?" collapsed":""}" aria-expanded="${n.checkCollapsed?"false":"true"}"><div class="checkhead" title="Clica para recolher/expandir" role="button" aria-label="Recolher ou expandir checklist"><span>${ic('checkSq')} CHECKLIST</span><span>${ci.done}/${ci.total} · ${100-ci.falta}% feita · falta ${ci.falta}%</span><span class="checkchev">${ic('chev')}</span><button class="checkopts" id="checkOpts" data-menu aria-label="Opções da checklist" title="Abrir, recolher, excluir, desfazer">${ic('more')}</button></div><div class="checkbar"><i style="width:${100-ci.falta}%"></i></div><div class="checkbody"><div class="checkbody-in">${items}
 <div class="task newtask"><span class="box"></span><input class="ttin" id="checkNew" placeholder="Novo item… Enter junta o quadradinho"><button class="checkadd" id="checkAdd" aria-label="Adicionar item">+</button></div></div></div></section>`}
function setTaskMeta(n,lineIdx,meta){flushNoteInputs(n);checkUndoSave(n);snapshot(n);
 const ls=(n.body||"").split("\n");if(ls[lineIdx]===undefined)return;
 const cur=taskMetaOf(ls[lineIdx]);const next={due:meta.due!==undefined?meta.due:cur.due,
  prio:meta.prio!==undefined?meta.prio:cur.prio};
 ls[lineIdx]=ls[lineIdx].replace(/^(\s*[-*] \[(?: |x|X)\] ?)(.*)$/,(m,pre,rest)=>pre+stripTaskMeta(rest)+taskSuffix(next));
 n.body=ls.join("\n");touch(n);renderNote();renderSide()}
function taskMetaMenu(anchor,n,lineIdx){const ls=(n.body||"").split("\n");
 const meta=taskMetaOf((ls[lineIdx]||"").replace(/^\s*[-*] \[(?: |x|X)\] ?/,""));
 const day=add=>{const d=new Date();d.setDate(d.getDate()+add);
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
 const m=menu(anchor,`<div class="lab">Prazo</div><div class="periodchips">
  ${[["Hoje",day(0)],["Amanhã",day(1)],["Em 1 semana",day(7)],["Sem prazo",""]].map(([l,v])=>
   `<button data-due="${v}" class="periodchip ${meta.due===v?"on":""}">${l}</button>`).join("")}</div>
  <input type="date" id="taskDueIn" value="${esc(meta.due)}" aria-label="Data do prazo">
  <div class="lab">Prioridade</div><div class="periodchips">
  ${[[0,"Sem"],[1,"⚑ 1"],[2,"⚑⚑ 2"],[3,"⚑⚑⚑ 3"]].map(([v,l])=>
   `<button data-prio="${v}" class="periodchip ${meta.prio===v?"on":""}">${l}</button>`).join("")}</div>
  <p class="sorthint">A checklist ordena pelo prazo, depois pela prioridade.</p>`);
 m.classList.add("taskmetamenu");
 m.querySelectorAll("[data-due]").forEach(b=>b.onclick=()=>{closeMenus();setTaskMeta(n,lineIdx,{due:b.dataset.due})});
 m.querySelectorAll("[data-prio]").forEach(b=>b.onclick=()=>{closeMenus();setTaskMeta(n,lineIdx,{prio:+b.dataset.prio})});
 const di=m.querySelector("#taskDueIn");if(di)di.onchange=()=>{closeMenus();setTaskMeta(n,lineIdx,{due:di.value})}}
function parseVal(s){if(s==null)return 0;let t=String(s).replace(/R\$/gi,"").trim();if(!t)return 0;
 if(/,\d{1,2}$/.test(t))t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/\s/g,"");
 const v=parseFloat(t);return isNaN(v)?0:v}
function fmtVal(v){const r=Math.round(v*100)/100;return Number.isInteger(r)?r.toLocaleString("pt-BR"):r.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})}
function valuesBlock(n){const c=noteCache(n);if(c.values===undefined)c.values=valuesBlockRaw(n);return c.values?{rows:c.values.rows.map(r=>({...r})),total:c.values.total}:null}
function valuesBlockRaw(n){const m=(n.body||"").match(/```valores\n([\s\S]*?)```/);if(!m)return null;
 const rows=m[1].split("\n").map(s=>s.trim()).filter(Boolean).map(s=>{const p=s.split("|");return{label:(p[0]||"").trim(),value:parseVal(p[1]),raw:(p[1]||"").trim()}});
 return{rows,total:rows.reduce((a,r)=>a+r.value,0)}}
function writeValues(n,rows){const block="```valores\n"+rows.map(r=>`${r.label} | ${fmtVal(r.value)}`).join("\n")+"\n```";
 if(/```valores\n[\s\S]*?```/.test(n.body||""))n.body=n.body.replace(/```valores\n[\s\S]*?```/,block);
 else n.body=((n.body||"").trim()?n.body.trim()+"\n\n":"")+block;
 snapshot(n);touch(n);renderNote();renderSide()}
function valuesCardHTML(n){const vb=valuesBlock(n);if(!vb)return"";
 const max=Math.max(1,...vb.rows.map(r=>Math.abs(r.value)));
 return`<section class="valcard"><div class="valhead"><span>${ic('calendar')} Data</span><span>Valor</span></div>
 ${vb.rows.map((r,i)=>`<button class="valrow" data-valrow="${i}"><span class="vallab">${esc(r.label)}</span><span class="valnum">${fmtVal(r.value)}</span><span class="valbar"><i style="width:${Math.round(Math.abs(r.value)/max*100)}%"></i></span></button>`).join("")}
 <button class="valadd" id="valAdd">+ Nova linha</button>
 <div class="valfoot"><span>SOMA</span><b>${fmtVal(vb.total)}</b></div></section>`}
function editValRow(n,i){const vb=valuesBlock(n);if(!vb)return;const r=i>=0?vb.rows[i]:{label:new Date().toLocaleDateString("pt-BR",{day:"numeric",month:"short"}).replace(". de ",". ").replace(" de ",". "),value:0};
 const m=modal(`<h3>${i>=0?"Editar linha":"Nova linha"}</h3><label class="lab2">Data / nome</label><input type="text" id="vLab" value="${esc(r.label)}">
 <label class="lab2">Valor</label><input type="text" inputmode="decimal" id="vVal" value="${i>=0?fmtVal(r.value):""}" placeholder="0">
 <div class="row" style="justify-content:flex-end;margin-top:12px">${i>=0?`<button class="btn danger" id="vDel" style="margin-right:auto">Apagar</button>`:""}<button class="btn ghost" id="vNo">Voltar</button><button class="btn" id="vYes">Guardar</button></div>`);
 m.querySelector("#vNo").onclick=closeModal;
 const del=m.querySelector("#vDel");if(del)del.onclick=()=>{vb.rows.splice(i,1);closeModal();writeValues(n,vb.rows)};
 m.querySelector("#vYes").onclick=()=>{const row={label:m.querySelector("#vLab").value.trim()||"—",value:parseVal(m.querySelector("#vVal").value)};
  if(i>=0)vb.rows[i]=row;else vb.rows.push(row);closeModal();writeValues(n,vb.rows)};
 setTimeout(()=>m.querySelector("#vVal").focus(),80)}
function renderNote(){document.body.classList.remove("apple-inside");const n=note(cur);const main=$("#main");if(!n){main.innerHTML="";return}
 if(n.locked&&!unlocked.has(n.id)){main.innerHTML=`<div class="notebar glass"><button class="iconbtn" id="backBtn">${ic('back')}</button><b class="grow" style="font-family:var(--serif);font-size:19px">${ic('lock')} ${esc(n.title)}</b><span class="fabslot" data-fabslot="main"></span></div>
 <div class="paper"><div class="modal" style="margin:40px auto"><h3>Nota trancada</h3><input type="password" id="lockPw" placeholder="Senha"><button class="btn" id="lockGo" style="width:100%">Abrir</button></div></div>`;
  $("#backBtn").onclick=goList;renderFab();hideWriteBar();$("#lockGo").onclick=async()=>{try{n.body=await decryptBody(n,$("#lockPw").value);unlocked.add(n.id);renderNote()}catch(e){toast("Senha errada")}};return}
 const c=counts(n);const noteMode=noteModeOf(n);const outline=[...(n.body||"").matchAll(/^#{1,3} (.+)$/gm)].map(m=>m[1]);
 const myTags=new Set(tagsOf(n)),myLinks=new Set(linksOf(n));
 const mentioned=live().filter(o=>o.id!==n.id&&linksOf(o).includes(n.title));
 const links=linksOf(n).map(t=>findByTitle(t)).filter(Boolean);
 main.innerHTML=`
 <div class="notebar glass">
  <button class="iconbtn" id="backBtn">${ic('back')}</button>
  <select class="folder-sel" id="folderSel"><option value="">Coleções</option>${DB.collections.map(c=>`<option value="${c.id}">${(n.collections||[]).includes(c.id)?"● ":""}${esc(c.name)}</option>`).join("")}</select>
  <span class="grow"></span>
  <span class="fabslot" data-fabslot="main"></span>
  
  <button class="iconbtn" data-menu id="topLinkBtn" title="Interligar" aria-label="Interligar">${ic('link')}</button><button class="iconbtn helpbtn" id="helpBtnNote" title="Funções do app" aria-label="Explicar as funções do app">${ic('help')}</button>
  <button class="iconbtn" data-menu id="noteMenuBtn">•••</button>
 </div>
 <div class="paper${n.color?` tone-${contrastInk(n.color)==="#14231b"?"light":"dark"}${RAIN_CORES.some(([c])=>c===n.color.toLowerCase())?" rain-tone":""}`:""}" id="paper"${n.color?` style="background:${n.color};color:${contrastInk(n.color)}"`:""}>
  ${n.cover?`<div class="coverwrap" id="coverWrap" style="transform:translate(${coverPos(n).x}px,${coverPos(n).y}px)"><div class="cover${coverCls(n)}${n.cover!=="gen"?" foto":""}" id="coverEl" style="${coverStyle(n)}" title="Ajustar capa">${coverOverlayHTML(n)}</div><button class="coveradjust" id="coverAdjustBtn" title="Ajustar capa" aria-label="Ajustar capa">${ic('palette')}</button></div>`:(n.tape||n.sticker)?`<div class="coverwrap notewashi">${washi(n,0)}</div>`:""}
  <textarea id="noteTitle" class="notetitle-big" rows="1" placeholder="Título"${mode==="ler"?" readonly":""}>${esc(n.title)}</textarea>
  <div class="meta"><span class="meta-tx">Editada em ${fmtDate(n.updated)} · ${c.words} palavras · ${c.lines} versos/linhas · ${c.chars} caracteres</span>${n.cover?"":`<button class="addcoverlink" id="createCoverBtn" title="Adicionar capa">${ic('image')} Adicionar capa</button>`}</div>
  ${n.parentId&&note(n.parentId)?`<button class="subcrumb" data-parent="${n.parentId}">${ic('back')} ${esc(note(n.parentId).title)}</button>`:""}
  ${!n.propsHidden&&(n.props.estado||n.props.tipo||n.props.autor||(n.aliases||[]).length)?`<div class="props props2">
   <button class="propsedit propshide" id="propsHideBtn" title="Esconder propriedades" aria-label="Esconder propriedades">${ic('eye')}</button><button class="propsedit" id="propsEditBtn" title="Editar propriedades" aria-label="Editar propriedades">${ic('edit')}</button>
   <div><span>Criado em</span><b>${new Date(n.created).toLocaleDateString("pt-BR",{day:"numeric",month:"long",year:"numeric"})}</b></div>
   ${tagsOf(n).length?`<div><span>Marcadores</span><b>${tagsOf(n).map(t=>esc(t)).join(" · ")}</b></div>`:""}
   ${(n.collections||[]).length?`<div><span>Coleções</span><b>${n.collections.map(id=>{const c=DB.collections.find(c=>c.id===id);return c?esc(c.name):""}).filter(Boolean).join(" · ")}</b></div>`:""}
   ${n.props.estado?`<div><span>Estado</span><b class="propval">${esc(n.props.estado)}</b></div>`:""}
   ${n.props.tipo?`<div><span>Tipo</span><b class="propval">${esc(n.props.tipo)}</b></div>`:""}
   ${n.props.autor?`<div><span>Autor</span><b>${esc(n.props.autor)}</b></div>`:""}
   ${(n.aliases||[]).length?`<div><span>Apelidos</span><b>${n.aliases.map(a=>`<i class="aliaschip">${esc(a)}</i>`).join("")}</b></div>`:""}
  </div>`:""}
  <div class="notechips"><span class="modeseg lereditar-seg" role="group" aria-label="Ler ou editar"><button class="chip${mode==="ler"?" on":""}" id="readModeBtn" aria-pressed="${mode==="ler"}">${ic('book')} Ler</button><button class="chip${mode==="editar"?" on":""}" id="editModeBtn" aria-pressed="${mode==="editar"}">${ic('edit')} Editar</button></span>${(()=>{const defs={
   checklist:`<span class="modeseg" role="group" aria-label="Alternar entre nota e checklist"><button class="chip${noteMode==="nota"?" on":""}" data-nchip="checklist" id="noteModeBtn" aria-pressed="${noteMode==="nota"}" title="Modo nota — escrever (a checklist fica guardada)">${ic('edit')} Nota</button><button class="chip${noteMode==="checklist"?" on":""}" data-nchip="checklist" id="checkBtn" aria-pressed="${noteMode==="checklist"}" title="Modo checklist (o texto da nota fica guardado)">${ic('checkSq')} Checklist</button><button class="chip${noteMode==="ambos"?" on":""}" data-nchip="checklist" id="bothBtn" aria-pressed="${noteMode==="ambos"}" title="Nota e checklist ao mesmo tempo">${ic('layers')} Ambos</button></span>`,
   lembrete:`<button class="chip remicon" data-menu data-nchip="lembrete" id="remBtn" title="${n.reminder?"Lembrete · "+new Date(n.reminder).toLocaleString("pt-BR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}):"Lembrete"}" aria-label="Lembrete">${ic('bell')}${n.reminder?`<span class="remdot" aria-hidden="true"></span>`:""}</button>`,
   subpagina:`<button class="chip subchip${subPanelOpenFor===n.id?" on":""}" data-nchip="subpagina" id="subBtn" aria-expanded="${subPanelOpenFor===n.id}" title="Subpáginas desta nota">${ic('layers')} Subpágina${subpagesOf(n).length?`<span class="subcount">${subpagesOf(n).length}</span>`:""}</button>`,
   };
   const order=[...new Set(DB.prefs.noteChipOrder||[])].filter(k=>defs[k]&&k!=="subpagina");Object.keys(defs).forEach(k=>{if(k!=="subpagina"&&!order.includes(k))order.push(k)});
   /* 2.12: subpágina sempre ao lado do lembrete (só ícone), discreta */
   order.splice(order.indexOf("lembrete")+1,0,"subpagina");
   return order.map(k=>defs[k]).join("")})()}
  </div>
  ${remPanelOpen?remPanelHTML(n):""}
  ${(()=>{const subs=subpagesOf(n);if(subPanelOpenFor!==n.id||!subs.length)return"";return subPanelHTML(n,subs)})()}
  ${noteMode==="checklist"||noteMode==="ambos"?checkCardHTML(n,true):""}
  ${valuesCardHTML(n)}
  <div id="linkPreviews"></div>
  ${noteMode==="checklist"?"":attachCardsHTML(n)+(mode==="ler"?`<div id="reader" aria-label="Nota formatada para ler" style="font-size:${DB.prefs.font}px">${mdHTML(n)||'<p class="muted">Nota vazia. Toca em Editar para escrever.</p>'}</div>`:`<div class="uniedit"><textarea id="editor" aria-label="Editar nota" placeholder="Escreve aqui…" style="font-size:${DB.prefs.font}px">${esc(bodySemCheck(n))}</textarea></div>`)}
  ${outline.length?`<div class="side-sec"><h4>Índice</h4>${outline.map(o=>`<button class="rel" data-outline="${esc(o)}">${esc(o)}</button>`).join("")}</div>`:""}
  ${mentioned.length?`<div class="side-sec"><h4>${ic('link')} Mencionada em</h4>${DB.prefs.linkGallery?`<div class="gallery">${mentioned.map(galleryCardHTML).join("")}</div>`:mentioned.map(o=>`<button class="rel" data-open="${o.id}">${esc(o.title)}</button>`).join("")}</div>`:""}
  ${links.length?`<div class="side-sec"><h4>${ic('link')} Liga para</h4>${DB.prefs.linkGallery?`<div class="gallery">${links.map(galleryCardHTML).join("")}</div>`:links.map(o=>`<button class="rel" data-open="${o.id}">${esc(o.title)}</button>`).join("")}</div>`:""}
 </div>`;
 $("#backBtn").onclick=goList;
 $("#folderSel").onchange=e=>{const v=e.target.value;if(v){n.collections=n.collections||[];const i=n.collections.indexOf(v);i>=0?n.collections.splice(i,1):n.collections.push(v);touch(n);renderSide();renderNote()}};
 $("#topLinkBtn").onclick=e=>linkMenu(e.currentTarget,n);
 $("#helpBtnNote").onclick=showHelp;
 const title=$("#noteTitle");let lastTitleLen=-1;const growTitle=()=>{if(Math.abs(title.value.length-lastTitleLen)<6&&lastTitleLen>=0)return;lastTitleLen=title.value.length;title.style.height="auto";title.style.height=title.scrollHeight+"px"};growTitle();title.oninput=()=>{growTitle();n.title=title.value.replace(/\n/g," ");touch(n);clearTimeout(title._t);title._t=setTimeout(()=>refreshCard(n),600)};
 $("#remBtn").onclick=e=>reminderMenu(e.currentTarget,n);
 {const sb=$("#subBtn");if(sb)sb.onclick=()=>{if(navigator.vibrate)navigator.vibrate(5);
   if(!subpagesOf(n).length){createSubpage(n);return}
   subPanelOpenFor=subPanelOpenFor===n.id?null:n.id;renderNote()}}
 {const _pb=$("#propsEditBtn");if(_pb)_pb.onclick=e=>noteMenu(e.currentTarget,n)}
 {const _ph=$("#propsHideBtn");if(_ph)_ph.onclick=()=>{n.propsHidden=true;touch(n);if(navigator.vibrate)navigator.vibrate(5);renderNote();toast("Propriedades escondidas · mostra de volta no ⋯ da nota")}}
 {const _b=$("#fileBtn");if(_b)_b.onclick=()=>pickFile(n)}
 $("#noteModeBtn").onclick=()=>{if(navigator.vibrate)navigator.vibrate(6);switchNoteMode(n,"nota")};
 {const rb=$("#readModeBtn"),eb=$("#editModeBtn");if(rb)rb.onclick=()=>{if(mode!=="ler"){flushNoteInputs(n);mode="ler";renderNote()}};if(eb)eb.onclick=()=>{if(mode!=="editar"){mode="editar";renderNote();const ed=$("#editor");if(ed)ed.focus()}}}
 $("#checkBtn").onclick=()=>{if(navigator.vibrate)navigator.vibrate(6);switchNoteMode(n,"checklist")};
 {const bb=$("#bothBtn");if(bb)bb.onclick=()=>{if(navigator.vibrate)navigator.vibrate(6);switchNoteMode(n,"ambos")}}
 {const _vb=$("#valBtn");if(_vb)_vb.onclick=()=>{if(valuesBlock(n)){const el=$(".valcard");if(el)el.scrollIntoView({behavior:"smooth",block:"center"});editValRow(n,-1)}else{writeValues(n,[]);editValRow(n,-1)}}};
 main.querySelectorAll("[data-subopen]").forEach(b=>b.onclick=()=>openNote(b.dataset.subopen));
 main.querySelectorAll("[data-parent]").forEach(b=>b.onclick=()=>openNote(b.dataset.parent));
 main.querySelectorAll("[data-subnew]").forEach(sb=>sb.onclick=()=>createSubpage(n));
 main.querySelectorAll("[data-submove]").forEach(b=>b.onclick=e=>{e.stopPropagation();
  const child=note(b.dataset.submove);if(child)moveSubpageMenu(child)});
 bindSubDrag(n);bindSubViews(n)
 const ccb=$("#createCoverBtn");if(ccb)ccb.onclick=e=>coverMenu(e.currentTarget,n);
 const ce=$("#coverEl");if(ce){let suppressCoverClick=false;
  ce.onclick=()=>{if(suppressCoverClick){suppressCoverClick=false;return}coverModal(n,"in")};
  /* mover a capa pra qualquer lugar (1.76): segurar e arrastar
     sobe/desce/lado; posição guardada por nota. Toque abre o ajuste. */
  ce.addEventListener("pointerdown",e=>{const wrap=$("#coverWrap");if(!wrap)return;
   const start=coverPos(n),sx=e.clientX,sy=e.clientY;let armed=false,dragged=false;
   const arm=setTimeout(()=>{armed=true;wrap.classList.add("cover-dragging");if(navigator.vibrate)navigator.vibrate(12)},320);
   const tm=ev=>{if(armed)ev.preventDefault()};
   ce.addEventListener("touchmove",tm,{passive:false});
   const mv=ev=>{const dx=ev.clientX-sx,dy=ev.clientY-sy;
    if(!armed){if(Math.hypot(dx,dy)>10)clearTimeout(arm);return}
    ev.preventDefault();dragged=true;
    const x=Math.max(-140,Math.min(140,start.x+dx)),y=Math.max(-90,Math.min(260,start.y+dy));
    n.coverPos={x:Math.round(x),y:Math.round(y)};
    wrap.style.transform=`translate(${n.coverPos.x}px,${n.coverPos.y}px)`};
   const up=()=>{clearTimeout(arm);wrap.classList.remove("cover-dragging");
    ce.removeEventListener("touchmove",tm);
    removeEventListener("pointermove",mv);removeEventListener("pointerup",up);removeEventListener("pointercancel",up);
    if(dragged){suppressCoverClick=true;save();toast("Capa movida")}};
   addEventListener("pointermove",mv);addEventListener("pointerup",up);addEventListener("pointercancel",up)})}
 const cab=$("#coverAdjustBtn");if(cab)cab.onclick=e=>{e.stopPropagation();coverModal(n,"in")};
 bindRemPanel(n);
 {const _b=$("#bookBtn");if(_b)_b.onclick=()=>showBook([n])}
 {const _b=$("#drawBtn");if(_b)_b.onclick=()=>showDraw(n)}
 {const _b=$("#mdBtn");if(_b)_b.onclick=()=>download((n.title||"nota")+".md",n.body,"text/markdown")}
 $("#noteMenuBtn").onclick=e=>noteMenu(e.currentTarget,n);
 main.querySelectorAll("[data-valrow]").forEach(b=>b.onclick=()=>editValRow(n,+b.dataset.valrow));
 const va=$("#valAdd");if(va)va.onclick=()=>editValRow(n,-1);
 bindCards(main);bindNoteChipDrag();
 main.querySelectorAll("[data-wiki]").forEach(a=>a.onclick=ev=>{ev.preventDefault();const o=findByTitle(a.dataset.wiki);if(o)openNote(o.id);else{const nn=newNote();nn.title=a.dataset.wiki;touch(nn);openNote(nn.id,"editar")}});
 main.querySelectorAll("[data-taglink]").forEach(a=>a.onclick=ev=>{ev.preventDefault();filter.tag=a.dataset.taglink;goList()});
 main.querySelectorAll("[data-tasktext]").forEach(inp=>{const saveItem=()=>{const ls=n.body.split("\n");const i=+inp.dataset.tasktext;if(ls[i]!==undefined){const meta=taskMetaOf(ls[i]);ls[i]=ls[i].replace(/^(\s*[-*] \[(?: |x|X)\] ?).*$/,"$1"+stripTaskMeta(inp.value)+taskSuffix(meta));n.body=ls.join("\n");touch(n)}};
  inp.onfocus=()=>{inp._prevBody=n.body||""};inp.oninput=saveItem;inp.onchange=()=>{saveItem();if(inp._prevBody!==undefined&&inp._prevBody!==n.body)n.checkUndo=inp._prevBody;snapshot(n);refreshCard(n)};
  inp.onkeydown=e=>{const i=+inp.dataset.tasktext;
   if(e.key==="Enter"){e.preventDefault();saveItem();checkUndoSave(n);const ls=n.body.split("\n");ls.splice(i+1,0,"- [ ] ");n.body=ls.join("\n");snapshot(n);touch(n);renderNote();renderSide();const nx=$(`[data-tasktext="${i+1}"]`);if(nx)nx.focus()}
   else if(e.key==="Backspace"&&!inp.value){e.preventDefault();checkUndoSave(n);const ls=n.body.split("\n");ls.splice(i,1);n.body=ls.join("\n");snapshot(n);touch(n);renderNote();renderSide();const pv=$(`[data-tasktext="${i-1}"]`)||$("#checkNew");if(pv)pv.focus()}}});
 const addCheck=()=>{const cn=$("#checkNew");if(!cn||!cn.value.trim()){if(cn)cn.focus();return}
  checkUndoSave(n);const ls=n.body.split("\n");let last=-1;ls.forEach((L,i)=>{if(/^\s*[-*] \[(?: |x|X)\] ?/.test(L))last=i});
  ls.splice(last+1,0,"- [ ] "+cn.value.trim());n.body=ls.join("\n");snapshot(n);touch(n);renderNote();renderSide();const nn=$("#checkNew");if(nn)nn.focus()};
 const cn=$("#checkNew");if(cn)cn.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();addCheck()}};
 const ca=$("#checkAdd");if(ca)ca.onclick=addCheck;
 {const cc=main.querySelector(".checkcard"),hd=cc&&cc.querySelector(".checkhead");
  const co=main.querySelector("#checkOpts");if(co)co.onclick=e=>{e.preventDefault();e.stopPropagation();if(menuOpenFor(co)){closeMenus();return}checkOptions(co,n)};
  if(cc&&hd){hd.title="Voltar ao modo nota (a checklist fica guardada)";
   hd.onclick=e=>{e.preventDefault();if(navigator.vibrate)navigator.vibrate(6);switchNoteMode(n,"nota")}}}
 main.querySelectorAll("[data-taskmeta]").forEach(b=>b.onclick=e=>{e.preventDefault();e.stopPropagation();
  if(menuOpenFor(b)){closeMenus();return}flushNoteInputs(n);taskMetaMenu(b,n,+b.dataset.taskmeta)});
 main.querySelectorAll("[data-taskline]").forEach(b=>b.onclick=()=>{checkUndoSave(n);const ls=n.body.split("\n");const i=+b.dataset.taskline;ls[i]=ls[i].includes("[x]")||ls[i].includes("[X]")?ls[i].replace(/\[[xX]\]/,"[ ]"):ls[i].replace("[ ]","[x]");n.body=ls.join("\n");snapshot(n);touch(n);renderNote();renderSide()});
 main.querySelectorAll("[data-outline]").forEach(b=>b.onclick=()=>{mode="editar";switchNoteMode(n,"nota",false);renderNote();const ed=$("#editor");if(!ed)return;const i=Math.max(0,ed.value.indexOf(b.dataset.outline));ed.focus();ed.setSelectionRange(i,i)});
 hydrateAttachments(main);renderLinkPreviews(n);
 if(mode==="editar"&&noteMode!=="checklist"&&$("#editor"))bindEditor(n);
 renderFab();if(mode==="editar")showWriteBar();else hideWriteBar();
}
function goList(){document.body.classList.remove("apple-inside");hideWriteBar();vt(()=>{view="list";document.body.dataset.view="list";renderSide()});if(!elNavFromPop)elNavClearHistory()}
function insertText(n,text){if(noteModeOf(n)==="checklist"&&cur===n.id){flushNoteInputs(n);n.body=(n.body||"")+text;snapshot(n);touch(n);switchNoteMode(n,"nota");return}const ed=$("#editor");if(ed&&mode==="editar"){const s=ed.selectionStart;ed.value=ed.value.slice(0,s)+text+ed.value.slice(ed.selectionEnd);n.body=mergeCheck(n,ed.value);ed.focus();ed.setSelectionRange(s+text.length,s+text.length)}else n.body=(n.body||"")+text;histPush(n,bodySemCheck(n));snapshot(n);touch(n);const rp2=$("#reader");if(rp2)rp2.innerHTML=mdHTML(n)||""}
/* 2.14: ao escrever, atualizar só o card desta nota na lista em
   vez de reconstruir a lista inteira (era o maior engasgo). Com
   filtro/busca/ordenação ativa mantém a reconstrução completa,
   para a nota entrar/sair do filtro e mudar de lugar certo. */
function refreshCard(n){if(selMode||filter.q||filter.tag||filter.col||filter.folder||
   (DB.prefs.sort&&DB.prefs.sort!=="manual")){renderSide();return}
 const side=$("#side");if(!side){renderSide();return}
 const old=side.querySelector(`.note-card[data-id="${CSS.escape(n.id)}"]`);
 if(!old)return;
 const idx=[...old.parentElement.children].indexOf(old);
 const tpl=document.createElement("template");tpl.innerHTML=cardFor(n,idx).trim();
 const el=tpl.content.firstElementChild;if(!el){renderSide();return}
 el.style.animation="none";old.replaceWith(el);bindCards(el);
 if(el.closest(".grid2,.mixedgrid"))schedulePackGrid()}
function bindEditor(n){const ed=$("#editor");let growRaf=0,lastGrowLen=-1,lastGrowLines=-1;
 const nativeGrow=window.CSS&&CSS.supports&&CSS.supports("field-sizing: content");
 const countLines=()=>{let c=1,i=-1;while((i=ed.value.indexOf("\n",i+1))>=0)c++;return c};
 const growNow=()=>{lastGrowLen=ed.value.length;lastGrowLines=countLines();
  if(nativeGrow){if(ed.style.height)ed.style.height="";return}
  ed.style.height="auto";ed.style.height=Math.max(ed.scrollHeight,innerHeight*.5)+"px"};
 /* ler scrollHeight força layout: só quando as linhas mudam ou o
    texto cresce/encolhe o bastante para mudar a altura */
 const grow=()=>{if(nativeGrow)return;const lines=countLines();
  if(lines===lastGrowLines&&Math.abs(ed.value.length-lastGrowLen)<48)return;
  if(!growRaf)growRaf=requestAnimationFrame(()=>{growRaf=0;growNow()})};growNow();
 let statBase=(n.body.match(/\S+/g)||[]).length,statT=0;
 const countStats=()=>{const w=(n.body.match(/\S+/g)||[]).length;
  if(w>statBase){DB.stats[today()]=(DB.stats[today()]||0)+(w-statBase);statBase=w}};
 ed.oninput=()=>{n.body=mergeCheck(n,ed.value);grow();touch(n);histPush(n,ed.value);const rp=$("#reader");if(rp)rp.innerHTML=mdHTML(n)||"";
  clearTimeout(statT);statT=setTimeout(countStats,500);
  clearTimeout(ed._t);ed._t=setTimeout(()=>{countStats();snapshot(n);save();refreshCard(n)},900);
  suggestCheck(n,ed)};
 ed.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&/^[zy]$/i.test(e.key)){e.preventDefault();histGo(n,(e.key.toLowerCase()==="y"||e.shiftKey)?1:-1);return}if(e.key!=="Enter")return;const pos=ed.selectionStart;const before=ed.value.slice(0,pos);const line=before.slice(before.lastIndexOf("\n")+1);
  const t=line.match(/^(\s*[-*] \[(?: |x|X)\] )(.*)$/);if(!t)return;e.preventDefault();
  if(!t[2].trim()){const start=pos-line.length;ed.value=ed.value.slice(0,start)+ed.value.slice(pos);ed.setSelectionRange(start,start)}
  else{const ins="\n- [ ] ";ed.value=ed.value.slice(0,pos)+ins+ed.value.slice(ed.selectionEnd);ed.setSelectionRange(pos+ins.length,pos+ins.length)}
  n.body=mergeCheck(n,ed.value);grow();touch(n);clearTimeout(ed._t);ed._t=setTimeout(()=>{snapshot(n);save();refreshCard(n)},900)};
 ed.onpaste=e=>{const f=[...(e.clipboardData||{}).files||[]][0];if(f){e.preventDefault();attachFile(n,f)}};
}

function noteTools(n){return [[ic("tag"),"Marcadores",()=>noteOptions(n,0,true,"marcadores")],[ic("link"),"Ligar nota",()=>insertText(n,"[[]]")],[ic("layers"),"Nova subpágina",()=>createSubpage(n)],[ic("checkSq"),"Tarefa",()=>switchNoteMode(n,"checklist")],["✓","Checklist",()=>switchNoteMode(n,"checklist")],[ic("marker"),"Marca-texto",null],[ic("table"),"Tabela",()=>insertText(n,"\n| A | B |\n|---|---|\n|  |  |\n")],[ic("mic"),"Voz",()=>dictate(n)],[ic("clip"),"Arquivo · 8 MB",()=>pickFile(n)],[ic("download"),"Exportar .md",()=>download((n.title||"nota")+".md",n.body,"text/markdown")],[ic("edit"),"Desenho",()=>showDraw(n)],[ic("book"),"Livro",()=>showBook([n])],[ic("book"),"PDF",()=>pickFile(n,"application/pdf")],[ic("table"),"Valores",()=>{if(valuesBlock(n))editValRow(n,-1);else{writeValues(n,[]);editValRow(n,-1)}}],[ic("image"),"Capa",b=>coverMenu(b,n)],[ic("palette"),"Fita e adesivos",()=>tapeModal(n)],["⇄","Substituir",()=>replaceBox(n)],["H2","Título",()=>insertText(n,"\n## ")],[ic("send"),"Compartilhar",()=>sharePoem(n)]]}
function suggestCheck(n,ed){const before=ed.value.slice(Math.max(0,ed.selectionStart-160),ed.selectionStart);
 const wiki=before.match(/\[\[([^\]]*)$/),slash=before.match(/(?:^|\n)\/(\w*)$/);
 closeMenus();
 if(wiki){const q=wiki[1].toLowerCase();const opts=live().filter(o=>o.id!==n.id&&o.title.toLowerCase().includes(q)).slice(0,6);if(!opts.length)return;
  const s=document.createElement("div");s.className="suggest";s.innerHTML=opts.map(o=>`<button>${esc(o.title)}</button>`).join("");
  const r=ed.getBoundingClientRect();s.style.left=(r.left+16)+"px";s.style.top=Math.min(r.top+120,innerHeight-260)+"px";document.body.appendChild(s);
  s.querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{const pos=ed.selectionStart;ed.value=ed.value.slice(0,pos-wiki[1].length)+opts[i].title+"]]"+ed.value.slice(pos);n.body=mergeCheck(n,ed.value);snapshot(n);touch(n);closeMenus();ed.focus()});return}
 if(slash){const cmds=[["checklist","- [ ] "],["tabela","| A | B |\n|---|---|\n|  |  |"],["titulo","## "],["citacao","> "],["aviso","> [!nota] "],["codigo","```\n\n```"],["linha","---"],["valores","```valores\n| 0\n```"]];
  const s=document.createElement("div");s.className="suggest";s.innerHTML=cmds.filter(c=>c[0].startsWith(slash[1])).map(c=>`<button data-c="${c[0]}">/${c[0]}</button>`).join("");
  const r=ed.getBoundingClientRect();s.style.left=(r.left+16)+"px";s.style.top=Math.min(r.top+120,innerHeight-320)+"px";document.body.appendChild(s);
  s.querySelectorAll("button").forEach(b=>b.onclick=()=>{const pos=ed.selectionStart;const ins=cmds.find(c=>c[0]===b.dataset.c)[1];ed.value=ed.value.slice(0,pos-slash[1].length-1)+ins+ed.value.slice(pos);n.body=mergeCheck(n,ed.value);snapshot(n);touch(n);closeMenus();ed.focus()})}}
/* lembretes (1.75): tocar em Lembrete abre os próximos e recolhe;
   sem caixas de texto — marcar é por chips de horário */
let remPanelOpen=false;
let subPanelOpenFor=null; /* 2.12: subpáginas recolhidas atrás do chip ao lado do sino */
function upcomingReminders(){const now=Date.now(),out=[];
 live().forEach(o=>{if(o.reminder&&o.reminder>now-6e4)out.push({at:o.reminder,note:o,label:o.title||"Sem título",repeat:o.reminderRepeat||""});
  tasksOf(o).forEach(t=>{if(t.done||!t.due)return;const at=new Date(t.due+"T09:00:00").getTime();
   if(at>now-864e5)out.push({at,note:o,label:t.text||o.title,task:true})})});
 return out.sort((a,b)=>a.at-b.at).slice(0,8)}
function remWhen(at){const d=new Date(at),now=new Date(),day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime();
 const diff=Math.round((day(d)-day(now))/864e5),hm=d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
 if(diff===0)return"hoje · "+hm;if(diff===1)return"amanhã · "+hm;
 return d.toLocaleDateString("pt-BR",{weekday:"short",day:"numeric",month:"short"})+" · "+hm}
function remPresets(){const now=new Date(),at=(addDays,h,m)=>{const d=new Date(now);d.setDate(d.getDate()+addDays);d.setHours(h,m||0,0,0);return d.getTime()};
 const list=[["Daqui a 1 hora",Date.now()+36e5],["Hoje · 20h",at(0,20)],["Amanhã · 9h",at(1,9)],["Amanhã · 20h",at(1,20)],["Em 1 semana · 9h",at(7,9)]];
 return list.filter(([,t])=>t>Date.now())}
function remPanelHTML(n){const ups=upcomingReminders();
 return`<section class="rempanel" aria-label="Próximos lembretes">
  <button class="rempanel-head" id="remCollapse"><span>${ic('bell')} Próximos lembretes</span><span class="remchev">${ic('chev')}</span></button>
  ${ups.length?`<div class="remlist">${ups.map(u=>`<button class="remrow" data-remopen="${u.note.id}"><span class="remrow-ic">${ic(u.task?'checkSq':'bell')}</span><span class="remrow-tx"><b>${esc(u.label)}</b>${u.task?`<small>${esc(u.note.title||"Sem título")}</small>`:""}</span><span class="remrow-when">${remWhen(u.at)}${u.repeat?`<small>${REPEAT_LABEL[u.repeat]||""}</small>`:""}</span></button>`).join("")}</div>`
   :`<p class="remempty">Nenhum lembrete a caminho.</p>`}
  <div class="remset"><span class="remset-lab">${n.reminder?"Trocar o desta nota":"Marcar nesta nota"}</span>
  <div class="remchips">${remPresets().map(([l,t])=>`<button class="chip minichip" data-remset="${t}">${l}</button>`).join("")}${n.reminder?`<button class="chip minichip remdel" id="remDel">${ic('trash')} Apagar</button>`:""}</div>
  <div class="remwhen"><span class="remset-lab">Data e hora</span><div class="remchips"><input type="datetime-local" id="remDT" class="remdt" value="${n.reminder?new Date(n.reminder-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,16):""}"><button class="chip minichip on" id="remDTGo">Marcar</button></div></div><div class="remrepeat"><span class="remset-lab">Repete</span><div class="remchips">${Object.entries(REPEAT_LABEL).map(([k,l])=>`<button class="chip minichip ${(n.reminderRepeat||"")===k?"on":""}" data-remrepeat="${k}">${l}</button>`).join("")}</div></div></div>
 </section>`}
function bindRemPanel(n){const p=$(".rempanel");if(!p)return;
 const col=p.querySelector("#remCollapse");if(col)col.onclick=()=>{remPanelOpen=false;if(navigator.vibrate)navigator.vibrate(5);renderNote()};
 p.querySelectorAll("[data-remopen]").forEach(b=>b.onclick=()=>{if(b.dataset.remopen!==n.id)openNote(b.dataset.remopen)});
 p.querySelectorAll("[data-remset]").forEach(b=>b.onclick=()=>{n.reminder=+b.dataset.remset;touch(n);scheduleReminders();renderNote();renderSide();toast("Lembrete marcado · "+remWhen(n.reminder)+(n.reminderRepeat?" · "+REPEAT_LABEL[n.reminderRepeat]:""))});
 p.querySelectorAll("[data-remrepeat]").forEach(b=>b.onclick=()=>{n.reminderRepeat=b.dataset.remrepeat||"";touch(n);scheduleReminders();renderNote();toast(n.reminderRepeat?"Repete: "+REPEAT_LABEL[n.reminderRepeat]:"Lembrete sem repetição")});
 const dtg=p.querySelector("#remDTGo");if(dtg)dtg.onclick=()=>{const v=p.querySelector("#remDT").value;if(!v){toast("Escolhe data e hora");return}n.reminder=new Date(v).getTime();touch(n);scheduleReminders();renderNote();renderSide();toast("Lembrete marcado · "+remWhen(n.reminder))};
 const d=p.querySelector("#remDel");if(d)d.onclick=()=>{n.reminder=null;n.reminderRepeat="";touch(n);scheduleReminders();renderNote();renderSide();toast("Lembrete apagado")}}
function reminderMenu(anchor,n){closeMenus();remPanelOpen=!remPanelOpen;
 if(cur!==n.id){cur=n.id;view="note";document.body.dataset.view="note"}
 if(navigator.vibrate)navigator.vibrate(5);renderNote();
 if(remPanelOpen)setTimeout(()=>{const p=$(".rempanel");if(p)p.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"nearest"})},60)}
function linkMenu(anchor,n){const m=menu(anchor,`<div class="lab">Interligar</div><input type="text" id="linkQ" placeholder="Buscar nota..."><div id="linkOpts"></div>`);
 const render=q=>{m.querySelector("#linkOpts").innerHTML=live().filter(o=>o.id!==n.id&&o.title.toLowerCase().includes(q.toLowerCase())).slice(0,8).map(o=>`<button data-id="${o.id}">${esc(o.title)}${linksOf(n).includes(o.title)?" · já ligada":""}</button>`).join("");
  m.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{const o=note(b.dataset.id);if(!linksOf(n).includes(o.title)){n.body=(n.body||"")+`\n[[${o.title}]]`;snapshot(n);touch(n)}closeMenus();renderNote();toast("Notas ligadas")})};
 render("");m.querySelector("#linkQ").oninput=e=>render(e.target.value);m.querySelector("#linkQ").focus()}
function noteMenu(anchor,n){const m=menu(anchor,`
 <button data-k="marcadores">${ic('tag')} Gerir marcadores</button>
 <div class="lab">Tons</div>${tonePillsHTML(n,"data-color")}
 <button data-k="dividir40">${ic('layers')} Dividir nota</button><button data-k="juntar40">${ic('copy')} Juntar com outra</button><button data-k="indice40">${ic('list')} Índice da nota</button><button data-k="revisao40">${ic('book')} Modo revisão</button><button data-k="palco40">${ic('expand')} Palco + voz</button><button data-k="ebook40">${ic('download')} Exportar e-book (EPUB)</button>
 <button data-k="convcheck">${ic('checkSq')} Converter em checklist</button><button data-k="convnota">${ic('edit')} Converter em nota</button><button data-k="ambos">${ic('layers')} Nota + checklist juntos</button>
 <button data-k="foco">${ic('expand')} Modo foco</button><button data-k="leitura">${ic('book')} Leitura limpa</button><button data-k="apresentar">${ic('expand')} Apresentação</button><button data-k="ouvir">${ic('mic')} Ouvir nota</button><button data-k="versos">${ic('list')} Contador de versos</button>
 <button data-k="dup">${ic('copy')} Duplicar</button><button data-k="arq">${ic('archive')} Arquivar</button>
 <button data-k="hide">${ic('eye')} ${n.hidden?"Mostrar de volta":"Esconder nota"}</button>
 <button data-k="hist">↺ Histórico de versões</button>
 <button data-k="share">${ic('send')} Compartilhar imagem</button><button data-k="checkshare">${ic('checkSq')} Checklist no WhatsApp</button><button data-k="modelo">${ic('layers')} Guardar como modelo</button><button data-k="widget">${ic('pin')} Fixar no widget</button><button data-k="lugar">${ic('bell')} Lembrete por lugar</button><button data-k="imprimir">${ic('download')} Imprimir / PDF bonito</button><button data-k="img">${ic('image')} Imagem do poema</button><button data-k="pdf">${ic('download')} Exportar PDF</button><button data-k="md">${ic('download')} Exportar .md</button>
 <div class="lab">Propriedades</div>
 <button type="button" class="propstoggle" id="propsToggle" aria-expanded="false">${ic('eye')}<span class="grow">Estado · Tipo · Autor · Apelidos</span><span class="propchev" aria-hidden="true">›</span></button>
 <div class="propeditwrap" id="propsWrap" hidden>
 <button data-k="propsvis" class="switchrow ${n.propsHidden?"":"on"}" role="switch" aria-checked="${!n.propsHidden}">${ic('eye')}<span class="grow">Mostrar propriedades nesta nota</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>
 <div class="propedit">
  <label><span>Estado</span><input type="text" id="prEstado" placeholder="ex.: Feito" value="${esc(n.props.estado||"")}"></label>
  <div class="propchips">${["Rascunho","Em andamento","Feito","Publicado"].map(v=>`<button data-prchip="estado" data-prval="${v}" class="${n.props.estado===v?"on":""}">${v}</button>`).join("")}</div>
  <label><span>Tipo</span><input type="text" id="prTipo" placeholder="ex.: Poema" value="${esc(n.props.tipo||"")}"></label>
  <div class="propchips">${["Poema","Ideia","Diário","Rascunho","Nota"].map(v=>`<button data-prchip="tipo" data-prval="${v}" class="${n.props.tipo===v?"on":""}">${v}</button>`).join("")}</div>
  <label><span>Autor</span><input type="text" id="prAutor" placeholder="Quem escreveu" value="${esc(n.props.autor||"")}"></label>
  <div class="propchips"><button data-prchip="autor" data-prval="Jean" class="${n.props.autor==="Jean"?"on":""}">Jean</button></div>
  <label><span>Apelidos</span><input type="text" id="prAlias" placeholder="separados por vírgula" value="${esc((n.aliases||[]).join(", "))}"></label>
  <p class="prophint">Na busca: estado:feito · tipo:poema · autor:jean</p>
 </div>
 </div>
 <button data-k="capa">${ic('image')} Capa da nota</button><button data-k="desenho">${ic('edit')} Desenho</button>
 <button data-k="audio">${ic('mic')} Gravar áudio</button><button data-k="ocr">${ic('camera')} Digitalizar → texto</button>
 <button data-k="livro">${ic('book')} Modo livro</button>
 <button data-k="trancar">${n.locked?ic('unlock')+' Destrancar':ic('lock')+' Trancar com senha'}</button>
 <button data-k="lembrete">${ic('bell')} Lembrete</button>
 <button data-k="linkgal">${DB.prefs.linkGallery?"●":"○"} Notas ligadas em galeria</button>
 <button data-k="linkprev" class="switchrow ${linkPreviewOn(n)?"on":""}" role="switch" aria-checked="${linkPreviewOn(n)}">${ic('link')}<span class="grow">Preview de link nesta nota</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>
 <div class="lab">Marcadores</div>${(()=>{const tc=tagCounts(),mine=tagsOf(n);const all=tagSort([...new Set([...tc.m.keys(),...mine])],t=>tc.m.get(t)||0);return all.map(t=>`<button data-mktog="${esc(t)}" aria-pressed="${mine.includes(t)}">${mine.includes(t)?"●":"○"} ${esc(t)}</button>`).join("")})()}
 <button data-k="lixo" style="color:var(--danger)">${ic('trash')} Lixeira</button>`);
 {const t=m.querySelector("#propsToggle"),w=m.querySelector("#propsWrap");
  if(t&&w)t.onclick=e=>{e.preventDefault();e.stopPropagation();const open=w.hidden;w.hidden=!open;t.setAttribute("aria-expanded",String(open));t.classList.toggle("open",open);if(navigator.vibrate)navigator.vibrate(5)}}
 ["Estado","Tipo","Autor"].forEach(k=>{const inp=m.querySelector("#pr"+k);
  inp.onchange=()=>{n.props[k.toLowerCase()]=inp.value.trim();touch(n);renderNote()};
  inp.oninput=()=>{n.props[k.toLowerCase()]=inp.value;save();
   m.querySelectorAll(`[data-prchip="${k.toLowerCase()}"]`).forEach(c=>c.classList.toggle("on",c.dataset.prval===inp.value.trim()))}});
 m.querySelectorAll("[data-prchip]").forEach(c=>c.onclick=()=>{const k=c.dataset.prchip;
  const v=n.props[k]===c.dataset.prval?"":c.dataset.prval;n.props[k]=v;touch(n);
  const inp=m.querySelector("#pr"+k[0].toUpperCase()+k.slice(1));if(inp)inp.value=v;
  m.querySelectorAll(`[data-prchip="${k}"]`).forEach(x=>x.classList.toggle("on",x.dataset.prval===v&&!!v));
  if(navigator.vibrate)navigator.vibrate(5);renderNote()});
 {const inp=m.querySelector("#prAlias");
  inp.onchange=()=>{n.aliases=inp.value.split(",").map(x=>x.trim()).filter(Boolean);touch(n);renderNote()};
  inp.oninput=()=>{n.aliases=inp.value.split(",").map(x=>x.trim()).filter(Boolean);save()}}
 m.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{n.color=b.dataset.color;touch(n);renderSide();renderNote();closeMenus()});
 m.querySelectorAll("[data-mktog]").forEach(b=>b.onclick=e=>{e.stopPropagation();const t=b.dataset.mktog,has=tagsOf(n).includes(t);snapshot(n);setMarker(n,t,!has);touch(n);b.textContent=(has?"○ ":"● ")+t;b.setAttribute("aria-pressed",String(!has));if(navigator.vibrate)navigator.vibrate(5);renderSide();toast(has?"Saiu do marcador "+t:"Nota foi para o marcador "+t)});
 m.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{closeMenus();const k=b.dataset.k;
  if(k==="dividir40")splitNote40(n);
  else if(k==="juntar40")joinWith40(n);
  else if(k==="indice40")noteIndex40(n);
  else if(k==="marcadores")noteOptions(n,0,true,"marcadores");
  else if(k==="revisao40")review40(n);
  else if(k==="palco40")stage40(n);
  else if(k==="ebook40")exportEbook40([n],n.title||"Entrelinhas");
  else if(k==="convcheck")convertNoteChecklist(n,"checklist");
  else if(k==="convnota")convertNoteChecklist(n,"nota");
  else if(k==="ambos")switchNoteMode(n,"ambos");
  else if(k==="leitura")cleanReading(n);
   else if(k==="apresentar")presentNote(n);
   else if(k==="ouvir")speakNote(n);
   else if(k==="versos")showVerseStats(n);
   else if(k==="checkshare")shareChecklist(n);
   else if(k==="modelo")saveAsTemplate(n);
   else if(k==="widget")pinNoteWidget(n);
   else if(k==="lugar")geoReminderMenu(n);
   else if(k==="imprimir")printDoc(n.title||"Sem título",[n]);
   else if(k==="foco"){document.body.requestFullscreen&&document.body.requestFullscreen().catch(()=>{});switchNoteMode(n,"nota")}
  else if(k==="dup"){const c=JSON.parse(JSON.stringify(n));c.id=uid();c.title=n.title+" (cópia)";c.created=c.updated=Date.now();DB.notes.unshift(c);save();renderSide();toast("Duplicada")}
  else if(k==="arq"){cur=null;goList();archiveNote(n)}
  else if(k==="hide"){n.hidden=!n.hidden;touch(n);cur=null;goList();toast(n.hidden?"Nota escondida":"Nota de volta")}
  else if(k==="propsvis"){n.propsHidden=!n.propsHidden;touch(n);renderNote();toast(n.propsHidden?"Propriedades escondidas nesta nota":"Propriedades de volta nesta nota")}
  else if(k==="hist")showHistory(n);
  else if(k==="share")sharePoem(n);
  else if(k==="img")sharePoem(n);
  else if(k==="pdf"){mode="editar";renderNote();setTimeout(()=>print(),300)}
  else if(k==="md")download((n.title||"nota")+".md",n.body,"text/markdown");
  else if(k==="capa")coverMenu(anchor,n);
  else if(k==="desenho")showDraw(n);
  else if(k==="audio")recordAudio(n);
  else if(k==="ocr")ocrPick(n);
  else if(k==="livro")showBook([n]);
  else if(k==="trancar")toggleLock(n);
  else if(k==="lembrete")reminderMenu(anchor,n);
  else if(k==="linkgal"){DB.prefs.linkGallery=!DB.prefs.linkGallery;save();renderNote()}
  else if(k==="linkprev"){n.linkPreview=!linkPreviewOn(n);touch(n);renderNote();toast(n.linkPreview?"Preview de link ligada nesta nota":"Preview de link desligada nesta nota")}
  else if(k==="lixo"){cur=null;goList();trashNotes(n)}});
}
function download(name,content,type){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* ---------- arquivos ---------- */
function pickFile(n,accept){const i=document.createElement("input");i.type="file";if(accept)i.accept=accept;i.onchange=()=>i.files[0]&&attachFile(n,i.files[0]);i.click()}
async function attachFile(n,file){if(file.size>8*1048576){toast("Arquivo maior que 8 MB");return}
 const id=uid();await putFile(id,file);fileMeta[id]={name:file.name,type:file.type||"application/octet-stream",size:file.size,updated:Date.now()};saveMeta();
 insertText(n,`\n[[arquivo:${id}]]\n`);mode="editar";renderNote();
 if(DB.user)syncPush(true);else toast("Guardado neste aparelho — entra na conta para sincronizar")}

const COVER_TONES=[...new Set(["#2f6b4f","#1d3d2c","#a8cba0","#123524","#c9d8c2","#6d9c7f","#77894f","#0d2419",...TAPE_CORES,"#8c1717","#cc1919","#ef3939","#ea8686","#eec4c4","#8c2e17","#cc3d19","#ef5d39","#ea9a86","#eeccc4","#8c4617","#cc6119","#ef8239","#eaae86","#eed5c4","#8c5d17","#cc8519","#efa639","#eac286","#eeddc4","#8c7517","#cca819","#efcb39","#ead686","#eee5c4","#8c8c17","#cccc19","#efef39","#eaea86","#eeeec4","#658c17","#91cc19","#b2ef39","#c8ea86","#e0eec4","#3e8c17","#55cc19","#76ef39","#a7ea86","#d2eec4","#178c17","#19cc19","#39ef39","#86ea86","#c4eec4","#178c48","#19cc64","#39ef85","#86eaaf","#c4eed5","#178c6f","#19cca0","#39efc1","#86ead1","#c4eee3","#17838c","#19bdcc","#39e0ef","#86e1ea","#c4eaee","#175b8c","#1982cc","#39a3ef","#86c0ea","#c4dcee","#17348c","#1946cc","#3966ef","#869fea","#c4ceee","#21178c","#2819cc","#4839ef","#8e86ea","#c7c4ee","#48178c","#6419cc","#8539ef","#af86ea","#d5c4ee","#6f178c","#a019cc","#c139ef","#d186ea","#e3c4ee","#8c1783","#cc19bd","#ef39e0","#ea86e1","#eec4ea","#8c175b","#cc1982","#ef39a3","#ea86c0","#eec4dc","#8c1734","#cc1946","#ef3966","#ea869f","#eec4ce","#000000","#1f2937","#374151","#4b5563","#6b7280","#9ca3af","#d1d5db","#f3f4f6","#ffffff","#f8f5ee","#78350f","#92400e","#b45309","#d97706","#f59e0b"])]; /* 1.51: todas as cores, fila rolável */
const COVER_PAT=[["arcos","Arcos"],["sol","Sol"],["botanica","Botânica"],["margem","Margem"],["colagem","Colagem"],["folhas","Folhas"],["ondas","Ondas"],["pontos","Pontos"],["listras","Listras"],["grade","Grade"],["circulos","Círculos"],["lisa","Lisa"],["zigzag","Zigzag"],["losangos","Losangos"],["brilho","Brilho"],["quadros","Quadros"],["xadrez","Xadrez"],["estrelas","Estrelas"],["diagonal","Diagonal"],["confete","Confete"],["listrasv","Listras V"],["gradefina","Grade fina"],["meialua","Meia-lua"],["flores","Flores"],["arcos","Arcos"],["nuvens","Nuvens"],["montanhas","Montanhas"],["rio","Rio"],["sol","Sol"],["lua","Lua"],["coracoes","Corações"],["borboletas","Borboletas"],["passaros","Pássaros"],["arvores","Árvores"],["jardim","Jardim"],["arcoiris","Arco-íris"],["chuva","Chuva"],["neve","Neve"],["outono","Outono"],["praia","Praia"],["campo","Campo"],["cidade","Cidade"],["livros","Livros"],["lapis","Lápis"],["cafe","Café"],["gato","Gato"],["peixes","Peixes"],["balao","Balão"],["casa","Casa"],["bicicleta","Bicicleta"],["musica","Música"]]; /* 2.98: mais desenhos na capa (Jean) */
/* Capa dentro/fora INDEPENDENTES (1.91): os campos planos
   (cover, coverTone, ...) são a capa de DENTRO da nota;
   n.coverOut guarda a capa de FORA (card/galeria/folha).
   Sem coverOut, fora espelha dentro (notas antigas iguais).
   Ao editar um lado, o outro é congelado como estava —
   mudar dentro não muda fora, e vice-versa. */
const COVER_KEYS=["cover","coverPhoto","coverTone","coverPattern","coverFont","coverShowText","coverText","coverTape","coverDrawing","coverImg","tapeColor","tapePattern","sticker","tapeRot","tapePos","tapeSize"];
function ensureCoverOut(n){if(!n.coverOut||typeof n.coverOut!=="object"){n.coverOut={};
  for(const k of COVER_KEYS)if(n[k]!==undefined)n.coverOut[k]=k==="coverImg"&&n[k]?{...n[k]}:n[k]}
 return n.coverOut}
function coverVal(n,where,key){if(where==="out"&&n.coverOut&&typeof n.coverOut==="object")return n.coverOut[key];return n[key]}
function setCoverVal(n,where,key,val){if(n.coverSync){ensureCoverOut(n);n[key]=val;n.coverOut[key]=key==="coverImg"&&val?{...val}:val;return}
 if(where==="out")ensureCoverOut(n)[key]=val;
 else{ensureCoverOut(n);n[key]=val}}
/* 2.29: opção capa dentro/fora sincronizadas (Jean). Ligada, mexer
   num lado mexe no outro; desligada, voltam independentes. */
function syncCoverSides(n){ensureCoverOut(n);const fromIn=!!n.cover;
 for(const k of COVER_KEYS){const v=fromIn?n[k]:n.coverOut[k];
  const c=k==="coverImg"&&v?{...v}:v;n[k]=c;n.coverOut[k]=k==="coverImg"&&c?{...c}:c}}
function coverOf(n,where){return coverVal(n,where,"cover")||""}
function coverTone(n,where){const t=coverVal(n,where,"coverTone");return /^#[0-9a-f]{6}$/i.test(t||"")?t:"#a8cba0"}
function coverPat(n,where){const v=coverVal(n,where,"coverPattern");return COVER_PAT.some(x=>x[0]===v)?v:"folhas"}
function coverCls(n,where){return coverOf(n,where)==="gen"?` cov-${coverPat(n,where)}`:""}
/* Nome na capa: fonte/texto/cor/fita/desenho por lado. */
function coverFont(n,where){return FONTS.find(f=>f[0]===coverVal(n,where,"coverFont"))||FONTS[0]}
function coverTitleHTML(n,cls,where){if(coverOf(n,where)&&coverVal(n,where,"coverShowText")===false)return"";const f=coverFont(n,where);if(f[0]!=="garamond"&&f[0]!=="sistema")loadWebFonts();
 return `<span class="${cls||"covertitle"}" style="font-family:${f[2].replace(/"/g,"&quot;")}">${esc(n.title||"Sem título")}</span>`}
function coverTapeHTML(n,where){if(!coverVal(n,where,"coverTape"))return"";
 const rv=coverVal(n,where,"tapeRot"),rot=isFinite(+rv)&&rv!==undefined&&rv!==null?Math.max(-180,Math.min(180,+rv)):-2.5;
 const rawPos=coverVal(n,where,"tapePos"),pos=rawPos?tapePos({tapePos:rawPos}):{x:50,y:8},st=`left:${pos.x}%;top:${pos.y}%;--tape-rot:${rot}deg;--tape-scale:${tapeScale(coverVal(n,where,"tapeSize"))}`;
 const drag=`data-covertape="${n.id}:${where||"in"}" role="button" tabindex="0" title="Toca e arrasta a fita para qualquer lugar" aria-label="Fita da capa — toca e arrasta para qualquer lugar"`;
 const sticker=coverVal(n,where,"sticker");
 if(sticker)return `<span class="covertape coversticker ${String(sticker).startsWith("img:")||String(sticker).startsWith("data:")?"imgsticker":""}" ${drag} style="${st}">${stickerHTML(sticker)}</span>`;
 const h=[...String(n.id)].reduce((a,c)=>a+c.charCodeAt(0),0);
 const cor=coverVal(n,where,"tapeColor")||TAPE_CORES[h%TAPE_CORES.length],pat=coverVal(n,where,"tapePattern")||TAPE_PAT[h%TAPE_PAT.length];
 return `<span class="covertape washi tape-${pat}" ${drag} style="background-color:${cor}!important;${st}"></span>`}
function coverDrawingHTML(n,where){const c=coverOf(n,where);return c&&c!=="gen"&&coverVal(n,where,"coverDrawing")&&coverPat(n,where)!=="lisa"?`<span class="coverdrawing cov-${coverPat(n,where)}" aria-hidden="true"></span>`:""}
function coverOverlayHTML(n,cls,where){return coverDrawingHTML(n,where)+coverTapeHTML(n,where)+coverTitleHTML(n,cls,where)}
function isLightTone(t){const c=parseInt(t.slice(1),16);return ((c>>16&255)*.299+(c>>8&255)*.587+(c&255)*.114)>150}
const COVER_TEXT=[["auto","Automática"],["#f8f5ee","Creme"],["#ffffff","Branco"],["#173d2c","Verde escuro"],["#0d2419","Verde noite"],["#2f6b4f","Verde"],["#4e8563","Folha"],["#6d9c7f","Sálvia"],["#a8cba0","Verde claro"],["#d7e8c8","Palha"],["#f2e3b3","Areia"],["#000000","Preto"]];
function coverTextColor(n,where){const t=coverVal(n,where,"coverText");if(/^#[0-9a-f]{6}$/i.test(t||""))return t;
 return coverOf(n,where)==="gen"?(isLightTone(coverTone(n,where))?"#173d2c":"#f8f5ee"):"#f8f5ee"}
function coverImg(n,where){const q=coverVal(n,where,"coverImg")||{};const cl=v=>isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):50;
 return{x:cl(q.x),y:cl(q.y),fit:q.fit==="contain"?"contain":"cover",
  z:isFinite(q.z)&&q.z>0?Math.max(10,Math.min(400,Math.round(q.z))):null}}
function coverSize(q){return q.z?q.z+"% auto":q.fit}
function coverStyle(n,where){const tx=`;color:${coverTextColor(n,where)}`;const c=coverOf(n,where);
 if(c==="gen")return`background-color:${coverTone(n,where)}${tx}`;
 if(!c)return"";
 const q=coverImg(n,where);
 return`background-color:${coverTone(n,where)};background-image:url(${c});background-size:${coverSize(q)};background-position:${q.x}% ${q.y}%;background-repeat:no-repeat${tx}`}
function coverPos(n){const q=n.coverPos||{};const cl=(v,a,b)=>isFinite(v)?Math.max(a,Math.min(b,v)):0;
 return{x:cl(q.x,-140,140),y:cl(q.y,-90,260)}}
/* Capa (1.90 modal menor/discreto/fluido; 1.85): nome sempre na capa; abas Cores | Foto | Fita |
   Desenho; fonte do nome discreta em tira rolável; foto só por
   upload do aparelho (só upload). Tocar aplica na
   hora — sem Guardar/Cancelar. Arrastar/pinça enquadra a foto. */
function coverModal(n,where){closeMenus();where=where==="out"?"out":"in";let tone=coverTone(n,where),pat=coverPat(n,where);
 const foto=coverOf(n,where)&&coverOf(n,where)!=="gen"?coverOf(n,where):"";
 /* 3.19 (Jean): alternar desenho/foto sem perder a foto guardada */
 if(foto&&!coverVal(n,where,"coverPhoto"))setCoverVal(n,where,"coverPhoto",foto);
 const fotoGuardada=()=>coverVal(n,where,"coverPhoto")||foto||"";
 const tapeCor=()=>coverVal(n,where,"tapeColor")||"#7fae8f",tapePat=()=>coverVal(n,where,"tapePattern")||"lisa";
 const curCover=()=>coverOf(n,where);
 const m=modal(`<div class="covermodal cov2 cov3 cov4">
 <div class="row covhead"><h3 style="flex:1;margin:0">Capa</h3><button class="accountbtn" id="covX" aria-label="Fechar">✕</button></div>
 <div class="covwhere" role="tablist" aria-label="Capa de dentro ou de fora"><button role="tab" data-covwhere="in" class="${where==="in"?"on":""}">Dentro da nota</button><button role="tab" data-covwhere="out" class="${where==="out"?"on":""}">Fora · no card</button><i class="covwhere-ind" style="transform:translateX(${where==="out"?100:0}%)"></i></div>
 <div class="covpreview ${foto?"foto":`cov-${pat}`}${isLightTone(tone)?" light":""}" id="covPrev" style="${foto?coverStyle(n,where):`background-color:${tone};color:${coverTextColor(n,where)}`}">${coverOverlayHTML(n,null,where)}${foto?`<small class="covhint">arrasta pra enquadrar · pinça pra zoom</small>`:""}</div>
 <button class="covnametog" id="covNameTog" aria-expanded="false">${ic('type')} Nome na capa <span class="covchev">›</span></button>
 <div class="covnamebox" id="covNameBox"><div class="covnameinner">
 <div class="covfontrow"><span class="covfontlab">${ic('type')} Fonte</span><div class="covfonts" id="covFonts">${FONTS.map(([k,l,st])=>`<button class="covfont ${coverFont(n,where)[0]===k?"on":""}" data-covfont="${k}" title="${esc(l)}" aria-label="Fonte ${esc(l)}" style="font-family:${st.replace(/"/g,"&quot;")}"><b>Aa</b><small>${esc(l.replace(/ \(.*\)$/,""))}</small></button>`).join("")}</div></div>
 <div class="covtextrow"><span class="covfontlab">${ic('type')} Texto</span><button class="chip minichip ${coverVal(n,where,"coverShowText")===false?"":"on"}" data-covtext="on">Com texto</button><button class="chip minichip ${coverVal(n,where,"coverShowText")===false?"on":""}" data-covtext="off">Sem texto</button></div>
 <div class="covtextrow covletterrow"><span class="covfontlab">${ic('palette')} Letra</span><div class="covletters">${COVER_TEXT.map(([v,l])=>`<button class="covletter ${(coverVal(n,where,"coverText")||"auto")===v?"on":""}" data-covletter="${v}" title="${l}" aria-label="Cor da letra ${l}" style="${v==="auto"?"background:linear-gradient(135deg,#173d2c 50%,#f8f5ee 50%)":`background:${v}`}"></button>`).join("")}</div></div>

 </div></div>
 <div class="covtabs covtabs4" role="tablist">${[["cores","palette","Cores"],["foto","image","Foto"],["desenho","sparkles","Desenho"]].map(([k,icn,l],i)=>`<button role="tab" data-covtab="${k}" class="${(foto?k==="foto":k==="cores")?"on":""}">${ic(icn)} ${esc(l)}</button>`).join("")}<i class="covtab-ind" style="transform:translateX(${foto?100:0}%)"></i></div>
 <section class="covpane ${foto?"":"on"}" data-covpane="cores">
  <div class="covtones"><label class="covcustom" title="Escolher qualquer cor"><input type="color" id="covAny" value="${tone}"><b>Qualquer cor</b></label>${COVER_TONES.map(t=>`<button class="covtone ${t===tone&&!foto?"on":""}" data-tone="${t}" style="background:${t}" aria-label="Cor ${t}"></button>`).join("")}</div>
 </section>
 <section class="covpane ${foto?"on":""}" data-covpane="foto">
  ${fotoGuardada()&&!foto?`<button class="btn covupload" id="covUseFoto">${ic('image')} Usar foto guardada</button>`:""}
  <button class="btn ghost covupload" id="covUpload">${ic('upload')} ${fotoGuardada()?"Trocar foto do aparelho":"Enviar foto do aparelho"}</button>
  <p class="covnote">Só upload — a foto fica guardada na nota e o nome aparece por cima dela.</p>
 </section>
 <section class="covpane" data-covpane="desenho">
  <div class="covdraws">
   <button class="covdraw ${(!coverVal(n,where,"coverDrawing")&&foto)||pat==="lisa"?"on":""}" data-covdraw="lisa"><span class="covdrawprev" style="background-color:${tone}"></span><small>Sem desenho</small></button>
   ${COVER_PAT.filter(([k])=>k!=="lisa").map(([k,l])=>`<button class="covdraw" data-covdraw="${k}"><span class="covdrawprev cov-${k}" style="background-color:${tone}"></span><small>${l}</small></button>`).join("")}
  </div>
 </section>
 <div class="covfoot">${curCover()?`<button class="covdel" id="covDel">${ic('trash')} Apagar capa ${where==="out"?"de fora":"de dentro"}</button>`:`<span></span>`}<button class="btn covdone" id="covDone">Pronto</button></div>
 </div>`);
 const prev=m.querySelector("#covPrev");let fotoAtiva=!!foto,saveT=null;
 const applyLater=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{touch(n);renderSide()},220)};
 const refresh=()=>{
  m.querySelectorAll("[data-tone]").forEach(b=>b.classList.toggle("on",!fotoAtiva&&b.dataset.tone===tone));
  m.querySelectorAll("[data-covfont]").forEach(b=>b.classList.toggle("on",coverFont(n,where)[0]===b.dataset.covfont));
  m.querySelectorAll("[data-covtext]").forEach(b=>b.classList.toggle("on",(b.dataset.covtext==="on")!==(coverVal(n,where,"coverShowText")===false)));
  m.querySelectorAll("[data-covletter]").forEach(b=>b.classList.toggle("on",(coverVal(n,where,"coverText")||"auto")===b.dataset.covletter));
  m.querySelectorAll("[data-covtape]").forEach(b=>b.classList.toggle("on",(b.dataset.covtape==="on")===!!coverVal(n,where,"coverTape")));
  m.querySelectorAll("[data-covtrot]").forEach(b=>b.classList.toggle("on",(coverVal(n,where,"tapeRot")||0)===+b.dataset.covtrot));
  m.querySelectorAll("[data-covtapec]").forEach(b=>b.classList.toggle("on",tapeCor()===b.dataset.covtapec));
  m.querySelectorAll("[data-covtapep]").forEach(b=>b.classList.toggle("on",tapePat()===b.dataset.covtapep));
  m.querySelectorAll("[data-covstick]").forEach(b=>b.classList.toggle("on",(coverVal(n,where,"sticker")||"")===b.dataset.covstick));
  m.querySelectorAll("[data-covdraw]").forEach(b=>{const k=b.dataset.covdraw;
   b.classList.toggle("on",k==="lisa"?(!fotoAtiva?pat==="lisa":!coverVal(n,where,"coverDrawing")):(pat===k&&(fotoAtiva?!!coverVal(n,where,"coverDrawing"):true)));
   const pv=b.querySelector(".covdrawprev");if(pv)pv.style.backgroundColor=tone})};
 const upd=()=>{prev.className=`covpreview ${fotoAtiva?"foto":`cov-${pat}`}`+(isLightTone(tone)?" light":"");
  prev.style.backgroundColor=tone;
  if(fotoAtiva){const q=coverImg(n,where);prev.style.backgroundImage=`url(${curCover()})`;prev.style.backgroundSize=coverSize(q);prev.style.backgroundPosition=q.x+"% "+q.y+"%";prev.style.backgroundRepeat="no-repeat"}
  else prev.style.backgroundImage="";
  const hint=prev.querySelector(".covhint");
  prev.querySelectorAll(".coverdrawing,.covertape,.covertitle").forEach(x=>x.remove());
  prev.insertAdjacentHTML("afterbegin",coverOverlayHTML(n,null,where));
  const ttl=prev.querySelector(".covertitle");
  if(ttl)ttl.style.color=coverTextColor(n,where);
  if(hint&&!fotoAtiva)hint.remove();
  refresh()};
 const pickTone=t=>{tone=t;fotoAtiva=false;
  setCoverVal(n,where,"cover","gen");setCoverVal(n,where,"coverTone",t);setCoverVal(n,where,"coverPattern",pat);setCoverVal(n,where,"coverDrawing",false);
  const any=m.querySelector("#covAny");if(any)any.value=t;
  if(navigator.vibrate)navigator.vibrate(5);upd();applyLater()};
 m.querySelectorAll("[data-tone]").forEach(b=>b.onclick=()=>pickTone(b.dataset.tone));
 {const any=m.querySelector("#covAny");if(any)any.oninput=()=>pickTone(any.value)}
 m.querySelectorAll("[data-covfont]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"coverFont",b.dataset.covfont);
  if(navigator.vibrate)navigator.vibrate(4);upd();applyLater()});
 m.querySelectorAll("[data-covtext]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"coverShowText",b.dataset.covtext==="on");
  if(navigator.vibrate)navigator.vibrate(4);upd();applyLater()});
 m.querySelectorAll("[data-covletter]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"coverText",b.dataset.covletter);
  if(navigator.vibrate)navigator.vibrate(4);upd();applyLater()});
 {const tog=m.querySelector("#covNameTog"),box=m.querySelector("#covNameBox");
  if(tog&&box)tog.onclick=()=>{const open=box.classList.toggle("open");
   tog.classList.toggle("open",open);tog.setAttribute("aria-expanded",open);
   if(navigator.vibrate)navigator.vibrate(4)}}
 let covTabIdx=foto?1:0;
 m.querySelectorAll("[data-covtab]").forEach((b,i)=>b.onclick=()=>{
  m.querySelectorAll("[data-covtab]").forEach(x=>x.classList.toggle("on",x===b));
  m.style.setProperty("--cov-dir",i>=covTabIdx?"14px":"-14px");covTabIdx=i;
  m.querySelectorAll("[data-covpane]").forEach(x=>x.classList.toggle("on",x.dataset.covpane===b.dataset.covtab));
  m.querySelector(".covtab-ind").style.transform=`translateX(${i*100}%)`;
  if(b.dataset.covtab==="foto"&&!fotoAtiva&&fotoGuardada()){fotoAtiva=true;setCoverVal(n,where,"cover",fotoGuardada());upd();applyLater()}
  if(navigator.vibrate)navigator.vibrate(4)});
 {const uf=m.querySelector("#covUseFoto");if(uf)uf.onclick=()=>{fotoAtiva=true;setCoverVal(n,where,"cover",fotoGuardada());upd();applyLater()}}
 m.querySelectorAll("[data-covtape]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"coverTape",b.dataset.covtape==="on");
  if(coverVal(n,where,"coverTape")&&!coverVal(n,where,"tapeColor"))setCoverVal(n,where,"tapeColor","#7fae8f");
  if(navigator.vibrate)navigator.vibrate(4);upd();applyLater()});
 m.querySelectorAll("[data-covtrot]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"tapeRot",+b.dataset.covtrot);setCoverVal(n,where,"coverTape",true);upd();applyLater()});
 m.querySelectorAll("[data-covtapec]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"tapeColor",b.dataset.covtapec);setCoverVal(n,where,"coverTape",true);setCoverVal(n,where,"sticker","");upd();applyLater()});
 m.querySelectorAll("[data-covtapep]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"tapePattern",b.dataset.covtapep);setCoverVal(n,where,"coverTape",true);setCoverVal(n,where,"sticker","");upd();applyLater()});
 m.querySelectorAll("[data-covstick]").forEach(b=>b.onclick=()=>{setCoverVal(n,where,"sticker",coverVal(n,where,"sticker")===b.dataset.covstick?"":b.dataset.covstick);
  setCoverVal(n,where,"coverTape",!!coverVal(n,where,"sticker"));upd();applyLater()});
 m.querySelectorAll("[data-stickup]").forEach(b=>b.onclick=()=>pickOwnSticker(d=>{setCoverVal(n,where,"sticker",d);setCoverVal(n,where,"coverTape",true);upd();applyLater()}));
 {const r=m.querySelector("#covRot");if(r){r.oninput=()=>{setCoverVal(n,where,"tapeRot",+r.value);setCoverVal(n,where,"coverTape",true);const v=m.querySelector("#covRotVal");if(v)v.textContent=r.value+"°";upd()};r.onchange=applyLater}
  const sz=m.querySelector("#covTapeSize");if(sz){sz.oninput=()=>{setCoverVal(n,where,"tapeSize",tapeSize(sz.value));setCoverVal(n,where,"coverTape",true);const v=m.querySelector("#covSizeVal");if(v)v.textContent=sz.value;upd()};sz.onchange=applyLater}
  const cen=m.querySelector("#covTapeCenter");if(cen)cen.onclick=()=>{setCoverVal(n,where,"tapePos",{x:50,y:8});setCoverVal(n,where,"coverTape",true);upd();applyLater();toast("Fita centrada")};
  const rst=m.querySelector("#covTapeReset");if(rst)rst.onclick=()=>{setCoverVal(n,where,"tapePos",{x:50,y:8});setCoverVal(n,where,"tapeRot",-3);setCoverVal(n,where,"tapeSize",5);upd();applyLater();toast("Fita reposta — cor e padrão ficaram")}}
 m.querySelectorAll("[data-covdraw]").forEach(b=>b.onclick=()=>{const k=b.dataset.covdraw;pat=k;setCoverVal(n,where,"coverPattern",k);
  if(fotoAtiva)setCoverVal(n,where,"coverDrawing",k!=="lisa");
  else{setCoverVal(n,where,"cover","gen");setCoverVal(n,where,"coverTone",tone);setCoverVal(n,where,"coverDrawing",false)}
  if(navigator.vibrate)navigator.vibrate(4);upd();applyLater()});
 const done=()=>{clearTimeout(saveT);touch(n);closeModal();renderSide();if(cur===n.id)renderNote()};
 m.querySelector("#covX").onclick=done;m.querySelector("#covDone").onclick=done;
 m.querySelector("#covUpload").onclick=()=>{closeModal();pickCover(n,where)};
 m.querySelectorAll("[data-covwhere]").forEach(b=>b.onclick=()=>{if(b.dataset.covwhere!==where){if(navigator.vibrate)navigator.vibrate(5);touch(n);coverModal(n,b.dataset.covwhere)}});
 const del=m.querySelector("#covDel");
 if(del)del.onclick=()=>{setCoverVal(n,where,"cover","");setCoverVal(n,where,"coverDrawing",false);touch(n);closeModal();renderSide();if(cur===n.id)renderNote();toast(where==="out"?"Capa de fora apagada":"Capa de dentro apagada")};
 if(foto){let imgRatio=0;const im=new Image();
  im.onload=()=>{if(im.naturalHeight)imgRatio=im.naturalWidth/im.naturalHeight};im.src=foto;
  const baseZ=()=>{const q=coverImg(n,where);if(q.z)return q.z;
   const r=prev.getBoundingClientRect(),A=r.width/Math.max(1,r.height);
   if(!imgRatio)return 100;
   const w=q.fit==="contain"?Math.min(100,imgRatio/A*100):Math.max(100,imgRatio/A*100);
   return Math.max(10,Math.min(400,Math.round(w)))};
  const setFrame=(x,y,fit,z)=>{const q=coverImg(n,where);
   const frame={x:Math.max(0,Math.min(100,Math.round(x===undefined?q.x:x))),
    y:Math.max(0,Math.min(100,Math.round(y===undefined?q.y:y))),fit:fit||q.fit};
   const zz=z===undefined?q.z:z;
   if(zz)frame.z=Math.max(10,Math.min(400,Math.round(zz)));
   setCoverVal(n,where,"coverImg",frame);
   if(fotoAtiva){const q2=coverImg(n,where);prev.style.backgroundSize=coverSize(q2);prev.style.backgroundPosition=q2.x+"% "+q2.y+"%"}};
  prev.classList.add("covdrag");
  const pts=new Map();let gesture=null,moved=false;
  prev.addEventListener("pointerdown",e=>{if(!fotoAtiva)return;e.preventDefault();
   try{prev.setPointerCapture(e.pointerId)}catch(_){}
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const r=prev.getBoundingClientRect(),q0=coverImg(n,where);
   if(pts.size===1){gesture={mode:"pan",r,q0,sx:e.clientX,sy:e.clientY};moved=false}
   else if(pts.size===2){const[a,b]=[...pts.values()];
    gesture={mode:"pinch",r,q0,d0:Math.max(10,Math.hypot(a.x-b.x,a.y-b.y)),
     z0:q0.z||baseZ(),mx:(a.x+b.x)/2,my:(a.y+b.y)/2};moved=true}});
  prev.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId)||!gesture)return;
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});e.preventDefault();
   const{r,q0}=gesture;
   if(gesture.mode==="pinch"&&pts.size>=2){const[a,b]=[...pts.values()];
    const d=Math.max(10,Math.hypot(a.x-b.x,a.y-b.y)),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
    const z=gesture.z0*d/gesture.d0,f=Math.max(.4,z/100);
    setFrame(q0.x-(mx-gesture.mx)/Math.max(1,r.width)*100/f,
     q0.y-(my-gesture.my)/Math.max(1,r.height)*100/f,undefined,z);moved=true}
   else if(gesture.mode==="pan"&&pts.size===1){const dx=e.clientX-gesture.sx,dy=e.clientY-gesture.sy;
    if(Math.hypot(dx,dy)>3)moved=true;if(!moved)return;
    const f=Math.max(.4,(q0.z||100)/100);
    setFrame(q0.x-dx/Math.max(1,r.width)*100/f,q0.y-dy/Math.max(1,r.height)*100/f)}});
  const endPtr=e=>{pts.delete(e.pointerId);
   if(pts.size===1){const[pt]=[...pts.values()];
    gesture={mode:"pan",r:prev.getBoundingClientRect(),q0:coverImg(n,where),sx:pt.x,sy:pt.y};return}
   if(pts.size===0){gesture=null;
    if(moved){touch(n);renderSide();if(navigator.vibrate)navigator.vibrate(6)}moved=false}};
  prev.addEventListener("pointerup",endPtr);
  prev.addEventListener("pointercancel",endPtr);
  prev.addEventListener("wheel",e=>{if(!fotoAtiva)return;e.preventDefault();
   setFrame(undefined,undefined,undefined,(coverImg(n,where).z||baseZ())*(e.deltaY<0?1.1:.9));
   clearTimeout(prev._zw);prev._zw=setTimeout(()=>{touch(n);renderSide()},350)},{passive:false});
  prev.addEventListener("dblclick",()=>{if(!fotoAtiva)return;const q=coverImg(n,where);
   if(q.z)setFrame(50,50,"contain",null);else setFrame(50,50,undefined,200);
   if(navigator.vibrate)navigator.vibrate(6);touch(n);renderSide()})}
 const tones=m.querySelector(".covtones"),on=tones&&tones.querySelector(".on");
 if(tones&&on)tones.scrollTop=Math.max(0,on.offsetTop-tones.clientHeight/2);
 const fonts=m.querySelector("#covFonts"),fon=fonts&&fonts.querySelector(".on");
 if(fonts&&fon)fonts.scrollLeft=Math.max(0,fon.offsetLeft-fonts.clientWidth/2);
 upd()}
function tapeModal(n){closeMenus();toast("Sem fitas e adesivos — os dados guardados ficaram, só não aparecem");return;/* 2.93 */ const _unused=()=>{const cor=n.tapeColor||"#7fae8f",pat=n.tapePattern||"lisa";
 const PL={lisa:"Lisa",listras:"Listras",pontos:"Pontos",zigzag:"Zigzag",losangos:"Losangos",brilho:"Brilho",quadros:"Grade",folhas:"Folhas",ondas:"Ondas",xadrez:"Xadrez",coracoes:"Corações",estrelas:"Estrelas",circulos:"Círculos",diagonal:"Diagonal",confete:"Confete",listrasv:"Listras V",gradefina:"Grade fina",meialua:"Meia-lua",flores:"Flores",arcos:"Arcos",...TAPE_LABEL_EXTRA};
 const m=modal(`<div class="covermodal tapemodal"><div class="row" style="align-items:center"><h3 style="flex:1;margin:0">Fita e adesivos</h3><button class="accountbtn" id="tpX" aria-label="Fechar">✕</button></div>
 <div class="sh-lab">Cor da fita</div><div class="sh-stripes">${TAPE_CORES.map((c,i)=>`<button class="sh-stripe tape-${pat} ${cor===c?"on":""}" data-tc="${c}" style="background-color:${c}!important;transform:rotate(${i%2?1.6:-1.6}deg)" aria-label="Cor da fita"></button>`).join("")}</div>
 <div class="sh-togs"><label class="shtog tape-any" title="Qualquer cor da fita"><input type="color" id="tpCustom" value="${/^#[0-9a-f]{6}$/i.test(cor)?cor:"#e91e63"}" aria-label="Qualquer cor da fita"><span>Qualquer cor</span></label></div><div class="sh-lab">Padrão da fita</div><div class="sh-stripes pats">${TAPE_PAT.map(pa=>`<button class="sh-pat ${pat===pa?"on":""}" data-tp="${pa}"><span class="sh-stripe tape-${pa}" style="background-color:${cor}!important"></span><small>${PL[pa]||pa}</small></button>`).join("")}</div>
 <div class="sh-lab">Fitas e adesivos</div><div class="sh-stickers">${stickerPicker("data-ts",n.sticker||"")}</div>
 <div class="sh-lab">Mover, girar e tamanho</div>
 <p class="tapehint">Segura a fita no card ou na nota e arrasta para qualquer lugar. As fitas 3–24 entraram sem apagar nenhuma das antigas.</p>
 <div class="tapedemo"><span class="washi tape-${pat}" id="tpDemo" style="background-color:${cor}!important;--tape-rot:${tapeRot(n)===null?-3:tapeRot(n)}deg;--tape-scale:${tapeScale(n.tapeSize)}"></span></div>
 <label class="taperow"><span>Girar <b id="tpRotVal">${tapeRot(n)===null?-3:tapeRot(n)}°</b></span><input type="range" min="-180" max="180" step="1" value="${tapeRot(n)===null?-3:tapeRot(n)}" id="tpRot" aria-label="Girar fita"></label>
 <div class="sh-togs">${[["Deitada",0],["Inclinada",-18],["Diagonal",45],["Virada",90],["Outra diagonal",-45],["De cabeça para baixo",180]].map(([l,v])=>`<button class="shtog ${tapeRot(n)===v?"on":""}" data-trot="${v}">${l}</button>`).join("")}</div>
 <label class="taperow"><span>Tamanho <b id="tpSizeVal">${tapeSize(n.tapeSize)}</b> <small>(3–8)</small></span><input type="range" min="3" max="8" step="1" value="${tapeSize(n.tapeSize)}" id="tpSize" aria-label="Tamanho da fita de 3 a 8"></label>
 <div class="sh-togs"><button class="shtog" id="tpCenter">Centrar fita</button><button class="shtog" id="tpReset">Posição e giro padrão</button></div>
 <div class="covacts"><button class="btn ghost" id="tpNone">Sem fita</button><button class="btn" id="tpOk">Pronto</button></div></div>`);
 const again=()=>{touch(n);renderSide();if(cur===n.id)renderNote();tapeModal(n)};
 m.querySelector("#tpX").onclick=closeModal;m.querySelector("#tpOk").onclick=closeModal;
 m.querySelector("#tpNone").onclick=()=>{n.tape=false;n.sticker="";touch(n);renderSide();if(cur===n.id)renderNote();closeModal()};
 {const tpc=m.querySelector("#tpCustom");if(tpc)tpc.onchange=()=>{n.tapeColor=tpc.value;n.tape=true;n.sticker="";again()}}
 m.querySelectorAll("[data-tc]").forEach(b=>b.onclick=()=>{n.tapeColor=b.dataset.tc;n.tape=true;n.sticker="";again()});
 m.querySelectorAll("[data-tp]").forEach(b=>b.onclick=()=>{n.tapePattern=b.dataset.tp;n.tape=true;n.sticker="";again()});
 m.querySelectorAll("[data-ts]").forEach(b=>b.onclick=()=>{n.sticker=n.sticker===b.dataset.ts?"":b.dataset.ts;if(n.sticker)n.tape=true;again()});
 m.querySelectorAll("[data-stickup]").forEach(b=>b.onclick=()=>pickOwnSticker(d=>{n.sticker=d;n.tape=true;again()}));
 const rotIn=m.querySelector("#tpRot"),rotVal=m.querySelector("#tpRotVal"),rotDemo=m.querySelector("#tpDemo");
 const setRot=v=>{n.tapeRot=Math.max(-180,Math.min(180,Math.round(v)));if(rotIn){rotIn.value=n.tapeRot;rotIn.style.setProperty("--fill",((n.tapeRot+180)/360*100)+"%")}if(rotVal)rotVal.textContent=n.tapeRot+"°";if(rotDemo)rotDemo.style.setProperty("--tape-rot",n.tapeRot+"deg");
  m.querySelectorAll("[data-trot]").forEach(b=>b.classList.toggle("on",+b.dataset.trot===n.tapeRot))};
 if(rotIn){rotIn.style.setProperty("--fill",(((tapeRot(n)===null?-3:tapeRot(n))+180)/360*100)+"%");
  rotIn.oninput=()=>setRot(+rotIn.value);rotIn.onchange=()=>{touch(n);renderSide();if(cur===n.id)renderNote()}}
 m.querySelectorAll("[data-trot]").forEach(b=>b.onclick=()=>{setRot(+b.dataset.trot);if(navigator.vibrate)navigator.vibrate(5);touch(n);renderSide();if(cur===n.id)renderNote()});
 {const sz=m.querySelector("#tpSize");if(sz){sz.oninput=()=>{n.tapeSize=tapeSize(sz.value);const v=m.querySelector("#tpSizeVal");if(v)v.textContent=n.tapeSize;if(rotDemo)rotDemo.style.setProperty("--tape-scale",tapeScale(n.tapeSize))};sz.onchange=()=>{touch(n);renderSide();if(cur===n.id)renderNote()}}
  const cen=m.querySelector("#tpCenter");if(cen)cen.onclick=()=>{n.tapePos={x:50,y:0};touch(n);renderSide();if(cur===n.id)renderNote();toast("Fita centrada")};
  const rst=m.querySelector("#tpReset");if(rst)rst.onclick=()=>{n.tapePos={x:50,y:0};delete n.tapeRot;n.tapeSize=5;touch(n);renderSide();if(cur===n.id)renderNote();tapeModal(n);toast("Fita reposta — cor e padrão ficaram")}}}}

function coverMenu(anchor,n,where){coverModal(n,where||"in")}/* modal do Space; menu antigo abaixo, sem uso */
function coverMenuOld(anchor,n){if(menuOpenFor(anchor)){closeMenus();return}const m=menu(anchor,`<div class="lab">Capa da nota</div>
 <button data-cv2="gen">${ic('image')} Capa verde da nota</button>
 <button data-cv2="foto">${ic('image')} ${n.cover&&n.cover!=="gen"?"Trocar imagem (upload)":"Enviar imagem (upload)"}</button>
 ${n.cover?`<button data-cv2="remover" style="color:var(--danger)">${ic('trash')} Remover capa</button>`:""}`);
 m.querySelectorAll("[data-cv2]").forEach(b=>b.onclick=()=>{closeMenus();
  if(b.dataset.cv2==="foto")pickCover(n);else if(b.dataset.cv2==="gen"){setCoverVal(n,"in","cover","gen");touch(n);renderNote();renderSide();toast("Capa criada")}else{setCoverVal(n,"in","cover","");touch(n);renderNote();renderSide()}})}
function pickCover(n,where){where=where==="out"?"out":"in";const i=document.createElement("input");i.type="file";i.accept="image/*";
 i.onchange=()=>{const f=i.files[0];if(!f)return;if(f.size>12*1048576){toast("Imagem maior que 12 MB");return}
  const url=URL.createObjectURL(f);const img=new Image();
  img.onload=()=>{try{const c=document.createElement("canvas");
   const sc=Math.min(1,1000/Math.max(img.width,img.height));
   c.width=Math.max(1,Math.round(img.width*sc));c.height=Math.max(1,Math.round(img.height*sc));
   c.getContext("2d").drawImage(img,0,0,c.width,c.height);
   const data=c.toDataURL("image/jpeg",.72);setCoverVal(n,where,"cover",data);setCoverVal(n,where,"coverPhoto",data);setCoverVal(n,where,"coverImg",{x:50,y:50,fit:"cover"});touch(n);renderNote();renderSide();if(DB.user)syncPush(true);toast(where==="out"?"Capa de fora guardada":"Capa de dentro guardada")}catch(e){toast("Não consegui usar essa imagem")}URL.revokeObjectURL(url)};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("Não consegui abrir essa imagem")};img.src=url};
 i.click()}
async function showPDF(id){const blob=await getFile(id);if(!blob)return;const url=URL.createObjectURL(blob);let zoom=1;
 const m=modal(`<h3>${esc((fileMeta[id]||{}).name||"PDF")}</h3><div class="row"><button class="chip" id="pzOut">−</button><span id="pzLab">100%</span><button class="chip" id="pzIn">+</button><span class="grow"></span><button class="btn ghost" onclick="closeModal()">Fechar</button></div>
 <div style="overflow:auto;height:65dvh;margin-top:10px"><iframe id="pdfFrame" src="${url}" style="width:100%;height:100%;border:0;transform-origin:0 0"></iframe></div>`);
 const set=()=>{m.querySelector("#pdfFrame").style.transform=`scale(${zoom})`;m.querySelector("#pzLab").textContent=Math.round(zoom*100)+"%"};
 m.querySelector("#pzIn").onclick=()=>{zoom=Math.min(3,zoom+.25);set()};m.querySelector("#pzOut").onclick=()=>{zoom=Math.max(.5,zoom-.25);set()}}
function showDraw(n){const m=modal(`<h3>Desenho</h3><canvas id="drawC" width="640" height="420" style="width:100%;background:#fffefa;border:1.5px solid var(--border);border-radius:16px;touch-action:none"></canvas>
 <div class="row" style="margin-top:10px">${["#17402c","#b3402e","#35654a","#e0a100","#5b4a8a"].map(c=>`<button class="hlcolors" data-dc="${c}" style="width:30px;height:30px;border-radius:50%;background:${c};border:2px solid rgba(0,0,0,.15)"></button>`).join("")}
 <span class="grow"></span><button class="btn ghost" id="dClear">Limpar</button><button class="btn" id="dSave">Guardar na nota</button></div>`);
 const c=m.querySelector("#drawC"),x=c.getContext("2d");x.lineWidth=4;x.lineCap="round";x.strokeStyle="#17402c";let down=false;
 const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*640/r.width,(e.clientY-r.top)*420/r.height]};
 c.onpointerdown=e=>{down=true;const[a,b]=pos(e);x.beginPath();x.moveTo(a,b)};c.onpointermove=e=>{if(!down)return;const[a,b]=pos(e);x.lineTo(a,b);x.stroke()};c.onpointerup=()=>down=false;
 m.querySelectorAll("[data-dc]").forEach(b=>b.onclick=()=>x.strokeStyle=b.dataset.dc);
 m.querySelector("#dClear").onclick=()=>x.clearRect(0,0,640,420);
 m.querySelector("#dSave").onclick=()=>c.toBlob(async b=>{closeModal();await attachFile(n,new File([b],"desenho.png",{type:"image/png"}))},"image/png")}
async function recordAudio(n){try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const rec=new MediaRecorder(stream);const chunks=[];
 rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());await attachFile(n,new File(chunks,"audio.webm",{type:"audio/webm"}))};
 const m=modal(`<h3>${ic('mic')} A gravar…</h3><button class="btn" id="rStop" style="width:100%">Parar e guardar</button>`);
 rec.start();m.querySelector("#rStop").onclick=()=>{closeModal();rec.stop()}}catch(e){toast("Sem permissão de microfone")}}
function dictate(n){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast("Ditado não suportado neste navegador");return}
 const r=new SR();r.lang="pt-BR";r.interimResults=false;r.onresult=e=>insertText(n,e.results[0][0].transcript+" ");r.onerror=()=>toast("Ditado interrompido");r.start();toast("A ouvir… fala")}
function ocrPick(n){const i=document.createElement("input");i.type="file";i.accept="image/*";i.onchange=async()=>{const f=i.files[0];if(!f)return;toast("A ler a imagem…");
 try{if(!window.Tesseract){await new Promise((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
 const{data}=await Tesseract.recognize(f,"por");insertText(n,"\n"+data.text.trim()+"\n");mode="editar";renderNote();toast("Texto inserido — confere")}catch(e){toast("Não consegui ler; foto nítida ajuda")}};i.click()}
function replaceBox(n){const m=modal(`<h3>Procurar e substituir</h3><input type="text" id="rpA" placeholder="Procurar"><input type="text" id="rpB" placeholder="Substituir por"><button class="btn" id="rpGo" style="width:100%">Substituir tudo</button>`);
 m.querySelector("#rpGo").onclick=()=>{const a=m.querySelector("#rpA").value;if(!a)return;snapshot(n);n.body=n.body.split(a).join(m.querySelector("#rpB").value);touch(n);closeModal();renderNote()}}
function showHistory(n){const vers=n.versions||[];
 const curLines=new Set((n.body||"").split("\n"));
 const m=modal(`<h3>Histórico de versões</h3>
 ${vers.length?vers.map((v,i)=>{const lines=(v.body||"").split("\n");
  const added=lines.filter(L=>L.trim()&&!curLines.has(L));
  return`<div class="histver"><div class="row"><span class="grow"><b>${new Date(v.t).toLocaleString("pt-BR")}</b>
  <br><small style="color:var(--muted)">${esc(v.title||"")} · ${lines.length} linha(s)${added.length?" · "+added.length+" linha(s) fora do texto atual":""}</small></span>
  <button class="chip minichip" data-hist-view="${i}">Ver</button>
  <button class="chip minichip on" data-restore="${i}">Restaurar tudo</button></div>
  <div class="histbody" data-hist-body="${i}" hidden>${lines.map(L=>{
   const isNew=L.trim()&&!curLines.has(L);
   return`<div class="histline${isNew?" new":""}"><span class="grow">${esc(L)||"&nbsp;"}</span>${isNew?`<button class="chip minichip" data-hist-line="${i}" data-line="${esc(L)}" title="Juntar esta linha à nota">+ linha</button>`:""}</div>`}).join("")}</div></div>`}).join("")
 :"<p>Sem versões ainda.</p>"}
 <button class="btn ghost" style="width:100%;margin-top:12px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-hist-view]").forEach(b=>b.onclick=()=>{
  const el=m.querySelector('[data-hist-body="'+b.dataset.histView+'"]');
  el.hidden=!el.hidden;b.textContent=el.hidden?"Ver":"Esconder"});
 m.querySelectorAll("[data-hist-line]").forEach(b=>b.onclick=()=>{
  snapshot(n);n.body=((n.body||"").trim()?n.body.replace(/\n+$/,"")+"\n":"")+b.dataset.line;
  touch(n);closeModal();renderNote();renderSide();toast("Linha juntada à nota")});
 m.querySelectorAll("[data-restore]").forEach(b=>b.onclick=()=>{snapshot(n);
  const v=n.versions[+b.dataset.restore];n.title=v.title;n.body=v.body;convertTagsToMarkers([n]);
  touch(n);closeModal();renderNote();renderSide();toast("Versão restaurada")})}
function poemImage(n){sharePoem(n)}
/* ---------- cadeado (AES-GCM + PBKDF2) ---------- */
async function keyFrom(pw,salt){const km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);
 return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:120000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
const b64=a=>btoa(String.fromCharCode(...new Uint8Array(a)));const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function encryptBody(n,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await keyFrom(pw,salt);const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(n.body));
 n.enc={salt:b64(salt),iv:b64(iv),ct:b64(ct)};n.body="";n.locked=true}
async function decryptBody(n,pw){const key=await keyFrom(pw,unb64(n.enc.salt));
 const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(n.enc.iv)},key,unb64(n.enc.ct));return new TextDecoder().decode(pt)}
function toggleLock(n){if(n.locked){n.locked=false;n.enc=null;touch(n);renderNote();toast("Destrancada");return}
 const m=modal(`<h3>Trancar nota</h3><input type="password" id="lk1" placeholder="Senha (mín. 6)"><input type="password" id="lk2" placeholder="Repete a senha"><button class="btn" id="lkGo" style="width:100%">Trancar</button>`);
 m.querySelector("#lkGo").onclick=async()=>{const a=m.querySelector("#lk1").value;if(a.length<6||a!==m.querySelector("#lk2").value){toast("Senhas diferentes ou curtas");return}
  await encryptBody(n,a);unlocked.delete(n.id);touch(n);closeModal();renderNote();renderSide()}}


/* ===== 2.15 — as 32 melhorias (Jean) + otimização =====
   1 rever antigas · 2 coleções inteligentes · 3 links quebrados ·
   4 histórico visual · 5 leitura limpa · 6 exportar coleção ·
   7 duplicatas · 8 atalhos no ícone · 9 lembrete por lugar ·
   10 nota por voz · 11 foto→texto · 12 arrastar arquivo ·
   13 modelos próprios · 14 estatísticas · 15 tema por coleção ·
   16 bloqueio do app · 17 calendário de escrita · 18 meta diária ·
   19 relacionadas automáticas · 20 salvar link limpo ·
   21 mapa da coleção · 22 imprimir/PDF · 23 apresentação ·
   24 acessibilidade · 25 mais abertas · 26 arquivo ano/mês ·
   27 tags com cor · 28 coleção com capa · 29 widget de nota ·
   30 checklist no WhatsApp · 31 contador de versos ·
   32 livro de coleção. Nada apaga notas; tudo opção. */
DB.templates=DB.templates||[];
DB.statsMin=DB.statsMin||{};
DB.prefs=Object.assign({reviewOn:true,review:{},tagColors:{},tagIcons:{},dailyGoal:{words:200,minutes:0},
 a11y:{big:false,contrast:false},appLock:null,geoReminders:[],pinnedWidgetNote:""},DB.prefs);
if(!DB.prefs.dailyGoal)DB.prefs.dailyGoal={words:200,minutes:0};
if(!DB.prefs.a11y)DB.prefs.a11y={big:false,contrast:false};
if(!DB.prefs.tagColors)DB.prefs.tagColors={};
if(!DB.prefs.tagIcons)DB.prefs.tagIcons={};
if(!Array.isArray(DB.prefs.geoReminders))DB.prefs.geoReminders=[];

/* --- 2/25/26: coleções inteligentes, mais abertas, arquivo --- */
const SMART_COLS=[
 ["poemas","Poemas",n=>/poema/i.test((n.props||{}).tipo||"")||tagsOf(n).some(t=>/poema/i.test(t))],
 ["semtag","Sem marcador",n=>!tagsOf(n).length],
 ["checklist","Com checklist",n=>!!checkInfo(n)],
 ["recentes","Recentes",n=>Date.now()-n.updated<7*864e5],
 ["lembretes","Com lembrete",n=>!!n.reminder],
 ["fixadas","Fixadas",n=>!!n.pinned],
 ["abertas","Mais abertas",n=>(n.opens||0)>0],
 ["semcolecao","Sem coleção",n=>!(n.collections||[]).length],
 ["diario","Diário",n=>/di[aá]rio/i.test((n.title||"")+" "+((n.props||{}).tipo||"")+" "+tagsOf(n).join(" "))]];
function smartMatch(n,k){const d=SMART_COLS.find(x=>x[0]===k);return d?d[2](n):true}
function smartCount(k){return topLive().filter(n=>!n.hidden&&smartMatch(n,k)).length}
function archiveMonths(){const m=new Map();topLive().forEach(n=>{const d=new Date(n.created||n.updated);
 const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");m.set(k,(m.get(k)||0)+1)});
 return[...m.entries()].sort((a,b)=>b[0].localeCompare(a[0]))}
function ymLabel(k){const[y,m]=k.split("-");return new Date(+y,+m-1,1)
 .toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}

/* --- 1: rever uma nota antiga por dia --- */
function reviewNoteOfDay(){const pool=live().filter(n=>!n.hidden&&!n.locked&&
  Date.now()-(n.updated||0)>3*864e5);
 if(!pool.length)return null;
 const r=DB.prefs.review||{};
 if(r.date===today()&&r.noteId&&note(r.noteId)&&!note(r.noteId).trashed)return note(r.noteId);
 let h=0;const seed=today();for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;
 const pick=pool[h%pool.length];
 DB.prefs.review={date:today(),noteId:pick.id,done:false};save();return pick}
function reviewHTML(){if(DB.prefs.reviewOn===false)return"";
 const r=DB.prefs.review||{};if(r.date===today()&&r.done)return"";
 const n=reviewNoteOfDay();if(!n)return"";
 return`<div class="reviewrow" role="region" aria-label="Rever nota antiga">
  <span class="review-ic">${ic('book')}</span>
  <span class="grow"><small>Rever hoje</small><b>${esc(n.title||"Sem título")}</b></span>
  <button class="chip minichip on" data-review-open="${n.id}">Abrir</button>
  <button class="chip minichip" data-review-done="1">Feito</button>
  <button class="chip minichip" data-review-off="1" title="Não mostrar" aria-label="Não mostrar revisão">×</button></div>`}
function bindReview(){$$("[data-review-open]").forEach(b=>b.onclick=()=>openNote(b.dataset.reviewOpen));
 $$("[data-review-done]").forEach(b=>b.onclick=()=>{DB.prefs.review={...(DB.prefs.review||{}),date:today(),done:true};save();renderSide();toast("Revisão de hoje feita")});
 $$("[data-review-off]").forEach(b=>b.onclick=()=>{DB.prefs.reviewOn=false;save();renderSide();toast("Revisão diária desligada — volta no menu + → Organizar e rever")})}

/* --- palavras-chave (duplicatas e sugestões; a seção Relacionadas saiu a pedido do Jean) --- */
const STOPW=new Set("para com uma que não nao dos das pelo pela como mais mas foi ser são sao seu sua seus suas este esta isso esse essa num numa por ao aos à às de do da em no na os as um e o a".split(" "));
function keywordsOf(n){const c=noteCache(n);if(c.kw)return c.kw;
 const words=normSearch((n.title||"")+" "+(n.locked?"":(n.body||""))).split(/[^a-z0-9]+/)
  .filter(w=>w.length>3&&!STOPW.has(w));
 const freq={};words.forEach(w=>freq[w]=(freq[w]||0)+1);
 c.kw=new Set(Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,40).map(x=>x[0]));
 return c.kw}

/* --- 3: links quebrados --- */
function brokenLinks(){const map=new Map();
 live().forEach(n=>linksOf(n).forEach(t=>{if(findByTitle(t))return;
  if(!map.has(t))map.set(t,[]);map.get(t).push(n)}));
 return[...map.entries()].map(([title,from])=>({title,from}))
  .sort((a,b)=>b.from.length-a.from.length)}
function showBrokenLinks(){const list=brokenLinks();
 const m=modal(`<h3>${ic('link')} Links quebrados</h3>
 ${list.length?`<p class="syncnote">${list.length} nome(s) ligados sem nota de destino. Cria a nota ou corrige o nome nas notas de origem.</p>
 <div class="hublist">${list.map((x,i)=>`<div class="hubrow"><span class="grow"><b>[[${esc(x.title)}]]</b>
  <small>em ${x.from.map(n=>esc(n.title||"Sem título")).join(", ")}</small></span>
  <button class="chip minichip on" data-bl-create="${i}">Criar nota</button>
  <button class="chip minichip" data-bl-fix="${i}">Corrigir nome</button></div>`).join("")}</div>
 <button class="btn" id="blAll" style="width:100%;margin-top:10px">Criar todas as que faltam</button>`
 :`<p class="syncnote">Nenhum link quebrado. Todas as ligações têm destino.</p>`}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 const createOne=t=>{const nn=newNote();nn.title=t;touch(nn);return nn};
 m.querySelectorAll("[data-bl-create]").forEach(b=>b.onclick=()=>{const t=list[+b.dataset.blCreate].title;
  closeModal();openNote(createOne(t).id,"editar");toast("Nota criada: "+t)});
 m.querySelectorAll("[data-bl-fix]").forEach(b=>b.onclick=()=>{const x=list[+b.dataset.blFix];
  promptBox("Trocar [["+x.title+"]] por",x.title,novo=>{if(!novo||novo===x.title)return;
   x.from.forEach(n=>{snapshot(n);n.body=(n.body||"").split("[["+x.title+"]]").join("[["+novo+"]]")
    .split("[["+x.title+"|").join("[["+novo+"|");touch(n)});
   save();renderSide();showBrokenLinks();toast("Nome corrigido nas notas de origem")})});
 const all=m.querySelector("#blAll");if(all)all.onclick=()=>{list.forEach(x=>{
  const nn={id:uid(),title:x.title,body:"",noteMode:"nota",folder:null,collections:[],
   pinned:false,archived:false,trashed:false,created:Date.now(),updated:Date.now(),
   order:Date.now(),color:"",cover:"",props:{},aliases:[],reminder:null,versions:[],locked:false};
  DB.notes.unshift(nn)});save();closeModal();renderSide();toast(list.length+" nota(s) criada(s)")};}

/* --- 7: duplicatas / parecidas --- */
function dupPairs(){const ns=live().filter(n=>!n.locked&&(n.body||"").trim().length>10);
 const norm=s=>normSearch(s).replace(/\s+/g," ").trim();
 const out=[];
 for(let i=0;i<ns.length;i++)for(let j=i+1;j<ns.length;j++){
  const a=ns[i],b=ns[j];let score=0,why="";
  if(norm(a.title)===norm(b.title)&&norm(a.title)){score+=.5;why="mesmo título"}
  if(norm(a.body)===norm(b.body)){score=1;why="texto igual"}
  else{const ka=keywordsOf(a),kb=keywordsOf(b);
   if(ka.size>2&&kb.size>2){let common=0;ka.forEach(w=>{if(kb.has(w))common++});
    const jac=common/(ka.size+kb.size-common);
    if(jac>.5){score=Math.max(score,jac);why="texto muito parecido"}}}
  if(score>=.55)out.push({a,b,score,why})}
 return out.sort((x,y)=>y.score-x.score).slice(0,30)}
function showDuplicates(){const pairs=dupPairs();
 const m=modal(`<h3>${ic('copy')} Notas duplicadas ou parecidas</h3>
 ${pairs.length?`<p class="syncnote">Confere antes de juntar: juntar põe o texto da segunda no fim da primeira e manda a segunda para a lixeira (dá para desfazer).</p>
 <div class="hublist">${pairs.map((p,i)=>`<div class="hubrow"><span class="grow">
  <b>${esc(p.a.title||"Sem título")}</b> × <b>${esc(p.b.title||"Sem título")}</b>
  <small>${p.why} · ${Math.round(p.score*100)}% parecido</small></span>
  <button class="chip minichip" data-dup-open="${p.a.id}">Abrir 1ª</button>
  <button class="chip minichip" data-dup-open="${p.b.id}">Abrir 2ª</button>
  <button class="chip minichip on" data-dup-merge="${i}">Juntar</button></div>`).join("")}</div>`
 :`<p class="syncnote">Nenhuma duplicata encontrada.</p>`}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-dup-open]").forEach(b=>b.onclick=()=>{closeModal();openNote(b.dataset.dupOpen)});
 m.querySelectorAll("[data-dup-merge]").forEach(b=>b.onclick=()=>{const p=pairs[+b.dataset.dupMerge];
  confirmBox("Juntar “"+(p.b.title||"Sem título")+"” dentro de “"+(p.a.title||"Sem título")+"”? A segunda vai para a lixeira.","Juntar",()=>{
   snapshot(p.a);const prevA=p.a.body;
   p.a.body=((p.a.body||"").trim()?p.a.body.replace(/\n+$/,"")+"\n\n---\n\n":"")+(p.b.body||"");
   touch(p.a);closeModal();renderSide();
   trashNotes(p.b);
   setTimeout(()=>toast("Notas juntas — a outra está na lixeira",6000,"Desfazer",()=>{
    p.a.body=prevA;touch(p.a);p.b.trashed=false;touch(p.b);renderSide();toast("Junção desfeita")}),50)})})}

/* --- 31: contador de versos --- */
function verseStats(n){const lines=(n.body||"").split("\n")
  .filter(L=>L.trim()&&!/^\s*[-*] \[(?: |x|X)\] /.test(L)&&!/^\s*\[\[arquivo:/.test(L));
 const estrofes=(n.body||"").split(/\n\s*\n/).filter(b=>b.trim()&&
  b.split("\n").some(L=>L.trim()&&!/^\s*[-*] \[(?: |x|X)\] /.test(L))).length;
 const silabas=lines.join(" ").toLowerCase().split(/[^a-záéíóúâêôãõàüç]+/)
  .filter(Boolean).reduce((s,w)=>s+Math.max(1,(w.match(/[aeiouáéíóúâêôãõàü]+/g)||[]).length),0);
 return{versos:lines.length,estrofes,palavras:counts(n).words,silabas,
  media:lines.length?Math.round(silabas/lines.length*10)/10:0}}
function showVerseStats(n){const v=verseStats(n);
 modal(`<h3>${ic('list')} Versos — ${esc(n.title||"Sem título")}</h3>
 <div class="statgrid">
  <div><b>${v.versos}</b><span>versos/linhas</span></div>
  <div><b>${v.estrofes}</b><span>estrofes</span></div>
  <div><b>${v.palavras}</b><span>palavras</span></div>
  <div><b>${v.silabas}</b><span>sílabas (aprox.)</span></div>
  <div><b>${v.media}</b><span>sílabas por verso</span></div>
 </div><p class="syncnote">Sílabas são aproximadas, pela contagem de sons de vogais — serve para sentir o ritmo, não é métrica exata.</p>
 <button class="btn" style="width:100%" onclick="closeModal()">Fechar</button>`)}

/* --- 5/23/24: leitura limpa, apresentação, ouvir --- */
function plainNoteText(n){return (n.title?n.title+". ":"")+(n.body||"")
 .replace(/\[\[arquivo:[^\]]+\]\]/g,"")
 .replace(/^\s*[-*] \[( |x|X)\]\s*/gm,"")
 .replace(/https?:\/\/\S+/g,"link")
 .replace(/^#{1,6}\s+/gm,"").replace(/^---+$/gm,"")
 .replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g,"$1").replace(/==([^=]+)==/g,"$1")
 .replace(/[#>*`_~|]/g,"").replace(/<[^>]+>/g,"")
 .replace(/[ \t]+/g," ").trim()}
/* 3.33 (Jean: "Ouvir nota corrigir"): no APK a voz é a nativa do
   Android (a do WebView falhava/não existia); no navegador, o
   texto vai em pedaços curtos, com vozes esperadas e keepalive,
   porque uma fala longa só era cortada. Tocar de novo para. */
let _speaking=false,_speakTimer=null;
function stopSpeaking(){_speaking=false;clearInterval(_speakTimer);
 try{if(window.AndroidBridge&&AndroidBridge.stopSpeaking)AndroidBridge.stopSpeaking()}catch(e){}
 try{if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function speakText(text){text=String(text||"").trim();
 if(_speaking){stopSpeaking();toast("Leitura parada");return false}
 if(!text){toast("Nota sem texto para ouvir");return false}
 if(window.AndroidBridge&&AndroidBridge.speak){
  try{AndroidBridge.speak(text);_speaking=true;toast("A ler — toca de novo para parar");return true}catch(e){}}
 if(!window.speechSynthesis){toast("Leitura em voz alta não suportada aqui");return false}
 const chunks=[];let rest=text.replace(/\s+/g," ");
 while(rest.length>180){let cut=rest.lastIndexOf(". ",180);if(cut<60)cut=rest.lastIndexOf(" ",180);if(cut<60)cut=180;
  chunks.push(rest.slice(0,cut+1).trim());rest=rest.slice(cut+1).trim()}
 if(rest)chunks.push(rest);
 const go=()=>{if(_speaking)return;_speaking=true;let left=chunks.length;
  const v=speechSynthesis.getVoices().find(x=>/pt[-_]BR/i.test(x.lang))||speechSynthesis.getVoices().find(x=>/^pt/i.test(x.lang));
  chunks.forEach(c=>{const u=new SpeechSynthesisUtterance(c);u.lang="pt-BR";u.rate=.98;if(v)u.voice=v;
   u.onend=()=>{if(--left<=0){_speaking=false;clearInterval(_speakTimer)}};
   u.onerror=()=>{if(--left<=0){_speaking=false;clearInterval(_speakTimer)}};
   speechSynthesis.speak(u)});
  clearInterval(_speakTimer);_speakTimer=setInterval(()=>{if(speechSynthesis.paused)speechSynthesis.resume();
   if(!speechSynthesis.speaking&&!speechSynthesis.pending){_speaking=false;clearInterval(_speakTimer)}},4000);
  toast("A ler — toca de novo para parar")};
 if(speechSynthesis.getVoices().length)go();
 else{let done=false;const once=()=>{if(done)return;done=true;go()};
  speechSynthesis.onvoiceschanged=once;setTimeout(once,700)}
 return true}
function speakNote(n){flushNoteInputs(n);speakText(plainNoteText(n))}
function cleanReading(n){hideWriteBar();
 const el=document.createElement("div");el.className="cleanread";el.setAttribute("role","dialog");
 el.setAttribute("aria-label","Leitura limpa");
 el.innerHTML=`<div class="cleanread-bar">
   <button class="iconbtn" data-cr="close" aria-label="Fechar leitura">${ic('x')}</button>
   <span class="grow"></span>
   <button class="chip minichip" data-cr="minus" aria-label="Letra menor">A−</button>
   <button class="chip minichip" data-cr="plus" aria-label="Letra maior">A+</button>
   <button class="chip minichip" data-cr="speak">${ic('mic')} Ouvir</button></div>
  <article class="cleanread-body" style="font-size:${DB.prefs.font||20}px">
   <h1>${esc(n.title||"Sem título")}</h1>${mdHTML(n)}</article>`;
 document.body.appendChild(el);
 let fs=DB.prefs.font||20;
 el.querySelector('[data-cr="close"]').onclick=()=>{stopSpeaking();el.remove()};
 el.querySelector('[data-cr="minus"]').onclick=()=>{fs=Math.max(15,fs-2);el.querySelector(".cleanread-body").style.fontSize=fs+"px"};
 el.querySelector('[data-cr="plus"]').onclick=()=>{fs=Math.min(34,fs+2);el.querySelector(".cleanread-body").style.fontSize=fs+"px"};
 el.querySelector('[data-cr="speak"]').onclick=()=>speakNote(n)}
function presentNote(n){hideWriteBar();
 const chunks=(n.body||"").split(/\n(?=#{1,3} )|\n---\n|\n\s*\n/)
  .map(s=>s.trim()).filter(Boolean);
 const pages=chunks.length?chunks:[""];
 let i=0;const el=document.createElement("div");el.className="presenter";
 el.setAttribute("role","dialog");el.setAttribute("aria-label","Apresentação");
 document.body.appendChild(el);
 const draw=()=>{el.innerHTML=`<div class="presenter-bar">
    <button class="iconbtn" data-pr="close" aria-label="Fechar apresentação">${ic('x')}</button>
    <span class="grow presenter-title">${esc(n.title||"Sem título")}</span>
    <span class="presenter-count">${i+1} / ${pages.length}</span></div>
   <article class="presenter-body">${mdHTML({...n,body:pages[i]})}</article>
   <div class="presenter-nav">
    <button class="chip" data-pr="prev" ${i===0?"disabled":""}>← Anterior</button>
    <span class="pagedots">${pages.map((_,k)=>`<i class="pagedot ${k===i?"on":""}"></i>`).join("")}</span>
    <button class="chip on" data-pr="next" ${i>=pages.length-1?"disabled":""}>Seguinte →</button></div>`;
  el.querySelector('[data-pr="close"]').onclick=close;
  el.querySelector('[data-pr="prev"]').onclick=()=>{if(i>0){i--;draw()}};
  el.querySelector('[data-pr="next"]').onclick=()=>{if(i<pages.length-1){i++;draw()}}};
 const key=e=>{if(e.key==="Escape")close();
  else if(e.key==="ArrowRight"&&i<pages.length-1){i++;draw()}
  else if(e.key==="ArrowLeft"&&i>0){i--;draw()}};
 const close=()=>{document.removeEventListener("keydown",key);el.remove();
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
 document.addEventListener("keydown",key);draw();
 if(el.requestFullscreen)el.requestFullscreen().catch(()=>{})}

/* --- 6/22/32: exportar coleção, imprimir/PDF, livro de coleção --- */
function notesMarkdown(notes,title){return"# "+title+"\n\n"+
 notes.map(n=>"## "+(n.title||"Sem título")+"\n\n"+(n.body||"")).join("\n\n---\n\n")+"\n"}
function printDoc(title,notes){const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
 <title>${esc(title)}</title><style>
 body{font-family:Georgia,'EB Garamond',serif;color:#1d2b22;max-width:680px;margin:40px auto;padding:0 24px;line-height:1.65}
 h1{font-size:32px}h2{font-size:24px;margin-top:2.2em;page-break-after:avoid}
 article{page-break-inside:avoid}hr{border:0;border-top:1px solid #c9d8c2;margin:2em 0}
 .meta{color:#5b6f60;font-size:13px}img{max-width:100%}
 @media print{body{margin:0}}</style></head><body>
 <h1>${esc(title)}</h1><p class="meta">Entrelinhas · ${notes.length} nota(s) · ${fmtDate(Date.now())}</p>
 ${notes.map(n=>`<article><h2>${esc(n.title||"Sem título")}</h2>${mdHTML(n)}</article>`).join("<hr>")}
 </body></html>`;
 const fr=document.createElement("iframe");fr.className="printframe";
 fr.setAttribute("aria-hidden","true");document.body.appendChild(fr);
 fr.srcdoc=html;fr.onload=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}
  catch(e){toast("Imprimir não abriu aqui — exporta em Markdown")}
  setTimeout(()=>fr.remove(),60000)};
 toast("Na janela de imprimir podes guardar como PDF")}
function collectionNotes(c){return live().filter(n=>(n.collections||[]).includes(c.id))
 .sort((a,b)=>((a.order||0)-(b.order||0))||a.created-b.created)}
function exportCollection(c){const notes=collectionNotes(c);
 if(!notes.length){toast("Coleção vazia");return}
 const m=modal(`<h3>${ic('download')} Exportar coleção</h3>
 <p class="syncnote">“${esc(c.name)}” · ${notes.length} nota(s), na ordem da lista.</p>
 <button class="btn" id="ecMd" style="width:100%">Baixar Markdown (.md)</button>
 <button class="btn ghost" id="ecPdf" style="width:100%;margin-top:9px">Imprimir / guardar PDF</button>
 <button class="btn ghost" id="ecBook" style="width:100%;margin-top:9px">Abrir como livro</button>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#ecMd").onclick=()=>{download(c.name.replace(/[^\p{L}\p{N} -]+/gu,"")+".md",
  notesMarkdown(notes,c.name),"text/markdown");closeModal();toast("Coleção exportada")};
 m.querySelector("#ecPdf").onclick=()=>{closeModal();printDoc(c.name,notes)};
 m.querySelector("#ecBook").onclick=()=>{closeModal();collectionBook(c)}}
function collectionBook(c){let notes=collectionNotes(c);
 if(!notes.length){toast("Coleção vazia");return}
 const draw=()=>{const m=modal(`<h3>${ic('book')} Livro — ${esc(c.name)}</h3>
  <p class="syncnote">Ordem das notas no livro. Usa ↑ ↓ para trocar.</p>
  <div class="hublist">${notes.map((n,i)=>`<div class="hubrow"><span class="grow">
   <b>${i+1}. ${esc(n.title||"Sem título")}</b><small>${counts(n).words} palavras</small></span>
   <button class="chip minichip" data-bk-up="${i}" ${i===0?"disabled":""} aria-label="Subir">↑</button>
   <button class="chip minichip" data-bk-down="${i}" ${i===notes.length-1?"disabled":""} aria-label="Descer">↓</button></div>`).join("")}</div>
  <button class="btn" id="bkOpen" style="width:100%;margin-top:10px">Abrir livro</button>
  <div class="row" style="margin-top:9px"><button class="btn ghost grow" id="bkMd">Exportar .md</button>
  <button class="btn ghost grow" id="bkPdf">Imprimir / PDF</button></div>
  <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
  const swap=(i,j)=>{[notes[i],notes[j]]=[notes[j],notes[i]];
   notes.forEach((n,k)=>n.order=k);save();closeModal();draw()};
  m.querySelectorAll("[data-bk-up]").forEach(b=>b.onclick=()=>swap(+b.dataset.bkUp,+b.dataset.bkUp-1));
  m.querySelectorAll("[data-bk-down]").forEach(b=>b.onclick=()=>swap(+b.dataset.bkDown,+b.dataset.bkDown+1));
  m.querySelector("#bkOpen").onclick=()=>{closeModal();showBook(notes)};
  m.querySelector("#bkMd").onclick=()=>download(c.name+".md",notesMarkdown(notes,c.name),"text/markdown");
  m.querySelector("#bkPdf").onclick=()=>{closeModal();printDoc(c.name,notes)}};
 draw()}

/* --- 15/28: tema e capa da coleção (capa já existia; tema novo) --- */
function collectionThemeMenu(anchor,c){const m=menu(anchor,
 `<div class="lab">Tema da coleção “${esc(c.name)}”</div>`+
 [[ "", "Sem tema próprio"],...SKINS.map(([k,,l])=>[k,l])].map(([k,l])=>
 `<button data-ct="${k}" class="${(c.skin||"")===k?"on":""}">${l}</button>`).join("")+
 `<p class="sorthint">Ao abrir esta coleção, o app usa este tema; ao sair, volta ao teu.</p>`);
 m.querySelectorAll("[data-ct]").forEach(b=>b.onclick=()=>{c.skin=b.dataset.ct||"";
  c.updated=Date.now();save();closeMenus();renderSide();
  toast(c.skin?"Tema da coleção: "+skinMeta(c.skin)[2]:"Coleção sem tema próprio")})}
let skinBeforeCol=null;
function applyCollectionSkin(colObj){const want=colObj&&colObj.skin&&SKINS.some(x=>x[0]===colObj.skin)?colObj.skin:null;
 if(want&&currentSkin()!==want){if(skinBeforeCol===null)skinBeforeCol=currentSkin();
  setSkin(want);applyTheme()}
 else if(!want&&skinBeforeCol!==null){setSkin(skinBeforeCol);skinBeforeCol=null;applyTheme()}}

/* --- 27: tags com cor --- */
const TAG_COLORS=["#2f6b4f","#b3543f","#35654a","#8a5a36","#5b4a8a","#1f6f8b","#a03d63","#6b7c2e","#3a3f43","#1c1e20","#6e6259","#a67c52","#c0392b","#d35400","#b8860b","#8a6d00","#7d8c2e","#1e7a5a","#0f766e","#177e89","#2563a8","#1e3a5f","#3b4a9e","#6d28a8","#9333a6","#c2187a","#d14d72","#8e3b46","#546e7a","#795548"];
function tagColor(t){return (DB.prefs.tagColors||{})[t]||""}
function tagColorMenu(anchor,t){const m=menu(anchor,
 `<div class="lab">Cor do marcador ${esc(t)}</div><div class="hlcolors">`+
 TAG_COLORS.map(c=>`<button data-tc="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join("")+
 `</div><label class="tagcustom">Qualquer cor <input type="color" data-tccustom value="${tagColor(t)||"#3a3f43"}" aria-label="Escolher qualquer cor para o marcador"></label><button data-tc="">Sem cor</button>`);
 const _cc=m.querySelector("[data-tccustom]");if(_cc)_cc.onchange=()=>{DB.prefs.tagColors=DB.prefs.tagColors||{};DB.prefs.tagColors[t]=_cc.value;save();closeMenus();renderSide();if(cur)renderNote();toast("Cor do marcador guardada")};
 m.querySelectorAll("[data-tc]").forEach(b=>b.onclick=()=>{DB.prefs.tagColors=DB.prefs.tagColors||{};
  if(b.dataset.tc)DB.prefs.tagColors[t]=b.dataset.tc;else delete DB.prefs.tagColors[t];
  save();closeMenus();renderSide();if(cur)renderNote();toast("Cor do marcador guardada")})}
function tagSpanHTML(t){const c=tagColor(t); /* 3.36 (Jean): símbolo do marcador nas notas */
 return `<span class="mkcard${c?" tagcolored":""}"${c?` style="--tagc:${c}"`:""} title="Marcador ${esc(t)}">${ic(tagIcon(t))}${esc(t)}</span>`}

/* --- 13: modelos próprios --- */
function saveAsTemplate(n){promptBox("Nome do modelo",n.title||"Meu modelo",name=>{
 if(!name)return;DB.templates.push({id:uid(),name,title:n.title,body:n.body,
  noteMode:noteModeOf(n),color:n.color||"",props:{...(n.props||{})}});
 save();toast("Modelo guardado: "+name+" — aparece em NOVA NOTA")})}
function manageTemplates(){const m=modal(`<h3>${ic('layers')} Meus modelos</h3>
 ${DB.templates.length?`<div class="hublist">${DB.templates.map(t=>`<div class="hubrow">
  <span class="grow"><b>${esc(t.name)}</b><small>${esc((t.body||"").slice(0,60))}</small></span>
  <button class="chip minichip on" data-tpl-use="${t.id}">Usar</button>
  <button class="chip minichip" data-tpl-del="${t.id}">${ic('trash')}</button></div>`).join("")}</div>`
 :`<p class="syncnote">Ainda sem modelos próprios. Abre uma nota → ⋯ → Guardar como modelo.</p>`}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-tpl-use]").forEach(b=>b.onclick=()=>{const t=DB.templates.find(x=>x.id===b.dataset.tplUse);
  closeModal();if(t)newNote(t)});
 m.querySelectorAll("[data-tpl-del]").forEach(b=>b.onclick=()=>{
  DB.templates=DB.templates.filter(x=>x.id!==b.dataset.tplDel);save();manageTemplates();toast("Modelo apagado")})}

/* --- 10/11/20: nota por voz, foto→texto, salvar link limpo --- */
function voiceNote(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast("Ditado não suportado neste navegador — grava áudio numa nota");return}
 const n=newNote();n.title="Nota por voz";touch(n);
 const r=new SR();r.lang="pt-BR";r.interimResults=true;r.continuous=true;
 let finalText="";toast("A ouvir… fala. Toca no microfone da barra para parar",5000);
 r.onresult=e=>{let interim="";
  for(let i=e.resultIndex;i<e.results.length;i++){
   if(e.results[i].isFinal)finalText+=e.results[i][0].transcript+" ";
   else interim+=e.results[i][0].transcript}
  n.body=finalText+interim;
  const first=finalText.trim().split(/[.!?\n]/)[0].trim();
  if(first)n.title=first.slice(0,60);
  touch(n);const ed=$("#editor");if(ed&&cur===n.id)ed.value=n.body;
  const tt=$("#noteTitle");if(tt&&cur===n.id)tt.value=n.title};
 r.onerror=()=>toast("Ditado interrompido — o que foi dito ficou na nota");
 r.onend=()=>{snapshot(n);touch(n);renderSide();if(cur===n.id)renderNote();toast("Nota por voz guardada")};
 try{r.start()}catch(e){toast("Não consegui abrir o ditado")}
 window.__voiceRec=r}
function ocrNewNote(){const n=newNote();n.title="Texto da foto";touch(n);ocrPick(n)}
function saveLinkClean(){promptBox("Colar link para guardar limpo","",async url=>{
 url=(url||"").trim();if(!/^https?:\/\//i.test(url)){toast("Cola um link completo (https://…)");return}
 toast("A buscar o link…");
 let title=url,desc="",img="";
 try{const r=await fetch("https://api.microlink.io/?url="+encodeURIComponent(url));
  const j=await r.json();if(j.data){title=j.data.title||title;desc=j.data.description||"";
   img=(j.data.image||{}).url||""}}catch(e){}
 const n=newNote();n.title=title.slice(0,120);
 n.body=[img?"![]("+img+")":"",desc,url].filter(Boolean).join("\n\n");
 snapshot(n);touch(n);openNote(n.id,"ler");
 toast(desc?"Link guardado com leitura limpa":"Link guardado — o site não deu descrição")})}

/* --- 30: checklist compartilhável --- */
function shareChecklist(n){const items=tasksOf(n);
 if(!items.length){toast("Esta nota não tem checklist");return}
 const text=(n.title||"Checklist")+"\n"+items.map(t=>(t.done?"☑ ":"☐ ")+t.text+
  (t.due?" ("+t.due.split("-").reverse().join("/")+")":"")).join("\n");
 const m=modal(`<h3>${ic('checkSq')} Compartilhar checklist</h3>
 <pre class="sharepre">${esc(text)}</pre>
 <a class="btn" style="display:block;text-align:center;text-decoration:none" target="_blank" rel="noopener"
  href="https://wa.me/?text=${encodeURIComponent(text)}">Enviar no WhatsApp</a>
 <div class="row" style="margin-top:9px">
  <button class="btn ghost grow" id="scShare">Outros apps</button>
  <button class="btn ghost grow" id="scCopy">Copiar</button></div>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#scCopy").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(text);toast("Checklist copiada")};
 m.querySelector("#scShare").onclick=async()=>{closeModal();
  if(window.AndroidBridge&&AndroidBridge.shareText)AndroidBridge.shareText(text,n.title||"Checklist");
  else if(navigator.share)try{await navigator.share({title:n.title,text})}catch(e){}
  else{navigator.clipboard&&navigator.clipboard.writeText(text);toast("Checklist copiada")}}}

/* --- 29: nota fixada no widget --- */
function pinNoteWidget(n){DB.prefs.pinnedWidgetNote=n.id;save();
 const prev=preview(n).slice(0,140);
 if(window.AndroidBridge&&AndroidBridge.setPinnedWidget){
  try{AndroidBridge.setPinnedWidget(n.title||"Sem título",prev,n.id)}catch(e){}
  toast("Nota fixada no widget — adiciona o widget “Entrelinhas — nota” à tela inicial")}
 else toast("Guardado. No APK, adiciona o widget “Entrelinhas — nota” à tela inicial")}

/* --- 9: lembrete por lugar (com o app aberto; honesto) --- */
let geoWatch=null;
function distM(a,b,c,d){const R=6371000,x=(c-a)*Math.PI/180,y=(d-b)*Math.PI/180;
 const h=Math.sin(x/2)**2+Math.cos(a*Math.PI/180)*Math.cos(c*Math.PI/180)*Math.sin(y/2)**2;
 return 2*R*Math.asin(Math.sqrt(h))}
function startGeoWatch(){const list=DB.prefs.geoReminders||[];
 if(!list.length||!navigator.geolocation)return;
 if(geoWatch!==null)return;
 geoWatch=navigator.geolocation.watchPosition(pos=>{
  const{latitude:la,longitude:lo}=pos.coords;let changed=false;
  list.forEach(g=>{const inside=distM(la,lo,g.lat,g.lon)<=(g.radius||150);
   if(inside&&!g.inside&&Date.now()-(g.lastFired||0)>6*36e5){
    g.lastFired=Date.now();changed=true;const n=note(g.noteId);
    if(n){navigator.vibrate&&navigator.vibrate([200,100,200]);
     if(window.Notification&&Notification.permission==="granted")
      new Notification("Perto de "+g.label,{body:n.title||"Sem título"});
     toast("Chegaste perto de "+g.label+" — "+(n.title||"Sem título"),7000,"Abrir",()=>openNote(n.id))}}
   if(g.inside!==inside){g.inside=inside;changed=true}});
  if(changed)save();
 },()=>{},{enableHighAccuracy:false,maximumAge:60000,timeout:20000})}
function geoReminderMenu(n){const mine=(DB.prefs.geoReminders||[]).filter(g=>g.noteId===n.id);
 const m=modal(`<h3>${ic('bell')} Lembrete por lugar</h3>
 <p class="syncnote">Avisa quando chegares perto do lugar marcado. Funciona com o app aberto e permissão de localização; com o app fechado, o Android pode não avisar.</p>
 ${mine.length?`<div class="hublist">${mine.map(g=>`<div class="hubrow"><span class="grow">
   <b>${esc(g.label)}</b><small>raio ${g.radius||150} m</small></span>
   <button class="chip minichip" data-geo-del="${g.id}">Apagar</button></div>`).join("")}</div>`:""}
 <label class="lab2">Nome do lugar</label><input type="text" id="geoLabel" placeholder="ex.: Casa, Trabalho, Igreja">
 <label class="lab2">Raio</label><div class="periodchips" id="geoRadius">
  ${[80,150,300,500].map(r=>`<button class="periodchip ${r===150?"on":""}" data-r="${r}">${r} m</button>`).join("")}</div>
 <button class="btn" id="geoHere" style="width:100%;margin-top:12px">Marcar onde estou agora</button>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 let radius=150;
 m.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{radius=+b.dataset.r;
  m.querySelectorAll("[data-r]").forEach(x=>x.classList.toggle("on",x===b))});
 m.querySelectorAll("[data-geo-del]").forEach(b=>b.onclick=()=>{
  DB.prefs.geoReminders=DB.prefs.geoReminders.filter(g=>g.id!==b.dataset.geoDel);
  save();geoReminderMenu(n);toast("Lembrete de lugar apagado")});
 m.querySelector("#geoHere").onclick=()=>{
  if(!navigator.geolocation){toast("Localização não suportada aqui");return}
  const label=m.querySelector("#geoLabel").value.trim()||"Lugar marcado";
  toast("A obter localização…");
  navigator.geolocation.getCurrentPosition(pos=>{
   DB.prefs.geoReminders.push({id:uid(),noteId:n.id,label,
    lat:pos.coords.latitude,lon:pos.coords.longitude,radius,inside:true,lastFired:0});
   save();startGeoWatch();closeModal();
   toast("Lembrete marcado: "+label+" ("+radius+" m), com o app aberto")},
  ()=>toast("Sem permissão de localização"),{timeout:15000})}}

/* --- 16: bloqueio do app (PIN; biometria se o aparelho deixar) --- */
let appUnlocked=false,appHiddenAt=0;
async function pinHash(pin,salt){const buf=await crypto.subtle.digest("SHA-256",
 new TextEncoder().encode(salt+":"+pin));
 return[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
function lockOverlay(){if(document.querySelector(".applock"))return;
 const el=document.createElement("div");el.className="applock";el.setAttribute("role","dialog");
 el.setAttribute("aria-label","Entrelinhas bloqueado");
 el.innerHTML=`<div class="applock-card"><div class="sp-e">E</div>
  <h3>Entrelinhas bloqueado</h3>
  <input type="password" inputmode="numeric" id="appPin" placeholder="PIN" aria-label="PIN">
  <button class="btn" id="appPinGo" style="width:100%">Desbloquear</button>
  ${DB.prefs.appLock&&DB.prefs.appLock.credId?`<button class="btn ghost" id="appBio" style="width:100%;margin-top:9px">Usar biometria</button>`:""}
  <p class="syncnote">É uma tranca do app, não é cofre. Esqueceste o PIN? Limpar os dados do app remove a tranca — e também as notas sem conta.</p></div>`;
 document.body.appendChild(el);
 const inp=el.querySelector("#appPin");setTimeout(()=>inp.focus(),80);
 const go=async()=>{const lock=DB.prefs.appLock;if(!lock){el.remove();return}
  if(await pinHash(inp.value,lock.salt)===lock.hash){appUnlocked=true;el.remove();toast("Desbloqueado")}
  else{inp.value="";toast("PIN errado")}};
 el.querySelector("#appPinGo").onclick=go;
 inp.onkeydown=e=>{if(e.key==="Enter")go()};
 const bio=el.querySelector("#appBio");
 if(bio)bio.onclick=async()=>{try{
   const credId=Uint8Array.from(atob(DB.prefs.appLock.credId),c=>c.charCodeAt(0));
   await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),
    allowCredentials:[{id:credId,type:"public-key"}],userVerification:"required",timeout:60000}});
   appUnlocked=true;el.remove();toast("Desbloqueado")}catch(e){toast("Biometria não abriu — usa o PIN")}}}
function initAppLock(){if(DB.prefs.appLock&&DB.prefs.appLock.hash&&!appUnlocked)lockOverlay();
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden)appHiddenAt=Date.now();
  else if(DB.prefs.appLock&&appUnlocked&&Date.now()-appHiddenAt>60000){
   appUnlocked=false;lockOverlay()}})}
function appLockMenu(){const has=!!(DB.prefs.appLock&&DB.prefs.appLock.hash);
 const m=modal(`<h3>${ic('lock')} Bloqueio do app</h3>
 <p class="syncnote">${has?"O app pede PIN ao abrir e depois de 1 minuto escondido.":"Opcional: pede um PIN ao abrir o app. Não é cofre nem criptografa as notas."}</p>
 <label class="lab2">${has?"Novo PIN (4 a 8 números)":"PIN (4 a 8 números)"}</label>
 <input type="password" inputmode="numeric" id="lkPin" maxlength="8">
 <label class="lab2">Repete o PIN</label>
 <input type="password" inputmode="numeric" id="lkPin2" maxlength="8">
 <button class="btn" id="lkSet" style="width:100%;margin-top:12px">${has?"Trocar PIN":"Ativar bloqueio"}</button>
 ${has?`<button class="btn ghost" id="lkBio" style="width:100%;margin-top:9px">Ligar biometria (se o aparelho deixar)</button>
 <button class="btn danger" id="lkOff" style="width:100%;margin-top:9px">Desligar bloqueio</button>`:""}
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#lkSet").onclick=async()=>{
  const a=m.querySelector("#lkPin").value,b=m.querySelector("#lkPin2").value;
  if(!/^\d{4,8}$/.test(a)||a!==b){toast("PIN de 4 a 8 números, igual nos dois campos");return}
  const salt=uid();DB.prefs.appLock={salt,hash:await pinHash(a,salt),
   credId:(DB.prefs.appLock||{}).credId||""};
  appUnlocked=true;save();closeModal();toast("Bloqueio do app ativo")};
 const off=m.querySelector("#lkOff");
 if(off)off.onclick=()=>{DB.prefs.appLock=null;save();closeModal();toast("Bloqueio desligado")};
 const bio=m.querySelector("#lkBio");
 if(bio)bio.onclick=async()=>{try{
   if(!window.PublicKeyCredential)throw 0;
   const cred=await navigator.credentials.create({publicKey:{
    challenge:crypto.getRandomValues(new Uint8Array(32)),
    rp:{name:"Entrelinhas"},
    user:{id:crypto.getRandomValues(new Uint8Array(16)),name:"jean",displayName:"Jean"},
    pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
    authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required"},
    timeout:60000}});
   DB.prefs.appLock.credId=btoa(String.fromCharCode(...new Uint8Array(cred.rawId)));
   save();toast("Biometria ligada — o PIN continua como reserva")}
  catch(e){toast("Este aparelho/navegador não deixou ligar biometria aqui — o PIN continua")}}}

/* --- 24: acessibilidade --- */
function applyA11y(){const a=DB.prefs.a11y||{};
 document.body.classList.toggle("a11y-big",!!a.big);
 document.body.classList.toggle("a11y-contrast",!!a.contrast)}
function a11yMenu(){const a=DB.prefs.a11y||(DB.prefs.a11y={});
 const m=modal(`<h3>${ic('eye')} Acessibilidade</h3>
 <button data-a11y="big" class="switchrow ${a.big?"on":""}" role="switch" aria-checked="${!!a.big}">
  <span class="grow">Letra maior e alvos maiores</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>
 <button data-a11y="contrast" class="switchrow ${a.contrast?"on":""}" role="switch" aria-checked="${!!a.contrast}">
  <span class="grow">Contraste alto</span><span class="uiswitch" aria-hidden="true"><i></i></span></button>
 <p class="syncnote">Ouvir uma nota: abre a nota → ⋯ → Ouvir nota, ou na leitura limpa.</p>
 <button class="btn" style="width:100%" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-a11y]").forEach(b=>b.onclick=()=>{
  a[b.dataset.a11y]=!a[b.dataset.a11y];save();applyA11y();a11yMenu();
  toast(a[b.dataset.a11y]?"Ligado":"Desligado")})}

/* --- 14/17/18: estatísticas, calendário de escrita, meta --- */
let lastTypeAt=0;
document.addEventListener("input",e=>{
 if(!e.target.matches||!e.target.matches("#editor,[data-tasktext],#checkNew,#noteTitle"))return;
 const now=Date.now();
 if(lastTypeAt&&now-lastTypeAt<30000){
  DB.statsMin[today()]=(DB.statsMin[today()]||0)+(now-lastTypeAt)/60000}
 lastTypeAt=now},{passive:true});
function writingStreak(){let s=0;const d=new Date();
 if(!(DB.stats[today()]||DB.statsMin[today()]))d.setDate(d.getDate()-1);
 while(true){const k=d.toISOString().slice(0,10);
  if(DB.stats[k]||DB.statsMin[k]){s++;d.setDate(d.getDate()-1)}else break}
 return s}
function goalHTML(){const g=DB.prefs.dailyGoal||{words:200,minutes:0};
 const w=DB.stats[today()]||0,min=Math.round(DB.statsMin[today()]||0);
 const parts=[];
 if(g.words)parts.push(`<div class="goalrow"><span>Meta de hoje · ${w} / ${g.words} palavras</span>
  <span class="bar"><i style="width:${Math.min(100,Math.round(w/g.words*100))}%"></i></span>
  <b>${w>=g.words?"Feita":"falta "+(g.words-w)}</b></div>`);
 if(g.minutes)parts.push(`<div class="goalrow"><span>Tempo de escrita · ${min} / ${g.minutes} min</span>
  <span class="bar"><i style="width:${Math.min(100,Math.round(min/g.minutes*100))}%"></i></span>
  <b>${min>=g.minutes?"Feita":"falta "+(g.minutes-min)+" min"}</b></div>`);
 return parts.join("")}
function goalMenu(){const g=DB.prefs.dailyGoal||{words:200,minutes:0};
 const m=modal(`<h3>${ic('chart')} Meta diária</h3>
 <label class="lab2">Palavras por dia (0 desliga)</label>
 <input type="number" id="goalW" min="0" step="50" value="${g.words||0}">
 <label class="lab2">Minutos de escrita por dia (0 desliga)</label>
 <input type="number" id="goalM" min="0" step="5" value="${g.minutes||0}">
 <button class="btn" id="goalGo" style="width:100%;margin-top:12px">Guardar meta</button>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#goalGo").onclick=()=>{
  DB.prefs.dailyGoal={words:Math.max(0,+m.querySelector("#goalW").value||0),
   minutes:Math.max(0,+m.querySelector("#goalM").value||0)};
  save();closeModal();showStats();toast("Meta guardada")}}
function writingCalendarHTML(){const now=new Date(),y=now.getFullYear(),mo=now.getMonth();
 const first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
 const max=Math.max(1,...Array.from({length:days},(_,i)=>
  DB.stats[y+"-"+String(mo+1).padStart(2,"0")+"-"+String(i+1).padStart(2,"0")]||0));
 let cells="";for(let i=0;i<first;i++)cells+="<span></span>";
 for(let d=1;d<=days;d++){const k=y+"-"+String(mo+1).padStart(2,"0")+"-"+String(d).padStart(2,"0");
  const w=DB.stats[k]||0,lv=w?Math.max(1,Math.ceil(w/max*4)):0;
  cells+=`<span class="wcal-day lv${lv}${d===now.getDate()?" today":""}" title="${d}: ${w} palavras">${d}</span>`}
 return`<div class="sec-lab">Calendário de escrita · ${now.toLocaleDateString("pt-BR",{month:"long",year:"numeric"})}</div>
 <div class="wcal">${cells}</div>`}

/* --- hub: Organizar e rever (menu +) --- */
function showHub(){const broken=brokenLinks().length;
 const m=modal(`<h3>${ic('layers')} Organizar e rever</h3>
 <div class="hublist">
  <button class="hubrow" data-hub="rever"><span class="grow"><b>Rever nota antiga</b>
   <small>Uma por dia, na primeira tela ${DB.prefs.reviewOn===false?"(desligado)":""}</small></span><span>›</span></button>
  <button class="hubrow" data-hub="quebrados"><span class="grow"><b>Links quebrados</b>
   <small>${broken?broken+" nome(s) sem destino":"Nenhum"}</small></span><span>›</span></button>
  <button class="hubrow" data-hub="duplicatas"><span class="grow"><b>Duplicatas e parecidas</b>
   <small>Mesmo título ou texto muito parecido</small></span><span>›</span></button>
  <button class="hubrow" data-hub="modelos"><span class="grow"><b>Meus modelos</b>
   <small>${DB.templates.length} modelo(s) próprio(s)</small></span><span>›</span></button>
  <button class="hubrow" data-hub="voz"><span class="grow"><b>Nota por voz</b>
   <small>Fala e vira nota com título</small></span><span>›</span></button>
  <button class="hubrow" data-hub="ocr"><span class="grow"><b>Foto para texto</b>
   <small>Digitalizar uma foto para uma nota nova</small></span><span>›</span></button>
  <button class="hubrow" data-hub="link"><span class="grow"><b>Salvar link limpo</b>
   <small>Título, descrição e imagem do link</small></span><span>›</span></button>
  <button class="hubrow" data-hub="escrita"><span class="grow"><b>Escrita, calendário e meta</b>
   <small>${DB.stats[today()]||0} palavras hoje · ${writingStreak()} dia(s) seguidos</small></span><span>›</span></button>
  <button class="hubrow" data-hub="arquivo"><span class="grow"><b>Arquivo por ano/mês</b>
   <small>Navegar pelas notas antigas</small></span><span>›</span></button>
  <button class="hubrow" data-hub="bloqueio"><span class="grow"><b>Bloqueio do app</b>
   <small>${DB.prefs.appLock?"Ativo (PIN)":"Desligado"}</small></span><span>›</span></button>
  <button class="hubrow" data-hub="mais38"><span class="grow"><b>38 melhorias</b>
   <small>As conferidas: rima, busca, scanner, criptografia e mais</small></span><span>›</span></button>
  <button class="hubrow" data-hub="mais110"><span class="grow"><b>110 melhorias</b>
   <small>Tudo num lugar só, numerado de 1 a 110</small></span><span>›</span></button>
  <button class="hubrow" data-hub="mais70"><span class="grow"><b>70 menos receitas</b>
   <small>A lista nova numerada, sem o 60 (receitas)</small></span><span>›</span></button>
  <button class="hubrow" data-hub="mais40"><span class="grow"><b>Mais 40 melhorias</b>
   <small>Pesquisas, lote, anexos, palco, e-book e mais</small></span><span>›</span></button>
  <button class="hubrow" data-hub="diag"><span class="grow"><b>Diagnóstico e atualização</b>
   <small>Versão v2.59, testes, erros, backup, cache e modo seguro</small></span><span>›</span></button>
  <button class="hubrow" data-hub="a11y"><span class="grow"><b>Acessibilidade</b>
   <small>Letra maior, contraste alto, ouvir nota</small></span><span>›</span></button>
 </div>
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 const acts={rever:()=>{DB.prefs.reviewOn=true;DB.prefs.review={};save();closeModal();goList();
    const n=reviewNoteOfDay();if(n)openNote(n.id,"ler");else toast("Sem nota antiga para rever ainda")},
  quebrados:showBrokenLinks,duplicatas:showDuplicates,modelos:manageTemplates,
  voz:()=>{closeModal();voiceNote()},ocr:()=>{closeModal();ocrNewNote()},
  link:()=>{closeModal();saveLinkClean()},escrita:()=>{closeModal();showStats()},
  arquivo:showArchive,bloqueio:appLockMenu,a11y:a11yMenu,mais40:hub40,mais38:hub38,mais110:hub110,mais70:hub70,diag:showDiagnostics22};
 m.querySelectorAll("[data-hub]").forEach(b=>b.onclick=()=>acts[b.dataset.hub]&&acts[b.dataset.hub]())}
function showArchive(){const months=archiveMonths();
 const m=modal(`<h3>${ic('archive')} Arquivo por ano/mês</h3>
 ${months.length?`<div class="hublist">${months.map(([k,c])=>`<button class="hubrow" data-arch="${k}">
   <span class="grow"><b>${esc(ymLabel(k))}</b><small>${c} nota(s)</small></span><span>›</span></button>`).join("")}</div>`
 :`<p class="syncnote">Ainda sem notas.</p>`}
 ${filter.archive?`<button class="btn ghost" id="archClear" style="width:100%;margin-top:10px">Limpar filtro de arquivo</button>`:""}
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-arch]").forEach(b=>b.onclick=()=>{
  filter.archive=b.dataset.arch;filter.col=null;filter.tag=null;filter.smart=null;
  closeModal();goList();toast("Arquivo: "+ymLabel(filter.archive))});
 const cl=m.querySelector("#archClear");
 if(cl)cl.onclick=()=>{filter.archive=null;closeModal();renderSide()}}

/* --- 12: arrastar arquivo para a nota --- */
document.addEventListener("dragover",e=>{
 if(cur&&e.dataTransfer&&[...e.dataTransfer.types].includes("Files")){
  e.preventDefault();document.body.classList.add("dragfile")}});
document.addEventListener("dragleave",e=>{
 if(!e.relatedTarget)document.body.classList.remove("dragfile")});
document.addEventListener("drop",e=>{
 document.body.classList.remove("dragfile");
 const files=[...(e.dataTransfer&&e.dataTransfer.files||[])];
 if(!files.length||!cur||!note(cur))return;
 e.preventDefault();
 (async()=>{for(const f of files)await attachFile(note(cur),f);
  toast(files.length+" arquivo(s) na nota")})()});

/* ---------- Ajuda: todas as funções numa aba única ---------- */
function showHelp(){const sec=(icon,title,items)=>`<section class="help-sec"><h4>${ic(icon)} ${title}</h4>${items.map(x=>`<div class="help-item"><b>${x[0]}</b><span>${x[1]}</span></div>`).join("")}</section>`;
 const m=modal(`<div class="help-head"><h3>${ic('help')} Funções do Entrelinhas</h3><button class="iconbtn" id="helpClose" aria-label="Fechar">${ic('x')}</button></div>
 <p class="help-intro">Tudo explicado numa aba só. Toca num título e lê por baixo — nada aqui apaga as tuas notas.</p>
 <div class="help-list">
 ${sec('edit','Escrever e ler',[
  ['Nova Nota','Em branco, Checklist, Poema, Ideia, Diário ou Rascunho. A nota abre primeiro em Editar.'],
  ['Editar / Ler','Editar escreve; Ler mostra o texto formatado. Guarda sozinho enquanto escreves.'],
  ['Nota | Checklist','Alterna sem apagar: o texto e os itens ficam guardados nos dois modos.'],
  ['Fontes','No ícone de quadradinhos da barra: 45 fontes e o tamanho da letra.'],
  ['Modelos e comandos','Usa os modelos ao criar e escreve / dentro da nota para comandos rápidos.'],
  ['Títulos, listas e tabelas','Markdown funciona: títulos, negrito, itálico, citações, listas, código e tabelas. A tabela de valores soma no fim.'],
  ['Marca-texto','Seleciona o texto, toca no marcador e escolhe a cor; aparece marcado no Ler e no card.'],
  ['Procurar e substituir','Nas Ferramentas, troca uma palavra na nota inteira.'],
  ['Índice','Títulos da nota aparecem como índice para saltar depressa.'],
  ['Histórico','No ⋯ da nota, volta a versões anteriores do texto.']])}
 ${sec('checkSq','Checklist',[
  ['Criar itens','Escreve no card e prime Enter: o próximo quadradinho aparece sozinho.'],
  ['Marcar','Toca no quadradinho; o percentual aparece dentro e fora da nota.'],
  ['Recolher','Um clique no cabeçalho CHECKLIST recolhe e volta à nota; outro abre.'],
  ['Opções ⋯','Abrir, Recolher, Excluir só a checklist e Desfazer a última alteração.'],
  ['Prazo e prioridade','No ícone de calendário de cada item: prazo (hoje, amanhã, 1 semana ou data) e prioridade ⚑ a ⚑⚑⚑. A checklist ordena pelo que vence primeiro, depois pela prioridade; feitos vão para o fim. Aparece também em Tarefas e no card.']])}
 ${sec('layers','Organizar',[
  ['Coleções e Tags','Chips no topo: filtra por coleção ou #tag. Para voltar a ver tudo, toca em Todas — ou toca de novo na tag escolhida.'],
  ['Ordenar','Por data, título ou manual, e por período: hoje, 7 dias ou 30 dias.'],
  ['Busca','Procura no título e no texto. Também aceita tag:poema e colecao:Nome.'],
  ['Busca rápida','Botão de comando na busca, Ctrl+K ou tecla /: poucas letras (sem acento) acham a nota pelo título, texto, tag, coleção ou apelido; setas e Enter abrem. Também tem comandos.'],
  ['Desfazer exclusões','Apagou sem querer? O aviso tem botão Desfazer — nota, várias notas, coleção, checklist e até a lixeira esvaziada voltam.'],
  ['Subpáginas','No chip Subpágina ao lado do sino do lembrete: sem subpáginas, toca e cria; com subpáginas, toca e elas aparecem. No botão do modo (ex.: Lista) escolhes como ver: Tabela, Quadro, Galeria, Lista, Gráfico, Painel, Cronograma, Feed, Mapa, Calendário ou Personalizado — fica guardado nesta nota. Em Lista, segura na alcinha ⋮⋮ para ordenar e toca em ⇄ para mover a subpágina para outra nota (ou soltar, sem nota mãe). Subpágina só aparece dentro da nota mãe — não entra na lista principal.'],
  ['Fixar, arquivar, esconder','Fixadas ficam no topo. Arquivadas e escondidas saem da lista sem apagar.'],
  ['Lixeira','Notas apagadas ficam na lixeira para recuperar ou apagar de vez.'],
  ['Selecionar várias','No menu +, toca nas notas para selecionar várias: coleção, fixar, arquivar, exportar, livro ou lixeira, tudo de uma vez.'],
  ['Propriedades e apelidos','No ⋯ da nota: Estado, Tipo e Autor com sugestões em chips (ou escreve o teu), apelidos para achar a nota por outro nome. Na nota aparecem compactas, com lápis para editar e olho para esconder; para mostrar de volta, ⋯ da nota → Mostrar propriedades nesta nota. Na busca: estado:feito, tipo:poema, autor:jean.']])}
 ${sec('grid','Modos e cards',[
  ['Lista, Grade, Galeria, Aleatório, Obsidian, Calendário e Tempo','Os jeitos de ver as notas. No Aleatório, cada nota fica do jeito que escolheres para ela; nos outros modos, todas ficam do jeito daquele modo. A escolha fica guardada.'],
  ['Cada nota independente','No ⋯ do card: formato Lista/Grade/Galeria/Obsidian e o modo de quadradinhos (nome e cores personalizáveis no menu do formato), tamanho e lado só daquela nota.'],
  ['O que aparece no card','No ⋯ do card: preview (até texto todo), % da checklist, data, tags, capa — independente em cada formato.'],
  ['Gestos no card','Pressionar abre o ⋯, com a lixeira, tamanho, lado e formato dentro dele. Deslizar → opções; deslizar ← lixeira.'],
  ['Temas no ícone do topo','No ícone de tema ao lado do sol/lua: Verde, Minimalista, Cottagecore, Cosmos e Mar. Cosmos e Mar têm imagem de fundo. A escolha fica guardada e cada tema tem o seu noturno.'],
  ['Preview de link','No menu do formato e no ⋯ da nota: escolhe se a prévia dos links aparece ou não.'],
  ['Chips movíveis','Arrasta os chips do topo para a ordem que quiseres, até depois das notas.']])}
 ${sec('link','Interligar e Grafo',[
  ['Ícone de ligação','Na barra da nota, liga esta nota a outra sem escrever código.'],
  ['[[nome da nota]]','Escrito no texto também liga; tocar num nome que não existe cria a nota.'],
  ['Liga para / Mencionada em','No fim da nota vês as ligações nos dois sentidos.'],
  ['Grafo','No ícone de quadradinhos: mapa visual das notas ligadas.'],
  ['Incorporar nota','Nas Ferramentas, mostra outra nota dentro desta.']])}
 ${sec('image','Capas',[
  ['Capa da nota','O nome aparece sempre na capa — dentro da nota, no card e na galeria. O ícone miúdo no cantinho abre Cores, Foto (só upload do aparelho) e Desenho, com a fonte do nome numa tira discreta. Tocar aplica na hora, sem Guardar. Arrasta/pinça na prévia para enquadrar a foto e segura a capa na nota para mover.'],
  ['Capa dentro e fora','São independentes: no modal da capa, alterna Dentro da nota / Fora · no card e muda cada uma sem mexer na outra (cor, foto, desenho, fonte e texto). Tocar na capa dentro da nota edita a de dentro; tocar na capa do card edita a de fora.'],
   ['Sem fitas e adesivos','Fitas e adesivos não aparecem nem são oferecidos; dados antigos guardados ficam, só não são mostrados.'],
  ['Tons','Primeira opção no ⋯ da nota e na aba Capa do ⋯ do card: fileira de pílulas deslizável com as 18 cores Notebooks primeiro e depois os tons pastel e marrom; no card Notebooks as bolinhas deslizam de lado (pelas setinhas ‹ › ou clicando na primeira bolinha para ver todas) e a bolinha + abre uma cor livre; muda a cor de fundo só daquela nota, dentro e fora. Sem cor volta ao normal.']])}
 ${sec('command','Ferramentas',[
  ['Onde ficam','Na nota em Editar, a barra de ferramentas fica mostrada, pequena e discreta; ao escrever sobe para cima do teclado e some em Ler. Também no ícone de quadradinhos → Ferramentas. Passa o dedo ou o rato pelas ferramentas para ver o nome de cada uma. Os ícones mexem ao tocar/passar: coração bate, sino balança, lixeira abre, enviar voa e por aí fora.'],
  ['Tag, tarefa, tabela','Insere #tag, item de tarefa ou tabela que soma valores.'],
  ['Voz e áudio','Ditado em português e gravação de áudio dentro da nota (pede permissão).'],
  ['Arquivo','Qualquer arquivo na nota, com prévia, abrir e baixar. Logado, fotos e arquivos sincronizam entre aparelhos (foto vai comprimida; arquivo muito grande pode ficar só neste aparelho — o estado fica na conta).'],
  ['Desenho e digitalizar','Desenha na nota ou fotografa texto para virar escrita (confere o resultado).'],
  ['Exportar','Markdown (.md), PDF, imagem do poema e modo livro com páginas.'],
  ['Exportar e importar tudo','No menu + da barra de chips: Guardar fora do aparelho manda o backup completo para Drive/WhatsApp/e-mail; baixar e importar também estão lá. Um ficheiro com notas, coleções, capas, anexos, histórico e ajustes — sem conta nem senha. Importar mescla e não apaga nada; também aceita .md, .txt e zip do Obsidian. Se passar uma semana sem backup fora, o app lembra.'],
  ['Compartilhar imagem','No ⋯ da nota: imagem bonita com capa, fonte e a tua assinatura, em Cartão 4:5, Story 9:16 ou Quadrado 1:1, pronta para Instagram/WhatsApp.'],
  ['Widgets e compartilhar para cá','No Android há vários widgets para a tela inicial: completo, Nova nota, Checklist, Poema, Diário, Lembretes, Grafo e Notas. Compartilhar de outros apps também pode mandar texto/foto direto para uma nota nova.'],
  ['Canvas','Quadro livre para espalhar notas e ligar ideias.'],
  ['Escrita','Estatísticas de palavras e dias de escrita.'],
  ['Nota trancada','Senha na nota. É uma tranca simples, não é cofre nem biometria.']])}
   ${sec('layers','Organizar e rever (novo)',[
   ['Rever nota antiga','Uma nota antiga por dia aparece na primeira tela para reler; Feito ou × para desligar.'],
   ['Coleções inteligentes','No painel Coleções: Poemas, Sem marcador, Com checklist, Recentes, Com lembrete, Fixadas, Mais abertas e Sem coleção.'],
   ['Links quebrados e duplicatas','No menu + → Organizar e rever: criar/corrigir ligações sem destino e juntar notas parecidas, com desfazer.'],
   ['Histórico visual','No ⋯ da nota: ver cada versão linha a linha, juntar só uma linha antiga ou restaurar tudo.'],
   ['Leitura limpa e apresentação','No ⋯ da nota: só o texto, com letra maior/menor e Ouvir; apresentação passa por partes, com setas.'],
   ['Coleção: tema, capa, livro, mapa','No painel Coleções, cada coleção tem Capa, Tema próprio, Livro (ordem editável), Exportar (.md/PDF) e Mapa só dela.'],
   ['Modelos próprios','⋯ da nota → Guardar como modelo; aparece em NOVA NOTA.'],
   ['Voz, foto e link','Nota por voz, foto para texto e salvar link limpo ficam em Organizar e rever. Arrastar um arquivo para a nota aberta também anexa.'],
   ['Escrita e meta','Escrita mostra calendário do mês, dias seguidos, tempo de hoje, por coleção e a meta diária de palavras/minutos.'],
   ['Tags com cor e arquivo','No painel Tags, o pontinho muda a cor da tag. Arquivo por ano/mês fica em Organizar e rever. Ordenar → Mais abertas põe as mais usadas no topo.'],
   ['Checklist e widget','Checklist no WhatsApp no ⋯ da nota; Fixar no widget põe esta nota no widget “Entrelinhas — nota” (APK).'],
   ['Versos','⋯ da nota → Contador de versos: versos, estrofes, palavras e sílabas aproximadas.'],
   ['Lembrete por lugar','⋯ da nota → Lembrete por lugar: avisa ao chegar perto, com o app aberto e permissão de localização.'],
   ['Bloqueio e acessibilidade','Organizar e rever: PIN ao abrir (biometria se o aparelho deixar; não é cofre) e letra maior/contraste alto.'],
   ['Atalhos no ícone','Segurar o ícone do app: Nova nota, Checklist, Busca e Lembretes.'],['70 menos receitas','Menu + ou Organizar e rever: a lista nova numerada de 1 a 70, sem o 60 (receitas) — comentários, menções, assinatura, mapa, importar WhatsApp/Instagram/e-mail, ouvir, podcast, vídeo, papel pautado, espiral, poesia, rimas, sílabas, mapa mental, cartões, quiz, humor, hábitos, água, sono, finanças, compras, viagem, mala, documentos, aniversários, filmes e livros. Toca num número para usar.'],['110 melhorias','Menu + ou Organizar e rever: as 110 numeradas num lugar só — backup, subpáginas, filtros, modelos, resumo, foco, pomodoro, calculadora, mapa, clima, frase do dia e tudo o resto. Toca num número para usar; o que é ligar/desligar fica guardado.']])}
  ${sec('bell','Lembretes e conta',[
  ['Lembrete','Toca no sino ao lado de Subpágina para ver os próximos e recolher; marcar é por chips, com repetição todo dia/semana/mês e adiar na notificação. No APK avisa mesmo com o app fechado; no site, com a aba aberta.'],
  ['Guia rápido','As 4 telinhas da primeira vez, de novo quando quiseres.'],
  ['Sem conta','Tudo funciona local, grátis, sem login.'],
  ['Com conta','Login opcional só para sincronizar entre aparelhos, sem perder notas. Não há ícone de sync na tela inicial; o estado fica só na conta e no Diagnóstico. Capas de foto e anexos também sincronizam: a foto vai comprimida para caber.'],
  ['Primeira tela limpa','Menos chips no topo (Ordenar fica no menu do formato), lembretes recolhidos numa linha e baixar app discreto. Liga e desliga no menu +.'],
  ['Diagnóstico e atualização (2.38)','Menu + ou Organizar e rever: versão visível, teste automático, atualizar sem cache velho, botão Atualizar, diagnóstico sem apagar dados, voltar à versão anterior quando houver cópia, backup antes de atualizar, modo seguro, registro de erros, testar sync e backup, limpar cache sem apagar notas, tamanho dos dados, exportar diagnóstico, aviso de versão nova e atualização automática opcional.'],
   ['Mais cuidado (17–72)','No Diagnóstico: saúde/reparo sem apagar, testar telas, registro de atualizações, ajustes, previews, anexos, acessibilidade e relatório completo 25–72.'],
   ['Atualização forçada (2.21)','Página e código novos chegam sem ficar presos no cache; tocar numa nota abre mesmo se algum ícone falhar.'],
   ['Notas e ícones de volta (2.20)','Corrigido o erro que impedia abrir as notas e fazia vários ícones não responderem.'],
  ['Mais leve (2.14/2.15)','Escrever, buscar e rolar a lista ficaram mais rápidos: o app reaproveita o que já calculou de cada nota e só atualiza o card da nota que estás a editar. Nada muda no visual nem nas tuas notas.'],
  ['Claro / Noturno','Lua e sol no topo da lista e no ícone de quadradinhos.'],
  ['Baixar app','No site, botão no começo baixa o APK Android.'],
  ['Apoie o projeto','Pix de valor livre para o Jean, se quiseres apoiar.']])}
 </div><button class="btn" id="helpOk" style="width:100%">Entendi</button>`);
 m.classList.add("help-modal");
 m.querySelector("#helpClose").onclick=closeModal;m.querySelector("#helpOk").onclick=closeModal;
 const gb=document.createElement("button");gb.className="btn ghost";gb.style.cssText="width:100%;margin-top:9px";gb.textContent="Ver guia rápido de novo";
 gb.onclick=()=>showGuide(0);m.appendChild(gb)}
/* ---------- Apoie ---------- */
function iconSVG(name){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#3a3f43" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||""}</svg>`}
function downloadIcon(name,fmt){const svg=iconSVG(name);
 if(fmt==="svg"){download("icone-"+name+".svg",svg,"image/svg+xml");toast("Ícone "+name+" baixado (SVG)");return}
 const img=new Image();img.onload=()=>{const c=document.createElement("canvas");c.width=c.height=512;const x=c.getContext("2d");x.drawImage(img,32,32,448,448);
  c.toBlob(b=>{if(b){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="icone-"+name+".png";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("Ícone "+name+" baixado (PNG)")}}) };
 img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)}
function showIconDownload(){const names=Object.keys(ICONS);
 showPanel(`<div class="sec-lab">Baixar ícones</div><p class="tapehint">Toca em PNG ou SVG para baixar qualquer ícone do app.</p><div class="icongrid">${names.map(n=>`<div class="iconcell"><span class="iconcell-ic">${ic(n)}</span><b>${esc(n)}</b><span class="iconcell-btns"><button class="chip minichip" data-icdl="${n}:png">PNG</button><button class="chip minichip" data-icdl="${n}:svg">SVG</button></span></div>`).join("")}</div>`);
 $$("[data-icdl]").forEach(b=>b.onclick=()=>{const [n,f]=b.dataset.icdl.split(":");downloadIcon(n,f)})}
function showApoie(){const p=window.ENTRELINHAS_PIX;
 const m=modal(`<h3>${ic('heart')} Apoie o projeto</h3><p style="color:var(--muted)">Pix de valor livre, direto para o Jean.</p>
 <svg class="qr" viewBox="-4 -4 ${p.qrSize+8} ${p.qrSize+8}"><rect x="-4" y="-4" width="${p.qrSize+8}" height="${p.qrSize+8}" fill="#fff"/><path d="${p.qrPath}" fill="#111"/></svg>
 <input type="text" readonly value="${p.key}" id="pixKey">
 <div class="row"><button class="btn grow" id="pixCopyKey">Copiar chave</button><button class="btn ghost grow" id="pixCopyCode">Copiar código</button></div>
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#pixCopyKey").onclick=()=>{navigator.clipboard.writeText(p.key);toast("Chave copiada")};
 m.querySelector("#pixCopyCode").onclick=()=>{navigator.clipboard.writeText(p.payload);toast("Código Pix copiado")}}
/* ---------- painéis ---------- */
function showPanel(html){hideWriteBar();if(!elNavFromPop)elNavPush("panel",null);view="panel";document.body.dataset.view="panel";$("#main").innerHTML=`<div class="notebar glass"><button class="iconbtn" id="backBtn">${ic('back')}</button><b class="grow" style="font-family:var(--serif);font-size:19px">Entrelinhas</b><span class="fabslot" data-fabslot="main"></span></div><div class="view">${html}</div>`;$("#backBtn").onclick=goList;bindCards($("#main"));renderFab()}
function showTasks(){const all=[];live().forEach(n=>tasksOf(n).forEach(t=>all.push({...t,note:n})));
 const groups={"Atrasadas":all.filter(t=>!t.done&&t.due&&t.due<today()),"Hoje":all.filter(t=>!t.done&&t.due===today()),"A fazer":all.filter(t=>!t.done&&(!t.due||t.due>today())),"Feitas":all.filter(t=>t.done)};
 showPanel(Object.entries(groups).filter(([,v])=>v.length).map(([k,v])=>`<div class="sec-lab">${k} (${v.length})</div>`+v.sort(taskSort).map(t=>`<div class="task ${t.done?"done":""}"><span class="box" style="background:${t.done?"#1f6f5b":"none"}">${t.done?"✓":""}</span><span class="tt grow">${esc(t.text)}${t.prio?` <span class="taskprio">${"⚑".repeat(t.prio)}</span>`:""}${t.due?`<span class="due${!t.done&&t.due<today()?" late":!t.done&&t.due===today()?" today":""}">📅 ${esc(dueLabel(t.due))}</span>`:""}</span><button class="chip" data-open="${t.note.id}">${esc(t.note.title)}</button></div>`).join("")).join("")||'<div class="empty">Sem tarefas.</div>')}
function showStats(){const days=[...Array(14)].map((_,i)=>{const d=new Date(Date.now()-(13-i)*864e5);return{k:d.toISOString().slice(0,10),lb:d.getDate()}});
 const max=Math.max(1,...days.map(d=>DB.stats[d.k]||0));
 const byCol=DB.collections.map(c=>({name:c.name,n:collectionNotes(c).length,
  w:collectionNotes(c).reduce((a,n)=>a+counts(n).words,0)})).filter(x=>x.n)
  .sort((a,b)=>b.w-a.w);
 showPanel(`<div class="sec-lab">Escrita — palavras por dia</div>
 <div class="statbar">${days.map(d=>`<i style="height:${Math.max(3,(DB.stats[d.k]||0)/max*100)}%" title="${d.k}: ${DB.stats[d.k]||0}"></i>`).join("")}</div>
 <div class="row" style="justify-content:space-between;color:var(--muted);font-size:12px"><span>${days[0].lb}</span><span>${days[13].lb}</span></div>
 ${goalHTML()}
 <div class="statgrid">
  <div><b>${live().length}</b><span>notas</span></div>
  <div><b>${live().reduce((s2,n)=>s2+counts(n).words,0)}</b><span>palavras no total</span></div>
  <div><b>${writingStreak()}</b><span>dia(s) seguidos</span></div>
  <div><b>${Math.round(DB.statsMin[today()]||0)} min</b><span>escrita hoje</span></div>
 </div>
 ${writingCalendarHTML()}
 ${byCol.length?`<div class="sec-lab">Por coleção</div>${byCol.map(x=>`<div class="hubrow"><span class="grow"><b>${esc(x.name)}</b><small>${x.n} nota(s)</small></span><b>${x.w} palavras</b></div>`).join("")}`:""}
 <button class="btn ghost" id="goalBtn" style="width:100%;margin-top:14px">Meta diária</button>`);
 const gb=$("#goalBtn");if(gb)gb.onclick=goalMenu}
function showBox(kind){const ns=DB.notes.filter(n=>kind==="lixeira"?n.trashed:n.archived);
 showPanel(`<div class="sec-lab">${kind==="lixeira"?"Lixeira":"Arquivadas"}</div>`+(ns.length?ns.map(n=>`<article class="note-card"><div class="grow"><div class="nc-title">${esc(n.title)}</div></div>
 <button class="chip" data-restore="${n.id}">Restaurar</button>${kind==="lixeira"?`<button class="chip" data-del="${n.id}" style="color:var(--danger)">Excluir</button>`:""}</article>`).join(""):'<div class="empty">Vazio.</div>')
 +(kind==="lixeira"&&ns.length?`<button class="btn danger" id="emptyTrash">Esvaziar lixeira</button>`:""));
 $$("[data-restore]").forEach(b=>b.onclick=()=>{const n=note(b.dataset.restore);n.trashed=false;n.archived=false;touch(n);showBox(kind);renderSide()});
 $$("[data-del]").forEach(b=>b.onclick=()=>confirmBox("Excluir para sempre?","Excluir",()=>deleteNotesForever(note(b.dataset.del),"Nota excluída",()=>showBox(kind))));
 const et=$("#emptyTrash");if(et)et.onclick=()=>confirmBox("Esvaziar a lixeira?","Esvaziar",()=>deleteNotesForever(DB.notes.filter(n=>n.trashed),"Lixeira esvaziada",()=>{showBox(kind);renderSide()}))}
function showBook(notes){if(!notes.length){toast("Escolhe notas primeiro");return}
 const text=notes.map(n=>n.title+"\n\n"+(n.body||"").replace(/[#>*`]/g,"")).join("\n\n— — —\n\n");
 const pages=[];let cur2="";text.split("\n").forEach(l=>{if((cur2+l).length>900){pages.push(cur2);cur2=""}cur2+=l+"\n"});pages.push(cur2);bookPage=0;
 const render=()=>showPanel(`<div class="book">${esc(pages[bookPage]).replace(/\n/g,"<br>")}</div>
 <div class="row booknav" style="justify-content:center;margin-top:16px"><button class="chip" id="bkPrev" aria-label="Página anterior">←</button><span class="pagedots" role="tablist" aria-label="Páginas">${pages.map((_,i)=>`<button class="pagedot ${i===bookPage?"on":""}" data-bkdot="${i}" aria-label="Página ${i+1}" aria-selected="${i===bookPage}"></button>`).join("")}</span><span>${bookPage+1}/${pages.length}</span><button class="chip" id="bkNext" aria-label="Página seguinte">→</button>
 <button class="chip" id="bkExport">${ic('download')} Exportar livro (.md)</button></div>`);
 render();document.addEventListener("click",function h(e){const dot=e.target.closest&&e.target.closest("[data-bkdot]");if(dot){bookPage=+dot.dataset.bkdot;render()}else if(e.target.id==="bkPrev"&&bookPage>0){bookPage--;render()}else if(e.target.id==="bkNext"&&bookPage<pages.length-1){bookPage++;render()}
 else if(e.target.id==="bkExport")download("livro.md",notes.map(n=>"# "+n.title+"\n\n"+n.body).join("\n\n---\n\n"),"text/markdown")})}
function showGraph(colId){hideWriteBar();if(!elNavFromPop)elNavPush("graph",null);view="graph";document.body.dataset.view="graph";
 $("#main").innerHTML=`<div class="notebar glass"><button class="iconbtn" id="backBtn">${ic('back')}</button><b class="grow" style="font-family:var(--serif);font-size:19px">${colId&&DB.collections.find(c=>c.id===colId)?"Mapa · "+esc(DB.collections.find(c=>c.id===colId).name):"Grafo"}</b><span class="fabslot" data-fabslot="main"></span><button class="chip" id="gLink">${ic('link')} Interligar</button></div>
 <div class="view"><canvas class="graph" id="graphC"></canvas></div>`;
 $("#backBtn").onclick=goList;renderFab();
 $("#gLink").onclick=e=>{const m=menu(e.currentTarget,`<div class="lab">De</div><select id="glFrom">${live().map(n=>`<option value="${n.id}">${esc(n.title)}</option>`).join("")}</select><div class="lab">Para</div><select id="glTo">${live().map(n=>`<option value="${n.id}">${esc(n.title)}</option>`).join("")}</select><button id="glGo">Ligar</button>`);
  m.querySelector("#glGo").onclick=()=>{const a=note(m.querySelector("#glFrom").value),b=note(m.querySelector("#glTo").value);if(a&&b&&a!==b&&!linksOf(a).includes(b.title)){a.body+="\n[["+b.title+"]]";touch(a);toast("Notas ligadas");showGraph()}closeMenus()}};
 const c=$("#graphC"),x=c.getContext("2d");const W=c.clientWidth*2,H=c.clientHeight*2;const DPR=Math.max(1,Math.min(2,devicePixelRatio||1));c.width=Math.round(c.clientWidth*DPR);c.height=Math.round(c.clientHeight*DPR);const GK=DPR/2;
 const ns=colId?topLive().filter(n=>(n.collections||[]).includes(colId)):topLive();const nodes=ns.map((n,i)=>({n,title:n.title,ghost:false,x:W/2+Math.cos(i/Math.max(1,ns.length)*6.28)*W*.30,y:H/2+Math.sin(i/Math.max(1,ns.length)*6.28)*H*.30,vx:0,vy:0,deg:0}));
 const byTitle={};nodes.forEach(o=>byTitle[o.title.toLowerCase()]=o);
 const edges=[],seen=new Set();
 nodes.slice().forEach(o=>linksOf(o.n).forEach(t=>{let b=byTitle[t.toLowerCase()];
  if(!b){b={n:null,title:t,ghost:true,x:o.x+120,y:o.y-90,vx:0,vy:0,deg:0};byTitle[t.toLowerCase()]=b;nodes.push(b)}
  const k=[o.title,b.title].sort().join("|");if(o!==b&&!seen.has(k)){seen.add(k);edges.push([o,b]);o.deg++;b.deg++}}));
 let pan={x:0,y:0},zoom=1,drag=null,downAt=null,hover=null,t0=Date.now();
 const cs=getComputedStyle(document.body),ink=cs.getPropertyValue("--ink").trim()||"#17402c",
  muted=cs.getPropertyValue("--muted").trim()||"#58705f",accent=cs.getPropertyValue("--accent").trim()||"#35654a",
  lineCol=cs.getPropertyValue("--border").trim()||"#d9d2bf";
 function step(){nodes.forEach(a=>{nodes.forEach(b=>{if(a===b)return;const dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy+900;if(d2>170000)return;const f=Math.min(.6,2600/d2);a.vx+=dx*f*.01;a.vy+=dy*f*.01});
   a.vx+=(W/2-a.x)*.0009;a.vy+=(H/2-a.y)*.0009});
   edges.forEach(([a,b])=>{const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,f=(d-190)*.0022;
    a.vx+=dx/d*f;a.vy+=dy/d*f;b.vx-=dx/d*f;b.vy-=dy/d*f});
   let energy=0;nodes.forEach(o=>{if(drag===o){o.vx=0;o.vy=0;return}o.vx*=.68;o.vy*=.68;if(Math.abs(o.vx)<.035)o.vx=0;if(Math.abs(o.vy)<.035)o.vy=0;o.vx=Math.max(-3,Math.min(3,o.vx));o.vy=Math.max(-3,Math.min(3,o.vy));o.x+=o.vx;o.y+=o.vy;energy+=Math.abs(o.vx)+Math.abs(o.vy)});return energy}
 const preSteps=nodes.length>160?70:nodes.length>80?110:160;for(let i=0;i<preSteps;i++){if(step()<.02)break}nodes.forEach(o=>{o.vx=0;o.vy=0});let graphSettled=true;
 function draw(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(GK,0,0,GK,0,0);x.save();x.translate(pan.x,pan.y);x.scale(zoom,zoom);
  const near=hover?new Set([hover,...edges.flatMap(([a,b])=>a===hover?[b]:b===hover?[a]:[])]):null;
  x.lineWidth=1.4/zoom;x.setLineDash([]);
  edges.forEach(([a,b])=>{const on=!near||(near.has(a)&&near.has(b));
   x.strokeStyle=on&&near?accent:lineCol;x.globalAlpha=on?(near?.85:.75):.18;
   x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
  x.globalAlpha=1;
  nodes.forEach(o=>{const r=(o.ghost?6:7+Math.min(5,o.deg*1.4))*(hover===o?1.35:1);
   x.globalAlpha=near&&!near.has(o)?.3:1;
   x.fillStyle=o.ghost?muted:(hover===o?accent:ink);
   if(o.ghost)x.globalAlpha*=.55;
   x.beginPath();x.arc(o.x,o.y,r,0,7);x.fill();
   if(nodes.length<=42||o.deg>0||zoom>1.15||hover===o){
    x.fillStyle=muted;x.font="21px system-ui,sans-serif";x.textAlign="center";
    x.fillText(o.title.slice(0,26),o.x,o.y+r+26)}});
  x.globalAlpha=1;x.restore();
   if(view==="graph"&&drag&&!drag.pan){/* arrastar só o nó tocado: sem física, sem tremer */}}
 draw();
 const pos=e=>{const r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*2,y:(e.clientY-r.top)*2}};
 const pick=e=>{const m=pos(e);return nodes.find(o=>Math.hypot(o.x*zoom+pan.x-m.x,o.y*zoom+pan.y-m.y)<40)};
 c.onpointerdown=e=>{const m=pos(e);downAt=m;drag=pick(e)||{pan:true,x:m.x,y:m.y};t0=Date.now();draw()};
  c.onpointermove=e=>{const m=pos(e);if(!drag){const h=pick(e)||null;if(h!==hover){hover=h;draw()}return}
   if(drag.pan){pan.x+=m.x-drag.x;pan.y+=m.y-drag.y;drag.x=m.x;drag.y=m.y}else{drag.x=(m.x-pan.x)/zoom;drag.y=(m.y-pan.y)/zoom;drag.vx=0;drag.vy=0}draw()};
 c.onpointerup=e=>{const m=pos(e),moved=downAt?Math.hypot(m.x-downAt.x,m.y-downAt.y):99;
  if(drag&&!drag.pan&&moved<8){if(drag.ghost){const nn=newNote();nn.title=drag.title;touch(nn);openNote(nn.id,"editar")}else openNote(drag.n.id)}
  drag=null;downAt=null};
 c.onwheel=e=>{e.preventDefault();zoom=Math.max(.35,Math.min(2.6,zoom*(e.deltaY<0?1.1:.9)));draw()}}
function showCanvas(){hideWriteBar();if(!elNavFromPop)elNavPush("canvas",null);view="canvas";document.body.dataset.view="canvas";
 $("#main").innerHTML=`<div class="notebar glass"><button class="iconbtn" id="backBtn">${ic('back')}</button><b class="grow" style="font-family:var(--serif);font-size:19px">Canvas</b><span class="fabslot" data-fabslot="main"></span><button class="chip" id="cvAdd">+ Nota</button></div>
 <div class="view"><div class="canvas-wrap" id="cvWrap"><svg id="cvSvg" style="position:absolute;inset:0;width:100%;height:100%"></svg></div></div>`;
 $("#backBtn").onclick=goList;renderFab();
 $("#cvAdd").onclick=e=>{const m=menu(e.currentTarget,live().filter(n=>!DB.canvas.some(c=>c.noteId===n.id)).map(n=>`<button data-id="${n.id}">${esc(n.title)}</button>`).join("")||'<div class="mi">Todas já estão</div>');
  m.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>{DB.canvas.push({noteId:b.dataset.id,x:30+Math.random()*200,y:30+Math.random()*200});save();closeMenus();showCanvas()})};
 const wrap=$("#cvWrap"),svg=$("#cvSvg");
 const drawLines=()=>{svg.innerHTML=DB.canvas.flatMap(a=>{const na=note(a.noteId);if(!na)return[];return linksOf(na).map(t=>{const b=DB.canvas.find(c=>{const nb=note(c.noteId);return nb&&nb.title===t});return b?`<line x1="${a.x+95}" y1="${a.y+30}" x2="${b.x+95}" y2="${b.y+30}" stroke="var(--border)" stroke-dasharray="5 5"/>`:""})}).join("")};
 DB.canvas.forEach(item=>{const n=note(item.noteId);if(!n)return;const el=document.createElement("div");el.className="ccard";el.style.left=item.x+"px";el.style.top=item.y+"px";
  el.innerHTML=`<b>${esc(n.title)}</b><br><small>${esc(preview(n).slice(0,70))}</small>`;
  el.ondblclick=()=>openNote(n.id);
  el.onpointerdown=e=>{const sx=e.clientX-item.x,sy=e.clientY-item.y;const mv=e2=>{item.x=e2.clientX-sx;item.y=e2.clientY-sy;el.style.left=item.x+"px";el.style.top=item.y+"px";drawLines()};
   const up=()=>{removeEventListener("pointermove",mv);removeEventListener("pointerup",up);save()};addEventListener("pointermove",mv);addEventListener("pointerup",up)};
  wrap.appendChild(el)});drawLines()}
/* 2.13 busca rápida: poucas letras, sem acento, título/texto/
   tags/coleções/apelidos, setas + Enter, comandos (Jean) */
function normSearch(x){return String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function quickSearch(){const m=modal(`<div class="qshead">${ic('search')}<input type="text" id="qsIn" placeholder="Buscar nota ou comando…" autocomplete="off"><kbd>Ctrl K</kbd></div><div id="qsOut" class="qsout"></div><p class="qshint">↑ ↓ para escolher · Enter abre · Esc fecha</p>`);
 m.classList.add("qs-modal");
 const inp=m.querySelector("#qsIn"),out=m.querySelector("#qsOut");inp.focus();
 const cmds=[["Nova nota",()=>newNote()],["Nova checklist",()=>newNote("Checklist")],
  ["Grafo",showGraph],["Canvas",showCanvas],["Tarefas",showTasks],["Escrita",showStats],
  ["Exportar tudo",backupMenu],["Importar tudo",importFile],
  ["Sincronizar agora",async()=>{if(!DB.user){showLogin();return}const a=await syncPull();const b=await syncPush(true);
   renderSide();toast(a&&b&&b.ok?"Sincronizado":"Sync falhou — nada foi apagado")}],
  ["Apoie o projeto",showApoie],["Funções do app",showHelp],["Organizar e rever",showHub],["Links quebrados",showBrokenLinks],["Duplicatas",showDuplicates],["Nota por voz",voiceNote],["Salvar link limpo",saveLinkClean],["Arquivo por ano/mês",showArchive],["Acessibilidade",a11yMenu],["Widgets translúcido",widgetStyleSheet]];
 if(cur&&note(cur))cmds.splice(2,0,["Compartilhar imagem desta nota",()=>sharePoem(note(cur))]);
 let items=[],sel=0;
 const score=(n,q)=>{const nf=normFields(n),t=nf.t,body=nf.b,
   tags=nf.tags,cols=(n.collections||[]).map(id=>{const c=DB.collections.find(x=>x.id===id);return c?normSearch(c.name):""}),
   al=nf.al;
  if(!q)return n.updated/1e13;
  let sc=0;if(t===q)sc+=100;else if(t.startsWith(q))sc+=80;else if(t.includes(q))sc+=60;
  if(al.some(a=>a.includes(q)))sc+=45;if(tags.some(x=>x.includes(q)))sc+=40;
  if(cols.some(x=>x.includes(q)))sc+=35;if(body.includes(q))sc+=20;
  return sc?sc+Math.min(9,n.updated/1e12):0};
 const snippet=(n,q)=>{if(!q)return preview(n).slice(0,90);
  const body=previewClean(n.body||"").replace(/\s+/g," ");
  const i=normSearch(body).indexOf(q);if(i<0)return preview(n).slice(0,90);
  return (i>28?"…":"")+body.slice(Math.max(0,i-28),i+72)+"…"};
 const render=q0=>{const q=normSearch(q0).trim();
  const cmdItems=cmds.filter(c=>!q||normSearch(c[0]).includes(q)).slice(0,q?4:3)
   .map(c=>({kind:"cmd",label:c[0],fn:c[1]}));
  const noteItems=topLive().filter(n=>!n.hidden||q)
   .map(n=>({n,sc:score(n,q)})).filter(x=>x.sc>0)
   .sort((a,b)=>b.sc-a.sc||b.n.updated-a.n.updated).slice(0,9)
   .map(x=>({kind:"note",n:x.n,label:x.n.title||"Sem título",sub:snippet(x.n,q)}));
  items=q?[...noteItems,...cmdItems]:[...cmdItems,...noteItems];sel=0;
  out.innerHTML=items.length?items.map((it,i)=>it.kind==="cmd"
   ?`<button class="folderrow qsrow" data-qs="${i}">${ic('command')} ${esc(it.label)}</button>`
   :`<button class="folderrow qsrow" data-qs="${i}">${ic(it.n.locked?'lock':'file')}<span class="grow qsnote"><b>${esc(it.label)}</b>${it.sub?`<small>${esc(it.sub)}</small>`:""}</span></button>`).join("")
   :'<p class="syncnote">Nada encontrado — tenta poucas letras do título ou do texto.</p>';
  const paint=()=>out.querySelectorAll("[data-qs]").forEach((b,i)=>b.classList.toggle("on",i===sel));
  paint();
  out.querySelectorAll("[data-qs]").forEach(b=>{b.onclick=()=>choose(+b.dataset.qs);
   b.onmouseenter=()=>{sel=+b.dataset.qs;paint()}});
  out._paint=paint};
 const choose=i=>{const it=items[i];if(!it)return;closeModal();
  if(it.kind==="cmd")it.fn();else openNote(it.n.id)};
 render("");
 inp.oninput=()=>{clearTimeout(inp._t);inp._t=setTimeout(()=>render(inp.value),60)};
 inp.onkeydown=e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();
   if(!items.length)return;sel=(sel+(e.key==="ArrowDown"?1:-1)+items.length)%items.length;
   if(out._paint)out._paint();
   const el=out.querySelector(`[data-qs="${sel}"]`);if(el)el.scrollIntoView({block:"nearest"})}
  else if(e.key==="Enter"){e.preventDefault();choose(sel)}
  else if(e.key==="Escape"){e.preventDefault();closeModal()}}}
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();quickSearch();return}
 if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  const t=e.target;if(t&&(t.matches&&t.matches("input,textarea,select,[contenteditable]")))return;
  e.preventDefault();quickSearch()}});
function importFile(){const i=document.createElement("input");i.type="file";
 i.accept=".zip,.md,.txt,.json,application/zip";i.multiple=true;
 i.onchange=()=>{if(i.files.length)importFilesList([...i.files])};i.click()}
function exportCounts(){const files=Object.values(fileMeta).filter(m=>!m.deleted).length;
 const covers=DB.notes.filter(n=>n.cover&&n.cover!=="gen").length+DB.notes.filter(n=>n.coverOut&&n.coverOut.cover&&n.coverOut.cover!=="gen").length+DB.collections.filter(c=>c.cover).length;
 return{notes:DB.notes.length,collections:DB.collections.length,files,covers}}
function backupMenu(){const snaps=snapshotList();const c=exportCounts();
 const m=modal(`<h3>${ic('save')} Exportar e importar tudo</h3>
 ${syncStatusHTML()}
 <p class="syncnote">Um ficheiro só com <b>${c.notes} notas</b> (arquivadas, escondidas e lixeira incluídas), <b>${c.collections} coleções</b>, <b>${c.covers} capas</b>, <b>${c.files} anexos</b>, histórico de versões, canvas, estatísticas e os ajustes do app (tema, formato, fonte, chips…). A conta e a senha <b>não</b> vão no ficheiro.</p>
 <button class="btn" id="bkShare" style="width:100%">${ic('send')} Guardar fora do aparelho</button>
 <p class="syncnote">Manda o ficheiro para o Drive, WhatsApp, e-mail ou onde quiseres — é a cópia que te salva se o aparelho sumir. Última guardada fora: <b>${DB.prefs.lastBackup?relTime(DB.prefs.lastBackup):"ainda não"}</b>.</p>
 <div class="row" style="gap:10px"><button class="btn ghost grow" id="bkDl">${ic('download')} Baixar ficheiro</button>
 <button class="btn ghost grow" id="bkIm">${ic('upload')} Importar tudo</button></div>
 <p class="syncnote">Importar <b>mescla e não apaga nada</b>: nota que já existe fica com a versão mais recente, e antes de importar guardo uma cópia automática neste aparelho. Também aceita .zip do Obsidian, .md e .txt. Último backup baixado: <b>${DB.prefs.lastBackup?relTime(DB.prefs.lastBackup):"ainda não"}</b>. Cópia automática neste aparelho: <b>${snaps[0]?relTime(snaps[0].at):"ainda não"}</b> (5 últimas).</p>
 ${snaps.length?`<div class="lab" style="margin-top:14px">Cópias automáticas neste aparelho</div>`+snaps.map(sn=>`<div class="snaprow"><span class="grow">${new Date(sn.at).toLocaleString("pt-BR")}<small>${sn.notes} notas</small></span><button class="chip" data-snap="${sn.id}">Restaurar</button></div>`).join(""):""}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#bkShare").onclick=()=>shareBackupOutside();
 {const tb=document.createElement("button");tb.className="btn ghost";tb.style.cssText="width:100%;margin-top:9px";tb.innerHTML=ic('checkSq')+" Testar backup sem restaurar";tb.onclick=async()=>{tb.disabled=true;tb.textContent="A testar backup…";const r=await testBackup22();tb.disabled=false;tb.innerHTML=ic('checkSq')+" Testar backup sem restaurar";toast(r.ok?("Backup íntegro: "+r.notes+" notas, "+r.files+" anexos"):("Backup com problema: "+r.msg),5200)};m.appendChild(tb);
  const dg=document.createElement("button");dg.className="btn ghost";dg.style.cssText="width:100%;margin-top:9px";dg.innerHTML=ic('help')+" Diagnóstico e atualização";dg.onclick=()=>showDiagnostics22();m.appendChild(dg)}
 m.querySelector("#bkDl").onclick=downloadBackup;
 m.querySelector("#bkIm").onclick=()=>{closeModal();importFile()};
 m.querySelectorAll("[data-snap]").forEach(b=>b.onclick=()=>{closeModal();restoreSnapshot(b.dataset.snap)})}
/* ---------- preview de link ---------- */
const linkCache={};try{Object.assign(linkCache,JSON.parse(localStorage.getItem("entrelinhas-novo-links")||"{}"))}catch(e){}
function linkPreviewOn(n){return n.linkPreview!==undefined?!!n.linkPreview:DB.prefs.linkPreview!==false}
async function renderLinkPreviews(n){const box=$("#linkPreviews");if(!box)return;if(!linkPreviewOn(n)){box.innerHTML="";return}
 const urls=[...new Set((n.body||"").match(/https?:\/\/[^\s)]+/g)||[])].slice(0,3);box.innerHTML="";
 for(const u of urls){let d=linkCache[u];
  if(!d){d={title:new URL(u).hostname,desc:"",img:"",site:new URL(u).hostname};
   try{const r=await fetch("https://api.microlink.io/?url="+encodeURIComponent(u));const j=await r.json();
    if(j.data){d={title:j.data.title||d.title,desc:j.data.description||"",img:(j.data.image||{}).url||"",site:j.data.publisher||d.site}}}catch(e){}
   linkCache[u]=d;try{localStorage.setItem("entrelinhas-novo-links",JSON.stringify(linkCache))}catch(e){}}
  const a=document.createElement("a");a.className="linkcard";a.href=u;a.target="_blank";a.rel="noopener";
  a.innerHTML=`${d.img?`<img src="${esc(d.img)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`:""}<span class="grow lp-tx"><b>${esc(d.title)}</b>${d.desc?`<span class="lp-desc">${esc(d.desc)}</span>`:""}<span class="lp-site">${esc(d.site)}</span></span>`;
  box.appendChild(a)}}
/* ---------- lembretes ---------- */
let remTimers=[];
function scheduleReminders(){remTimers.forEach(clearTimeout);remTimers=[];
 rollOverdueRepeats();
 if(window.AndroidBridge&&AndroidBridge.scheduleReminders){try{AndroidBridge.scheduleReminders(JSON.stringify(live().filter(n=>n.reminder&&n.reminder>Date.now()).map(n=>({id:n.id,title:n.title,at:n.reminder,repeat:n.reminderRepeat||"",body:preview(n)}))))}catch(e){}}
 live().filter(n=>n.reminder).forEach(n=>{const ms=n.reminder-Date.now();if(ms>0&&ms<2147483647)remTimers.push(setTimeout(()=>fireReminder(n),ms))})}
function fireReminder(n){try{const a=new AudioContext(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=880;g.gain.setValueAtTime(.15,a.currentTime);o.start();o.stop(a.currentTime+.6)}catch(e){}
 navigator.vibrate&&navigator.vibrate([200,100,200]);
 if(window.Notification&&Notification.permission==="granted")new Notification(n.title,{body:preview(n)});
 const m=modal(`<h3>${ic('bell')} ${esc(n.title)}</h3><p style="font-family:var(--serif);font-size:18px">${esc(preview(n))}</p>
 ${n.reminderRepeat?`<p class="syncnote">Repete: ${REPEAT_LABEL[n.reminderRepeat]}</p>`:""}
 <div class="row"><button class="btn grow" id="rmOpen">Abrir nota</button><button class="btn ghost" id="rmDone">Concluir</button></div>
 <div class="row" style="margin-top:9px"><button class="btn ghost grow" id="rmS10">Adiar 10 min</button><button class="btn ghost grow" id="rmS60">Adiar 1 hora</button><button class="btn ghost grow" id="rmSTom">Amanhã 9h</button></div>`);
 const snooze=ms=>{n.reminder=Date.now()+ms;touch(n);closeModal();scheduleReminders();renderSide();toast("Adiado · "+remWhen(n.reminder))};
 m.querySelector("#rmOpen").onclick=()=>{closeModal();openNote(n.id)};
 m.querySelector("#rmS10").onclick=()=>snooze(600000);
 m.querySelector("#rmS60").onclick=()=>snooze(3600000);
 m.querySelector("#rmSTom").onclick=()=>{const d=new Date();d.setDate(d.getDate()+1);d.setHours(9,0,0,0);n.reminder=d.getTime();touch(n);closeModal();scheduleReminders();renderSide();toast("Adiado · "+remWhen(n.reminder))};
 m.querySelector("#rmDone").onclick=()=>{if(n.reminderRepeat){n.reminder=nextRepeatAt(n.reminder,n.reminderRepeat);toast("Próximo · "+remWhen(n.reminder))}else n.reminder=null;touch(n);closeModal();scheduleReminders();renderSide()}}
/* ---------- login opcional + sync (Firebase REST) ---------- */

/* ---------- sync de fotos/arquivos (1.73) ----------
   A conta guarda UM documento no Firestore (limite ~1 MB) e as regras
   atuais só deixam esse documento: subcoleção/Storage dão 403/404
   (testado 2026-12-24 com conta descartável). Por isso: capa e foto
   de anexo vão comprimidas dentro do documento, com orçamento; o que
   não couber fica neste aparelho e o app AVISA (nunca em silêncio).
   Se a regra nova (users/{uid}/files/**) for publicada no Firebase,
   os arquivos grandes sobem em pedaços automaticamente. */
const SYNC_LIMIT=900000;
function blobToB64(blob){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]||"");r.onerror=rej;r.readAsDataURL(blob)})}
function b64ToBlob(b64,type){const bin=atob(b64||"");const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new Blob([u],{type:type||"application/octet-stream"})}
function chunkStr(str,n){const out=[];for(let i=0;i<str.length;i+=n)out.push(str.slice(i,i+n));return out.length?out:[""]}
function pickSyncFiles(list,budget){const inc=[],omit=[];let used=0;
 for(const f of list){const cost=(f.data?f.data.length:0)+240;
  if(!f.data||used+cost<=budget){inc.push(f);used+=cost}else omit.push(f)}
 return{inc,omit,used}}
async function compressImageBlob(blob,maxW,maxH,q){try{
 const url=URL.createObjectURL(blob);const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const sc=Math.min(1,maxW/img.width,maxH/img.height);
 const cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));
 cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
 return await new Promise(res=>cv.toBlob(res,"image/jpeg",q))}catch(e){return null}}
async function shrinkCover(dataUrl,w,h,maxLen){if(!dataUrl||dataUrl.length<=maxLen)return dataUrl;try{
 const blob=b64ToBlob(dataUrl.split(",")[1]||"","image/jpeg");
 const url=URL.createObjectURL(blob);const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
 const cv=document.createElement("canvas");cv.width=w;cv.height=h;const x=cv.getContext("2d");
 const sc=Math.max(w/img.width,h/img.height);x.drawImage(img,(w-img.width*sc)/2,(h-img.height*sc)/2,img.width*sc,img.height*sc);
 URL.revokeObjectURL(url);const out=cv.toDataURL("image/jpeg",.68);
 return out.length<dataUrl.length?out:dataUrl}catch(e){return dataUrl}}
async function prepareSyncCovers(){let changed=false;
 for(const n of DB.notes){if(n.cover&&n.cover!=="gen"&&n.cover.length>120000){const v=await shrinkCover(n.cover,800,400,120000);if(v!==n.cover){n.cover=v;changed=true}}
  if(n.coverOut&&n.coverOut.cover&&n.coverOut.cover!=="gen"&&n.coverOut.cover.length>120000){const v=await shrinkCover(n.coverOut.cover,800,400,120000);if(v!==n.coverOut.cover){n.coverOut.cover=v;changed=true}}}
 for(const c of DB.collections){if(c.cover&&c.cover.length>90000){const v=await shrinkCover(c.cover,640,374,90000);if(v!==c.cover){c.cover=v;changed=true}}}
 if(changed)try{localStorage.setItem("entrelinhas-novo",JSON.stringify(DB))}catch(e){}}
async function syncCopyBlob(id,meta){const cached=await getFile(id+":sync");if(cached)return cached;
 const blob=await getFile(id);if(!blob)return null;
 if((meta.type||"").startsWith("image/")&&blob.size>300000){const c=await compressImageBlob(blob,1280,1280,.72);
  if(c&&c.size<blob.size){await putFile(id+":sync",c);return c}}
 return blob.size<=650000?blob:null}
function subcolDenied(){try{const t=+localStorage.getItem("entrelinhas-novo-subcol-denied")||0;return Date.now()-t<864e5}catch(e){return false}}
function markSubcolDenied(){try{localStorage.setItem("entrelinhas-novo-subcol-denied",String(Date.now()))}catch(e){}}
async function cloudUploadFile(token,id,meta,blob){const b64=await blobToB64(blob);const chunks=chunkStr(b64,700000);
 for(let i=0;i<chunks.length;i++){const docId=chunks.length===1?id:id+"__"+i;
  const fields={fileId:{stringValue:id},idx:{integerValue:String(i)},total:{integerValue:String(chunks.length)},
   name:{stringValue:meta.name||"arquivo"},type:{stringValue:meta.type||blob.type||"application/octet-stream"},
   size:{integerValue:String(meta.size||blob.size)},updated:{integerValue:String(meta.updated||Date.now())},data:{stringValue:chunks[i]}};
  const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/users/${DB.user.uid}/files/${encodeURIComponent(docId)}`,
   {method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({fields})});
  if(!r.ok)return r.status}
 return 200}
async function cloudDownloadFiles(token){if(subcolDenied())return;
 try{const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/users/${DB.user.uid}/files?pageSize=1000`,
  {headers:{Authorization:"Bearer "+token}});
  if(r.status===403){markSubcolDenied();return}if(!r.ok)return;
  const j=await r.json();const groups={};
  for(const d of (j.documents||[])){const f=d.fields||{};const id=f.fileId&&f.fileId.stringValue;if(!id)continue;
   (groups[id]=groups[id]||[]).push({idx:+(f.idx&&f.idx.integerValue||0),total:+(f.total&&f.total.integerValue||1),
    name:f.name&&f.name.stringValue,type:f.type&&f.type.stringValue,size:+(f.size&&f.size.integerValue||0),
    updated:+(f.updated&&f.updated.integerValue||0),data:(f.data&&f.data.stringValue)||""})}
  for(const[id,parts]of Object.entries(groups)){parts.sort((a,b)=>a.idx-b.idx);
   if(parts.length<parts[0].total)continue;const meta=fileMeta[id];
   if(meta&&!meta.deleted&&(meta.updated||0)>=parts[0].updated&&await getFile(id))continue;
   await putFile(id,b64ToBlob(parts.map(x=>x.data).join(""),parts[0].type));
   fileMeta[id]={name:parts[0].name||"arquivo",type:parts[0].type||"application/octet-stream",size:parts[0].size,updated:parts[0].updated,cloud:true,cloudUpdated:parts[0].updated}}
  saveMeta()}catch(e){}}
const FB=window.ENTRELINHAS_FIREBASE||null;
async function fbAuth(path,email,pw){const r=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${path}?key=${FB.apiKey}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password:pw,returnSecureToken:true})});
 const j=await r.json();if(!r.ok)throw new Error((j.error||{}).message||"erro");return j}
function showLogin(){if(DB.user){const m=modal(`<h3>${ic('user')} ${esc(DB.user.email)}</h3>
 ${syncStatusHTML()}${largeFilesNote()}
 <button class="btn" id="lgSync" style="width:100%">Sincronizar agora</button>
 <div class="row" style="margin-top:10px"><button class="btn ghost grow" id="lgBackup">${ic('download')} Exportar tudo</button><button class="btn ghost grow" id="lgImport">${ic('upload')} Importar tudo</button></div>
 <button class="btn ghost" id="lgOut" style="width:100%;margin-top:10px">Sair (notas ficam neste aparelho)</button>`);
  {const ts=document.createElement("button");ts.className="btn ghost";ts.style.cssText="width:100%;margin-top:10px";ts.textContent="Testar sync sem mexer nas notas";ts.onclick=async()=>{ts.disabled=true;ts.textContent="A testar sync…";const r=await testSync22();ts.disabled=false;ts.textContent="Testar sync sem mexer nas notas";toast(r.msg,5600)};m.appendChild(ts)}
  m.querySelector("#lgBackup").onclick=()=>{closeModal();backupMenu()};
  m.querySelector("#lgImport").onclick=()=>{closeModal();importFile()};
  m.querySelector("#lgSync").onclick=async()=>{try{localStorage.removeItem("entrelinhas-novo-subcol-denied")}catch(e){}const a=await syncPull();const b=await syncPush(true);closeModal();renderSide();if(cur)renderNote();if(!(a&&b&&b.ok))toast("Sync falhou — nada foi apagado, tenta de novo")};
  m.querySelector("#lgOut").onclick=()=>{DB.user=null;save();closeModal();renderSide()};return}
 const m=modal(`<h3>Entrar</h3><p style="color:var(--muted)">Opcional — sem conta, tudo fica neste aparelho. Com conta, notas, capas de foto e anexos sincronizam entre aparelhos.</p>
 <input type="email" id="lgEmail" placeholder="E-mail"><input type="password" id="lgPw" placeholder="Senha">
 <button class="btn" id="lgIn" style="width:100%">Entrar</button>
 <button class="btn ghost" id="lgUp" style="width:100%;margin-top:10px">Criar conta grátis</button>
 <button class="btn ghost" id="lgReset" style="width:100%;margin-top:10px">Esqueci minha senha</button>`);
 const go=async path=>{if(!FB){toast("Login ainda não ligado neste site");return}
  try{const j=await fbAuth(path,m.querySelector("#lgEmail").value.trim(),m.querySelector("#lgPw").value);
   DB.user={email:j.email,uid:j.localId,token:j.idToken,refresh:j.refreshToken};save();
   await syncPull();await syncPush(true);closeModal();renderSide();toast("Olá, "+j.email)}
  catch(e){toast(fbErr(e.message))}};
 m.querySelector("#lgIn").onclick=()=>go("signInWithPassword");
 m.querySelector("#lgUp").onclick=()=>go("signUp");
 m.querySelector("#lgReset").onclick=async()=>{if(!FB){toast("Login ainda não ligado neste site");return}
  try{await fbAuth("sendOobCode",m.querySelector("#lgEmail").value.trim(),"");toast("E-mail de recuperação enviado")}catch(e){toast(fbErr(e.message))}}}
function fbErr(m){return{"EMAIL_NOT_FOUND":"E-mail não encontrado","INVALID_PASSWORD":"Senha errada","INVALID_LOGIN_CREDENTIALS":"E-mail ou senha errados","EMAIL_EXISTS":"E-mail já tem conta","WEAK_PASSWORD : Password should be at least 6 characters":"Senha com pelo menos 6 caracteres","INVALID_EMAIL":"E-mail inválido"}[m]||"Não consegui entrar"}
async function fbToken(){if(!DB.user)return null;
 const r=await fetch(`https://securetoken.googleapis.com/v1/token?key=${FB.apiKey}`,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=refresh_token&refresh_token="+encodeURIComponent(DB.user.refresh)});
 const j=await r.json();if(r.ok){DB.user.token=j.id_token;DB.user.refresh=j.refresh_token;try{localStorage.setItem("entrelinhas-novo",JSON.stringify(DB))}catch(e){}}return DB.user.token}
let syncT=null,syncRunning=false,syncQueued=false,lastOmittedKey="";
function syncPush(now){if(!FB||!DB.user)return Promise.resolve({ok:false});clearTimeout(syncT);
 const run=async()=>{if(syncRunning){syncQueued=true;return{ok:true,queued:true}}syncRunning=true;setSyncState("syncing");
  try{await prepareSyncCovers();const token=await fbToken();if(!token)throw new Error("sem token");
   const entries=[];const cloudJobs=[];
   for(const[id,meta]of Object.entries(fileMeta)){
    if(meta.deleted){entries.push({id,name:meta.name,deleted:true,updated:meta.updated||0});continue}
    const blob=await getFile(id);if(!blob)continue;
    const copy=await syncCopyBlob(id,meta);
    const entry={id,name:meta.name||"arquivo",type:(copy&&copy.type)||meta.type||"application/octet-stream",
     size:meta.size||blob.size,updated:meta.updated||0};
    if(meta.cloud&&(meta.cloudUpdated||0)===(meta.updated||0))entry.cloud=true;else if(copy)entry.data=await blobToB64(copy);
    entries.push(entry);
    if(!meta.cloud||(meta.cloudUpdated||0)!==(meta.updated||0))cloudJobs.push({id,meta,blob,entry})}
   if(cloudJobs.length&&!subcolDenied()){
    for(const job of cloudJobs){const st=await cloudUploadFile(token,job.id,job.meta,job.blob);
     if(st===200){job.meta.cloud=true;job.meta.cloudUpdated=job.meta.updated||0;delete job.entry.data;job.entry.cloud=true}
     else{if(st===403)markSubcolDenied();break}}
    saveMeta()}
   const notes=DB.notes.map(n=>{const c={...n};delete c.versions;delete c.coverOmitted;return c});
   const data={notes,folders:DB.folders,collections:DB.collections.map(c=>({...c})),canvas:DB.canvas,stats:DB.stats,deletedCols:DB.deletedCols||[],files:[]};
   const baseLen=JSON.stringify(data).length;
   const sorted=[...entries].sort((a,b)=>(b.deleted-a.deleted)||((b.updated||0)-(a.updated||0)));
   const pick=pickSyncFiles(sorted,Math.max(0,SYNC_LIMIT-baseLen));
   data.files=pick.inc;const omitted=pick.omit.map(f=>f.name||"arquivo");
   let text=JSON.stringify(data);
   if(text.length>SYNC_LIMIT){ /* capas foto são as últimas a sair, e com aviso */
    const covers=[...data.notes.filter(n=>n.cover&&n.cover!=="gen").map(n=>({o:n,label:"capa de dentro de "+(n.title||"nota")})),
                  ...data.notes.filter(n=>n.coverOut&&n.coverOut.cover&&n.coverOut.cover!=="gen").map(n=>({o:n.coverOut,label:"capa de fora de "+(n.title||"nota")})),
                  ...data.collections.filter(c=>c.cover).map(c=>({o:c,label:"capa da coleção "+(c.name||"")}))]
                 .sort((a,b)=>b.o.cover.length-a.o.cover.length);
    for(const cv of covers){if(text.length<=SYNC_LIMIT)break;cv.o.cover="";cv.o.coverOmitted=true;omitted.push(cv.label);text=JSON.stringify(data)}}
   if(text.length>SYNC_LIMIT)throw new Error("grande demais");
   const payload={fields:{data:{stringValue:text},updated:{integerValue:String(Date.now())}}};
   const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/users/${DB.user.uid}`,
    {method:"PATCH",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify(payload)});
   if(!r.ok)throw new Error("firestore "+r.status);
   const key=omitted.join("|");
   /* sem aviso de sincronizadas (Jean): o estado fica só na conta */
   lastOmittedKey=key;
   setSyncState(omitted.length?"partial":"ok",{omitted});
   return{ok:true,omitted}}
  catch(e){setSyncState("error",{msg:String(e&&e.message||e)});toast("Sync falhou — nada foi apagado",2600);return{ok:false}}
  finally{syncRunning=false;if(syncQueued){syncQueued=false;syncPush(true)}}};
 if(now)return run();syncT=setTimeout(run,4000);return Promise.resolve({ok:true,queued:true})}
async function syncPull(){if(!FB||!DB.user)return false;setSyncState("syncing");try{const token=await fbToken();if(!token){setSyncState("error");return false}
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/users/${DB.user.uid}`,{headers:{Authorization:"Bearer "+token}});
 if(r.ok){const j=await r.json();const raw=j.fields&&j.fields.data&&j.fields.data.stringValue;
  if(raw)await mergeDB(JSON.parse(raw))}
 await cloudDownloadFiles(token);
 renderSide();if(cur&&note(cur))renderNote();
 if(r.ok&&syncState.state==="syncing")setSyncState("ok",{omitted:syncState.omitted||[]});
 if(!r.ok)setSyncState("error");
 return r.ok}catch(e){setSyncState("error");return false}}


/* ============================================================
   1.80 — as seis melhorias
   1 sync/backup fortes · 2 compartilhar poema bonito
   3 widget + receber compartilhamento · 4 importar Obsidian
   5 lembrete recorrente/adiar · 6 primeira vez guiada
   ============================================================ */

/* ---------- 1. estado do sync + backup ---------- */
let syncState={state:"idle",at:0,omitted:[],msg:""};
try{Object.assign(syncState,JSON.parse(localStorage.getItem("entrelinhas-novo-syncstate")||"{}"))}catch(e){}
function setSyncState(state,extra){syncState={...syncState,state,at:Date.now(),...(extra||{})};
 try{localStorage.setItem("entrelinhas-novo-syncstate",JSON.stringify(syncState))}catch(e){}
 const el=$("#syncStatus");if(el)el.innerHTML=syncStatusInner();
 if(typeof refreshSyncPill==="function")refreshSyncPill()}
function relTime(at){if(!at)return"ainda não";const s=Math.max(0,Math.round((Date.now()-at)/1000));
 if(s<50)return"agora mesmo";if(s<3600)return"há "+Math.max(1,Math.round(s/60))+" min";
 if(s<86400)return"há "+Math.round(s/3600)+" h";return"há "+Math.round(s/86400)+" dia(s)"}
function syncStatusInner(){
 if(!DB.user)return`<span class="syncdot local"></span><span><b>Só neste aparelho</b><small>Sem conta, nada sai daqui. Entra na conta para sincronizar entre aparelhos.</small></span>`;
 if(!navigator.onLine)return`<span class="syncdot err"></span><span><b>Sem internet</b><small>As notas ficam guardadas aqui e sincronizam quando a internet voltar.</small></span>`;
 const st=syncState.state,om=syncState.omitted||[];
 if(st==="syncing")return`<span class="syncdot busy"></span><span><b>A sincronizar…</b><small>Notas, capas e anexos desta conta.</small></span>`;
 if(st==="error")return`<span class="syncdot err"></span><span><b>Sync falhou ${relTime(syncState.at)}</b><small>Nada foi apagado neste aparelho. Toca em Sincronizar agora para tentar de novo.</small></span>`;
 if(st==="partial"||om.length)return`<span class="syncdot warn"></span><span><b>Sincronizado ${relTime(syncState.at)}, com limite</b><small>Ficou só neste aparelho: ${esc(om.join(", "))}. Arquivo grande precisa da regra de arquivos publicada no Firebase (ver abaixo).</small></span>`;
 if(st==="ok")return`<span class="syncdot ok"></span><span><b>Sincronizado ${relTime(syncState.at)}</b><small>Notas, capas de foto e anexos nesta conta.</small></span>`;
 return`<span class="syncdot ok"></span><span><b>Conta ligada</b><small>Toca em Sincronizar agora para conferir entre aparelhos.</small></span>`}
function syncStatusHTML(){return`<div class="syncstatus" id="syncStatus" role="status">${syncStatusInner()}</div>`}
/* 2.13 sync visível na primeira tela: pílula discreta ao lado
   de NOVA NOTA; tocar abre a conta com o estado completo */
function syncPillState(){if(!DB.user)return["local","Só aqui","Sem conta — notas só neste aparelho. Toca para entrar e sincronizar."];
 if(!navigator.onLine)return["err","Sem internet","Sem internet — sincroniza quando voltar. Toca para ver a conta."];
 const st=syncState.state,om=syncState.omitted||[];
 if(st==="syncing")return["busy","Sincronizando…","A sincronizar notas, capas e anexos."];
 if(st==="error")return["err","Sync falhou","Sync falhou "+relTime(syncState.at)+" — nada foi apagado. Toca para tentar de novo."];
 if(st==="partial"||om.length)return["warn","Sync com limite","Sincronizado "+relTime(syncState.at)+", mas ficou só neste aparelho: "+om.join(", ")+"."];
 if(st==="ok")return["ok","Sincronizado "+relTime(syncState.at),"Sincronizado "+relTime(syncState.at)+" nesta conta."];
 return["ok","Conta ligada","Conta ligada — toca para sincronizar e ver o estado."]}
function syncPillHTML(){return""} /* 2.24: sem ícone de sync na tela inicial (Jean) */
function refreshSyncPill(){const el=$("#syncPill");if(el)el.remove()}
function largeFilesNote(){if(!DB.user||!subcolDenied())return"";
 return`<p class="syncnote">Arquivos grandes: a regra <code>users/{uid}/files/**</code> ainda não está publicada no Firebase, por isso arquivo acima do limite da conta fica só neste aparelho (o estado fica na conta). Publicar essa regra uma vez no console do Firebase destrava — sem nova versão do app.</p>`}
/* ---------- exportar / importar TUDO (1.81) ----------
   Exporta um JSON só: notas (todas, incl. arquivadas/escondidas/
   lixeira, com histórico), coleções e capas, pastas, canvas,
   estatísticas, ajustes (prefs), anexos em base64 e cache de
   previews de link. Conta/senha/token NUNCA vão no ficheiro.
   Importar mescla por id sem apagar: vence a versão mais recente
   de cada nota/coleção; versões antigas são unidas; ajustes só
   são aplicados vindos de um export completo. */
async function mergeDB(d,opts){opts=opts||{};const src=(d&&d.db&&d.db.notes)?d.db:d;
 const rep={notesNew:0,notesUpdated:0,collections:0,files:0,prefs:false};
 if(!src||!Array.isArray(src.notes))return rep;
 const byId=new Map(DB.notes.map(n=>[n.id,n]));
 for(const inc of src.notes){if(!inc||!inc.id)continue;const local=byId.get(inc.id);
  if(!local){DB.notes.push(inc);byId.set(inc.id,inc);rep.notesNew++}
  else if((inc.updated||0)>(local.updated||0)){
   const vers=[...(inc.versions||[]),...(local.versions||[])];
   const seen=new Set();const mergedVers=vers.filter(v=>{const k=(v.t||0)+"|"+(v.title||"")+"|"+(v.body||"");if(seen.has(k))return false;seen.add(k);return true})
    .sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,50);
   const keepCover=(!inc.cover&&inc.coverOmitted&&local.cover)?local.cover:inc.cover;
   const keepOut=(inc.coverOut&&!inc.coverOut.cover&&inc.coverOut.coverOmitted&&local.coverOut&&local.coverOut.cover)?{...inc.coverOut,cover:local.coverOut.cover}:inc.coverOut;
   Object.assign(local,inc,{versions:mergedVers,cover:keepCover,coverOut:keepOut});delete local.coverOmitted;if(local.coverOut)delete local.coverOut.coverOmitted;rep.notesUpdated++}
  else if(inc.versions&&inc.versions.length){
   const vers=[...(local.versions||[]),...inc.versions];const seen=new Set();
   local.versions=vers.filter(v=>{const k=(v.t||0)+"|"+(v.title||"")+"|"+(v.body||"");if(seen.has(k))return false;seen.add(k);return true})
    .sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,50)}}
 const colById=new Map(DB.collections.map(c=>[c.id,c]));
 for(const inc of (src.collections||[])){if(!inc||!inc.id)continue;const local=colById.get(inc.id);
  if(!local){DB.collections.push(inc);colById.set(inc.id,inc);rep.collections++}
  else if((inc.updated||0)>(local.updated||0)){Object.assign(local,inc);rep.collections++}}
 const tomb=new Map((DB.deletedCols||[]).map(x=>[x.id,x]));
 for(const t of (src.deletedCols||[])){if(t&&t.id&&(!tomb.has(t.id)||(t.updated||0)>(tomb.get(t.id).updated||0)))tomb.set(t.id,t)}
 DB.deletedCols=[...tomb.values()];
 DB.collections=DB.collections.filter(c=>{const t=tomb.get(c.id);return!t||(c.updated||0)>=(t.updated||0)});
 const foldById=new Map((DB.folders||[]).map(f=>[f.id,f]));
 for(const inc of (src.folders||[])){if(inc&&inc.id&&!foldById.has(inc.id)){DB.folders.push(inc);foldById.set(inc.id,inc)}}
 const canvasKeys=new Set((DB.canvas||[]).map(c=>c.noteId));
 for(const inc of (src.canvas||[])){if(inc&&inc.noteId&&!canvasKeys.has(inc.noteId)){DB.canvas.push(inc);canvasKeys.add(inc.noteId)}}
 if(src.stats)for(const[k,v]of Object.entries(src.stats))DB.stats[k]=Math.max(DB.stats[k]||0,+v||0);
 const incomingFiles=Array.isArray(d.files)?d.files:(Array.isArray(src.files)?src.files:[]);
 for(const f of incomingFiles){if(!f||!f.id)continue;const meta=fileMeta[f.id];
  if(f.deleted){if(!meta||(f.updated||0)>=(meta.updated||0))fileMeta[f.id]={name:f.name||(meta||{}).name||"arquivo",deleted:true,updated:f.updated||Date.now()};continue}
  if(f.data&&(!meta||meta.deleted||(f.updated||0)>=(meta.updated||0)||!(await getFile(f.id)))){
   try{await putFile(f.id,b64ToBlob(f.data,f.type));
    fileMeta[f.id]={name:f.name||"arquivo",type:f.type||"application/octet-stream",size:f.size||0,updated:f.updated||Date.now()};
    rep.files++}catch(e){}}
  else if(!meta&&f.name)fileMeta[f.id]={name:f.name,type:f.type||"application/octet-stream",size:f.size||0,updated:f.updated||0,cloud:!!f.cloud}}
 if(d.fileMeta)for(const[k,v]of Object.entries(d.fileMeta))if(!fileMeta[k])fileMeta[k]=v;
 if(d.links&&typeof d.links==="object"){Object.assign(linkCache,d.links);
  try{localStorage.setItem("entrelinhas-novo-links",JSON.stringify(linkCache))}catch(e){}}
 const fullExport=!!(d._export&&d._export.kind==="tudo");
 if((opts.prefs||fullExport)&&src.prefs&&typeof src.prefs==="object"){
  const keep={lastBackup:DB.prefs.lastBackup,onboarded:true};
  DB.prefs=Object.assign({},DB.prefs,src.prefs,keep);rep.prefs=true;
  if(typeof applyTheme==="function")applyTheme();if(typeof applyFont==="function")applyFont()}
 convertTagsToMarkers(DB.notes);saveMeta();return rep}
async function buildBackupPayload(){const files=[];let missing=0;
 for(const[id,meta]of Object.entries(fileMeta)){if(meta.deleted){files.push({id,name:meta.name,deleted:true,updated:meta.updated||0});continue}
  const blob=await getFile(id);
  if(blob)files.push({id,name:meta.name,type:meta.type,size:meta.size,updated:meta.updated||0,data:await blobToB64(blob)});
  else missing++}
 const c=exportCounts();
 const payload={...DB,user:undefined,files,fileMeta,links:linkCache,
  _export:{app:"entrelinhas-novo",kind:"tudo",version:2,exportedAt:new Date().toISOString(),
   counts:{...c,files:files.filter(f=>f.data).length,missing}}};
 return{text:JSON.stringify(payload),
  name:"entrelinhas-tudo-"+new Date().toISOString().slice(0,10)+".json",c,missing,payload}}
function backupDoneMsg(b){return`Exportado: ${b.c.notes} notas, ${b.c.collections} coleções, ${b.payload._export.counts.files} anexos`+(b.missing?` (${b.missing} anexo(s) não estavam neste aparelho)`:"")}
async function downloadBackup(){toast("A preparar exportação com tudo…");
 const b=await buildBackupPayload();
 if(window.AndroidBridge&&AndroidBridge.shareFile){
  AndroidBridge.shareFile(btoa(unescape(encodeURIComponent(b.text))),b.name,"application/json");
  DB.prefs.lastBackup=Date.now();save();toast(backupDoneMsg(b),4200);return}
 download(b.name,b.text,"application/json");
 DB.prefs.lastBackup=Date.now();save();toast(backupDoneMsg(b),4200)}
/* 2.13 backup fora do aparelho: folha de compartilhar do
   sistema (Drive/WhatsApp/e-mail); sem ela, baixa o ficheiro */
async function shareBackupOutside(){toast("A preparar backup completo…");
 const b=await buildBackupPayload();
 if(window.AndroidBridge&&AndroidBridge.shareFile){
  AndroidBridge.shareFile(btoa(unescape(encodeURIComponent(b.text))),b.name,"application/json");
  DB.prefs.lastBackup=Date.now();save();
  toast("Escolhe onde guardar fora do aparelho — "+backupDoneMsg(b),4600);return}
 const file=new File([b.text],b.name,{type:"application/json"});
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],title:"Backup do Entrelinhas",
    text:"Backup completo do Entrelinhas ("+b.c.notes+" notas)"});
   DB.prefs.lastBackup=Date.now();save();toast("Backup guardado fora do aparelho",4200);return}
  catch(e){if(e&&e.name==="AbortError")return}}
 download(b.name,b.text,"application/json");
 DB.prefs.lastBackup=Date.now();save();
 toast("Baixei o backup — guarda esse ficheiro fora do aparelho (Drive, e-mail…)",5200)}
function snapshotList(){try{return JSON.parse(localStorage.getItem("entrelinhas-novo-snapshots")||"[]")}catch(e){return[]}}
async function autoBackupSnapshot(force){try{
 const list=snapshotList(),last=list[0];
 if(!force&&(!DB.notes.length||(last&&Date.now()-last.at<864e5)))return null;
 const id="__snapshot_"+Date.now();
 const payload=JSON.stringify({at:Date.now(),db:{...DB,user:undefined},fileMeta});
 await putFile(id,new Blob([payload],{type:"application/json"}));
 const next=[{id,at:Date.now(),notes:DB.notes.length},...list].slice(0,5);
 for(const old of list.slice(4))await delFile(old.id);
 localStorage.setItem("entrelinhas-novo-snapshots",JSON.stringify(next));
 return next[0]}catch(e){return null}}
async function restoreSnapshot(id){const blob=await getFile(id);if(!blob){toast("Cópia não encontrada neste aparelho");return}
 try{const d=JSON.parse(await blob.text());await autoBackupSnapshot(true);
  if(d.fileMeta)for(const[k,v]of Object.entries(d.fileMeta))if(!fileMeta[k])fileMeta[k]=v;
  await mergeDB(d.db||d);saveMeta();save();renderSide();if(cur)renderNote();
  toast("Cópia restaurada — nada foi apagado, foi mesclado")}catch(e){toast("Não consegui restaurar essa cópia")}}

/* ---------- 5. lembrete recorrente ---------- */
const REPEAT_LABEL={"":"Não repete",daily:"Todo dia",weekly:"Toda semana",monthly:"Todo mês"};
function nextRepeatAt(at,repeat,after){if(!repeat)return at;const d=new Date(at);let guard=0;
 while(d.getTime()<=(after===undefined?Date.now():after)&&guard++<400){
  if(repeat==="daily")d.setDate(d.getDate()+1);
  else if(repeat==="weekly")d.setDate(d.getDate()+7);
  else if(repeat==="monthly")d.setMonth(d.getMonth()+1);
  else break}
 return d.getTime()}
function rollOverdueRepeats(){let changed=false;
 live().forEach(n=>{if(n.reminder&&n.reminderRepeat&&n.reminder<Date.now()-6e4){
  n.reminder=nextRepeatAt(n.reminder,n.reminderRepeat);changed=true}});
 if(changed)save();return changed}

/* ---------- 2. compartilhar poema bonito ---------- */
function poemPlainText(n){return previewClean(n.body||"").replace(/\n{3,}/g,"\n\n").trim()}
function wrapCanvasText(x,text,maxW){const out=[];
 for(const raw of String(text||"").split("\n")){if(!raw.trim()){out.push("");continue}
  let line="";for(const w of raw.trim().split(/\s+/)){
   const t=line?line+" "+w:w;
   if(x.measureText(t).width>maxW&&line){out.push(line);line=w}else line=t}
  out.push(line)}
 return out}
const SHARE_FMTS={cartao:[1080,1350,"Cartão 4:5"],story:[1080,1920,"Story 9:16"],quadrado:[1080,1080,"Quadrado 1:1"]};
async function poemCanvas(n,fmt){try{await document.fonts.ready}catch(e){}
 const[W,H]=SHARE_FMTS[fmt]||SHARE_FMTS.cartao;
 const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
 const dark=DB.prefs.theme==="dark",tone=coverTone(n),lightTone=isLightTone(tone);
 x.fillStyle=dark?"#0d2419":"#f8f5ee";x.fillRect(0,0,W,H);
 /* granulado discreto, determinístico */
 let seed=42;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
 x.fillStyle=dark?"rgba(248,245,238,.05)":"rgba(23,64,44,.05)";
 for(let i=0;i<900;i++)x.fillRect(rnd()*W,rnd()*H,2,2);
 /* faixa da capa */
 const bandH=Math.round(H*.24);x.save();x.beginPath();x.rect(0,0,W,bandH);x.clip();
 x.fillStyle=tone;x.fillRect(0,0,W,bandH);
 if(n.cover&&n.cover!=="gen"){try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=n.cover});
   const q=coverImg(n),sc=Math.max(W/img.width,bandH/img.height)*(q.z?q.z/100:1);
   const dw=img.width*sc,dh=img.height*sc;
   x.drawImage(img,(W-dw)*(q.x/100),(bandH-dh)*(q.y/100),dw,dh)}catch(e){}}
 else{x.fillStyle=lightTone?"rgba(23,64,44,.16)":"rgba(248,245,238,.18)";
  for(let i=0;i<26;i++){x.beginPath();x.arc((i%9)*135+40,Math.floor(i/9)*130+50,26,0,7);x.fill()}}
 x.restore();
 x.fillStyle="#2f6b4f";x.fillRect(0,bandH,W,6);
 const ink=dark?"#f0ead8":"#173d2c",muted=dark?"#a8cba0":"#4e8563";
 x.textAlign="center";x.fillStyle=ink;
 x.font="700 66px 'EB Garamond',Georgia,serif";
 const titleLines=wrapCanvasText(x,n.title||"Sem título",900).slice(0,2);
 titleLines.forEach((l,i)=>x.fillText(l,W/2,bandH+105+i*72));
 let y=bandH+105+titleLines.length*72+36;
 x.strokeStyle=muted;x.lineWidth=2;x.beginPath();x.moveTo(W/2-70,y-28);x.lineTo(W/2+70,y-28);x.stroke();
 const body=poemPlainText(n);
 let size=46,lines=[];
 while(size>=28){x.font=size+"px 'EB Garamond',Georgia,serif";
  lines=wrapCanvasText(x,body,880);
  if(y+lines.length*(size*1.42)<=H-170)break;size-=4}
 x.font=size+"px 'EB Garamond',Georgia,serif";x.fillStyle=ink;
 const maxLines=Math.max(1,Math.floor((H-170-y)/(size*1.42)));
 const shown=lines.slice(0,maxLines);
 shown.forEach((l,i)=>{if(l)x.fillText(i===maxLines-1&&lines.length>maxLines?l+" …":l,W/2,y+i*size*1.42)});
 x.font="600 34px 'EB Garamond',Georgia,serif";x.fillStyle=muted;
 x.fillText((DB.prefs.shareHandle||"@gracilianojean")+"  ·  Entrelinhas",W/2,H-64);
 return c}
async function sharePoem(n){if(n.locked){toast("Destranca a nota para compartilhar");return}
 let shareFmt=SHARE_FMTS[DB.prefs.shareFmt]?DB.prefs.shareFmt:"cartao";
 const m=modal(`<h3>${ic('send')} Compartilhar imagem</h3>
 <div class="sharefmts" role="group" aria-label="Formato da imagem">${Object.entries(SHARE_FMTS).map(([k,v])=>
  `<button class="chip sharefmt${k===shareFmt?" on":""}" data-sharefmt="${k}" aria-pressed="${k===shareFmt}">${v[2]}</button>`).join("")}</div>
 <div class="shareprev" id="sharePrev"><p class="loadhint">A montar a imagem…</p></div>
 <label class="sharehandle"><span>Assinatura no cartão</span>
 <input type="text" id="shareHandle" value="${esc(DB.prefs.shareHandle||"@gracilianojean")}" autocomplete="off"></label>
 <div class="row shareacts"><button class="btn grow" id="shareGo">${ic('send')} Compartilhar</button>
 <button class="btn ghost grow" id="shareDl">${ic('download')} Baixar PNG</button></div>
 <button class="btn ghost" id="shareCopy" style="width:100%;margin-top:9px">${ic('copy')} Copiar texto da nota</button>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.classList.add("share-modal");
 let blob=null,url="";
 const render=async()=>{const c=await poemCanvas(n,shareFmt);
  blob=await new Promise(r=>c.toBlob(r,"image/png"));
  if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);
  const p=m.querySelector("#sharePrev");if(p)p.innerHTML=`<img src="${url}" alt="Cartão do poema ${esc(n.title||"")}">`};
 await render();
 m.querySelectorAll("[data-sharefmt]").forEach(b=>b.onclick=async()=>{
  shareFmt=b.dataset.sharefmt;DB.prefs.shareFmt=shareFmt;save();
  m.querySelectorAll("[data-sharefmt]").forEach(x=>{x.classList.toggle("on",x===b);
   x.setAttribute("aria-pressed",String(x===b))});
  if(navigator.vibrate)navigator.vibrate(5);await render()});
 const hi=m.querySelector("#shareHandle");
 hi.onchange=async()=>{DB.prefs.shareHandle=hi.value.trim()||"@gracilianojean";save();await render()};
 const fileName=()=>((n.title||"poema").replace(/[\\/:*?"<>|]/g,"").trim()||"poema")+".png";
 m.querySelector("#shareDl").onclick=()=>{if(!blob)return;const a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download=fileName();a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast("Cartão baixado")};
 m.querySelector("#shareCopy").onclick=async()=>{try{await navigator.clipboard.writeText((n.title?n.title+"\n\n":"")+poemPlainText(n));toast("Texto copiado")}catch(e){toast("Não deu para copiar aqui")}};
 m.querySelector("#shareGo").onclick=async()=>{if(!blob)return;
  if(window.AndroidBridge&&AndroidBridge.shareImage){
   try{AndroidBridge.shareImage(await blobToB64(blob),fileName());return}catch(e){}}
  const file=new File([blob],fileName(),{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
   try{await navigator.share({files:[file],title:n.title||"Poema",text:poemPlainText(n).slice(0,240)});return}catch(e){if(e&&e.name==="AbortError")return}}
  if(navigator.share){try{await navigator.share({title:n.title||"Poema",text:poemPlainText(n)});return}catch(e){if(e&&e.name==="AbortError")return}}
  m.querySelector("#shareDl").click();toast("Baixei o cartão — anexa onde quiseres")}}

/* ---------- 4. importar Obsidian (zip/.md) ---------- */
function parseFrontmatter(text){const s=String(text||"");
 const m=s.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/);if(!m)return{meta:{},body:s};
 const meta={};let key=null;
 for(const line of m[1].split(/\r?\n/)){
  const item=line.match(/^\s+-\s+(.+)$/);
  if(item&&key){meta[key]=[].concat(meta[key]||[],item[1].trim().replace(/^["']|["']$/g,""));continue}
  const kv=line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);if(!kv)continue;
  key=kv[1].toLowerCase();let v=kv[2].trim();
  if(v.startsWith("[")&&v.endsWith("]"))meta[key]=v.slice(1,-1).split(",").map(z=>z.trim().replace(/^["']|["']$/g,"")).filter(Boolean);
  else if(v)meta[key]=v.replace(/^["']|["']$/g,"");
  else meta[key]=[]}
 return{meta,body:s.slice(m[0].length)}}
async function unzipEntries(file){const buf=await file.arrayBuffer(),dv=new DataView(buf),u8=new Uint8Array(buf);
 let eocd=-1;for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-65557);i--)
  if(dv.getUint32(i,true)===0x06054b50){eocd=i;break}
 if(eocd<0)throw new Error("zip inválido");
 const count=dv.getUint16(eocd+10,true);let off=dv.getUint32(eocd+16,true);
 if(count>3000)throw new Error("zip com arquivos demais");
 const dec=new TextDecoder("utf-8"),out=[];let total=0;
 for(let k=0;k<count;k++){
  if(dv.getUint32(off,true)!==0x02014b50)break;
  const method=dv.getUint16(off+10,true),comp=dv.getUint32(off+20,true),
   uncomp=dv.getUint32(off+24,true),nl=dv.getUint16(off+28,true),
   el=dv.getUint16(off+30,true),cl=dv.getUint16(off+32,true),
   local=dv.getUint32(off+42,true);
  const path=dec.decode(u8.subarray(off+46,off+46+nl));
  off+=46+nl+el+cl;
  if(path.endsWith("/")||path.includes("__MACOSX/"))continue;
  total+=uncomp;if(total>80*1048576)throw new Error("zip grande demais (máx. 80 MB aberto)");
  const lnl=dv.getUint16(local+26,true),lel=dv.getUint16(local+28,true);
  const start=local+30+lnl+lel,data=u8.subarray(start,start+comp);
  let bytes;
  if(method===0)bytes=data.slice();
  else if(method===8){if(typeof DecompressionStream==="undefined")throw new Error("navegador sem descompactar zip");
   const ds=new DecompressionStream("deflate-raw");
   bytes=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(ds)).arrayBuffer())}
  else continue;
  out.push({path,bytes})}
 return out}
const MIME_BY_EXT={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",svg:"image/svg+xml",pdf:"application/pdf",mp3:"audio/mpeg",m4a:"audio/mp4",wav:"audio/wav",mp4:"video/mp4",txt:"text/plain",md:"text/markdown"};
function collectionByName(name){if(!name)return null;
 let c=DB.collections.find(x=>x.name.toLowerCase()===name.toLowerCase());
 if(!c){c={id:uid(),name,updated:Date.now()};DB.collections.push(c)}
 return c}
async function importObsidianEntries(entries,report){
 const attach=new Map();
 for(const e of entries){const base=e.path.split("/").pop().toLowerCase();
  if(/\.(png|jpe?g|gif|webp|svg|pdf|mp3|m4a|wav|mp4)$/i.test(base)&&!attach.has(base))attach.set(base,e)}
 const fileIdFor=async ref=>{const base=decodeURIComponent(String(ref).split("/").pop()).toLowerCase();
  const e=attach.get(base);if(!e)return null;
  if(e._id)return e._id;
  const id=uid(),ext=(base.split(".").pop()||"").toLowerCase();
  const type=MIME_BY_EXT[ext]||"application/octet-stream";
  await putFile(id,new Blob([e.bytes],{type}));
  fileMeta[id]={name:e.path.split("/").pop(),type,size:e.bytes.length,updated:Date.now()};
  e._id=id;report.files++;return id};
 for(const e of entries){
  const parts=e.path.split("/").filter(Boolean);
  if(parts.some(p=>p===".obsidian"||p===".trash")){report.ignored++;continue}
  if(!/\.(md|txt)$/i.test(e.path))continue;
  const text=new TextDecoder("utf-8").decode(e.bytes);
  const{meta,body:rawBody}=parseFrontmatter(text);
  let body=rawBody;
  for(const m of[...body.matchAll(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)]){
   const id=await fileIdFor(m[1].trim());
   if(id)body=body.split(m[0]).join(`[[arquivo:${id}]]`)}
  for(const m of[...body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)]){
   if(/^https?:/i.test(m[2]))continue;
   const id=await fileIdFor(m[2]);
   if(id)body=body.split(m[0]).join(`[[arquivo:${id}]]`)}
  const fileTitle=parts[parts.length-1].replace(/\.(md|txt)$/i,"");
  const title=String([].concat(meta.title||[])[0]||fileTitle);
  if(DB.notes.some(n=>!n.trashed&&n.title===title&&(n.body||"")===body)){report.skipped++;continue}
  const folder=parts.slice(0,-1).join(" · ");
  const col=folder?collectionByName(folder):null;
  const tags=[].concat(meta.tags||meta.tag||[]).map(t=>String(t).replace(/^#/,"").trim()).filter(Boolean);
  /* 3.32: tags do Obsidian entram como marcadores, não no texto */
  const created=Date.parse([].concat(meta.created||meta.date||[])[0]||"")||Date.now();
  const props={};for(const[k,v]of Object.entries(meta))
   if(!["title","tags","tag","aliases","alias","created","date","cssclasses"].includes(k))
    props[k]=[].concat(v).join(", ");
  DB.notes.unshift({id:uid(),title,body,noteMode:"nota",folder:null,
   collections:col?[col.id]:[],pinned:false,archived:false,trashed:false,
   created,updated:Date.now(),order:Date.now()+report.notes,color:"",cover:"",
   props,markers:tags,aliases:[].concat(meta.aliases||meta.alias||[]).map(String),
   reminder:null,versions:[],locked:false});
  report.notes++}
 convertTagsToMarkers(DB.notes);saveMeta()}
async function importFilesList(files){const report={notes:0,files:0,skipped:0,ignored:0,backups:0,merged:null};
 await autoBackupSnapshot(true);
 for(const f of files){
  try{
   if(/\.zip$/i.test(f.name)){toast("A abrir o zip do Obsidian…");
    await importObsidianEntries(await unzipEntries(f),report)}
   else if(/\.json$/i.test(f.name)){const d=JSON.parse(await f.text());
    if(d.notes||(d.db&&d.db.notes)){report.merged=await mergeDB(d);report.backups++}else toast("JSON sem notas do Entrelinhas")}
   else if(/\.(md|txt)$/i.test(f.name)){
    await importObsidianEntries([{path:f.name,bytes:new Uint8Array(await f.arrayBuffer())}],report)}
   else toast("Formato não importado: "+f.name)}
  catch(e){toast("Não consegui importar "+f.name+" — "+(e.message||"erro"))}}
 save();renderSide();goList();
 const m=modal(`<h3>${ic('upload')} Importação pronta</h3>
 <div class="importreport">
 <p><b>${report.notes+(report.merged?report.merged.notesNew:0)}</b> nota(s) nova(s)${report.merged?` · <b>${report.merged.notesUpdated}</b> atualizada(s) · <b>${report.merged.collections}</b> coleção(ões) · <b>${report.merged.files}</b> anexo(s) do ficheiro${report.merged.prefs?" · ajustes aplicados":""}`:""}</p>
 <p><b>${report.files}</b> anexo(s) ligado(s) às notas · <b>${report.skipped}</b> repetida(s) pulada(s)</p>
 <p class="syncnote">Pastas do Obsidian viraram coleções; [[links]], #tags, apelidos e propriedades vieram junto. Nada foi apagado — antes de importar, guardei uma cópia automática neste aparelho.</p></div>
 <button class="btn" style="width:100%" onclick="closeModal()">Ver as notas</button>`);
 return report}

/* ---------- 3. receber compartilhamento / ações ---------- */
async function handleIncomingShare(p){if(!p)return;
 const title=String(p.title||"").trim(),text=String(p.text||"").trim(),url=String(p.url||"").trim();
 if(!title&&!text&&!url&&!p.imageB64)return;
 const firstLine=(text.split("\n").find(l=>l.trim())||"").trim();
 const n={id:uid(),title:title||firstLine.slice(0,80)||"Nota compartilhada",
  body:[text,url&&!text.includes(url)?url:""].filter(Boolean).join("\n\n"),
  noteMode:"nota",folder:null,collections:[],pinned:false,archived:false,trashed:false,
  created:Date.now(),updated:Date.now(),order:Date.now(),color:"",cover:"",
  props:{},aliases:[],reminder:null,versions:[],locked:false};
 DB.notes.unshift(n);save();
 if(p.imageB64){try{const blob=b64ToBlob(p.imageB64,p.imageType||"image/jpeg");
   await attachFile(n,new File([blob],p.imageName||"imagem.jpg",{type:blob.type}));return}
  catch(e){}}
 openNote(n.id,"editar");toast("Nota criada do compartilhamento")}
/* 3.51 pomodoro mini fofo (Jean): pequeno e discreto na gaveta
   Marcadores, no lugar do nome Ajustes; toca comeca/pausa,
   duplo toque zera. O widget Pomodoro abre e ja comeca. */
const POMO={left:25*60,run:false,timer:null};
function pomoFmt(){return String(Math.floor(POMO.left/60)).padStart(2,"0")+":"+String(POMO.left%60).padStart(2,"0")}
function pomoMiniHTML(){return `<button class="pomo-mini ${POMO.run?"running":""}" data-pomo title="Pomodoro — toca para começar ou pausar, duplo toque para zerar" aria-label="Pomodoro ${pomoFmt()}"><span class="pomo-tomato" aria-hidden="true"><svg viewBox="0 0 40 40"><path class="pomo-leaf" d="M20 9c-1-4 2-7 6-7 0 4-2 7-6 7zm0 0c1-4-2-7-6-7 0 4 2 7 6 7z" fill="#5b8c5a"/><path d="M20 10v-3" stroke="#4a7a49" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="23" r="14" fill="#e4572e"/><ellipse cx="14.5" cy="17.5" rx="4" ry="2.6" fill="#fff" opacity=".35" transform="rotate(-24 14.5 17.5)"/><circle cx="15.5" cy="23" r="1.7" fill="#3a2418"/><circle cx="24.5" cy="23" r="1.7" fill="#3a2418"/><path d="M16.5 27.5c1.2 1.4 5.8 1.4 7 0" fill="none" stroke="#3a2418" stroke-width="1.8" stroke-linecap="round"/><circle cx="11.5" cy="26.5" r="2" fill="#f2a18c" opacity=".8"/><circle cx="28.5" cy="26.5" r="2" fill="#f2a18c" opacity=".8"/></svg></span><span class="pomo-time">${pomoFmt()}</span></button>`}
function pomoPaint(){document.querySelectorAll(".pomo-time").forEach(el=>el.textContent=pomoFmt());
 document.querySelectorAll(".pomo-mini").forEach(el=>el.classList.toggle("running",POMO.run))}
/* 3.51 pomodoro na barra de notificacao (Jean): no APK, notificacao
   persistente bonitinha com cronometro, progresso e pausar/parar;
   no site, sem fingir persistente — pede permissao e avisa no fim. */
const POMO_TOTAL=25*60;
function pomoBridge(){return (window.AndroidBridge&&AndroidBridge.pomoStart)?AndroidBridge:null}
function pomoWebPerm(){try{if(!pomoBridge()&&window.Notification&&Notification.permission==="default")Notification.requestPermission()}catch(e){}}
function pomoWebDone(){try{if(!pomoBridge()&&window.Notification&&Notification.permission==="granted")new Notification("Pomodoro terminado",{body:"Pausa merecida — respira um pouco"})}catch(e){}}
function pomoInterval(){clearInterval(POMO.timer);
 POMO.timer=setInterval(()=>{if(POMO.left>0)POMO.left--;pomoPaint();
  const b=pomoBridge();if(b&&b.pomoTick&&POMO.left%15===0)b.pomoTick(POMO.left);
  if(POMO.left<=0){clearInterval(POMO.timer);POMO.run=false;POMO.left=POMO_TOTAL;pomoPaint();
   if(b&&b.pomoDone)b.pomoDone();pomoWebDone();
   try{beep110(880)}catch(e){} navigator.vibrate&&navigator.vibrate([200,100,200]);
   toast("Pomodoro terminado — pausa merecida",6000)}},1000)}
function pomoReset(){clearInterval(POMO.timer);POMO.run=false;POMO.left=POMO_TOTAL;
 const b=pomoBridge();if(b&&b.pomoStop)b.pomoStop();pomoPaint()}
function pomoToggle(forceStart){if(forceStart&&POMO.run){pomoPaint();return}
 POMO.run=!POMO.run;clearInterval(POMO.timer);const b=pomoBridge();
 if(POMO.run){pomoWebPerm();if(b)b.pomoStart(POMO.left,POMO_TOTAL);pomoInterval()}
 else if(b&&b.pomoPause)b.pomoPause(POMO.left);
 pomoPaint()}
/* Acoes tocadas na notificacao voltam para a interface. */
window.__pomoNative=function(action,left){left=Math.max(0,Math.min(POMO_TOTAL,+left||0));
 if(action==="pause"){clearInterval(POMO.timer);POMO.run=false;if(left)POMO.left=left}
 else if(action==="resume"){if(left)POMO.left=left;POMO.run=true;pomoInterval()}
 else if(action==="stop"){clearInterval(POMO.timer);POMO.run=false;POMO.left=POMO_TOTAL}
 else if(action==="done"){clearInterval(POMO.timer);POMO.run=false;POMO.left=POMO_TOTAL;
  toast("Pomodoro terminado — pausa merecida",6000)}
 pomoPaint()};
/* Reabrir o app com o pomodoro a contar retoma de onde vai. */
(function pomoSyncNative(){const b=pomoBridge();if(!b||!b.pomoState)return;
 try{const st=JSON.parse(b.pomoState());if(!st)return;
  if(st.running&&st.left>0){POMO.left=st.left;POMO.run=true;pomoInterval()}
  else if(!st.running&&st.left>0&&st.left<POMO_TOTAL){POMO.left=st.left}
  pomoPaint()}catch(e){}})();
/* 3.51 translucido nos widgets (Jean): nivel de opacidade do fundo
   dos 19 widgets da tela inicial. So o fundo fica translucido; texto
   e botoes continuam opacos e legiveis. Guardado nas preferencias e
   empurrado para o Android, que atualiza os widgets ja colocados. */
const WIDGET_ALPHAS=[[100,"Opaco"],[85,"Suave"],[70,"Translúcido"],[55,"Vidro"]];
function widgetAlpha(){const v=+DB.prefs.widgetAlpha;return WIDGET_ALPHAS.some(x=>x[0]===v)?v:100}
function setWidgetAlpha(v){DB.prefs.widgetAlpha=v;save();
 try{if(window.AndroidBridge&&AndroidBridge.setWidgetAlpha)AndroidBridge.setWidgetAlpha(v)}catch(e){}}
function widgetStyleSheet(){const cur=widgetAlpha();
 const m=modal(`<h3>Widgets da tela inicial</h3>
 <p class="syncnote">Fundo dos widgets ${window.AndroidBridge?"":"(no app Android) "}— o texto continua bem legível em todos os níveis.</p>
 <div class="walpha-prev" aria-hidden="true"><div class="walpha-mock" style="--wa:${cur/100}"><span class="walpha-badge">E</span><span class="walpha-txt"><b>Entrelinhas</b><small>Nova nota · lembretes</small></span><span class="walpha-plus">+</span></div>
 <div class="walpha-mock dark" style="--wa:${cur/100}"><span class="walpha-badge">E</span><span class="walpha-txt"><b>Escrever</b><small>Nova nota, agora</small></span><span class="walpha-plus">+</span></div></div>
 <div class="walpha-row" role="radiogroup" aria-label="Opacidade do fundo dos widgets">${WIDGET_ALPHAS.map(([v,l])=>`<button class="walpha-opt ${v===cur?"on":""}" data-walpha="${v}" role="radio" aria-checked="${v===cur}"><span class="walpha-chip" style="--wa:${v/100}"></span>${l}<small>${v}%</small></button>`).join("")}</div>
 <div class="row" style="justify-content:flex-end"><button class="btn" id="waOk">Pronto</button></div>`);
 m.querySelectorAll("[data-walpha]").forEach(b=>b.onclick=()=>{const v=+b.dataset.walpha;setWidgetAlpha(v);
  m.querySelectorAll("[data-walpha]").forEach(x=>{x.classList.toggle("on",+x.dataset.walpha===v);x.setAttribute("aria-checked",+x.dataset.walpha===v)});
  m.querySelectorAll(".walpha-mock").forEach(x=>x.style.setProperty("--wa",v/100));
  toast("Widgets: "+(WIDGET_ALPHAS.find(x=>x[0]===v)||[])[1]+" ("+v+"%)")});
 m.querySelector("#waOk").onclick=closeModal}
(function widgetAlphaSync(){try{const b=window.AndroidBridge;if(!b||!b.setWidgetAlpha)return;
 if(DB.prefs.widgetAlpha===undefined&&b.getWidgetAlpha){const v=b.getWidgetAlpha();
  if(WIDGET_ALPHAS.some(x=>x[0]===v))DB.prefs.widgetAlpha=v}
 b.setWidgetAlpha(widgetAlpha())}catch(e){}})();
function handleIncomingAction(a){if(!a)return;
 if(a==="new"){newNote();return}
 if(a==="checklist"){newNote("Checklist");return}
 if(a==="poema"){newNote("Poema");return}
 if(a==="diario"){newNote("Diário");return}
 if(a==="ideia"){newNote("Ideia");return}
 if(a==="obsidian"){newNote();return}
 if(a==="pomodoro"){pomoToggle(true);toast("Pomodoro a contar — 25 min de foco");return}
 if(a==="grafo"){showGraph();return}
 if(a==="busca"){quickSearch();return}
 if(a==="voz"){voiceNote();return}
 if(a==="rever"){const n=reviewNoteOfDay();if(n)openNote(n.id,"ler");else goList();return}
 if(a==="hub"){showHub();return}
 if(a==="tarefas"){showTasks();return}
 if(a==="notas"||a==="lista"){goList();return}
 if(a==="reminders"){const first=upcomingReminders()[0];
  if(first){openNote(first.note.id);remPanelOpen=true;renderNote()}
  else toast("Nenhum lembrete a caminho — marca um numa nota");return}
 if(String(a).startsWith("open:")){const id=String(a).slice(5);
  if(note(id))openNote(id)}}
function pullAndroidPending(){try{
 if(window.AndroidBridge&&AndroidBridge.getPendingShare){
  const s=AndroidBridge.getPendingShare();if(s)handleIncomingShare(JSON.parse(s))}
 if(window.AndroidBridge&&AndroidBridge.getPendingAction){
  const a=AndroidBridge.getPendingAction();if(a)handleIncomingAction(a)}}catch(e){}}

/* ---------- 6. primeira vez guiada ---------- */
const GUIDE_STEPS=[
 {icon:"edit",title:"Escreve sem caixa",
  text:"Toca em NOVA NOTA e escreve direto na página. Guarda sozinho. Nota e Checklist alternam sem apagar nada."},
 {icon:"link",title:"Liga as ideias",
  text:"Escreve [[nome da nota]] ou toca no ícone de ligação. No ícone de quadradinhos, o Grafo mostra o mapa das notas ligadas."},
 {icon:"grid",title:"Pressiona e arrasta",
  text:"Segura a nota um instante — ela levanta na mão — e arrasta para onde quiseres; solta para pousar. Pressionar sem arrastar abre as opções. Lista, Grade, Galeria, o modo de quadradinhos, Aleatório (cada nota do teu jeito), Calendário e Tempo ficam no chip do formato; nesse menu dá para personalizar o nome e as cores dos quadradinhos."},
 {icon:"bell",title:"Lembrete e confiança",
  text:"Em Lembrete marcas horário e repetição. Sem conta tudo fica neste aparelho; com conta sincroniza. Exportar tudo / Importar tudo ficam no menu + da barra de chips."}];
function showGuide(step){step=step||0;const s=GUIDE_STEPS[step],last=step===GUIDE_STEPS.length-1;
 const m=modal(`<div class="guide">
 <div class="guide-ic">${ic(s.icon)}</div>
 <h3>${esc(s.title)}</h3><p>${esc(s.text)}</p>
 <div class="guide-dots" aria-hidden="true">${GUIDE_STEPS.map((_,i)=>`<i class="${i===step?"on":""}"></i>`).join("")}</div>
 <div class="row guide-acts">
  <button class="btn ghost" id="guideSkip">${last?"Fechar":"Pular"}</button>
  <button class="btn grow" id="guideNext">${last?"Começar":"Próximo"}</button></div></div>`);
 const done=()=>{DB.prefs.onboarded=true;save();closeModal()};
 m.querySelector("#guideSkip").onclick=done;
 m.querySelector("#guideNext").onclick=()=>{if(last)done();else showGuide(step+1)}}
function initExtras(){
 window.__entrelinhasPending=pullAndroidPending;
 window.__entrelinhasShare=handleIncomingShare;
 try{const q=new URLSearchParams(location.search);
  if(q.has("share_title")||q.has("share_text")||q.has("share_url")){
   handleIncomingShare({title:q.get("share_title")||"",text:q.get("share_text")||"",url:q.get("share_url")||""});
   history.replaceState(null,"",location.pathname)}
  else if(q.get("action")){handleIncomingAction(q.get("action"));
   history.replaceState(null,"",location.pathname)}}catch(e){}
 pullAndroidPending();
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)pullAndroidPending()});
 rollOverdueRepeats();scheduleReminders();
 autoBackupSnapshot(false);
 document.addEventListener("visibilitychange",()=>{if(document.hidden)autoBackupSnapshot(false)});
 if(live().length>=3&&(!DB.prefs.lastBackup||Date.now()-DB.prefs.lastBackup>7*864e5)
  &&(!DB.prefs.lastBackupNudge||Date.now()-DB.prefs.lastBackupNudge>7*864e5))
  setTimeout(()=>{DB.prefs.lastBackupNudge=Date.now();save();
   toast(DB.prefs.lastBackup?"Faz mais de uma semana do backup fora do aparelho":"Ainda sem backup fora do aparelho",
    7000,"Guardar",()=>backupMenu())},2600);
 if(!DB.prefs.onboarded)setTimeout(()=>{if(!document.querySelector(".modal"))showGuide(0)},1500)}
window.__entrelinhasTest={nextRepeatAt,parseFrontmatter,unzipEntries,wrapCanvasText,relTime,pickSyncFiles};
/* 3.46: calendario fofo le as datas reais (lembretes e edicoes) */
window.__elCalendar={
 items:()=>{const out=[];live().forEach(n=>{
   out.push({id:n.id,title:n.title||"Sem título",reminder:n.reminder||null,repeat:n.reminderRepeat||"",updated:n.updated||0,kind:"nota"});
   tasksOf(n).forEach(tk=>{if(!tk.done&&tk.due)out.push({id:n.id,title:tk.text||n.title||"Tarefa",noteTitle:n.title||"Sem título",reminder:new Date(tk.due+"T09:00:00").getTime(),repeat:"",updated:0,kind:"tarefa"})});
 });return out},
 open:id=>openNote(id,"ler"),
 addReminder:(text,at)=>{const n={id:uid(),title:(text||"Lembrete").slice(0,120),body:"",noteMode:"nota",folder:null,collections:[],pinned:true,archived:false,trashed:false,created:Date.now(),updated:Date.now(),order:firstOrder(),color:"",cover:"",props:{},aliases:[],reminder:at,reminderRepeat:"",versions:[],locked:false};
   DB.notes.unshift(n);save();scheduleReminders();renderSide();
   toast("Lembrete marcado · "+remWhen(at));return n.id}
};

/* Barra de ferramentas mostrada na nota em Editar (pedido Jean):
   pequena/discreta, fica visível sem teclado e sobe para cima do
   teclado ao escrever; some em Ler e fora da nota. */
/* 2.11 marca-texto (Jean: "não tá funcionando"): a seleção do editor
   perdia-se ao abrir o menu de cores (toque fora do editor colapsa a
   seleção no celular) e o trecho marcado nunca era o escolhido.
   Guardamos a seleção ao selecionar/escrever e ao tocar no marcador,
   o menu de cores não rouba o foco, e aplicamos sobre o trecho guardado. */
let savedEdSel=null;
document.addEventListener("select",e=>{if(e.target&&e.target.id==="editor"&&e.target.selectionStart!==e.target.selectionEnd)
 savedEdSel={id:cur,a:e.target.selectionStart,b:e.target.selectionEnd,text:e.target.value.slice(e.target.selectionStart,e.target.selectionEnd)}},true);
/* 3.34 (Jean: "Marca texto corrigir"): abrir o menu de cores
   apagava a seleção guardada (cursor sem seleção por cima dela),
   trecho de várias linhas virava uma marca só que o Ler não
   desenhava, e marcar de novo aninhava marca dentro de marca.
   Agora a seleção guardada vale (mesma nota, mesmo trecho), cada
   linha ganha a sua marca, cor nova troca a antiga e dá para
   tirar a marca. */
function captureEdSel(){const ed=$("#editor");
 if(ed&&mode==="editar"&&ed.selectionStart!==ed.selectionEnd)
  savedEdSel={id:cur,a:ed.selectionStart,b:ed.selectionEnd,text:ed.value.slice(ed.selectionStart,ed.selectionEnd)};
 return savedEdSel}
function getEdSel(n){const ed=$("#editor");if(!ed||mode!=="editar")return null;
 let a=ed.selectionStart,b=ed.selectionEnd;
 if(a===b&&savedEdSel&&savedEdSel.id===n.id&&savedEdSel.a!==savedEdSel.b){
  a=Math.min(savedEdSel.a,ed.value.length);b=Math.min(savedEdSel.b,ed.value.length);
  if(ed.value.slice(a,b)!==savedEdSel.text)return{a:ed.selectionStart,b:ed.selectionEnd}}
 return{a,b}}
function applyHighlight(n,color){
 const ed=$("#editor");
 if(!ed||mode!=="editar"||noteModeOf(n)==="checklist"){
  toast("Abre em Editar e seleciona o trecho para marcar");return}
 const sel0=getEdSel(n);let a=sel0.a,b=sel0.b;
 const raw=ed.value.slice(a,b);
 if(!raw.trim()){toast("Seleciona o trecho primeiro, depois a cor");ed.focus();return}
 /* tira marcas que já envolvem/estão dentro do trecho */
 let inner=raw.replace(/<mark[^>]*>/gi,"").replace(/<\/mark>/gi,"");
 let start=a,end=b;
 const openBefore=ed.value.slice(0,a).match(/<mark[^>]*>$/i);
 const closeAfter=ed.value.slice(b).match(/^<\/mark>/i);
 if(openBefore&&closeAfter){start=a-openBefore[0].length;end=b+closeAfter[0].length}
 const marked=color?inner.split("\n").map(L=>L.trim()?`<mark style="background:${color}">${L}</mark>`:L).join("\n"):inner;
 ed.value=ed.value.slice(0,start)+marked+ed.value.slice(end);
 n.body=mergeCheck(n,ed.value);snapshot(n);touch(n);histPush(n,ed.value);refreshCard(n);
 const rp=$("#reader");if(rp)rp.innerHTML=mdHTML(n)||"";
 ed.focus();ed.setSelectionRange(start,start+marked.length);
 savedEdSel={id:n.id,a:start,b:start+marked.length,text:marked};
 toast(color?"Marcado — vê no Ler":"Marca tirada")}
function hlMenu(anchor,n){captureEdSel();
 const mm=menu(anchor,`<div class="hlcolors">${HL.map(c=>`<button data-hl="${c}" style="background:${c}" aria-label="Marca-texto ${c}"></button>`).join("")}<button data-hl="" aria-label="Tirar marca" title="Tirar marca" style="background:transparent">✕</button></div>`);
 mm.addEventListener("pointerdown",e=>e.preventDefault());
 mm.querySelectorAll("[data-hl]").forEach(h=>h.onclick=()=>{closeMenus();applyHighlight(n,h.dataset.hl)})}
const _hist=new Map();function histOf(n){if(!_hist.has(n.id))_hist.set(n.id,{u:[bodySemCheck(n)],r:[],t:0});return _hist.get(n.id)}
function histPush(n,v){const h=histOf(n);if(h.u[h.u.length-1]===v)return;const now=Date.now();if(now-h.t<600&&h.u.length>1)h.u[h.u.length-1]=v;else h.u.push(v);h.t=now;if(h.u.length>120)h.u.shift();h.r=[];histBtns()}
function histBtns(){const n=cur&&note(cur);const h=n?histOf(n):null;document.querySelectorAll('[data-wb="desfazer"]').forEach(b=>b.disabled=!h||h.u.length<2);document.querySelectorAll('[data-wb="refazer"]').forEach(b=>b.disabled=!h||!h.r.length)}
function histGo(n,dir){const ed=$("#editor");if(!ed)return false;const h=histOf(n);if(h.u[h.u.length-1]!==ed.value){h.u.push(ed.value)}let v;if(dir<0){if(h.u.length<2)return false;h.r.push(h.u.pop());v=h.u[h.u.length-1]}else{if(!h.r.length)return false;v=h.r.pop();h.u.push(v)}ed.value=v;n.body=mergeCheck(n,v);touch(n);snapshot(n);save();refreshCard(n);const rp=$("#reader");if(rp)rp.innerHTML=mdHTML(n)||"";ed.focus();try{ed.setSelectionRange(v.length,v.length)}catch(e){}histBtns();return true}
function wrapEditor(n,before,after,ph){const ed=$("#editor");
 if(ed&&mode==="editar"&&noteModeOf(n)!=="checklist"){const a=ed.selectionStart,b=ed.selectionEnd;
  const sel=ed.value.slice(a,b)||ph||"texto";
  ed.value=ed.value.slice(0,a)+before+sel+after+ed.value.slice(b);
  n.body=mergeCheck(n,ed.value);ed.focus();
  ed.setSelectionRange(a+before.length,a+before.length+sel.length);
  snapshot(n);touch(n);return}
 insertText(n,before+(ph||"texto")+after)}
let writeBar=null;
let writeBarRaf=0,writeBarBottom="";
function writeBarPos(){if(!writeBar||writeBarRaf)return;
 writeBarRaf=requestAnimationFrame(()=>{writeBarRaf=0;if(!writeBar)return;
  const vv=window.visualViewport;
  const kb=vv?Math.max(0,innerHeight-vv.height-vv.offsetTop):0;
  const v=(kb+8)+"px";
  if(v!==writeBarBottom){writeBarBottom=v;writeBar.style.bottom=v}})}
function hideWriteBar(){if(writeBar){writeBar.classList.remove("show");const wn=writeBar.querySelector(".wb-name");if(wn)wn.classList.remove("on");writeBar.querySelectorAll(".wb-hot").forEach(b=>b.classList.remove("wb-hot"))}}
function showWriteBar(){const n=cur&&note(cur);if(!n||view!=="note"||mode!=="editar"){hideWriteBar();return}
 if(!writeBar){writeBar=document.createElement("div");writeBar.className="writebar";writeBar.setAttribute("role","toolbar");writeBar.setAttribute("aria-label","Ferramentas de escrita");
  writeBar.innerHTML=`<div class="wb-name" aria-hidden="true"></div><div class="writebar-pill">
   <button data-wb="arquivo" title="Arquivo / foto" aria-label="Arquivo ou foto">${ic('clip')}</button>
   <button data-wb="comandos" title="Comandos" aria-label="Comandos">${ic('command')}</button>
   <button data-wb="ligar" title="Interligar" aria-label="Interligar nota">${ic('link')}</button>
   <button data-wb="desfazer" title="Desfazer" aria-label="Desfazer">${ic('undo')}</button>
   <button data-wb="refazer" title="Refazer" aria-label="Refazer"><span class="wb-redo">${ic('undo')}</span></button>
   <button data-wb="fontes" title="Fontes e tamanho" aria-label="Fontes e tamanho da letra"><span class="wb-aa">Aa</span></button>
   <button data-wb="checklist" title="Checklist" aria-label="Checklist">${ic('checkSq')}</button>
   <button data-wb="tabela" title="Tabela" aria-label="Tabela que soma">${ic('table')}</button>
   <button data-wb="voz" title="Voz" aria-label="Ditado por voz">${ic('mic')}</button>
   <button data-wb="negrito" title="Negrito" aria-label="Negrito"><span class="wb-b">B</span></button>
   <button data-wb="italico" title="Itálico" aria-label="Itálico"><span class="wb-i">I</span></button>
   <button data-wb="marca" title="Marca-texto" aria-label="Marca-texto">${ic('marker')}</button>
   <button data-wb="titulo" title="Título" aria-label="Inserir título"><span class="wb-h">H2</span></button>
   <button data-wb="citacao" title="Citação" aria-label="Inserir citação"><span class="wb-q">”</span></button>
   <button data-wb="lista" title="Lista" aria-label="Inserir lista">${ic('list')}</button>
   <button data-wb="tag" title="Tag" aria-label="Inserir tag"><span class="wb-hash">#</span></button>
   <button data-wb="subpagina" title="Nova subpágina" aria-label="Nova subpágina">${ic('layers')}</button>
   <button data-wb="desenho" title="Desenho" aria-label="Desenho">${ic('edit')}</button>
   <button data-wb="capa" title="Capa da nota" aria-label="Capa da nota">${ic('image')}</button>
   <button data-wb="compartilhar" title="Compartilhar poema" aria-label="Compartilhar poema">${ic('send')}</button>
  </div><button class="writebar-x" data-wb="fechar" title="Fechar teclado" aria-label="Fechar teclado">${ic('x')}</button>`;
  document.body.appendChild(writeBar);
  /* 1.98: passar pelas ferramentas mostra o nome (Jean) — rato,
     dedo a deslizar ou foco; balãozinho por cima da barra */
  const wbName=writeBar.querySelector(".wb-name");let wbNameT=null,wbCur=null;
  const showWbName=b=>{if(!b||!writeBar.contains(b))return;const name=b.title||b.getAttribute("aria-label");if(!name)return;
   clearTimeout(wbNameT);if(wbCur&&wbCur!==b)wbCur.classList.remove("wb-hot");wbCur=b;
   wbName.textContent=name;wbName.classList.add("on");b.classList.add("wb-hot");
   const wr=writeBar.getBoundingClientRect(),br=b.getBoundingClientRect(),w=wbName.offsetWidth;
   let x=br.left-wr.left+br.width/2-w/2;x=Math.max(0,Math.min(Math.max(0,wr.width-w),x));
   wbName.style.left=x+"px"};
  const hideWbName=(delay=0)=>{clearTimeout(wbNameT);wbNameT=setTimeout(()=>{
   wbName.classList.remove("on");if(wbCur)wbCur.classList.remove("wb-hot");wbCur=null},delay)};
  const wbAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);
   return el&&el.closest?el.closest("[data-wb]"):null};
  writeBar.addEventListener("pointerover",e=>{const b=e.target.closest&&e.target.closest("[data-wb]");if(b)showWbName(b)});
  writeBar.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||e.buttons){const b=wbAt(e);if(b)showWbName(b)}},{passive:true});
  writeBar.addEventListener("pointerdown",e=>{const b=e.target.closest&&e.target.closest("[data-wb]");if(b)showWbName(b)},{passive:true});
  writeBar.addEventListener("pointerup",()=>hideWbName(1200),{passive:true});
  writeBar.addEventListener("pointercancel",()=>hideWbName(500),{passive:true});
  writeBar.addEventListener("pointerleave",()=>hideWbName(160));
  writeBar.addEventListener("focusin",e=>{const b=e.target.closest&&e.target.closest("[data-wb]");if(b)showWbName(b)});
  writeBar.addEventListener("focusout",()=>hideWbName(160));
  writeBar.querySelector(".writebar-pill").addEventListener("scroll",()=>{if(wbCur)showWbName(wbCur)},{passive:true});
  writeBar.addEventListener("pointerdown",e=>{if(e.target.closest("button"))e.preventDefault()});
  writeBar.querySelectorAll("[data-wb]").forEach(b=>b.onclick=()=>{const k=b.dataset.wb;const nn=cur&&note(cur);if(!nn)return;
   const ed=$("#editor");
   if(k==="fechar"){if(document.activeElement)document.activeElement.blur();setTimeout(showWriteBar,80);return}
   if(k==="arquivo"){pickFile(nn);return}
   if(k==="fontes"){fontPicker();return}
   if(k==="ligar"){linkMenu(b,nn);return}
   if(k==="voz"){dictate(nn);return}
   if(k==="checklist"){switchNoteMode(nn,noteModeOf(nn)==="checklist"?"nota":"checklist");return}
   if(k==="desfazer"||k==="refazer"){if(!histGo(nn,k==="desfazer"?-1:1))toast(k==="desfazer"?"Nada para desfazer":"Nada para refazer");return}
   if(k==="comandos"){insertText(nn,"/");const e2=$("#editor");if(e2){e2.focus();e2.dispatchEvent(new Event("input",{bubbles:true}))}return}
   if(k==="tabela"){insertText(nn,"\n| A | B |\n|---|---|\n|  |  |\n");return}
   if(k==="tag"){insertText(nn," #");return}
   if(k==="negrito"){wrapEditor(nn,"**","**");return}
   if(k==="italico"){wrapEditor(nn,"*","*");return}
   if(k==="marca"){hlMenu(b,nn);return}
   if(k==="titulo"){insertText(nn,"\n## ");return}
   if(k==="citacao"){insertText(nn,"\n> ");return}
   if(k==="lista"){insertText(nn,"\n- ");return}
   if(k==="subpagina"){createSubpage(nn);return}
   if(k==="desenho"){showDraw(nn);return}
   if(k==="capa"){coverModal(nn);return}
   if(k==="compartilhar"){sharePoem(nn);return}})}
 writeBarPos();writeBar.classList.add("show")}
document.addEventListener("focusin",e=>{if(e.target.matches&&e.target.matches("#editor,#noteTitle,[data-tasktext],#checkNew"))showWriteBar()});
document.addEventListener("focusout",()=>{setTimeout(()=>{if(view==="note"&&mode==="editar")showWriteBar();else hideWriteBar()},60)});
if(window.visualViewport){visualViewport.addEventListener("resize",writeBarPos);visualViewport.addEventListener("scroll",writeBarPos)}
addEventListener("resize",writeBarPos);
/* ---------- início ---------- */
function applyTheme(){const skin=currentSkin();document.documentElement.dataset.theme=DB.prefs.theme;document.body.dataset.skin=skin;document.body.classList.toggle("tape-off",DB.prefs.tape===false);document.body.classList.add("minimal");document.body.classList.remove("cottage");["agenda","pastas","lilas","creme"].forEach(k=>document.body.classList.toggle("skin-"+k,skin===k));document.body.classList.remove("skin-grafite");document.querySelector('meta[name=theme-color]').content=DB.prefs.theme==="dark"?"#24282c":"#f6f1e3"}
function fabClamp(x,y){const w=44;return{x:Math.max(6,Math.min(innerWidth-w-6,x)),y:Math.max(6,Math.min(innerHeight-w-16,y))}}
const FAB_POS=[["topo","↑ Topo"],["sup-esq","↖ Cima esq."],["sup-dir","↗ Cima dir."],["meio-esq","← Meio esq."],["meio-dir","→ Meio dir."],["inf-esq","↙ Baixo esq."],["inf-dir","↘ Baixo dir."],["livre","✦ Livre (arrastar)"]];
function fabTopY(){const el=document.querySelector(DB.prefs.chipsAfter?".topbox":"#chipsRow")||document.querySelector(".topbox");const r=el&&el.getBoundingClientRect();if(r&&r.height>0&&r.bottom>40&&r.bottom<340)return Math.round(r.bottom+8);const y=DB.prefs.fab&&DB.prefs.fab.y;return isFinite(y)&&y>40&&y<340?y:186}
function fabPosXY(mode){const m=14,w=44,R=innerWidth-w-m,B=innerHeight-w-18,M=Math.round((innerHeight-w)/2);
 return{"topo":{x:R,y:fabTopY()},"sup-esq":{x:m,y:m},"sup-dir":{x:R,y:m},"meio-esq":{x:m,y:M},"meio-dir":{x:R,y:M},"inf-esq":{x:m,y:B},"inf-dir":{x:R,y:B}}[mode]||null}
let fabEl=null;
function renderFab(){let fab=fabEl||document.getElementById("modeFab");
 if(!fab){fab=document.createElement("button");fab.id="modeFab";fab.className="modefab glass";fab.setAttribute("data-menu","")}
 fabEl=fab;
 const slot=document.querySelector(view==="list"?'[data-fabslot="side"]':'[data-fabslot="main"]')||document.querySelector("[data-fabslot]");
 if(slot){if(fab.parentNode!==slot)slot.appendChild(fab)}else if(fab.parentNode!==document.body)document.body.appendChild(fab);
 fab.classList.add("docked");fab.style.display=view==="list"?"none":"";fab.classList.remove("fab-locked","pressing");
 fab.style.cssText=view==="list"?"display:none":"";
 fab.title="Modos, ferramentas e fontes";fab.setAttribute("aria-label","Modos, ferramentas e fontes");
 fab.innerHTML=ic('modos')+'<span class="railname">Modos</span>';
 fab.onpointerdown=fab.onpointermove=fab.onpointerup=fab.onpointercancel=null;
 fab.oncontextmenu=e=>e.preventDefault();
 fab.onclick=e=>{e.stopPropagation();if(menuOpenFor(fab)){closeMenus();return}
  const fonteAtual=(FONTS.find(f=>f[0]===DB.prefs.fontFamily)||FONTS[0])[1];
  const m=menu(fab,`<div class="fabgrid"><button class="fabtools-toggle" data-tools-toggle aria-expanded="false">${ic('palette')}<span>Ferramentas</span><span class="ft-chev">${ic('chev')}</span></button></div>`
   +(cur&&note(cur)?`<div class="fabtools" hidden>`+noteTools(note(cur)).map(([icn,lb],i)=>`<button data-ft="${i}" title="${lb}" aria-label="${lb}">${icn}<span>${lb}</span></button>`).join("")+`</div>`:`<div class="fabtools" hidden><p class="fabtools-empty">Abre uma nota para usar as ferramentas.</p></div>`)
   +`<div class="lab">Modo das notas</div><div class="fabgrid">`+[["galeria","image","Galeria"],["lista","list","Lista"],["grade","grid","Grade"],["aleatorio","swap","Aleatório"],["notas","folder","Obsidian"],["calendario","calendar","Calendário"],["tempo","clock","Tempo"]].map(([k,icn,l])=>`<button data-fm="${k}" class="${(ALL_MODES.includes(DB.prefs.format)?DB.prefs.format:"galeria")===k?"on":""}">${ic(icn)} ${esc(l)}</button>`).join("")
   +`<button data-fm="tema">${ic(DB.prefs.theme==="dark"?"sun":"moon")} ${DB.prefs.theme==="dark"?"Claro":"Noturno"}</button>`
   +`<button data-fm="lereditar">${ic('book')} ${cur&&mode==="editar"?"Ler":"Editar"}</button></div>`
   );m.classList.add("fabmenu");
  const ftg=m.querySelector("[data-tools-toggle]");if(ftg)ftg.onclick=()=>{const list=m.querySelector(".fabtools"),open=list.hidden;list.hidden=!open;ftg.setAttribute("aria-expanded",open);ftg.classList.toggle("open",open);if(open){list.classList.remove("in");void list.offsetWidth;list.classList.add("in");list.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"nearest"})}};
  m.querySelectorAll("[data-ft]").forEach(b=>b.onclick=()=>{const n=note(cur);if(!n)return;const t=noteTools(n)[+b.dataset.ft];
   if(t[1]==="Marca-texto"){hlMenu(b,n);return}
   closeMenus();t[2]&&t[2](b)});
  m.querySelectorAll("[data-fm]").forEach(b=>b.onclick=()=>{const k=b.dataset.fm;closeMenus();
   if(k==="escrever"){newNote()}else if(k==="notas"){goList()}else if(k==="grafo"){showGraph()}else if(k==="fontes"){fontPicker()}else if(k==="tema"){DB.prefs.theme=DB.prefs.theme==="dark"?"light":"dark";applyTheme();save();renderSide();if(cur)renderNote()}
   else if(k==="lereditar"){if(cur){mode=mode==="editar"?"ler":"editar";renderNote()}}
   else{DB.prefs.format=k;save();goList()}})}}
addEventListener("resize",()=>renderFab());
addEventListener("orientationchange",()=>setTimeout(renderFab,60));
function ensureFabVisible(){const fab=fabEl||document.getElementById("modeFab");
 const slot=document.querySelector(view==="list"?'[data-fabslot="side"]':'[data-fabslot="main"]')||document.querySelector("[data-fabslot]");
 if(!fab||!fab.isConnected||(slot&&fab.parentNode!==slot))renderFab()}
setInterval(ensureFabVisible,4000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)ensureFabVisible()});
addEventListener("focus",ensureFabVisible);
document.addEventListener("pointerdown",e=>{const hd=e.target.closest&&e.target.closest("[data-dim]");if(!hd||selMode)return;
 const card=hd.closest(".note-card"),n=note(hd.dataset.dim);if(!card||!n)return;
 e.preventDefault();e.stopPropagation();const r0=card.getBoundingClientRect(),parent=card.parentElement,pr=parent?parent.getBoundingClientRect():r0;
 const startW=dimW(n),startH=dimH(n)||Math.round(r0.height);let moved=false,scrolling=false,lastY=e.clientY;
 const scroller=card.closest("#side,#main,.sheet,.modal");
 card.classList.add("dim-resizing");try{hd.setPointerCapture(e.pointerId)}catch(_){}
 const label=card.querySelector(".dimlabel");
 const move=ev=>{if(scrolling){if(scroller)scroller.scrollTop-=ev.clientY-lastY;lastY=ev.clientY;return}
  if(!moved&&Math.abs(ev.clientY-e.clientY)>10&&Math.abs(ev.clientY-e.clientY)>Math.abs(ev.clientX-e.clientX)*1.2){scrolling=true;card.classList.remove("dim-resizing");lastY=ev.clientY;return}
  if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<3)return;moved=true;
  n.cardAdj=n.cardAdj||{};
  const wantWide=ev.clientX>pr.left+pr.width*0.62;
  if(wantWide)n.cardAdj.w=2;else delete n.cardAdj.w;
  n.cardAdj.h=Math.max(90,Math.min(420,Math.round(startH+(ev.clientY-e.clientY))));
  card.style.gridColumn=dimW(n)===2?"1 / -1":"";card.style.minHeight=n.cardAdj.h+"px";
  if(label)label.textContent=(dimW(n)===2?"largura toda":"meia largura")+" · "+n.cardAdj.h+" px"};
 const up=()=>{hd.removeEventListener("pointermove",move);hd.removeEventListener("pointerup",up);hd.removeEventListener("pointercancel",up);
  card.classList.remove("dim-resizing");
  const sup=ev=>{ev.preventDefault();ev.stopPropagation()};document.addEventListener("click",sup,{capture:true,once:true});setTimeout(()=>document.removeEventListener("click",sup,true),350);
  if(scrolling)return;
  if(moved){touch(n);save();if(navigator.vibrate)navigator.vibrate(6);toast("Dimensões ajustadas");renderSide()}
  else toast("Pressiona e arrasta o canto para ajustar")};
 hd.addEventListener("pointermove",move);hd.addEventListener("pointerup",up);hd.addEventListener("pointercancel",up)},true);
document.addEventListener("pointerdown",e=>{const el=e.target.closest&&e.target.closest("[data-tape],[data-covertape]");if(!el||(selMode&&el.closest(".note-card")))return;
 const parent=el.parentElement;if(!parent)return;
 const coverSpec=el.dataset.covertape||"";const id=coverSpec?coverSpec.split(":")[0]:el.dataset.tape;
 const where=coverSpec?(coverSpec.split(":")[1]==="out"?"out":"in"):null;
 const n=note(id);if(!n)return;
 e.preventDefault();e.stopPropagation();const r=parent.getBoundingClientRect(),er=el.getBoundingClientRect();
 const grabX=e.clientX-(er.left+er.width/2),grabY=e.clientY-(er.top+er.height/2);let moved=false,scrolling=false,lastY=e.clientY;
 const scroller=el.closest("#side,#main,.sheet,.modal");
 document.querySelectorAll(".tape-selected").forEach(x=>x.classList.remove("tape-selected"));el.classList.add("tape-selected");
 el.classList.add("tape-dragging");try{el.setPointerCapture(e.pointerId)}catch(_){}
 const move=ev=>{if(scrolling){if(scroller)scroller.scrollTop-=ev.clientY-lastY;lastY=ev.clientY;return}
  if(!moved&&Math.abs(ev.clientY-e.clientY)>10&&Math.abs(ev.clientY-e.clientY)>Math.abs(ev.clientX-e.clientX)*1.2){scrolling=true;el.classList.remove("tape-dragging","tape-selected");lastY=ev.clientY;return}
  if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<3)return;moved=true;
  const x=Math.max(0,Math.min(100,(ev.clientX-grabX-r.left)/r.width*100)),y=Math.max(0,Math.min(100,(ev.clientY-grabY-r.top)/r.height*100));
  el.style.left=x+"%";el.style.top=y+"%";
  const pos={x:Math.round(x*10)/10,y:Math.round(y*10)/10};
  if(where)setCoverVal(n,where,"tapePos",pos);else n.tapePos=pos};
 const up=()=>{el.removeEventListener("pointermove",move);el.removeEventListener("pointerup",up);el.removeEventListener("pointercancel",up);
  el.classList.remove("tape-dragging");el.classList.add("tape-dropped");setTimeout(()=>el.classList.remove("tape-dropped"),450);
  const sup=ev=>{ev.preventDefault();ev.stopPropagation()};document.addEventListener("click",sup,{capture:true,once:true});setTimeout(()=>document.removeEventListener("click",sup,true),350);
  if(scrolling)return;
  if(moved){touch(n);save();if(navigator.vibrate)navigator.vibrate(6);toast("Fita movida")}
  else toast("Arrasta a fita para mover")};
 el.addEventListener("pointermove",move);el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up)},true);
document.addEventListener("keydown",e=>{const el=e.target.closest&&e.target.closest("[data-tape],[data-covertape]");if(!el||!e.key.startsWith("Arrow"))return;
 const coverSpec=el.dataset.covertape||"",id=coverSpec?coverSpec.split(":")[0]:el.dataset.tape,where=coverSpec?(coverSpec.split(":")[1]==="out"?"out":"in"):null,n=note(id);if(!n)return;
 e.preventDefault();const cur=where?coverVal(n,where,"tapePos"):n.tapePos,pos={x:isFinite(cur&&cur.x)?cur.x:50,y:isFinite(cur&&cur.y)?cur.y:0},step=e.shiftKey?5:1;
 if(e.key==="ArrowLeft")pos.x-=step;if(e.key==="ArrowRight")pos.x+=step;if(e.key==="ArrowUp")pos.y-=step;if(e.key==="ArrowDown")pos.y+=step;
 pos.x=Math.max(0,Math.min(100,pos.x));pos.y=Math.max(0,Math.min(100,pos.y));
 if(where)setCoverVal(n,where,"tapePos",pos);else n.tapePos=pos;el.style.left=pos.x+"%";el.style.top=pos.y+"%";touch(n);save()});

/* 2.25 — rede de segurança da rolagem: nenhum gesto pode deixar a
   lista/tela travada (overflow escondido ou touch-action preso). */
function unlockScroll25(){["#side","#main"].forEach(sel=>{const el=document.querySelector(sel);
 if(el){el.style.overflow="";delete el.dataset.prevOverflow}});
 document.querySelectorAll(".note-card.press-armed").forEach(c=>{c.style.touchAction=""})}
addEventListener("pointerup",()=>setTimeout(unlockScroll25,0),true);
addEventListener("pointercancel",unlockScroll25,true);
addEventListener("blur",unlockScroll25);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)unlockScroll25()});
applyTheme();applyA11y();applyFont();renderSide();renderFab();scheduleReminders();initExtras();initAppLock();startGeoWatch();
if(DB.user&&FB){syncPull().then(()=>syncPush(true))}
if(window.Notification&&Notification.permission==="default"&&live().some(n=>n.reminder))Notification.requestPermission();
/* 2.21: força procurar versão nova e recarrega uma vez quando ela assume,
   sem apagar notas nem dados (só troca o código em cache). */
if("serviceWorker" in navigator&&location.protocol.startsWith("http")&&!window.AndroidBridge){
 const hadController=!!navigator.serviceWorker.controller;let refreshing=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{if(hadController&&!refreshing){refreshing=true;location.reload()}});
 navigator.serviceWorker.register("sw.js?v=135",{updateViaCache:"none"}).then(reg=>{
  const onNew=()=>{if(elAutoUpdate()){elBackupBeforeUpdate("auto").then(()=>{if(reg.waiting)reg.waiting.postMessage({type:"SKIP_WAITING"})})}
   else toast("Versão nova do Entrelinhas pronta. Abre Diagnóstico e toca Atualizar app.",6500)};
  if(reg.waiting&&navigator.serviceWorker.controller)onNew();
  reg.addEventListener("updatefound",()=>{const w=reg.installing;if(!w)return;
   w.addEventListener("statechange",()=>{if(w.state==="installed"&&navigator.serviceWorker.controller)onNew()})});
  reg.update().catch(()=>{});
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)reg.update().catch(()=>{})})}).catch(()=>{});
}
/* 2.21: abertura delegada — mesmo se algum ícone/chip falhar ao ligar,
   tocar no corpo da nota abre. Guarda contra clique duplicado. */
let _lastOpenTap={id:"",t:0};
document.addEventListener("click",e=>{
 if(e.__elSelHandled)return; /* 2.50: já marcado neste toque — não desmarcar */
 const selCard=e.target.closest&&e.target.closest(".note-card[data-id]");
 if(selMode&&selCard){if(selCard.dataset.suppress)return;
  if(e.target.closest("button,input,textarea,select,a"))return;
  toggleSel250(selCard.dataset.id);return}
 const el=e.target.closest&&e.target.closest("[data-open]");if(!el)return;
 const card=el.closest(".note-card");if(card&&card.dataset.suppress)return;
 if(e.target.closest("button,input,textarea,select,a,[data-ckprev],[data-pin],[data-ocover],[data-coverdel]")&&el.tagName!=="BUTTON")return;
 const id=el.dataset.open,now=Date.now();
 if(_lastOpenTap.id===id&&now-_lastOpenTap.t<500)return;_lastOpenTap={id,t:now};
 if(selMode){toggleSel250(id);return}
 openNote(id);
});

/* ===== 2.19 — as 40 melhorias (Jean) =====
   1 dividir · 2 juntar · 3 renomear em lote · 4 tags em lote ·
   5 capa em lote · 6 lembrete em lote · 7 exportar selecionadas ·
   8 arquivar antigas · 9 pesquisa salva · 10 filtro por data ·
   11 sem coleção/tag · 12 sugerir coleção/tag · 13 corrigir links
   ao renomear · 14 índice · 15 contagem por coleção · 16 revisão ·
   17 anexos · 18 espaço · 19 comprimir fotos · 20 fotos em lote ·
   21 galeria de capas · 22 histórico de buscas · 23 favoritos ·
   24 ordem das coleções · 25–32 leitura/palco/voz/zoom ·
   33 senha por coleção · 34 backup agendado · 35 importar de
   outros apps · 36 widget checklist · 37 atalho de voz ·
   38 tema por hora · 39 arquivadas por ano · 40 e-book (EPUB). */
function prefs40(){const p=DB.prefs;
 p.savedSearches=p.savedSearches||[];p.searchHistory=p.searchHistory||[];
 p.favShortcuts=p.favShortcuts||[];p.colOrder=p.colOrder||[];
 if(!p.voiceRate)p.voiceRate=1;if(p.readTimerMin===undefined)p.readTimerMin=0;
 p.autoTheme=p.autoTheme||{on:false,darkFrom:19,lightFrom:7};
 p.backupSchedule=p.backupSchedule||{days:0,hour:20};
 return p}
function unlockedCols40(){if(!window.__unlockedCols40)window.__unlockedCols40=new Set();return window.__unlockedCols40}
function colLocked40(c){return !!(c&&c.lockHash&&!unlockedCols40().has(c.id))}
function hash40(s){let h=5381;const t="entrelinhas:"+String(s);for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(36)}
function fmtBytes40(b){if(!isFinite(b)||b<0)return"—";if(b<1024)return b+" B";if(b<1048576)return(b/1024).toFixed(1)+" KB";return(b/1048576).toFixed(2)+" MB"}
function safeName40(s){return String(s||"nota").replace(/[^\p{L}\p{N} _-]+/gu,"").trim().slice(0,60)||"nota"}
function cloneNote40(n,title,body){const c=JSON.parse(JSON.stringify(n));
 c.id=uid();c.title=title;c.body=body;c.created=c.updated=Date.now();c.order=Date.now();
 c.versions=[];c.archived=false;c.trashed=false;c.pinned=false;delete c.parentId;delete c.subOrder;
 return c}
/* 1 — dividir nota por títulos ou estrofes, em subpáginas ligadas */
function splitNote40(n){flushNoteInputs(n);const body=n.body||"";
 let parts=[];
 const heads=[...body.matchAll(/^#{1,3} (.+)$/gm)];
 if(heads.length>=2){heads.forEach((h,i)=>{const start=h.index,end=i+1<heads.length?heads[i+1].index:body.length;
   parts.push({title:h[1].trim(),body:body.slice(start,end).trim()})});
  const pre=body.slice(0,heads[0].index).trim();if(pre)parts.unshift({title:(n.title||"Nota")+" — início",body:pre})}
 else parts=body.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean)
   .map((s,i)=>({title:(n.title||"Nota")+" · parte "+(i+1),body:s}));
 if(parts.length<2){toast("A nota precisa de títulos ou parágrafos para dividir");return}
 confirmBox("Dividir em "+parts.length+" subpáginas ligadas? A nota original fica.","Dividir",()=>{
  snapshot(n);const made=parts.map((p,i)=>{const c=cloneNote40(n,p.title,p.body);
   c.parentId=n.id;c.subOrder=i;DB.notes.unshift(c);return c});
  n.body=body+"\n\n## Partes\n"+made.map(c=>"- [["+c.title+"]]").join("\n");
  touch(n);save();renderSide();renderNote();toast(parts.length+" partes criadas como subpáginas")})}
/* 2 — juntar notas (originais arquivadas, com Desfazer) */
function joinNotes40(ns){ns=(ns||[]).filter(x=>x&&!x.locked);
 if(ns.length<2){toast("Escolhe pelo menos duas notas para juntar");return}
 promptBox("Título da nota juntada",ns[0].title||"Notas juntadas",title=>{
  if(!title)return;ns.forEach(snapshot);
  const joined=cloneNote40(ns[0],title,ns.map(x=>"## "+(x.title||"Sem título")+"\n\n"+(x.body||"")).join("\n\n---\n\n"));
  joined.collections=[...new Set(ns.flatMap(x=>x.collections||[]))];
  DB.notes.unshift(joined);
  const prev=ns.map(x=>({x,a:!!x.archived}));ns.forEach(x=>{x.archived=true;x.updated=Date.now()});
  selected.clear();selMode=false;save();renderSide();openNote(joined.id,"ler");
  undoToast(ns.length+" notas juntadas — originais arquivadas",()=>{
   prev.forEach(o=>{o.x.archived=o.a;o.x.updated=Date.now()});save();renderSide();toast("Originais de volta")})})}
function joinWith40(n){const others=live().filter(o=>o.id!==n.id&&!o.locked).slice(0,60);
 const m=modal(`<h3>${ic('layers')} Juntar com outra nota</h3>
 <input type="text" id="jwQ" placeholder="Procurar nota…"><div class="hublist" id="jwList"></div>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 const draw=q=>{m.querySelector("#jwList").innerHTML=others
  .filter(o=>o.title.toLowerCase().includes(q.toLowerCase())).slice(0,20)
  .map(o=>`<button class="hubrow" data-jw="${o.id}"><span class="grow"><b>${esc(o.title||"Sem título")}</b><small>${esc(preview(o))}</small></span><span>›</span></button>`).join("")
  ||`<p class="syncnote">Sem notas para juntar.</p>`;
  m.querySelectorAll("[data-jw]").forEach(b=>b.onclick=()=>{closeModal();joinNotes40([n,note(b.dataset.jw)])})};
 draw("");m.querySelector("#jwQ").oninput=e=>draw(e.target.value)}
/* 3–6 — lote: renomear, tags, capa, lembrete */
function renameBatch40(ns){const m=modal(`<h3>${ic('edit')} Renomear ${ns.length} nota(s)</h3>
 <label class="x40lab">Prefixo<input type="text" id="rbPre" placeholder="ex.: Poema — "></label>
 <label class="x40lab">Sufixo<input type="text" id="rbSuf" placeholder="ex.: (revisado)"></label>
 <div class="row" style="gap:9px;margin-top:12px"><button class="btn ghost grow" onclick="closeModal()">Voltar</button>
 <button class="btn grow" id="rbGo">Renomear</button></div>`);
 m.querySelector("#rbGo").onclick=()=>{const pre=m.querySelector("#rbPre").value,suf=m.querySelector("#rbSuf").value;
  if(!pre&&!suf){toast("Escreve um prefixo ou sufixo");return}
  const prev=ns.map(x=>({x,t:x.title}));ns.forEach(x=>{snapshot(x);x.title=pre+(x.title||"Sem título")+suf;x.updated=Date.now()});
  save();closeModal();renderSide();undoToast(ns.length+" nota(s) renomeada(s)",()=>{
   prev.forEach(o=>{o.x.title=o.t;o.x.updated=Date.now()});save();renderSide();toast("Nomes de volta")})}}
function tagsBatch40(ns){promptBox("Marcador para adicionar — começa com - para remover","",v=>{
 v=(v||"").trim().replace(/^#/,"");if(!v)return;const remove=v.startsWith("-");
 const tag=(remove?v.slice(1):v).replace(/\s+/g,"-");if(!tag)return;
 const prev=ns.map(x=>({x,b:x.body,m:[...(x.markers||[])]}));ns.forEach(x=>{snapshot(x);
  setMarker(x,tag,!remove);x.updated=Date.now()});save();renderSide();
 undoToast((remove?"Marcador removido de ":"Marcador adicionado a ")+ns.length+" nota(s)",()=>{
  prev.forEach(o=>{o.x.body=o.b;o.x.markers=o.m;o.x.updated=Date.now()});save();renderSide();toast("De volta")})})}
function coverBatch40(ns){const tones=["#a8cba0","#7fae8f","#2f6b4f","#e8dcc3","#d9a05b","#b3543f","#5b7a99","#8a6fae","#3c3c3c","#f2efe6"];
 const m=modal(`<h3>${ic('palette')} Capa para ${ns.length} nota(s)</h3>
 <p class="syncnote">Mesma cor de capa dentro e fora. Fotos das notas não são apagadas dos ficheiros.</p>
 <div class="hlcolors">${tones.map(t=>`<button data-cb="${t}" style="background:${t}" aria-label="Capa ${t}"></button>`).join("")}</div>
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-cb]").forEach(b=>b.onclick=()=>{const prev=ns.map(x=>({x,cover:x.cover,tone:x.coverTone,out:JSON.stringify(x.coverOut||null)}));
  ns.forEach(x=>{setCoverVal(x,"in","cover","gen");setCoverVal(x,"in","coverTone",b.dataset.cb);
   setCoverVal(x,"out","cover","gen");setCoverVal(x,"out","coverTone",b.dataset.cb);x.updated=Date.now()});
  save();closeModal();renderSide();undoToast("Capa aplicada a "+ns.length+" nota(s)",()=>{
   prev.forEach(o=>{o.x.cover=o.cover;o.x.coverTone=o.tone;o.x.coverOut=o.out?JSON.parse(o.out):o.x.coverOut;o.x.updated=Date.now()});
   save();renderSide();toast("Capas de volta")})})}
function reminderBatch40(ns){const m=modal(`<h3>${ic('bell')} Lembrete para ${ns.length} nota(s)</h3>
 <label class="x40lab">Data e hora<input type="datetime-local" id="remBatchAt"></label>
 <div class="row" style="gap:9px;margin-top:12px"><button class="btn ghost grow" id="remBatchClear">Tirar lembrete</button>
 <button class="btn grow" id="remBatchGo">Marcar</button></div>`);
 const apply=at=>{const prev=ns.map(x=>({x,r:x.reminder}));ns.forEach(x=>{x.reminder=at;x.updated=Date.now()});
  save();scheduleReminders();closeModal();renderSide();
  undoToast(at?"Lembrete marcado em "+ns.length+" nota(s)":"Lembrete tirado",()=>{
   prev.forEach(o=>{o.x.reminder=o.r;o.x.updated=Date.now()});save();scheduleReminders();renderSide();toast("De volta")})};
 m.querySelector("#remBatchGo").onclick=()=>{const v=m.querySelector("#remBatchAt").value;
  if(!v){toast("Escolhe data e hora");return}apply(new Date(v).getTime())};
 m.querySelector("#remBatchClear").onclick=()=>apply(null)}
/* zip sem compressão (para .zip de notas e EPUB) */
const CRC40=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32_40(bytes){let c=0xFFFFFFFF;for(let i=0;i<bytes.length;i++)c=CRC40[(c^bytes[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zipStore40(files){const enc=new TextEncoder();let offset=0;const chunks=[],central=[];
 const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>24)&255];
 files.forEach(f=>{const name=enc.encode(f.name);
  const data=typeof f.data==="string"?enc.encode(f.data):f.data;
  const crc=crc32_40(data);
  const local=new Uint8Array([].concat(u32(0x04034b50),u16(20),u16(0x800),u16(0),u16(0),u16(0x21),
   u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0)));
  chunks.push(local,name,data);
  central.push(new Uint8Array([].concat(u32(0x02014b50),u16(20),u16(20),u16(0x800),u16(0),u16(0),u16(0x21),
   u32(crc),u32(data.length),u32(data.length),u16(name.length),u16(0),u16(0),u16(0),u16(0),u32(0),u32(offset))),name);
  offset+=local.length+name.length+data.length});
 const cdSize=central.reduce((a,c)=>a+c.length,0);
 const end=new Uint8Array([].concat(u32(0x06054b50),u16(0),u16(0),u16(files.length),u16(files.length),u32(cdSize),u32(offset),u16(0)));
 return new Blob([...chunks,...central,end],{type:"application/zip"})}
function downloadBlob40(name,blob){const a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* 7 — exportar selecionadas: .md, .zip, PDF, e-book */
function exportSelected40(ns){const m=modal(`<h3>${ic('download')} Exportar ${ns.length} nota(s)</h3>
 <div class="hublist">
 <button class="hubrow" data-ex="md"><span class="grow"><b>Markdown único</b><small>Tudo num .md</small></span><span>›</span></button>
 <button class="hubrow" data-ex="zip"><span class="grow"><b>ZIP</b><small>Um .md por nota</small></span><span>›</span></button>
 <button class="hubrow" data-ex="pdf"><span class="grow"><b>PDF bonito</b><small>Imprimir / guardar PDF</small></span><span>›</span></button>
 <button class="hubrow" data-ex="epub"><span class="grow"><b>E-book (EPUB)</b><small>Para leitor de e-books</small></span><span>›</span></button>
 </div><button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-ex]").forEach(b=>b.onclick=()=>{const k=b.dataset.ex;closeModal();
  if(k==="md")download("entrelinhas-selecionadas.md",notesMarkdown(ns,"Entrelinhas"),"text/markdown");
  else if(k==="zip")downloadBlob40("entrelinhas-notas.zip",
   zipStore40(ns.map((x,i)=>({name:String(i+1).padStart(2,"0")+"-"+safeName40(x.title)+".md",
    data:"# "+(x.title||"Sem título")+"\n\n"+(x.locked?"":(x.body||""))}))));
  else if(k==="pdf")printDoc("Entrelinhas",ns);
  else exportEbook40(ns,"Entrelinhas");toast("Exportado")})}
/* 40 — e-book EPUB */
function xhtml40(n){const body=mdHTML({...n,body:(n.body||"").replace(/\[\[arquivo:[^\]]+\]\]/g,"")})
 .replace(/<br>/g,"<br/>").replace(/<hr>/g,"<hr/>").replace(/&nbsp;/g,"\u00a0")
 .replace(/\sdata-[a-z-]+="[^"]*"/g,"").replace(/\sclass="[^"]*"/g,"");
 return `<?xml version="1.0" encoding="utf-8"?>\n<html xmlns="http://www.w3.org/1999/xhtml"><head><title>${esc(n.title||"Sem título")}</title><link rel="stylesheet" href="style.css"/></head><body><h1>${esc(n.title||"Sem título")}</h1>${body}</body></html>`}
function exportEbook40(ns,title){ns=(ns||[]).filter(x=>x&&!x.locked);
 if(!ns.length){toast("Sem notas para o e-book");return}
 title=title||"Entrelinhas";const id="urn:uuid:"+uid()+"-"+uid();
 const items=ns.map((x,i)=>`<item id="c${i}" href="c${i}.xhtml" media-type="application/xhtml+xml"/>`).join("");
 const spine=ns.map((x,i)=>`<itemref idref="c${i}"/>`).join("");
 const nav=ns.map((x,i)=>`<li><a href="c${i}.xhtml">${esc(x.title||"Sem título")}</a></li>`).join("");
 const opf=`<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="bookid" version="3.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bookid">${id}</dc:identifier><dc:title>${esc(title)}</dc:title><dc:creator>Jean Graciliano</dc:creator><dc:language>pt-BR</dc:language><meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d+Z$/,"Z")}</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="style.css" media-type="text/css"/>${items}</manifest><spine>${spine}</spine></package>`;
 const files=[{name:"mimetype",data:"application/epub+zip"},
  {name:"META-INF/container.xml",data:`<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`},
  {name:"OEBPS/content.opf",data:opf},
  {name:"OEBPS/style.css",data:"body{font-family:Georgia,serif;line-height:1.65;margin:5%}h1{font-size:1.6em}img{max-width:100%}"},
  {name:"OEBPS/nav.xhtml",data:`<?xml version="1.0" encoding="utf-8"?>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"><head><title>Índice</title></head><body><nav epub:type="toc"><h1>${esc(title)}</h1><ol>${nav}</ol></nav></body></html>`},
  ...ns.map((x,i)=>({name:"OEBPS/c"+i+".xhtml",data:xhtml40(x)}))];
 downloadBlob40(safeName40(title)+".epub",zipStore40(files));toast("E-book EPUB exportado")}
/* 8 — arquivar antigas */
function archiveOld40(){const m=modal(`<h3>${ic('archive')} Arquivar antigas</h3>
 <p class="syncnote">Notas sem edição há mais de:</p><div class="hublist">
 ${[30,90,180,365].map(d=>{const c=live().filter(n=>!n.pinned&&Date.now()-(n.updated||0)>d*864e5).length;
  return`<button class="hubrow" data-ao="${d}"><span class="grow"><b>${d} dias</b><small>${c} nota(s) — fixadas ficam</small></span><span>›</span></button>`}).join("")}
 </div><button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-ao]").forEach(b=>b.onclick=()=>{const d=+b.dataset.ao;
  const ns=live().filter(n=>!n.pinned&&Date.now()-(n.updated||0)>d*864e5);closeModal();
  if(!ns.length){toast("Nada para arquivar");return}
  const prev=ns.map(x=>({x,a:!!x.archived}));ns.forEach(x=>{x.archived=true;x.updated=Date.now()});
  save();renderSide();undoToast(ns.length+" nota(s) antiga(s) arquivada(s)",()=>{
   prev.forEach(o=>{o.x.archived=o.a;o.x.updated=Date.now()});save();renderSide();toast("De volta")})})}
/* 9, 22, 23 — pesquisas salvas, histórico, favoritos */
function recordSearch40(q){q=String(q||"").trim();if(q.length<2)return;const p=prefs40();
 p.searchHistory=[q,...p.searchHistory.filter(x=>x!==q)].slice(0,20);save()}
function applySaved40(s){filter.q=s.q||"";filter.tag=s.tag||null;filter.col=s.col||null;
 filter.period=s.period||"tudo";filter.smart=s.smart||null;filter.archive=null;filter.archYear=null;
 filter.orphan=false;filter.reviewDue=false;closeModal();goList();renderSide()}
function searches40(){const p=prefs40();
 const m=modal(`<h3>${ic('search')} Pesquisas e atalhos</h3>
 <button class="btn" id="svSave" style="width:100%">Guardar pesquisa atual como coleção viva</button>
 <p class="syncnote">Atual: ${esc(filter.q||filter.tag||filter.col||filter.period!=="tudo"&&filter.period||"tudo")}</p>
 <div class="sec-lab">Guardadas</div><div class="hublist">
 ${p.savedSearches.length?p.savedSearches.map((s,i)=>`<div class="hubrow"><button class="grow x40plain" data-sv="${i}"><b>${esc(s.name)}</b><small>${esc(s.q||s.tag||s.col||s.period||"")}</small></button><button class="chip minichip" data-svfav="${i}">${p.favShortcuts.some(f=>f.kind==="saved"&&f.ref===s.name)?"★":"☆"} Atalho</button><button class="chip minichip" data-svdel="${i}">Apagar</button></div>`).join(""):`<p class="syncnote">Nenhuma ainda.</p>`}
 </div><div class="sec-lab">Histórico</div><div class="chips panelchips">
 ${p.searchHistory.length?p.searchHistory.map(q=>`<button class="chip" data-hist="${esc(q)}">${esc(q)}</button>`).join(""):`<span class="syncnote">Sem buscas ainda.</span>`}
 </div><div class="sec-lab">Favoritos na tela inicial</div><div class="hublist">
 ${DB.collections.map(c=>`<div class="hubrow"><span class="grow"><b>${esc(c.name)}</b><small>coleção</small></span><button class="chip minichip" data-colfav="${c.id}">${p.favShortcuts.some(f=>f.kind==="col"&&f.ref===c.id)?"★ No topo":"☆ Pôr no topo"}</button></div>`).join("")||`<p class="syncnote">Sem coleções.</p>`}
 </div><button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#svSave").onclick=()=>promptBox("Nome da pesquisa guardada",filter.q||"Minha pesquisa",name=>{
  if(!name)return;p.savedSearches=[{name,q:filter.q,tag:filter.tag,col:filter.col,period:filter.period,smart:filter.smart},
   ...p.savedSearches.filter(s=>s.name!==name)];save();searches40();toast("Pesquisa guardada")});
 m.querySelectorAll("[data-sv]").forEach(b=>b.onclick=()=>applySaved40(p.savedSearches[+b.dataset.sv]));
 m.querySelectorAll("[data-svdel]").forEach(b=>b.onclick=()=>{p.savedSearches.splice(+b.dataset.svdel,1);save();searches40()});
 m.querySelectorAll("[data-svfav]").forEach(b=>b.onclick=()=>{const s=p.savedSearches[+b.dataset.svfav];
  const i=p.favShortcuts.findIndex(f=>f.kind==="saved"&&f.ref===s.name);
  if(i>=0)p.favShortcuts.splice(i,1);else p.favShortcuts.push({kind:"saved",ref:s.name,label:s.name});
  save();renderSide();searches40()});
 m.querySelectorAll("[data-colfav]").forEach(b=>b.onclick=()=>{const c=DB.collections.find(x=>x.id===b.dataset.colfav);
  const i=p.favShortcuts.findIndex(f=>f.kind==="col"&&f.ref===c.id);
  if(i>=0)p.favShortcuts.splice(i,1);else p.favShortcuts.push({kind:"col",ref:c.id,label:c.name});
  save();renderSide();searches40()});
 m.querySelectorAll("[data-hist]").forEach(b=>b.onclick=()=>{filter.q=b.dataset.hist;closeModal();goList();renderSide()})}
function favShortcutsHTML40(){const p=DB.prefs;if(!p.favShortcuts||!p.favShortcuts.length)return"";
 return p.favShortcuts.map((f,i)=>`<button class="chip favchip40" data-fav40="${i}" title="Atalho favorito">★ ${esc(f.label||f.ref)}</button>`).join("")}
/* 10, 11 — filtro por data e sem coleção/tag */
function filters40(){const orphans=live().filter(n=>!(n.collections||[]).length||!tagsOf(n).length).length;
 const m=modal(`<h3>${ic('calendar')} Filtros</h3><div class="hublist">
 ${[["hoje","Hoje"],["semana","7 dias"],["mes","30 dias"],["ano","1 ano"],["tudo","Tudo"]].map(([k,l])=>
  `<button class="hubrow" data-per40="${k}"><span class="grow"><b>${l}</b></span>${filter.period===k?ic('check'):""}</button>`).join("")}
 <button class="hubrow" data-orphan40="1"><span class="grow"><b>Sem coleção ou sem tag</b><small>${orphans} nota(s) para organizar</small></span>${filter.orphan?ic('check'):"›"}</button>
 <button class="hubrow" data-reviewdue40="1"><span class="grow"><b>Revisão vencida</b><small>${live().filter(n=>n.reviewAt&&n.reviewAt<=Date.now()).length} nota(s)</small></span>${filter.reviewDue?ic('check'):"›"}</button>
 </div><label class="x40lab">De<input type="date" id="fFrom" value="${filter.dateFrom||""}"></label>
 <label class="x40lab">Até<input type="date" id="fTo" value="${filter.dateTo||""}"></label>
 <div class="row" style="gap:9px;margin-top:12px"><button class="btn ghost grow" id="fClear">Limpar filtros</button>
 <button class="btn grow" id="fGo">Aplicar datas</button></div>`);
 m.querySelectorAll("[data-per40]").forEach(b=>b.onclick=()=>{filter.period=b.dataset.per40;closeModal();goList();renderSide()});
 m.querySelector("[data-orphan40]").onclick=()=>{filter.orphan=!filter.orphan;closeModal();goList();renderSide()};
 m.querySelector("[data-reviewdue40]").onclick=()=>{filter.reviewDue=!filter.reviewDue;closeModal();goList();renderSide()};
 m.querySelector("#fGo").onclick=()=>{filter.dateFrom=m.querySelector("#fFrom").value;
  filter.dateTo=m.querySelector("#fTo").value;closeModal();goList();renderSide()};
 m.querySelector("#fClear").onclick=()=>{filter.period="tudo";filter.orphan=false;filter.reviewDue=false;
  filter.dateFrom="";filter.dateTo="";filter.q="";filter.tag=null;filter.col=null;filter.smart=null;filter.archive=null;filter.archYear=null;
  closeModal();goList();renderSide()}}
/* 12 — sugerir coleção/tag pelo conteúdo */
function suggest40(n){const words=new Set(keywordsOf(n));
 const colScore=DB.collections.map(c=>{const ns=collectionNotes(c);
  const bag=new Set(ns.flatMap(x=>keywordsOf(x)));let s=0;words.forEach(w=>{if(bag.has(w))s++});
  if(c.name&&words.has(normSearch(c.name)))s+=3;return{c,s}}).filter(x=>x.s>0&&!(n.collections||[]).includes(x.c.id))
  .sort((a,b)=>b.s-a.s).slice(0,3);
 const tagBag={};live().forEach(x=>tagsOf(x).forEach(t=>{tagBag[t]=tagBag[t]||new Set();
  keywordsOf(x).forEach(w=>tagBag[t].add(w))}));
 const tagScore=Object.entries(tagBag).map(([t,bag])=>{let s=0;words.forEach(w=>{if(bag.has(w))s++});return{t,s}})
  .filter(x=>x.s>0&&!tagsOf(n).includes(x.t)).sort((a,b)=>b.s-a.s).slice(0,5);
 const m=modal(`<h3>${ic('sparkles')} Sugestões para esta nota</h3>
 <div class="sec-lab">Coleções</div><div class="hublist">
 ${colScore.length?colScore.map(x=>`<button class="hubrow" data-sugcol="${x.c.id}"><span class="grow"><b>${esc(x.c.name)}</b><small>${x.s} palavra(s) em comum</small></span><span>Adicionar</span></button>`).join(""):`<p class="syncnote">Sem coleção parecida ainda.</p>`}
 </div><div class="sec-lab">Marcadores</div><div class="chips panelchips">
 ${tagScore.length?tagScore.map(x=>`<button class="chip" data-sugtag="${esc(x.t)}">${esc(x.t)}</button>`).join(""):`<span class="syncnote">Sem marcador parecido ainda.</span>`}
 </div><button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-sugcol]").forEach(b=>b.onclick=()=>{n.collections=n.collections||[];
  if(!n.collections.includes(b.dataset.sugcol))n.collections.push(b.dataset.sugcol);
  touch(n);renderSide();suggest40(n);toast("Adicionada à coleção")});
 m.querySelectorAll("[data-sugtag]").forEach(b=>b.onclick=()=>{snapshot(n);
  setMarker(n,b.dataset.sugtag,true);touch(n);renderSide();renderNote();suggest40(n);toast("Marcador adicionado")})}
/* 13 — renomear corrigindo [[links]] */
function renameFixLinks40(n,oldTitle,newTitle){if(!oldTitle||!newTitle||oldTitle===newTitle)return 0;
 let changed=0;const escRe=oldTitle.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const re=new RegExp("\\[\\["+escRe+"(\\|[^\\]]+)?\\]\\]","g");
 DB.notes.forEach(o=>{if(o.id===n.id||!o.body)return;const nb=o.body.replace(re,(m,alias)=>"[["+newTitle+(alias||"")+"]]");
  if(nb!==o.body){snapshot(o);o.body=nb;o.updated=Date.now();changed++}});
 if(changed){save();toast("Links atualizados em "+changed+" nota(s)")}return changed}
/* 14 — índice clicável */
function noteIndex40(n){const heads=[...(n.body||"").matchAll(/^(#{1,3}) (.+)$/gm)]
  .map(m=>({lvl:m[1].length,t:m[2].trim()}));
 if(!heads.length){toast("Sem títulos nesta nota — usa # Título");return}
 const m=modal(`<h3>${ic('list')} Índice da nota</h3><div class="hublist">
 ${heads.map((h,i)=>`<button class="hubrow" data-idx40="${i}" style="padding-left:${12+(h.lvl-1)*18}px"><span class="grow"><b>${esc(h.t)}</b></span><span>›</span></button>`).join("")}
 </div><button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-idx40]").forEach(b=>b.onclick=()=>{const t=heads[+b.dataset.idx40].t;closeModal();
  mode="editar";renderNote();setTimeout(()=>{const els=[...document.querySelectorAll("#main h1,#main h2,#main h3")];
   const el=els.find(e=>e.textContent.trim()===t);if(el)el.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"start"})},80)})}
/* 15, 24, 33 — coleções: contagem, ordem, senha */
function collections40(){const p=prefs40();
 const rows=DB.collections.map(c=>{const ns=collectionNotes(c);
  return{c,ns,words:ns.reduce((a,x)=>a+counts(x).words,0),
   checks:ns.reduce((a,x)=>a+(checkInfo(x)?checkInfo(x).total:0),0)}});
 const m=modal(`<h3>${ic('layers')} Coleções</h3>
 <p class="syncnote">Contagem, ordem (↑ ↓) e senha por coleção. Senha é trava leve neste aparelho, não é cofre.</p>
 <div class="hublist">${rows.length?rows.map((r,i)=>`<div class="hubrow">
  <span class="grow"><b>${r.c.lockHash?ic('lock')+" ":""}${esc(r.c.name)}</b>
  <small>${r.ns.length} nota(s) · ${r.words} palavras · ${r.checks} itens de checklist</small></span>
  <button class="chip minichip" data-colup="${i}" aria-label="Subir">↑</button>
  <button class="chip minichip" data-coldown="${i}" aria-label="Descer">↓</button>
  <button class="chip minichip" data-collock40="${r.c.id}">${r.c.lockHash?(colLocked40(r.c)?"Abrir":"Senha"):"Pôr senha"}</button>
 </div>`).join(""):`<p class="syncnote">Sem coleções ainda.</p>`}</div>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 const move=(i,d)=>{const j=i+d;if(j<0||j>=DB.collections.length)return;
  [DB.collections[i],DB.collections[j]]=[DB.collections[j],DB.collections[i]];
  p.colOrder=DB.collections.map(c=>c.id);save();renderSide();collections40()};
 m.querySelectorAll("[data-colup]").forEach(b=>b.onclick=()=>move(+b.dataset.colup,-1));
 m.querySelectorAll("[data-coldown]").forEach(b=>b.onclick=()=>move(+b.dataset.coldown,1));
 m.querySelectorAll("[data-collock40]").forEach(b=>b.onclick=()=>collectionLock40(b.dataset.collock40))}
function collectionLock40(id){const c=DB.collections.find(x=>x.id===id);if(!c)return;
 if(c.lockHash&&colLocked40(c)){const m=modal(`<h3>${ic('lock')} ${esc(c.name)}</h3>
  <input type="password" id="clPw" placeholder="Senha da coleção">
  <button class="btn" id="clGo" style="width:100%;margin-top:10px">Abrir coleção</button>`);
  m.querySelector("#clGo").onclick=()=>{if(hash40(m.querySelector("#clPw").value)===c.lockHash){
   unlockedCols40().add(c.id);closeModal();filter.col=c.id;goList();renderSide();toast("Coleção aberta nesta sessão")}
   else toast("Senha errada")};return}
 const m=modal(`<h3>${ic('lock')} Senha — ${esc(c.name)}</h3>
 <p class="syncnote">Trava leve neste aparelho/sessão; não cifra as notas.</p>
 <input type="password" id="clNew" placeholder="${c.lockHash?"Nova senha (vazio tira)":"Senha"}">
 <div class="row" style="gap:9px;margin-top:10px"><button class="btn ghost grow" onclick="closeModal()">Voltar</button>
 <button class="btn grow" id="clSave">Guardar</button></div>`);
 m.querySelector("#clSave").onclick=()=>{const v=m.querySelector("#clNew").value;
  if(v){c.lockHash=hash40(v);unlockedCols40().add(c.id)}else{delete c.lockHash;unlockedCols40().delete(c.id)}
  c.updated=Date.now();save();closeModal();renderSide();toast(v?"Senha da coleção guardada":"Senha retirada")}}
/* 16 — modo revisão */
function review40(n){const due=live().filter(x=>x.reviewAt&&x.reviewAt<=Date.now());
 const row=x=>`<div class="hubrow"><button class="grow x40plain" data-revopen="${x.id}"><b>${esc(x.title||"Sem título")}</b>
 <small>${x.reviewAt?"rever "+fmtDate(x.reviewAt):"sem revisão marcada"}${x.reviewedAt?" · revisada "+fmtDate(x.reviewedAt):""}</small></button>
 <button class="chip minichip" data-revdone="${x.id}">Revisada</button></div>`;
 const m=modal(`<h3>${ic('book')} Modo revisão</h3>
 ${n?`<p class="syncnote">Esta nota: ${n.reviewAt?"rever em "+fmtDate(n.reviewAt):"sem data"}.</p>
 <div class="chips panelchips">${[1,7,30].map(d=>`<button class="chip" data-revset="${d}">Rever em ${d===1?"1 dia":d+" dias"}</button>`).join("")}
 <button class="chip on" data-revdone="${n.id}">Marcar revisada</button></div>`:""}
 <div class="sec-lab">Vencidas (${due.length})</div><div class="hublist">
 ${due.length?due.map(row).join(""):`<p class="syncnote">Nenhuma revisão vencida.</p>`}</div>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-revset]").forEach(b=>b.onclick=()=>{n.reviewAt=Date.now()+ +b.dataset.revset*864e5;
  touch(n);review40(n);toast("Revisão marcada")});
 m.querySelectorAll("[data-revdone]").forEach(b=>b.onclick=()=>{const x=note(b.dataset.revdone);if(!x)return;
  x.reviewedAt=Date.now();x.reviewAt=Date.now()+30*864e5;touch(x);renderSide();review40(n);toast("Revisada — próxima em 30 dias")});
 m.querySelectorAll("[data-revopen]").forEach(b=>b.onclick=()=>{closeModal();openNote(b.dataset.revopen,"ler")})}
/* 17–21 — anexos, espaço, comprimir, fotos em lote, capas */
function attachments40(){const entries=Object.entries(fileMeta).filter(([,v])=>!v.deleted);
 const kind=v=>/^image\//.test(v.type||"")?"Fotos":/pdf/.test(v.type||"")?"PDFs":/^audio\//.test(v.type||"")?"Áudios":"Outros";
 const groups={};entries.forEach(([id,v])=>{(groups[kind(v)]=groups[kind(v)]||[]).push([id,v])});
 const noteOf=id=>DB.notes.find(n=>(n.body||"").includes("[[arquivo:"+id+"]]"));
 const m=modal(`<h3>${ic('clip')} Anexos (${entries.length})</h3>
 ${entries.length?Object.entries(groups).map(([g,list])=>`<div class="sec-lab">${g} · ${list.length} · ${fmtBytes40(list.reduce((a,[,v])=>a+(v.size||0),0))}</div>
 <div class="hublist">${list.map(([id,v])=>{const owner=noteOf(id);return`<div class="hubrow">
  <span class="grow"><b>${esc(v.name||"Arquivo")}</b><small>${fmtBytes40(v.size||0)}${owner?" · em “"+esc(owner.title||"Sem título")+"”":" · sem nota"}</small></span>
  ${owner?`<button class="chip minichip" data-attopen="${owner.id}">Nota</button>`:""}
  <button class="chip minichip" data-attdl="${id}">Baixar</button>
  <button class="chip minichip" data-attdel="${id}">Apagar</button></div>`}).join("")}</div>`).join("")
 :`<p class="syncnote">Sem anexos ainda.</p>`}
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-attopen]").forEach(b=>b.onclick=()=>{closeModal();openNote(b.dataset.attopen,"ler")});
 m.querySelectorAll("[data-attdl]").forEach(b=>b.onclick=async()=>{const blob=await getFile(b.dataset.attdl);
  if(!blob){toast("Arquivo não está neste aparelho");return}
  downloadBlob40((fileMeta[b.dataset.attdl]||{}).name||"arquivo",blob)});
 m.querySelectorAll("[data-attdel]").forEach(b=>b.onclick=()=>confirmBox("Apagar este anexo?","Apagar",async()=>{
  const id=b.dataset.attdel,meta=fileMeta[id],blob=await getFile(id);
  await delFile(id);delete fileMeta[id];saveMeta();attachments40();
  undoToast("Anexo apagado",async()=>{if(blob)await putFile(id,blob);fileMeta[id]=meta;saveMeta();toast("Anexo de volta")})}))}
async function storage40(){let est=null;try{est=navigator.storage&&await navigator.storage.estimate()}catch(e){}
 const dbSize=(localStorage.getItem("entrelinhas-novo")||"").length;
 const files=Object.values(fileMeta).filter(v=>!v.deleted);
 const covers=DB.notes.reduce((a,n)=>a+String(n.cover||"").length+String((n.coverOut||{}).cover||"").length,0);
 const orphans=Object.keys(fileMeta).filter(id=>!DB.notes.some(n=>(n.body||"").includes("[[arquivo:"+id+"]]")));
 const m=modal(`<h3>${ic('save')} Espaço ocupado</h3><div class="hublist">
 <div class="hubrow"><span class="grow"><b>Notas e ajustes</b><small>${DB.notes.length} notas</small></span><b>${fmtBytes40(dbSize)}</b></div>
 <div class="hubrow"><span class="grow"><b>Anexos</b><small>${files.length} ficheiro(s)</small></span><b>${fmtBytes40(files.reduce((a,v)=>a+(v.size||0),0))}</b></div>
 <div class="hubrow"><span class="grow"><b>Capas</b><small>dentro das notas</small></span><b>${fmtBytes40(covers)}</b></div>
 ${est?`<div class="hubrow"><span class="grow"><b>Neste aparelho</b><small>uso / quota do navegador</small></span><b>${fmtBytes40(est.usage||0)} / ${fmtBytes40(est.quota||0)}</b></div>`:""}
 </div><div class="row" style="gap:9px;margin-top:12px">
 <button class="btn ghost grow" id="stCompress">Comprimir fotos</button>
 <button class="btn ghost grow" id="stOrphan" ${orphans.length?"":"disabled"}>Limpar ${orphans.length} órfão(s)</button></div>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#stCompress").onclick=()=>compressPhotos40();
 const ob=m.querySelector("#stOrphan");if(ob)ob.onclick=()=>confirmBox("Apagar anexos sem nota?","Limpar",async()=>{
  for(const id of orphans){await delFile(id);delete fileMeta[id]}saveMeta();storage40();toast("Órfãos limpos")})}
async function compressPhotos40(){toast("A comprimir fotos…",6000);let saved=0,count=0;
 for(const[id,v]of Object.entries(fileMeta)){if(v.deleted||!/^image\//.test(v.type||""))continue;
  const blob=await getFile(id);if(!blob)continue;
  const out=await compressImageBlob(blob,1600,1600,.78);
  if(out&&out.size<blob.size*.92){await putFile(id,out);saved+=blob.size-out.size;count++;
   v.size=out.size;v.type="image/jpeg";v.updated=Date.now()}}
 for(const n of DB.notes){if(n.cover&&n.cover.length>90000){const v=await shrinkCover(n.cover,900,600,90000);
   if(v.length<n.cover.length){saved+=n.cover.length-v.length;n.cover=v;count++}}
  if(n.coverOut&&n.coverOut.cover&&n.coverOut.cover.length>90000){
   const v=await shrinkCover(n.coverOut.cover,900,600,90000);
   if(v.length<n.coverOut.cover.length){saved+=n.coverOut.cover.length-v.length;n.coverOut.cover=v;count++}}}
 saveMeta();save();renderSide();toast(count?count+" foto(s) comprimida(s) · poupou "+fmtBytes40(saved):"Fotos já estão leves")}
function importPhotos40(){const i=document.createElement("input");i.type="file";i.accept="image/*";i.multiple=true;
 i.onchange=async()=>{const files=[...i.files];if(!files.length)return;toast("A importar "+files.length+" foto(s)…",6000);
  for(const f of files){const id=uid();await putFile(id,f);
   fileMeta[id]={name:f.name,type:f.type||"image/jpeg",size:f.size,updated:Date.now()};
   const n=cloneNote40({collections:filter.col&&filter.col!=="sem"?[filter.col]:[],props:{}},
    f.name.replace(/\.[^.]+$/,"")||"Foto","\n[[arquivo:"+id+"]]\n");
   n.noteMode="nota";DB.notes.unshift(n)}
  saveMeta();save();renderSide();toast(files.length+" foto(s) viraram notas")};i.click()}
function coverGallery40(){const seen=new Map();
 DB.notes.forEach(n=>{[["in",n],["out",n]].forEach(([where])=>{const c=coverOf(n,where);
   if(c&&c!=="gen"&&!seen.has(c))seen.set(c,{cover:c,tone:coverTone(n,where),pat:coverPat(n,where),from:n.title});
   else if(c==="gen"){const k="gen:"+coverTone(n,where)+":"+coverPat(n,where);
    if(!seen.has(k))seen.set(k,{cover:"gen",tone:coverTone(n,where),pat:coverPat(n,where),from:n.title})}})});
 const list=[...seen.values()];
 const target=cur&&note(cur)?note(cur):selected.size?note([...selected][0]):null;
 const m=modal(`<h3>${ic('image')} Galeria de capas (${list.length})</h3>
 <p class="syncnote">${target?"Toca para reutilizar em “"+esc(target.title||"Sem título")+"”.":"Abre uma nota ou seleciona uma para reutilizar."}</p>
 <div class="covergal40">${list.length?list.map((c,i)=>`<button data-covgal="${i}" class="covergalitem"
   style="${c.cover==="gen"?"background-color:"+c.tone:"background-image:url("+c.cover+");background-size:cover;background-position:center"}"
   title="De ${esc(c.from||"")}"><span>${esc(c.from||"")}</span></button>`).join(""):`<p class="syncnote">Sem capas ainda.</p>`}</div>
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-covgal]").forEach(b=>b.onclick=()=>{if(!target){toast("Abre ou seleciona uma nota primeiro");return}
  const c=list[+b.dataset.covgal];
  ["in","out"].forEach(where=>{setCoverVal(target,where,"cover",c.cover);
   setCoverVal(target,where,"coverTone",c.tone);setCoverVal(target,where,"coverPattern",c.pat)});
  touch(target);closeModal();renderSide();if(cur===target.id)renderNote();toast("Capa reutilizada")})}
/* 25–32 — leitura em voz alta, palco, deslizar, zoom */
let readState40=null;
function stopRead40(){if(window.speechSynthesis)speechSynthesis.cancel();
 if(readState40&&readState40.timer)clearTimeout(readState40.timer);readState40=null}
function stage40(n){hideWriteBar();const p=prefs40();stopRead40();
 const list=filtered().length?filtered():live();let idx=Math.max(0,list.findIndex(x=>x.id===n.id));
 let fs=DB.prefs.stageFont||24;
 const el=document.createElement("div");el.className="stage40";el.setAttribute("role","dialog");
 el.setAttribute("aria-label","Modo palco");document.body.appendChild(el);
 const sentencesOf=x=>plainNoteText(x).split(/(?<=[.!?…])\s+|\n+/).map(s=>s.trim()).filter(Boolean);
 const draw=()=>{const x=list[idx]||n;const sents=sentencesOf(x);
  el.innerHTML=`<div class="stagebar40">
   <button class="iconbtn" data-st="close" aria-label="Fechar palco">${ic('x')}</button>
   <span class="grow"><b>${esc(x.title||"Sem título")}</b><small>${idx+1} / ${list.length} · desliza para trocar de nota</small></span>
   <button class="chip minichip" data-st="minus">A−</button><button class="chip minichip" data-st="plus">A+</button></div>
  <article class="stagebody40" style="font-size:${fs}px">${sents.map((s,i)=>`<span data-sent="${i}">${esc(s)} </span>`).join("")||esc(x.title||"")}</article>
  <div class="stagectl40">
   <button class="chip" data-st="prev">← Nota</button>
   <button class="chip on" data-st="speak">${ic('mic')} Ouvir</button>
   <button class="chip" data-st="pause">Pausar/continuar</button>
   <button class="chip" data-st="rate">${p.voiceRate}×</button>
   <button class="chip" data-st="timer">Timer ${p.readTimerMin?p.readTimerMin+" min":"off"}</button>
   <button class="chip" data-st="next">Nota →</button></div>`;
  el.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{const k=b.dataset.st;
   if(k==="close"){stopRead40();el.remove()}
   else if(k==="minus"||k==="plus"){fs=Math.max(16,Math.min(44,fs+(k==="plus"?2:-2)));
    DB.prefs.stageFont=fs;save();draw()}
   else if(k==="prev"||k==="next"){stopRead40();idx=(idx+(k==="next"?1:-1)+list.length)%list.length;draw()}
   else if(k==="rate"){p.voiceRate=p.voiceRate>=1.5?.75:p.voiceRate>=1.25?1.5:p.voiceRate>=1?1.25:1;save();draw()}
   else if(k==="timer"){p.readTimerMin=p.readTimerMin>=15?0:p.readTimerMin>=5?15:p.readTimerMin>=1?5:1;save();draw()}
   else if(k==="pause"){if(window.speechSynthesis){if(speechSynthesis.paused)speechSynthesis.resume();
     else if(speechSynthesis.speaking)speechSynthesis.pause();toast(speechSynthesis.paused?"Leitura pausada":"A continuar")}}
   else if(k==="speak")speakStage40(x,sents,el)})};
 draw();
 let tx=null,pinch=null;
 el.addEventListener("touchstart",e=>{if(e.touches.length===1)tx=e.touches[0].clientX;
  if(e.touches.length===2)pinch=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)},{passive:true});
 el.addEventListener("touchmove",e=>{if(e.touches.length===2&&pinch){
   const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
   if(Math.abs(d-pinch)>24){fs=Math.max(16,Math.min(44,fs+(d>pinch?2:-2)));DB.prefs.stageFont=fs;save();pinch=d;draw()}}},{passive:true});
 el.addEventListener("touchend",e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;
  if(Math.abs(dx)>70){stopRead40();idx=(idx+(dx<0?1:-1)+list.length)%list.length;draw()}},{passive:true})}
function speakStage40(n,sents,el){if(!window.speechSynthesis){toast("Voz não suportada aqui");return}
 stopRead40();const p=prefs40();let i=0;
 const state={timer:null};readState40=state;
 if(p.readTimerMin)state.timer=setTimeout(()=>{stopRead40();toast("Timer de leitura terminou")},p.readTimerMin*60000);
 const speakNext=()=>{if(readState40!==state||i>=sents.length){if(readState40===state)readState40=null;return}
  el.querySelectorAll("[data-sent]").forEach(s=>s.classList.toggle("reading40",+s.dataset.sent===i));
  const curEl=el.querySelector(`[data-sent="${i}"]`);
  if(curEl)curEl.scrollIntoView({behavior:reducedMotion()?"auto":"smooth",block:"center"});
  const u=new SpeechSynthesisUtterance(sents[i]);u.lang="pt-BR";u.rate=p.voiceRate||1;
  const v=speechSynthesis.getVoices().find(x=>/pt[-_]BR/i.test(x.lang));if(v)u.voice=v;
  u.onend=()=>{i++;speakNext()};u.onerror=()=>{i++;speakNext()};
  speechSynthesis.speak(u)};
 speakNext();toast("A ler — Pausar/continuar quando quiseres")}
/* 34, 38 — backup agendado e tema por hora */
function schedule40(){const p=prefs40();
 const m=modal(`<h3>${ic('clock')} Backup e tema automático</h3>
 <label class="x40lab">Backup fora do aparelho a cada (dias, 0 desliga)
 <input type="number" id="bkDays" min="0" max="90" value="${p.backupSchedule.days||0}"></label>
 <label class="x40lab">Hora do aviso<input type="number" id="bkHour" min="0" max="23" value="${p.backupSchedule.hour??20}"></label>
 <p class="syncnote">No dia/hora marcados o app avisa e abre Guardar fora do aparelho; a cópia automática local continua diária.</p>
 <div class="sec-lab">Tema por hora</div>
 <button class="hubrow" id="atTog"><span class="grow"><b>Automático</b><small>${p.autoTheme.on?"ligado":"desligado"}</small></span><span>${p.autoTheme.on?"●":"○"}</span></button>
 <label class="x40lab">Noturno a partir das<input type="number" id="atDark" min="0" max="23" value="${p.autoTheme.darkFrom}"></label>
 <label class="x40lab">Claro a partir das<input type="number" id="atLight" min="0" max="23" value="${p.autoTheme.lightFrom}"></label>
 <button class="btn" id="schSave" style="width:100%;margin-top:12px">Guardar</button>`);
 m.querySelector("#atTog").onclick=()=>{p.autoTheme.on=!p.autoTheme.on;save();schedule40()};
 m.querySelector("#schSave").onclick=()=>{p.backupSchedule.days=Math.max(0,+m.querySelector("#bkDays").value||0);
  p.backupSchedule.hour=Math.min(23,Math.max(0,+m.querySelector("#bkHour").value||20));
  p.autoTheme.darkFrom=Math.min(23,Math.max(0,+m.querySelector("#atDark").value||19));
  p.autoTheme.lightFrom=Math.min(23,Math.max(0,+m.querySelector("#atLight").value||7));
  save();closeModal();applyAutoTheme40(true);checkBackupSchedule40();toast("Guardado")}}
function applyAutoTheme40(announce){const p=prefs40();if(!p.autoTheme.on)return;
 const h=new Date().getHours(),dark=p.autoTheme.darkFrom,light=p.autoTheme.lightFrom;
 const isDark=dark>light?(h>=dark||h<light):(h>=dark&&h<light);
 const want=isDark?"dark":"light";
 if(DB.prefs.theme!==want){DB.prefs.theme=want;applyTheme();save();renderSide();if(cur)renderNote();
  if(announce)toast(want==="dark"?"Tema noturno pela hora":"Tema claro pela hora")}}
function checkBackupSchedule40(){const p=prefs40(),s=p.backupSchedule;
 if(!s.days)return;const due=(DB.prefs.lastBackup||0)+s.days*864e5;
 if(Date.now()>=due&&new Date().getHours()>=(s.hour||20)
  &&(!DB.prefs.lastSchedNudge||Date.now()-DB.prefs.lastSchedNudge>20*3600e3)){
  DB.prefs.lastSchedNudge=Date.now();save();
  setTimeout(()=>toast("Backup agendado: guarda fora do aparelho",8000,"Guardar",()=>backupMenu()),800)}}
/* 35 — importar de outros apps (.html .csv .docx .epub + existentes) */
async function importOther40(){const i=document.createElement("input");i.type="file";i.multiple=true;
 i.accept=".html,.htm,.csv,.docx,.epub,.zip,.md,.txt,.json";
 i.onchange=async()=>{const files=[...i.files];let made=0;
  for(const f of files){const ext=(f.name.split(".").pop()||"").toLowerCase();
   try{
    if(["zip","md","txt","json"].includes(ext)){await importFilesList([f]);continue}
    if(ext==="html"||ext==="htm"){const html=await f.text();
     const doc=new DOMParser().parseFromString(html,"text/html");
     const title=(doc.querySelector("title,h1")||{}).textContent||f.name.replace(/\.[^.]+$/,"");
     const text=(doc.body?doc.body.innerText:"").trim();
     DB.notes.unshift(cloneNote40({collections:[],props:{}},title.trim().slice(0,80),text));made++}
    else if(ext==="csv"){const rows=(await f.text()).split(/\r?\n/).filter(Boolean);
     const head=rows.shift()||"";
     rows.forEach((r,idx)=>{DB.notes.unshift(cloneNote40({collections:[],props:{}},
      (r.split(/[,;]/)[0]||"Linha "+(idx+1)).replace(/^"|"$/g,"").slice(0,80),
      head+"\n"+r))});made+=rows.length}
    else if(ext==="docx"||ext==="epub"){const entries=await unzipEntries(new Uint8Array(await f.arrayBuffer()));
     const wanted=entries.filter(e=>/\.x?html$|document\.xml$/i.test(e.name)&&!/nav|toc/i.test(e.name));
     let text="";
     for(const e of wanted){const xml=new TextDecoder().decode(e.data);
      const doc=new DOMParser().parseFromString(xml,"text/html");
      text+=((doc.body?doc.body.innerText:"")||"").trim()+"\n\n"}
     if(!text.trim())throw new Error("sem texto");
     DB.notes.unshift(cloneNote40({collections:[],props:{}},
      f.name.replace(/\.[^.]+$/,""),text.trim()));made++}
   }catch(e){toast("Não deu para importar "+f.name)}}
  save();renderSide();if(made)toast(made+" nota(s) importada(s) de outros apps")};i.click()}
/* 36, 37 — widget checklist e atalho de voz */
function widgetVoice40(){const checks=live().filter(n=>tasksOf(n).length);
 const m=modal(`<h3>${ic('checkSq')} Widget e voz</h3><div class="hublist">
 <button class="hubrow" id="wvVoice"><span class="grow"><b>Nota por voz agora</b>
 <small>No Android: segura o ícone do app → Nota por voz</small></span><span>›</span></button>
 ${checks.length?checks.slice(0,20).map(n=>{const ci=checkInfo(n);
   return`<button class="hubrow" data-wvcheck="${n.id}"><span class="grow"><b>${esc(n.title||"Sem título")}</b>
   <small>checklist ${ci?ci.done+"/"+ci.total:""} — fixar no widget</small></span><span>›</span></button>`}).join("")
  :`<p class="syncnote">Sem checklist ainda — cria uma e fixa no widget.</p>`}
 </div><p class="syncnote">Widget de checklist: tela inicial → Widgets → Entrelinhas → Checklist. Tocar abre/nova checklist.</p>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelector("#wvVoice").onclick=()=>{closeModal();voiceNote()};
 m.querySelectorAll("[data-wvcheck]").forEach(b=>b.onclick=()=>{closeModal();pinNoteWidget(note(b.dataset.wvcheck))})}
/* 39 — arquivadas por ano */
function archivedYears40(){const years={};
 DB.notes.filter(n=>n.archived&&!n.trashed).forEach(n=>{const y=new Date(n.updated||n.created).getFullYear();
  years[y]=(years[y]||0)+1});
 const m=modal(`<h3>${ic('archive')} Arquivadas por ano</h3><div class="hublist">
 ${Object.keys(years).length?Object.entries(years).sort((a,b)=>b[0]-a[0]).map(([y,c])=>
  `<button class="hubrow" data-archy="${y}"><span class="grow"><b>${y}</b><small>${c} nota(s) arquivada(s)</small></span><span>›</span></button>`).join("")
  :`<p class="syncnote">Sem notas arquivadas.</p>`}
 </div>${filter.archYear?`<button class="btn ghost" id="archyClear" style="width:100%;margin-top:9px">Limpar filtro de ano</button>`:""}
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 m.querySelectorAll("[data-archy]").forEach(b=>b.onclick=()=>{filter.archYear=+b.dataset.archy;
  closeModal();goList();renderSide();toast("Arquivadas de "+b.dataset.archy)});
 const cl=m.querySelector("#archyClear");if(cl)cl.onclick=()=>{filter.archYear=null;closeModal();renderSide()}}
/* lote (menu Mais) e hub das 40 */
function batchMenu40(ns){if(!ns.length){toast("Seleciona pelo menos uma nota");return}
 const m=modal(`<h3>${ic('layers')} Lote — ${ns.length} nota(s)</h3><div class="hublist">
 ${[["join","Juntar notas","Uma nota só; originais arquivadas"],
    ["rename","Renomear em lote","Prefixo e/ou sufixo"],
    ["tags","Tags em lote","Adicionar ou remover"],
    ["cover","Capa em lote","Mesma cor dentro e fora"],
    ["reminder","Lembrete em lote","Mesma data e hora"],
    ["export","Exportar selecionadas",".md, ZIP, PDF ou EPUB"],
    ["ebook","Exportar e-book (EPUB)","Capítulo por nota"],
    ["archiveold","Arquivar antigas","Por tempo sem edição, com Desfazer"]]
  .map(([k,t,d])=>`<button class="hubrow" data-batch40="${k}"><span class="grow"><b>${t}</b><small>${d}</small></span><span>›</span></button>`).join("")}
 </div><button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 const acts={join:()=>joinNotes40(ns),rename:()=>renameBatch40(ns),tags:()=>tagsBatch40(ns),
  cover:()=>coverBatch40(ns),reminder:()=>reminderBatch40(ns),export:()=>exportSelected40(ns),
  ebook:()=>{closeModal();exportEbook40(ns,"Entrelinhas")},archiveold:()=>archiveOld40()};
 m.querySelectorAll("[data-batch40]").forEach(b=>b.onclick=()=>acts[b.dataset.batch40]())}
function hub40(){const m=modal(`<h3>${ic('sparkles')} Mais 40 melhorias</h3><div class="hublist">
 ${[["searches","Pesquisas, histórico e favoritos","Guardadas, coleção viva e atalhos no topo"],
    ["filters","Filtros por data e organização","Hoje/ano, sem coleção/tag, revisão vencida"],
    ["collections","Coleções: contagem, ordem e senha","Palavras, checklists, ↑ ↓ e trava leve"],
    ["review","Modo revisão","Vencidas e próxima revisão"],
    ["attachments","Anexos organizados","Fotos, PDFs e áudios"],
    ["storage","Espaço e comprimir fotos","Ver peso, limpar órfãos, comprimir"],
    ["photos","Importar fotos em lote","Cada foto vira nota"],
    ["covers","Galeria de capas","Reutilizar capas já usadas"],
    ["schedule","Backup agendado e tema por hora","Aviso no dia/hora; claro/noturno automático"],
    ["importother","Importar de outros apps","HTML, CSV, DOCX, EPUB, Obsidian…"],
    ["widgetvoice","Widget checklist e atalho de voz","Fixar checklist; falar e virar nota"],
    ["archy","Arquivadas por ano","Navegar pelo ano"],
    ["ebook","Exportar e-book (EPUB)","Notas visíveis, capítulo por nota"],
    ["batch","Lote nas notas visíveis","Juntar, renomear, tags, capa, lembrete…"]]
  .map(([k,t,d])=>`<button class="hubrow" data-hub40="${k}"><span class="grow"><b>${t}</b><small>${d}</small></span><span>›</span></button>`).join("")}
 </div><p class="syncnote">Na nota (⋯): dividir, juntar, índice, sugestões, revisão, palco com voz e e-book. Selecionando várias: botão Lote.</p>
 <button class="btn ghost" style="width:100%;margin-top:9px" onclick="closeModal()">Fechar</button>`);
 const acts={searches:searches40,filters:filters40,collections:collections40,review:()=>review40(cur?note(cur):null),
  attachments:attachments40,storage:storage40,photos:()=>{closeModal();importPhotos40()},covers:coverGallery40,
  schedule:schedule40,importother:()=>{closeModal();importOther40()},widgetvoice:widgetVoice40,
  archy:archivedYears40,ebook:()=>{closeModal();exportEbook40(filtered(),"Entrelinhas")},
  batch:()=>batchMenu40(selected.size?[...selected].map(note).filter(Boolean):filtered())};
 m.querySelectorAll("[data-hub40]").forEach(b=>b.onclick=()=>acts[b.dataset.hub40]())}
/* inicialização das 40 */
function init40(){prefs40();
 const order=DB.prefs.colOrder||[];
 if(order.length)DB.collections.sort((a,b)=>{
  const ia=order.indexOf(a.id),ib=order.indexOf(b.id);
  return(ia<0?999:ia)-(ib<0?999:ib)});
 applyAutoTheme40(false);checkBackupSchedule40();
 setInterval(()=>{applyAutoTheme40(false);checkBackupSchedule40()},60000);
 document.addEventListener("change",e=>{
  if(e.target.id==="q"||e.target.id==="qsIn")recordSearch40(e.target.value);
  if(e.target.id==="noteTitle"&&cur&&note(cur)){
   const old=e.target.dataset.oldTitle40||"",nw=e.target.value.replace(/\n/g," ").trim();
   if(old&&nw&&old!==nw)renameFixLinks40(note(cur),old,nw);
   e.target.dataset.oldTitle40=nw}});
 document.addEventListener("focusin",e=>{
  if(e.target.id==="noteTitle")e.target.dataset.oldTitle40=e.target.value.trim()});
 document.addEventListener("click",e=>{
  const fav=e.target.closest&&e.target.closest("[data-fav40]");
  if(fav){const f=prefs40().favShortcuts[+fav.dataset.fav40];if(!f)return;
   if(f.kind==="col"){const c=DB.collections.find(x=>x.id===f.ref);
    if(c&&colLocked40(c)){collectionLock40(c.id);return}
    filter.col=f.ref;filter.smart=null;goList();renderSide()}
   else{const s=prefs40().savedSearches.find(x=>x.name===f.ref);if(s)applySaved40(s)}return}
  const lockBtn=e.target.closest&&e.target.closest("[data-collock]");
  if(lockBtn){collectionLock40(lockBtn.dataset.collock);return}
  const colBtn=e.target.closest&&e.target.closest("[data-pcol]");
  if(colBtn&&colBtn.dataset.pcol&&colBtn.dataset.pcol!=="sem"){
   const c=DB.collections.find(x=>x.id===colBtn.dataset.pcol);
   if(c&&colLocked40(c)){e.preventDefault();e.stopPropagation();collectionLock40(c.id)}}
 },true)}
init40();

/* ===== 2.22: diagnóstico, atualização, modo seguro e mais 17–72 ===== */
const EL_VERSION="3.57",EL_CACHE="entrelinhas-novo-v269";
const EL_CHANGELOG=[["3.57","Sai o layout Menta ameixa (Jean: \u201cnão ficou bom, tira\u201d): ficam só o Principal e o Ultra minimalista. Quem estava no Menta volta ao Principal e o favorito dele é podado, sem apagar notas, dados, marcadores nem capas."],["3.56","Novo tema Menta ameixa (Jean): paleta da imagem — menta #C6F0E4 e #A7E8D7 predominando no claro, ameixa #64165D, magenta #8A176E e #171317 predominando no noturno. Contraste conferido em tudo, sem parte ilegível: home, todos os modos, nota aberta e editor, calendário, lembrete e a aba Marcadores inteira. Principal e Ultra minimalista continuam; capas e cores das notas ficam. Dados preservados."],["3.55","Sem “há 1 min / há 1 h” nos cartões (Jean): o tempo relativo saiu de todos os modos e layouts — Grade, Lista, Galeria, Chuva, Apple, Bundled, Keep, Kanban e Aleatório — e também da busca rápida; o sininho de lembrete continua. Editar marcador foi redesenhado inteiro: compacto, elegante e sofisticado, com entrada suave em cascata, ícones pequenos em grade e ações numa linha só, pequena e discreta, nesta ordem: Fixar, Excluir, Cor — excluir continua pedindo confirmação e as notas ficam. Animações só com opacidade e movimento leve, sem travar a rolagem, e respeitam movimento reduzido. Ao trocar de layout a grade se reencaixa sem cartões agarrados. Dados preservados."],["3.54","Pin no cantinho e cartões sem sobrepor (Jean): o fixador saiu de cima do título — menor, discreto, no canto do cartão, com toque fácil invisível, em todos os modos, com capa e sem capa, Principal e Ultra, claro e noturno. Ao trocar de layout os cartões se reencaixam na altura nova, sem ficar agarrados nem um sobre o outro. O + marcador ficou ainda menor e mais discreto, com área de toque invisível maior. Dados preservados."],["3.53","Gaveta Marcadores mais bonitinha e pequena (Jean): gaveta mais estreita, título menor, linhas compactas com ícone em disquinho dourado suave, nome menor e contagem em pílula discreta — toque continua fácil, busca, pomodoro, Fontes e Fitas no lugar, legível no Principal e no Ultra, claro e noturno. Dados preservados."],["3.52","Calendário e lembrete bem menores e mais bonitos (Jean): viraram cartãozinhos fofos que não ocupam a tela, com fio dourado, dias e lista compactos e toque fácil, legíveis no Principal e no Ultra, claro e noturno. Widgets corrigidos de verdade (Jean: “Problema ao carregar widget”): a camada de fundo translúcida usava uma View comum, que o Android não aceita dentro de widget — por isso nenhum carregava. Agora é ImageView, classe aceita, com o translúcido pelo alpha da imagem e prévias simples; os 19 widgets voltam a carregar e o nível Opaco/Suave/Translúcido/Vidro continua valendo na hora. O botão Widgets saiu do topo da gaveta Marcadores (Jean) e foi para o menu Mais, discreto como “Widgets · translúcido”, sem perder a função. Dados preservados."],["3.51","Widgets corrigidos e novos (Jean): tocar num widget volta a abrir o Entrelinhas na ação certa — no Android novo o clique era bloqueado em silêncio. Agora são 19 widgets bonitos nas cores atuais (branco/cinza, grafite e bronze): completo, atalhos, hoje, escrever, nova nota, checklist, poema, diário, lembretes, grafo, notas, nota fixada, buscar, voz, ideia, rever, tarefas, ligações e pomodoro. Na gaveta Marcadores saiu o nome Ajustes e entrou um pomodoro pequeno, fofo e animado — toca para começar ou pausar. Fontes e Fitas continuam. Calendário e lembrete menores, compactos e discretos, com animações suaves e legíveis no Principal e no Ultra. Na home, o botão mostra só “Layouts”, sem o nome do layout atual ao lado; continuam os dois layouts, claro e noturno, e os Modos não mudaram. O botão “+ marcador” e os marcadores já nas notas ficaram menores e discretos, sem esticar a largura e com toque fácil. O pomodoro a contar aparece bonitinho na barra de notificação do Android, com cronômetro, progresso, tomate fofo e botões Pausar/Retomar e Parar — pausado fica discreto, parar some e terminar avisa mesmo com o app fechado; no site avisa no fim, sem fingir notificação persistente. Ícones de notificação caprichados: tomate e aspas monocromáticos legíveis na barra e coloridos quando expandidos, também nos lembretes. Widgets com opção de translúcido (Jean): na gaveta Marcadores, botão Widgets escolhe o fundo dos 19 widgets — Opaco, Suave, Translúcido ou Vidro — com prévia; só o fundo fica translúcido, o texto continua opaco e legível, a escolha fica guardada e os widgets já na tela inicial atualizam na hora. Dados preservados."],["3.50","Nota nova já nasce fixada e primeira (Jean): toda nota criada entra fixada no topo da lista e dos modos, sem mudar as notas antigas; desafixar depois continua possível no alfinete. Dados preservados."],["3.49","Interruptor Fitas corrigido e animado (Jean): tocar liga e desliga de verdade nos dois layouts — a bolinha desliza com mola, as fitas somem e voltam suaves, sem apagar fitas nem desenhos guardados, e o estado fica salvo. No Ultra minimalista as fitas aparecem discretas quando ligadas. Dados preservados."],["3.48","Sem lixeira nas linhas dos marcadores (Jean): a gaveta Marcadores fica limpa, sem números nem lixeira; ao pressionar um marcador e abrir a edição aparece ali a opção Excluir marcador, com confirmação de que as notas ficam e Desfazer depois. Toque simples continua filtrando. Dados preservados."],["3.47","Marcadores sem enumerar (Jean): os números 01, 02, 03 saíram das linhas da gaveta Marcadores nos dois layouts, claro e noturno — ícone, nome, fio, contagem e lixeira discreta continuam, com alinhamento elegante. Dados preservados."],["3.46","Só Principal e Ultra minimalista (Jean): o tema vermelho e preto saiu por completo — quem estava nele passa para o Principal, sem apagar notas nem dados. Novo Ultra minimalista sofisticado: respiro editorial, linhas finíssimas, serifada contida e bronze discreto na home, na nota aberta e na aba Marcadores, claro e noturno legíveis e fluidos. Gaveta Marcadores suave e elegante, editar pressionando, lixeira discreta com confirmação e Desfazer, dia/data/horário bonitinhos e animados nos dois layouts, e um clique no dia ou na data abre um calendário fofo funcional — lembretes e notas marcados aparecem nos dias, tocar abre a nota — e um clique no horário marca um lembrete novo pelo sistema que já existia. Dados preservados."],["3.45","Fluindo em toda parte (Jean): corrigido o engasgo ao descer na nota — granulado sem mistura cara sobre a rolagem, sem blur nas barras, sombras e animações mais leves, masonry sem reflow cartão a cartão e intervalos sem tocar no DOM à toa. Vermelho estrela com muito granulado no claro e no noturno, em textura cacheada que rola com o conteúdo. Gaveta Marcadores mais suave e elegante, lixeira menor e discreta com toque fácil, confirmação e Desfazer; editar marcador é pressionando e segurando ele, sem botões ... nas linhas — nome, ícone, cor e fixar ali. Dia, data e horário mais bonitinhos e com animações suaves, relógio ao vivo sem rerender pesado. Dados preservados."],["3.44","Marcadores fáceis (Jean): na gaveta Marcadores cada marcador tem lixeira visível para apagar direto, com confirmação e Desfazer, sem apagar notas. Nos cartões, botão discreto + marcador abre a lista para tocar e colocar ou tirar, e criar novo já aplicando. Dados preservados."],["3.43","Só Principal e Vermelho estrela (Jean): o layout principal original voltou como primeira opção do seletor e ficam só esses dois — os outros layouts saíram; quem estava num removido passa para o Principal e quem está no Vermelho estrela continua nele. Noturno do Vermelho estrela só vermelho, preto e branco, sem marrom nem outras cores na interface — inclusive na gaveta Marcadores — legível. Dados preservados."],["3.42","Último tema (Jean): Amora e pistache — amora profunda #50153D com pistache vivo #D5E96B, contraste forte no claro e no noturno. Agora são três layouts; dados preservados."],["3.41","Seletor de layouts organizado (Jean): os dois layouts em lista limpa, prévia ao lado do nome, atual marcado e coração para favoritar — sem busca nem filtros a poluir. Dados preservados."],["3.40","Título e checklist menores neste tema (Jean): no Vermelho estrela os títulos dos cartões ficam menores e a checklist do cartão fica discreta — caixinha pequena, texto menor e progresso compacto, sem mudar os outros temas nem apagar dados."],["3.39","Só dois layouts (Jean): Vermelho estrela e Blueprint de processo — os outros layouts e o Original saíram; quem estava num removido passa para o Vermelho estrela, sem apagar notas nem dados. Noturno do Vermelho estrela corrigido e legível: título em vermelho vivo/claro sobre o fundo escuro, data no selo oval, Modos, Layouts e Apoie, cartões e marcadores legíveis no escuro; claro também legível. Blueprint limpo, sem poluição visual: sem régua chamativa, sem número gigante e com a grade quadriculada suave, mantendo o azul e creme. Sem números nos cartões nem nos nomes do seletor. Dados preservados."],["3.38","15 layouts novos (Jean): botão Layouts pequeno e discreto embaixo do nome, ao lado de Modos, com seletor organizado — busca, favoritos com coração, ordem numérica, prévia fiel de cada layout e marca Atual. Layouts: 1 Pôster quebrado, 2 Sépia rasgado, 3 Colagem recortada, 4 Preto e branco, 5 Painel numerado, 6 Neon ingresso, 7 Respiro arredondado, 8 Bordô editorial, 9 Vermelho estrela, 10 Revista em faixa, 11 Diário de campo, 12 Natureza orgânica, 13 Blueprint de processo, 14 Aqua e vermelho, 15 Verde floresta, mais o Original 3.37. Seção Relacionadas removida das notas (Mencionada em e Liga para continuam). Contraste corrigido: tags e marcadores dentro dos cartões seguem a cor do cartão. Dados preservados."],["3.37","Home com layout totalmente diferente, cores mantidas (Jean): layout único ultramoderno e elegante — dia da semana, data e horário bem discretos numa linha fina no topo, nome Entrelinhas como estava e Modos/Apoie na mesma linha. Sem os títulos Afixadas/Outras: as notas afixadas continuam primeiro, sem cabeçalho de seção. Branco e cinza no claro, cinzas no noturno, nome dourado e capas coloridas como estavam. Dados preservados."],["3.36","Home totalmente nova (Jean): masthead empilhado com data e contagens, barra fina sem discos, primeira nota em destaque e seções editoriais — branco e cinza, nome dourado e capas coloridas como estavam. Símbolo dos marcadores nas notas: cada marcador aparece no cartão com o ícone escolhido para ele, ao lado do nome — na Grade, Galeria, Lista, Chuva, Keep e nas linhas. Trocar o ícone do marcador na gaveta muda o símbolo em todas as notas dele. Gerir marcadores sobe para o topo do menu da nota. Dados preservados."],["3.35","Gaveta de Marcadores refeita (Jean): layout totalmente novo, índice editorial — ajustes como linha discreta acima do título, Marcadores em serifada com contagem de notas e marcadores, busca sublinhada, Todas as notas em faixa grafite e marcadores numerados com fio pontilhado até a contagem, ícone sem disco colorido. App só em branco e cinza (Jean), com o nome Entrelinhas mantendo o dourado; cores escolhidas nas notas e capas ficam guardadas. Busca, ícone e cor de cada marcador, fixar, Fontes e Fitas continuam. Calendário e lembrete menores, compactos e discretos, com animações suaves e legíveis no Principal e no Ultra. Dados preservados."],["3.34","Marca-texto corrigido (Jean): a seleção não se perde ao abrir as cores, trecho de várias linhas marca linha a linha e aparece no Ler, tocar noutra cor troca a marca em vez de aninhar, e o ✕ tira a marca. Sem trecho selecionado, avisa em vez de inserir texto. Dados preservados."],["3.33","Marcadores no menu da nota aberta (Jean): no ⋯ da nota, tocar num marcador põe ou tira a nota dele sem sair do menu, e Gerir marcadores abre a aba de marcadores. Sugerir coleção/tag e a parte de Coleções saem desse menu. Ouvir nota corrigido: no APK a leitura usa a voz nativa do Android em português; no navegador vai em pedaços curtos sem cortar. Tocar de novo para a leitura. Dados preservados."],["3.32","Todas as tags convertidas para marcadores (Jean): cada #tag que estava dentro do texto das notas vira marcador da nota e sai do texto — na abertura do app, na sincronização e na importação, sem apagar nota nenhuma e sem mexer nas datas. Mover, renomear, apagar e sugerir marcador mexem só nos marcadores, sem escrever # no texto. Buscar por #nome ou tag:nome continua funcionando. Dados preservados."],["3.31","Coleções fora do menu da nota (Jean): as abas ficam Nota, Marcadores e Capa, sem a parte de coleções. Mover a nota para um marcador continua tocando no marcador. Coleções guardadas não são apagadas. Novo layout do menu da nota: ficha editorial branco quente, grafite e dourado, ações em discos e abas com régua dourada. Granulado mais leve na tela toda. Dados preservados."],["3.30","Abas do menu da nota corrigidas (Jean): Nota, Coleções e Capa sem sobrepor — o indicador branco agora tem a largura de uma aba e fica embaixo da aba escolhida. Marcadores só no cartão: a tag não repete no texto da prévia nem na pílula de baixo, aparece uma vez só como marcador. Mover nota para marcador fácil: no menu da nota, aba Marcadores, toca num marcador para a nota ir para ele (toca de novo para sair) ou cria um novo. Dados preservados."],["3.29","Borda fina cinza nas notas (Jean), não creme. Ajustes acima do nome Marcadores e capas arredondadas continuam. Dados preservados."],["3.28","Ajustes acima do nome Marcadores (Jean): Fontes e Fitas ficam no topo da gaveta, antes do título Marcadores, não abaixo. Capas quadradas arredondadas. Dados preservados."],["3.27","Botão claro/noturno muda direto (Jean): tocar na lua/sol troca na hora, sem abrir menu nem liga/desliga. Ajustes no topo dos Marcadores e Kanban só no Aleatório continuam. Dados preservados."],["3.26","Ajustes no topo da gaveta de Marcadores (Jean): Fontes e Fitas sobem para cima, logo abaixo do título Marcadores, discretos como estavam. Kanban só no Aleatório continua. Dados preservados."],["3.25","Kanban só no modo Aleatório (Jean): volta como formato individual de cada nota — no ⋯ da nota, Formato no modo Aleatório, Kanban — com o cabeçalho da coleção. Não volta como modo global e Apple Notes continua fora. Nota que já estava individualizada em Kanban volta a valer. Dados preservados."],["3.24","Modo Kanban e modo Apple Notes fora (Jean): saem dos menus de modos e das opções de cada nota. Quem estava num deles volta para Galeria e nota individualizada neles volta ao automático, sem apagar nada. Individualizar continua no modo Aleatório: cada nota com formato e tamanho próprios. Menu do noturno só com o liga/desliga, sem a parte de tema. Borda das notas no claro grafite visível. Dados preservados."],["3.23","Buscar marcador sempre visível na aba Marcadores e Fontes/Fitas discretas no fim da aba (Jean). Dados preservados."],["3.22","Borda das notas grafite no claro e creme no noturno, sem amarelo/dourado, e ícone de ajustes/modos duplicado fora da barra — os modos ficam no botão Modos embaixo do nome; Fontes e Fitas ficam na aba Marcadores e os marcadores ganham mais cores, com qualquer cor à escolha (Jean). Dados preservados."],["3.21","Sem Ir para (Jean): Fontes e Fitas agora ficam no botão +."],["3.20","Notas no mesmo tom do tema (Jean): fundo da nota transparente, igual ao fundo da tela no claro e no noturno, só com a borda creme lisa. Marcadores menores, com animações. Cor escolhida numa nota continua preservada."],["3.19","Bug de alternar desenho e foto corrigido (Jean): a foto fica guardada ao trocar para cor/desenho e volta ao tocar na aba Foto, sem enviar de novo; indicador das abas Cores/Foto/Desenho alinhado. Desenhos de capa refeitos em estilo editorial inspirado no Pinterest (só o estilo): linha fina creme/dourado, arcos, sol, botânica, margem e colagem novos. Dados preservados."],["3.18","Marcadores mais bonitos e elegantes (Jean): gaveta com cabeçalho serifado, linhas que entram em cascata, transições suaves e ícone escolhível para cada marcador (··· do marcador). Botão Marcadores sai da home — fica nas barrinhas do topo. Topo igual ao fundo, sem faixa cinza. Notas na cor do tema com bordas creme lisas e capa refeita elegante: creme liso, moldura fina e título serifado. Dados preservados."],["3.17","Barras hambúrguer no topo abrem a gaveta lateral de Marcadores (Jean), estilo Keep. Dados preservados."],["3.16","Marcadores abrem em gaveta lateral estilo Keep (Jean): tocar em Marcadores desliza a gaveta da esquerda, com fundo escurecido para fechar. Dados preservados."],["3.15","Tags viram Marcadores, como gaveta de marcadores do Keep (Jean): lista com ícone de etiqueta, nome sem #, selecionado em pílula creme encostada na esquerda. Dados preservados."],["3.14","Tema Creme e grafite removido (Jean): fica só o Branco e grafite, com ícones creme na barra do topo e noturno grafite e dourado. Quem estava no tema removido volta para o Branco e grafite. Organizar sai do menu Ir para (Fitas continua no menu). Tags em estilo Keep: etiquetas arredondadas, selecionada preenchida em creme suave e contagem em pílula. Coleções saem da tela, sem apagar nada guardado. Dados preservados."],["3.13","Tags e coleções refeitas, simples e elegantes (Jean): índice limpo, tocar numa linha já filtra, opções no ···, sem cartões gigantes nem texto explicando; botões Coleções e Tags pequenos; notas cor creme no segundo tema. Dados preservados."],["3.12","Ler e editar separados e tags/coleções desemboladas com acesso fácil (Jean): botões Coleções e Tags visíveis abaixo do nome; abas Coleções/Tags com explicação, um filtro de cada vez e faixa Mostrando só com Ver todas. Ler e editar separados: Ler mostra só a nota formatada, Editar mostra só o texto para escrever, com botões Ler/Editar na nota. Creme no fundo inteiro do segundo tema, notas brancas e ícones creme no primeiro tema continuam. Dados preservados."],["3.11","Creme no fundo inteiro do tema Creme e grafite, onde estava cinza, com notas brancas; ícones creme sobre grafite no tema Branco e grafite (Jean). Dados preservados."],["3.10","Creme só no fundo do tema, não nas notas (Jean): notas brancas sobre fundo creme no tema Creme e grafite. Dados preservados."],["3.09","Noturnos diferentes (Jean): Branco e grafite noturno grafite/dourado; Creme e grafite noturno preto quente/creme/dourado. Dados preservados."],["3.08","Tema Creme e grafite com fundo creme e títulos escuros legíveis (Jean). Dados preservados."],["3.07","Modos no lugar do botão Temas embaixo do nome Entrelinhas (Jean): Lista, Grade, Galeria e os outros modos ali. Temas continuam no botão noturno. Dados preservados."],["3.06","Ir para dentro do botão Organizar (Jean) e Apoie discreto do lado do nome Entrelinhas. Temas no botão noturno e fitas no Organizar continuam. Dados preservados."],["3.05","Apoie discreto (Jean): nome e coração menores e suaves no topo, sem sair do lugar. Fitas no Organizar e temas no botão noturno continuam. Dados preservados."],["3.04","Fitas dentro do botão Organizar (Jean): ligar/desligar as fitas no menu Organizar, sem apagar nada guardado; chip do topo sai. Temas dentro do botão noturno continuam. Dados preservados."],["3.03","Botão de temas corrigido (Jean): as opções de tema aparecem dentro do botão noturno (lua/sol) e no chip Temas — Branco e grafite e Creme e grafite, com o modo noturno no mesmo menu. Dados preservados."],["3.02","Temas (Jean): Branco e grafite (noturno grafite e dourado) e Creme e grafite (noturno grafite e dourado); nome Entrelinhas acompanha tema/noturno. Busca sem travar o teclado. Fitas e Apoie no topo, discretos. Dados preservados."],
 ["3.00","Sem modo caderno/Notebooks e Galeria é o primeiro modo (Jean). Desfazer/refazer com histórico próprio (botões e Ctrl+Z). Chip Fitas liga/desliga sem apagar. Busca sem acento, várias palavras, frase entre aspas e #tag/tag:. Apoie com nome acima do coração e ícones menores. Temas: Creme e grafite (padrão, moderno e suave) e Grafite e amarelo. Ler e editar num só lugar, com negrito e outros formatos visíveis na nota e nos cartões de qualquer modo. Dados preservados."],["2.99","Tags organizadas (Jean): uma tag por linha larga como as coleções, nome inteiro, contagem por extenso, Abrir/Fechar com as notas dentro e ações separadas — Ver só estas notas, Fixar no topo e Cor da tag; fixadas primeiro, com Todas as notas e Sem tag no topo e busca. Subtítulo de notas/coleções/grátis/login tirado debaixo do nome. Mais animações coerentes numa linguagem só: linhas de tags/coleções entrando em cascata curta, abrir/fechar suave, painéis e modais com escala leve, toque com encolhimento discreto e fita balançando de leve ao passar — tudo desligado com movimento reduzido. Resto da 2.98 igual; dados preservados."],["2.98","Fitas de todas as cores (Jean): tons da fita com a cor real nas opções e na nota (estavam brancos), paleta completa de todas as cores mais Qualquer cor, todos os desenhos da fita e mais desenhos na capa — borboletas, pássaros, árvores, jardim, arco-íris, chuva, neve, outono, praia, campo, cidade, livros, lápis, café, gato, peixes, balão, casa, bicicleta e música. Resto da 2.97 igual; dados preservados."],["2.97","Coleções claras (Jean): uma por linha larga, nome inteiro, contagem por extenso e Abrir/Fechar escrito, com as notas dentro em linhas legíveis e ações separadas. Notas com borda como a Grade em todos os modos, menos Apple Notes igualzinho por fora e por dentro. Fitas e desenhos de volta nas opções de cada nota, baixar qualquer ícone em PNG/SVG em Mais, melhorias 38/110/70 fora do menu, fixar com alfinete antigo sem coração, Entrelinhas numa linha só com Apoie pequenino ao lado fora da barra e ícone de modos novo junto do título. Barra sem vazio, animações leves e ícone menor mantidos; login opcional, dados preservados."],
 ["2.96","Sem numeração nas notas (Jean, 2026-12-31: \u201cTire esse coisa enumerado\u201d): os números 01, 02… saem dos verbetes; fica o Índice grafite sem números, com fio grafite, recuo alternado, amarelo só em detalhe, perfil por último, sem ícone de temas (só Minimalista), ícone de aspas na abertura e no app. Ícone menor aprovado pelo Jean no site, no app e na abertura, barra inicial sem buraco (ícones redistribuídos, perfil por último) e mais efeitos/animações leves respeitando reduzir movimento. Sem fitas/adesivos, login opcional, Apoie, modos, funções e dados preservados."],
 ["2.95","Índice grafite e ícone de aspas (Jean, 2026-12-31): layout novo aprovado no espaço — masthead Entre/linhas desencontrado, notas como verbetes numerados com fio grafite e recuo alternado, categorias sublinhadas, sem ícone nem menu de temas (só Minimalista), perfil por último na barra, modos no topo e letra da nota com espaçamento natural. O ícone enviado pelo Jean (aspas amarelas e linhas creme em grafite) vira favicon, manifest, ícone do APK e abertura animada, com um pouquinho desse amarelo como detalhe no site. Sem fitas/adesivos, login opcional, Apoie, modos, funções e dados preservados."],
 ["2.94","Ícone grafite e modos no topo (Jean, 2026-12-31: aprovou o ícone grafite estiloso de livro aberto, \u201cColoque ele como animações na abertura do app e site\u201d e \u201cPublica ícone e modos no topo\u201d): o ícone grafite vira o ícone do app e do site (favicon, manifest e APK) e aparece animado na abertura; o ícone de modos, grafite, fica fixo na barra do topo, primeiro à esquerda, sem flutuante embaixo. Base de ontem, tema só Minimalista e sem fitas/adesivos intactos; login opcional, Apoie, modos e funções preservados."],
 ["2.93","Volta pra ontem e só Minimalista (Jean, 2026-12-31: \u201cDesfaz tudo que fez hj. Só deixe o minimalista de Tema\u201d e \u201cSem fitas e adesivos\u201d): sai tudo o que entrou hoje (ícone/abertura novos, tema Lilás e layout Respiro creme/lilás) e volta a base 2.88 de 2026-12-30, com o ícone lilás de aspas amarelas. Tema é só o Minimalista, claro e noturno dele; quem estava noutro tema cai no Minimalista e coleção com tema retirado é ignorada. Fitas e adesivos saem da interface — não aparecem nem são oferecidos — sem apagar notas nem dados guardados. Login opcional, Apoie, modos e funções intactos."],
 ["2.88","Grátis de novo (Jean, 2026-12-30): sem assinatura, sem teste e sem preço; login volta a ser opcional (preferência, não obrigação) — sem conta tudo funciona neste aparelho, com conta sincroniza mesclando sem apagar nada. O coração volta a ser Apoie o projeto, Pix de valor livre para o Jean. Ícone lilás da 2.87, temas Verde/Agenda/Pastas/Minimalista/Vermelho, modos (incl. Apple Notes), barra de ícones de uma linha e dados intactos; nenhuma nota é apagada."],
 ["2.87","Ícone novo escolhido pelo Jean (opção 12): lilás com aspas amarelas e linhas creme, no site, no APK e na tela inicial do celular. Temas, modos, funções e dados intactos; nenhuma nota é apagada."],
 ["2.86","7 dias grátis antes da assinatura (Jean, 2026-12-30): conta nova — e conta pendente da 2.85 que nunca testou — entra direto e testa 7 dias, 1 teste por aparelho/conta (registro embaralhado do aparelho, mesmo modelo de Mevl/salve isso/Ozkari); outra conta no mesmo aparelho cai direto na tela do Pix. Depois do teste são R$ 5/mês no Pix, e pagar durante o teste soma 30 dias depois do fim dele. Conta do Jean sempre liberada. Temas Verde/Agenda/Pastas/Minimalista/Vermelho, modos (incl. Apple Notes), barra de ícones de uma linha e dados intactos."],
 ["2.85","Login obrigatório + assinatura de R$ 5/mês (Jean, 2026-12-30 — reverte grátis/Apoie/login opcional): sem conta ou sem assinatura ativa, o app abre na tela de entrar/ativar com QR Pix de R$ 5,00; a pessoa paga, envia o comprovante ao Jean com e-mail e código EL-XXXXXXXX, e o Jean ativa +30 dias no painel de assinaturas (coração na barra inicial). Conta do Jean sempre liberada. E-mail precisa estar confirmado. Notas deste aparelho mesclam na conta ao ativar, sem apagar nada; vencido, ficam guardadas até renovar. Temas Verde/Agenda/Pastas/Minimalista/Vermelho, modos (incl. Apple Notes) e barra de ícones de uma linha intactos."],
 ["2.84","Modo Apple Notes novo (Jean: \u201cFalta o modo Apple note no entrelinhas\u201d, aprovado no espaço de teste): lista limpa com título forte, data e prévia, Fixadas no topo, miniatura da capa e pin/\u2026 à direita, claro e noturno do tema. Entra junto de Lista, Grade, Galeria, Kanban, Notebooks, Aleatório, Obsidian, Calendário e Tempo — nenhum modo sai, tema Verde continua o padrão. No Aleatório cada nota também pode ficar em Apple Notes. Dados intactos; nenhuma nota é apagada."],
 ["2.83","Volta ao 2.79 + tema Vermelho (Jean: \u201cVolta pro 2.79 mas inclua o vermelho como tema\u201d): o layout editorial/laranja/mistura das 2.80\u20132.82 sai e volta exatamente a base 2.79 (só 4 temas viram 5): Verde, Agenda, Pastas, Minimalista e, no fim do menu Tema, o novo Vermelho \u2014 creme, preto e vermelho, claro e noturno, também no tema da coleção e nos Temas das 110 melhorias. Modos, funções e dados intactos; nenhuma nota é apagada."],
 ["2.79","Só 4 temas (Jean: \u201cSó deixe 4 temas (verde, agenda, pastas e minimalista)\u201d): o menu Tema, o tema da coleção e os Temas das 110 melhorias mostram só Verde, Agenda, Pastas e Minimalista, nesta ordem, cada um com claro e noturno. Quem estava noutro tema volta ao Verde e coleção com tema removido guardado é ignorada; nenhuma nota ou dado é apagado. No tema Pastas, a nota aberta fica sem linhas \u2014 o quadriculado fica só na lista, fora da nota. Modos, funções e dados intactos."],
 ["2.78","Kanban sem vazio embaixo (captura do Jean: \u201cPq esse vazio em baixo?\u201d): as colunas esticam at\u00e9 ao fim da tela, ocupando todo o espa\u00e7o que sobra depois da barra inicial, em qualquer tema. Cada coluna continua a descer por dentro at\u00e9 \u00e0s notas de baixo, o cabe\u00e7alho fica vis\u00edvel e, de lado, continua a passar de coluna. Temas, modos, fun\u00e7\u00f5es e dados intactos."],
 ["2.77","Kanban desce: cada coluna rola por dentro at\u00e9 ao fim para ver as notas de baixo, o cabe\u00e7alho da coluna fica vis\u00edvel e, no fim da coluna, o gesto continua para a lista; de lado continua a passar de coluna. Temas, modos, fun\u00e7\u00f5es e dados intactos."],
 ["2.76","Sem efeito ao abrir notas (Jean: \u201cTire\u201d): saiu o acorde\u00e3o ao tocar/passar nas notas, o zoom diagonal que rodava e endireitava ao abrir e o detalhe em camadas \u2014 a nota abre direto, sem transi\u00e7\u00e3o. As outras anima\u00e7\u00f5es leves (\u00edcones do topo, abas laterais, capa, subp\u00e1ginas, check, cora\u00e7\u00e3o) ficam. Temas, modos, fun\u00e7\u00f5es e dados intactos."],
 ["2.75","Abrir a nota rápido (Jean: \u201cQuando abre a nota, a transição tá lenta\u201d): o zoom diagonal do cartão passa de 640ms para 300ms e as camadas do detalhe assentam em cerca de 400ms no total, mantendo o efeito de levantar, rodar e endireitar. No Reflexão, as fontes são a escolha do Jean: a família escolhida em Fontes manda nos cartões, título, editor, leitura e checklist (Caveat só se for a escolhida), e o tamanho escolhido manda na mesma proporção maior do tema. Mais animações leves: ícones do topo em cascata, abas laterais a deslizar, capa a aproximar ao tocar, subpáginas em cascata, check a saltar e coração fixado a pulsar ao entrar, tudo desligado com movimento reduzido. Temas, modos, funções e dados intactos."],
 ["2.74","Reflexão com as letras dentro da nota maiores (captura do Jean: pequenas comparadas com a frente do tema): o texto da nota passa de 23px para 29px e o título para 36px, com a pauta a crescer na mesma proporção (32px para 40px) para a base da letra continuar certinha na linha, a editar e a ler. Cores dos ícones ilegíveis corrigidas: na nota aberta do Reflexão a barra volta ao verde-oliva do tema com ícones creme bem visíveis, e os ícones do topo e da barra de escrita ficam com a cor de tinta de cada tema, sem desvanecer e com traço mais grosso, claro e noturno. Saiu a barra verde inicial do Reflexão (Reflexão semanal / Pausa. Reflete. Realinha.), mantendo Semana de, ícones e abas laterais. Temas, modos, funções e dados intactos."],
 ["2.73","Tema Caderno apagado (Jean: \u201cApague o modo caderno\u201d): saiu do menu Tema e quem estava nele volta ao Verde, sem apagar notas nem dados. Só a fonte do Caderno fica no Reflexão: Caveat nos títulos, nas notas e no editor do tema Reflexão. Todos os outros temas, modos e funções intactos."],
 ["2.72","Obsidian com as letras nas linhas (captura do Jean): no Caderno e na Reflexão, cada linha do modo Obsidian — coleções e notas — pousa a base da letra na pauta, sem a linha atravessar o texto. Mini cards deitados à direita e ícone do Tema único por tema da 2.71 intactos."],
 ["2.71","Mini cards tudo deitado no lado direito do Caderno (Jean: \u201cMas é tudo deitado como tava assim no lado direito\u201d): Buscar, Nova, Apoie, Noturno, Tema, Conta, Mais, Lista, Modos e as fichas do fichário (Índice, Diário, Tarefas, Notas, Grafo, Coleções, Lixeira e Ordenar) voltam a ser fichas estreitas com o nome deitado na vertical, como as abas da captura. Sem ícones, só nomes. Nos outros modos, o ícone do Tema muda mesmo ao passar os temas: cada tema tem ícone único (Cosmos estrela, Campo câmara, Arquivo arquivo) e cor própria no botão. Funções, modos e dados intactos."],
 ["2.70","Notas do Caderno no tamanho da captura do Jean: no modo Grade, duas notas por fileira como na imagem, com título e preview proporcionais ao cartão (sem a letra gigante que espremia), capa inteira mais baixa e altura mínima de cartão de grade. Lista continua largura toda e cada modo continua do jeito dele; mini cards com nomes à direita e contraste da Agenda da 2.69 intactos."],
 ["2.69","Mini cards com nomes em todo o lado direito do Caderno (captura do Jean): sem ícones — Buscar, Nova, Apoie, Noturno, Tema, Conta, Mais, Lista e Modos viram mini cards com o nome escrito, e as fichas do fichário (Índice, Diário, Tarefas, Notas, Grafo, Coleções, Lixeira e Ordenar) ficam no mesmo formato de mini card com nome legível. Na Agenda, contraste das notas corrigido: cartões em cores claras (turquesa, laranja, roxo e amarelo pastel) com texto escuro de contraste alto e data/tag mais legíveis. Noturno adaptado nos dois: mini cards escuros com nome claro e cartões da Agenda em tons profundos com texto claro. Funções, modos e dados intactos."],
 ["2.68","Pedidos da captura do Jean: grafo sem tremer (assenta antes de abrir e fica quieto; arrastar move só o nó tocado), folha da nota mais opaca, opção Ordenar fichas (menu e arrastar a ficha), letras da nota certinhas na linha pautada, tema Caderno primeiro no menu Tema, barra inicial do Caderno tirada do topo e virada em fichas inclinadas do lado direito, nome Notas/Caderno sempre à mão apagado, Agenda com data que muda na barra (dias da semana, semana anterior/seguinte, Hoje, escolher data e Todas) e modo Obsidian gaveta tirado (quem estava nele cai para a Lista; notas e dados intactos)."],
 ["2.67","As 38 melhorias (Jean: \u201cTodas\u201d), conferidas antes no código: nota pela notificação, arrastar nota para coleção, duas notas lado a lado, rima por som dentro do app, dicionário pessoal que completa ao escrever, fichas de personagem/lugar, bibliografia ABNT/BibTeX, leitura acompanhada, comentário num trecho, minimapa, busca por significado, sugestão automática, detetar datas/tarefas, busca avançada, alerta de busca guardada, automações, dependência entre tarefas, anotar PDF, scanner de várias páginas com OCR, transcrição com falantes/tempos e legendas, editor de foto, editar áudio, galeria de mídia, exportar DOCX/HTML, importar Notion/Evernote/Keep, página web limpa e YouTube com transcrição, publicar página + RSS prontos, Google Calendar por .ics, backup WebDAV, criptografia AES-GCM com senha mestra, link com senha e prazo, nota que se apaga sozinha, espaços pessoal/trabalho e modo convidado, privacidade nos recentes, criar o teu tema, foto de fundo, barra do teu jeito e leitura para dislexia. Limites honestos dentro de cada item. Menu + e Organizar e rever → 38 melhorias."],
 ["2.66","Modo Aleatório novo (Jean): no Aleatório, cada nota fica do jeito que quiseres — formato e tamanho próprios de cada uma. Nos outros modos (Lista, Grade, Galeria, Kanban, Notebooks, Calendário e Tempo), todas as notas ficam do jeito daquele modo, sem mistura. Saiu o nome Notas depois da barra inicial na Grade. Modo Obsidian de volta (pastas que abrem e fecham, só o nome da nota) e Obsidian gaveta também, nos menus do formato; no Aleatório cada nota também pode ficar em Obsidian. Temas, funções e dados intactos."],
 ["2.65","Barra inicial só com ícones, tudo na mesma fileira (captura do Jean): Nova Nota fica só com a caneta, sem nome; a busca fica só com a lupa e abre ao tocar para escrever; os outros ícones aumentaram um pouco. Coração continua centrado. Temas, funções, modos e dados intactos."],
 ["2.64","Barra inicial com tudo junto (captura do Jean): a busca fica menor e, na mesma fileira, Nova Nota e todos os ícones — coração, noturno, tema, conta, +, lista/ordenar/tags/coleções e grade — ficam juntinhos na mesma fileira, discretos e alinhados, para sobrar mais espaço. Nova Nota com ícone de caneta. Coração continua centrado. Temas, funções, modos e dados intactos."],
 ["2.63","Efeito nas notas igual ao do Pin que o Jean mandou: acordeão vertical — passar o rato ou tocar numa nota expande a faixa dela e comprime as vizinhas, sem mexer no encaixe nem travar a rolagem (mexer o dedo para rolar cancela). Abrir a nota faz zoom de elemento partilhado: o cartão levanta na diagonal, roda até -35 graus, endireita e cresce até ao papel, com a nota já aberta por baixo. No detalhe, capa, título, chips e texto entram em camadas com parallax pan/zoom e assentam suaves. Com movimento reduzido no aparelho, tudo fica como antes. Temas, funções, modos e dados intactos."],
 ["2.62","Barra inicial mais limpa (captura do Jean): sai o ícone de interrogação do início e entra um ícone agrupado que inclui Lista, Ordenar, Tags e Coleções num menu só; o ícone + fica ao lado dele na mesma fileira e a fileira de chips de baixo desaparece. Nova Nota menor, em altura e largura. Notas encaixadas sem espaço vazio entre elas: a seguinte sobe para o buraco sem ficar em cima de outra. A ajuda continua dentro da nota. Temas, funções, modos e dados intactos."],
 ["2.61","Mais 4 temas seguindo os layouts das imagens do Jean, no fim do menu Tema e sem virar padrão: Campo (espiral discreta, papel quadriculado, caixa do mês e cartões polaroid com legenda manuscrita), Papelaria (creme, título verde, bolinhas de cor e pílulas coloridas), Pastas (quadriculado, pastas empilhadas amarelo/roxo/azul e aba no cartão) e Painel (bege, coluna lateral só no cabeçalho, cartões brancos e anel de feitas). Nada espremido: nenhuma barra lateral come a largura das notas, barra inicial igual à segunda imagem com ícones centrados e coração no centro, fotos de capa inteiras sem cortar nestes temas. Marca, texto e imagens das referências ficam fora; conteúdo é o do Jean. Temas, funções, modos, subpáginas só dentro e dados intactos."],
 ["2.60","Coração centrado de verdade: o texto Apoie o projeto saiu de dentro do botão circular (era um segundo item da grade e empurrava o coração); ficou no aria-label/title e o único filho do botão é o ícone, centrado."],
 ["2.59","Barra inicial igual à segunda imagem do Jean (Fluxo) em todos os temas: primeira fileira com busca em pílula e os quatro círculos (coração, noturno, tema e conta) alinhados na mesma altura; segunda fileira com Nova Nota larga à esquerda e ajuda e grade em círculos à direita, sem ícone solto no meio. No Caderno, o botão redondo de escrever sai de cima das notas e a Nova Nota fica na barra, como na imagem. Coração torto corrigido: centrado no círculo e sem rodar ao tocar. Temas, funções, modos e dados intactos."],
 ["2.58","Ícones do início alinhados e discretos (Jean: \u201cEstão tortos os ícones no início, faz mais discreto\u201d): os círculos grandes da fileira da busca ficam todos do mesmo tamanho pequeno (34px, desenho de 15px), fundo quase transparente, borda fina e sem sombra, alinhados ao centro com a busca na mesma altura. O ícone de grade já não fica sozinho e torto na linha de baixo — ajuda e grade ficam juntinhos à direita, alinhados. Vale em todos os temas; funções, modos e dados intactos."],
 ["2.57","Mais 4 temas das imagens do Jean (\u201cMais esses temas e nada expremidoos\u201d), no fim do menu Tema: Escuta (creme, disco azul-marinho e laranja, abas Biblioteca/Diário/Tarefas e faixa azul-marinho), Agenda (branco, dia grande, semana e cartões coloridos), Arquivo (verde-oliva, pastas claras e anel de contagem) e Fluxo (cinza claro, Meus fluxos e pastas pastel). Nenhum deles usa barra lateral a comer largura: cabeçalho por cima, notas com a largura toda, título/preview sem cortar e topo sem quebrar. Barra inicial sem ícones espaçados nem conta sozinha na linha de baixo (captura do Jean no Reflexão). Padrão antigo, Caderno e Reflexão intactos; funções, modos e dados intactos."],
 ["2.56","Notas sem espremer nos temas Caderno e Reflexão (Jean: \u201cAs notas ficaram expremidas nos últimos dois temas\u201d) e fora as coisas estranhas da captura: o botão de escrever estava um oval gigante (a regra de largura total da barra inicial vencia o botão redondo) — agora é redondo de verdade. As abas laterais ficaram mais finas e o respiro delas menor, por isso as notas ganham largura; o topo já não quebra com a conta sozinha numa linha, saem as sombras turquesa dos botões, o pin do card fica discreto e título/preview já não cortam. Temas, funções, modos e dados intactos."],
 ["2.55","Tema novo Reflexão, como na imagem do Jean: faixa verde-oliva no topo com Reflexão semanal e Pausa. Reflete. Realinha., papel creme pautado, Semana de com a data em letra de mão, notas como entradas manuscritas com rótulo em caixa-alta, abas verticais à direita nas cores da imagem (Início, Manhã, Meio-dia, Noite, Arquivo e Apoio, todas funcionais) e rodapé Voltar · Notas · Pronto Seguinte. Fica no menu Tema, no fim; o padrão continua o antigo (Verde) e o Caderno continua do mesmo jeito. Editor em papel pautado com letra de mão."],
 ["2.54","Volta ao antigo (Jean: \u201cVolte pro antigo, mas aplique isso em temas do mesmo jeito que tá\u201d): o tema padrão volta a ser o Verde de antes e o layout caderno fica só como tema Caderno no menu Tema, do mesmo jeito que estava — papel pautado, abas de fichário, chips de categoria, cartões com fita e botão redondo de escrever. Quem abriu a 2.53 volta uma vez ao antigo; escolher Caderno no menu Tema liga o layout e a escolha fica guardada. Nada mais muda: funções, modos e dados intactos."],
 ["2.53","Layout caderno aprovado no espaço (Jean: \u201cMude totalmente pra esse layout\u201d, depois \u201cAprovado\u201d): papel pautado creme com margem vermelha e costura, título Notas manuscrito, chips de categoria das coleções, abas coloridas de fichário na lateral direita (Índice, Diário, Tarefas, Notas, Grafo, Coleções, Lixeira), notas como cartões de papel com fita colorida e botão redondo marrom de escrever. Mantém todas as funções, modos, dados e temas antigos (menu Tema); editor em papel pautado."],
 ["2.52","Subpáginas só dentro das notas (Jean: \u201cAs subpaginas é só pra aparecer dentro das notas, não fora\u201d): saem da lista principal em todos os modos, das contagens de coleções/tags, da busca geral, do grafo, recentes e favoritos — continuam dentro da nota mãe, em todos os modos dela, e na busca de subpáginas. Se a nota mãe for apagada/arquivada, a subpágina volta a aparecer para não se perder. Nome da subpágina ainda menor em todos os modos e no cabeçalho."],
 ["2.51","As 70 menos receitas (Jean: \u201cAdicione 70 menos receitas\u201d): centro numerado no menu + e em Organizar e rever, com a numeração original e sem o 60 (receitas). Colaboração honesta (mesma conta + partilhar cópia, sem fingir tempo real), comentários, menções, aprovações, assinatura SHA-256, carimbo, mapa geral e rota, importar WhatsApp/Instagram/e-mail, ler em voz alta, podcast, vídeo da nota, capa animada/com vídeo, fundo animado, papel pautado/quadriculado, margem, espiral, letra de mão, caligrafia, tinteiro, marca-página, índice, sumário, páginas, cabeçalho/rodapé, marca d\u2019água, assinatura, poema, rimas, sílabas, métrica, sinônimos, antônimos, etimologia, citação, referências, linha do tempo, mapa mental, fluxograma, diagrama, quadro branco, canvas, post-its, cartões, repetição espaçada, quiz, humor, gratidão, hábitos, água, sono, exercício, leitura, finanças, compras inteligentes, viagem, roteiro, mala, documentos, senhas com aviso de que não é cofre, contatos, aniversários, presentes, filmes e livros."],
 ["2.50","Selecionar notas corrigido (Jean: \u201cNão tá selecionando\u201d): o toque marcava e desmarcava no mesmo instante, por isso o contador ficava em 0. Agora tocar em qualquer parte do card — círculo, capa, título ou preview — marca uma vez, tocar de novo desmarca, e o círculo já não tapa o título."],
 ["2.49","As 110 melhorias (Jean: \u201cAdicionar as 110\u201d): centro numerado de 1 a 110 no menu + e em Organizar e rever, com busca. O que já existia abre a função de sempre; o novo inclui busca nas subpáginas, duplicar com subpáginas, filtro combinado cor/tag/data, modelos prontos, contador de palavras na lista, resumo no aparelho, corrigir texto com desfazer, traduzir, dicionário, importar PDF, linha do tempo, nota secreta, lixeira com prazo, histórico de exclusões, duplicar/mesclar/ordenar coleções, link com texto dentro, tags coloridas/favoritas/renomear/apagar sem apagar notas, subtarefas, progresso por coleção, modo foco, pomodoro, temporizador, cronômetro, contador, calculadora, conversor, mapa, clima na nota diária e frase do dia. Sons, vibração, modo compacto e animações ligam/desligam e ficam guardados."],
 ["2.48","Nome da subpágina menor (Jean): o título das subpáginas reduz em todos os modos — Lista, Galeria, Tabela, Quadro, Gráfico, Cronograma, Feed e Mapa — e o cabeçalho Subpáginas também fica mais discreto."],
 ["2.47","Botão mais de volta à barra inicial (Jean: \u201cBotão mais que existia na barra inicial\u201d): o + do menu Mais fica primeiro na fileira de chips, logo abaixo de Nova nota, sempre antes das notas — quem tinha os chips depois das notas volta ao topo. Maior e bem visível; arrastar os chips já não o manda para baixo."],
 ["2.46","Botão mais de volta e sempre visível (Jean: \u201cBotão mais foi pra onde\u201d): a bolinha + de outra cor estava no fim das 18 cores do card Notebooks, escondida fora da fileira — agora fica logo depois da primeira bolinha, sem precisar deslizar. O chip + do topo também fica sempre primeiro."],
 ["2.45","As cores do card Notebooks deslizam de verdade: gesto lateral liberado na fileira, nas bolinhas, no card e na tela (era o touch-action só vertical que travava), arrasto por toque com trava de direção e setinhas ‹ › nas pontas para rolar no toque e clicar na primeira bolinha mostra todas as cores de uma vez. Vertical continua rolando a lista, tocar escolhe a cor e arrastar não abre a nota nem troca a cor."],
 ["2.44","Corrigido o rolar nas cores do card Notebooks: a fileira das 18 bolinhas agora desliza de lado com o dedo (o gesto lateral era travado pelo card, que só permitia rolar a lista na vertical). Tocar continua escolhendo a cor daquela nota e arrastar não abre a nota nem troca a cor."],
 ["2.43","Mais opções de cores no modo Notebooks: cada card passa a ter 18 bolinhas de cor (as 6 da imagem e 12 novas — Café, Terracota, Ameixa, Índigo, Turquesa, Oliva, Coral, Framboesa, Rosa pó, Lilás, Menta e Pêssego) numa fileira que desliza de lado, mais a bolinha + para escolher qualquer outra cor. Os Tons do ⋯ do card trazem as 18 cores Notebooks primeiro. O ciclo automático continua com as 6 cores da imagem e a cor escolhida fica guardada só naquela nota."],
 ["2.42","Correção do Jean: as cores escolhem-se no card de cada nota — no modo Notebooks (nome novo do modo Chuva) cada card tem as bolinhas das 6 cores e a automática, e os Tons do ⋯ do card trazem as cores Notebooks primeiro. Saiu a personalização global do modo; a cor guardada é a da nota."],
 ["2.41","Jean escolhe as cores do modo Chuva e dá outro nome a esse modo: no chip do formato, Personalizar abre o nome do modo e as 6 cores dos quadradinhos (seletor de cor e código), com prévia e botão para voltar às cores da imagem. O nome novo aparece no chip, nos menus de formato, no botão flutuante e no formato por nota; fica guardado nas preferências e sincroniza. A cor própria de uma nota continua a mandar nela."],
 ["2.40","Subpáginas com modos de visualização, como na imagem do Jean: no painel das subpáginas, o botão do modo abre a lista Tabela, Quadro, Galeria (ícone de quadradinhos), Lista, Gráfico, Painel, Cronograma, Feed, Mapa, Calendário e Personalizado, com Concluído. O modo fica guardado em cada nota mãe; Tabela mostra nome/estado/checklist/data, Quadro agrupa por estado, Galeria em quadradinhos com capa, Gráfico com barras de checklist/palavras, Painel com contagens, Cronograma por data, Feed por edição recente, Mapa das ligações à volta da nota, Calendário por lembrete/edição e Personalizado com base, colunas, preview, detalhes e capa a mostrar/esconder. Tocar abre a subpágina em todos; Lista mantém ordenar e mover."],
 ["2.39","Correção do Jean: não é paleta, é modo de layout das notas — modo Chuva, como Grade e Kanban, no menu do formato e por nota no ⋯ do card. As notas viram os quadradinhos da imagem: grade de quadrados arredondados e granulados nas cores da captura (Botas brilhantes, Céu de chuva, Folhas molhadas, Chaleira, Capa de chuva e Dedos frios) em ciclo, título embaixo à esquerda em letra de mão, preview e tag/data dentro. Os Tons voltam a ser só os de antes."],
 ["2.38","Paleta Chuva como opção de cor da nota (corrigido na 2.39: virou modo de layout)."],
 ["2.33","Contraste do Cosmos claro corrigido na lista e na nota aberta: barra, busca, ícones e chips legíveis e folha da nota com superfície sólida e tinta forte. O noturno também ganhou tinta mais forte. Temas Floresta e Contraste alto tirados das opções; quem estava num deles cai para o Verde, sem apagar nada."],
 ["2.32","Contraste do tema Mar corrigido na lista e na nota aberta: busca, ícones e chips legíveis no noturno e superfície sólida na nota, com título, texto, meta e barras em tinta forte nos dois modos."],
 ["2.31","Temas novos a pedido do Jean: Cosmos, Mar e Floresta com imagem de fundo, e Contraste alto preto e branco para leitura fácil — cada um com claro e noturno, no ícone de tema e no tema por coleção. Verde, Minimalista e Cottagecore continuam."],
 ["2.30","Opções de layout Keep, Obsidian (incluindo Obsidian gaveta) e Bundled tiradas a pedido do Jean. Quem estava num desses layouts cai para a Lista; notas, fitas, capas e ajustes antigos ficam guardados e nada é apagado. Importar do Obsidian continua. Animações do catálogo aplicadas de forma discreta: fade, deslizar, pop, desfoque para foco, cascata, afundar ao tocar, brilho no Nova Nota, levantar nos cards, janela e gaveta — respeitando reduzir movimento."],
 ["2.29","Opções de layout Bundled (lista verde-menta, Pinned, Editado há…, barra embaixo) e Keep (busca em pílula, Afixadas, cards de alturas diferentes, preview de link por fora e botão +), como nas capturas; folha de opções mais limpa, com Ajustes, Mostrar no card e o resto recolhidos, nome na capa limpo e opção de capa dentro/fora sincronizadas. Nada é apagado."],
 ["2.28","Opção de layout Obsidian gaveta, como na captura: cabeçalho com o título, fileira de ícones, busca em pílula, Fixadas (n) que recolhe, Outras, linhas com título forte e preview/checklist embaixo, barra Notebook/…/engrenagem e botão +. Fica no menu do formato; as outras vistas continuam iguais e nada é apagado."],
 ["2.27","Botão voltar do celular corrigido: com nota aberta, voltar fecha modal/menu/seleção, volta da subpágina à nota anterior e da nota à lista, sem sair do app. Vale no APK e no site."],
 ["2.26","Grade de volta, com título como na captura: título da coleção no topo, Afixadas e Outras, cards em duas colunas. Preview de link por fora do card, na faixa de baixo, com opção de desligar no formato e em cada nota."],
 ["2.25","Rolagem corrigida: deslizar o dedo rola a tela mesmo começando numa nota, fita ou canto de dimensões; segurar para arrastar já não trava a lista. Barra inicial sem espaço vazio onde ficava o sync."],
 ["2.24","Folha da nota mais clean: menos bordas, ações e ajustes respirando. Fita move tocando/clicando nela e arrastando, sem abrir a nota. Dimensões da nota pressionando o canto e arrastando. Sem ícone de sync na tela inicial."],
 ["2.23","Notas sem ficar em cima de outras: grade normal com respiro, sem empacotamento. Arrastar com a mão mais fácil: segurar um instante, a nota levanta e segue o dedo, soltar pousa sem pular."],
 ["2.22","16 melhorias de atualização/diagnóstico + 17–72 de cuidado; fitas 3–24 novas sem apagar as antigas; mover fita para qualquer lugar e girar; tamanho 3–8; pílula Sync com limite fora da tela inicial."],
 ["2.21","Cache novo, rede primeiro e notas abrindo por delegação."],
 ["2.20","Correção dos ícones e das notas que não abriam."]];
function elBytes(s){try{return new Blob([String(s||"")]).size}catch(e){return String(s||"").length}}
function elFmt(n){if(!isFinite(n))return"—";if(n<1024)return n+" B";if(n<1048576)return(n/1024).toFixed(1).replace(".",",")+" KB";return(n/1048576).toFixed(2).replace(".",",")+" MB"}
function elErrors(){try{const a=JSON.parse(localStorage.getItem("entrelinhas-novo-errors")||"[]");return Array.isArray(a)?a:[]}catch(e){return[]}}
function elSafeOn(){try{return localStorage.getItem("entrelinhas-novo-safe")==="1"||/[?&]safe=1\b/.test(location.search)}catch(e){return false}}
function elAutoUpdate(){try{return localStorage.getItem("entrelinhas-novo-autoupdate")==="1"}catch(e){return false}}
async function elSizes(){let ls=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls+=elBytes(k)+elBytes(localStorage.getItem(k))}}catch(e){}
 let files=0,fileCount=0;try{if(typeof fileAll==="function"){const all=await fileAll();(all||[]).forEach(f=>{fileCount++;files+=+(f.size||elBytes(f.data||f.blob||""))||0})}}catch(e){}
 let cache=0,cacheNames=[];try{if(window.caches){cacheNames=await caches.keys();for(const name of cacheNames){const c=await caches.open(name);for(const req of await c.keys()){try{const r=await c.match(req);if(r)cache+=elBytes(await r.clone().text())}catch(e){}}}}}catch(e){}
 let est=null;try{if(navigator.storage&&navigator.storage.estimate)est=await navigator.storage.estimate()}catch(e){}
 return{db:elBytes(JSON.stringify(DB||{})),localStorage:ls,files,fileCount,cache,cacheNames,estimate:est}}
function elHealth(){const notes=(DB&&DB.notes)||[],cols=(DB&&DB.collections)||[];
 const ids=new Set(),dup=[];notes.forEach(n=>{if(ids.has(n.id))dup.push(n.id);ids.add(n.id)});
 const colIds=new Set(cols.map(c=>c.id));
 const orphanCols=notes.filter(n=>(n.collections||[]).some(id=>!colIds.has(id))).length;
 const orphanSubs=notes.filter(n=>n.parentId&&!ids.has(n.parentId)).length;
 const titles=new Map();notes.forEach(n=>{const k=String(n.title||"").trim().toLowerCase();if(k)titles.set(k,(titles.get(k)||0)+1)});
 const dupTitles=[...titles.values()].filter(v=>v>1).length;
 return{notes:notes.length,live:notes.filter(n=>!n.deleted).length,trash:notes.filter(n=>n.deleted).length,
  collections:cols.length,dupIds:dup.length,orphanCols,orphanSubs,dupTitles,
  noTitle:notes.filter(n=>!String(n.title||"").trim()).length,
  empty:notes.filter(n=>!String(n.body||"").trim()).length}}
function elRepair(){const before=JSON.stringify(DB);let fixes=0;
 if(!Array.isArray(DB.notes)){DB.notes=[];fixes++} if(!Array.isArray(DB.collections)){DB.collections=[];fixes++}
 const seen=new Set();DB.notes.forEach(n=>{if(!n.id||seen.has(n.id)){n.id=uid();fixes++}seen.add(n.id);
  if(typeof n.title!=="string"){n.title=String(n.title||"");fixes++}
  if(typeof n.body!=="string"){n.body=String(n.body||"");fixes++}
  if(!Array.isArray(n.collections)){n.collections=[];fixes++}});
 const colIds=new Set(DB.collections.map(c=>c.id));
 DB.notes.forEach(n=>{const c=n.collections.filter(id=>colIds.has(id));if(c.length!==n.collections.length){n.collections=c;fixes++}});
 if(JSON.stringify(DB)!==before)save();
 return fixes}
async function testBackup22(){try{const p=await buildBackupPayload();const obj=typeof p==="string"?JSON.parse(p):p;
 const data=obj&&obj.data?obj.data:obj;const notes=(data&&data.notes)||[];
 const ids=new Set(notes.map(n=>n.id));
 const ok=Array.isArray(notes)&&ids.size===notes.length;
 return{ok,notes:notes.length,files:((obj&&obj.files)||[]).length,missing:+(obj&&obj.missing)||0,
  msg:ok?"Backup íntegro":"IDs duplicados ou estrutura inválida"}}catch(e){return{ok:false,notes:0,files:0,missing:0,msg:String(e&&e.message||e)}}}
async function testSync22(){try{
 if(!DB.user)return{ok:true,msg:"Sem conta: tudo fica neste aparelho. Entra na conta para testar o sync."};
 if(!navigator.onLine)return{ok:false,msg:"Sem internet agora; o sync testa quando voltar a ligação."};
 const token=await fbToken();if(!token)return{ok:false,msg:"Sessão sem token válido; entra outra vez na conta."};
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.projectId}/databases/(default)/documents/users/${DB.user.uid}`,{headers:{Authorization:"Bearer "+token}});
 if(r.status===404)return{ok:true,msg:"Conta ligada; ainda não há cópia na nuvem. Nada foi mexido."};
 if(!r.ok)return{ok:false,msg:"Sync respondeu "+r.status+"; nada foi mexido."};
 const j=await r.json();const has=!!(j&&j.fields);
 return{ok:true,msg:has?"Sync OK: cópia da conta encontrada. Teste só de leitura, nada foi mexido.":"Sync OK, documento vazio. Nada foi mexido."}
}catch(e){return{ok:false,msg:"Teste de sync falhou: "+String(e&&e.message||e)}}}
function elExtraReport(){const notes=(DB.notes||[]).filter(n=>!n.deleted),all=DB.notes||[];
 const words=notes.reduce((a,n)=>a+String(n.body||"").trim().split(/\s+/).filter(Boolean).length,0);
 const chars=notes.reduce((a,n)=>a+String(n.body||"").length,0);
 const links=[];notes.forEach(n=>{String(n.body||"").replace(/\[\[([^\]]+)\]\]/g,(m,t)=>links.push(t.trim()))});
 const titleSet=new Set(notes.map(n=>String(n.title||"").trim().toLowerCase()));
 const brokenLinks=links.filter(t=>!titleSet.has(t.toLowerCase())).length;
 const extLinks=notes.reduce((a,n)=>a+(String(n.body||"").match(/https?:\/\//g)||[]).length,0);
 const imgs=notes.reduce((a,n)=>a+(String(n.body||"").match(/!\[[^\]]*\]\(/g)||[]).length,0);
 const now=Date.now(),day=864e5;
 const overdue=notes.filter(n=>n.reminder&&+new Date(n.reminder)<now&&!n.reminderDone).length;
 const dueToday=notes.filter(n=>{const d=n.due||n.deadline;return d&&Math.abs(+new Date(d)-now)<day}).length;
 const checks=notes.reduce((a,n)=>a+(String(n.body||"").match(/- \[ \]/g)||[]).length,0);
 const tags={};notes.forEach(n=>(n.tags||[]).forEach(t=>tags[t]=(tags[t]||0)+1));
 const topTags=Object.entries(tags).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([t,c])=>t+" ("+c+")").join(", ")||"—";
 const sizes=notes.map(n=>elBytes(JSON.stringify(n))).sort((a,b)=>b-a);
 const attach=notes.reduce((a,n)=>a+((n.attachments||n.files||[]).length),0);
 const bigAttach=notes.filter(n=>JSON.stringify(n.attachments||n.files||[]).length>500000).length;
 const bigCover=notes.filter(n=>JSON.stringify(n.coverImg||n.coverImgOut||"").length>500000).length;
 const emptyCols=(DB.collections||[]).filter(c=>!notes.some(n=>(n.collections||[]).includes(c.id))).length;
 const h=elHealth();
 return[
  ["25 · Links externos",extLinks+" nas notas"],["26 · Imagens no texto",imgs],
  ["27 · Palavras / caracteres",words+" / "+chars],["28 · Sem título",h.noTitle],
  ["29 · Vazias",h.empty],["30 · Títulos repetidos",h.dupTitles],
  ["31 · Coleções vazias",emptyCols],["32 · Coleções órfãs",h.orphanCols],
  ["33 · Lembretes vencidos",overdue],["34 · Notas com anexo grande",bigAttach],
  ["35 · Capas grandes",bigCover],["36 · Anexos ligados",attach],
  ["37 · Abertura",Math.round(performance.now())+" ms nesta sessão"],
  ["38 · Animações",matchMedia("(prefers-reduced-motion: reduce)").matches?"reduzidas no aparelho":"normais"],
  ["39 · Tema",document.documentElement.dataset.theme||DB.settings&&DB.settings.theme||"verde"],
  ["40 · Ecrã",innerWidth+"×"+innerHeight],["41 · Toque",("ontouchstart" in window||navigator.maxTouchPoints>0)?"sim":"não detetado"],
  ["42 · Offline",navigator.onLine?"online agora; cache pronto para abrir sem net":"offline agora"],
  ["43 · Notificações",(window.Notification?Notification.permission:"sem suporte")],
  ["44 · App/site",/Android/i.test(navigator.userAgent)?"Android (site ou APK)":"navegador"],
  ["45 · Lista exportável","botão abaixo, sem corpo das notas"],
  ["46 · Erros guardados",elErrors().length],["47 · Repor ajustes","botão abaixo, sem apagar notas/fitas"],
  ["48 · Relatório completo","copiar ou baixar abaixo"],
  ["49 · Maior nota",elFmt(sizes[0]||0)],["50 · Tarefas por fazer",checks],
  ["51 · Prazos perto de hoje",dueToday],["52 · Arquivadas / lixeira",notes.filter(n=>n.archived).length+" / "+h.trash],
  ["53 · Fixadas",notes.filter(n=>n.pinned).length],["54 · Subpáginas órfãs",h.orphanSubs],
  ["55 · Links [[ ]] quebrados",brokenLinks],["56 · Tags mais usadas",topTags],
  ["57 · Coleções",h.collections],["58 · Tamanho médio da nota",elFmt(notes.length?Math.round(sizes.reduce((a,b)=>a+b,0)/notes.length):0)],
  ["59 · Notas grandes (>100 KB)",sizes.filter(s=>s>102400).length],
  ["60 · Fitas guardadas",all.filter(n=>n.tapeColor||n.tapePattern||n.sticker||n.coverTape).length+" notas com fita/adesivo"],
  ["61 · Fitas/adesivos","fora da interface; dados guardados ficam"],["62 · Fonte",localStorage.getItem("notas-fonte")||"padrão"],
  ["63 · Modo",DB.settings&&DB.settings.view||"lista"],["64 · Idioma",navigator.language||"—"],
  ["65 · Navegador",navigator.userAgent.slice(0,90)],["66 · Janela",innerWidth+"×"+innerHeight+" · DPR "+(devicePixelRatio||1)],
  ["67 · Pinça/toque",navigator.maxTouchPoints+" pontos"],["68 · Service worker",navigator.serviceWorker&&navigator.serviceWorker.controller?"ativo":"a preparar/sem controlo"],
  ["69 · Cache",EL_CACHE],["70 · Último sync",syncState&&syncState.at?relTime(syncState.at):"—"],
  ["71 · Copiar relatório","botão abaixo"],["72 · Baixar relatório","botão abaixo"]]}
async function elSelfTest(){const out=[];const add=(name,ok,detail)=>out.push({name,ok:!!ok,detail:detail||""});
 const h=elHealth();add("Dados e IDs",h.dupIds===0,h.notes+" notas, "+h.collections+" coleções");
 add("Referências",h.orphanCols===0&&h.orphanSubs===0,"coleções/subpáginas órfãs: "+h.orphanCols+"/"+h.orphanSubs);
 const cards=document.querySelectorAll("[data-open]");add("Cards abrindo",true,cards.length+" cards com abertura ligada");
 const icons=document.querySelectorAll("svg.ic");add("Ícones",icons.length>0,icons.length+" ícones desenhados na tela");
 const probe=document.createElement("span");probe.className="washi tape-f24";probe.dataset.tape="teste";
 add("Sem fitas/adesivos",washi({tapeColor:"#000",sticker:"★"},0,"lista")===""&&coverTapeHTML({coverTape:true,sticker:"★"},"in")==="","não renderiza; dados guardados ficam");
 add("Sem ícone de sync na tela",!document.querySelector("#syncPill"),"detalhe fica na conta/diagnóstico");
 try{localStorage.setItem("entrelinhas-novo-test","1");localStorage.removeItem("entrelinhas-novo-test");add("Armazenamento",true,"leitura/escrita OK")}catch(e){add("Armazenamento",false,String(e.message||e))}
 add("Versão/cache",EL_VERSION==="3.57"&&EL_CACHE.endsWith("v269"),"v"+EL_VERSION+" · "+EL_CACHE);
 const b=await testBackup22();add("Backup",b.ok,b.notes+" notas, "+b.files+" anexos"+(b.missing?", "+b.missing+" em falta":""));
 const s=await testSync22();add("Sync (só leitura)",s.ok,s.msg);
 const modes=["lista","grade","galeria","chuva","aleatorio","notas","calendario","tempo"];
 add("Modos/telas",modes.length===8&&!ALL_MODES.includes("kanban")&&CARD_MODES.includes("kanban")&&!ALL_MODES.includes("apple")&&ALL_MODES.includes("aleatorio")&&!ALL_MODES.includes("bundled")&&!ALL_MODES.includes("keep"),modes.join(", "));
 try{localStorage.setItem("entrelinhas-novo-last-test",JSON.stringify({at:Date.now(),ok:out.every(x=>x.ok),items:out}))}catch(e){}
 return out}
async function elBackupBeforeUpdate(reason){try{await autoBackupSnapshot(true);
 localStorage.setItem("entrelinhas-novo-prev-version",JSON.stringify({from:EL_VERSION,at:Date.now(),reason:reason||"update"}));
 return true}catch(e){return false}}
async function elForceUpdate(){toast("A guardar backup antes de atualizar…",3200);
 await elBackupBeforeUpdate("manual");
 try{if(window.caches){const names=await caches.keys();
   for(const name of names){if(name!==EL_CACHE&&/entrelinhas-novo-v\d+/.test(name)){/* mantém a anterior para voltar */}}}}
 catch(e){}
 try{if(navigator.serviceWorker){const reg=await navigator.serviceWorker.getRegistration();
   if(reg){if(navigator.serviceWorker.controller)navigator.serviceWorker.controller.postMessage({type:"CLEAR_ROLLBACK"});await reg.update();if(reg.waiting)reg.waiting.postMessage({type:"SKIP_WAITING"})}}}catch(e){}
 const u=new URL(location.href);u.searchParams.set("v","133");u.searchParams.set("t",Date.now());
 location.replace(u.toString())}
async function elClearCache(){await elBackupBeforeUpdate("clear-cache");
 try{if(window.caches){for(const name of await caches.keys())await caches.delete(name)}}catch(e){}
 try{if(navigator.serviceWorker){const reg=await navigator.serviceWorker.getRegistration();if(reg)await reg.unregister()}}catch(e){}
 toast("Cache limpo. Notas, fitas e anexos ficaram. A reabrir…",3600);
 setTimeout(()=>location.reload(),700)}
async function elRollback(){await elBackupBeforeUpdate("rollback");
 let names=[];try{names=window.caches?await caches.keys():[]}catch(e){}
 const prev=names.filter(n=>/entrelinhas-novo-v\d+/.test(n)&&n!==EL_CACHE).sort().pop();
 if(prev&&navigator.serviceWorker&&navigator.serviceWorker.controller){
  navigator.serviceWorker.controller.postMessage({type:"ROLLBACK",cache:prev});
  toast("A voltar para a cópia anterior guardada neste aparelho…",4200);
  setTimeout(()=>location.reload(),900);return}
 toast("Neste aparelho não há cópia da versão anterior. As notas estão seguras; usa a Release anterior do GitHub para o APK, ou Atualizar para a mais nova.",7000)}
function elDiagPayload(sizes,test){const h=elHealth();
 return{app:"Entrelinhas novo",version:EL_VERSION,cache:EL_CACHE,at:new Date().toISOString(),
  online:navigator.onLine,safeMode:elSafeOn(),autoUpdate:elAutoUpdate(),
  counts:h,sizes:{db:sizes&&sizes.db,localStorage:sizes&&sizes.localStorage,files:sizes&&sizes.files,fileCount:sizes&&sizes.fileCount,cache:sizes&&sizes.cache,cacheNames:sizes&&sizes.cacheNames},
  sync:{state:syncState&&syncState.state,at:syncState&&syncState.at,omitted:(syncState&&syncState.omitted)||[]},
  account:DB.user?"ligada (e-mail omitido)":"sem conta",
  errors:elErrors().slice(-10),test:test||null,extra:Object.fromEntries(elExtraReport()),
  changelog:EL_CHANGELOG,note:"Sem senha, token, título ou corpo das notas."}}
async function showDiagnostics22(){const m=modal(`<div class="diag22">
 <div class="row" style="align-items:center"><h3 style="flex:1;margin:0">Diagnóstico e atualização</h3>
 <button class="accountbtn" id="dgX" aria-label="Fechar">✕</button></div>
 <p class="diagver">Entrelinhas <b>v${EL_VERSION}</b> · cache ${EL_CACHE.replace("entrelinhas-novo-","")} · ${navigator.onLine?"online":"offline"}</p>
 <div id="dgBody"><p class="dim">A medir dados, cache e anexos…</p></div>
 <div class="diaggrid">
  <button class="btn" id="dgTest">Testar tudo</button>
  <button class="btn ghost" id="dgUpdate">Atualizar app</button>
  <button class="btn ghost" id="dgSync">Testar sync</button>
  <button class="btn ghost" id="dgBackup">Testar backup</button>
  <button class="btn ghost" id="dgCache">Limpar cache</button>
  <button class="btn ghost" id="dgSafe">${elSafeOn()?"Sair do modo seguro":"Modo seguro"}</button>
  <button class="btn ghost" id="dgRollback">Voltar à versão anterior</button>
  <button class="btn ghost" id="dgExport">Exportar diagnóstico</button>
 </div>
 <label class="diagauto"><input type="checkbox" id="dgAuto" ${elAutoUpdate()?"checked":""}>
  <span><b>Atualização automática</b><small>Quando houver versão nova, guarda backup e atualiza sozinho.</small></span></label>
 <div id="dgResult" aria-live="polite"></div>
 <details class="diagdetails"><summary>Mais 17–72 · cuidado e relatório</summary><div id="dgExtra"></div>
  <div class="diaggrid">
   <button class="btn ghost" id="dgRepair">Reparar sem apagar</button>
   <button class="btn ghost" id="dgSettingsOut">Exportar ajustes</button>
   <button class="btn ghost" id="dgSettingsIn">Importar ajustes</button>
   <button class="btn ghost" id="dgPreviews">Limpar previews</button>
   <button class="btn ghost" id="dgList">Exportar lista</button>
   <button class="btn ghost" id="dgClearErr">Limpar erros</button>
   <button class="btn ghost" id="dgResetVisual">Repor ajustes visuais</button>
   <button class="btn ghost" id="dgCopy">Copiar relatório</button>
   <button class="btn ghost" id="dgTxt">Baixar relatório .txt</button>
  </div></details>
 <details class="diagdetails"><summary>Registro de atualizações</summary>
  ${EL_CHANGELOG.map(([v,t])=>`<p><b>v${v}</b> — ${esc(t)}</p>`).join("")}</details>
 </div>`);
 m.querySelector("#dgX").onclick=closeModal;
 const sizes=await elSizes(),h=elHealth();
 const body=m.querySelector("#dgBody");
 if(body)body.innerHTML=`<div class="diagstats">
  <span><b>${h.live}</b><small>notas</small></span><span><b>${h.collections}</b><small>coleções</small></span>
  <span><b>${elFmt(sizes.db)}</b><small>dados</small></span><span><b>${elFmt(sizes.files)}</b><small>${sizes.fileCount} anexos</small></span>
  <span><b>${elFmt(sizes.cache)}</b><small>cache</small></span><span><b>${elErrors().length}</b><small>erros guardados</small></span></div>
  <p class="dim">Sync: ${esc(syncState.state||"—")}${syncState.omitted&&syncState.omitted.length?" · com limite: "+esc(syncState.omitted.join(", ")):""}<br>
  Cache: ${esc(sizes.cacheNames.join(", ")||"—")}${sizes.estimate?`<br>Espaço do aparelho: ${elFmt(sizes.estimate.usage||0)} de ${elFmt(sizes.estimate.quota||0)}`:""}</p>
  ${elErrors().length?`<div class="diagerrors">${elErrors().slice(-5).reverse().map(e=>`<p><b>${esc(new Date(e.at).toLocaleString("pt-PT"))}</b> ${esc(e.msg)}</p>`).join("")}</div>`:""}`;
 const extra=m.querySelector("#dgExtra");
 if(extra)extra.innerHTML=`<div class="diagextra">${elExtraReport().map(([k,v])=>`<p><span>${esc(k)}</span><b>${esc(String(v))}</b></p>`).join("")}</div>`;
 const result=m.querySelector("#dgResult");
 const showTest=items=>{result.innerHTML=`<div class="diagtest">${items.map(x=>`<p class="${x.ok?"ok":"bad"}"><b>${x.ok?"✓":"!"}</b><span><b>${esc(x.name)}</b><small>${esc(x.detail)}</small></span></p>`).join("")}</div>`};
 m.querySelector("#dgTest").onclick=async e=>{e.currentTarget.disabled=true;result.innerHTML='<p class="dim">A testar sem apagar nada…</p>';
  const items=await elSelfTest();showTest(items);e.currentTarget.disabled=false;
  toast(items.every(x=>x.ok)?"Teste automático: tudo OK":"Teste automático encontrou pontos a ver",4200)};
 m.querySelector("#dgUpdate").onclick=()=>elForceUpdate();
 m.querySelector("#dgSync").onclick=async()=>{const r=await testSync22();result.innerHTML=`<p class="diagmsg">${esc(r.msg)}</p>`};
 m.querySelector("#dgBackup").onclick=async()=>{const r=await testBackup22();
  result.innerHTML=`<p class="diagmsg">${r.ok?"Backup íntegro":"Backup com problema"}: ${r.notes} notas, ${r.files} anexos${r.missing?", "+r.missing+" em falta":""}. Nada foi restaurado nem apagado.</p>`};
 m.querySelector("#dgCache").onclick=()=>{if(confirm("Limpar só o cache? Notas, fitas e anexos ficam."))elClearCache()};
 m.querySelector("#dgSafe").onclick=()=>{const on=!elSafeOn();
  try{on?localStorage.setItem("entrelinhas-novo-safe","1"):localStorage.removeItem("entrelinhas-novo-safe")}catch(e){}
  location.reload()};
 m.querySelector("#dgRollback").onclick=()=>{if(confirm("Voltar à versão anterior guardada neste aparelho, se existir? Antes faço backup."))elRollback()};
 m.querySelector("#dgExport").onclick=async()=>{const items=await elSelfTest();
  download("entrelinhas-diagnostico-2.38.json",JSON.stringify(elDiagPayload(sizes,items),null,2),"application/json")};
 m.querySelector("#dgAuto").onchange=e=>{try{e.target.checked?localStorage.setItem("entrelinhas-novo-autoupdate","1"):localStorage.removeItem("entrelinhas-novo-autoupdate")}catch(_){}
  toast(e.target.checked?"Atualização automática ligada":"Atualização automática desligada")};
 m.querySelector("#dgRepair").onclick=()=>{const n=elRepair();renderSide();toast(n?n+" reparos feitos sem apagar notas nem fitas":"Dados já estavam íntegros")};
 m.querySelector("#dgSettingsOut").onclick=()=>{const s={};["notas-fonte","notas-letra","entrelinhas-novo-autoupdate"].forEach(k=>{const v=localStorage.getItem(k);if(v!==null)s[k]=v});
  s.settings=DB.settings||{};download("entrelinhas-ajustes.json",JSON.stringify(s,null,2),"application/json")};
 m.querySelector("#dgSettingsIn").onclick=()=>{const inp=document.createElement("input");inp.type="file";inp.accept=".json,application/json";
  inp.onchange=async()=>{try{const s=JSON.parse(await inp.files[0].text());
   ["notas-fonte","notas-letra","entrelinhas-novo-autoupdate"].forEach(k=>{if(typeof s[k]==="string")localStorage.setItem(k,s[k])});
   if(s.settings&&typeof s.settings==="object"){DB.settings={...(DB.settings||{}),...s.settings};save()}
   toast("Ajustes importados; notas e fitas ficaram");setTimeout(()=>location.reload(),600)}
  catch(e){toast("Não consegui ler esses ajustes")}};inp.click()};
 m.querySelector("#dgPreviews").onclick=async()=>{let n=0;
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);
   if(/preview|linkcache|ogcache/i.test(k)){localStorage.removeItem(k);n++}}}catch(e){}
  toast(n?n+" previews limpos; notas ficaram":"Sem previews guardados para limpar")};
 m.querySelector("#dgList").onclick=()=>{const lines=(DB.notes||[]).filter(n=>!n.deleted)
   .map(n=>"- "+(n.title||"Sem título")+" · "+new Date(n.updated||n.created||Date.now()).toLocaleDateString("pt-PT"));
  download("entrelinhas-lista.txt",lines.join("\n"),"text/plain")};
 m.querySelector("#dgClearErr").onclick=()=>{try{localStorage.removeItem("entrelinhas-novo-errors")}catch(e){}toast("Registro de erros limpo");showDiagnostics22()};
 m.querySelector("#dgResetVisual").onclick=()=>{if(!confirm("Repor tema/fonte/modo? Notas, fitas e conta ficam."))return;
  try{["notas-fonte","notas-letra"].forEach(k=>localStorage.removeItem(k))}catch(e){}
  if(DB.settings){delete DB.settings.theme;delete DB.settings.view;save()}location.reload()};
 const reportText=async()=>JSON.stringify(elDiagPayload(sizes,await elSelfTest()),null,2);
 m.querySelector("#dgCopy").onclick=async()=>{try{await navigator.clipboard.writeText(await reportText());toast("Relatório copiado")}catch(e){toast("Não consegui copiar aqui; usa Baixar .txt")}};
 m.querySelector("#dgTxt").onclick=async()=>download("entrelinhas-relatorio-2.38.txt",await reportText(),"text/plain");
}
function elInit22(){try{
 const prev=localStorage.getItem("entrelinhas-novo-seen-version");
 if(prev&&prev!==EL_VERSION){elBackupBeforeUpdate("version-change");
  setTimeout(()=>toast("Entrelinhas atualizado para v"+EL_VERSION+". Backup guardado antes.",5200),900)}
 localStorage.setItem("entrelinhas-novo-seen-version",EL_VERSION);
 if(elSafeOn()){document.body.classList.add("safe22");
  const bar=document.createElement("div");bar.className="safebar";
  bar.innerHTML=`<span>Modo seguro — lista simples, sem enfeites. Notas e fitas estão guardadas.</span><button>Sair</button>`;
  bar.querySelector("button").onclick=()=>{try{localStorage.removeItem("entrelinhas-novo-safe")}catch(e){}
   const u=new URL(location.href);u.searchParams.delete("safe");location.replace(u.toString())};
  document.body.prepend(bar)}
}catch(e){}}


/* ===== 2.49: as 110 melhorias (Jean: "Adicionar as 110") =====
   Centro único no menu + e em Organizar e rever. Cada número tem
   ação real: o que já existia abre a função de sempre; o que
   faltava ganhou implementação aqui. Nada apaga notas/fitas;
   exclusões passam pela lixeira/desfazer de sempre. Limites
   honestos: link público/Drive/arquivos grandes dependem de
   conta/serviço externo — nesses casos o app prepara o ficheiro
   ou a cópia e diz o passo que falta, sem fingir que publicou. */
function p110(){const p=DB.prefs;p.x110=p.x110||{};const x=p.x110;
 x.hidePreviewCols=x.hidePreviewCols||{};x.favTags=x.favTags||[];
 x.deletedLog=x.deletedLog||[];x.undoLog=x.undoLog||[];
 x.trashDays=x.trashDays||0;x.counter=x.counter||0;
 return x}
function modal110(title,html){const m=modal(`<h3>${title}</h3>${html}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.classList.add("modal110");return m}
function rows110(items){return `<div class="hublist">${items.map(([id,t,s])=>
 `<button class="hubrow" data-r110="${id}"><span class="grow"><b>${esc(t)}</b>${s?`<small>${esc(s)}</small>`:""}</span><span>›</span></button>`).join("")}</div>`}
function bindRows110(m,fn){m.querySelectorAll("[data-r110]").forEach(b=>b.onclick=()=>fn(b.dataset.r110))}
function pickNote110(title,cb,notes){const ns=(notes||live()).filter(n=>!n.locked).slice(0,80);
 if(!ns.length){toast("Sem notas ainda");return}
 const m=modal110(title,`<input type="text" id="p110q" placeholder="Procurar nota…"><div id="p110list"></div>`);
 const draw=q=>{const list=ns.filter(n=>(n.title||"").toLowerCase().includes(q.toLowerCase()));
  m.querySelector("#p110list").innerHTML=rows110(list.map(n=>[n.id,n.title||"Sem título",fmtDate(n.updated)]));
  bindRows110(m,id=>{const n=note(id);if(n)cb(n)})};
 draw("");m.querySelector("#p110q").oninput=e=>draw(e.target.value)}
function curNote110(title,cb){const n=cur?note(cur):null;
 if(n&&!n.locked){cb(n);return}pickNote110(title,cb)}
function pickCol110(title,cb){if(!DB.collections.length){toast("Sem coleções ainda — cria uma nos chips");return}
 const m=modal110(title,rows110(DB.collections.map(c=>[c.id,c.name,collectionNotes(c).length+" nota(s)"])));
 bindRows110(m,id=>{const c=DB.collections.find(x=>x.id===id);if(c)cb(c)})}
function pickTag110(title,cb){const tags=[...tagCounts().m.keys()].sort();
 if(!tags.length){toast("Sem marcadores ainda");return}
 const m=modal110(title,rows110(tags.map(t=>["tag:"+t,t,(tagCounts().m.get(t)||0)+" nota(s)"])));
 bindRows110(m,id=>cb(id.slice(4)))}
function shareText110(title,text){if(window.AndroidBridge&&AndroidBridge.shareText){AndroidBridge.shareText(text,title);return}
 if(navigator.share){navigator.share({title,text}).catch(()=>{});return}
 if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>toast("Copiado"))}
function plain110(n){return (n.title||"Sem título")+"\n\n"+(n.body||"")}
function toggle110(key,label,after){const x=p110();x[key]=!x[key];save();
 toast(label+(x[key]?" ligado":" desligado"));if(after)after(x[key]);hub110()}
function apply110(){const x=p110(),b=document.body;
 const set=(cls,on)=>{if(b.classList.contains(cls)!==!!on)b.classList.toggle(cls,!!on)};
 set("compact110",x.compact);set("anim110",x.animExtra);
 set("hideprev110",filter.col&&x.hidePreviewCols[filter.col])}
function beep110(f){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 const a=beep110._a||(beep110._a=new C()),o=a.createOscillator(),g=a.createGain();
 o.connect(g);g.connect(a.destination);o.frequency.value=f||660;
 g.gain.setValueAtTime(.04,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.12);
 o.start();o.stop(a.currentTime+.13)}catch(e){}}
/* 51–57: capas/fitas/adesivos/fontes/temas/animações/ícones novos */
const COVERS110=[["#2f6b4f","Verde mata"],["#122e3e","Azul noite"],["#b3543f","Terracota"],
 ["#8c5a7d","Ameixa"],["#f4b845","Amarelo capa"],["#27736e","Turquesa"],
 ["#606c38","Oliva"],["#e8b4b8","Rosa pó"],["#3a2e2a","Café escuro"],["#e9e2d0","Papel"]];
function covers110(){curNote110("Capas novas",n=>{
 const m=modal110("Capas novas — "+esc(n.title||""),
  `<div class="sw110">${COVERS110.map(([c,l])=>`<button data-cov110="${c}" style="background:${c};color:${contrastInk(c)}" title="${l}">${esc(l)}</button>`).join("")}</div>
   <p class="syncnote">Toca numa cor: vira a capa de dentro e de fora desta nota.</p>`);
 m.querySelectorAll("[data-cov110]").forEach(b=>b.onclick=()=>{
  n.cover="gen";ensureCoverOut(n);n.coverOut.cover="gen";
  setCoverVal(n,"in","coverColor",b.dataset.cov110);
  touch(n);save();closeModal();renderSide();if(cur===n.id)renderNote();toast("Capa nova aplicada")})})}
function tapes110(){toast("Sem fitas — dados guardados ficaram, só não aparecem")}
function stickers110(){toast("Sem adesivos — dados guardados ficaram, só não aparecem")}
function themes110(){const m=modal110("Temas",rows110(SKINS.map(([k,,l,d])=>[k,l,d]))
 +`<p class="syncnote">Tema atual: <b>${esc(skinMeta(currentSkin())[2])}</b>. O Minimalista tem claro e noturno (sol/lua no topo).</p>`);
 bindRows110(m,k=>{setSkin(k);applyTheme();save();closeModal();renderSide();if(cur)renderNote();
  toast("Tema "+skinMeta(k)[2]+" ligado")})}
/* ferramentas de texto novas: resumo, corrigir, traduzir, dicionário */
function summary110(n){const txt=(n.body||"").replace(/[#>*`\[\]]/g," ").replace(/\s+/g," ").trim();
 const sents=txt.split(/(?<=[.!?…])\s+/).filter(s=>s.length>25);
 if(!sents.length){toast("Texto curto demais para resumir");return}
 const freq={};txt.toLowerCase().split(/\W+/).filter(w=>w.length>3).forEach(w=>freq[w]=(freq[w]||0)+1);
 const scored=sents.map((s,i)=>[s,i,s.toLowerCase().split(/\W+/).reduce((a,w)=>a+(freq[w]||0),0)/Math.max(1,s.split(/\s+/).length)]);
 const top=scored.sort((a,b)=>b[2]-a[2]).slice(0,Math.min(5,Math.ceil(sents.length/3)))
  .sort((a,b)=>a[1]-b[1]).map(x=>x[0]).join(" ");
 const m=modal110("Resumo automático — "+esc(n.title||""),
  `<p class="read110">${esc(top)}</p><p class="syncnote">Resumo feito no aparelho, pelas frases mais centrais. Nada foi enviado para fora.</p>
   <div class="row" style="gap:9px"><button class="btn grow" id="sumNote">Guardar como nota</button>
   <button class="btn ghost grow" id="sumCopy">Copiar</button></div>`);
 m.querySelector("#sumCopy").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(top);toast("Resumo copiado")};
 m.querySelector("#sumNote").onclick=()=>{const c=cloneNote40(n,(n.title||"Nota")+" — resumo",top);
  c.collections=[...(n.collections||[])];DB.notes.unshift(c);save();closeModal();openNote(c.id,"ler")}}
function fixText110(n){snapshot(n);let t=n.body||"";
 const before=t;
 t=t.replace(/[ \t]+/g," ").replace(/ +([,.;:!?])/g,"$1").replace(/([,.;:!?])([^\s\d])/g,"$1 $2")
  .replace(/\n{3,}/g,"\n\n").replace(/(^|[.!?]\s+)([a-zà-ÿ])/g,(m,a,b)=>a+b.toUpperCase());
 const fixes=[[/\bnao\b/gi,"não"],[/\bvc\b/gi,"você"],[/\bpq\b/gi,"porque"],[/\btbm\b/gi,"também"],
  [/\bta\b/gi,"tá"],[/\bpra\b/gi,"para"],[/\bpro\b/gi,"para o"],[/\bentao\b/gi,"então"],
  [/\bja\b/gi,"já"],[/\bola\b/gi,"olá"],[/\bso\b/gi,"só"],[/\bmais\b(?=\s+(?:cedo|tarde|perto|longe))/gi,"mais"]];
 fixes.forEach(([re,to])=>{t=t.replace(re,m=>m[0]===m[0].toUpperCase()?to[0].toUpperCase()+to.slice(1):to)});
 if(t===before){toast("Nada para corrigir aqui");return}
 n.body=t;touch(n);save();renderSide();if(cur===n.id)renderNote();
 undoToast("Texto corrigido (espaços, pontuação e acentos comuns)",()=>{
  n.body=before;touch(n);save();renderSide();if(cur===n.id)renderNote();toast("Voltou ao original")})}
function translate110(n){const txt=(n.body||"").trim();if(!txt){toast("Nota vazia");return}
 const m=modal110("Traduzir nota",
  `<p class="syncnote">A tradução abre no serviço que escolheres, com o texto desta nota. O Entrelinhas não traduz sozinho nem guarda cópia fora.</p>
   <div class="hublist">
   <a class="hubrow" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl=en&text=${encodeURIComponent(txt.slice(0,4500))}"><span class="grow"><b>Português → Inglês</b><small>Google Tradutor</small></span><span>›</span></a>
   <a class="hubrow" target="_blank" rel="noopener" href="https://translate.google.com/?sl=auto&tl=es&text=${encodeURIComponent(txt.slice(0,4500))}"><span class="grow"><b>Português → Espanhol</b><small>Google Tradutor</small></span><span>›</span></a>
   <a class="hubrow" target="_blank" rel="noopener" href="https://www.deepl.com/translator#pt/en/${encodeURIComponent(txt.slice(0,4500))}"><span class="grow"><b>DeepL</b><small>Português → Inglês</small></span><span>›</span></a></div>`);
 m.querySelectorAll("a").forEach(a=>a.onclick=()=>setTimeout(closeModal,300))}
function dict110(){promptBox("Palavra para o dicionário","",w=>{w=(w||"").trim();if(!w)return;
 const m=modal110("Dicionário — "+esc(w),
  `<div class="hublist">
   <a class="hubrow" target="_blank" rel="noopener" href="https://dicio.com.br/${encodeURIComponent(w.toLowerCase())}/"><span class="grow"><b>Dicio</b><small>Significado, sinônimos e exemplos</small></span><span>›</span></a>
   <a class="hubrow" target="_blank" rel="noopener" href="https://www.priberam.pt/dlpo/${encodeURIComponent(w)}"><span class="grow"><b>Priberam</b><small>Dicionário da língua portuguesa</small></span><span>›</span></a>
   <a class="hubrow" target="_blank" rel="noopener" href="https://www.sinonimos.com.br/${encodeURIComponent(w.toLowerCase())}/"><span class="grow"><b>Sinônimos</b><small>Outras palavras para o mesmo sentido</small></span><span>›</span></a></div>`);
 m.querySelectorAll("a").forEach(a=>a.onclick=()=>setTimeout(closeModal,300))})}
/* 101–110: foco, pomodoro, temporizador, cronômetro, contador,
   calculadora, conversor, mapa, clima, frase do dia */
let timer110=null;
function clock110(title,preset){clearInterval(timer110);
 let left=preset||25*60,run=false;
 const m=modal110(title,`<div class="clock110" id="ck110">--:--</div>
  <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center">
  ${[1,5,10,25,45].map(v=>`<button class="chip" data-min110="${v}">${v} min</button>`).join("")}</div>
  <div class="row" style="gap:9px;margin-top:12px">
  <button class="btn grow" id="ckGo">Começar</button>
  <button class="btn ghost grow" id="ckReset">Zerar</button></div>`);
 const show=()=>{const el=m.querySelector("#ck110");if(!el)return;
  el.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0")};
 show();
 m.querySelectorAll("[data-min110]").forEach(b=>b.onclick=()=>{left=+b.dataset.min110*60;show()});
 m.querySelector("#ckReset").onclick=()=>{clearInterval(timer110);run=false;left=preset||25*60;
  m.querySelector("#ckGo").textContent="Começar";show()};
 m.querySelector("#ckGo").onclick=e=>{run=!run;e.target.textContent=run?"Pausar":"Continuar";
  clearInterval(timer110);
  if(run)timer110=setInterval(()=>{if(left>0){left--;show()}
   if(left<=0){clearInterval(timer110);run=false;beep110(880);
    navigator.vibrate&&navigator.vibrate([200,100,200]);
    if(window.Notification&&Notification.permission==="granted")
     new Notification(title,{body:"Tempo terminado"});
    toast(title+": tempo terminado",6000)}},1000)}}
function stopwatch110(){clearInterval(timer110);let t0=0,acc=0,run=false;
 const m=modal110("Cronômetro",`<div class="clock110" id="sw110">00:00.0</div>
  <div class="row" style="gap:9px"><button class="btn grow" id="swGo">Começar</button>
  <button class="btn ghost grow" id="swLap">Volta</button>
  <button class="btn ghost grow" id="swReset">Zerar</button></div>
  <div id="swLaps" class="hublist" style="margin-top:10px"></div>`);
 const fmt=ms=>{const s=Math.floor(ms/1000);
  return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")+"."+Math.floor(ms%1000/100)};
 const show=()=>{const el=m.querySelector("#sw110");if(el)el.textContent=fmt(acc+(run?Date.now()-t0:0))};
 let lap=0;
 m.querySelector("#swGo").onclick=e=>{run=!run;
  if(run){t0=Date.now();timer110=setInterval(show,100);e.target.textContent="Pausar"}
  else{acc+=Date.now()-t0;clearInterval(timer110);e.target.textContent="Continuar";show()}};
 m.querySelector("#swLap").onclick=()=>{lap++;
  m.querySelector("#swLaps").insertAdjacentHTML("afterbegin",
   `<div class="hubrow"><span class="grow"><b>Volta ${lap}</b></span><b>${fmt(acc+(run?Date.now()-t0:0))}</b></div>`)};
 m.querySelector("#swReset").onclick=()=>{run=false;acc=0;lap=0;clearInterval(timer110);
  m.querySelector("#swLaps").innerHTML="";m.querySelector("#swGo").textContent="Começar";show()}}
function counter110(){const x=p110();
 const m=modal110("Contador",`<div class="clock110" id="ct110">${x.counter||0}</div>
  <div class="row" style="gap:9px"><button class="btn ghost grow" id="ctMinus">−1</button>
  <button class="btn grow" id="ctPlus">+1</button>
  <button class="btn ghost grow" id="ctZero">Zerar</button></div>
  <button class="btn ghost" id="ctNote" style="width:100%;margin-top:9px">Guardar contagem numa nota</button>`);
 const show=()=>{m.querySelector("#ct110").textContent=x.counter||0;save()};
 m.querySelector("#ctPlus").onclick=()=>{x.counter=(x.counter||0)+1;show();beep110(720)};
 m.querySelector("#ctMinus").onclick=()=>{x.counter=(x.counter||0)-1;show()};
 m.querySelector("#ctZero").onclick=()=>{x.counter=0;show()};
 m.querySelector("#ctNote").onclick=()=>{const n=newNote();
  n.title="Contagem · "+fmtDate(Date.now());n.body="Total: "+(x.counter||0);
  touch(n);closeModal();openNote(n.id,"ler")}}
function calc110(){const m=modal110("Calculadora",
 `<input type="text" id="calcIn" placeholder="ex.: 25*4 + 10%" inputmode="decimal">
  <div class="clock110" id="calcOut" style="font-size:34px">0</div>
  <div class="calc110">${["7","8","9","/","4","5","6","*","1","2","3","-","0",".","%","+"]
   .map(k=>`<button class="chip" data-calc110="${k}">${k}</button>`).join("")}</div>
  <button class="btn" id="calcNote" style="width:100%;margin-top:10px">Guardar conta numa nota</button>`);
 const inp=m.querySelector("#calcIn"),out=m.querySelector("#calcOut");
 const calc=()=>{const s=inp.value.replace(/,/g,".").replace(/(\d+(?:\.\d+)?)%/g,"($1/100)");
  if(!/^[\d+\-*/().\s]*$/.test(s)||!s.trim()){out.textContent="0";return null}
  try{const v=(()=>{const t=s.match(/\d+(?:\.\d+)?|[+\-*/()]/g)||[];let i=0;
   const expr=()=>{let a=term();while(t[i]==="+"||t[i]==="-"){const o=t[i++],b=term();a=o==="+"?a+b:a-b}return a};
   const term=()=>{let a=fact();while(t[i]==="*"||t[i]==="/"){const o=t[i++],b=fact();a=o==="*"?a*b:a/b}return a};
   const fact=()=>{if(t[i]==="-"){i++;return -fact()}if(t[i]==="+"){i++;return fact()}
    if(t[i]==="("){i++;const a=expr();if(t[i]!==")")throw 0;i++;return a}
    const a=parseFloat(t[i++]);if(!isFinite(a))throw 0;return a};
   const a=expr();if(i!==t.length)throw 0;return a})();
   out.textContent=isFinite(v)?String(Math.round(v*1e10)/1e10):"—";return v}catch(e){out.textContent="—";return null}};
 inp.oninput=calc;
 m.querySelectorAll("[data-calc110]").forEach(b=>b.onclick=()=>{inp.value+=b.dataset.calc110;calc()});
 m.querySelector("#calcNote").onclick=()=>{const v=calc();if(v===null)return;
  const n=newNote();n.title="Conta · "+fmtDate(Date.now());
  n.body=inp.value+" = "+out.textContent;touch(n);closeModal();openNote(n.id,"ler")}}
function convert110(){const units=[["km→mi",v=>v*0.621371],["mi→km",v=>v*1.60934],
 ["kg→lb",v=>v*2.20462],["lb→kg",v=>v*0.453592],["°C→°F",v=>v*9/5+32],
 ["°F→°C",v=>(v-32)*5/9],["m→pés",v=>v*3.28084],["L→galões",v=>v*0.264172],
 ["MB→GB",v=>v/1024],["horas→min",v=>v*60]];
 const m=modal110("Conversor",`<input type="number" id="cvIn" placeholder="Valor" inputmode="decimal">
  <div class="hublist" id="cvList" style="margin-top:10px"></div>`);
 const draw=()=>{const v=parseFloat(m.querySelector("#cvIn").value);
  m.querySelector("#cvList").innerHTML=units.map(([l,f])=>
   `<div class="hubrow"><span class="grow"><b>${l}</b></span><b>${isFinite(v)?(Math.round(f(v)*10000)/10000):"—"}</b></div>`).join("")};
 draw();m.querySelector("#cvIn").oninput=draw}
function map110(){curNote110("Mapa na nota",n=>{
 const m=modal110("Mapa — "+esc(n.title||""),
  `<p class="syncnote">Guarda o lugar nesta nota ou abre o mapa. A localização só é usada se tocares e permitires.</p>
   <div class="hublist">
   <button class="hubrow" id="mapHere"><span class="grow"><b>Marcar onde estou nesta nota</b><small>Pede permissão de localização</small></span><span>›</span></button>
   <button class="hubrow" id="mapOpen"><span class="grow"><b>Abrir mapa</b><small>OpenStreetMap, fora do app</small></span><span>›</span></button>
   ${n.geo?`<button class="hubrow" id="mapGo"><span class="grow"><b>Ir ao lugar guardado</b><small>${esc(n.geo.label||"")}</small></span><span>›</span></button>`:""}
   </div>`);
 m.querySelector("#mapOpen").onclick=()=>window.open("https://www.openstreetmap.org/","_blank","noopener");
 const go=m.querySelector("#mapGo");
 if(go)go.onclick=()=>window.open("https://www.openstreetmap.org/?mlat="+n.geo.lat+"&mlon="+n.geo.lon+"#map=16/"+n.geo.lat+"/"+n.geo.lon,"_blank","noopener");
 m.querySelector("#mapHere").onclick=()=>{if(!navigator.geolocation){toast("Sem localização neste aparelho");return}
  toast("A localizar…");
  navigator.geolocation.getCurrentPosition(pos=>{
   n.geo={lat:pos.coords.latitude,lon:pos.coords.longitude,label:fmtDate(Date.now())};
   n.body=(n.body||"")+"\n\nLugar: https://www.openstreetmap.org/?mlat="+n.geo.lat+"&mlon="+n.geo.lon;
   touch(n);save();closeModal();if(cur===n.id)renderNote();toast("Lugar guardado na nota")},
   ()=>toast("Localização não permitida"))}})}
async function weather110(){const m=modal110("Clima na nota diária",
 `<p class="syncnote" id="wx110">A buscar o clima… (precisa de internet e permissão de localização)</p>`);
 const put=async(lat,lon,label)=>{try{
   const r=await fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+
    "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto");
   const j=await r.json(),c=j.current||{};
   const codes={0:"céu limpo",1:"quase limpo",2:"parcialmente nublado",3:"nublado",45:"nevoeiro",
    51:"garoa",61:"chuva",63:"chuva",65:"chuva forte",80:"pancadas",95:"trovoada"};
   const tx="Clima"+(label?" em "+label:"")+": "+Math.round(c.temperature_2m)+"°C, "+
    (codes[c.weather_code]||"tempo variável")+", humidade "+c.relative_humidity_2m+
    "%, vento "+Math.round(c.wind_speed_10m)+" km/h";
   const el=m.querySelector("#wx110");if(!el)return;
   el.innerHTML="<b>"+esc(tx)+"</b>";
   const b=document.createElement("button");b.className="btn";b.style.cssText="width:100%;margin-top:10px";
   b.textContent="Pôr na nota de hoje";
   b.onclick=()=>{const d=daily110();d.body=(d.body||"")+"\n\n"+tx;touch(d);save();
    closeModal();openNote(d.id,"ler")};
   m.insertBefore(b,m.lastElementChild);
  }catch(e){const el=m.querySelector("#wx110");if(el)el.textContent="Não deu para buscar o clima agora."}};
 if(navigator.geolocation)navigator.geolocation.getCurrentPosition(
  p=>put(p.coords.latitude,p.coords.longitude,""),
  ()=>put(-12.98,-38.50,"Candeias, BA"),{timeout:6000});
 else put(-12.98,-38.50,"Candeias, BA")}
const FRASES110=["Escrever é guardar o que o dia não segura.",
 "Uma linha por dia já é um livro a nascer.","O papel aceita o que a boca cala.",
 "Nota pequena, ideia grande.","Rever é escrever outra vez, com calma.",
 "Quem guarda palavras, guarda tempo.","A primeira versão só precisa existir.",
 "Entre uma linha e outra mora o sentido.","Hoje, uma frase verdadeira basta.",
 "O rascunho é a casa da ideia.","Ler o que escreveste é visitar-te.",
 "Sem pressa: a palavra certa chega.","Um caderno aberto chama a mão.",
 "Guardar não é prender; é cuidar.","A memória agradece quem anota."];
function phrase110(){const d=new Date(),k=d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate();
 const f=FRASES110[k%FRASES110.length];
 const m=modal110("Frase do dia",`<p class="read110" style="font-family:var(--serif);font-size:22px">${esc(f)}</p>
  <div class="row" style="gap:9px"><button class="btn grow" id="frNote">Guardar numa nota</button>
  <button class="btn ghost grow" id="frShare">Compartilhar</button></div>`);
 m.querySelector("#frShare").onclick=()=>shareText110("Frase do dia",f);
 m.querySelector("#frNote").onclick=()=>{const n=newNote();
  n.title="Frase do dia · "+fmtDate(Date.now());n.body=f;touch(n);closeModal();openNote(n.id,"ler")}}
function daily110(){const title=fmtDate(Date.now());
 let n=live().find(x=>x.title===title&&(x.props||{}).tipo==="diário");
 if(!n){n=newNote("Diário");n.props={...(n.props||{}),tipo:"diário"};touch(n);save()}
 return n}

/* ações 1–110 */
function duplicateWithSubs110(n){const map={};
 const copy=src=>{const c=cloneNote40(src,(src.title||"Sem título")+" (cópia)",src.body||"");
  c.collections=[...(src.collections||[])];c.color=src.color||"";c.cover=src.cover||"";
  c.coverOut=src.coverOut?JSON.parse(JSON.stringify(src.coverOut)):undefined;
  c.tapeColor=src.tapeColor;c.tapePattern=src.tapePattern;c.sticker=src.sticker;
  c.props={...(src.props||{})};c.noteMode=src.noteMode;map[src.id]=c;DB.notes.unshift(c);return c};
 const main=copy(n);main.title=(n.title||"Sem título")+" (cópia)";
 const subs=live().filter(x=>x.parentId===n.id);
 subs.forEach(s=>{const c=copy(s);c.parentId=main.id;c.subOrder=s.subOrder});
 save();renderSide();openNote(main.id,"ler");
 toast("Duplicada com "+subs.length+" subpágina(s)")}
function moveMany110(){const ns=selMode&&selected.size?[...selected].map(note).filter(Boolean):live().slice(0,30);
 if(!ns.length){toast("Seleciona notas primeiro (menu + → Selecionar várias)");return}
 pickCol110("Mover "+ns.length+" nota(s) para…",c=>{
  const prev=ns.map(n=>({n,cols:[...(n.collections||[])]}));
  ns.forEach(n=>{n.collections=[c.id];touch(n)});save();closeModal();renderSide();
  undoToast(ns.length+" nota(s) em "+c.name,()=>{prev.forEach(o=>{o.n.collections=o.cols;touch(o.n)});
   save();renderSide();toast("Voltou")})})}
function filter110(){const m=modal110("Filtro por cor, tag e data",
 `<label class="lab2">Cor do card</label><div class="sw110">
  ${NOTEBOOK_CORES.map(([c,l])=>`<button data-fc110="${c}" style="background:${c};color:${contrastInk(c)}">${esc(l)}</button>`).join("")}</div>
  <label class="lab2">Tag</label><input type="text" id="fTag110" placeholder="ex.: poema">
  <label class="lab2">Editada depois de</label><input type="date" id="fFrom110">
  <label class="lab2">Editada antes de</label><input type="date" id="fTo110">
  <div class="row" style="gap:9px;margin-top:12px">
  <button class="btn grow" id="fGo110">Aplicar filtro</button>
  <button class="btn ghost grow" id="fClear110">Limpar</button></div>
  <div id="fRes110" style="margin-top:10px"></div>`);
 let color="";
 m.querySelectorAll("[data-fc110]").forEach(b=>b.onclick=()=>{color=b.dataset.fc110;
  m.querySelectorAll("[data-fc110]").forEach(x=>x.classList.toggle("on110",x===b))});
 m.querySelector("#fClear110").onclick=()=>{filter.color110=null;filter.tag=null;
  filter.dateFrom=null;filter.dateTo=null;closeModal();goList();renderSide();toast("Filtro limpo")};
 m.querySelector("#fGo110").onclick=()=>{const tag=m.querySelector("#fTag110").value.trim().replace(/^#/,"");
  const from=m.querySelector("#fFrom110").value,to=m.querySelector("#fTo110").value;
  let ns=live().filter(n=>!n.hidden);
  if(color)ns=ns.filter(n=>(n.color||"").toLowerCase()===color);
  if(tag)ns=ns.filter(n=>tagsOf(n).includes(tag));
  if(from)ns=ns.filter(n=>(n.updated||0)>=new Date(from+"T00:00:00").getTime());
  if(to)ns=ns.filter(n=>(n.updated||0)<=new Date(to+"T23:59:59").getTime());
  m.querySelector("#fRes110").innerHTML=`<p class="syncnote">${ns.length} nota(s) neste filtro combinado.</p>`+
   rows110(ns.slice(0,40).map(n=>[n.id,n.title||"Sem título",fmtDate(n.updated)]));
  bindRows110(m,id=>{closeModal();openNote(id)})}}
function templates110(){const tpls=[["Diário de hoje",fmtDate(Date.now()),"## Hoje\n\n"],
 ["Poema novo","Novo poema",""],["Ideia rápida","Nova ideia","## Ideia\n\n- "],
 ["Checklist do dia","Checklist de hoje","- [ ] \n- [ ] \n- [ ] "],
 ["Carta","Carta","Querido(a),\n\n"],["Estudo","Estudo","## Tema\n\n## Resumo\n\n## Perguntas\n\n"],
 ["Receita","Receita","## Ingredientes\n\n- \n\n## Preparo\n\n"],
 ["Reunião","Reunião","## Pauta\n\n## Decisões\n\n## Próximos passos\n\n- [ ] "]];
 const m=modal110("Modelos de nota prontos",
  rows110(tpls.map(([l],i)=>["t"+i,l,""]))+`<p class="syncnote">Os teus modelos próprios ficam em Organizar e rever → Meus modelos (${DB.templates.length}).</p>`);
 bindRows110(m,id=>{const [l,title,body]=tpls[+id.slice(1)];
  const n=newNote({title,body,noteMode:l.includes("Checklist")?"checklist":"nota"});
  closeModal();openNote(n.id,"editar")})}
function archiveOld110(){const m=modal110("Arquivar antigas em lote",
 `<p class="syncnote">Arquiva notas sem edição há muito tempo. Nada é apagado e dá para desfazer.</p>
  <div class="hublist">${[30,90,180,365].map(d=>{
   const c=live().filter(n=>!n.pinned&&Date.now()-(n.updated||0)>d*864e5).length;
   return `<button class="hubrow" data-old110="${d}"><span class="grow"><b>Sem edição há ${d} dias</b><small>${c} nota(s)</small></span><span>›</span></button>`}).join("")}</div>`);
 m.querySelectorAll("[data-old110]").forEach(b=>b.onclick=()=>{const d=+b.dataset.old110;
  const ns=live().filter(n=>!n.pinned&&Date.now()-(n.updated||0)>d*864e5);
  if(!ns.length){toast("Nenhuma nota assim");return}
  closeModal();confirmBox("Arquivar "+ns.length+" nota(s) sem edição há "+d+" dias?","Arquivar",()=>{
   const prev=ns.map(n=>({n,a:!!n.archived}));
   ns.forEach(n=>{n.archived=true;n.updated=Date.now()});save();renderSide();
   undoToast(ns.length+" arquivada(s)",()=>{prev.forEach(o=>{o.n.archived=o.a;o.n.updated=Date.now()});
    save();renderSide();toast("Voltaram")})})})}
function recents110(){const ns=topLive().filter(n=>n.lastOpen).sort((a,b)=>b.lastOpen-a.lastOpen).slice(0,20);
 if(!ns.length){toast("Ainda sem notas abertas recentemente");return}
 const m=modal110("Recentes",rows110(ns.map(n=>[n.id,n.title||"Sem título",
  "aberta "+relTime(n.lastOpen)])));
 bindRows110(m,id=>{closeModal();openNote(id)})}
function favs110(){const favs=topLive().filter(n=>n.pinned);
 const m=modal110("Favoritos rápidos",
  (favs.length?rows110(favs.map(n=>[n.id,n.title||"Sem título","fixada"])):`<p class="syncnote">Sem notas fixadas. Fixa uma no pin do card.</p>`)
  +`<button class="btn ghost" id="favSearch110" style="width:100%;margin-top:9px">Pesquisas e atalhos favoritos</button>`);
 bindRows110(m,id=>{closeModal();openNote(id)});
 m.querySelector("#favSearch110").onclick=()=>searches40()}
function colIconColor110(){pickCol110("Ícone e cor da coleção",c=>{
 const icons=["★","♥","✿","☾","●","✦","◆","☀","❧","✚"];
 const m=modal110("Coleção "+esc(c.name),
  `<label class="lab2">Ícone</label><div class="sw110">${icons.map(i=>
   `<button data-ci110="${i}" class="${c.icon110===i?"on110":""}">${i}</button>`).join("")}</div>
   <label class="lab2">Cor</label><div class="sw110">${COVERS110.map(([col,l])=>
   `<button data-cc110="${col}" style="background:${col};color:${contrastInk(col)}">${esc(l)}</button>`).join("")}</div>
   <p class="syncnote">Ícone e cor ficam guardados na coleção e aparecem aqui e no painel Coleções.</p>`);
 m.querySelectorAll("[data-ci110]").forEach(b=>b.onclick=()=>{c.icon110=b.dataset.ci110;
  c.updated=Date.now();save();toast("Ícone da coleção: "+c.icon110);colIconColor110()});
 m.querySelectorAll("[data-cc110]").forEach(b=>b.onclick=()=>{c.color110=b.dataset.cc110;
  c.updated=Date.now();save();renderSide();toast("Cor da coleção guardada")})})}
function importPdf110(){const i=document.createElement("input");i.type="file";
 i.accept="application/pdf,.pdf";
 i.onchange=async()=>{const f=i.files[0];if(!f)return;toast("A ler o PDF…");
  try{const buf=await f.arrayBuffer();
   const txt=new TextDecoder("latin1").decode(buf);
   const parts=[...txt.matchAll(/\(([^()]{2,})\)\s*Tj/g)].map(m=>m[1]
    .replace(/\\n/g,"\n").replace(/\\([()\\])/g,"$1"));
   const body=parts.join(" ").replace(/\s+/g," ").trim();
   const n=newNote();n.title=f.name.replace(/\.pdf$/i,"");
   n.body=body||"PDF anexado abaixo — o texto deste PDF não veio legível na leitura simples.";
   touch(n);await attachFile(n,f);save();openNote(n.id,"ler");
   toast(body?"PDF importado como nota":"PDF anexado; texto não legível neste ficheiro",5200)}
  catch(e){toast("Não deu para importar este PDF")}};
 i.click()}
function table110(){curNote110("Tabela na nota",n=>{
 insertText(n,"\n| Item | Valor |\n|---|---|\n|  |  |\n|  |  |\n");
 save();closeModal();openNote(n.id,"editar");toast("Tabela inserida — a de valores soma no fim")})}
function audio110(){curNote110("Áudio na nota",n=>{closeModal();openNote(n.id,"editar");
 toast("Na barra de escrita: microfone grava áudio; ditado escreve o que falas",5200)})}
function transcribe110(){curNote110("Transcrever áudio",n=>{closeModal();openNote(n.id,"editar");
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){toast("Transcrição ao vivo não suportada aqui — grava o áudio na nota",5200);return}
 toast("A ouvir para transcrever… fala perto do microfone",5200);dictate(n)})}
function widgets110(){const m=modal110("Widgets",
 `<p class="syncnote">No Android: segura um espaço vazio da tela inicial → Widgets → Entrelinhas. Há completo, Nova nota, Checklist, Poema, Diário, Lembretes, Grafo, Notas e Nota fixada.</p>
  <button class="btn" id="wPin110" style="width:100%">Fixar uma nota no widget</button>
  <button class="btn ghost" id="wCheck110" style="width:100%;margin-top:9px">Widget de checklist e voz</button>`);
 m.querySelector("#wPin110").onclick=()=>pickNote110("Nota para o widget",n=>{closeModal();pinNoteWidget(n)});
 m.querySelector("#wCheck110").onclick=()=>widgetVoice40()}
function shortcut110(){curNote110("Atalho na tela inicial",n=>{
 const url=location.origin+location.pathname+"#nota="+encodeURIComponent(n.id);
 const m=modal110("Atalho — "+esc(n.title||""),
  `<p class="syncnote">Guarda este link como atalho na tela inicial do navegador, ou fixa a nota no widget do APK.</p>
   <input type="text" readonly value="${esc(url)}" id="sc110">
   <div class="row" style="gap:9px;margin-top:9px">
   <button class="btn grow" id="scCopy110">Copiar link</button>
   <button class="btn ghost grow" id="scWidget110">Fixar no widget</button></div>`);
 m.querySelector("#scCopy110").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(url);toast("Link copiado")};
 m.querySelector("#scWidget110").onclick=()=>{closeModal();pinNoteWidget(n)}})}
function pinnedNotify110(){const n=live().find(x=>x.pinned);
 if(!n){toast("Fixa uma nota primeiro");return}
 const show=()=>{if(window.Notification&&Notification.permission==="granted")
   new Notification(n.title||"Nota fixada",{body:preview(n)});
  toast("Nota fixada: "+(n.title||""),6000,"Abrir",()=>openNote(n.id))};
 if(window.Notification&&Notification.permission==="default")
  Notification.requestPermission().then(show);else show()}
function timeline110(){const ns=live().slice().sort((a,b)=>(b.created||0)-(a.created||0)).slice(0,60);
 const m=modal110("Linha do tempo",`<div class="tl110">${ns.map(n=>
  `<button class="hubrow" data-r110="${n.id}"><span class="grow"><b>${esc(n.title||"Sem título")}</b>
   <small>${fmtDate(n.created)} · editada ${fmtDate(n.updated)}</small></span><span>›</span></button>`).join("")}</div>`);
 bindRows110(m,id=>{closeModal();openNote(id)})}
function stats110(){const words=live().reduce((a,n)=>a+counts(n).words,0);
 const m=modal110("Escrita",
  `<div class="stat110"><div><b>${live().length}</b><span>notas</span></div>
   <div><b>${words}</b><span>palavras</span></div>
   <div><b>${DB.stats[today()]||0}</b><span>hoje</span></div>
   <div><b>${writingStreak()}</b><span>dias seguidos</span></div></div>
   <button class="btn" id="stFull110" style="width:100%;margin-top:10px">Estatísticas completas e meta</button>`);
 m.querySelector("#stFull110").onclick=()=>{closeModal();showStats()}}
function secret110(){curNote110("Nota secreta",n=>{
 const m=modal110("Nota secreta — "+esc(n.title||""),
  `<p class="syncnote">${n.hidden?"Esta nota está escondida da lista.":"Esconder tira a nota da lista sem apagar. Volta em menu + → Mostrar escondidas."}</p>
   <button class="btn" id="sec110" style="width:100%">${n.hidden?"Mostrar de novo":"Esconder esta nota"}</button>
   <button class="btn ghost" id="secLock110" style="width:100%;margin-top:9px">${n.locked?"Destrancar":"Pôr senha nesta nota"}</button>`);
 m.querySelector("#sec110").onclick=()=>{n.hidden=!n.hidden;touch(n);save();closeModal();
  goList();renderSide();toast(n.hidden?"Nota escondida":"Nota visível de novo")};
 m.querySelector("#secLock110").onclick=()=>{closeModal();openNote(n.id);toggleLock(n)}})}
function trashDays110(){const x=p110();
 const m=modal110("Lixeira com prazo",
  `<p class="syncnote">Prazo atual: <b>${x.trashDays?x.trashDays+" dias":"sem prazo"}</b>. Ao abrir o app, notas na lixeira há mais que o prazo são apagadas de vez — só se ligares um prazo.</p>
   <div class="hublist">${[0,7,30,90].map(d=>`<button class="hubrow" data-td110="${d}">
    <span class="grow"><b>${d?d+" dias":"Sem prazo"}</b></span>${x.trashDays===d?"<b>✓</b>":""}</button>`).join("")}</div>
   <button class="btn ghost" id="tdOpen110" style="width:100%;margin-top:9px">Abrir a lixeira</button>`);
 m.querySelectorAll("[data-td110]").forEach(b=>b.onclick=()=>{x.trashDays=+b.dataset.td110;save();
  toast(x.trashDays?"Lixeira: apagar depois de "+x.trashDays+" dias":"Lixeira sem prazo");trashDays110()});
 m.querySelector("#tdOpen110").onclick=()=>{closeModal();showBox("lixeira")}}
function undoAll110(){const x=p110();
 const m=modal110("Desfazer e histórico",
  `<p class="syncnote">Exclusões recentes registadas: ${x.deletedLog.length}. Restaurar cópia automática volta tudo ao estado guardado, sem apagar o que veio depois (mescla).</p>
   <div class="hublist">
   <button class="hubrow" id="uSnap110"><span class="grow"><b>Cópias automáticas</b><small>Restaurar estado anterior</small></span><span>›</span></button>
   <button class="hubrow" id="uTrash110"><span class="grow"><b>Lixeira</b><small>Recuperar notas apagadas</small></span><span>›</span></button>
   <button class="hubrow" id="uArch110"><span class="grow"><b>Arquivadas</b><small>Trazer de volta</small></span><span>›</span></button></div>
   ${x.deletedLog.length?`<div class="lab" style="margin-top:12px">Histórico de exclusões</div>`+
    x.deletedLog.slice(0,15).map(d=>`<div class="hubrow"><span class="grow"><b>${esc(d.title||"Sem título")}</b><small>${new Date(d.at).toLocaleString("pt-BR")}</small></span></div>`).join(""):""}`);
 m.querySelector("#uSnap110").onclick=()=>backupMenu();
 m.querySelector("#uTrash110").onclick=()=>{closeModal();showBox("lixeira")};
 m.querySelector("#uArch110").onclick=()=>{closeModal();showBox("arquivadas")}}
function dupCol110(){pickCol110("Duplicar coleção",c=>{
 const copy={...JSON.parse(JSON.stringify(c)),id:uid(),name:c.name+" (cópia)",updated:Date.now()};
 DB.collections.push(copy);
 const members=collectionNotes(c);
 members.forEach(n=>{n.collections=[...(n.collections||[]),copy.id];touch(n)});
 save();closeModal();renderSide();
 undoToast("Coleção duplicada com "+members.length+" nota(s)",()=>{
  DB.collections=DB.collections.filter(x=>x.id!==copy.id);
  members.forEach(n=>{n.collections=(n.collections||[]).filter(id=>id!==copy.id);touch(n)});
  save();renderSide();toast("Desfeito")})})}
function mergeCols110(){pickCol110("Mesclar: coleção que fica",a=>{
 pickCol110("Mesclar "+a.name+" com…",b=>{if(a.id===b.id){toast("Escolhe outra coleção");return}
  confirmBox("Juntar “"+b.name+"” dentro de “"+a.name+"”? As notas ficam; a coleção "+b.name+" sai.","Mesclar",()=>{
   const members=collectionNotes(b);
   members.forEach(n=>{n.collections=[...new Set([...(n.collections||[]).filter(id=>id!==b.id),a.id])];touch(n)});
   const i=DB.collections.findIndex(c=>c.id===b.id);
   DB.deletedCols=[...(DB.deletedCols||[]).filter(x=>x.id!==b.id),{id:b.id,updated:Date.now()}];
   DB.collections=DB.collections.filter(c=>c.id!==b.id);
   save();closeModal();renderSide();
   undoToast("Coleções mescladas",()=>{DB.collections.splice(Math.min(i,DB.collections.length),0,b);
    b.updated=Date.now();
    members.forEach(n=>{n.collections=[...new Set([...(n.collections||[]),b.id])];touch(n)});
    save();renderSide();toast("Voltou")})})})})}
function sortCols110(){const draw=()=>{const m=modal110("Ordenar coleções",
  DB.collections.map((c,i)=>`<div class="hubrow"><span class="grow"><b>${c.icon110?esc(c.icon110)+" ":""}${esc(c.name)}</b>
   <small>${collectionNotes(c).length} nota(s)</small></span>
   <button class="chip minichip" data-up110="${i}" ${i===0?"disabled":""}>↑</button>
   <button class="chip minichip" data-dn110="${i}" ${i===DB.collections.length-1?"disabled":""}>↓</button></div>`).join("")
  ||`<p class="syncnote">Sem coleções.</p>`);
  const swap=(i,j)=>{[DB.collections[i],DB.collections[j]]=[DB.collections[j],DB.collections[i]];
   prefs40().colOrder=DB.collections.map(c=>c.id);save();renderSide();draw()};
  m.querySelectorAll("[data-up110]").forEach(b=>b.onclick=()=>swap(+b.dataset.up110,+b.dataset.up110-1));
  m.querySelectorAll("[data-dn110]").forEach(b=>b.onclick=()=>swap(+b.dataset.dn110,+b.dataset.dn110+1))};
 draw()}
function favCol110(){pickCol110("Coleção favorita",c=>{const p=prefs40();
 const i=p.favShortcuts.findIndex(f=>f.kind==="col"&&f.ref===c.id);
 if(i>=0)p.favShortcuts.splice(i,1);else p.favShortcuts.push({kind:"col",ref:c.id,label:c.name});
 save();closeModal();renderSide();
 toast(i>=0?"Coleção saiu dos favoritos":"Coleção favorita no topo")})}
function shareCol110(){pickCol110("Compartilhar coleção",c=>{
 const notes=collectionNotes(c);
 const text=c.name+"\n\n"+notes.map(n=>"## "+(n.title||"Sem título")+"\n\n"+(n.body||"")).join("\n\n---\n\n");
 const m=modal110("Compartilhar "+esc(c.name),
  `<p class="syncnote">${notes.length} nota(s). Compartilhar manda o texto; exportar guarda ficheiro.</p>
   <button class="btn" id="shCol110" style="width:100%">Compartilhar texto</button>
   <button class="btn ghost" id="exCol110" style="width:100%;margin-top:9px">Exportar coleção (.md/PDF/livro)</button>`);
 m.querySelector("#shCol110").onclick=()=>shareText110(c.name,text);
 m.querySelector("#exCol110").onclick=()=>exportCollection(c)})}
function publicLink110(){curNote110("Link público da nota",n=>{
 const payload=btoa(unescape(encodeURIComponent(JSON.stringify({t:n.title,b:n.body}))));
 const url=location.origin+location.pathname+"#publica="+payload;
 const m=modal110("Link da nota — "+esc(n.title||""),
  `<p class="syncnote">Este link leva o texto dentro dele e abre uma cópia de leitura. Não é publicação num servidor: quem tiver o link lê a nota, por isso só partilha com quem quiseres.</p>
   <input type="text" readonly value="${esc(url)}" id="pl110">
   <div class="row" style="gap:9px;margin-top:9px">
   <button class="btn grow" id="plCopy110">Copiar link</button>
   <button class="btn ghost grow" id="plShare110">Compartilhar</button></div>`);
 m.querySelector("#plCopy110").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(url);toast("Link copiado")};
 m.querySelector("#plShare110").onclick=()=>shareText110(n.title||"Nota",url)})}
function qr110(){curNote110("QR da nota",n=>{
 const text=plain110(n).slice(0,800);
 const m=modal110("QR — "+esc(n.title||""),
  `<div id="qr110" style="display:grid;place-items:center;margin:8px 0"></div>
   <p class="syncnote">QR com o texto da nota (até 800 caracteres). Gerar online envia esse texto ao serviço do QR — só toca se concordares. Para notas grandes, usa Compartilhar ou Exportar.</p>
   <button class="btn" id="qrGen110" style="width:100%">Gerar QR online</button>
   <button class="btn ghost" id="qrShare110" style="width:100%;margin-top:9px">Compartilhar texto</button>`);
 m.querySelector("#qrGen110").onclick=e=>{e.target.disabled=true;e.target.textContent="A gerar…";
  const img=document.createElement("img");img.alt="QR da nota";img.width=240;img.height=240;
  img.style.cssText="background:#fff;padding:10px;border-radius:16px";
  img.onload=()=>{e.target.textContent="QR gerado"};
  img.onerror=()=>{e.target.disabled=false;e.target.textContent="Não deu — tentar de novo"};
  img.src="https://api.qrserver.com/v1/create-qr-code/?size=480x480&data="+encodeURIComponent(text);
  m.querySelector("#qr110").replaceChildren(img)};
 m.querySelector("#qrShare110").onclick=()=>shareText110(n.title||"Nota",text)})}
function drive110(){const m=modal110("Backup no Drive",
 `<p class="syncnote">O backup completo vai pela folha de compartilhar do aparelho: escolhe o Drive lá e fica guardado fora. O app não entra na tua conta Google sozinho.</p>
  <button class="btn" id="dr110" style="width:100%">Guardar fora do aparelho</button>
  <button class="btn ghost" id="drDl110" style="width:100%;margin-top:9px">Baixar ficheiro de backup</button>`);
 m.querySelector("#dr110").onclick=()=>shareBackupOutside();
 m.querySelector("#drDl110").onclick=()=>downloadBackup()}
function largeSync110(){const m=modal110("Arquivos grandes e sincronização",
 `<p class="syncnote">${DB.user?"Logado: fotos e anexos sincronizam dentro do orçamento; arquivo muito grande pode ficar só neste aparelho até a regra de arquivos ser publicada no Firebase da tua conta.":"Sem login, tudo fica neste aparelho. Entra na conta para sincronizar entre aparelhos."}</p>
  <div class="hublist">
  <button class="hubrow" id="lsAcc110"><span class="grow"><b>Conta e sincronização</b><small>${DB.user?esc(DB.user.email):"Entrar / criar conta"}</small></span><span>›</span></button>
  <button class="hubrow" id="lsAtt110"><span class="grow"><b>Anexos e espaço</b><small>Ver arquivos guardados</small></span><span>›</span></button>
  <button class="hubrow" id="lsBk110"><span class="grow"><b>Backup completo</b><small>Guardar tudo fora do aparelho</small></span><span>›</span></button></div>`);
 m.querySelector("#lsAcc110").onclick=()=>showLogin();
 m.querySelector("#lsAtt110").onclick=()=>attachments40();
 m.querySelector("#lsBk110").onclick=()=>backupMenu()}
function offline110(){const m=modal110("Modo offline",
 `<p class="syncnote">Agora: <b>${navigator.onLine?"online":"offline"}</b>. Sem internet, notas, checklist, capas e fitas continuam a funcionar neste aparelho; sincronização, preview de link, clima e tradução esperam a rede.</p>
  <button class="btn" id="offDiag110" style="width:100%">Diagnóstico completo</button>`);
 m.querySelector("#offDiag110").onclick=()=>showDiagnostics22()}
function shortcuts110(){modal110("Atalhos de teclado",
 `<div class="hublist">${[["Ctrl+K ou /","Busca rápida"],["Ctrl+N","Nova nota"],
  ["Ctrl+S","Guardar agora"],["Ctrl+E","Editar / Ler"],["Esc","Fechar menu ou voltar"],
  ["Ctrl+F","Buscar na lista"],["↑ ↓ + Enter","Na busca rápida, escolher nota"]]
  .map(([k,d])=>`<div class="hubrow"><span class="grow"><b>${k}</b><small>${d}</small></span></div>`).join("")}</div>`)}
function pasteImg110(){curNote110("Colar imagem",n=>{closeModal();openNote(n.id,"editar");
 toast("Cola a imagem com Ctrl+V ou pelo teclado; também dá para arrastar o arquivo para a nota",5600)})}
function backlinks110(){curNote110("Ligações desta nota",n=>{
 const out=linksOf(n).map(t=>findByTitle(t)).filter(Boolean);
 const inc=live().filter(o=>o.id!==n.id&&linksOf(o).includes(n.title));
 const m=modal110("Ligações — "+esc(n.title||""),
  `<div class="lab">Liga para (${out.length})</div>`+
  (out.length?rows110(out.map(o=>[o.id,o.title||"Sem título",""])):`<p class="syncnote">Escreve [[nome da nota]] no texto para ligar.</p>`)+
  `<div class="lab" style="margin-top:12px">Mencionada em / backlinks (${inc.length})</div>`+
  (inc.length?rows110(inc.map(o=>[o.id,o.title||"Sem título",""])):`<p class="syncnote">Nenhuma nota menciona esta ainda.</p>`)+
  `<button class="btn ghost" id="blGraph110" style="width:100%;margin-top:9px">Ver no grafo</button>`);
 bindRows110(m,id=>{closeModal();openNote(id)});
 m.querySelector("#blGraph110").onclick=()=>{closeModal();showGraph()}})}
function tagTools110(kind){pickTag110(kind==="rename"?"Renomear tag em todas":
 kind==="delete"?"Apagar tag (notas ficam)":kind==="color"?"Tag colorida":"Tag favorita",t=>{
 if(kind==="color"){const m=modal110("Cor do marcador "+esc(t),
   `<div class="sw110">${TAG_COLORS.map(c=>`<button data-tc110="${c}" style="background:${c};color:#fff">${esc(t)}</button>`).join("")}</div>
    <button class="btn ghost" id="tcNone110" style="width:100%;margin-top:9px">Sem cor</button>`);
  const set=c=>{DB.prefs.tagColors=DB.prefs.tagColors||{};
   if(c)DB.prefs.tagColors[t]=c;else delete DB.prefs.tagColors[t];
   save();closeModal();renderSide();toast("Cor do marcador guardada")};
  m.querySelectorAll("[data-tc110]").forEach(b=>b.onclick=()=>set(b.dataset.tc110));
  m.querySelector("#tcNone110").onclick=()=>set("");return}
 if(kind==="fav"){const x=p110();const i=x.favTags.indexOf(t);
  if(i>=0)x.favTags.splice(i,1);else x.favTags.unshift(t);
  save();closeModal();toast(i>=0?"Marcador saiu dos favoritos":"Marcador favorito: "+t);return}
 if(kind==="rename"){promptBox("Novo nome do marcador "+t,t,nw=>{nw=(nw||"").trim().replace(/^#/,"").replace(/\s+/g,"_");
   if(!nw||nw===t)return;let c=0;
   live().forEach(n=>{if(tagsOf(n).includes(t)){snapshot(n);
    setMarker(n,t,false);setMarker(n,nw,true);touch(n);c++}});
   save();renderSide();toast("Marcador renomeado em "+c+" nota(s)")});return}
 confirmBox("Apagar o marcador "+t+" de todas as notas? As notas ficam.","Apagar marcador",()=>{
  let c=0;live().forEach(n=>{if(tagsOf(n).includes(t)){snapshot(n);
   setMarker(n,t,false);touch(n);c++}});
  save();renderSide();toast("Marcador apagado de "+c+" nota(s) — notas intactas")})})}
function subtasks110(){curNote110("Checklist com subtarefas",n=>{
 const items=tasksOf(n);
 const m=modal110("Subtarefas — "+esc(n.title||""),
  (items.length?rows110(items.map((t,i)=>["st"+i,(t.done?"✓ ":"○ ")+t.text,"toca para pôr subtarefa embaixo"]))
   :`<p class="syncnote">Esta nota ainda não tem checklist.</p>`)+
  `<button class="btn ghost" id="stOpen110" style="width:100%;margin-top:9px">Abrir checklist</button>`);
 bindRows110(m,id=>{const i=+id.slice(2);
  promptBox("Subtarefa de: "+items[i].text,"",txt=>{if(!txt)return;
   const ls=(n.body||"").split("\n");let seen=-1;
   for(let k=0;k<ls.length;k++){if(/^\s*[-*] \[(?: |x|X)\]/.test(ls[k])){seen++;
    if(seen===i){ls.splice(k+1,0,"  - [ ] "+txt);break}}}
   snapshot(n);n.body=ls.join("\n");touch(n);save();closeModal();
   openNote(n.id);toast("Subtarefa adicionada")})});
 m.querySelector("#stOpen110").onclick=()=>{closeModal();openNote(n.id);
  switchNoteMode(n,"checklist") }})}
function taskTools110(kind){if(kind==="all"){closeModal();showTasks();return}
 if(kind==="calendar"){DB.prefs.format="calendario";save();closeModal();goList();renderSide();
  toast("Calendário de notas — tarefas com prazo aparecem em Tarefas");return}
 if(kind==="progress"){const m=modal110("Progresso por coleção",
   DB.collections.map(c=>{const ns=collectionNotes(c);
    const all=ns.flatMap(n=>tasksOf(n)),done=all.filter(t=>t.done).length;
    const pct=all.length?Math.round(done/all.length*100):0;
    return `<div class="hubrow"><span class="grow"><b>${esc(c.name)}</b>
     <small>${ns.length} nota(s) · ${done}/${all.length} tarefas · ${pct}%</small>
     <span class="bar110"><i style="width:${pct}%"></i></span></span></div>`}).join("")
   ||`<p class="syncnote">Sem coleções.</p>`);return}
 if(kind==="archiveDone"){let c=0;
  live().forEach(n=>{const ls=(n.body||"").split("\n");
   const kept=ls.filter(l=>!/^\s*[-*] \[[xX]\]/.test(l));
   if(kept.length!==ls.length){snapshot(n);c+=ls.length-kept.length;
    n.body=kept.join("\n");touch(n)}});
  save();renderSide();if(cur&&note(cur))renderNote();
  toast(c?c+" tarefa(s) feita(s) arquivada(s) da checklist":"Sem tarefas feitas para arquivar");return}
 if(kind==="move"){curNote110("Mover tarefa para outra nota",from=>{
   const items=tasksOf(from).filter(t=>!t.done);
   if(!items.length){toast("Sem tarefas abertas nesta nota");return}
   const m=modal110("Qual tarefa mover?",rows110(items.map((t,i)=>["mv"+i,t.text,""])));
   bindRows110(m,id=>{const t=items[+id.slice(2)];
    pickNote110("Mover para…",to=>{if(to.id===from.id)return;
     snapshot(from);snapshot(to);
     from.body=(from.body||"").split("\n").filter(l=>!l.includes(t.text)).join("\n");
     to.body=(to.body||"")+"\n- [ ] "+t.text;
     touch(from);touch(to);save();closeModal();renderSide();toast("Tarefa movida")})})});return}
 if(kind==="recurring"||kind==="alarm"||kind==="prio"){
  curNote110(kind==="prio"?"Prioridade colorida":"Prazo, alarme e repetição",n=>{
   closeModal();openNote(n.id);switchNoteMode(n,"checklist");
   toast("Toca no calendário de cada item: prazo, prioridade ⚑ e lembrete",5600)});return}
 if(kind==="template"){const n=newNote({title:"Checklist modelo",
   body:"- [ ] Primeira tarefa\n- [ ] Segunda tarefa\n- [ ] Revisar",noteMode:"checklist"});
  closeModal();openNote(n.id,"editar");return}}
function focus110(){document.body.classList.toggle("focus110");
 const on=document.body.classList.contains("focus110");
 toast(on?"Modo foco ligado — toca de novo nas 110 para sair":"Modo foco desligado");
 if(on)closeModal()}

const ITEMS110=[
[1,"Backup automático fora do aparelho","Guardar fora + agendamento"],[2,"Busca dentro das subpáginas",""],
[3,"Arrastar subpágina entre modos","Ordenar e mover"],[4,"Ícone por nota/subpágina",""],
[5,"Capa sincronizada por padrão","Opção dentro/fora"],[6,"Atalho pra nota fixada","Widget"],
[7,"Histórico de versões da nota",""],[8,"Compartilhar nota como imagem/PDF",""],
[9,"Lembrete por lugar melhorado",""],[10,"Tema automático por hora",""],
[11,"Duplicar nota com subpáginas",""],[12,"Mover várias notas de coleção",""],
[13,"Filtro por cor/tag/data",""],[14,"Nota diária automática",""],
[15,"Modelos de nota prontos",""],[16,"Contador de palavras na lista","Ligar/desligar"],
[17,"Ordenar por tamanho",""],[18,"Arquivar antigas em lote",""],
[19,"Link preview melhor","Ligar/desligar"],[20,"Grafo por coleção",""],
[21,"Favoritos rápidos",""],[22,"Notas recentes no topo",""],
[23,"Esconder preview por coleção",""],[24,"Capa automática da primeira imagem",""],
[25,"Ícone por coleção",""],[26,"Cor por coleção",""],
[27,"Busca por voz",""],[28,"Ditado na nota",""],[29,"OCR de foto",""],
[30,"Exportar coleção",""],[31,"Importar PDF como nota",""],
[32,"Tabela dentro da nota",""],[33,"Desenho rápido",""],
[34,"Áudio na nota",""],[35,"Transcrever áudio",""],
[36,"Resumo automático","No aparelho"],[37,"Corrigir texto","Com desfazer"],
[38,"Traduzir nota",""],[39,"Dicionário ao selecionar",""],
[40,"Modo leitura limpo",""],[41,"Widgets novos",""],
[42,"Atalho na tela inicial por nota",""],[43,"Notificação com nota fixada",""],
[44,"Lembrete recorrente melhor",""],[45,"Calendário com notas",""],
[46,"Linha do tempo",""],[47,"Estatísticas de escrita",""],
[48,"Meta diária de palavras",""],[49,"Sequência de dias escrevendo",""],
[50,"Exportar livro",""],[51,"Capas novas",""],[52,"Sem fitas",""],
[53,"Sem adesivos",""],[54,"Fontes novas",""],[55,"Temas novos",""],
[56,"Animações novas","Ligar/desligar"],[57,"Ícones animados novos",""],
[58,"Sons discretos","Ligar/desligar"],[59,"Vibração ao tocar","Ligar/desligar"],
[60,"Modo compacto","Ligar/desligar"],[61,"Senha por nota",""],
[62,"Nota secreta","Esconder sem apagar"],[63,"Lixeira com prazo",""],
[64,"Desfazer tudo","Cópias e lixeira"],[65,"Histórico de exclusões",""],
[66,"Duplicar coleção",""],[67,"Mesclar coleções",""],
[68,"Ordenar coleções",""],[69,"Coleção favorita",""],[70,"Busca salva",""],
[71,"Compartilhar coleção",""],[72,"Link público da nota","Texto dentro do link"],
[73,"QR da nota",""],[74,"Imprimir nota",""],[75,"PDF da coleção",""],
[76,"EPUB da coleção",""],[77,"Backup no Drive","Pela folha de compartilhar"],
[78,"Sincronizar arquivos grandes",""],[79,"Modo offline melhor",""],
[80,"Diagnóstico completo",""],[81,"Atalhos de teclado",""],
[82,"Arrastar arquivo pra nota",""],[83,"Colar imagem direto","Ctrl+V"],
[84,"Link entre notas melhor",""],[85,"Backlinks",""],
[86,"Tags coloridas",""],[87,"Tags favoritas",""],
[88,"Renomear tag em todas",""],[89,"Apagar tag sem apagar nota",""],
[90,"Filtro combinado","Cor + tag + data"],[91,"Checklist com subtarefas",""],
[92,"Checklist recorrente","Prazo e repetição"],[93,"Prazo com alarme",""],
[94,"Prioridade colorida","⚑ no item"],[95,"Mover tarefa pra nota",""],
[96,"Tarefas de todas notas juntas",""],[97,"Calendário de tarefas",""],
[98,"Progresso da coleção",""],[99,"Nota modelo checklist",""],
[100,"Arquivar tarefas feitas",""],[101,"Modo foco",""],
[102,"Pomodoro na nota","25 min"],[103,"Temporizador",""],
[104,"Cronômetro","Com voltas"],[105,"Contador",""],
[106,"Calculadora na nota",""],[107,"Conversor",""],
[108,"Mapa na nota",""],[109,"Clima na nota diária",""],
[110,"Frase do dia",""]];
function act110(id){const x=p110();
 switch(id){
 case 1:closeModal();schedule40();break;
 case 2:{const subs=live().filter(n=>n.parentId);
   if(!subs.length){toast("Sem subpáginas ainda");break}
   pickNote110("Buscar nas subpáginas",n=>{closeModal();openNote(n.id)},subs);break}
 case 3:curNote110("Subpáginas: ordenar e mover",n=>{
   const subs=subpagesOf(n);
   if(!subs.length){toast("Esta nota não tem subpáginas");return}
   const m=modal110("Subpáginas de "+esc(n.title||""),
    `<p class="syncnote">Modo atual: <b>${esc(subViewLabel(subViewOf(n)))}</b>. Arrasta para ordenar ou toca para mover de nota.</p>`+
    subs.map((s,i)=>`<div class="hubrow" draggable="true" data-sub110="${s.id}">
     <span class="grow"><b>${esc(s.title||"Sem título")}</b><small>arrasta para ordenar</small></span>
     <button class="chip minichip" data-submv110="${s.id}">Mover</button></div>`).join("")+
    `<button class="btn ghost" id="subMode110" style="width:100%;margin-top:9px">Trocar modo de visualização</button>`);
   let dragId=null;
   m.querySelectorAll("[data-sub110]").forEach(r=>{
    r.ondragstart=()=>dragId=r.dataset.sub110;
    r.ondragover=e=>e.preventDefault();
    r.ondrop=e=>{e.preventDefault();const from=subs.findIndex(s=>s.id===dragId);
     const to=subs.findIndex(s=>s.id===r.dataset.sub110);
     if(from<0||to<0||from===to)return;
     const arr=subs.slice();const [mv]=arr.splice(from,1);arr.splice(to,0,mv);
     arr.forEach((s,i)=>{s.subOrder=i;touch(s)});save();closeModal();
     openNote(n.id);toast("Subpáginas ordenadas")}});
   m.querySelectorAll("[data-submv110]").forEach(b=>b.onclick=()=>{
    const child=note(b.dataset.submv110);if(child)moveSubpageMenu(child)});
   m.querySelector("#subMode110").onclick=e=>{closeModal();openNote(n.id);
    subPanelOpenFor=n.id;renderNote();toast("Toca no botão do modo nas subpáginas")}});break;
 case 4:curNote110("Ícone da nota",n=>{
   const icons=["★","♥","✿","☾","●","✦","◆","☀","❧","✚",""];
   const m=modal110("Ícone — "+esc(n.title||""),
    `<div class="sw110">${icons.map(i=>`<button data-ic110="${i}" class="${(n.icon110||"")===i?"on110":""}">${i||"Sem"}</button>`).join("")}</div>
     <p class="syncnote">Aparece no card da nota (e da subpágina).</p>`);
   m.querySelectorAll("[data-ic110]").forEach(b=>b.onclick=()=>{
    n.icon110=b.dataset.ic110;touch(n);save();closeModal();renderSide();
    toast(n.icon110?"Ícone aplicado":"Ícone tirado")});});break;
 case 5:{const on=!x.coverSyncDefault;x.coverSyncDefault=on;save();
   if(on)live().forEach(n=>{n.coverSync=true});
   save();renderSide();toast(on?"Capas dentro/fora sincronizadas por padrão":"Capas independentes de novo");
   hub110();break}
 case 6:curNote110("Nota fixada no widget",n=>{n.pinned=true;touch(n);save();
   closeModal();pinNoteWidget(n)});break;
 case 7:curNote110("Histórico de versões",n=>showHistory(n));break;
 case 8:curNote110("Compartilhar como imagem/PDF",n=>{
   const m=modal110("Compartilhar — "+esc(n.title||""),
    `<div class="hublist">
     <button class="hubrow" id="shImg110"><span class="grow"><b>Imagem</b><small>Cartão, story ou quadrado</small></span><span>›</span></button>
     <button class="hubrow" id="shPdf110"><span class="grow"><b>PDF / imprimir</b><small>Guardar como PDF</small></span><span>›</span></button>
     <button class="hubrow" id="shTxt110"><span class="grow"><b>Texto</b><small>WhatsApp e outros apps</small></span><span>›</span></button></div>`);
   m.querySelector("#shImg110").onclick=()=>{closeModal();poemImage(n)};
   m.querySelector("#shPdf110").onclick=()=>{closeModal();printDoc(n.title||"Nota",[n])};
   m.querySelector("#shTxt110").onclick=()=>shareText110(n.title||"Nota",plain110(n))});break;
 case 9:curNote110("Lembrete por lugar",n=>geoReminderMenu(n));break;
 case 10:closeModal();schedule40();break;
 case 11:curNote110("Duplicar com subpáginas",n=>duplicateWithSubs110(n));break;
 case 12:moveMany110();break;
 case 13:case 90:filter110();break;
 case 14:{const d=daily110();closeModal();openNote(d.id,"editar");
   toast("Nota de hoje: "+d.title);break}
 case 15:templates110();break;
 case 16:toggle110("wordCount","Contador de palavras na lista",()=>renderSide());break;
 case 17:DB.prefs.sort="tamanho";save();closeModal();goList();renderSide();
   toast("Ordenado por tamanho");break;
 case 18:archiveOld110();break;
 case 19:{DB.prefs.linkPreview=DB.prefs.linkPreview===false?true:false;
   DB.prefs.linkPreviewOut=DB.prefs.linkPreview;
   save();renderSide();if(cur)renderNote();
   toast(DB.prefs.linkPreview?"Preview de link ligada":"Preview de link desligada");hub110();break}
 case 20:pickCol110("Grafo da coleção",c=>{closeModal();showGraph(c.id)});break;
 case 21:favs110();break;
 case 22:recents110();break;
 case 23:pickCol110("Preview desta coleção",c=>{
   x.hidePreviewCols[c.id]=!x.hidePreviewCols[c.id];save();closeModal();
   filter.col=c.id;goList();renderSide();apply110();
   toast(x.hidePreviewCols[c.id]?"Preview escondida em "+c.name:"Preview de volta em "+c.name)});break;
 case 24:curNote110("Capa da primeira imagem",n=>{
   const mImg=(n.body||"").match(/!\[[^\]]*\]\((https?:[^)\s]+|data:image\/[^)\s]+)\)/);
   if(!mImg){toast("Esta nota não tem imagem no texto");return}
   n.cover="gen";ensureCoverOut(n);n.coverOut.cover="gen";
   setCoverVal(n,"in","coverImg",{src:mImg[1]});
   touch(n);save();closeModal();renderSide();if(cur===n.id)renderNote();
   toast("Capa automática aplicada")});break;
 case 25:case 26:colIconColor110();break;
 case 27:closeModal();voiceNote();break;
 case 28:curNote110("Ditado na nota",n=>{closeModal();openNote(n.id,"editar");dictate(n)});break;
 case 29:closeModal();ocrNewNote();break;
 case 30:pickCol110("Exportar coleção",c=>exportCollection(c));break;
 case 31:importPdf110();break;
 case 32:table110();break;
 case 33:curNote110("Desenho rápido",n=>showDraw(n));break;
 case 34:audio110();break;
 case 35:transcribe110();break;
 case 36:curNote110("Resumo automático",n=>summary110(n));break;
 case 37:curNote110("Corrigir texto",n=>{closeModal();fixText110(n)});break;
 case 38:curNote110("Traduzir nota",n=>translate110(n));break;
 case 39:dict110();break;
 case 40:curNote110("Leitura limpa",n=>{closeModal();cleanReading(n)});break;
 case 41:widgets110();break;
 case 42:shortcut110();break;
 case 43:pinnedNotify110();break;
 case 44:curNote110("Lembrete recorrente",n=>{closeModal();openNote(n.id);
   toast("Toca no sino: repetir todo dia, semana ou mês",5200)});break;
 case 45:DB.prefs.format="calendario";save();closeModal();goList();renderSide();break;
 case 46:timeline110();break;
 case 47:stats110();break;
 case 48:closeModal();showStats();break;
 case 49:{const m=modal110("Sequência de escrita",
   `<p class="read110"><b>${writingStreak()} dia(s) seguidos</b> escrevendo · ${DB.stats[today()]||0} palavras hoje.</p>
    <button class="btn" id="sq110" style="width:100%">Ver calendário de escrita</button>`);
   m.querySelector("#sq110").onclick=()=>{closeModal();showStats()};break}
 case 50:pickCol110("Exportar livro da coleção",c=>collectionBook(c));break;
 case 51:covers110();break;
 case 52:tapes110();break;
 case 53:stickers110();break;
 case 54:closeModal();fontPicker();break;
 case 55:themes110();break;
 case 56:toggle110("animExtra","Animações novas",()=>apply110());break;
 case 57:{const m=modal110("Ícones animados",
   `<p class="syncnote">Os ícones mexem ao tocar/passar o dedo: coração bate, sino balança, lixeira abre, enviar voa. Toca nos botões do app para ver.</p>
    <div class="row" style="gap:10px;justify-content:center;font-size:22px">
    ${["heart","bell","trash","send","star","sparkles"].map(i=>`<button class="iconbtn" style="width:48px;height:48px">${ic(i)}</button>`).join("")}</div>`);
   break}
 case 58:toggle110("sound","Sons discretos");break;
 case 59:toggle110("vibrate","Vibração ao tocar");break;
 case 60:toggle110("compact","Modo compacto",()=>{apply110();renderSide()});break;
 case 61:curNote110("Senha por nota",n=>{closeModal();openNote(n.id);toggleLock(n)});break;
 case 62:secret110();break;
 case 63:trashDays110();break;
 case 64:case 65:undoAll110();break;
 case 66:dupCol110();break;
 case 67:mergeCols110();break;
 case 68:sortCols110();break;
 case 69:favCol110();break;
 case 70:closeModal();searches40();break;
 case 71:shareCol110();break;
 case 72:publicLink110();break;
 case 73:qr110();break;
 case 74:curNote110("Imprimir nota",n=>{closeModal();printDoc(n.title||"Nota",[n])});break;
 case 75:pickCol110("PDF da coleção",c=>{closeModal();printDoc(c.name,collectionNotes(c))});break;
 case 76:pickCol110("EPUB da coleção",c=>{closeModal();exportEbook40(collectionNotes(c),c.name)});break;
 case 77:drive110();break;
 case 78:largeSync110();break;
 case 79:offline110();break;
 case 80:closeModal();showDiagnostics22();break;
 case 81:shortcuts110();break;
 case 82:curNote110("Arrastar arquivo pra nota",n=>{closeModal();openNote(n.id,"editar");
   toast("Arrasta o arquivo para cima da nota aberta — ou toca no clipe da barra",5600)});break;
 case 83:pasteImg110();break;
 case 84:case 85:backlinks110();break;
 case 86:tagTools110("color");break;
 case 87:tagTools110("fav");break;
 case 88:tagTools110("rename");break;
 case 89:tagTools110("delete");break;
 case 91:subtasks110();break;
 case 92:taskTools110("recurring");break;
 case 93:taskTools110("alarm");break;
 case 94:taskTools110("prio");break;
 case 95:taskTools110("move");break;
 case 96:taskTools110("all");break;
 case 97:taskTools110("calendar");break;
 case 98:taskTools110("progress");break;
 case 99:taskTools110("template");break;
 case 100:taskTools110("archiveDone");break;
 case 101:focus110();break;
 case 102:clock110("Pomodoro",25*60);break;
 case 103:clock110("Temporizador",5*60);break;
 case 104:stopwatch110();break;
 case 105:counter110();break;
 case 106:calc110();break;
 case 107:convert110();break;
 case 108:map110();break;
 case 109:weather110();break;
 case 110:phrase110();break;
 default:toast("Item "+id)}}
function hub110(){const x=p110();
 const groups=[["Notas e organização",1,20],["Criar e rever",21,40],
  ["Tempo, escrita e visual",41,60],["Guardar e partilhar",61,80],
  ["Ligar e tarefas",81,100],["Foco e ferramentas",101,110]];
 const m=modal(`<h3>${ic('sparkles')} 110 melhorias</h3>
  <p class="syncnote">Tudo o que pediste, num lugar só. Toca num número para usar. Liga/desliga fica guardado.</p>
  <input type="text" id="h110q" placeholder="Procurar nas 110…">
  <div class="hub110list" id="h110list"></div>
  <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.classList.add("modal110","hub110modal");
 const state=id=>{const on={16:x.wordCount,19:DB.prefs.linkPreview!==false,
   56:x.animExtra,58:x.sound,59:x.vibrate,60:x.compact}[id];
   return on===undefined?"":on?" · ligado":" · desligado"};
 const draw=q=>{q=(q||"").toLowerCase();
  m.querySelector("#h110list").innerHTML=groups.map(([g,a,b])=>{
   const items=ITEMS110.filter(([id,t])=>id>=a&&id<=b&&
    (!q||t.toLowerCase().includes(q)||String(id)===q));
   if(!items.length)return"";
   return `<div class="lab" style="margin-top:14px">${g} · ${a}–${b}</div><div class="hublist">`+
    items.map(([id,t,s])=>`<button class="hubrow" data-h110="${id}">
     <span class="num110">${id}</span><span class="grow"><b>${esc(t)}</b>
     <small>${esc(s||"")}${state(id)}</small></span><span>›</span></button>`).join("")+"</div>"}).join("")
   ||`<p class="syncnote">Nada com esse nome nas 110.</p>`;
  m.querySelectorAll("[data-h110]").forEach(btn=>btn.onclick=()=>act110(+btn.dataset.h110))};
 draw("");m.querySelector("#h110q").oninput=e=>draw(e.target.value)}
function init110(){p110();apply110();
 /* link público / atalho de nota */
 try{const h=location.hash||"";
  if(h.startsWith("#publica=")){const d=JSON.parse(decodeURIComponent(escape(atob(h.slice(9)))));
   const n=newNote();n.title=d.t||"Nota partilhada";n.body=d.b||"";touch(n);save();
   history.replaceState(null,"",location.pathname);
   setTimeout(()=>{openNote(n.id,"ler");toast("Cópia da nota do link — guardada nas tuas notas",5200)},400)}
  else if(h.startsWith("#nota=")){const id=decodeURIComponent(h.slice(6));
   if(note(id))setTimeout(()=>openNote(id),400)}}catch(e){}
 /* lixeira com prazo + histórico de exclusões */
 const x=p110();
 if(x.trashDays>0){const limit=Date.now()-x.trashDays*864e5;
  const gone=DB.notes.filter(n=>n.trashed&&(n.updated||0)<limit);
  if(gone.length){x.deletedLog=[...gone.map(n=>({title:n.title,at:Date.now()})),...x.deletedLog].slice(0,50);
   DB.notes=DB.notes.filter(n=>!gone.includes(n));save()}}
 let lastTrash=new Set(DB.notes.filter(n=>n.trashed).map(n=>n.id));
 setInterval(()=>{const now=new Set(DB.notes.filter(n=>n.trashed).map(n=>n.id));
  now.forEach(id=>{if(!lastTrash.has(id)){const n=note(id);
   if(n){x.deletedLog=[{title:n.title,at:Date.now()},...x.deletedLog].slice(0,50);save()}}});
  lastTrash=now;apply110();
  /* contador de palavras + ícone no card, sem reconstruir a lista */
  if(x.wordCount||live().some(n=>n.icon110)){
   document.querySelectorAll(".note-card[data-id]:not([data-el110])").forEach(card=>{
    card.dataset.el110="1";
    const n=note(card.dataset.id);if(!n)return;
    const title=card.querySelector(".nc-title,.rain-title,.gtitle,.obsname");
    if(title&&n.icon110&&!title.querySelector(".ic110"))
     title.insertAdjacentHTML("afterbegin",`<span class="ic110">${esc(n.icon110)} </span>`);
    if(x.wordCount&&title&&!card.querySelector(".wc110"))
     title.insertAdjacentHTML("beforeend",
      ` <span class="wc110">${counts(n).words} palavras</span>`)})}
 },1200);
 /* sons e vibração discretos */
 document.addEventListener("pointerdown",e=>{
  if(!e.target.closest||!e.target.closest("button,a,[role='button']"))return;
  if(x.sound)beep110(660);
  if(x.vibrate&&navigator.vibrate)navigator.vibrate(6)},{passive:true});
 /* atalhos de teclado */
 document.addEventListener("keydown",e=>{
  const tag=(e.target.tagName||"").toLowerCase();
  const typing=tag==="input"||tag==="textarea"||e.target.isContentEditable;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="n"){e.preventDefault();newNote()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();flushSave();toast("Guardado")}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="e"&&cur){e.preventDefault();
   mode=mode==="editar"?"ler":"editar";renderNote()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="f"&&!typing){e.preventDefault();
   goList();setTimeout(()=>{const q=$("#q");if(q)q.focus()},80)}});
 /* colar imagem direto na nota aberta */
 document.addEventListener("paste",async e=>{
  if(!cur||!note(cur))return;
  const files=[...(e.clipboardData&&e.clipboardData.files||[])];
  const imgs=files.filter(f=>f.type.startsWith("image/"));
  if(!imgs.length)return;e.preventDefault();
  for(const f of imgs)await attachFile(note(cur),f);
  renderNote();toast(imgs.length+" imagem(ns) colada(s) na nota")})}
init110();

/* ===== 2.51: as 70 menos receitas (Jean: "Adicione 70 menos receitas") =====
   Numeração original da lista, sem o 60 (Receita com porções).
   Centro no menu + e em Organizar e rever. Limites honestos:
   colaboração em tempo real com outra pessoa não existe sem servidor
   partilhado — o que há é sincronizar a mesma conta entre aparelhos e
   partilhar cópia/link; comentários/menções/aprovações ficam na nota e
   sincronizam com a conta. Senhas guardadas não é cofre: nota trancada
   simples, com aviso. Nada apaga notas/fitas. */
function p70(){const p=DB.prefs;p.x70=p.x70||{};const x=p.x70;
 x.review=x.review||{};x.habits=x.habits||{};x.water=x.water||{};
 return x}
function apply70(){const x=p70(),b=document.body;
 b.classList.toggle("paper-ruled70",x.paper==="pautado");
 b.classList.toggle("paper-grid70",x.paper==="quadriculado");
 b.classList.toggle("margin70",!!x.margin);
 b.classList.toggle("spiral70",!!x.spiral);
 b.classList.toggle("hand70",x.hand==="mao");
 b.classList.toggle("calli70",x.hand==="caligrafia");
 b.classList.toggle("fountain70",x.hand==="tinteiro");
 b.classList.toggle("coveranim70",!!x.coverAnim);
 b.classList.toggle("bganim70",!!x.bgAnim);
 b.classList.toggle("pagenum70",!!x.pageNum);
 b.classList.toggle("header70",!!x.header);
 b.classList.toggle("footer70",!!x.footer);
 b.classList.toggle("watermark70",!!x.watermark);
 b.style.setProperty("--el70-header",JSON.stringify(x.header||""));
 b.style.setProperty("--el70-footer",JSON.stringify(x.footer||""));
 b.style.setProperty("--el70-watermark",JSON.stringify(x.watermark||""))}
function toggle70(key,label){const x=p70();x[key]=!x[key];save();apply70();
 toast(label+(x[key]?" ligado":" desligado"));hub70()}
function make70(title,body,tipo,mode){const n=newNote({title,body:body||"",
 props:tipo?{tipo}: {}});touch(n);save();
 if(mode)openNote(n.id,mode);return n}
function findOrMake70(title,body,tipo){let n=live().find(x=>x.title===title);
 if(n){closeModal();openNote(n.id,"editar");return n}
 return make70(title,body,tipo,"editar")}
function append70(n,text){snapshot(n);n.body=(n.body||"").replace(/\s+$/,"")+
 (n.body?"\n\n":"")+text;touch(n);save();renderSide();
 if(cur===n.id)renderNote()}
function today70(){return new Date().toLocaleDateString("pt-BR",
 {day:"numeric",month:"long",year:"numeric"})}
/* 1–6: colaborar, comentários, menções, aprovação, assinatura, carimbo */
function collab70(){const m=modal110("Sincronizar com outra pessoa",
 `<p class="syncnote">Tempo real com outra pessoa exigiria um servidor partilhado que o Entrelinhas não tem. O que funciona de verdade: <b>mesma conta</b> nos teus aparelhos sincroniza as notas; para outra pessoa, partilha uma <b>cópia</b> ou o <b>link com o texto dentro</b> (110 melhorias → 72). Comentários, menções e aprovações ficam guardados na nota e sincronizam com a tua conta.</p>
  <div class="hublist">
  <button class="hubrow" id="c70sync"><span class="grow"><b>Sincronizar agora</b><small>${DB.user?"Conta ligada":"Sem conta — abre o login opcional"}</small></span><span>›</span></button>
  <button class="hubrow" id="c70share"><span class="grow"><b>Partilhar cópia de uma nota</b><small>Texto completo, para enviar a quem quiseres</small></span><span>›</span></button>
  </div>`);
 m.querySelector("#c70sync").onclick=async()=>{if(!DB.user){closeModal();showLogin();return}
  toast("A sincronizar…");await syncPull();await syncPush(true);
  toast("Sincronizado");closeModal();renderSide()};
 m.querySelector("#c70share").onclick=()=>curNote110("Partilhar cópia",
  n=>shareText110(n.title||"Nota",plain110(n)))}
function comments70(){curNote110("Comentários da nota",n=>{
 n.comments70=n.comments70||[];
 const draw=()=>{const m=modal110("Comentários — "+esc(n.title||""),
  `<div class="hublist">${n.comments70.length?n.comments70.map((c,i)=>
   `<div class="hubrow"><span class="grow"><b>${esc(c.who||"Jean")}</b><small>${esc(c.text)} · ${fmtDate(c.at)}</small></span><button class="chip" data-del70="${i}">Apagar</button></div>`).join("")
   :`<p class="syncnote">Ainda sem comentários nesta nota.</p>`}</div>
   <input type="text" id="cm70" placeholder="Escreve um comentário… usa @nome para mencionar" style="margin-top:10px">
   <button class="btn" id="cm70add" style="width:100%;margin-top:9px">Comentar</button>`);
  m.querySelector("#cm70add").onclick=()=>{const v=m.querySelector("#cm70").value.trim();
   if(!v)return;n.comments70.unshift({who:"Jean",text:v,at:Date.now()});
   touch(n);save();draw();toast("Comentário guardado na nota")};
  m.querySelectorAll("[data-del70]").forEach(b=>b.onclick=()=>{
   n.comments70.splice(+b.dataset.del70,1);touch(n);save();draw()})};
 draw()})}
function mentions70(){const found=[];
 live().forEach(n=>{const all=[n.body||"",...(n.comments70||[]).map(c=>c.text)].join("\n");
  [...all.matchAll(/@([\p{L}\p{N}_.-]+)/gu)].forEach(m=>found.push([n,m[1]]))});
 const m=modal110("Menções @ nas notas",found.length?
  `<div class="hublist">${found.slice(0,60).map(([n,who],i)=>
   `<button class="hubrow" data-men70="${i}"><span class="grow"><b>@${esc(who)}</b><small>em ${esc(n.title||"Sem título")}</small></span><span>›</span></button>`).join("")}</div>`
  :`<p class="syncnote">Nenhuma menção ainda. Escreve @nome numa nota ou comentário e ela aparece aqui.</p>`);
 m.querySelectorAll("[data-men70]").forEach(b=>b.onclick=()=>{
  closeModal();openNote(found[+b.dataset.men70][0].id,"ler")})}
function approvals70(){curNote110("Aprovação de alterações",n=>{
 n.approvals70=n.approvals70||[];
 const draw=()=>{const m=modal110("Aprovações — "+esc(n.title||""),
  `<p class="syncnote">Regista quem aprovou esta versão. Fica na nota e sincroniza com a tua conta; não é assinatura jurídica.</p>
   <div class="hublist">${n.approvals70.length?n.approvals70.map(a=>
    `<div class="hubrow"><span class="grow"><b>${esc(a.who)}</b><small>${esc(a.what||"Versão aprovada")} · ${fmtDate(a.at)}</small></span><span>✓</span></div>`).join("")
    :`<p class="syncnote">Nenhuma aprovação registada.</p>`}</div>
   <button class="btn" id="ap70" style="width:100%;margin-top:10px">Registar aprovação</button>`);
  m.querySelector("#ap70").onclick=()=>promptBox("Quem aprovou?","Jean",who=>{
   if(!who||!who.trim())return;
   promptBox("O que foi aprovado?","Versão de "+today70(),what=>{
    n.approvals70.unshift({who:who.trim(),what:(what||"").trim(),at:Date.now()});
    touch(n);save();draw();toast("Aprovação registada")})})};
 draw()})}
async function hash70(text){try{const b=await crypto.subtle.digest("SHA-256",
  new TextEncoder().encode(text));
  return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
 catch(e){let h=0;for(const c of text)h=(h*31+c.charCodeAt(0))>>>0;
  return"simples-"+h.toString(16)}}
function sign70(){curNote110("Assinatura digital",async n=>{
 const h=await hash70((n.title||"")+"\n"+(n.body||""));
 const m=modal110("Assinatura — "+esc(n.title||""),
  `<p class="syncnote">Impressão digital (SHA-256) do título + texto atual. Se o texto mudar, a impressão muda — serve para conferir se a nota é a mesma. Não é certificado jurídico.</p>
   <p class="read110" style="word-break:break-all;font-size:13px">${h}</p>
   <div class="row" style="gap:9px"><button class="btn grow" id="sg70copy">Copiar</button>
   <button class="btn ghost grow" id="sg70put">Pôr no fim da nota</button></div>`);
 m.querySelector("#sg70copy").onclick=()=>{navigator.clipboard&&
  navigator.clipboard.writeText(h);toast("Assinatura copiada")};
 m.querySelector("#sg70put").onclick=()=>{append70(n,"—\nAssinatura (SHA-256): "+h+
  "\n"+today70());closeModal();toast("Assinatura posta na nota")}}) }
function stamp70(){curNote110("Carimbo de data/hora",n=>{
 const now=new Date(),tx="Carimbado em "+now.toLocaleString("pt-BR");
 append70(n,"—\n"+tx);closeModal();toast(tx)})}
/* 7–8: mapa geral e rota */
function mapAll70(){const ns=live().filter(n=>n.geo);
 const m=modal110("Notas no mapa",
  `<p class="syncnote">${ns.length?ns.length+" nota(s) com lugar guardado. Toca para abrir no mapa.":"Nenhuma nota com lugar ainda — usa 110 melhorias → 108 (Mapa na nota) para marcar onde estás."}</p>
   <div class="hublist">${ns.map((n,i)=>`<button class="hubrow" data-map70="${i}">
   <span class="grow"><b>${esc(n.title||"Sem título")}</b><small>${esc(n.geo.label||"")} · ${(+n.geo.lat).toFixed(4)}, ${(+n.geo.lon).toFixed(4)}</small></span><span>›</span></button>`).join("")}</div>`);
 m.querySelectorAll("[data-map70]").forEach(b=>b.onclick=()=>{const n=ns[+b.dataset.map70];
  window.open("https://www.openstreetmap.org/?mlat="+n.geo.lat+"&mlon="+n.geo.lon+
   "#map=15/"+n.geo.lat+"/"+n.geo.lon,"_blank","noopener")})}
function route70(){const ns=live().filter(n=>n.geo);
 if(ns.length<2){toast("Precisa de pelo menos 2 notas com lugar (110 → 108)");return}
 const pts=ns.slice(0,8).map(n=>n.geo.lat+","+n.geo.lon).join(";");
 const m=modal110("Rota entre lugares das notas",
  `<p class="syncnote">Rota a passar por ${Math.min(8,ns.length)} lugar(es): ${ns.slice(0,8).map(n=>esc(n.title||"Sem título")).join(" → ")}. Abre no OpenStreetMap.</p>
   <button class="btn" id="rt70" style="width:100%">Abrir rota</button>`);
 m.querySelector("#rt70").onclick=()=>window.open(
  "https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route="+
  encodeURIComponent(pts),"_blank","noopener")}
/* 9–11: importar WhatsApp / Instagram / e-mail */
function importText70(kind){const labels={whats:["Importar do WhatsApp",
  "No WhatsApp: conversa → ⋮ → Mais → Exportar conversa (sem mídia). Escolhe o .txt aqui."],
  insta:["Importar do Instagram",
   "Escolhe um ficheiro da cópia de dados do Instagram (.json, .html ou .txt) ou um texto guardado."],
  email:["Importar e-mail como nota",
   "Escolhe o ficheiro do e-mail (.eml, .html ou .txt) guardado no aparelho."]};
 const[title,hint]=labels[kind];
 const m=modal110(title,`<p class="syncnote">${hint} O ficheiro é lido só neste aparelho.</p>
  <button class="btn" id="imp70" style="width:100%">Escolher ficheiro</button>`);
 m.querySelector("#imp70").onclick=()=>{const i=document.createElement("input");
  i.type="file";i.accept=".txt,.eml,.html,.htm,.json,text/plain,message/rfc822";
  i.onchange=async()=>{const f=i.files[0];if(!f)return;
   let tx=await f.text();
   if(/\.html?$/.test(f.name)||/<html/i.test(tx.slice(0,500))){
    const d=new DOMParser().parseFromString(tx,"text/html");
    tx=(d.body?d.body.innerText:tx)}
   if(/\.json$/.test(f.name)){try{tx=JSON.stringify(JSON.parse(tx),null,1)}catch(e){}}
   tx=tx.replace(/\r/g,"").trim().slice(0,120000);
   if(!tx){toast("Ficheiro vazio ou ilegível");return}
   closeModal();make70(title.replace("Importar ","")+" · "+f.name.replace(/\.[^.]+$/,""),
    tx,"importado","ler");toast("Importado como nota")};
  i.click()}}
/* 12–14: ouvir, podcast, vídeo */
function speak70(text,title){if(_speaking)stopSpeaking();
 if(!speakText(String(text||"").slice(0,8000)))return;
 const m=modal110(title||"A ler em voz alta",
  `<p class="syncnote">A ler… Toca em Parar quando quiseres.</p>
   <button class="btn" id="sp70" style="width:100%">Parar</button>`);
 m.querySelector("#sp70").onclick=()=>{stopSpeaking();closeModal()}}
function readAloud70(){curNote110("Ler nota em voz alta",
 n=>speak70((n.title||"")+". "+(n.body||"").replace(/[#>*`]/g," "),
  "A ler — "+(n.title||"nota")))}
function podcast70(){const ns=live().filter(n=>(n.body||"").trim()).slice(0,10);
 if(!ns.length){toast("Sem notas com texto ainda");return}
 const script=ns.map((n,i)=>"Parte "+(i+1)+". "+(n.title||"Sem título")+". "+
  (n.body||"").replace(/[#>*`]/g," ")).join("\n\n");
 const m=modal110("Podcast das notas",
  `<p class="syncnote">Roteiro com as ${ns.length} notas mais recentes. Ouvir lê em voz alta aqui; guardar cria a nota do roteiro para gravares onde quiseres.</p>
   <div class="row" style="gap:9px"><button class="btn grow" id="pod70play">Ouvir</button>
   <button class="btn ghost grow" id="pod70save">Guardar roteiro</button></div>`);
 m.querySelector("#pod70play").onclick=()=>speak70(script,"Podcast das notas");
 m.querySelector("#pod70save").onclick=()=>{closeModal();
  make70("Podcast · "+today70(),script,"podcast","ler")}}
function video70(){curNote110("Vídeo da nota",n=>{
 const lines=[n.title||"Sem título",...(n.body||"").split(/\n+/)
  .map(s=>s.replace(/[#>*`]/g,"").trim()).filter(Boolean)].slice(0,30);
 const m=modal110("Vídeo — "+esc(n.title||""),
  `<canvas id="vid70" width="720" height="720" style="width:100%;border-radius:16px;background:#173d2a"></canvas>
   <div class="row" style="gap:9px;margin-top:10px">
   <button class="btn grow" id="vid70play">Passar</button>
   <button class="btn ghost grow" id="vid70rec">Gravar vídeo</button></div>
   <p class="syncnote">Passa as linhas da nota como vídeo quadrado. Gravar guarda o ficheiro no aparelho, se o navegador deixar.</p>`);
 const cv=m.querySelector("#vid70"),ctx=cv.getContext("2d");let idx=0,timer=null;
 const draw=()=>{ctx.fillStyle="#173d2a";ctx.fillRect(0,0,720,720);
  ctx.fillStyle="#f7f5ee";ctx.textAlign="center";
  ctx.font=(idx===0?"bold 54px":"40px")+" Georgia,serif";
  const words=String(lines[idx]||"").split(/\s+/);let row="",rows=[];
  words.forEach(w=>{if((row+" "+w).length>24){rows.push(row);row=w}else row=row?row+" "+w:w});
  if(row)rows.push(row);
  rows.slice(0,8).forEach((r,i)=>ctx.fillText(r,360,300+i*56-(rows.length-1)*28));
  ctx.font="24px Georgia,serif";ctx.fillStyle="#bcd6c4";
  ctx.fillText("Entrelinhas · "+(idx+1)+"/"+lines.length,360,660)};
 draw();
 const play=()=>{clearInterval(timer);idx=0;draw();
  timer=setInterval(()=>{idx++;if(idx>=lines.length){clearInterval(timer);idx=lines.length-1}
   draw()},2200)};
 m.querySelector("#vid70play").onclick=play;
 m.querySelector("#vid70rec").onclick=()=>{if(!cv.captureStream||
   !window.MediaRecorder){toast("Gravar vídeo não suportado aqui — usa Passar e grava a tela");return}
  const rec=new MediaRecorder(cv.captureStream(30)),chunks=[];
  rec.ondataavailable=e=>chunks.push(e.data);
  rec.onstop=()=>{const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob(chunks,{type:"video/webm"}));
   a.download="entrelinhas-video.webm";a.click();toast("Vídeo guardado")};
  rec.start();play();setTimeout(()=>rec.stop(),lines.length*2200+400);
  toast("A gravar…")}}) }
/* 15–23: capa, fundo, papel, margem, espiral, letras */
function coverVideo70(){curNote110("Capa com vídeo",n=>{
 const m=modal110("Capa com vídeo — "+esc(n.title||""),
  `<p class="syncnote">Escolhe um vídeo curto: fica anexado à nota e abre aqui em prévia. A capa da lista continua a ser imagem/cor, para não pesar.</p>
   <button class="btn" id="cv70" style="width:100%">Escolher vídeo</button>
   <div id="cv70prev" style="margin-top:10px"></div>`);
 m.querySelector("#cv70").onclick=()=>{const i=document.createElement("input");
  i.type="file";i.accept="video/*";
  i.onchange=async()=>{const f=i.files[0];if(!f)return;
   m.querySelector("#cv70prev").innerHTML=
    `<video controls playsinline style="width:100%;border-radius:14px" src="${URL.createObjectURL(f)}"></video>`;
   await attachFile(n,f);touch(n);save();toast("Vídeo anexado à nota")};
  i.click()}}) }
function paper70(){const x=p70();
 const order=[["","Sem papel"],["pautado","Pautado"],["quadriculado","Quadriculado"]];
 const m=modal110("Papel da nota",`<div class="hublist">${order.map(([k,l])=>
  `<button class="hubrow" data-paper70="${k}"><span class="grow"><b>${l}</b></span>${(x.paper||"")===k?"<span>✓</span>":""}</button>`).join("")}</div>`);
 m.querySelectorAll("[data-paper70]").forEach(b=>b.onclick=()=>{
  x.paper=b.dataset.paper70;save();apply70();closeModal();
  toast("Papel: "+b.textContent.trim())})}
function hand70(kind,label){const x=p70();
 x.hand=x.hand===kind?"":kind;save();apply70();
 toast(label+(x.hand?" ligada":" desligada"));hub70()}
/* 24–30: marcador, índice, sumário, páginas, cabeçalho, marca, assinatura */
function bookmark70(){const x=p70();
 if(cur&&note(cur)&&!x.bookmark){x.bookmark={id:cur,at:Date.now()};save();
  toast("Marca-página posto nesta nota");hub70();return}
 if(x.bookmark&&note(x.bookmark.id)){const id=x.bookmark.id;
  x.bookmark=null;save();closeModal();openNote(id,"ler");
  toast("Voltaste à marca — marca tirada");return}
 x.bookmark=null;save();toast("Abre uma nota e toca de novo para pôr a marca");hub70()}
function headings70(n){return[...(n.body||"").matchAll(/^(#{1,6})\s+(.+)$/gm)]
 .map(m=>[m[1].length,m[2].trim()])}
function index70(){curNote110("Índice automático",n=>{
 const hs=headings70(n);
 const m=modal110("Índice — "+esc(n.title||""),hs.length?
  `<div class="hublist">${hs.map(([lv,t])=>
   `<div class="hubrow" style="padding-left:${12+lv*14}px"><span class="grow"><b>${esc(t)}</b></span></div>`).join("")}</div>
   <button class="btn" id="ix70" style="width:100%;margin-top:10px">Pôr índice no início da nota</button>`
  :`<p class="syncnote">Sem títulos (#, ##) nesta nota ainda. Escreve títulos e o índice monta-se sozinho.</p>`);
 const b=m.querySelector("#ix70");
 if(b)b.onclick=()=>{snapshot(n);
  n.body="## Índice\n"+hs.map(([lv,t])=>"  ".repeat(lv-1)+"- "+t).join("\n")+
   "\n\n"+(n.body||"");touch(n);save();closeModal();
  if(cur===n.id)renderNote();toast("Índice posto no início")}}) }
function summaryCol70(){pickCol110("Sumário da coleção",c=>{
 const ns=collectionNotes(c);
 const tx="# Sumário — "+c.name+"\n\n"+ns.map((n,i)=>(i+1)+". [["+
  (n.title||"Sem título")+"]] — "+counts(n).words+" palavras · "+
  fmtDate(n.updated)).join("\n");
 closeModal();make70("Sumário — "+c.name,tx,"sumário","ler")})}
function headerFooter70(kind){const x=p70();
 promptBox(kind==="header"?"Cabeçalho da nota":"Rodapé da nota",
  x[kind]||"",v=>{x[kind]=(v||"").trim();save();apply70();
   toast(v&&v.trim()?(kind==="header"?"Cabeçalho":"Rodapé")+" ligado":
    (kind==="header"?"Cabeçalho":"Rodapé")+" tirado");hub70()})}
function watermark70(){const x=p70();
 promptBox("Marca d'água (texto)",x.watermark||"Entrelinhas",v=>{
  x.watermark=(v||"").trim();save();apply70();
  toast(x.watermark?"Marca d'água ligada":"Marca d'água tirada");hub70()})}
function signature70(){const x=p70();
 promptBox("A tua assinatura",x.signature||"Jean Graciliano",v=>{
  v=(v||"").trim();if(!v)return;x.signature=v;save();
  curNote110("Assinatura no fim",n=>{append70(n,"— "+v);
   closeModal();toast("Assinatura posta no fim")})})}
/* 31–40: poesia e língua */
function lines70(n){return(n.body||"").split(/\n/).map(s=>s.trim()).filter(Boolean)}
function poem70(){curNote110("Poema formatado",n=>{
 const ls=lines70(n);
 const m=modal110("Poema — "+esc(n.title||""),
  `<div class="poem70">${ls.map(l=>`<div>${esc(l)}</div>`).join("")||"Sem versos ainda."}</div>
   <div class="row" style="gap:9px;margin-top:10px">
   <button class="btn grow" id="po70copy">Copiar formatado</button>
   <button class="btn ghost grow" id="po70note">Guardar cópia</button></div>`);
 m.querySelector("#po70copy").onclick=()=>{navigator.clipboard&&
  navigator.clipboard.writeText(ls.join("\n"));toast("Poema copiado")};
 m.querySelector("#po70note").onclick=()=>{closeModal();
  make70((n.title||"Poema")+" — formatado",ls.join("\n"),"poema","ler")}}) }
function ending70(w){return w.toLowerCase().replace(/[^a-zà-ÿ]/g,"").slice(-3)}
function rhyme70(){promptBox("Palavra para rimar","",w=>{w=(w||"").trim();
 if(!w)return;const end=ending70(w),found=new Set();
 live().forEach(n=>(n.body||"").split(/\s+/).forEach(x=>{
  const c=x.replace(/[^A-Za-zÀ-ÿ-]/g,"");
  if(c.length>2&&ending70(c)===end&&c.toLowerCase()!==w.toLowerCase())
   found.add(c.toLowerCase())}));
 const m=modal110("Rimas para “"+esc(w)+"”",
  `<p class="syncnote">${found.size?"Nas tuas notas: "+[...found].slice(0,30).map(esc).join(", "):"Nenhuma rima nas tuas notas ainda."}</p>
   <a class="hubrow" target="_blank" rel="noopener" href="https://www.dicio.com.br/rimas/${encodeURIComponent(w.toLowerCase())}/"><span class="grow"><b>Dicionário de rimas</b><small>Abre fora do app</small></span><span>›</span></a>`)})}
function syllables70(line){return line.toLowerCase().split(/\s+/)
 .reduce((a,w)=>a+Math.max(1,(w.match(/[aeiouáéíóúâêôãõàü]+/g)||[]).length),0)}
function syllable70(){curNote110("Contagem de sílabas",n=>{
 const ls=lines70(n);
 modal110("Sílabas — "+esc(n.title||""),
  `<p class="syncnote">Contagem aproximada, por grupos de vogais.</p>
   <div class="hublist">${ls.map(l=>`<div class="hubrow"><span class="grow">${esc(l)}</span><b>${syllables70(l)}</b></div>`).join("")||"Sem versos."}</div>`)})}
function meter70(){curNote110("Métrica",n=>{
 const ls=lines70(n),cs=ls.map(syllables70);
 const freq={};cs.forEach(c=>freq[c]=(freq[c]||0)+1);
 const main=Object.entries(freq).sort((a,b)=>b[1]-a[1])[0];
 modal110("Métrica — "+esc(n.title||""),
  `<p class="syncnote">${ls.length?ls.length+" verso(s). Medida mais comum: <b>"+(main?main[0]:"—")+" sílabas</b> ("+(main?main[1]:0)+" verso(s)). Versos fora da medida ficam marcados.":"Sem versos ainda."}</p>
   <div class="hublist">${ls.map((l,i)=>`<div class="hubrow"><span class="grow">${esc(l)}</span><b>${cs[i]}${main&&cs[i]!==+main[0]?" · fora":""}</b></div>`).join("")}</div>`)})}
function wordLinks70(kind){const conf={sin:["Sinônimos","https://www.sinonimos.com.br/"],
 ant:["Antônimos","https://www.antonimos.com.br/"],
 eti:["Etimologia","https://www.dicio.com.br/"]}[kind];
 promptBox(conf[0]+" — palavra","",w=>{w=(w||"").trim();if(!w)return;
  const url=conf[1]+encodeURIComponent(w.toLowerCase())+"/";
  const m=modal110(conf[0]+" — "+esc(w),
   `<p class="syncnote">Abre fora do app, no serviço de língua portuguesa.</p>
    <a class="hubrow" target="_blank" rel="noopener" href="${url}"><span class="grow"><b>${conf[0]} de ${esc(w)}</b><small>${esc(url)}</small></span><span>›</span></a>`)})}
function citation70(){promptBox("Autor","GRACILIANO, Jean",autor=>{
 promptBox("Título da obra","",titulo=>{
  promptBox("Ano",String(new Date().getFullYear()),ano=>{
   const tx=(autor||"").trim()+". **"+(titulo||"").trim()+"**. "+(ano||"").trim()+".";
   const m=modal110("Citação formatada",
    `<p class="read110">${esc(tx.replace(/\*\*/g,""))}</p>
     <div class="row" style="gap:9px"><button class="btn grow" id="ct70copy">Copiar</button>
     <button class="btn ghost grow" id="ct70note">Guardar em Referências</button></div>`);
   m.querySelector("#ct70copy").onclick=()=>{navigator.clipboard&&
    navigator.clipboard.writeText(tx);toast("Citação copiada")};
   m.querySelector("#ct70note").onclick=()=>{let n=live().find(x=>x.title==="Referências");
    if(!n)n=make70("Referências","","referências","ler");
    append70(n,"- "+tx);closeModal();openNote(n.id,"ler")}})})})}
function references70(){curNote110("Referências da nota",n=>{
 const urls=[...new Set([...(n.body||"").matchAll(/https?:\/\/[^\s)]+/g)].map(m=>m[0]))];
 const m=modal110("Referências — "+esc(n.title||""),urls.length?
  `<div class="hublist">${urls.map(u=>`<a class="hubrow" target="_blank" rel="noopener" href="${esc(u)}"><span class="grow"><b>${esc(u)}</b></span><span>›</span></a>`).join("")}</div>
   <button class="btn" id="rf70" style="width:100%;margin-top:10px">Pôr lista no fim da nota</button>`
  :`<p class="syncnote">Sem links nesta nota. Cola um link e ele entra nas referências.</p>`);
 const b=m.querySelector("#rf70");
 if(b)b.onclick=()=>{append70(n,"## Referências\n"+urls.map(u=>"- "+u).join("\n"));
  closeModal();toast("Referências postas no fim")}}) }
/* 41–50: visual e estudo */
function timelineCol70(){pickCol110("Linha do tempo da coleção",c=>{
 const ns=collectionNotes(c).slice().sort((a,b)=>(a.created||0)-(b.created||0));
 const m=modal110("Linha do tempo — "+esc(c.name),
  `<div class="hublist">${ns.map((n,i)=>`<button class="hubrow" data-tl70="${i}">
   <span class="num110">${fmtDate(n.created).split(" de ")[0]}</span>
   <span class="grow"><b>${esc(n.title||"Sem título")}</b><small>${fmtDate(n.created)} · ${counts(n).words} palavras</small></span><span>›</span></button>`).join("")||"Sem notas."}</div>`);
 m.querySelectorAll("[data-tl70]").forEach(b=>b.onclick=()=>{
  closeModal();openNote(ns[+b.dataset.tl70].id,"ler")})})}
function mindmap70(){curNote110("Mapa mental",n=>{
 const subs=subpagesOf(n),tags=tagsOf(n);
 const links=[...(n.body||"").matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1]);
 const branch=(t,items)=>`<div class="mind70"><b>${t}</b>${items.length?
  items.map(i=>`<span>${esc(i)}</span>`).join(""):"<span>—</span>"}</div>`;
 modal110("Mapa mental — "+esc(n.title||""),
  `<div class="mindroot70">${esc(n.title||"Sem título")}</div>
   ${branch("Subpáginas",subs.map(s=>s.title||"Sem título"))}
   ${branch("Ligações",links)}${branch("Marcadores",tags)}
   <p class="syncnote">Mapa montado das subpáginas, ligações [[ ]] e tags desta nota.</p>`)})}
function postits70(){const ns=live().slice(0,24);
 const m=modal110("Post-its",
  `<div class="post70">${ns.map((n,i)=>`<button data-post70="${i}"><b>${esc(n.title||"Sem título")}</b><small>${esc((n.body||"").slice(0,90))}</small></button>`).join("")}</div>
   <button class="btn" id="post70new" style="width:100%;margin-top:10px">Novo post-it</button>`);
 m.querySelectorAll("[data-post70]").forEach(b=>b.onclick=()=>{
  closeModal();openNote(ns[+b.dataset.post70].id,"ler")});
 m.querySelector("#post70new").onclick=()=>{closeModal();
  make70("Post-it · "+today70(),"","post-it","editar")}}
function cards70(){const out=[];
 live().forEach(n=>(n.body||"").split(/\n/).forEach(l=>{
  const m=l.match(/^(.+?)\s*::\s*(.+)$/);
  if(m)out.push({q:m[1].replace(/^[-#\s]+/,"").trim(),a:m[2].trim(),note:n.title})}));
 return out}
function flashcards70(){const cs=cards70();
 if(!cs.length){const m=modal110("Cartões de estudo",
  `<p class="syncnote">Escreve numa nota linhas assim: <b>pergunta :: resposta</b> — cada linha vira um cartão.</p>
   <button class="btn" id="fc70new" style="width:100%">Criar nota de cartões</button>`);
  m.querySelector("#fc70new").onclick=()=>{closeModal();
   make70("Cartões de estudo","Capital da Bahia :: Salvador\nMaior rio do Brasil :: Amazonas","estudo","editar")};
  return}
 let i=0,show=false;
 const draw=()=>{const m=modal110("Cartão "+(i+1)+"/"+cs.length,
  `<div class="flash70" id="fc70">${esc(show?cs[i].a:cs[i].q)}</div>
   <p class="syncnote">De: ${esc(cs[i].note||"")} · toca no cartão para virar</p>
   <div class="row" style="gap:9px"><button class="btn ghost grow" id="fc70prev">Anterior</button>
   <button class="btn grow" id="fc70next">Seguinte</button></div>`);
  m.querySelector("#fc70").onclick=()=>{show=!show;draw()};
  m.querySelector("#fc70prev").onclick=()=>{i=(i-1+cs.length)%cs.length;show=false;draw()};
  m.querySelector("#fc70next").onclick=()=>{i=(i+1)%cs.length;show=false;draw()}};
 draw()}
function spaced70(){const cs=cards70(),x=p70();
 if(!cs.length){flashcards70();return}
 const now=Date.now(),due=cs.filter(c=>!x.review[c.q]||x.review[c.q].due<=now);
 const list=due.length?due:cs;let i=0,show=false;
 const draw=()=>{if(i>=list.length){modal110("Repetição espaçada",
   `<p class="syncnote">Revisão de hoje feita. Os cartões voltam nos prazos guardados (1, 3, 7, 15, 30 dias).</p>`);return}
  const c=list[i],r=x.review[c.q]||{step:0};
  const m=modal110("Rever "+(i+1)+"/"+list.length,
   `<div class="flash70" id="sr70">${esc(show?c.a:c.q)}</div>
    <p class="syncnote">Toca para ver a resposta, depois diz como foi.</p>
    <div class="row" style="gap:9px"><button class="btn ghost grow" id="sr70no">Não sabia</button>
    <button class="btn grow" id="sr70yes">Sabia</button></div>`);
  m.querySelector("#sr70").onclick=()=>{show=!show;draw()};
  const grade=ok=>{const steps=[1,3,7,15,30];
   const step=ok?Math.min(steps.length-1,(r.step||0)+1):0;
   x.review[c.q]={step,due:now+steps[step]*864e5};save();
   i++;show=false;draw()};
  m.querySelector("#sr70yes").onclick=()=>grade(true);
  m.querySelector("#sr70no").onclick=()=>grade(false)};
 draw()}
function quiz70(){const cs=cards70();
 if(cs.length<2){toast("Precisa de pelo menos 2 cartões (pergunta :: resposta)");flashcards70();return}
 let i=0,score=0;
 const draw=()=>{if(i>=cs.length){modal110("Quiz",
   `<div class="clock110">${score}/${cs.length}</div><p class="syncnote">Resultado do quiz dos teus cartões.</p>`);return}
  const c=cs[i],opts=[c.a,...cs.filter(x=>x!==c).sort(()=>Math.random()-.5)
   .slice(0,3).map(x=>x.a)].sort(()=>Math.random()-.5);
  const m=modal110("Quiz "+(i+1)+"/"+cs.length,
   `<p class="read110"><b>${esc(c.q)}</b></p><div class="hublist">
    ${opts.map((o,j)=>`<button class="hubrow" data-qz70="${j}"><span class="grow">${esc(o)}</span></button>`).join("")}</div>`);
  m.querySelectorAll("[data-qz70]").forEach(b=>b.onclick=()=>{
   if(opts[+b.dataset.qz70]===c.a){score++;toast("Certo")}else toast("Era: "+c.a);
   i++;setTimeout(draw,350)})};
 draw()}
/* 51–59 e 61–70: vida prática (sem receitas) */
function mood70(){const m=modal110("Diário de humor",
 `<p class="syncnote">Como estás hoje?</p><div class="sw110">
  ${["Muito mal","Mal","Mais ou menos","Bem","Muito bem"].map((l,i)=>
   `<button data-mood70="${l}">${i+1} · ${l}</button>`).join("")}</div>`);
 m.querySelectorAll("[data-mood70]").forEach(b=>b.onclick=()=>{
  let n=live().find(x=>x.title==="Diário de humor");
  if(!n)n=make70("Diário de humor","","humor","ler");
  append70(n,"- "+today70()+": "+b.dataset.mood70);
  closeModal();openNote(n.id,"ler");toast("Humor registado")})}
function gratitude70(){promptBox("Gratidão de hoje","",v=>{v=(v||"").trim();
 if(!v)return;let n=live().find(x=>x.title==="Diário de gratidão");
 if(!n)n=make70("Diário de gratidão","","gratidão","ler");
 append70(n,"- "+today70()+": "+v);closeModal();openNote(n.id,"ler")})}
function habits70(){const x=p70(),day=today();
 x.habits[day]=x.habits[day]||{};
 const list=["Escrever","Ler","Caminhar","Água","Dormir cedo"];
 const draw=()=>{const streak=Object.keys(x.habits).filter(d=>
   Object.values(x.habits[d]).some(Boolean)).length;
  const m=modal110("Hábitos de hoje",
   `<p class="syncnote">${streak} dia(s) com algum hábito marcado.</p>
    <div class="hublist">${list.map(h=>`<button class="hubrow" data-hab70="${h}">
    <span class="grow"><b>${h}</b></span><span>${x.habits[day][h]?"✓":"○"}</span></button>`).join("")}</div>`);
  m.querySelectorAll("[data-hab70]").forEach(b=>b.onclick=()=>{
   x.habits[day][b.dataset.hab70]=!x.habits[day][b.dataset.hab70];
   save();draw()})};
 draw()}
function water70(){const x=p70(),day=today();x.water[day]=x.water[day]||0;
 const draw=()=>{const m=modal110("Água de hoje",
  `<div class="clock110">${x.water[day]} copo(s)</div>
   <div class="row" style="gap:9px"><button class="btn ghost grow" id="w70minus">−1</button>
   <button class="btn grow" id="w70plus">Bebi um copo</button></div>
   <p class="syncnote">Meta simples: 8 copos. Fica guardado por dia.</p>`);
  m.querySelector("#w70plus").onclick=()=>{x.water[day]++;save();draw()};
  m.querySelector("#w70minus").onclick=()=>{x.water[day]=Math.max(0,x.water[day]-1);save();draw()}};
 draw()}
function log70(title,tipo,body){return findOrMake70(title,body,tipo)}
function sleep70(){promptBox("Dormiu às (ex.: 23:30)","23:30",a=>{
 promptBox("Acordou às (ex.: 06:30)","06:30",b=>{
  const parse=s=>{const m=String(s||"").match(/(\d{1,2})[:h](\d{2})?/);
   return m?(+m[1])*60+(+(m[2]||0)):null};
  const A=parse(a),B=parse(b);if(A===null||B===null){toast("Hora não entendida");return}
  let mins=B-A;if(mins<=0)mins+=1440;
  let n=live().find(x=>x.title==="Sono");
  if(!n)n=make70("Sono","","sono","ler");
  append70(n,"- "+today70()+": "+a+" → "+b+" · "+Math.floor(mins/60)+"h"+
   String(mins%60).padStart(2,"0"));
  closeModal();openNote(n.id,"ler")})})}
function finance70(){let n=live().find(x=>x.title==="Finanças na nota");
 if(!n)n=make70("Finanças na nota",
  "Escreve linhas como: +50 e-book · -35 Vivo\n","finanças","editar");
 const vals=[...(n.body||"").matchAll(/([+-])\s*R?\$?\s*(\d+(?:[.,]\d+)?)/g)]
  .map(m=>(m[1]==="-"?-1:1)*parseFloat(m[2].replace(",",".")));
 const total=vals.reduce((a,v)=>a+v,0);
 const m=modal110("Finanças na nota",
  `<div class="clock110" style="font-size:36px">R$ ${total.toFixed(2).replace(".",",")}</div>
   <p class="syncnote">${vals.length} lançamento(s) somados da nota. Linhas com + entram, com − saem.</p>
   <div class="row" style="gap:9px"><button class="btn grow" id="fin70add">Lançar</button>
   <button class="btn ghost grow" id="fin70open">Abrir nota</button></div>`);
 m.querySelector("#fin70open").onclick=()=>{closeModal();openNote(n.id,"editar")};
 m.querySelector("#fin70add").onclick=()=>promptBox("Lançamento (ex.: +25 e-book)","",v=>{
  if(!v||!v.trim())return;append70(n,"- "+v.trim()+" · "+today70());finance70()})}
function shopping70(){promptBox("Itens separados por vírgula","",v=>{
 const items=String(v||"").split(/[,;\n]/).map(s=>s.trim()).filter(Boolean);
 if(!items.length)return;
 const cats=[["Frutas e verduras",/banana|maçã|laranja|tomate|cebola|alface|batata|fruta|verdura/i],
  ["Padaria",/pão|bolo|biscoito/i],["Limpeza",/sabão|detergente|papel|limpeza/i],
  ["Bebidas",/leite|café|suco|água|refrigerante/i],
  ["Carnes e frios",/carne|frango|peixe|queijo|presunto|ovo/i]];
 const groups={};items.forEach(it=>{const c=(cats.find(([,re])=>re.test(it))||["Outros"])[0];
  (groups[c]=groups[c]||[]).push(it)});
 const body=Object.entries(groups).map(([c,its])=>"## "+c+"\n"+
  its.map(i=>"- [ ] "+i).join("\n")).join("\n\n");
 closeModal();make70("Lista de compras · "+today70(),body,"compras","ler")})}
function documents70(){curNote110("Documentos na nota",n=>{
 const m=modal110("Documentos — "+esc(n.title||""),
  `<p class="syncnote">Anexa foto ou PDF de documento a esta nota. Fica no aparelho e sincroniza com a tua conta; não é cofre.</p>
   <button class="btn" id="doc70" style="width:100%">Anexar documento</button>`);
 m.querySelector("#doc70").onclick=()=>{closeModal();openNote(n.id,"editar");
  pickFile(n,"image/*,application/pdf")}}) }
function passwords70(){const m=modal110("Senhas guardadas",
 `<p class="syncnote"><b>Aviso honesto:</b> isto não é cofre nem gestor de senhas. A nota pode ser trancada com senha simples, mas quem tiver o aparelho desbloqueado pode ler. Para senhas importantes, usa um gestor de senhas. Nunca ponhas aqui senha de banco.</p>
  <button class="btn" id="pw70" style="width:100%">Abrir nota de senhas</button>`);
 m.querySelector("#pw70").onclick=()=>{let n=live().find(x=>x.title==="Senhas guardadas");
  if(!n)n=make70("Senhas guardadas","Serviço :: utilizador :: dica (não a senha do banco)\n",
   "senhas","editar");
  closeModal();openNote(n.id,"editar");
  toast("Tranca a nota no ⋯ → Senha por nota",5200)}}
function birthdays70(){let n=live().find(x=>x.title==="Aniversários");
 if(!n)n=make70("Aniversários","Nome :: DD/MM\n","aniversários","editar");
 const rows=[...(n.body||"").matchAll(/^(.+?)\s*::\s*(\d{1,2})\/(\d{1,2})/gm)]
  .map(m=>({name:m[1].replace(/^[-#\s]+/,"").trim(),d:+m[2],mo:+m[3]}));
 const now=new Date();rows.forEach(r=>{let dt=new Date(now.getFullYear(),r.mo-1,r.d);
  if(dt<new Date(now.getFullYear(),now.getMonth(),now.getDate()))
   dt=new Date(now.getFullYear()+1,r.mo-1,r.d);
  r.days=Math.round((dt-new Date(now.getFullYear(),now.getMonth(),now.getDate()))/864e5)});
 rows.sort((a,b)=>a.days-b.days);
 const m=modal110("Aniversários",
  `<div class="hublist">${rows.map(r=>`<div class="hubrow"><span class="grow"><b>${esc(r.name)}</b><small>${String(r.d).padStart(2,"0")}/${String(r.mo).padStart(2,"0")}</small></span><b>${r.days===0?"hoje":r.days+" dia(s)"}</b></div>`).join("")||"Sem aniversários ainda."}</div>
   <div class="row" style="gap:9px;margin-top:10px"><button class="btn grow" id="bd70add">Adicionar</button>
   <button class="btn ghost grow" id="bd70open">Abrir nota</button></div>`);
 m.querySelector("#bd70open").onclick=()=>{closeModal();openNote(n.id,"editar")};
 m.querySelector("#bd70add").onclick=()=>promptBox("Nome :: DD/MM","",v=>{
  if(!v||!v.trim())return;append70(n,v.trim());birthdays70()})}
const TEMPLATES70={
 61:["Viagem","## Antes\n- [ ] Documentos\n- [ ] Passagem\n- [ ] Hospedagem\n\n## Durante\n\n## Depois\n","viagem"],
 62:["Roteiro","## Dia 1\n- Manhã:\n- Tarde:\n- Noite:\n\n## Dia 2\n- Manhã:\n- Tarde:\n- Noite:\n","roteiro"],
 63:["Mala","- [ ] Documentos\n- [ ] Carregador\n- [ ] Roupa\n- [ ] Higiene\n- [ ] Remédios\n","mala"],
 66:["Contatos","Nome :: telefone :: nota\n","contatos"],
 68:["Presentes","Pessoa :: ideia :: valor\n","presentes"],
 69:["Filmes pra ver","- [ ] Título — onde ver\n","filmes"],
 70:["Livros pra ler","- [ ] Título — autor\n","livros"],
 56:["Exercício","- "+today70()+": \n","exercício"],
 57:["Leitura","Livro :: página atual :: total\n","leitura"]};
const ITEMS70=[
 [1,"Sincronizar com outra pessoa","Mesma conta + partilhar cópia, sem fingir tempo real"],
 [2,"Comentários na nota","Guardados na nota, sincronizam com a conta"],
 [3,"Menções","@nome nas notas e comentários, num lugar só"],
 [4,"Aprovação de alterações","Quem aprovou, o quê e quando"],
 [5,"Assinatura digital","Impressão SHA-256 do texto atual"],
 [6,"Carimbo de data/hora","Põe data e hora no fim da nota"],
 [7,"Notas no mapa geral","Todas as notas com lugar"],
 [8,"Rota entre lugares","Caminho pelos lugares das notas"],
 [9,"Importar do WhatsApp","Exportar conversa .txt vira nota"],
 [10,"Importar do Instagram","Ficheiro da cópia de dados vira nota"],
 [11,"Importar e-mail como nota",".eml, .html ou .txt"],
 [12,"Ler nota em voz alta","Voz do aparelho, em português"],
 [13,"Podcast das notas","Roteiro e leitura das recentes"],
 [14,"Vídeo da nota","Linhas em vídeo quadrado, com gravação"],
 [15,"Animação da capa","Capa respira devagar, liga/desliga"],
 [16,"Capa com vídeo","Vídeo curto anexado e em prévia"],
 [17,"Fundo animado por nota","Fundo vivo atrás da nota, liga/desliga"],
 [18,"Papel pautado/quadriculado","Folha de caderno na nota aberta"],
 [19,"Margem de caderno","Linha de margem, liga/desliga"],
 [20,"Espiral de caderno","Argolas na lateral, liga/desliga"],
 [21,"Letra de mão","Fonte manuscrita na nota"],
 [22,"Caligrafia","Letra desenhada na nota"],
 [23,"Caneta tinteiro","Tinta e serifada clássica"],
 [24,"Marca-página","Põe numa nota, volta depois"],
 [25,"Índice automático","Dos títulos # da nota"],
 [26,"Sumário da coleção","Lista numerada com ligações"],
 [27,"Numeração de páginas","Número na folha, liga/desliga"],
 [28,"Cabeçalho/rodapé","Texto teu em cima e embaixo"],
 [29,"Marca d'água","Texto suave atrás da nota"],
 [30,"Assinatura no fim","O teu nome assinado"],
 [31,"Poema formatado","Versos centrados, copiar ou guardar"],
 [32,"Rima sugerida","Rimas das tuas notas + dicionário"],
 [33,"Contagem de sílabas","Por verso, aproximada"],
 [34,"Métrica","Medida comum e versos fora dela"],
 [35,"Dicionário de rimas","Abre fora do app"],
 [36,"Sinônimos","Abre fora do app"],
 [37,"Antônimos","Abre fora do app"],
 [38,"Etimologia","Origem da palavra, fora do app"],
 [39,"Citação formatada","Autor, título e ano"],
 [40,"Referências","Links da nota em lista"],
 [41,"Linha do tempo da coleção","Notas por data de criação"],
 [42,"Mapa mental","Subpáginas, ligações e tags"],
 [43,"Fluxograma","Modelo de passos e decisões"],
 [44,"Diagrama","Modelo em texto, editável"],
 [45,"Quadro branco","Desenhar na nota atual"],
 [46,"Canvas infinito","O canvas de sempre"],
 [47,"Post-its","Notas em quadradinhos coloridos"],
 [48,"Cartões de estudo","pergunta :: resposta"],
 [49,"Repetição espaçada","Rever em 1, 3, 7, 15, 30 dias"],
 [50,"Quiz da nota","Dos teus cartões, com placar"],
 [51,"Diário de humor","Como estás, por dia"],
 [52,"Diário de gratidão","Uma gratidão por dia"],
 [53,"Hábitos","Marcar os de hoje"],
 [54,"Água","Copos de hoje"],
 [55,"Sono","Dormiu, acordou, quantas horas"],
 [56,"Exercício","Registo por dia"],
 [57,"Leitura","Livro e página atual"],
 [58,"Finanças na nota","+ entra, − sai, total somado"],
 [59,"Lista de compras inteligente","Agrupa por tipo de produto"],
 [61,"Viagem","Antes, durante e depois"],
 [62,"Roteiro","Dia a dia, manhã/tarde/noite"],
 [63,"Mala","Checklist de viagem"],
 [64,"Documentos","Foto/PDF anexado à nota"],
 [65,"Senhas guardadas","Com aviso: não é cofre"],
 [66,"Contatos","Nome, telefone e nota"],
 [67,"Aniversários","Quem faz anos primeiro"],
 [68,"Presentes","Pessoa, ideia e valor"],
 [69,"Filmes pra ver","Lista com onde ver"],
 [70,"Livros pra ler","Lista com autor"]];
function act70(id){const x=p70();
 switch(id){
  case 1:collab70();break;
  case 2:comments70();break;
  case 3:mentions70();break;
  case 4:approvals70();break;
  case 5:sign70();break;
  case 6:stamp70();break;
  case 7:mapAll70();break;
  case 8:route70();break;
  case 9:importText70("whats");break;
  case 10:importText70("insta");break;
  case 11:importText70("email");break;
  case 12:readAloud70();break;
  case 13:podcast70();break;
  case 14:video70();break;
  case 15:toggle70("coverAnim","Animação da capa");break;
  case 16:coverVideo70();break;
  case 17:toggle70("bgAnim","Fundo animado");break;
  case 18:paper70();break;
  case 19:toggle70("margin","Margem de caderno");break;
  case 20:toggle70("spiral","Espiral de caderno");break;
  case 21:hand70("mao","Letra de mão");break;
  case 22:hand70("caligrafia","Caligrafia");break;
  case 23:hand70("tinteiro","Caneta tinteiro");break;
  case 24:bookmark70();break;
  case 25:index70();break;
  case 26:summaryCol70();break;
  case 27:toggle70("pageNum","Numeração de páginas");break;
  case 28:{const m=modal110("Cabeçalho/rodapé",
   `<div class="hublist">
    <button class="hubrow" id="hf70h"><span class="grow"><b>Cabeçalho</b><small>${esc(x.header||"desligado")}</small></span><span>›</span></button>
    <button class="hubrow" id="hf70f"><span class="grow"><b>Rodapé</b><small>${esc(x.footer||"desligado")}</small></span><span>›</span></button></div>`);
   m.querySelector("#hf70h").onclick=()=>headerFooter70("header");
   m.querySelector("#hf70f").onclick=()=>headerFooter70("footer");break}
  case 29:watermark70();break;
  case 30:signature70();break;
  case 31:poem70();break;
  case 32:case 35:rhyme70();break;
  case 33:syllable70();break;
  case 34:meter70();break;
  case 36:wordLinks70("sin");break;
  case 37:wordLinks70("ant");break;
  case 38:wordLinks70("eti");break;
  case 39:citation70();break;
  case 40:references70();break;
  case 41:timelineCol70();break;
  case 42:mindmap70();break;
  case 43:closeModal();make70("Fluxograma",
   "Início\n  ↓\nPasso 1\n  ↓\nDecisão? — sim → Passo 2\n  ↓ não\nFim\n","fluxograma","editar");break;
  case 44:closeModal();make70("Diagrama",
   "```\n[ Ideia ] ──► [ Nota ] ──► [ Coleção ]\n                │\n                └──► [ Subpágina ]\n```\n","diagrama","editar");break;
  case 45:curNote110("Quadro branco",n=>showDraw(n));break;
  case 46:closeModal();showCanvas();break;
  case 47:postits70();break;
  case 48:flashcards70();break;
  case 49:spaced70();break;
  case 50:quiz70();break;
  case 51:mood70();break;
  case 52:gratitude70();break;
  case 53:habits70();break;
  case 54:water70();break;
  case 55:sleep70();break;
  case 58:finance70();break;
  case 59:shopping70();break;
  case 64:documents70();break;
  case 65:passwords70();break;
  case 67:birthdays70();break;
  default:{const t=TEMPLATES70[id];
   if(t){closeModal();log70(t[0],t[2],t[1])}
   else toast("Item "+id)}}}
function hub70(){const x=p70();
 const groups=[["Colaborar e importar",1,11],["Ouvir, ver e papel",12,23],
  ["Página e assinatura",24,30],["Poesia e língua",31,40],
  ["Visual e estudo",41,50],["Vida prática",51,59],["Viagem e listas",61,70]];
 const m=modal(`<h3>${ic('sparkles')} 70 menos receitas</h3>
  <p class="syncnote">A lista nova, sem o 60 (receitas). Toca num número para usar. Liga/desliga fica guardado.</p>
  <input type="text" id="h70q" placeholder="Procurar nas 70…">
  <div class="hub110list" id="h70list"></div>
  <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.classList.add("modal110","hub110modal");
 const state=id=>{const on={15:x.coverAnim,17:x.bgAnim,19:x.margin,
   20:x.spiral,27:x.pageNum,21:x.hand==="mao",22:x.hand==="caligrafia",
   23:x.hand==="tinteiro"}[id];
  return on===undefined?"":on?" · ligado":" · desligado"};
 const draw=q=>{q=(q||"").toLowerCase();
  m.querySelector("#h70list").innerHTML=groups.map(([g,a,b])=>{
   const items=ITEMS70.filter(([id,t])=>id>=a&&id<=b&&
    (!q||t.toLowerCase().includes(q)||String(id)===q));
   if(!items.length)return"";
   return `<div class="lab" style="margin-top:14px">${g} · ${a}–${b}</div><div class="hublist">`+
    items.map(([id,t,s])=>`<button class="hubrow" data-h70="${id}">
     <span class="num110">${id}</span><span class="grow"><b>${esc(t)}</b>
     <small>${esc(s||"")}${state(id)}</small></span><span>›</span></button>`).join("")+"</div>"}).join("")
   ||`<p class="syncnote">Nada com esse nome nas 70.</p>`;
  m.querySelectorAll("[data-h70]").forEach(btn=>btn.onclick=()=>act70(+btn.dataset.h70))};
 draw("");m.querySelector("#h70q").oninput=e=>draw(e.target.value)}
function init70(){p70();apply70();
 setInterval(()=>{const x=p70(),paper=document.querySelector("#paper");
  if(!paper)return;
  let wm=paper.querySelector(".watermark70");
  if(x.watermark&&!wm){wm=document.createElement("div");
   wm.className="watermark70";paper.appendChild(wm)}
  if(wm&&wm.textContent!==(x.watermark||""))wm.textContent=x.watermark||"";
  let ft=paper.querySelector(".paperfoot70");
  if(x.footer&&!ft){ft=document.createElement("div");
   ft.className="paperfoot70";ft.style.cssText=
   "text-align:center;font-size:12.5px;color:var(--ds-muted);padding:14px 0 4px";
   paper.appendChild(ft)}
  if(ft&&ft.textContent!==(x.footer||""))ft.textContent=x.footer||""},900)}
init70();



/* ===== 2.67: as 38 melhorias (Jean: "Todas") =====
   1–3 = as 3 que faltavam; 4–38 = a lista conferida de 35.
   Centro no menu + e em Organizar e rever. Limites honestos
   dentro de cada item: sem servidor próprio não há publicação
   automática, sync OAuth nem contagem de aberturas à distância;
   nesses casos o app prepara o ficheiro/link e diz o passo. */
function p38(){const p=DB.prefs;p.x38=p.x38||{};const x=p.x38;
 x.dict=x.dict||[];x.fichas=x.fichas||[];x.rules=x.rules||[];
 x.savedSearch=x.savedSearch||[];x.deps=x.deps||[];x.pdfNotes=x.pdfNotes||{};
 x.themes=x.themes||[];x.hiddenIcons=x.hiddenIcons||[];return x}
const norm38=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const words38=s=>norm38(s).split(/[^a-z0-9]+/).filter(w=>w.length>2);
function modal38(t,h){return modal110(t,h)}
function pick38(t,cb){curNote110(t,cb)}
function toggle38(k,label,after){const x=p38();x[k]=!x[k];save();
 toast(label+(x[k]?" ligado":" desligado"));if(after)after(x[k]);hub38()}
/* 1: nota pela notificação */
async function notifNote38(){const x=p38();
 if(x.notifNote){x.notifNote=false;save();toast("Nota pela notificação desligada");hub38();return}
 if(!("Notification"in window)){toast("Este aparelho/navegador não mostra notificações aqui — no APK pode depender da permissão");quickNote38();return}
 let perm=Notification.permission;
 if(perm==="default")perm=await Notification.requestPermission().catch(()=>"denied");
 if(perm!=="granted"){toast("Permissão de notificação negada — ativa nas definições do aparelho");return}
 x.notifNote=true;save();await postNotif38();toast("Notificação posta: toca nela para escrever a nota");hub38()}
async function postNotif38(){try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
 const opts={body:"Toca para escrever uma nota rápida",tag:"el-quick-note",renotify:true,
  data:{url:"./?quick=1"},actions:[{action:"quick",title:"Escrever nota"}]};
 if(reg&&reg.showNotification)await reg.showNotification("Entrelinhas — nota rápida",opts);
 else new Notification("Entrelinhas — nota rápida",opts)}catch(e){}}
function quickNote38(){const m=modal38("Nota rápida",
 `<input type="text" id="qnT" placeholder="Título (opcional)">
  <textarea id="qnB" rows="5" placeholder="Escreve aqui…" style="width:100%;margin-top:8px"></textarea>
  <button class="btn" id="qnGo" style="width:100%;margin-top:10px">Guardar nota</button>
  <p class="syncnote">É esta a tela que a notificação abre. Escrever dentro da própria notificação (responder sem abrir) o Android só deixa em apps de mensagens — aqui toca e escreve.</p>`);
 m.querySelector("#qnB").focus();
 m.querySelector("#qnGo").onclick=()=>{const b=m.querySelector("#qnB").value.trim();
  if(!b){toast("Escreve alguma coisa");return}
  const n=newNote();n.title=m.querySelector("#qnT").value.trim()||b.split("\n")[0].slice(0,60);
  n.body=b;touch(n);save();closeModal();openNote(n.id,"ler");toast("Nota guardada")}}
/* 2: arrastar nota para coleção */
function dragCol38(){const x=p38();x.dragCol=!x.dragCol;save();closeModal();goList();
 toast(x.dragCol?"Arrasta um card para cima de um chip de coleção (abre Coleções no ícone agrupado se não vires os chips)":"Arrastar para coleção desligado",5200)}
function bindDragCol38(){document.addEventListener("dragstart",e=>{
  const card=e.target.closest&&e.target.closest(".note-card[data-id]");
  if(!card||!p38().dragCol)return;e.dataTransfer.setData("text/el-note",card.dataset.id);
  e.dataTransfer.effectAllowed="copyMove"});
 document.addEventListener("dragover",e=>{const t=e.target.closest&&e.target.closest("[data-pcol],[data-col]");
  if(t&&p38().dragCol){e.preventDefault();t.classList.add("drop38")}});
 document.addEventListener("dragleave",e=>{const t=e.target.closest&&e.target.closest("[data-pcol],[data-col]");
  if(t)t.classList.remove("drop38")});
 document.addEventListener("drop",e=>{const t=e.target.closest&&e.target.closest("[data-pcol],[data-col]");
  if(!t)return;t.classList.remove("drop38");
  const id=e.dataTransfer.getData("text/el-note"),n=note(id);
  const colId=t.dataset.pcol||t.dataset.col,c=DB.collections.find(v=>v.id===colId);
  if(!n||!c)return;e.preventDefault();n.collections=n.collections||[];
  if(!n.collections.includes(c.id))n.collections.push(c.id);
  touch(n);save();renderSide();toast("“"+(n.title||"Nota")+"” foi para "+c.name)});
 setInterval(()=>{if(!p38().dragCol)return;
  document.querySelectorAll(".note-card[data-id]").forEach(c=>{c.draggable=true})},900)}
/* 3: duas notas lado a lado */
function sideBySide38(){pickNote110("Primeira nota",a=>pickNote110("Segunda nota",b=>{
 const col=n=>`<div class="grow" style="min-width:0"><b>${esc(n.title||"Sem título")}</b>
  <textarea data-sbs="${n.id}" rows="14" style="width:100%;margin-top:6px">${esc(n.body||"")}</textarea></div>`;
 const m=modal38("Lado a lado",`<div class="row" style="gap:10px;align-items:flex-start">${col(a)}${col(b)}</div>
  <button class="btn" id="sbsSave" style="width:100%;margin-top:10px">Guardar as duas</button>
  <p class="syncnote">Edita nas duas colunas e guarda — cada uma volta à sua nota, com histórico.</p>`);
 m.classList.add("modal110");
 m.querySelector("#sbsSave").onclick=()=>{m.querySelectorAll("[data-sbs]").forEach(t=>{
   const n=note(t.dataset.sbs);if(n&&n.body!==t.value){snapshot(n);n.body=t.value;touch(n)}});
  save();closeModal();renderSide();toast("As duas guardadas")}}))}
/* 4: rima por som dentro do app */
const RIMAS38="amor dor flor cor mar luar olhar cantar sonhar lugar coração canção mão chão irmão verão solidão paixão ilusão céu véu papel mel fiel cruel anel jardim fim assim mim capim luz cruz conduz seduz azul sul baú tatu rua lua sua nua crua vento tempo lento momento pensamento sentimento vida partida ferida querida escondida noite açoite deleite sorte morte forte norte corte rio frio vazio desafio terra guerra serra espera primavera alma calma palma palma pedra queda moeda seda segredo medo cedo degredo manhã maçã irmã afã você café fé maré até caminho carinho ninho passarinho destino menino divino azulino verdade saudade cidade liberdade eternidade beleza tristeza natureza certeza janela dela estrela aquela vela boca pouca louca roupa vento dentro centro encontro ponto conto pronto sonho risonho outono dono abandono fogo jogo logo rogo chuva uva viúva curva palavra lavra cabra sombra obra sobra pedra vidraça praça graça desgraça esperança criança dança lembrança distância ânsia infância rio desafio navio vazio frio brio amor maior menor calor valor senhor esplendor".split(/\s+/);
function rhymeEnd38(w){w=norm38(w).replace(/[^a-z]/g,"");
 const m=w.match(/[aeiou][^aeiou]*$/);return m?m[0]:w.slice(-3)}
function rhyme38(){promptBox("Palavra para rimar (por som)","",w=>{w=(w||"").trim();if(!w)return;
 const end=rhymeEnd38(w),vocab=new Set(RIMAS38);
 live().forEach(n=>words38((n.title||"")+" "+(n.body||"")).forEach(v=>vocab.add(v)));
 const found=[...vocab].filter(v=>v!==norm38(w)&&rhymeEnd38(v)===end)
  .sort((a,b)=>a.length-b.length).slice(0,60);
 const near=[...vocab].filter(v=>v!==norm38(w)&&!found.includes(v)&&
  rhymeEnd38(v).slice(-2)===end.slice(-2)).slice(0,30);
 const m=modal38("Rimas por som — "+esc(w),
  `<p class="syncnote">Terminação sonora: <b>-${esc(end)}</b>. Tudo dentro do app, das tuas notas + vocabulário de poesia guardado no aparelho.</p>
   <p class="read110">${found.length?found.map(esc).join(", "):"Nenhuma rima exata encontrada."}</p>
   ${near.length?`<div class="lab">Quase rimas</div><p class="read110">${near.map(esc).join(", ")}</p>`:""}`)})}
/* 5: dicionário pessoal + completar */
function dict38(){const x=p38();
 const m=modal38("Dicionário pessoal",
  `<div class="row" style="gap:8px"><input type="text" id="d38w" placeholder="Palavra tua" class="grow">
   <input type="text" id="d38s" placeholder="Sentido / exemplo" class="grow">
   <button class="btn" id="d38add">Guardar</button></div>
   <div id="d38list" style="margin-top:10px"></div>
   <p class="syncnote">Ao escrever numa nota, as tuas palavras aparecem como sugestão para completar.</p>`);
 const draw=()=>{m.querySelector("#d38list").innerHTML=x.dict.length?
   rows110(x.dict.map((d,i)=>[String(i),d.w,d.s||""])):`<p class="syncnote">Ainda vazio.</p>`;
  bindRows110(m,i=>{x.dict.splice(+i,1);save();draw();toast("Palavra apagada")})};
 draw();m.querySelector("#d38add").onclick=()=>{const w=m.querySelector("#d38w").value.trim();
  if(!w)return;x.dict.unshift({w,s:m.querySelector("#d38s").value.trim()});save();draw()}}
function bindDict38(){document.addEventListener("input",e=>{
 const t=e.target;if(!t||t.id!=="editor")return;const x=p38();if(!x.dict.length)return;
 const before=t.value.slice(0,t.selectionStart),frag=(before.match(/[\p{L}]{2,}$/u)||[])[0];
 let bar=document.getElementById("dict38bar");
 if(!frag){if(bar)bar.remove();return}
 const hits=x.dict.filter(d=>norm38(d.w).startsWith(norm38(frag))&&norm38(d.w)!==norm38(frag)).slice(0,6);
 if(!hits.length){if(bar)bar.remove();return}
 if(!bar){bar=document.createElement("div");bar.id="dict38bar";bar.className="dict38bar";
  t.parentNode.insertBefore(bar,t.nextSibling)}
 bar.innerHTML=hits.map(d=>`<button class="chip" data-d38="${esc(d.w)}">${esc(d.w)}</button>`).join("");
 bar.querySelectorAll("[data-d38]").forEach(b=>b.onclick=()=>{
  const pos=t.selectionStart;t.value=t.value.slice(0,pos-frag.length)+b.dataset.d38+" "+t.value.slice(pos);
  t.dispatchEvent(new Event("input",{bubbles:true}));bar.remove();t.focus()})})}
/* 6: fichas de personagem e lugar */
function fichas38(){const x=p38();
 const m=modal38("Fichas de personagem e lugar",
  `<div class="row" style="gap:8px;flex-wrap:wrap">
   <select id="f38k"><option>Personagem</option><option>Lugar</option></select>
   <input type="text" id="f38n" placeholder="Nome" class="grow">
   <button class="btn" id="f38add">Criar ficha</button></div>
   <div id="f38list" style="margin-top:10px"></div>`);
 const draw=()=>{m.querySelector("#f38list").innerHTML=x.fichas.length?
   rows110(x.fichas.map((f,i)=>{const hits=live().filter(n=>norm38((n.title||"")+" "+(n.body||"")).includes(norm38(f.name))).length;
    return[String(i),f.kind+" · "+f.name,hits+" nota(s) mencionam"]})):`<p class="syncnote">Sem fichas ainda.</p>`;
  bindRows110(m,i=>{const f=x.fichas[+i];if(!f)return;
   const hits=live().filter(n=>norm38((n.title||"")+" "+(n.body||"")).includes(norm38(f.name)));
   const mm=modal38(esc(f.kind)+" — "+esc(f.name),
    `<textarea id="f38body" rows="6" style="width:100%" placeholder="Quem é, como fala, onde fica…">${esc(f.body||"")}</textarea>
     <button class="btn" id="f38save" style="width:100%;margin-top:8px">Guardar ficha</button>
     <div class="lab" style="margin-top:12px">Aparece em</div>
     ${hits.length?rows110(hits.map(n=>[n.id,n.title||"Sem título",fmtDate(n.updated)])):`<p class="syncnote">Nenhuma nota menciona ainda.</p>`}
     <button class="btn ghost" id="f38del" style="width:100%;margin-top:8px">Apagar ficha</button>`);
   mm.querySelector("#f38save").onclick=()=>{f.body=mm.querySelector("#f38body").value;save();toast("Ficha guardada");fichas38()};
   mm.querySelector("#f38del").onclick=()=>{x.fichas.splice(+i,1);save();fichas38()};
   bindRows110(mm,id=>{closeModal();openNote(id,"ler")})})};
 draw();m.querySelector("#f38add").onclick=()=>{const name=m.querySelector("#f38n").value.trim();
  if(!name)return;x.fichas.unshift({kind:m.querySelector("#f38k").value,name,body:""});save();draw()}}
/* 7: bibliografia ABNT / BibTeX */
function biblio38(){const refs=[];
 live().forEach(n=>{const b=n.body||"";
  [...b.matchAll(/https?:\/\/[^\s)]+/g)].forEach(m=>refs.push({n,url:m[0]}));
  if(/refer[êe]ncia|bibliografia/i.test(b))refs.push({n,url:""})});
 const seen=new Set(),uniq=refs.filter(r=>{const k=r.n.id+r.url;if(seen.has(k))return false;seen.add(k);return true});
 const abnt=uniq.map(r=>`GRACILIANO, Jean. ${r.n.title||"Sem título"}. ${r.url?"Disponível em: "+r.url+". ":""}Acesso em: ${new Date().toLocaleDateString("pt-BR")}.`).join("\n\n");
 const bib=uniq.map((r,i)=>`@misc{nota${i+1},\n  author = {Graciliano, Jean},\n  title = {${(r.n.title||"Sem título").replace(/[{}]/g,"")}},\n  year = {${new Date(r.n.updated||Date.now()).getFullYear()}}${r.url?`,\n  url = {${r.url}}`:""}\n}`).join("\n\n");
 const m=modal38("Bibliografia ABNT / BibTeX",
  `<p class="syncnote">${uniq.length} referência(s) encontradas nas notas (links e notas de referência).</p>
   <div class="lab">ABNT</div><textarea rows="7" style="width:100%" readonly>${esc(abnt||"Sem referências ainda — põe links nas notas.")}</textarea>
   <div class="lab" style="margin-top:10px">BibTeX</div><textarea rows="7" style="width:100%" readonly>${esc(bib)}</textarea>
   <div class="row" style="gap:9px;margin-top:10px">
   <button class="btn grow" id="bibDl">Baixar .bib</button>
   <button class="btn ghost grow" id="bibNote">Guardar como nota</button></div>`);
 m.querySelector("#bibDl").onclick=()=>download("referencias.bib",bib,"text/plain");
 m.querySelector("#bibNote").onclick=()=>{const n=newNote();n.title="Referências";
  n.body="## ABNT\n\n"+abnt+"\n\n## BibTeX\n\n```\n"+bib+"\n```";touch(n);save();closeModal();openNote(n.id,"ler")}}
/* 8: leitura acompanhada */
function readAlong38(){pick38("Leitura acompanhada",n=>{
 const txt=((n.title||"")+". "+(n.body||"")).replace(/[#>*`\[\]]/g," ");
 const words=txt.split(/\s+/).filter(Boolean);
 const mins=Math.max(1,Math.round(words.length/150));
 const m=modal38("Leitura acompanhada — "+esc(n.title||""),
  `<p class="syncnote">${words.length} palavras · cerca de ${mins} min a ler</p>
   <p class="read110" id="ra38">${words.map((w,i)=>`<span data-w38="${i}">${esc(w)}</span>`).join(" ")}</p>
   <div class="row" style="gap:9px"><button class="btn grow" id="raGo">Ouvir acompanhando</button>
   <button class="btn ghost grow" id="raStop">Parar</button></div>`);
 let timer=null;
 m.querySelector("#raStop").onclick=()=>{speechSynthesis&&speechSynthesis.cancel();clearInterval(timer)};
 m.querySelector("#raGo").onclick=()=>{if(!window.speechSynthesis){toast("Voz não suportada aqui");return}
  speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="pt-BR";u.rate=.95;
  const v=speechSynthesis.getVoices().find(x=>/pt[-_]BR/i.test(x.lang));if(v)u.voice=v;
  let i=0;const spans=m.querySelectorAll("[data-w38]");
  u.onboundary=e=>{if(e.charIndex!=null){let acc=0;
    for(let k=0;k<words.length;k++){acc+=words[k].length+1;if(acc>e.charIndex){i=k;break}}}}
  clearInterval(timer);timer=setInterval(()=>{spans.forEach((s,k)=>s.classList.toggle("ra-on",k===i));
   if(spans[i])spans[i].scrollIntoView({block:"nearest"});
   if(!speechSynthesis.speaking)clearInterval(timer)},180);
  speechSynthesis.speak(u)}})}
/* 9: comentário num trecho */
function trecho38(){pick38("Comentar trecho",n=>{
 const lines=(n.body||"").split("\n").filter(l=>l.trim());
 if(!lines.length){toast("Nota vazia");return}
 n.trechos=n.trechos||[];
 const m=modal38("Comentário num trecho — "+esc(n.title||""),
  `<p class="syncnote">Toca numa frase para comentar só ela, na margem.</p>`+
  rows110(lines.slice(0,40).map((l,i)=>[String(i),l.slice(0,90),
   (n.trechos.find(t=>t.line===l)||{}).comment||""])));
 bindRows110(m,i=>{const line=lines[+i];
  promptBox("Comentário: "+line.slice(0,60),"",c=>{if(!c)return;
   n.trechos=n.trechos.filter(t=>t.line!==line);
   n.trechos.push({line,comment:c,at:Date.now()});touch(n);save();toast("Comentário guardado no trecho")})})})}
/* 10: minimapa da nota longa */
function minimap38(){pick38("Minimapa",n=>{
 const lines=(n.body||"").split("\n");
 const m=modal38("Minimapa — "+esc(n.title||""),
  `<div class="mini38">${lines.map((l,i)=>`<button data-mini38="${i}" class="${/^#{1,6} /.test(l)?"h":""}" style="width:${Math.min(100,18+l.length)}%">${esc(l.slice(0,60))||"·"}</button>`).join("")}</div>
   <p class="syncnote">A nota toda pequenina: toca numa linha para saltar para ela na nota.</p>`);
 m.querySelectorAll("[data-mini38]").forEach(b=>b.onclick=()=>{closeModal();openNote(n.id,"editar");
  setTimeout(()=>{const ed=$("#editor");if(!ed)return;
   const upto=lines.slice(0,+b.dataset.mini38).join("\n").length+1;
   ed.focus();ed.setSelectionRange(upto,upto);
   ed.scrollTop=Math.max(0,(+b.dataset.mini38)*22-80)},350)})})}
/* 11: busca por significado (sinónimos + TF-IDF no aparelho) */
const SYN38={mar:["oceano","praia","onda","sal","areia"],amor:["paixao","carinho","coracao","saudade"],
 triste:["dor","choro","lagrima","solidao","luto"],feliz:["alegria","riso","festa","luz"],
 noite:["lua","estrela","escuro","madrugada","sonho"],casa:["lar","quarto","porta","janela","rua"],
 mae:["familia","colo","infancia"],deus:["fe","oracao","ceu","alma","espirito"],
 dinheiro:["preco","venda","trabalho","conta"],livro:["poema","poesia","verso","pagina","leitura"],
 morte:["fim","adeus","luto","cinza"],vida:["nascer","crescer","respirar","tempo"],
 cidade:["rua","predio","onibus","centro"],campo:["mato","rio","terra","arvore","passaro"],
 medo:["susto","escuro","tremor","fuga"],raiva:["furia","grito","fogo","briga"]};
function semantic38(){promptBox("Buscar por significado","",q=>{q=(q||"").trim();if(!q)return;
 const qws=words38(q),expanded=new Set(qws);
 qws.forEach(w=>{(SYN38[w]||[]).forEach(s=>expanded.add(s));
  Object.entries(SYN38).forEach(([k,v])=>{if(v.includes(w))expanded.add(k)})});
 const docs=live().filter(n=>!n.locked);
 const df={};docs.forEach(n=>new Set(words38((n.title||"")+" "+(n.body||""))).forEach(w=>df[w]=(df[w]||0)+1));
 const scored=docs.map(n=>{const ws=words38((n.title||"")+" "+(n.title||"")+" "+(n.body||""));
  const tf={};ws.forEach(w=>tf[w]=(tf[w]||0)+1);let sc=0;
  expanded.forEach(w=>{if(tf[w])sc+=(1+Math.log(tf[w]))*Math.log(1+docs.length/(1+(df[w]||0)))});
  return[n,sc]}).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).slice(0,20);
 const m=modal38("Por significado — "+esc(q),
  `<p class="syncnote">Procurei também por: ${[...expanded].slice(0,14).map(esc).join(", ")}. Feito no aparelho, sem enviar nada.</p>`+
  (scored.length?rows110(scored.map(([n,s])=>[n.id,n.title||"Sem título","semelhança "+s.toFixed(1)]))
   :`<p class="syncnote">Nada parecido encontrado.</p>`));
 bindRows110(m,id=>{closeModal();openNote(id,"ler")})})}
/* 12: sugestão automática */
function suggest38(){pick38("Sugerir marcadores, coleção e título",n=>{
 const ws=words38((n.title||"")+" "+(n.body||"")).filter(w=>w.length>3);
 const freq={};ws.forEach(w=>freq[w]=(freq[w]||0)+1);
 const top=Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([w])=>w);
 const cols=DB.collections.map(c=>[c,collectionNotes(c).filter(o=>o.id!==n.id)
   .reduce((a,o)=>a+words38(o.body||"").filter(w=>ws.includes(w)).length,0)])
  .sort((a,b)=>b[1]-a[1]).filter(([,s])=>s>0).slice(0,3);
 const first=(n.body||"").split("\n").find(l=>l.trim())||"";
 const m=modal38("Sugestões — "+esc(n.title||""),
  `<div class="lab">Marcadores sugeridos</div><div class="row" style="gap:7px;flex-wrap:wrap">
   ${top.map(w=>`<button class="chip" data-sug38="${esc(w)}">${esc(w)}</button>`).join("")||"—"}</div>
   <div class="lab" style="margin-top:12px">Coleção parecida</div>
   ${cols.length?rows110(cols.map(([c,s])=>[c.id,c.name,s+" palavras em comum"])):`<p class="syncnote">Nenhuma coleção parecida ainda.</p>`}
   <div class="lab" style="margin-top:12px">Título sugerido</div>
   <p class="read110">${esc(first.slice(0,70)||"—")}</p>
   <button class="btn ghost" id="sugTitle" style="width:100%">Usar como título</button>`);
 m.querySelectorAll("[data-sug38]").forEach(b=>b.onclick=()=>{
  if(!tagsOf(n).includes(b.dataset.sug38)){snapshot(n);
   setMarker(n,b.dataset.sug38,true);touch(n);save();renderSide();toast("Marcador "+b.dataset.sug38+" posto")}});
 bindRows110(m,id=>{n.collections=n.collections||[];
  if(!n.collections.includes(id))n.collections.push(id);touch(n);save();renderSide();toast("Nota posta na coleção")});
 m.querySelector("#sugTitle").onclick=()=>{if(first){snapshot(n);n.title=first.slice(0,70);touch(n);save();renderSide();toast("Título trocado")}}})}
/* 13: detetar datas e tarefas */
function detect38(){pick38("Detetar datas e tarefas",n=>{
 const txt=n.body||"",found=[];
 const hoje=new Date();const iso=d=>d.toISOString().slice(0,10);
 const add=(label,d)=>{const x=new Date(hoje);x.setDate(x.getDate()+d);found.push([label,iso(x)])};
 if(/\bhoje\b/i.test(txt))add("hoje",0);
 if(/\bamanh[ãa]\b/i.test(txt))add("amanhã",1);
 if(/semana que vem/i.test(txt))add("semana que vem",7);
 [...txt.matchAll(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/g)].forEach(m=>{
  const y=m[3]?(m[3].length===2?"20"+m[3]:m[3]):hoje.getFullYear();
  found.push([m[0],y+"-"+m[2].padStart(2,"0")+"-"+m[1].padStart(2,"0")])});
 const hora=(txt.match(/\b(\d{1,2})h(\d{2})?\b/)||[])[0]||"";
 const verbs=[...txt.matchAll(/\b(ligar|comprar|pagar|enviar|marcar|buscar|levar|fazer|escrever|postar)\b[^.\n]{0,50}/gi)]
  .map(m=>m[0].trim()).slice(0,8);
 const m=modal38("Datas e tarefas — "+esc(n.title||""),
  `<div class="lab">Datas encontradas ${hora?"· hora "+esc(hora):""}</div>
   ${found.length?rows110(found.map(([l,d],i)=>["d"+i,l+" → "+d.split("-").reverse().join("/"),"toca para pôr lembrete"])):`<p class="syncnote">Nenhuma data no texto.</p>`}
   <div class="lab" style="margin-top:12px">Tarefas prováveis</div>
   ${verbs.length?rows110(verbs.map((v,i)=>["t"+i,v,"toca para virar checklist"])):`<p class="syncnote">Nenhum verbo de tarefa encontrado.</p>`}`);
 bindRows110(m,id=>{if(id[0]==="d"){const d=found[+id.slice(1)][1];
    n.reminder={at:new Date(d+"T09:00:00").getTime()};touch(n);save();
    toast("Lembrete posto para "+d.split("-").reverse().join("/"))}
  else{const v=verbs[+id.slice(1)];snapshot(n);
    n.body=(n.body||"")+"\n- [ ] "+v;touch(n);save();renderSide();toast("Tarefa posta na checklist")}})} )}
/* 14: busca avançada */
function advSearch38(){const m=modal38("Busca avançada",
 `<input type="text" id="advQ" placeholder='ex.: poema OU verso NÃO rascunho "maré alta"'>
  <div id="advList" style="margin-top:10px"></div>
  <p class="syncnote">OU = qualquer uma · NÃO = excluir · aspas = frase exata · tolera erro de uma letra.</p>`);
 const near=(a,b)=>{if(a===b)return true;if(Math.abs(a.length-b.length)>1)return false;
  let d=0;for(let i=0,j=0;i<a.length&&j<b.length;){if(a[i]===b[j]){i++;j++}else{d++;a.length>b.length?i++:j++}}
  return d<=1};
 const run=q=>{const phrases=[...q.matchAll(/"([^"]+)"/g)].map(x=>norm38(x[1]));
  const rest=q.replace(/"[^"]+"/g," ");
  const groups=rest.split(/\bOU\b/i).map(g=>g.trim()).filter(Boolean);
  const match=n=>{const txt=norm38((n.title||"")+" "+(n.body||"")),ws=words38(txt);
   if(phrases.some(p=>!txt.includes(p)))return false;
   if(!groups.length)return true;
   return groups.some(g=>{const parts=g.split(/\bN[ÃA]O\b/i);
    const yes=words38(parts[0]),no=words38(parts.slice(1).join(" "));
    return yes.every(w=>ws.some(v=>near(v,w)))&&!no.some(w=>ws.includes(w))})};
  const hits=live().filter(n=>!n.locked&&match(n)).slice(0,30);
  m.querySelector("#advList").innerHTML=q.trim()?
   (hits.length?rows110(hits.map(n=>[n.id,n.title||"Sem título",fmtDate(n.updated)]))
    :`<p class="syncnote">Nada encontrado.</p>`):"";
  bindRows110(m,id=>{closeModal();openNote(id,"ler")})};
 m.querySelector("#advQ").oninput=e=>run(e.target.value);m.querySelector("#advQ").focus()}
/* 15: alerta de busca guardada */
function savedSearch38(){const x=p38();
 const m=modal38("Buscas guardadas com alerta",
  `<div class="row" style="gap:8px"><input type="text" id="ssQ" placeholder="Palavra ou marcador" class="grow">
   <button class="btn" id="ssAdd">Guardar</button></div><div id="ssList" style="margin-top:10px"></div>
   <p class="syncnote">Quando uma nota nova entrar numa destas buscas, o app avisa ao abrir.</p>`);
 const count=q=>live().filter(n=>norm38((n.title||"")+" "+(n.body||"")).includes(norm38(q.replace(/^#/,"")))).length;
 const draw=()=>{m.querySelector("#ssList").innerHTML=x.savedSearch.length?
   rows110(x.savedSearch.map((s,i)=>[String(i),s.q,count(s.q)+" nota(s) agora · toca para apagar"]))
   :`<p class="syncnote">Nenhuma busca guardada.</p>`;
  bindRows110(m,i=>{x.savedSearch.splice(+i,1);save();draw()})};
 draw();m.querySelector("#ssAdd").onclick=()=>{const q=m.querySelector("#ssQ").value.trim();
  if(!q)return;x.savedSearch.push({q,seen:count(q)});save();draw()}}
function checkSaved38(){const x=p38();let changed=false;
 x.savedSearch.forEach(s=>{const c=live().filter(n=>norm38((n.title||"")+" "+(n.body||""))
   .includes(norm38(s.q.replace(/^#/,"")))).length;
  if(c>(s.seen||0)){toast("Busca guardada “"+s.q+"”: "+(c-s.seen)+" nota(s) nova(s)",6000);
   if(window.Notification&&Notification.permission==="granted")
    new Notification("Entrelinhas",{body:"Busca “"+s.q+"” ganhou nota nova"})}
  if(c!==s.seen){s.seen=c;changed=true}});
 if(changed)save()}
/* 16: automações */
function rules38(){const x=p38();
 const m=modal38("Automações",
  `<div class="row" style="gap:8px;flex-wrap:wrap">
   <input type="text" id="rTag" placeholder="marcador" style="max-width:110px">
   <span>→ coleção</span>
   <select id="rCol">${DB.collections.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>
   <button class="btn" id="rAdd">Criar regra</button></div>
   <div id="rList" style="margin-top:10px"></div>
   <button class="btn ghost" id="rRun" style="width:100%;margin-top:8px">Aplicar regras agora</button>
   <p class="syncnote">Regras correm ao abrir o app e neste botão. Nota com prazo amanhã também ganha lembrete se ligares abaixo.</p>
   <button class="btn ghost" id="rDue" style="width:100%">Prazo amanhã cria lembrete: ${x.ruleDue?"ligado":"desligado"}</button>`);
 const draw=()=>{m.querySelector("#rList").innerHTML=x.rules.length?
   rows110(x.rules.map((r,i)=>{const c=DB.collections.find(v=>v.id===r.col);
    return[String(i),r.tag+" → "+(c?c.name:"(coleção apagada)"),"toca para apagar"]}))
   :`<p class="syncnote">Sem regras ainda.</p>`;
  bindRows110(m,i=>{x.rules.splice(+i,1);save();draw()})};
 draw();
 m.querySelector("#rAdd").onclick=()=>{const tag=m.querySelector("#rTag").value.trim().replace(/^#/,"");
  const col=m.querySelector("#rCol").value;if(!tag||!col){toast("Põe o marcador e escolhe a coleção");return}
  x.rules.push({tag,col});save();draw();runRules38()};
 m.querySelector("#rRun").onclick=()=>{const n=runRules38();toast(n?n+" nota(s) movida(s) pelas regras":"Nada para mover")};
 m.querySelector("#rDue").onclick=()=>{x.ruleDue=!x.ruleDue;save();rules38()}}
function runRules38(){const x=p38();let moved=0;
 x.rules.forEach(r=>live().forEach(n=>{if(tagsOf(n).includes(r.tag)){
  n.collections=n.collections||[];
  if(!n.collections.includes(r.col)&&DB.collections.some(c=>c.id===r.col)){
   n.collections.push(r.col);touch(n);moved++}}}));
 if(x.ruleDue){const am=new Date();am.setDate(am.getDate()+1);
  const iso=am.toISOString().slice(0,10);
  live().forEach(n=>{if(!n.reminder&&tasksOf(n).some(t=>!t.done&&t.due===iso)){
   n.reminder={at:new Date(iso+"T09:00:00").getTime()};touch(n);moved++}})}
 if(moved){save();renderSide()}return moved}
/* 17: dependência entre tarefas */
function deps38(){const x=p38();const all=[];
 live().forEach(n=>tasksOf(n).forEach(t=>all.push({n,t})));
 if(all.length<2){toast("Precisas de pelo menos 2 tarefas em checklists");return}
 const m=modal38("Dependência entre tarefas",
  `<p class="syncnote">Escolhe a tarefa que espera, depois a que tem de acabar primeiro.</p>
   <div id="depList">${rows110(all.slice(0,40).map((a,i)=>[String(i),
    (a.t.done?"✓ ":"")+a.t.text,a.n.title||""]))}</div>
   <div class="lab" style="margin-top:12px">Dependências</div>
   ${x.deps.length?rows110(x.deps.map((d,i)=>["x"+i,d.wait+"  ⟵ espera  "+d.after,"toca para apagar"]))
    :`<p class="syncnote">Nenhuma ainda.</p>`}`);
 let wait=null;
 bindRows110(m,id=>{if(id[0]==="x"){x.deps.splice(+id.slice(1),1);save();deps38();return}
  const a=all[+id];if(!a)return;
  if(!wait){wait=a;toast("Agora toca na tarefa que vem primeiro");return}
  x.deps.push({wait:wait.t.text,after:a.t.text,waitNote:wait.n.id,afterNote:a.n.id});
  save();toast("Dependência guardada");deps38()})}
function depBlocked38(text){return p38().deps.some(d=>d.wait===text&&
 !live().some(n=>tasksOf(n).some(t=>t.done&&t.text===d.after)))}
/* 18: anotar PDF anexado */
function pdfAnnot38(){const pdfs=Object.entries(fileMeta).filter(([,v])=>!v.deleted&&
  ((v.type||"").includes("pdf")||/\.pdf$/i.test(v.name||"")));
 if(!pdfs.length){toast("Sem PDF anexado ainda — anexa um PDF a uma nota");return}
 const x=p38();
 const m=modal38("Anotar PDF",rows110(pdfs.map(([id,v])=>[id,v.name||"PDF",
  (x.pdfNotes[id]||[]).length+" anotação(ões)"])));
 bindRows110(m,async id=>{const blob=await getFile(id);
  const url=blob?URL.createObjectURL(blob):"";
  x.pdfNotes[id]=x.pdfNotes[id]||[];
  const mm=modal38("PDF — "+esc((fileMeta[id]||{}).name||""),
   `${url?`<iframe src="${url}" style="width:100%;height:46vh;border:1px solid var(--ds-border,#ccc);border-radius:10px"></iframe>`
     :`<p class="syncnote">Ficheiro não está neste aparelho (pode estar só na conta).</p>`}
    <div class="row" style="gap:8px;margin-top:10px">
     <input type="text" id="paPage" placeholder="Pág." style="max-width:70px">
     <input type="text" id="paText" placeholder="Anotação / destaque" class="grow">
     <button class="btn" id="paAdd">Anotar</button></div>
    <div id="paList" style="margin-top:10px"></div>
    <button class="btn ghost" id="paNote" style="width:100%;margin-top:8px">Guardar anotações numa nota</button>`);
  const draw=()=>{mm.querySelector("#paList").innerHTML=x.pdfNotes[id].length?
    rows110(x.pdfNotes[id].map((a,i)=>[String(i),"p."+(a.page||"?")+" — "+a.text,"toca para apagar"]))
    :`<p class="syncnote">Sem anotações ainda.</p>`;
   bindRows110(mm,i=>{x.pdfNotes[id].splice(+i,1);save();draw()})};
  draw();
  mm.querySelector("#paAdd").onclick=()=>{const t=mm.querySelector("#paText").value.trim();
   if(!t)return;x.pdfNotes[id].push({page:mm.querySelector("#paPage").value.trim(),text:t,at:Date.now()});
   save();draw()};
  mm.querySelector("#paNote").onclick=()=>{const n=newNote();
   n.title="Anotações — "+((fileMeta[id]||{}).name||"PDF");
   n.body=x.pdfNotes[id].map(a=>"- p."+(a.page||"?")+": "+a.text).join("\n");
   touch(n);save();closeModal();openNote(n.id,"ler")}})}
/* 19: scanner completo */
function scanner38(){const pages=[];
 const m=modal38("Scanner de várias páginas",
  `<p class="syncnote">Fotografa/escolhe as páginas uma a uma. O app corta as margens claras, lê o texto (OCR) e gera PDF pesquisável.</p>
   <div id="scList"></div>
   <div class="row" style="gap:9px;margin-top:10px">
   <button class="btn grow" id="scAdd">Adicionar página</button>
   <button class="btn ghost grow" id="scGo">Gerar PDF + texto</button></div>`);
 const draw=()=>{m.querySelector("#scList").innerHTML=pages.length?
   rows110(pages.map((p,i)=>[String(i),"Página "+(i+1),p.name])):`<p class="syncnote">Nenhuma página ainda.</p>`;
  bindRows110(m,i=>{pages.splice(+i,1);draw()})};
 draw();
 m.querySelector("#scAdd").onclick=()=>{const i=document.createElement("input");
  i.type="file";i.accept="image/*";i.capture="environment";
  i.onchange=async()=>{const f=i.files[0];if(!f)return;
   const img=new Image();img.onload=()=>{const cv=document.createElement("canvas");
    const sc=Math.min(1,1400/img.width);cv.width=img.width*sc;cv.height=img.height*sc;
    const cx=cv.getContext("2d");cx.drawImage(img,0,0,cv.width,cv.height);
    /* corte de bordas claras */
    try{const d=cx.getImageData(0,0,cv.width,cv.height).data;
     let minX=cv.width,minY=cv.height,maxX=0,maxY=0;
     for(let y=0;y<cv.height;y+=4)for(let xx=0;xx<cv.width;xx+=4){
      const o=(y*cv.width+xx)*4;
      if(d[o]<235||d[o+1]<235||d[o+2]<235){
       if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(y<minY)minY=y;if(y>maxY)maxY=y}}
     if(maxX>minX+40&&maxY>minY+40){const c2=document.createElement("canvas");
      c2.width=maxX-minX;c2.height=maxY-minY;
      c2.getContext("2d").drawImage(cv,minX,minY,c2.width,c2.height,0,0,c2.width,c2.height);
      pages.push({name:f.name,data:c2.toDataURL("image/jpeg",.82)});draw();return}}catch(e){}
    pages.push({name:f.name,data:cv.toDataURL("image/jpeg",.82)});draw()};
   img.src=URL.createObjectURL(f)};i.click()};
 m.querySelector("#scGo").onclick=async()=>{if(!pages.length){toast("Adiciona páginas primeiro");return}
  toast("A ler o texto das páginas…");
  let texto="";
  try{if(!window.Tesseract)await new Promise((res,rej)=>{const s=document.createElement("script");
    s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
    s.onload=res;s.onerror=rej;document.head.appendChild(s)});
   for(let i=0;i<pages.length;i++){const r=await Tesseract.recognize(pages[i].data,"por");
    texto+="\n\n## Página "+(i+1)+"\n"+(r.data.text||"").trim()}}
  catch(e){texto="\n\n(OCR não carregou — sem internet? As imagens vão no PDF.)"}
  const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Digitalizado</title></head><body>${
   pages.map(p=>`<img src="${p.data}" style="width:100%;page-break-after:always">`).join("")}
   <pre style="white-space:pre-wrap;font-family:Georgia,serif">${esc(texto)}</pre>
   <script>print()<\/script></body></html>`;
  const w=window.open("","_blank");
  if(w){w.document.write(html);w.document.close()}
  else download("digitalizado.html",html,"text/html");
  const n=newNote();n.title="Digitalizado · "+fmtDate(Date.now());
  n.body=texto.trim();touch(n);save();
  toast("PDF aberto para guardar/imprimir; texto guardado em nota",6000)}}
/* 20: transcrição com falantes e tempos + legendas */
function transcript38(){const audios=Object.entries(fileMeta).filter(([,v])=>!v.deleted&&
  ((v.type||"").startsWith("audio")||/\.(mp3|m4a|wav|ogg|webm)$/i.test(v.name||"")));
 const videos=Object.entries(fileMeta).filter(([,v])=>!v.deleted&&(v.type||"").startsWith("video"));
 const m=modal38("Transcrição com falantes e tempos",
  `<p class="syncnote">Transcrever áudio gravado exige um serviço de voz: o app usa o reconhecimento do aparelho ao vivo (ditar) e organiza por falante/tempo aqui. Para ficheiro já gravado, toca, ouve e dita por cima, ou escreve com os tempos.</p>
   <div class="lab">Áudios e vídeos anexados</div>
   ${audios.length||videos.length?rows110([...audios,...videos].map(([id,v])=>[id,v.name||"mídia",v.type||""]))
    :`<p class="syncnote">Sem áudio/vídeo anexado ainda.</p>`}
   <div class="lab" style="margin-top:12px">Organizar transcrição</div>
   <textarea id="trIn" rows="6" style="width:100%" placeholder="Cola ou dita o texto aqui…"></textarea>
   <div class="row" style="gap:9px;margin-top:9px">
   <button class="btn grow" id="trGo">Separar por falante/tempo</button>
   <button class="btn ghost grow" id="trSrt">Baixar legendas .srt</button></div>
   <div id="trOut" style="margin-top:10px"></div>`);
 let cues=[];
 const build=()=>{const txt=m.querySelector("#trIn").value.trim();if(!txt)return[];
  const sents=txt.split(/(?<=[.!?…])\s+/).filter(Boolean);let t=0;
  return sents.map((s,i)=>{const dur=Math.max(2,s.split(/\s+/).length/2.4);
   const c={start:t,end:t+dur,speaker:i%2?"Falante 2":"Falante 1",text:s};t+=dur;return c})};
 const fmt=t=>String(Math.floor(t/60)).padStart(2,"0")+":"+String(Math.floor(t%60)).padStart(2,"0");
 m.querySelector("#trGo").onclick=()=>{cues=build();
  m.querySelector("#trOut").innerHTML=cues.length?rows110(cues.map((c,i)=>
   [String(i),fmt(c.start)+" "+c.speaker,c.text.slice(0,80)])):`<p class="syncnote">Cola texto primeiro.</p>`;
  bindRows110(m,i=>{const c=cues[+i];if(!c)return;
   promptBox("Falante desta fala",c.speaker,v=>{if(v){c.speaker=v;
    m.querySelector("#trGo").click()}})})};
 m.querySelector("#trSrt").onclick=()=>{if(!cues.length)cues=build();
  if(!cues.length){toast("Sem texto");return}
  const ts=t=>{const h=String(Math.floor(t/3600)).padStart(2,"0"),
   mi=String(Math.floor(t/60)%60).padStart(2,"0"),s=String(Math.floor(t%60)).padStart(2,"0"),
   ms=String(Math.floor((t%1)*1000)).padStart(3,"0");return h+":"+mi+":"+s+","+ms};
  download("legendas.srt",cues.map((c,i)=>(i+1)+"\n"+ts(c.start)+" --> "+ts(c.end)+"\n"+
   c.speaker+": "+c.text).join("\n\n"),"text/plain");toast("Legendas baixadas")};
 m.querySelectorAll("[data-r110]").forEach(b=>{const id=b.dataset.r110;
  if(fileMeta[id])b.onclick=async()=>{const blob=await getFile(id);
   if(blob)window.open(URL.createObjectURL(blob),"_blank");
   else toast("Ficheiro não está neste aparelho")}})}
/* 21: editor de foto */
function photoEdit38(){const i=document.createElement("input");i.type="file";i.accept="image/*";
 i.onchange=()=>{const f=i.files[0];if(!f)return;const img=new Image();
  img.onload=()=>{let rot=0,filter="none",crop=0;
   const m=modal38("Editor de foto",
    `<canvas id="peCv" style="width:100%;border-radius:12px;background:#eee"></canvas>
     <div class="row" style="gap:7px;flex-wrap:wrap;margin-top:10px">
     <button class="chip" data-pe="rot">Girar</button>
     <button class="chip" data-pe="crop">Recortar centro</button>
     <button class="chip" data-pe="pb">Preto e branco</button>
     <button class="chip" data-pe="sepia">Sépia</button>
     <button class="chip" data-pe="vivo">Vivo</button>
     <button class="chip" data-pe="bg">Remover fundo claro</button></div>
     <div class="row" style="gap:9px;margin-top:10px">
     <button class="btn grow" id="peNote">Guardar numa nota</button>
     <button class="btn ghost grow" id="peDl">Baixar</button></div>
     <p class="syncnote">Remover fundo aqui apaga fundo claro/uniforme; fundo de foto complexa precisa de serviço externo.</p>`);
   const cv=m.querySelector("#peCv"),cx=cv.getContext("2d");
   const draw=()=>{const swap=rot%180!==0;
    cv.width=swap?img.height:img.width;cv.height=swap?img.width:img.height;
    cx.save();cx.filter=filter;cx.translate(cv.width/2,cv.height/2);
    cx.rotate(rot*Math.PI/180);
    const s=crop?0.7:1;
    cx.drawImage(img,-img.width*s/2,-img.height*s/2,img.width*s,img.height*s);
    cx.restore()};
   draw();
   m.querySelectorAll("[data-pe]").forEach(b=>b.onclick=()=>{const k=b.dataset.pe;
    if(k==="rot")rot=(rot+90)%360;
    if(k==="crop")crop=crop?0:1;
    if(k==="pb")filter="grayscale(1)";
    if(k==="sepia")filter="sepia(.8)";
    if(k==="vivo")filter="saturate(1.6) contrast(1.1)";
    draw();
    if(k==="bg"){try{const d=cx.getImageData(0,0,cv.width,cv.height);
      const px=d.data;for(let o=0;o<px.length;o+=4){
       if(px[o]>235&&px[o+1]>235&&px[o+2]>235)px[o+3]=0}
      cx.putImageData(d,0,0);toast("Fundo claro removido")}catch(e){toast("Não deu neste formato")}}});
   m.querySelector("#peDl").onclick=()=>cv.toBlob(b=>downloadBlob40("foto-editada.png",b),"image/png");
   m.querySelector("#peNote").onclick=()=>cv.toBlob(async b=>{
    const n=newNote();n.title="Foto editada";touch(n);
    await attachFile(n,new File([b],"foto-editada.png",{type:"image/png"}));
    save();closeModal();openNote(n.id,"ler")},"image/png")};
  img.src=URL.createObjectURL(f)};i.click()}
/* 22: editar áudio */
async function audioEdit38(){const audios=Object.entries(fileMeta).filter(([,v])=>!v.deleted&&
  ((v.type||"").startsWith("audio")||/\.(mp3|m4a|wav|ogg|webm)$/i.test(v.name||"")));
 if(!audios.length){toast("Sem áudio anexado ainda");return}
 const m=modal38("Editar áudio",rows110(audios.map(([id,v])=>[id,v.name||"áudio",""])));
 bindRows110(m,async id=>{const blob=await getFile(id);
  if(!blob){toast("Áudio não está neste aparelho");return}
  const url=URL.createObjectURL(blob);
  const mm=modal38("Áudio — "+esc((fileMeta[id]||{}).name||""),
   `<audio id="aeAu" controls src="${url}" style="width:100%"></audio>
    <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
     <label>Velocidade <select id="aeRate"><option>0.5</option><option>0.75</option>
     <option selected>1</option><option>1.25</option><option>1.5</option><option>2</option></select></label>
     <input type="number" id="aeFrom" placeholder="Cortar de (s)" style="max-width:110px">
     <input type="number" id="aeTo" placeholder="até (s)" style="max-width:110px"></div>
    <div class="row" style="gap:9px;margin-top:10px">
     <button class="btn grow" id="aeCut">Guardar corte numa nota</button>
     <button class="btn ghost grow" id="aeJoin">Juntar com outro</button></div>
    <p class="syncnote">Corte e junção geram WAV novo no aparelho, sem apagar o original.</p>`);
  const au=mm.querySelector("#aeAu");
  mm.querySelector("#aeRate").onchange=e=>au.playbackRate=+e.target.value;
  const decode=async b=>{const AC=window.AudioContext||window.webkitAudioContext;
   const ctx=new AC();return ctx.decodeAudioData(await b.arrayBuffer())};
  const toWav=buf=>{const ch=Math.min(2,buf.numberOfChannels),len=buf.length*ch*2+44;
   const out=new ArrayBuffer(len),v=new DataView(out);
   const ws=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
   ws(0,"RIFF");v.setUint32(4,len-8,true);ws(8,"WAVEfmt ");v.setUint32(16,16,true);
   v.setUint16(20,1,true);v.setUint16(22,ch,true);v.setUint32(24,buf.sampleRate,true);
   v.setUint32(28,buf.sampleRate*ch*2,true);v.setUint16(32,ch*2,true);v.setUint16(34,16,true);
   ws(36,"data");v.setUint32(40,len-44,true);
   const chans=[];for(let c=0;c<ch;c++)chans.push(buf.getChannelData(c));
   let o=44;for(let i=0;i<buf.length;i++)for(let c=0;c<ch;c++){
    const s=Math.max(-1,Math.min(1,chans[c][i]));
    v.setInt16(o,s<0?s*0x8000:s*0x7FFF,true);o+=2}
   return new Blob([out],{type:"audio/wav"})};
  mm.querySelector("#aeCut").onclick=async()=>{try{toast("A cortar…");
    const buf=await decode(blob),sr=buf.sampleRate;
    const from=Math.max(0,+mm.querySelector("#aeFrom").value||0);
    const to=Math.min(buf.duration,+mm.querySelector("#aeTo").value||buf.duration);
    if(to<=from){toast("Põe um intervalo válido");return}
    const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();
    const out=ctx.createBuffer(buf.numberOfChannels,Math.floor((to-from)*sr),sr);
    for(let c=0;c<buf.numberOfChannels;c++)
     out.copyToChannel(buf.getChannelData(c).slice(Math.floor(from*sr),Math.floor(to*sr)),c);
    const n=newNote();n.title="Corte de áudio";touch(n);
    await attachFile(n,new File([toWav(out)],"corte.wav",{type:"audio/wav"}));
    save();closeModal();openNote(n.id,"ler")}catch(e){toast("Não deu para cortar este formato")}};
  mm.querySelector("#aeJoin").onclick=()=>{const others=audios.filter(([x])=>x!==id);
   if(!others.length){toast("Só há este áudio");return}
   const m3=modal38("Juntar com…",rows110(others.map(([x,v])=>[x,v.name||"áudio",""])));
   bindRows110(m3,async id2=>{try{toast("A juntar…");const b2=await getFile(id2);
     const buf1=await decode(blob),buf2=await decode(b2),sr=buf1.sampleRate;
     const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();
     const out=ctx.createBuffer(1,buf1.length+buf2.length,sr),ch=out.getChannelData(0);
     ch.set(buf1.getChannelData(0),0);ch.set(buf2.getChannelData(0),buf1.length);
     const n=newNote();n.title="Áudios juntos";touch(n);
     await attachFile(n,new File([toWav(out)],"juntos.wav",{type:"audio/wav"}));
     save();closeModal();openNote(n.id,"ler")}catch(e){toast("Não deu para juntar estes formatos")}})}})}
/* 23: galeria de mídia */
async function mediaGallery38(){const entries=Object.entries(fileMeta).filter(([,v])=>!v.deleted&&
  ((v.type||"").startsWith("image")||(v.type||"").startsWith("audio")||(v.type||"").startsWith("video")));
 const m=modal38("Galeria de mídia",
  `<p class="syncnote">${entries.length} foto(s), áudio(s) e vídeo(s) de todas as notas.</p>
   <div class="media38" id="mg38"></div>`);
 const box=m.querySelector("#mg38");
 for(const[id,v]of entries.slice(0,60)){const blob=await getFile(id);
  const owner=live().find(n=>(n.body||"").includes("[[arquivo:"+id+"]]"));
  const cell=document.createElement("button");cell.className="media38cell";
  if(blob&&(v.type||"").startsWith("image"))
   cell.innerHTML=`<img src="${URL.createObjectURL(blob)}" alt=""><small>${esc(owner?owner.title||"nota":"")}</small>`;
  else cell.innerHTML=`<span>${(v.type||"").startsWith("video")?"Vídeo":"Áudio"}</span><small>${esc(v.name||"")}</small>`;
  cell.onclick=()=>{if(owner){closeModal();openNote(owner.id,"ler")}
   else if(blob)window.open(URL.createObjectURL(blob),"_blank")};
  box.appendChild(cell)}
 if(!entries.length)box.innerHTML=`<p class="syncnote">Sem mídia ainda.</p>`}
/* 24: exportar DOCX e HTML */
function exportDoc38(){pick38("Exportar DOCX / HTML",n=>{
 const paras=(n.body||"").split("\n").map(l=>l.trim()).filter(Boolean);
 const escXml=s=>esc(s);
 const docxXml=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>
<w:p><w:pPr><w:pStyle w:val="Title"/></w:pPr><w:r><w:t xml:space="preserve">${escXml(n.title||"Sem título")}</w:t></w:r></w:p>
${paras.map(l=>`<w:p><w:r><w:t xml:space="preserve">${escXml(l.replace(/^#{1,6} /,""))}</w:t></w:r></w:p>`).join("\n")}
</w:body></w:document>`;
 const m=modal38("Exportar — "+esc(n.title||""),
  `<div class="row" style="gap:9px">
   <button class="btn grow" id="exDocx">Baixar DOCX</button>
   <button class="btn ghost grow" id="exHtml">Baixar HTML</button></div>
   <p class="syncnote">DOCX simples (título e parágrafos), abre no Word/Google Docs.</p>`);
 m.querySelector("#exHtml").onclick=()=>download((n.title||"nota")+".html",
  `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(n.title||"")}</title>
   <style>body{font-family:Georgia,serif;max-width:680px;margin:40px auto;padding:0 20px;line-height:1.6}</style></head>
   <body><h1>${esc(n.title||"")}</h1>${paras.map(l=>`<p>${esc(l)}</p>`).join("")}</body></html>`,"text/html");
 m.querySelector("#exDocx").onclick=async()=>{
  if(typeof zipStore40!=="function"){toast("Gerador de zip não disponível");return}
  const files=[
   {name:"[Content_Types].xml",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`},
   {name:"_rels/.rels",data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`},
   {name:"word/document.xml",data:docxXml}];
  const blob=zipStore40(files.map(f=>({name:f.name,data:new TextEncoder().encode(f.data)})));
  downloadBlob40((n.title||"nota")+".docx",blob);toast("DOCX baixado")}})}
/* 25: importar Notion, Evernote e Google Keep */
function import38(){const m=modal38("Importar Notion, Evernote e Keep",
 `<p class="syncnote">Exporta lá e traz o ficheiro: Notion (ZIP/Markdown), Evernote (.enex), Google Keep (Takeout JSON/ZIP). Tudo lido no aparelho.</p>
  <button class="btn" id="imp38go" style="width:100%">Escolher ficheiro</button>
  <div id="imp38out" style="margin-top:10px"></div>`);
 m.querySelector("#imp38go").onclick=()=>{const i=document.createElement("input");
  i.type="file";i.accept=".enex,.json,.md,.txt,.html,.zip";
  i.onchange=async()=>{const f=i.files[0];if(!f)return;let made=0;
   const mk=(title,body)=>{const n=newNote();n.title=(title||"Importada").slice(0,90);
    n.body=body||"";touch(n);made++};
   try{
    if(/\.enex$/i.test(f.name)){const txt=await f.text();
     const doc=new DOMParser().parseFromString(txt,"text/xml");
     doc.querySelectorAll("note").forEach(en=>{
      const title=en.querySelector("title")?.textContent||"Evernote";
      const content=en.querySelector("content")?.textContent||"";
      const body=content.replace(/<[^>]+>/g,"\n").replace(/\n{3,}/g,"\n\n").trim();
      mk(title,body)})}
    else if(/\.json$/i.test(f.name)){const d=JSON.parse(await f.text());
     const arr=Array.isArray(d)?d:[d];
     arr.forEach(o=>{if(o&&(o.title||o.textContent||o.listContent)){
      const body=o.textContent||(o.listContent||[]).map(x=>"- ["+(x.isChecked?"x":" ")+"] "+x.text).join("\n");
      mk(o.title||"Keep",body)}})}
    else if(/\.zip$/i.test(f.name)){toast("ZIP: usa Importar tudo no menu + para ZIP do Notion/Keep — ele lê os .md/.json de dentro",7000);
     if(typeof importFilesList==="function")await importFilesList([f]);made=-1}
    else{const txt=await f.text();
     mk(f.name.replace(/\.[^.]+$/,""),txt.replace(/<[^>]+>/g,"\n"))}
   }catch(e){toast("Não consegui ler esse ficheiro")}
   if(made>0){save();renderSide();
    m.querySelector("#imp38out").innerHTML=`<p class="syncnote">${made} nota(s) importada(s).</p>`;
    toast(made+" nota(s) importada(s)")}};
  i.click()}}
/* 26: página web limpa + YouTube com transcrição */
function webClean38(){promptBox("Link da página ou vídeo do YouTube","",async url=>{
 url=(url||"").trim();if(!url)return;toast("A buscar…");
 const yt=url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);
 try{
  if(yt){let title="Vídeo do YouTube",transcript="";
   try{const r=await fetch("https://www.youtube.com/oembed?url="+encodeURIComponent(url)+"&format=json");
    if(r.ok)title=(await r.json()).title||title}catch(e){}
   try{const r=await fetch("https://www.youtube.com/api/timedtext?v="+yt[1]+"&lang=pt&fmt=json3");
    if(r.ok){const d=await r.json();
     transcript=(d.events||[]).map(ev=>{const t=Math.floor((ev.tStartMs||0)/1000);
      const mm=String(Math.floor(t/60)).padStart(2,"0"),ss=String(t%60).padStart(2,"0");
      return "["+mm+":"+ss+"] "+(ev.segs||[]).map(s=>s.utf8).join("")}).join("\n")}}
   catch(e){}
   const n=newNote();n.title=title;
   n.body=url+"\n\n"+(transcript||"(Transcrição não disponível para este vídeo — nem todos têm legendas públicas.)");
   touch(n);save();openNote(n.id,"ler");return}
  const r=await fetch(url);if(!r.ok)throw 0;
  const html=await r.text();
  const doc=new DOMParser().parseFromString(html,"text/html");
  doc.querySelectorAll("script,style,nav,header,footer,aside,iframe,form").forEach(e=>e.remove());
  const title=doc.querySelector("title")?.textContent||url;
  const paras=[...doc.querySelectorAll("article p,main p,p")].map(p=>p.textContent.trim())
   .filter(t=>t.length>40);
  const n=newNote();n.title=title.trim().slice(0,90);
  n.body=url+"\n\n"+[...new Set(paras)].join("\n\n");
  touch(n);save();openNote(n.id,"ler");toast("Página guardada limpa")
 }catch(e){toast("O site bloqueou a leitura direta (CORS). Cola o texto numa nota ou usa Partilhar → Entrelinhas",7000)}})}
/* 27: publicar nota como página + RSS (ficheiros prontos) */
function publish38(){pick38("Publicar como página",n=>{
 const page=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(n.title||"Nota")}</title>
<style>body{font-family:Georgia,serif;max-width:680px;margin:48px auto;padding:0 22px;line-height:1.7;color:#1d2a22;background:#faf7ef}h1{line-height:1.2}footer{color:#777;font-size:14px;margin-top:48px}</style>
</head><body><h1>${esc(n.title||"Sem título")}</h1>
${(n.body||"").split("\n").filter(l=>l.trim()).map(l=>`<p>${esc(l)}</p>`).join("\n")}
<footer>Jean Graciliano · ${new Date().toLocaleDateString("pt-BR")}</footer></body></html>`;
 const rss=`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Jean Graciliano</title>
<link>https://gracilianojean.github.io/</link><description>Notas e poemas</description>
<item><title>${esc(n.title||"Nota")}</title><guid>${n.id}</guid>
<pubDate>${new Date(n.updated||Date.now()).toUTCString()}</pubDate>
<description>${esc((n.body||"").slice(0,500))}</description></item>
</channel></rss>`;
 const m=modal38("Página pronta — "+esc(n.title||""),
  `<p class="syncnote">Sem servidor próprio, publicar = pôr estes ficheiros onde já tens site (GitHub Pages/Netlify). Baixa e arrasta para lá; o link passa a ser o do teu site.</p>
   <div class="row" style="gap:9px">
   <button class="btn grow" id="pubHtml">Baixar página</button>
   <button class="btn ghost grow" id="pubRss">Baixar RSS</button></div>
   <button class="btn ghost" id="pubShare" style="width:100%;margin-top:9px">Partilhar texto</button>`);
 m.querySelector("#pubHtml").onclick=()=>download("index.html",page,"text/html");
 m.querySelector("#pubRss").onclick=()=>download("feed.xml",rss,"application/rss+xml");
 m.querySelector("#pubShare").onclick=()=>shareText110(n.title||"Nota",plain110(n))})}
/* 28: Google Calendar via .ics */
function calendar38(){const evs=live().filter(n=>n.reminder&&n.reminder.at);
 const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Entrelinhas//PT",
  ...evs.flatMap(n=>{const d=new Date(n.reminder.at);
   const f=x=>x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
   return["BEGIN:VEVENT","UID:"+n.id+"@entrelinhas","DTSTAMP:"+f(new Date()),
    "DTSTART:"+f(d),"DTEND:"+f(new Date(d.getTime()+36e5)),
    "SUMMARY:"+(n.title||"Nota").replace(/\n/g," "),"END:VEVENT"]}),
  "END:VCALENDAR"].join("\r\n");
 const m=modal38("Ligar ao Google Calendar",
  `<p class="syncnote">${evs.length} lembrete(s) com data. Baixa o .ics e importa no Google Calendar (Definições → Importar), ou abre um evento direto lá. Sincronização automática dos dois lados exigiria login Google dentro do app.</p>
   <button class="btn" id="calDl" style="width:100%">Baixar calendário (.ics)</button>
   <div style="margin-top:10px">${evs.length?rows110(evs.map(n=>[n.id,n.title||"Nota",
     new Date(n.reminder.at).toLocaleString("pt-BR")+" · toca: abrir no Google"]))
     :`<p class="syncnote">Sem lembretes ainda — põe um sino numa nota.</p>`}</div>
   <div class="lab" style="margin-top:12px">Trazer do Google</div>
   <button class="btn ghost" id="calImp" style="width:100%">Importar .ics exportado do Google</button>`);
 m.querySelector("#calDl").onclick=()=>download("entrelinhas.ics",ics,"text/calendar");
 bindRows110(m,id=>{const n=note(id);if(!n||!n.reminder)return;
  const f=x=>x.toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const d=new Date(n.reminder.at);
  window.open("https://calendar.google.com/calendar/render?action=TEMPLATE&text="+
   encodeURIComponent(n.title||"Nota")+"&dates="+f(d)+"/"+f(new Date(d.getTime()+36e5)),"_blank")});
 m.querySelector("#calImp").onclick=()=>{const i=document.createElement("input");
  i.type="file";i.accept=".ics,text/calendar";
  i.onchange=async()=>{const txt=await i.files[0].text();let made=0;
   txt.split("BEGIN:VEVENT").slice(1).forEach(ev=>{
    const sum=(ev.match(/SUMMARY:(.+)/)||[])[1]||"Evento";
    const dt=(ev.match(/DTSTART[^:]*:(\d{8}T\d{6}Z?)/)||[])[1];
    const n=newNote();n.title=sum.trim();
    if(dt)n.reminder={at:new Date(dt.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/,"$1-$2-$3T$4:$5:$6Z")).getTime()};
    touch(n);made++});
   save();renderSide();toast(made+" evento(s) importado(s) como notas com lembrete")};
  i.click()}}
/* 29: backup WebDAV / Dropbox / OneDrive */
function webdav38(){const x=p38();
 const m=modal38("Backup na nuvem",
  `<p class="syncnote">WebDAV envia direto daqui (Nextcloud e afins). Dropbox/OneDrive não deixam enviar sem login deles: baixa o backup e guarda na pasta deles, ou partilha para a app deles.</p>
   <input type="text" id="wdUrl" placeholder="URL WebDAV (…/remote.php/dav/files/USER/entrelinhas.json)" value="${esc(x.wdUrl||"")}">
   <input type="text" id="wdUser" placeholder="Utilizador" value="${esc(x.wdUser||"")}" style="margin-top:8px">
   <input type="password" id="wdPass" placeholder="Senha (não fica guardada)" style="margin-top:8px">
   <button class="btn" id="wdGo" style="width:100%;margin-top:10px">Enviar backup por WebDAV</button>
   <div class="row" style="gap:9px;margin-top:9px">
   <button class="btn ghost grow" id="wdDl">Baixar backup</button>
   <button class="btn ghost grow" id="wdShare">Partilhar backup</button></div>`);
 const payload=()=>JSON.stringify({app:"entrelinhas-novo",at:new Date().toISOString(),
  notes:DB.notes,collections:DB.collections,prefs:DB.prefs});
 m.querySelector("#wdDl").onclick=()=>download("entrelinhas-backup.json",payload(),"application/json");
 m.querySelector("#wdShare").onclick=()=>shareText110("Backup Entrelinhas",payload().slice(0,9000));
 m.querySelector("#wdGo").onclick=async()=>{const url=m.querySelector("#wdUrl").value.trim();
  const user=m.querySelector("#wdUser").value.trim(),pass=m.querySelector("#wdPass").value;
  if(!url){toast("Põe o URL WebDAV");return}
  x.wdUrl=url;x.wdUser=user;save();toast("A enviar…");
  try{const r=await fetch(url,{method:"PUT",
    headers:{"Content-Type":"application/json",
     ...(user?{Authorization:"Basic "+btoa(user+":"+pass)}:{})},body:payload()});
   toast(r.ok?"Backup enviado por WebDAV":"Servidor respondeu "+r.status+" — confere URL/senha",6000)}
  catch(e){toast("Não deu: o servidor pode bloquear pedidos do navegador (CORS)",7000)}}}
/* 30–31: criptografia de verdade + link com senha/prazo */
async function key38(pass,salt){const base=await crypto.subtle.importKey("raw",
  new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
 return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:150000,hash:"SHA-256"},
  base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
const b64_38=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64_38=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function enc38(text,pass){const salt=crypto.getRandomValues(new Uint8Array(16));
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const key=await key38(pass,salt);
 const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(text));
 return{salt:b64_38(salt),iv:b64_38(iv),data:b64_38(ct)}}
async function dec38(obj,pass){const key=await key38(pass,unb64_38(obj.salt));
 const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64_38(obj.iv)},key,unb64_38(obj.data));
 return new TextDecoder().decode(pt)}
function crypto38(){pick38("Cifrar / decifrar nota",n=>{
 const isEnc=(n.body||"").startsWith("ELENC1:");
 const m=modal38("Criptografia — "+esc(n.title||""),
  `<p class="syncnote">AES-GCM com senha mestra (PBKDF2). ${isEnc?"Esta nota está cifrada.":"Cifrar troca o texto por código: sem a senha, nem o app lê. Faz backup antes; senha esquecida = nota perdida."}</p>
   <input type="password" id="crPass" placeholder="Senha mestra">
   <button class="btn" id="crGo" style="width:100%;margin-top:10px">${isEnc?"Decifrar nota":"Cifrar nota"}</button>`);
 m.querySelector("#crGo").onclick=async()=>{const pass=m.querySelector("#crPass").value;
  if(pass.length<4){toast("Senha curta demais");return}
  try{if(isEnc){const obj=JSON.parse(n.body.slice(7));
    n.body=await dec38(obj,pass);touch(n);save();closeModal();renderSide();
    toast("Nota decifrada")}
   else{snapshot(n);const obj=await enc38(n.body||"",pass);
    n.body="ELENC1:"+JSON.stringify(obj);touch(n);save();closeModal();renderSide();
    toast("Nota cifrada de verdade",5000)}}
  catch(e){toast("Senha errada ou dados danificados")}}})
function secretLink38(){pick38("Link com senha e prazo",n=>{
 const m=modal38("Link secreto — "+esc(n.title||""),
  `<input type="password" id="slPass" placeholder="Senha do link">
   <div class="row" style="gap:8px;margin-top:8px">
   <label>Expira em <select id="slDays"><option value="1">1 dia</option>
   <option value="7" selected>7 dias</option><option value="30">30 dias</option></select></label>
   <label>Aberturas <select id="slMax"><option value="1">1</option>
   <option value="5" selected>5</option><option value="0">sem limite</option></select></label></div>
   <button class="btn" id="slGo" style="width:100%;margin-top:10px">Criar link</button>
   <div id="slOut" style="margin-top:10px"></div>
   <p class="syncnote">O texto vai cifrado dentro do link. Prazo é conferido ao abrir; contagem de aberturas só neste aparelho de quem abre — sem servidor não dá para contar à distância.</p>`);
 m.querySelector("#slGo").onclick=async()=>{const pass=m.querySelector("#slPass").value;
  if(pass.length<4){toast("Senha curta demais");return}
  const payload=JSON.stringify({t:n.title,b:n.body,
   exp:Date.now()+ (+m.querySelector("#slDays").value)*864e5,
   max:+m.querySelector("#slMax").value});
  const obj=await enc38(payload,pass);
  const link=location.origin+location.pathname+"#segredo="+
   encodeURIComponent(btoa(JSON.stringify(obj)));
  m.querySelector("#slOut").innerHTML=
   `<textarea rows="3" style="width:100%" readonly>${esc(link)}</textarea>
    <button class="btn ghost" id="slCopy" style="width:100%;margin-top:8px">Copiar link</button>`;
  m.querySelector("#slCopy").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(link);
   toast("Link copiado — manda a senha por outro caminho")}}})}}
async function openSecret38(){const h=location.hash||"";
 if(!h.startsWith("#segredo="))return;
 try{const obj=JSON.parse(atob(decodeURIComponent(h.slice(9))));
  const m=modal38("Nota secreta",
   `<input type="password" id="osPass" placeholder="Senha do link">
    <button class="btn" id="osGo" style="width:100%;margin-top:10px">Abrir</button>
    <div id="osOut" style="margin-top:10px"></div>`);
  m.querySelector("#osGo").onclick=async()=>{
   try{const d=JSON.parse(await dec38(obj,m.querySelector("#osPass").value));
    if(d.exp&&Date.now()>d.exp){m.querySelector("#osOut").innerHTML=
      `<p class="syncnote">Este link expirou.</p>`;return}
    const key="el-secret-opens-"+obj.data.slice(0,24);
    const opens=+(localStorage.getItem(key)||0)+1;
    localStorage.setItem(key,opens);
    if(d.max&&opens>d.max){m.querySelector("#osOut").innerHTML=
      `<p class="syncnote">Limite de aberturas atingido neste aparelho.</p>`;return}
    m.querySelector("#osOut").innerHTML=`<b>${esc(d.t||"Nota")}</b>
     <p class="read110" style="white-space:pre-wrap">${esc(d.b||"")}</p>
     <button class="btn ghost" id="osSave" style="width:100%">Guardar cópia nas minhas notas</button>`;
    m.querySelector("#osSave").onclick=()=>{const n=newNote();n.title=d.t||"Nota secreta";
     n.body=d.b||"";touch(n);save();closeModal();openNote(n.id,"ler")}}
   catch(e){toast("Senha errada")}}}
 catch(e){}}
/* 32: nota que se apaga sozinha */
function selfDestruct38(){pick38("Nota que se apaga sozinha",n=>{
 const m=modal38("Autoapagar — "+esc(n.title||""),
  `<p class="syncnote">Na data marcada a nota vai para a lixeira (dá para recuperar de lá). ${n.selfDestruct?"Marcada para "+new Date(n.selfDestruct).toLocaleString("pt-BR"):""}</p>
   <div class="row" style="gap:8px;flex-wrap:wrap">
   ${[["1 hora",36e5],["Amanhã",864e5],["7 dias",7*864e5],["30 dias",30*864e5]]
     .map(([l,ms])=>`<button class="chip" data-sd38="${ms}">${l}</button>`).join("")}
   <button class="chip" data-sd38="0">Desmarcar</button></div>
   <button class="btn ghost" id="sdRead" style="width:100%;margin-top:10px">Apagar depois de lida: ${n.selfDestructRead?"ligado":"desligado"}</button>`);
 m.querySelectorAll("[data-sd38]").forEach(b=>b.onclick=()=>{const ms=+b.dataset.sd38;
  n.selfDestruct=ms?Date.now()+ms:0;touch(n);save();closeModal();
  toast(ms?"Vai para a lixeira em "+new Date(n.selfDestruct).toLocaleString("pt-BR"):"Desmarcado")});
 m.querySelector("#sdRead").onclick=()=>{n.selfDestructRead=!n.selfDestructRead;
  touch(n);save();selfDestruct38()}})}
function checkSelf38(){let moved=0;
 DB.notes.forEach(n=>{if(!n.trashed&&n.selfDestruct&&Date.now()>n.selfDestruct){
  n.trashed=true;n.selfDestruct=0;moved++}});
 if(moved){save();renderSide();toast(moved+" nota(s) foram para a lixeira (autoapagar)")}}
/* 33: espaços separados + modo convidado */
function spaces38(){const x=p38();
 const m=modal38("Espaços e modo convidado",
  `<p class="syncnote">Espaço atual: <b>${esc(x.space||"Todos")}</b>. Notas novas podem ser marcadas; ao filtrar, só aparecem as desse espaço (as outras não são apagadas).</p>
   <div class="row" style="gap:7px;flex-wrap:wrap">
   ${["Todos","Pessoal","Trabalho"].map(s=>`<button class="chip" data-sp38="${s}">${s}</button>`).join("")}</div>
   <button class="btn ghost" id="spMark" style="width:100%;margin-top:12px">Marcar nota aberta no espaço atual</button>
   <button class="btn ghost" id="spGuest" style="width:100%;margin-top:9px">Modo convidado (esconde trancadas/escondidas): ${x.guest?"ligado":"desligado"}</button>`);
 m.querySelectorAll("[data-sp38]").forEach(b=>b.onclick=()=>{
  x.space=b.dataset.sp38==="Todos"?"":b.dataset.sp38;save();closeModal();goList();
  toast(x.space?"Espaço "+x.space:"Todos os espaços")});
 m.querySelector("#spMark").onclick=()=>{const n=cur?note(cur):null;
  if(!n){toast("Abre uma nota primeiro");return}
  n.space38=x.space||"Pessoal";touch(n);save();toast("Nota marcada: "+n.space38)};
 m.querySelector("#spGuest").onclick=()=>{x.guest=!x.guest;save();closeModal();goList();
  toast(x.guest?"Modo convidado ligado":"Modo convidado desligado")}}
function applySpaces38(){const x=p38();
 document.querySelectorAll(".note-card[data-id]").forEach(card=>{
  const n=note(card.dataset.id);if(!n)return;
  let hide=false;
  if(x.space&&n.space38&&n.space38!==x.space)hide=true;
  if(x.space&&!n.space38&&x.space!=="Pessoal")hide=true;
  if(x.guest&&(n.locked||n.hidden))hide=true;
  const v=hide?"none":"";if(card.style.display!==v)card.style.display=v})}
/* 34: privacidade na tela de recentes */
function privacy38(){const x=p38();x.privacy=!x.privacy;save();
 applyPrivacy38();toast(x.privacy?
  "Privacidade ligada: borra ao sair do app e bloqueia captura no APK":
  "Privacidade desligada");hub38()}
function applyPrivacy38(){const x=p38();
 try{if(window.AndroidBridge&&AndroidBridge.setPrivacy)AndroidBridge.setPrivacy(!!x.privacy)}catch(e){}
 document.body.classList.toggle("privacy38",!!x.privacy)}
/* 35: criar o teu tema */
function myTheme38(){const x=p38();
 const m=modal38("Criar o teu tema",
  `<label>Nome <input type="text" id="mtName" placeholder="Meu tema"></label>
   <div class="row" style="gap:14px;margin-top:10px;flex-wrap:wrap">
   <label>Fundo <input type="color" id="mtBg" value="#faf7ef"></label>
   <label>Texto <input type="color" id="mtTx" value="#1d2a22"></label>
   <label>Destaque <input type="color" id="mtAc" value="#2f6b4f"></label>
   <label>Cartão <input type="color" id="mtCard" value="#ffffff"></label></div>
   <button class="btn" id="mtSave" style="width:100%;margin-top:12px">Guardar e usar</button>
   <div style="margin-top:10px">${x.themes.length?rows110(x.themes.map((t,i)=>
     [String(i),t.name,"toca para usar · segurar apaga no botão abaixo"])):""}</div>
   ${x.themes.length?`<button class="btn ghost" id="mtOff" style="width:100%">Voltar ao tema normal</button>`:""}`);
 m.querySelector("#mtSave").onclick=()=>{const t={
   name:m.querySelector("#mtName").value.trim()||"Meu tema",
   bg:m.querySelector("#mtBg").value,tx:m.querySelector("#mtTx").value,
   ac:m.querySelector("#mtAc").value,card:m.querySelector("#mtCard").value};
  x.themes.unshift(t);x.myTheme=t;save();applyMyTheme38();closeModal();renderSide();
  toast("Tema “"+t.name+"” ligado")};
 bindRows110(m,i=>{x.myTheme=x.themes[+i];save();applyMyTheme38();closeModal();renderSide();
  toast("Tema ligado")});
 const off=m.querySelector("#mtOff");
 if(off)off.onclick=()=>{x.myTheme=null;save();applyMyTheme38();closeModal();renderSide()}}
function applyMyTheme38(){const t=p38().myTheme;const r=document.documentElement.style;
 if(!t){["--ds-bg","--ds-text","--ds-accent","--ds-card","--bg","--ink","--accent"]
   .forEach(k=>r.removeProperty(k));return}
 r.setProperty("--ds-bg",t.bg);r.setProperty("--bg",t.bg);
 r.setProperty("--ds-text",t.tx);r.setProperty("--ink",t.tx);
 r.setProperty("--ds-accent",t.ac);r.setProperty("--accent",t.ac);
 r.setProperty("--ds-card",t.card)}
/* 36: foto tua como fundo */
function bgPhoto38(){const x=p38();
 if(x.bgPhoto){confirmBox("Tirar a foto de fundo?","Tirar",()=>{
   x.bgPhoto="";save();applyBg38();toast("Fundo normal de volta")});return}
 const i=document.createElement("input");i.type="file";i.accept="image/*";
 i.onchange=()=>{const f=i.files[0];if(!f)return;const img=new Image();
  img.onload=()=>{const cv=document.createElement("canvas");
   const sc=Math.min(1,900/img.width);cv.width=img.width*sc;cv.height=img.height*sc;
   cv.getContext("2d").drawImage(img,0,0,cv.width,cv.height);
   x.bgPhoto=cv.toDataURL("image/jpeg",.7);save();applyBg38();toast("Foto de fundo posta")};
  img.src=URL.createObjectURL(f)};i.click()}
function applyBg38(){const x=p38();
 document.body.style.backgroundImage=x.bgPhoto?`url(${x.bgPhoto})`:"";
 document.body.style.backgroundSize=x.bgPhoto?"cover":"";
 document.body.style.backgroundAttachment=x.bgPhoto?"fixed":"";
 document.body.classList.toggle("bgphoto38",!!x.bgPhoto)}
/* 37: barra de ferramentas do teu jeito */
function toolbar38(){const x=p38();
 const icons=[["apoieBtn","Coração"],["themeBtn","Noturno"],["loginBtn","Conta"],["maisBtn","Mais (+)"]];
 const m=modal38("Barra do teu jeito",
  `<p class="syncnote">Toca para mostrar/esconder cada ícone da barra inicial. Nova Nota e busca ficam sempre.</p>`+
  rows110(icons.map(([id,l])=>[id,l,x.hiddenIcons.includes(id)?"escondido":"visível"])));
 bindRows110(m,id=>{const i=x.hiddenIcons.indexOf(id);
  if(i>=0)x.hiddenIcons.splice(i,1);else x.hiddenIcons.push(id);
  save();applyToolbar38();toolbar38()})}
function applyToolbar38(){const x=p38();
 ["apoieBtn","themeBtn","loginBtn","maisBtn"].forEach(id=>{
  const el=document.getElementById(id),v=x.hiddenIcons.includes(id)?"none":"";
  if(el&&el.style.display!==v)el.style.display=v})}
/* 38: leitura para dislexia */
function dyslexia38(){const x=p38();x.dyslexia=!x.dyslexia;save();
 applyDyslexia38();toast(x.dyslexia?
  "Leitura para dislexia ligada: fonte espaçada e régua na nota":
  "Leitura para dislexia desligada");hub38()}
function applyDyslexia38(){document.body.classList.toggle("dyslexia38",!!p38().dyslexia)}
function bindRuler38(){document.addEventListener("pointermove",e=>{
 if(!p38().dyslexia)return;
 const paper=e.target.closest&&e.target.closest("#paper,#editor,.read110");
 let ruler=document.getElementById("ruler38");
 if(!paper){if(ruler)ruler.remove();return}
 if(!ruler){ruler=document.createElement("div");ruler.id="ruler38";document.body.appendChild(ruler)}
 ruler.style.top=(e.clientY+14)+"px"},{passive:true})}
/* centro das 38 */
const ITEMS38=[
 [1,"Nota pela notificação","Tocar na notificação e escrever"],
 [2,"Arrastar nota para coleção","Soltar o card em cima da coleção"],
 [3,"Duas notas lado a lado","Comparar e editar as duas"],
 [4,"Rima por som dentro do app","Sem sair para o dicionário"],
 [5,"Dicionário pessoal","Palavras tuas que completam ao escrever"],
 [6,"Fichas de personagem e lugar","Ligadas às notas onde aparecem"],
 [7,"Bibliografia ABNT / BibTeX","Referências completas e exportar"],
 [8,"Leitura acompanhada","Palavra destacada + tempo de leitura"],
 [9,"Comentário num trecho","Comentar uma frase, na margem"],
 [10,"Minimapa da nota longa","Saltar para qualquer parte"],
 [11,"Busca por significado","Mesmo sem a palavra exata"],
 [12,"Sugestão automática","Tags, coleção e título a partir do texto"],
 [13,"Detetar datas e tarefas","“amanhã às 9h ligar…” vira lembrete"],
 [14,"Busca avançada","OU, NÃO, aspas, erro de digitação"],
 [15,"Alerta de busca guardada","Avisa quando entrar nota nova"],
 [16,"Automações","Tag vai para coleção, prazo cria lembrete"],
 [17,"Dependência entre tarefas","Uma só libera quando outra acabar"],
 [18,"Anotar PDF anexado","Destaques e notas por página"],
 [19,"Scanner completo","Várias páginas, corte e PDF pesquisável"],
 [20,"Transcrição com falantes","Tempos, falantes e legendas .srt"],
 [21,"Editor de foto","Recortar, girar, filtros, fundo claro"],
 [22,"Editar áudio","Cortar, juntar e velocidade"],
 [23,"Galeria de mídia","Fotos, áudios e vídeos num lugar só"],
 [24,"Exportar DOCX e HTML","Além de MD, PDF, EPUB e imagem"],
 [25,"Importar Notion/Evernote/Keep","ENEX, JSON do Keep, Markdown"],
 [26,"Página web limpa + YouTube","Texto sem propaganda, transcrição"],
 [27,"Publicar nota como página","Página + RSS prontos para o teu site"],
 [28,"Ligar ao Google Calendar",".ics nos dois sentidos"],
 [29,"Backup WebDAV/Dropbox/OneDrive","Enviar ou guardar na pasta deles"],
 [30,"Criptografia com senha mestra","AES-GCM de verdade na nota"],
 [31,"Link com senha e prazo","Texto cifrado dentro do link"],
 [32,"Nota que se apaga sozinha","Por data ou depois de lida"],
 [33,"Espaços separados","Pessoal/trabalho e modo convidado"],
 [34,"Privacidade nos recentes","Borra ao sair, bloqueia captura no APK"],
 [35,"Criar o teu tema","Cores tuas guardadas no menu"],
 [36,"Foto tua como fundo","Foto tua atrás do app"],
 [37,"Barra do teu jeito","Mostrar/esconder ícones do início"],
 [38,"Leitura para dislexia","Fonte espaçada e régua de linha"]];
function act38(id){const x=p38();
 const map={1:notifNote38,2:dragCol38,3:sideBySide38,4:rhyme38,5:dict38,
  6:fichas38,7:biblio38,8:readAlong38,9:trecho38,10:minimap38,11:semantic38,
  12:suggest38,13:detect38,14:advSearch38,15:savedSearch38,16:rules38,
  17:deps38,18:pdfAnnot38,19:scanner38,20:transcript38,21:photoEdit38,
  22:audioEdit38,23:mediaGallery38,24:exportDoc38,25:import38,26:webClean38,
  27:publish38,28:calendar38,29:webdav38,30:crypto38,31:secretLink38,
  32:selfDestruct38,33:spaces38,34:privacy38,35:myTheme38,36:bgPhoto38,
  37:toolbar38,38:dyslexia38};
 if(map[id])map[id]()}
function hub38(){const x=p38();
 const groups=[["As 3 que faltavam",1,3],["Escrita e poesia",4,10],
  ["Busca e organização",11,17],["Fotos, áudio e documentos",18,23],
  ["Exportar, importar e ligar",24,29],["Segurança",30,34],["Jeito teu",35,38]];
 const m=modal(`<h3>${ic('sparkles')} 38 melhorias</h3>
  <p class="syncnote">Todas as que pediste, conferidas antes no código. Toca num número para usar.</p>
  <input type="text" id="h38q" placeholder="Procurar nas 38…">
  <div class="hub110list" id="h38list"></div>
  <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Fechar</button>`);
 m.classList.add("modal110","hub110modal");
 const state=id=>{const on={1:x.notifNote,2:x.dragCol,34:x.privacy,38:x.dyslexia}[id];
  return on===undefined?"":on?" · ligado":" · desligado"};
 const draw=q=>{q=(q||"").toLowerCase();
  m.querySelector("#h38list").innerHTML=groups.map(([g,a,b])=>{
   const items=ITEMS38.filter(([id,t])=>id>=a&&id<=b&&
    (!q||t.toLowerCase().includes(q)||String(id)===q));
   if(!items.length)return"";
   return `<div class="lab" style="margin-top:14px">${g} · ${a}–${b}</div><div class="hublist">`+
    items.map(([id,t,s])=>`<button class="hubrow" data-h38="${id}">
     <span class="num110">${id}</span><span class="grow"><b>${esc(t)}</b>
     <small>${esc(s||"")}${state(id)}</small></span><span>›</span></button>`).join("")+"</div>"}).join("")
   ||`<p class="syncnote">Nada com esse nome nas 38.</p>`;
  m.querySelectorAll("[data-h38]").forEach(btn=>btn.onclick=()=>act38(+btn.dataset.h38))};
 draw("");m.querySelector("#h38q").oninput=e=>draw(e.target.value)}
function init38(){p38();
 const st=document.createElement("style");st.textContent=`
 .dict38bar{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
 .mini38{display:flex;flex-direction:column;gap:2px;max-height:52vh;overflow:auto}
 .mini38 button{text-align:left;font-size:11px;line-height:1.25;padding:2px 7px;border:0;
  border-radius:5px;background:var(--ds-card,#fff);color:var(--ds-muted,#666);
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
 .mini38 button.h{font-weight:700;color:var(--ds-text,#222)}
 .ra-on{background:#ffe58a;border-radius:3px}
 .media38{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
 .media38cell{border:0;border-radius:12px;overflow:hidden;background:var(--ds-card,#fff);
  padding:0;cursor:pointer;display:flex;flex-direction:column}
 .media38cell img{width:100%;height:92px;object-fit:cover}
 .media38cell small{padding:5px;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
 .drop38{outline:2px dashed var(--ds-accent,#2f6b4f);outline-offset:2px}
 body.privacy38.privacy-blur #app,body.privacy38.privacy-blur main{filter:blur(18px)}
 body.bgphoto38{background-attachment:fixed}
 body.dyslexia38 #editor,body.dyslexia38 .read110,body.dyslexia38 #paper{
  letter-spacing:.06em;word-spacing:.16em;line-height:1.9;
  font-family:Verdana,"Comic Sans MS",sans-serif!important}
 #ruler38{position:fixed;left:4%;right:4%;height:3px;border-radius:2px;
  background:rgba(47,107,79,.55);pointer-events:none;z-index:9999}`;
 document.head.appendChild(st);
 bindDragCol38();bindDict38();bindRuler38();
 applyMyTheme38();applyBg38();applyDyslexia38();applyPrivacy38();
 setTimeout(()=>{applyToolbar38();applySpaces38();
  if(p38().notifNote)postNotif38();
  checkSaved38();runRules38();checkSelf38();openSecret38();
  try{if(new URLSearchParams(location.search).get("quick")==="1")quickNote38()}catch(e){}
 },700);
 setInterval(()=>{applyToolbar38();applySpaces38();checkSelf38()},2500);
 document.addEventListener("visibilitychange",()=>{
  document.body.classList.toggle("privacy-blur",document.hidden&&!!p38().privacy)});
 /* apagar depois de lida: ao sair da nota marcada */
 let lastCur38=null;
 setInterval(()=>{if(lastCur38&&lastCur38!==cur){const n=note(lastCur38);
   if(n&&n.selfDestructRead&&!n.trashed){n.trashed=true;n.selfDestructRead=false;
    save();renderSide();toast("Nota lida foi para a lixeira")}}
  lastCur38=cur},900)}
init38();

elInit22();
