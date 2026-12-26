// Dossiê Santa Aurélia: motor do jogo. Uso: DOSSIE.abrir(elemento, { ler, gravar })
(function () {
const CASOS = window.DOSSIE_CASOS, G = window.DOSSIE_GENTE;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const FASES = ["", "Lei seca", "Jurisprudência", "Fechamento do caso"], TEMPO = 25;
const CSS = `
.ds{--n:#0b1a3a;--n2:#12275a;--n3:#1b3577;--on:#eaf0ff;--om:#b7c4e4;--co:#ff6a4d;--pa:#fff4dc;--ti:#26180f;--ve:#3fd39b;--vm:#ff7b84;
 color-scheme:dark;background:var(--n);color:var(--on);font:16px/1.55 Inter,system-ui,sans-serif;border-radius:20px;overflow:hidden;max-width:1040px;margin:0 auto;text-align:left}
.ds *{box-sizing:border-box;min-width:0}
.ds h1,.ds h2,.ds h3{font-family:"Plus Jakarta Sans",Inter,system-ui,sans-serif;font-weight:800;line-height:1.08;margin:0;color:inherit;letter-spacing:-.01em;text-wrap:balance}
.ds h1{font-size:clamp(34px,6.4vw,56px)}.ds h2{font-size:clamp(24px,4vw,32px)}.ds h3{font-size:19px}
.ds p{margin:0;max-width:68ch}.ds button{font:inherit;color:inherit;cursor:pointer}
.ds button:focus-visible,.ds input:focus-visible{outline:3px solid var(--co);outline-offset:2px}
.ds-topo{display:flex;gap:8px 14px;align-items:center;flex-wrap:wrap;padding:10px 16px;background:#081022}
.ds-topo b{flex:1 1 150px}.ds-topo .mini{background:var(--n3);border:0;border-radius:999px;min-height:44px;padding:0 16px;font-weight:600}
.ds-sol{display:flex;align-items:center;gap:8px;font-size:14px}.ds-sol i{display:block;width:92px;height:10px;border-radius:9px;background:#ffffff26;overflow:hidden}
.ds-sol i::before{content:"";display:block;height:100%;width:var(--v);background:var(--c);transition:width .5s}
.ds-palco{position:relative;background:#081022;line-height:0}.ds-palco>svg{width:100%;height:auto;display:block}
.ds-hs{position:absolute;transform:translate(-50%,-50%);width:48px;height:48px;border-radius:50%;border:0;background:none;padding:0}
.ds-hs::before{content:"";position:absolute;inset:10px;border-radius:50%;background:#ffe08a;border:3px solid #fff;box-shadow:0 0 0 7px #ffe08a55}
.ds-hs.ok::before{background:var(--ve);box-shadow:none}
.ds-baixo{padding:18px clamp(16px,3vw,28px) 26px;display:grid;gap:14px}
.ds-fala{display:grid;grid-template-columns:104px minmax(0,1fr);gap:16px;align-items:end}.ds-fala svg{width:104px;display:block;border-radius:16px;background:var(--n3)}
.ds-balao{background:var(--pa);color:var(--ti);border-radius:18px 18px 18px 4px;padding:14px 18px;align-self:center;font-size:17px}
.ds-balao small{display:block;font-size:14px;font-weight:700;color:#8a3c22;margin-bottom:3px}
.ds-lei{background:#fff;color:#14213d;border-radius:6px;padding:16px 18px;font:17px/1.6 Georgia,serif;max-width:none!important}
.ds-lei u{text-decoration:none;border-bottom:3px solid var(--co);padding:0 34px}.ds-lei u.ok{padding:0 4px;font-weight:700}
.ds-lei button{background:none;border:0;border-bottom:2px dashed #7d8bb0;padding:5px 2px;margin:0 2px;text-align:left;border-radius:4px;color:#14213d!important}
.ds-lei button:hover:not(:disabled){background:#ffe3a6}.ds-lei .er{background:#ffd3d6;text-decoration:line-through}.ds-lei .al{background:#c8f3e0}
.ds-ops{display:grid;gap:10px}.ds-ops.duas{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.ds-ops button{background:var(--n2);border:2px solid #3a569f;border-radius:14px;padding:12px 16px;text-align:left;min-height:52px}
.ds-ops button:hover:not(:disabled){border-color:var(--co)}.ds-ops button:disabled{cursor:default;opacity:.55}
.ds-ops button.ok,.ds-ops button.er{opacity:1}.ds-ops .ok{border-color:var(--ve);background:#0d3b30}.ds-ops .er{border-color:var(--vm);background:#4a1822}.ds-ops .sel{border-color:#ffe08a;background:var(--n3)}
.ds-ops small{display:block;color:var(--om);font-size:14px}
.ds-ret{border-radius:16px;padding:16px 18px;background:#0d3b30;display:grid;gap:8px}.ds-ret.er{background:#4a1822}.ds-ret em{color:#ffe0c9}
.ds-ret strong{font-size:18px}.ds-ret small{font-size:14px;font-weight:700}
.ds .ds-ir{justify-self:start;background:var(--co);color:#1f0b05;border:0;border-radius:999px;min-height:50px;padding:0 26px;font-weight:700}.ds .ds-ir:hover{background:#ff8a72}.ds .ds-ir:disabled{opacity:.45;cursor:default}
.ds-sec{background:none!important;border:2px solid #3a569f!important;border-radius:999px;min-height:48px;padding:0 20px;font-weight:600}
.ds-lin{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.ds a.ds-lk{color:#ffd0c4;font-weight:700;text-underline-offset:3px;display:inline-block;padding:10px 0}
.ds-pist{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}.ds-pist>div{background:var(--pa);color:var(--ti);border-radius:6px;padding:12px 14px;font-size:15px}.ds-pist b{display:block}
.ds-capa{position:relative}.ds-capa .tx{padding:0 clamp(18px,4vw,40px) 30px;margin-top:-34px;position:relative;display:grid;gap:14px}
.ds-form{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));align-items:end}.ds-form label{display:grid;gap:5px;font-weight:600;font-size:15px}
.ds-form input,.ds-form select{font:16px Inter,system-ui,sans-serif;min-height:48px;border-radius:12px;border:2px solid #3a569f;background:var(--n2);color:var(--on);padding:0 14px;width:100%}
.ds-casos{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))}
.ds-caso{background:var(--pa);color:var(--ti);border:0;border-radius:6px 18px 18px 18px;padding:0;text-align:left;overflow:hidden;display:flex;flex-direction:column}
.ds-caso:disabled{opacity:.5;cursor:default}.ds .ds-caso{color:var(--ti)}.ds-caso svg{width:100%;height:auto;display:block}.ds-caso span{display:grid;gap:6px;padding:14px 16px 18px}.ds-caso small{font-size:14px;color:#6b4a34}.ds-caso strong{color:#b23415}
.ds-tempo{height:12px;border-radius:9px;background:#ffffff22;overflow:hidden}.ds-tempo i{display:block;height:100%;background:var(--co);transform-origin:left}
.ds-num{display:flex;gap:28px;flex-wrap:wrap}.ds-num b{display:block;font:800 38px/1.1 "Plus Jakarta Sans",Inter,sans-serif}.ds-num span{color:var(--om)}
@media(max-width:560px){.ds{border-radius:0}.ds-fala{grid-template-columns:76px minmax(0,1fr);gap:10px}.ds-fala svg{width:76px}.ds-balao{font-size:16px;padding:12px 14px}.ds-topo{padding:8px 12px}}
@media(prefers-reduced-motion:no-preference){.ds-hs:not(.ok)::before{animation:dsp 1.6s infinite alternate}@keyframes dsp{to{transform:scale(1.18)}}}`;

/* ---------- arte ---------- */
const R = {
  dalva: ["#c98a62", "#d9d4cf", "coque", "#7b2f55", "oculos"], nonato: ["#8a5836", "#20150f", "curto", "#3c6e57", "bigode"], iris: ["#6d4128", "#1c1211", "black", "#f3f5f8", "jaleco"],
  pericles: ["#e8b996", "#4a4a52", "lado", "#23273a", "gravata"], celeste: ["#f0c8a8", "#a03f22", "chanel", "#1c6f73", "colar"], osmar: ["#b67a52", "#8d8d90", "careca", "#31456f", "quepe"],
  teo: ["#e6b48e", "#5a3320", "longo", "#8b6f3e", "barba"], ligia: ["#d9a37e", "#2d1b2e", "coque", "#5b3a86", "colar"], zuleica: ["#7c4a2c", "#251713", "lenco", "#e09a2d", "avental"],
  valdir: ["#e2ab84", "#6b4a2d", "careca", "#c9d3e6", "listras"], regis: ["#d8a27c", "#2a211d", "lado", "#6a7285", "oculos"] };
function rosto(id, nome) {
  const [p, c, h, r, a] = Array.isArray(id) ? id : R[id], s = "#0002";
  const tras = { chanel: `<path d="M28 62C24 18 96 18 92 62L95 92H25Z" fill="${c}"/>`, longo: `<path d="M27 60C24 16 96 16 93 60L99 112H21Z" fill="${c}"/>`, black: `<circle cx="60" cy="46" r="41" fill="${c}"/>`, coque: `<circle cx="60" cy="17" r="13" fill="${c}"/>` }[h] || "";
  const frente = { coque: "M32 56C28 20 92 20 88 56C80 40 66 36 60 36S40 40 32 56Z", curto: "M32 54C28 22 92 22 88 54L83 41C70 36 50 36 37 41Z", black: "M34 50C34 28 86 28 86 50C74 38 46 38 34 50Z", lado: "M31 56C26 20 88 14 90 54C84 44 78 38 70 35C56 44 42 42 36 44Z", chanel: "M30 62C24 20 96 20 90 62C86 46 78 38 66 34C56 44 40 44 30 62Z", "": "", longo: "M30 60C26 20 94 20 90 60C82 44 70 36 60 34C50 36 38 44 30 60Z", careca: "M31 60C29 50 31 46 34 44L36 58ZM89 60C91 50 89 46 86 44L84 58Z", lenco: "M29 50C28 16 92 16 91 50C76 38 44 38 29 50Z" }[h];
  const ex = { oculos: `<g fill="#fff3" stroke="#222" stroke-width="2.4"><circle cx="48" cy="61" r="9"/><circle cx="72" cy="61" r="9"/><path d="M57 61h6"/></g>`, bigode: `<path d="M45 78C50 72 58 73 60 76C62 73 70 72 75 78C68 80 63 80 60 78C57 80 52 80 45 78Z" fill="${c}"/>`,
    barba: `<path d="M35 68C36 96 50 102 60 102S84 96 85 68C80 78 74 76 60 76S40 78 35 68Z" fill="${c}"/><path d="M51 84Q60 90 69 84" stroke="#fff" stroke-width="3" fill="none"/>`, quepe: `<path d="M28 42C30 14 90 14 92 42Z" fill="#22335a"/><path d="M26 41H94L88 49H32Z" fill="#14203c"/><circle cx="60" cy="31" r="6" fill="#ffcf5c"/>`,
    gravata: `<path d="M44 104 60 118 76 104 72 140H48Z" fill="#fff"/><path d="M55 112H65L62 119 67 140H53L58 119Z" fill="#c8402c"/>`, jaleco: `<path d="M46 104 60 124 74 104 78 140H42Z" fill="#2f8f8a"/>`, colar: `<g fill="#ffe9b8">${[42, 49, 57, 65, 72, 79].map((x, i) => `<circle cx="${x}" cy="${[108, 114, 117, 117, 114, 108][i]}" r="4"/>`).join("")}</g>`,
    avental: `<path d="M36 140V116H84V140Z" fill="#fff4dc"/><path d="M40 116 46 102M80 116 74 102" stroke="#fff4dc" stroke-width="5"/>`, listras: `<path d="M24 118H96M18 130H102" stroke="#4668b0" stroke-width="5"/>` }[a];
  const roupa = `<path d="M8 140C10 112 32 104 60 104S110 112 112 140Z" fill="${r}"/>`, veste = ["gravata", "jaleco", "colar", "avental", "listras"].includes(a);
  return `<svg viewBox="0 0 120 140" role="img" aria-label="${esc(nome || G[id].n)}">${tras}${roupa}${veste ? ex : ""}<path d="M48 88H72V106C68 114 52 114 48 106Z" fill="${p}"/><path d="M48 98C56 106 66 104 72 97V101C64 109 54 108 48 103Z" fill="${s}"/><ellipse cx="31" cy="64" rx="6" ry="8" fill="${p}"/><ellipse cx="89" cy="64" rx="6" ry="8" fill="${p}"/><path d="M32 56C32 32 88 32 88 56C88 82 76 97 60 97S32 82 32 56Z" fill="${p}"/><path d="M74 36C88 42 88 50 88 58C88 82 76 97 62 97C80 86 82 60 74 36Z" fill="${s}"/><path d="${frente}" fill="${h === "lenco" ? "#c8402c" : c}"/><g fill="#1d1512"><circle cx="48" cy="61" r="3.6"/><circle cx="72" cy="61" r="3.6"/></g><path d="M42 52Q48 48 54 51M66 51Q72 48 78 52" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 62L57 73H62" stroke="#0004" stroke-width="2.4" fill="none" stroke-linecap="round"/>${a === "barba" ? "" : `<path d="M52 84Q60 ${id === "pericles" || id === "valdir" ? 82 : 90} 69 82" stroke="#6e2a22" stroke-width="3" fill="none" stroke-linecap="round"/>`}${veste ? "" : ex}</svg>`;
}
let gid = 0;
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
function cena(k, alt) {
  const i = "dg" + (++gid), lg = (n, a, b) => `<linearGradient id="${i}${n}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`, u = n => `url(#${i}${n})`;
  let d = "", c = "";
  if (k === "cidade") {
    d = lg("a", "#0a1636", "#8a4a6b");
    c = `<path d="M0 0H800V420H0Z" fill="${u("a")}"/><g fill="#fff">${rep(40, n => `<circle cx="${(n * 197) % 800}" cy="${(n * 61) % 170}" r="${1 + n % 2}" opacity=".${3 + n % 6}"/>`)}</g><circle cx="640" cy="84" r="40" fill="#fff0c4"/><circle cx="625" cy="76" r="8" fill="#ecd59b"/><path d="M0 250C130 170 260 220 390 180S660 150 800 220V420H0Z" fill="#3c2f63"/><path d="M0 300C190 240 330 280 480 246S700 250 800 280V420H0Z" fill="#28234f"/>
    ${rep(9, n => { const x = n * 92 - 14, h = 70 + (n * 37) % 60, y = 366 - h; return `<path d="M${x} ${y}h80v${h + 60}h-80z" fill="${["#1d2a5a", "#243468", "#1a2450"][n % 3]}"/><path d="M${x - 6} ${y}l14-20h64l14 20z" fill="#0f1839"/>${rep(4, m => `<path d="M${x + 12 + m % 2 * 34} ${y + 14 + (m >> 1) * 36}h20v24h-20z" fill="${(n * 3 + m) % 4 ? "#ffcf6b" : "#111b3f"}"/>`)}`; })}
    <path d="M356 380V206h88v174z" fill="#e9dcc3"/><path d="M400 380V206h44v174z" fill="#cbb793"/><path d="M344 208 400 132l56 76z" fill="#a5422a"/><path d="M400 132l56 76h-56z" fill="#7f2f1e"/><circle cx="400" cy="240" r="20" fill="#fff8e6" stroke="#5a3a22" stroke-width="4"/><path d="M400 240V227M400 240l9 6" stroke="#26180f" stroke-width="3"/><path d="M384 380v-50a16 16 0 0 1 32 0v50z" fill="#4a2a1a"/><path d="M400 132V104M391 113h18" stroke="#ffe9b8" stroke-width="4"/>
    <path d="M0 372H800V420H0Z" fill="#0b1a3a"/>${[120, 270, 530, 690].map(x => `<path d="M${x} 386V286q0-14 16-14" stroke="#0a0f22" stroke-width="6" fill="none"/><path d="M${x + 16} 274l44 112h-88z" fill="#ffd98a" opacity=".16"/><circle cx="${x + 16}" cy="276" r="8" fill="#ffe7a8"/>`).join("")}`;
  }
  if (k === "museu") {
    d = lg("a", "#28436f", "#172a50") + lg("b", "#0c1838", "#33508f");
    c = `<path d="M0 0H800V300H0Z" fill="${u("a")}"/><path d="M0 214H800V300H0Z" fill="#132144"/><path d="M0 208H800v9H0z" fill="#c69a4a"/><path d="M0 300H800V420H0Z" fill="#5b3a2b"/>${rep(12, n => `<path d="M${400 + (n - 5.5) * 58} 300L${400 + (n - 5.5) * 150} 420" stroke="#432a20" stroke-width="3"/>`)}
    <path d="M62 62h150v200H62z" fill="#e6d3ab"/><path d="M74 74h126v176H74z" fill="${u("b")}"/><circle cx="166" cy="110" r="15" fill="#fff0c4"/><path d="M74 250V160L96 190 108 148 132 204 150 170 168 222 200 186V250Z" fill="#a9d4ee" opacity=".55"/><path d="M137 74v64M74 162h34M170 162h30" stroke="#e6d3ab" stroke-width="7"/><path d="M212 262 340 420H120L62 262Z" fill="#a9c8ff" opacity=".12"/><path d="M52 262h170v12H52z" fill="#f4e6c4"/>
    <g fill="#c8ecff">${rep(9, n => `<path d="M${84 + n * 14} ${312 + (n * 23) % 40}l12-${8 + n % 3 * 4} 8 ${14 + n % 2 * 6}z" opacity=".${6 + n % 4}"/>`)}</g>
    <path d="M248 78h78v104h-78z" fill="#c69a4a"/><path d="M256 86h62v88h-62z" fill="#7a4a5e"/><path d="M256 174c10-40 50-40 62 0z" fill="#2c1a30"/><circle cx="287" cy="122" r="14" fill="#e6b48e"/>
    <path d="M400 0 520 330H280Z" fill="#ffe9a8" opacity=".13"/><ellipse cx="400" cy="372" rx="98" ry="13" fill="#0004"/><path d="M336 250h128v118H336z" fill="#e9dcc3"/><path d="M400 250h64v118h-64z" fill="#cdbb95"/><path d="M326 240h148v16H326z" fill="#f6ecd4"/><path d="M342 118h116v122H342z" fill="#bfe6ff" opacity=".24" stroke="#e8f7ff" stroke-width="4"/><path d="M352 128l26 0-26 60z" fill="#fff" opacity=".4"/><path d="M372 240v-10h56v10z" fill="#9c2b36"/><path d="M362 284h76v20h-76z" fill="#c69a4a"/><circle cx="464" cy="188" r="7" fill="#ffcf5c"/>
    <path d="M540 70h92v122h-92z" fill="#c69a4a"/><path d="M549 79h74v104h-74z" fill="#2f7d78"/><path d="M549 183v-40l26-26 20 24 14-14 14 20v36z" fill="#1b4b50"/><circle cx="604" cy="100" r="8" fill="#ffe08a"/>
    <path d="M636 112h58v82h-58z" fill="#dfe5ef"/><path d="M644 121h42v22h-42z" fill="#0c2a22"/><path d="M649 132h22" stroke="#3fd39b" stroke-width="4"/><g fill="#5a6888">${rep(6, n => `<circle cx="${653 + n % 3 * 12}" cy="${157 + (n / 3 | 0) * 14}" r="4"/>`)}</g><circle cx="680" cy="183" r="4" fill="#ff5a4d"/>
    <path d="M720 60h64v240h-64z" fill="#d8c9a6"/><path d="M752 60h32v240h-32z" fill="#b8a67e"/><path d="M710 48h90v16h-90zM710 292h90v14h-90z" fill="#efe3c6"/>
    <path d="M502 366c4-12 16-10 22-4l26-8c6-1 6 6 1 8 7 0 7 7 1 8 5 2 3 8-3 8l-40 4c-10 0-10-10-7-16z" fill="#fffaf0"/><path d="M503 370l14 12" stroke="#d6cbb4" stroke-width="4"/>`;
  }
  if (k === "mercado") {
    d = lg("a", "#ffb36b", "#ffe7b8");
    c = `<path d="M0 0H800V420H0Z" fill="${u("a")}"/><path d="M0 0H800V34H0Z" fill="#5a2f22"/>${rep(9, n => `<path d="M${n * 100} 34q50 74 100 0" fill="none" stroke="#5a2f22" stroke-width="9"/>`)}<circle cx="410" cy="140" r="46" fill="#fff6d2"/><path d="M0 214q90-50 200-10t200-14 200 6 200-10V320H0Z" fill="#d8784a"/><path d="M0 306H800V420H0Z" fill="#a85b3c"/>${rep(8, n => `<path d="M${n * 110 - 20} 420l40-114" stroke="#8c4730" stroke-width="3"/>`)}
    ${[[30, "#e2412e", 340], [430, "#1c7f86", 330]].map(([x, cor, w], z) => `<path d="M${x + 10} 130v250M${x + w - 10} 130v250" stroke="#4b2a1c" stroke-width="10"/><path d="M${x + 6} 262h${w - 12}v112H${x + 6}z" fill="#7a4326"/><path d="M${x + 6} 300h${w - 12}M${x + 6} 338h${w - 12}" stroke="#5e311b" stroke-width="4"/><path d="M${x} 250h${w}v16H${x}z" fill="#c98046"/>${rep(8, n => `<path d="M${x + n * w / 8} 100h${w / 8}v34a${w / 16} 16 0 0 1-${w / 8} 0z" fill="${n % 2 ? "#fff4dc" : cor}"/>`)}<path d="M${x} 92h${w}v14H${x}z" fill="#4b2a1c"/>`).join("")}
    ${rep(3, b => `<path d="M${230 + b * 44} 250l-4-22h40l-4 22z" fill="#5e311b"/>${rep(5, n => `<circle cx="${234 + b * 44 + n * 7}" cy="${226 - n % 2 * 8}" r="8" fill="${["#ff9f3d", "#e2412e", "#8bb63a"][b]}"/>`)}`)}
    <path d="M150 262l74-10 12 38-76 10z" fill="#24407f"/><path d="M156 262l66-9 10 32-68 9z" fill="#fffaf0"/><path d="M166 268l46-6M169 276l46-6M172 284l40-5" stroke="#8a97b8" stroke-width="3"/>
    <path d="M384 288h66v36h-66z" fill="#fff" transform="rotate(-8 416 306)"/><path d="M392 296h30M392 304h22" stroke="#8a97b8" stroke-width="3" transform="rotate(-8 416 306)"/><circle cx="436" cy="306" r="11" fill="none" stroke="#c8402c" stroke-width="4"/>
    <g stroke="#dfe3ea" stroke-width="4" fill="none"><path d="M480 134v18q0 10 8 8M540 134v18q0 10 8 8M600 134v18q0 10 8 8"/></g><path d="M470 164c22-12 38 8 30 34s-34 26-38 4 0-34 8-38z" fill="#b8323a"/><path d="M536 164h24v34q-12 12-24 0z" fill="#d8606a"/><path d="M590 162c20-6 36 12 28 36s-34 20-36 0 0-32 8-36z" fill="#a52a34"/>
    <path d="M640 66h16v24h-16z" fill="#46516b"/><path d="M604 78l62-12 6 28-62 12z" fill="#eef1f6"/><circle cx="612" cy="93" r="10" fill="#1a2238"/><circle cx="612" cy="93" r="4" fill="#ff5a4d"/>
    <path d="M548 336l58-8 5 30-58 8z" fill="#fffaf0"/><path d="M558 344l24-3M559 352l36-5" stroke="#24407f" stroke-width="3"/>`;
  }
  if (k === "arquivo") {
    d = lg("a", "#3c4a3f", "#1f2a2b");
    c = `<path d="M0 0H800V420H0Z" fill="${u("a")}"/><path d="M0 330H800V420H0Z" fill="#3a2a22"/><path d="M380 0v52" stroke="#111" stroke-width="4"/><path d="M344 78q36-46 72 0z" fill="#c8402c"/><circle cx="380" cy="80" r="11" fill="#fff3c0"/><path d="M344 80 170 420H610L416 80Z" fill="#ffe9a0" opacity=".17"/>
    ${[[20, 200], [560, 130]].map(([x, w], z) => `<path d="M${x} 30h${w}v310H${x}z" fill="#4e3626"/>${rep(4, r => `<path d="M${x + 10} ${42 + r * 74}h${w - 20}v62H${x + 10}z" fill="#241811"/>${rep(w / 20 - 1.5 | 0, n => `<path d="M${x + 14 + n * 20} ${54 + r * 74 + (n * 7 + r * 5) % 14}h16v${50 - (n * 7 + r * 5) % 14}h-16z" fill="${["#b8552f", "#d9b26a", "#2f7d78", "#e9dcc3", "#7a4a5e"][(n * 3 + r + z) % 5]}"/>`)}`)}`).join("")}
    <path d="M250 96h96v72h-96z" fill="#caa56a"/><path d="M262 108h30v22h-30zM304 118h30v34h-30z" fill="#fffaf0"/><path d="M284 118 318 128 280 154" stroke="#e2412e" stroke-width="3" fill="none"/><path d="M264 142h26v18h-26z" fill="#ffe08a"/>
    <ellipse cx="400" cy="404" rx="250" ry="12" fill="#0005"/><path d="M160 288h480v24H160z" fill="#a8683c"/><path d="M176 312h448v88H176z" fill="#7a4326"/><path d="M196 326h110v30H196zM494 326h110v30H494z" fill="#8f5230"/><circle cx="251" cy="341" r="5" fill="#ffcf5c"/><circle cx="549" cy="341" r="5" fill="#ffcf5c"/>
    <path d="M222 292v-14h40v14zM234 278q-6-20 0-28a9 9 0 0 1 16 0q6 8 0 28z" fill="#6e2a22"/><path d="M220 288h44v6h-44z" fill="#c8402c"/>
    <path d="M334 204h118v80H334z" fill="#1a2238"/><path d="M341 211h104v62H341z" fill="#dff5ec"/><path d="M341 226h104M341 241h104M341 256h104M372 211v62M410 211v62" stroke="#5aa58a" stroke-width="2.5"/><path d="M380 284h26v8h-26z" fill="#1a2238"/>
    <path d="M524 278l74-6 6 24-76 6z" fill="#fffaf0"/><path d="M534 284l40-3M535 291l54-4" stroke="#8a97b8" stroke-width="3"/>
    <path d="M692 96h90v234h-90z" fill="#65718a"/><path d="M702 106h70v100h-70zM702 216h70v104h-70z" fill="#7f8ca8"/><path d="M702 120v-6h4" stroke="#fff" stroke-width="3" fill="none"/><path d="M704 150v8q0 6 6 6" stroke="#ddd" stroke-width="3" fill="none"/><circle cx="706" cy="172" r="8" fill="none" stroke="#ffcf5c" stroke-width="4"/><path d="M706 180v20h8M706 192h6" stroke="#ffcf5c" stroke-width="4" fill="none"/>`;
  }
  return `<svg viewBox="0 0 800 420" role="img" aria-label="${esc(alt || "")}"><defs>${d}</defs>${c}</svg>`;
}

/* folha de estilo do jogo: todo seletor ganha o id da raiz, para não se misturar com o do site */
function estilo(id, css) {
  if (id !== "ds-css") estilo("ds-css", CSS);
  if (document.getElementById(id)) return;
  const s = document.createElement("style"); s.id = id;
  s.textContent = css.replace(/(^|[},{]|\n)(\s*)(\.ds)(?=[-{ .:])/g, (m, a, b, c, i, t) => a + b + (/^\.ds(?![-\w])/.test(t.slice(i + a.length + b.length)) ? "#dsRaiz" : "#dsRaiz " + c));
  document.head.append(s);
}
window.DOSSIE_ARTE = { cena, rosto, esc, rep, ordem: (n, s) => ordem(n, s), estilo, svg: { grad: (a, b) => { const i = "cg" + (++gid); return `<defs><linearGradient id="${i}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path d="M0 0H800V420H0z" fill="url(#${i})"/>`; } } };

/* ---------- jogo ---------- */
let el, io, d, relogio = 0, ver = "", tela = "menu";
const vazio = () => ({ nome: "", trat: "Delegada", casos: {}, at: null, pend: {} });
let ult = "";
const salva = () => { ult = JSON.stringify(d); io.gravar(JSON.parse(ult)); };
const troca = s => esc(s).replace(/\{nome\}/g, esc(d.nome)).replace(/\{trat\}/g, esc(d.trat)).replace(/\{vindo\}/g, d.trat === "Delegada" ? "Bem-vinda" : "Bem-vindo");
function ordem(n, sem) { const a = [...Array(n).keys()]; let h = 7; for (const c of sem) h = (h * 31 + c.charCodeAt(0)) >>> 0; for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = (h >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const fala = (q, x) => `<div class="ds-fala">${rosto(q)}<div class="ds-balao"><small>${esc(G[q].n)}, ${esc(G[q].c.toLowerCase())}</small>${troca(x)}</div></div>`;
const caso = () => CASOS.find(c => c.id === d.at.c);
const pistas = (c = caso()) => { const s = c.passos.find(p => p.t === "cena").p; return s.filter(p => d.at.ex.includes(p.id)); };
const patente = () => ["em início de carreira", "titular", "de classe especial", "uma lenda de Santa Aurélia"][CASOS.filter(c => d.casos[c.id]).length];
const corSol = v => v >= 70 ? "#3fd39b" : v >= 40 ? "#ffd35c" : "#ff7b84";
function topo() { const a = d.at, v = a.sol; return `<div class="ds-topo"><b>${esc(caso().nome)}</b><span class="ds-sol">Solidez da prova <i style="--v:${v}%;--c:${corSol(v)}"></i> ${v}%</span><button class="mini" data-a="caderno">${ver === "cad" ? "Fechar caderno" : "Caderno"}</button><button class="mini" data-a="menu">Sair</button></div>`; }
function pinta(h, foco) { clearInterval(relogio); el.innerHTML = `<div class="ds" id="dsRaiz">${h}</div>`; if (foco) { const f = el.querySelector("[data-foco]"); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); f.scrollIntoView({ block: "nearest" }); } } }

function menu() {
  tela = "menu";
  const n = Object.keys(d.pend).length;
  pinta(`<div class="ds-capa">${cena("cidade", "Vista noturna da cidade fictícia de Santa Aurélia")}<div class="tx"><h1>Dossiê Santa Aurélia</h1>
  ${d.nome ? `<p>${esc(d.trat)} ${esc(d.nome)}, ${patente()}. Cada decisão certa fortalece a prova. Cada erro vira argumento para a defesa.</p>
   ${n ? `<div class="ds-lin"><button class="ds-ir" data-a="rev">Rever ${n} ${n > 1 ? "erros" : "erro"}</button><span>As decisões que você errou esperam uma segunda chance.</span></div>` : ""}
   <div class="ds-casos">${CASOS.map((c, i) => { const f = d.casos[c.id], on = d.at?.c === c.id, ok = !i || d.casos[CASOS[i - 1].id]; return `<button class="ds-caso" data-caso="${c.id}" ${ok ? "" : "disabled"}>${cena(c.cena, "")}<span><h3>${esc(c.nome)}</h3>${esc(c.resumo)}<small>${esc(c.sub)}</small><strong>${!ok ? "Resolva o caso anterior" : on ? "Continuar investigação" : f ? `Solidez ${f.sol}%, ${f.pts} pontos. Jogar de novo` : "Abrir o caso"}</strong></span></button>`; }).join("")}</div>
   <div class="ds-lin"><button class="ds-sec" data-a="ident">Mudar nome</button><button class="ds-sec" data-a="jogos">Todos os jogos</button></div>`
  : `<p>Uma joia some do museu, um fiscal cobra taxas que não existem e alguém carimba tudo. Conduza a investigação, respeite a lei e descubra quem manda na cidade.</p>${form()}`}
  <p><small>História, cidade e personagens fictícios. Confira sempre os textos legais na fonte oficial.</small></p></div></div>`);
}
const form = () => `<form class="ds-form" data-f><label>Seu nome<input id="dsNome" maxlength="24" required autocomplete="off" value="${esc(d.nome)}"></label><label>Tratamento<select id="dsTrat">${["Delegada", "Delegado"].map(t => `<option ${d.trat === t ? "selected" : ""}>${t}</option>`).join("")}</select></label><button class="ds-ir">Assumir o plantão</button></form>`;

function retorno(ok, p, fim) { return `<div class="ds-ret ${ok ? "" : "er"}" data-foco><strong>${ok ? "Decisão correta" : "A defesa agradece"}</strong>${!ok && p.mal ? `<p><em>${esc(p.mal)}</em></p>` : ""}<p>${esc(p.e)}</p>${p.f ? `<small>${esc(p.f)}</small>` : ""}</div>${p.tp && io.link ? io.link(p.tp) : ""}${fim}`; }
const segue = t => `<button class="ds-ir" data-a="seg">${t || "Continuar"}</button>`;
/* corpo de uma questão; r = resposta dada (ou null) */
function questao(p, r) {
  const fim = r != null, certo = p.t === "peg" ? p.c : 0;
  if (p.t === "peg") return `${fala(p.q, p.x)}<p>Toque no trecho adulterado.</p><p class="ds-lei">${p.seg.map((s, i) => `<button data-r="${i}" ${fim ? "disabled" : ""} class="${fim && i === p.c ? "er" : ""}">${esc(s)}</button>${fim && i === p.c ? ` <span class="al">${esc(p.certo)}</span>` : ""}`).join(" ")}</p>`;
  return `${fala(p.q, p.x)}${p.lei ? `<p class="ds-lei">${esc(p.lei).replace("____", fim ? `<u class="ok">${esc(p.o[0])}</u>` : "<u>&nbsp;</u>")}</p>` : ""}<div class="ds-ops ${p.lei ? "duas" : ""}">${ordem(p.o.length, p.x).map(i => `<button data-r="${i}" ${fim ? "disabled" : ""} class="${fim ? i === certo ? "ok" : i === r ? "er" : "" : ""}">${esc(p.o[i])}</button>`).join("")}</div>`;
}
const acertou = (p, r) => r === (p.t === "peg" ? p.c : 0);
const chaves = () => CASOS.flatMap(c => c.passos.map((p, i) => ({ k: c.id + "-" + i, p }))).filter(x => /^(q|lac|peg)$/.test(x.p.t));

function jogo(foco) {
  tela = "jogo";
  const a = d.at, c = caso(), p = c.passos[a.i];
  if (!p) return final();
  let h = "", palco = true;
  if (ver === "cad") { const l = pistas(); return pinta(topo() + `<div class="ds-baixo"><h2>Caderno do caso</h2>${l.length ? `<div class="ds-pist">${l.map(x => `<div><b>${esc(x.n)}</b>${esc(x.d)}</div>`).join("")}</div>` : "<p>Nenhuma pista ainda. Elas aparecem quando você examina o local.</p>"}<button class="ds-ir" data-a="caderno">Voltar ao caso</button></div>`); }
  const fase = p.fase ? `<h3>${FASES[p.fase]}</h3>` : "";
  if (p.t === "fala") h = fala(p.q, p.x) + segue();
  if (p.t === "cena") { const u = p.p.find(x => x.id === a.r), falta = p.p.length - a.ex.length; h = `<p>${esc(p.x)}</p><div aria-live="polite">${u ? `<div class="ds-pist"><div><b>${esc(u.n)}</b>${esc(u.d)}</div></div>` : ""}</div>${falta ? `<p>${falta > 1 ? `Faltam ${falta} pistas.` : "Falta 1 pista."}</p>` : segue("Guardar as pistas e seguir")}`; }
  if (/^(q|lac|peg)$/.test(p.t)) { palco = false; h = fase + questao(p, a.r) + (a.r != null ? retorno(acertou(p, a.r), p, segue()) : ""); }
  if (p.t === "conf") { palco = false; const f = a.r === p.certo; h = `<h3>Interrogatório</h3>${fala(p.q, p.x)}${f ? `<div class="ds-ret" data-foco><strong>Contradição!</strong><p>${esc(p.e)}</p></div>${segue()}` : `${a.r ? `<div class="ds-ret er" data-foco><p>Essa pista não desmente a frase. Compare de novo o que foi dito com o que você encontrou.</p></div>` : ""}<p>Qual pista desmente essa versão?</p><div class="ds-ops duas">${pistas().map(x => `<button data-r="${x.id}"><b>${esc(x.n)}</b><small>${esc(x.d)}</small></button>`).join("")}</div>`}`; }
  if (p.t === "ind") { palco = false; const r = a.r || {}, f = r.f; h = `<h2>Hora de indiciar</h2><p>Escolha quem responde e por qual crime. O indiciamento precisa ser fundamentado.</p><div class="ds-ops duas">${p.sus.map(s => `<button data-s="${s}" ${f ? "disabled" : ""} class="${f ? s === p.cs ? "ok" : s === r.s ? "er" : "" : s === r.s ? "sel" : ""}"><b>${esc(G[s].n)}</b><small>${esc(G[s].c)}</small></button>`).join("")}</div><h3>Crime</h3><div class="ds-ops duas">${ordem(p.cr.length, p.e).map(i => `<button data-cr="${i}" ${f ? "disabled" : ""} class="${f ? !i ? "ok" : i === r.c ? "er" : "" : i === r.c ? "sel" : ""}">${esc(p.cr[i])}</button>`).join("")}</div>${f ? retorno(r.s === p.cs && !r.c, p, segue()) : `<button class="ds-ir" data-a="ind" ${r.s && r.c != null ? "" : "disabled"}>Assinar o indiciamento</button>`}`; }
  if (p.t === "crono") {
    palco = false; const n = a.n || 0, it = p.it[n], r = a.r;
    if (!a.go) h = `<h2>Prova oral no gabinete do promotor</h2><p>São ${p.it.length} afirmações, com ${TEMPO} segundos para cada uma. Julgue se está certo ou errado, como na prova.</p><button class="ds-ir" data-a="go">Começar</button>`;
    else h = `<p>Afirmação ${n + 1} de ${p.it.length}</p>${r == null ? `<div class="ds-tempo"><i></i></div>` : ""}<p class="ds-lei">${esc(it[0])}</p><div class="ds-ops duas">${[1, 0].map(v => `<button data-r="${v}" ${r != null ? "disabled" : ""} class="${r != null ? v === it[1] ? "ok" : v === r ? "er" : "" : ""}">${v ? "Certo" : "Errado"}</button>`).join("")}</div>${r != null ? `<div class="ds-ret ${r === it[1] ? "" : "er"}" data-foco><strong>${r === -1 ? "O tempo acabou" : r === it[1] ? "Resposta correta" : "Resposta incorreta"}</strong><p>${esc(it[2])}</p></div>${segue()}` : ""}`;
  }
  const hs = p.t === "cena" ? p.p.map((x, i) => `<button class="ds-hs ${a.ex.includes(x.id) ? "ok" : ""}" style="left:${x.x}%;top:${x.y}%" data-h="${x.id}" aria-label="${a.ex.includes(x.id) ? esc(x.n) : "Examinar ponto " + (i + 1)}"></button>`).join("") : "";
  pinta(topo() + (palco ? `<div class="ds-palco">${cena(c.cena, "Local do caso: " + c.nome)}${hs}</div>` : "") + `<div class="ds-baixo">${h}</div>`, foco);
  if (p.t === "crono" && a.go && a.r == null) {
    const fimT = Date.now() + TEMPO * 1000, b = el.querySelector(".ds-tempo i");
    relogio = setInterval(() => { if (!b.isConnected) return clearInterval(relogio); const q = (fimT - Date.now()) / TEMPO / 1000; if (q <= 0) return resp(-1); b.style.transform = `scaleX(${q})`; }, 200);
  }
}
function pontua(ok, pts, perda) { const a = d.at; if (ok) a.pts += pts; else a.sol = Math.max(0, a.sol - perda); }
function resp(r) {
  if (tela === "rev") { if (rv.r != null) return; rv.r = r; if (acertou(rv.p, r)) { delete d.pend[rv.k]; salva(); } return revisao(1); }
  const a = d.at, p = caso().passos[a.i];
  if (p.t === "crono") { if (a.r != null) return; a.r = r; const ok = r === p.it[a.n || 0][1]; pontua(ok, 50, 4); if (ok) a.cc = (a.cc || 0) + 1; }
  else if (p.t === "conf") { if (a.r === p.certo) return; a.r = r; pontua(r === p.certo, 80, 5); }
  else { if (a.r != null) return; a.r = r; const ok = acertou(p, r), k = a.c + "-" + a.i; pontua(ok, 100, 10); if (ok) delete d.pend[k]; else d.pend[k] = 1; }
  salva(); jogo(1);
}
function final() {
  const a = d.at, c = caso(), v = a.sol, ant = d.casos[c.id], ult = CASOS.indexOf(c) === CASOS.length - 1, n = c.passos.find(p => p.t === "crono").it.length;
  const prox = CASOS[CASOS.indexOf(c) + 1];
  if (!ant || a.pts > ant.pts || (a.pts === ant.pts && v > ant.sol)) d.casos[c.id] = { pts: a.pts, sol: v };
  const cc = a.cc || 0, pts = a.pts; d.at = null; salva(); tela = "fim";
  pinta(`<div class="ds-palco">${cena(ult ? "cidade" : c.cena, "")}</div><div class="ds-baixo"><h2>${v >= 70 ? "Caso encerrado, denúncia recebida" : v >= 40 ? "Caso encerrado, com ressalvas" : "Caso encerrado por um fio"}</h2>
  <p>${v >= 70 ? "A prova chegou firme ao juiz. Péricles pediu um café e não disse nada." : v >= 40 ? "A denúncia foi recebida, mas a defesa conseguiu afastar parte das provas." : "Sobrou pouca prova de pé. Reveja os erros e jogue de novo para fortalecer o inquérito."}</p>
  <div class="ds-num"><div><b>${v}%</b><span>solidez da prova</span></div><div><b>${pts}</b><span>pontos</span></div><div><b>${cc} de ${n}</b><span>na prova oral</span></div></div>
  <p>Sua carreira: ${esc(d.trat.toLowerCase())}, ${patente()}.</p>
  <div class="ds-lin">${prox ? `<button class="ds-ir" data-caso="${prox.id}">Próximo caso: ${esc(prox.nome)}</button>` : ""}${Object.keys(d.pend).length ? `<button class="ds-sec" data-a="rev">Rever erros</button>` : ""}<button class="ds-sec" data-a="menu">Voltar à delegacia</button></div></div>`);
}
let rv = null;
function revisao(foco) {
  tela = "rev";
  if (!rv) { const x = chaves().find(x => d.pend[x.k]); if (!x) return menu(); rv = { ...x, r: null }; }
  const ok = rv.r != null && acertou(rv.p, rv.r);
  pinta(`<div class="ds-topo"><b>Rever erros</b><span>${Object.keys(d.pend).length} pendentes</span><button class="mini" data-a="menu">Sair</button></div><div class="ds-baixo">${questao(rv.p, rv.r)}${rv.r != null ? retorno(ok, { ...rv.p, mal: "" }, segue(ok ? "Próxima" : "Tentar de novo")) : ""}</div>`, foco);
}
function sobe() { const y = el.getBoundingClientRect().top; if (y < 0) scrollTo({ top: Math.max(0, scrollY + y - 72) }); }
function clique(e) {
  const b = e.target.closest("button"); if (!b || !el.contains(b) || b.disabled) return;
  const s = b.dataset, a = d.at;
  if (s.caso) { rv = null; ver = ""; if (a?.c !== s.caso) d.at = { c: s.caso, i: 0, r: null, sol: 100, pts: 0, ex: [] }; salva(); jogo(); return sobe(); }
  if (s.h) { a.r = s.h; if (!a.ex.includes(s.h)) { a.ex.push(s.h); a.pts += 20; } salva(); return jogo(); }
  if (s.s || s.cr) { a.r = { ...(a.r || {}), ...(s.s ? { s: s.s } : { c: +s.cr }) }; salva(); return jogo(); }
  if (s.r != null) return resp(tela === "jogo" && caso().passos[a.i].t === "conf" ? s.r : +s.r);
  if (s.a === "menu") { rv = null; ver = ""; menu(); return sobe(); }
  if (s.a === "jogos") { location.hash = "jogos"; return; }
  if (s.a === "ident") { d.nome && pinta(`<div class="ds-baixo"><h2>Sua identificação</h2>${form()}</div>`); return; }
  if (s.a === "caderno") { ver = ver ? "" : "cad"; return jogo(); }
  if (s.a === "rev") { rv = null; revisao(); return sobe(); }
  if (s.a === "go") { a.go = 1; a.n = 0; salva(); return jogo(); }
  if (s.a === "ind") { const p = caso().passos[a.i]; a.r.f = 1; pontua(a.r.s === p.cs && !a.r.c, 150, 15); salva(); return jogo(1); }
  if (s.a === "seg") {
    if (tela === "rev") { rv = rv && !acertou(rv.p, rv.r) ? { ...rv, r: null } : null; revisao(); return sobe(); }
    const p = caso().passos[a.i];
    if (p.t === "crono" && (a.n || 0) < p.it.length - 1) { a.n = (a.n || 0) + 1; a.r = null; }
    else { a.i++; a.r = null; a.go = 0; a.n = 0; }
    salva(); jogo(); sobe();
  }
}
window.DOSSIE = { abrir(onde, opcoes) {
  clearInterval(relogio); const mesmo = el === onde && onde.querySelector(".ds"); const novo = JSON.stringify(opcoes.ler() || null); if (mesmo && opcoes.manter && novo === ult) return; ult = novo;
  el = onde; io = opcoes; d = Object.assign(vazio(), io.ler() || {}); ver = ""; rv = null;
  if (d.at && (!CASOS.some(c => c.id === d.at.c) || !Array.isArray(d.at.ex))) d.at = null;
  estilo("ds-css", CSS);
  el.onclick = clique; el.onsubmit = e => { if (!e.target.matches("[data-f]")) return; e.preventDefault(); e.stopPropagation(); const n = el.querySelector("#dsNome").value.trim(); if (!n) return; d.nome = n; d.trat = el.querySelector("#dsTrat").value; salva(); menu(); };
  menu();
}, estado: () => d };
})();
