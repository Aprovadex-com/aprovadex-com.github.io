// Jogos de carreira: motor. Uso: JOGOS.abrir(elemento, rota, { ler, gravar, responde })
// rota "jogos" mostra a central; "jogo-<id>" abre uma carreira. As questões do exame vêm de window.MATERIAS.
(function () {
const A = window.DOSSIE_ARTE, { esc, ordem } = A, CS = window.CARREIRAS, LIMITE = 6, NEX = 4;
const CSS = `
.ds-faixa{position:relative;line-height:0}.ds-faixa>svg{width:100%;height:auto;aspect-ratio:800/420;max-height:400px;display:block}
.ds-capa.tr .tx{margin-top:0;padding-top:20px}.ds-ops.par{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))}
.ds-trilha{display:grid;gap:12px;counter-reset:f}
.ds-trilha button{background:var(--pa);color:var(--ti);border:0;border-radius:16px;padding:14px 16px 14px 66px;text-align:left;position:relative;min-height:74px;width:100%}
.ds-trilha button::before{counter-increment:f;content:counter(f);position:absolute;left:14px;top:50%;translate:0 -50%;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--co);color:#1f0b05;font-weight:800}
.ds-trilha button.ok::before{background:var(--ve)}.ds-trilha button:disabled{opacity:.5;cursor:default}
.ds-trilha b{display:block;font-size:18px}.ds-trilha small{display:block;font-size:14px;color:#6b4a34}.ds-trilha strong{color:#b23415}
.ds-bo{background:var(--pa);color:var(--ti);border-radius:6px;padding:18px;position:relative;overflow:hidden}
.ds-bo header{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;align-items:center;margin-bottom:10px;background:none;padding:0}.ds-bo header svg{width:72px;border-radius:12px;background:#d9c6a0;display:block}
.ds-bo header b{display:block;font-size:18px}.ds-bo header small{font-size:14px;color:#6b4a34}
.ds-bo .tx{font-size:18px;line-height:1.9;max-width:none}
.ds-bo .tx button{background:none;border:0;border-bottom:2px dashed #a98d63;color:var(--ti);padding:4px 2px;text-align:left;border-radius:4px;font-size:inherit;font-weight:400}
.ds-bo .tx button:hover:not(:disabled){background:#ffe08a88}.ds-bo .tx button:disabled{cursor:default;border-color:transparent;color:var(--ti)}
.ds-bo .tx .mk{background:#ffd84d!important;font-weight:700}.ds-bo .tx .no{background:#f4c1b4}
.ds-carimbo{position:absolute;right:14px;top:14px;border:4px solid #b23415;color:#b23415;border-radius:10px;padding:6px 12px;font-weight:800;font-size:15px;rotate:-7deg;background:#fff4dccc;max-width:60%}
.ds-num2{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:15px}.ds a.ds-lk{color:#ffd0c4;font-weight:700;text-underline-offset:3px;display:inline-block;padding:10px 0}
.ds-barra{flex:1 1 100%;height:6px;border-radius:9px;background:#ffffff26;overflow:hidden}.ds-barra i{display:block;height:100%;background:var(--co)}
.ds-q{background:#fff;color:#14213d;border-radius:6px;padding:16px 18px;white-space:pre-line;max-width:none!important}.ds-q small{display:block;color:#53617f;font-size:14px;margin-bottom:6px}
@media(max-width:560px){.ds-carimbo{position:static;display:inline-block;margin:12px 0 4px 6px;max-width:94%}}
@media(prefers-reduced-motion:no-preference){.ds-carimbo{animation:dsc .28s cubic-bezier(.2,1.6,.5,1)}@keyframes dsc{from{scale:2.4;opacity:0}}}`;

/* ---------- arte ---------- */
const C = A.svg, rep = A.rep;
const viatura = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="90" cy="72" rx="104" ry="9" fill="#0004"/><path d="M0 62V38q2-10 14-12l24-4 22-20q4-4 10-4h52q8 0 12 6l16 20 22 4q10 2 10 14v20z" fill="#f4f6fb"/><path d="M0 40h182v12H0z" fill="#1b3577"/><path d="M46 22 64 5q2-2 6-2h18v19zM94 3h26q5 0 7 4l12 15H94z" fill="#253455"/><path d="M80-10h28v8H80z" fill="#22335a"/><path d="M80-10h14v8H80z" fill="#ff5a4d"/><path d="M94-10h14v8H94z" fill="#4aa3ff"/><circle cx="40" cy="62" r="15" fill="#1b1d26"/><circle cx="40" cy="62" r="7" fill="#aab3c8"/><circle cx="144" cy="62" r="15" fill="#1b1d26"/><circle cx="144" cy="62" r="7" fill="#aab3c8"/><path d="M174 36h9v8h-9z" fill="#ffe08a"/></g>`;
const casa = (x, y, w, h, c, t) => `<path d="M${x} ${y}h${w}v${h}h-${w}z" fill="${c}"/><path d="M${x + w * .7} ${y}h${w * .3}v${h}h-${w * .3}z" fill="#0002"/><path d="M${x - 10} ${y}l18-28h${w - 16}l18 28z" fill="${t}"/><path d="M${x + 14} ${y + 24}h26v32h-26zM${x + w - 40} ${y + 24}h26v32h-26z" fill="#fff4dc"/><path d="M${x + 18} ${y + 28}h18v24h-18zM${x + w - 36} ${y + 28}h18v24h-18z" fill="#2e6f8e"/><path d="M${x + w / 2 - 13} ${y + h}v-50h26v50z" fill="#5a2f22"/>`;
const CENAS = {
  rua: () => `${C.grad("#3aaecb", "#ffe9bd")}<circle cx="640" cy="90" r="44" fill="#fff3c4"/><path d="M0 230q120-80 260-40t240-26 300 30v220H0z" fill="#7fb98a"/><path d="M0 268q200-50 400-16t400-10v170H0z" fill="#4f9460"/>${casa(40, 190, 120, 130, "#ffc36b", "#a5422a")}${casa(196, 206, 110, 114, "#f28d7c", "#8e2f1e")}<path d="M352 320V170h96v150z" fill="#fff4dc"/><path d="M412 320V170h36v150z" fill="#d9c6a0"/><path d="M342 172l58-52 58 52z" fill="#a5422a"/><path d="M400 120v-26M390 103h20" stroke="#fff" stroke-width="5"/><path d="M386 320v-44a14 14 0 0 1 28 0v44z" fill="#5a2f22"/><circle cx="400" cy="206" r="13" fill="#2e6f8e"/>${casa(500, 200, 116, 120, "#8fd0d6", "#a5422a")}${casa(654, 192, 120, 128, "#ffe08a", "#8e2f1e")}<path d="M0 318H800V420H0z" fill="#c98d5e"/><path d="M0 318H800v12H0z" fill="#e3b585"/>${rep(8, n => `<path d="M${n * 108 + 20} 372h44v6h-44z" fill="#a86f45"/>`)}<path d="M326 330V240" stroke="#5a3520" stroke-width="9"/><circle cx="326" cy="220" r="36" fill="#2f7a46"/><circle cx="314" cy="206" r="20" fill="#59a865"/>${viatura(470, 318, 1)}`,
  capital: () => `${C.grad("#152a6b", "#ff8f6b")}<circle cx="560" cy="200" r="56" fill="#ffd98a"/>${rep(13, n => { const h = 130 + (n * 71) % 130; return `<path d="M${n * 66 - 14} ${330 - h}h56v${h}h-56z" fill="${["#33407f", "#3c4a90", "#2b376f"][n % 3]}"/>`; })}${rep(9, n => { const h = 90 + (n * 53) % 120, x = n * 96 - 20; return `<path d="M${x} ${350 - h}h78v${h}h-78z" fill="${["#16214f", "#1b2a63", "#131c45"][n % 3]}"/>${rep(12, m => (n * 5 + m * 3) % 4 ? `<path d="M${x + 10 + m % 3 * 22} ${360 - h + (m / 3 | 0) * 24}h13v14h-13z" fill="#ffd36b" opacity=".85"/>` : "")}`; })}<path d="M0 340H800V420H0z" fill="#20283f"/><path d="M0 340H800v9H0z" fill="#5a6890"/>${rep(8, n => `<path d="M${n * 110 + 10} 386h56v6h-56z" fill="#ffe08a"/>`)}${viatura(120, 326, 1.05)}<path d="M640 350V240h40" stroke="#0d142c" stroke-width="8" fill="none"/><path d="M666 226h28v64h-28z" fill="#0d142c"/><circle cx="680" cy="238" r="7" fill="#ff5a4d"/><circle cx="680" cy="258" r="7" fill="#7a6a2a"/><circle cx="680" cy="278" r="7" fill="#1f5a3c"/>`,
  sala: (p, q, ex) => `<path d="M0 0H800V420H0z" fill="${p}"/><path d="M0 220H800V330H0z" fill="${q}"/><path d="M0 214H800v8H0z" fill="#fff3"/><path d="M0 324H800V420H0z" fill="#5b3a2b"/><path d="M60 60h150v110H60z" fill="#fff4dc"/><path d="M70 70h130v90H70z" fill="#0e1b45"/><path d="M70 140l20-24 18 14 24-36 22 26 20-14 26 30v24H70z" fill="#1f3270"/>${rep(9, n => `<path d="M${82 + n * 13} ${146 - n % 3 * 8}h5v5h-5z" fill="#ffd36b"/>`)}<path d="M132 70v90" stroke="#fff4dc" stroke-width="6"/><circle cx="620" cy="86" r="34" fill="#fff"/><circle cx="620" cy="86" r="34" fill="none" stroke="#26180f" stroke-width="5"/><path d="M620 86V64M620 86l14 8" stroke="#26180f" stroke-width="4"/>${ex}<ellipse cx="400" cy="402" rx="280" ry="12" fill="#0004"/><path d="M130 292h540v22H130z" fill="#b9743f"/><path d="M150 314h500v86H150z" fill="#8a4c29"/><path d="M176 330h130v54H176zM494 330h130v54H494z" fill="#9f5c34"/><circle cx="241" cy="357" r="5" fill="#ffd36b"/><circle cx="559" cy="357" r="5" fill="#ffd36b"/><path d="M470 210h110v72H470z" fill="#1a2238"/><path d="M477 217h96v58h-96z" fill="#8fd6ea"/><path d="M486 230h50M486 242h70M486 254h40" stroke="#1b3577" stroke-width="4"/><path d="M515 282h20v10h-20z" fill="#1a2238"/><path d="M200 292v-10h90v10zM206 282v-9h84v9zM198 273v-9h88v9z" fill="#fffaf0" stroke="#c9b48a" stroke-width="2"/><path d="M340 292v-24h26v24z" fill="#ff6a4d"/><path d="M366 273h8v11h-8" stroke="#ff6a4d" stroke-width="4" fill="none"/>`,
  bairro: () => `${C.grad("#ffcf7a", "#fff1d0")}<path d="M0 240q200-70 400-30t400-20v230H0z" fill="#f2a25c"/>${casa(20, 196, 116, 124, "#8fd0d6", "#a5422a")}${casa(664, 196, 116, 124, "#f28d7c", "#8e2f1e")}<path d="M170 110h460v212H170z" fill="#fff8e8"/><path d="M160 96h480v26H160z" fill="#1b3577"/><path d="M200 150h110v90H200zM490 150h110v90H490z" fill="#2e6f8e"/><path d="M200 196h110M255 150v90M490 196h110M545 150v90" stroke="#fff" stroke-width="5"/><path d="M345 322V150h110v172z" fill="#7a4326"/><path d="M356 160h88v162h-88z" fill="#2b1a12"/><path d="M160 246h480v16H160z" fill="#ff6a4d"/>${rep(12, n => `<path d="M${160 + n * 40} 262h40v16a20 12 0 0 1-40 0z" fill="${n % 2 ? "#fff" : "#ff6a4d"}"/>`)}<text x="400" y="115" text-anchor="middle" font-family="Plus Jakarta Sans,Inter,sans-serif" font-weight="800" font-size="18" fill="#fff">Balcão da Cidadania</text><path d="M0 320H800V420H0z" fill="#d5cbb8"/><path d="M0 320H800v10H0z" fill="#f4ecdc"/>${[[250, "#1c7f86"], [300, "#c8402c"], [520, "#5b3a86"], [566, "#e09a2d"]].map(([x, c], i) => `<ellipse cx="${x}" cy="398" rx="22" ry="5" fill="#0003"/><path d="M${x - 17} 396v-48q0-18 17-18t17 18v48z" fill="${c}"/><circle cx="${x}" cy="314" r="14" fill="${["#c98a62", "#7c4a2c", "#e6b48e", "#a86a42"][i]}"/><path d="M${x - 15} 313q0-18 15-18t15 18q-8-7-15-7t-15 7z" fill="#2a1a14"/>`).join("")}`,
  forum: () => `${C.grad("#5b3a86", "#ffb08a")}<circle cx="120" cy="100" r="40" fill="#ffe7b0"/><path d="M0 280q200-40 400-14t400-12v166H0z" fill="#4a3478"/><path d="M190 150 400 60l210 90z" fill="#fff4dc"/><path d="M230 142 400 70l170 72z" fill="#e3d1a8"/><path d="M400 88v44M374 100h52M374 100l-12 22h24zM426 100l-12 22h24z" stroke="#8a5a2a" stroke-width="4" fill="none"/><path d="M190 150h420v20H190z" fill="#fff8e8"/>${rep(6, n => `<path d="M${208 + n * 70} 170h34v140h-34z" fill="#fff4dc"/><path d="M${230 + n * 70} 170h12v140h-12z" fill="#cdb98e"/>`)}<path d="M176 310h448v18H176zM156 328h488v18H156zM136 346h528v18H136z" fill="#f1e2bf"/><path d="M136 358h528v6H136zM156 340h488v6H156z" fill="#cdb98e"/><path d="M0 362H800V420H0z" fill="#33235c"/>${[70, 730].map(x => `<path d="M${x} 364V280" stroke="#3a2418" stroke-width="10"/><circle cx="${x}" cy="256" r="44" fill="#2f6f5a"/><circle cx="${x - 12}" cy="242" r="24" fill="#4f9a78"/>`).join("")}`,
  prefeitura: () => `${C.grad("#52b7d8", "#fdf0cf")}<path d="M0 270q200-60 400-20t400-20v190H0z" fill="#6fb27c"/><path d="M150 170h500v160H150z" fill="#ffd98a"/><path d="M150 160h500v16H150z" fill="#fff8e8"/><path d="M330 90h140v240H330z" fill="#fff1cf"/><path d="M430 90h40v240h-40z" fill="#e3cd96"/><path d="M318 92l82-44 82 44z" fill="#b4482f"/><circle cx="400" cy="126" r="20" fill="#fff" stroke="#5a3a22" stroke-width="4"/><path d="M400 126v-13M400 126l9 5" stroke="#26180f" stroke-width="3"/>${[180, 250, 500, 570].map(x => `<path d="M${x} 200h44v60h-44z" fill="#fff"/><path d="M${x + 5} 205h34v50h-34z" fill="#2e6f8e"/><path d="M${x + 22} 205v50" stroke="#fff" stroke-width="4"/>`).join("")}<path d="M370 330v-70a30 30 0 0 1 60 0v70z" fill="#6e3a22"/><path d="M400 48V8" stroke="#555" stroke-width="4"/><path d="M402 10q22-10 40 0t30 0v22q-14 8-30 0t-40 0z" fill="#ff6a4d"/><path d="M0 328H800V420H0z" fill="#d8c39a"/><path d="M340 330h120l60 90H280z" fill="#f2e4c2"/>${[90, 710].map(x => `<path d="M${x} 350v-60" stroke="#5a3520" stroke-width="9"/><circle cx="${x}" cy="262" r="38" fill="#2f7a46"/><circle cx="${x - 10}" cy="250" r="20" fill="#59a865"/>`).join("")}`
};
const cena = (k, alt) => { const f = k === "delegacia" ? CENAS.sala("#24407f", "#1a2f63", `<path d="M330 50h170v110H330z" fill="#c69a5a"/><path d="M342 62h40v28h-40zM400 74h36v44h-36zM452 60h36v30h-36zM350 108h36v36h-36z" fill="#fffaf0"/><path d="M362 76 418 96 470 75M418 96l-50 30" stroke="#e2412e" stroke-width="3" fill="none"/>`) : k === "gabinete" ? CENAS.sala("#1c5a5e", "#134347", `<path d="M330 44h180v126H330z" fill="#5a3520"/>${rep(16, n => `<path d="M${340 + n % 8 * 20} ${(n > 7 ? 114 : 54) + n % 3 * 4}h16v${46 - n % 3 * 4}h-16z" fill="${["#e2412e", "#ffd36b", "#fff4dc", "#8fd0d6", "#b86b9b"][n * 3 % 5]}"/>`)}`) : CENAS[k](); return `<svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${esc(alt || "")}">${f}</svg>`; };
const PELE = ["#e8b996", "#c98a62", "#8a5836", "#6d4128", "#f0c8a8", "#a86a42"], CAB = ["#2a1a14", "#5a3320", "#8d8d90", "#1c1211", "#a0522d"], ROU = ["#1c7f86", "#c8402c", "#5b3a86", "#e09a2d", "#3c6e57", "#31456f"], EST = ["curto", "coque", "lado", "chanel", "longo", "black", "careca"];
const pessoa = (nome, i) => A.rosto([PELE[i * 5 % 6], CAB[i * 3 % 5], /^(Seu|Rogério|Tião|Caio|Homem|Wagner|Fábio|Emil|Guarda|Secretário|Agente|Escrivão)/.test(nome) ? ["curto", "lado", "careca"][i % 3] : EST[[1, 3, 4, 5][i % 4]], ROU[(i * 7 + nome.length) % 6], i % 4 === 1 ? "oculos" : ""], nome.split(",")[0]);

/* ---------- jogo ---------- */
let el, io, d, rota, tela, ult = "", ruim = "";
const topicos = () => (window.MATERIAS || []).flatMap(m => m.topicos), topico = id => topicos().find(t => t.id === id);
const elegivel = q => !/^Flashcard/.test(q.fonte || "") && !q.texto && !q.enunciadoHtml && !q.imagem && (q.enunciado || "").length < 750 && (q.tipo === "ce" || (q.alternativas || []).join("").length < 1100);
const salva = () => { ult = JSON.stringify(d); io.gravar(JSON.parse(ult)); };
const car = () => CS.find(c => "jogo-" + c.id === rota), prog = c => (d[c.id] ||= { f: 0, n: [], at: null });
const link = (t, x) => topico(t) || !window.MATERIAS ? `<a class="ds-lk" href="${io.site || ""}#${t}" ${io.site ? 'target="_blank" rel="noopener"' : ""}>${x || "Estudar este assunto"}: ${esc(topico(t)?.titulo || "no Aprovadex")}</a>` : "";
function pinta(h, foco) { el.innerHTML = `<div class="ds" id="dsRaiz">${h}</div>`; if (foco) { const f = el.querySelector("[data-foco]"); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); f.scrollIntoView({ block: "nearest" }); } } }
function sobe() { const y = el.getBoundingClientRect().top; if (y < 0) scrollTo({ top: Math.max(0, scrollY + y - 72) }); }

function central() {
  tela = "central";
  const ds = io.dossie?.() || {}, nd = Object.keys(ds.casos || {}).length;
  const cards = [{ h: "dossie", c: A.cena("cidade", ""), n: "Dossiê Santa Aurélia", s: "Penal e Processo Penal", r: "Investigue três casos ligados, interrogue suspeitos e descubra quem comanda a cidade.", p: nd ? `${nd} de 3 casos resolvidos` : "Abrir a investigação" },
    ...CS.map(c => { const p = d[c.id] || { f: 0 }; return { h: "jogo-" + c.id, c: cena(c.cena, ""), n: c.nome, s: c.sub, r: c.resumo, p: p.f >= c.fases.length ? "Carreira completa" : p.f || p.at ? `Fase ${Math.min(p.f + 1, c.fases.length)} de ${c.fases.length}: ${c.fases[p.f].nome}` : "Começar a carreira" }; })];
  pinta(`<div class="ds-baixo"><h1>Jogos do Aprovadex</h1><p>Aprenda decidindo casos. Cada resposta mostra o fundamento e o assunto para estudar.</p><div class="ds-casos" style="--min:300px">${cards.map(x => `<button class="ds-caso" data-ir="${x.h}">${x.c}<span><h3>${esc(x.n)}</h3>${esc(x.r)}<small>${esc(x.s)}</small><strong>${esc(x.p)}</strong></span></button>`).join("")}</div></div>`);
}
function trilha() {
  tela = "trilha"; const c = car(), p = prog(c);
  pinta(`<div class="ds-capa tr">${cena(c.cena, "Cenário do jogo " + c.nome)}<div class="tx"><h1>${esc(c.nome)}</h1><p>${esc(c.resumo)}</p>
  <p>Em cada fase, você atende ocorrências e faz um exame com questões do Aprovadex. Acertando ${LIMITE / 10 * 100}% do total, você é promovido.</p>
  <div class="ds-trilha">${c.fases.map((f, i) => { const ok = i <= p.f, n = p.n[i], on = p.at?.f === i; return `<button data-f="${i}" class="${n != null ? "ok" : ""}" ${ok ? "" : "disabled"}><b>${esc(f.nome)}</b><small>${esc(f.cargo)}</small><strong>${!ok ? "Conclua a fase anterior" : on ? "Continuar de onde parou" : n != null ? `Melhor resultado: ${n}%. Jogar de novo` : "Assumir o posto"}</strong></button>`; }).join("")}</div>
  <div class="ds-lin"><button class="ds-sec" data-ir="jogos">Todos os jogos</button></div><p><small>Pessoas, cidades e situações fictícias. Confira sempre os textos legais na fonte oficial.</small></p></div></div>`);
}
function sorteia(f) {
  const r = io.respostas?.() || {}, l = f.top.flatMap(id => { const t = topico(id); return t ? t.questoes.map((q, i) => ({ id, i, q })).filter(x => elegivel(x.q)) : []; });
  const peso = x => (x.i in (r[x.id] || {}) ? 1 : 0) + Math.random() * .9, fora = l.map(x => [peso(x), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]), sai = [];
  for (const id of f.top) { const x = fora.find(x => x.id === id && !sai.includes(x)); if (x && sai.length < NEX) sai.push(x); }
  for (const x of fora) if (sai.length < NEX && !sai.includes(x)) sai.push(x);
  return sai.map(x => [x.id, x.i]);
}
function topo(a, c) { const f = c.fases[a.f], tot = f.oc.length + a.ex.length, n = a.i < 0 ? 0 : a.i; return `<div class="ds-topo"><b>${esc(f.nome)}</b><span class="ds-num2"><span>${a.pts} pontos</span>${a.sq > 1 ? `<span>${a.sq} acertos seguidos</span>` : ""}</span><button class="mini" data-a="trilha">Sair</button><span class="ds-barra"><i style="width:${100 * n / tot}%"></i></span></div>`; }
function jogo(foco) {
  tela = "jogo"; const c = car(), a = prog(c).at, f = c.fases[a.f], n = f.oc.length;
  if (a.i < 0) return pinta(topo(a, c) + `<div class="ds-faixa">${cena(f.cena, f.nome)}</div><div class="ds-baixo"><h2>${esc(f.cargo)}</h2><p>${esc(f.intro)}</p><button class="ds-ir" data-a="seg">Atender a primeira ocorrência</button></div>`);
  if (a.i < n) {
    const [q, seg, k, per, o, fun, ex, t] = f.oc[a.i], g = a.g, r = a.r, fim = r != null, ok = r === 0;
    return pinta(topo(a, c) + `<div class="ds-baixo"><div class="ds-bo"><header>${pessoa(q, a.f * 6 + a.i)}<span><b>${esc(q)}</b><small>Ocorrência ${a.i + 1} de ${n}</small></span></header>
     <p class="tx">${seg.map((s, i) => `<button data-g="${i}" ${g != null ? "disabled" : ""} class="${g == null ? "" : i === k ? "mk" : i === g ? "no" : ""}">${esc(s)}</button>`).join(" ")}</p>${fim && ok ? `<div class="ds-carimbo">${esc(o[0].length < 44 ? o[0] : "Decisão correta")}</div>` : ""}</div>
     ${g == null ? `<h3>${esc(c.acao)}</h3><p>Toque na parte do relato que mais pesa na sua decisão.</p>` : `${fim ? "" : `<p data-foco>${g === k ? "Bom olho. É esse o detalhe que importa." : "O detalhe decisivo está grifado em amarelo."}</p>`}<h3>${esc(per)}</h3><div class="ds-ops duas par">${ordem(o.length, seg[0] + per).map(i => `<button data-r="${i}" ${fim ? "disabled" : ""} class="${fim ? !i ? "ok" : i === r ? "er" : "" : ""}">${esc(o[i])}</button>`).join("")}</div>`}
     ${fim ? `<div class="ds-ret ${ok ? "" : "er"}" data-foco><strong>${ok ? "Decisão correta" : "Não é esse o caminho"}</strong><p>${esc(ex)}</p><small>${esc(fun)}</small></div>${link(t)}<button class="ds-ir" data-a="seg">${a.i + 1 < n ? "Próxima ocorrência" : a.ex.length ? "Ir para o exame de promoção" : "Ver resultado"}</button>` : ""}</div>`, foco);
  }
  if (a.i < n + a.ex.length) {
    const j = a.i - n, [id, i] = a.ex[j], t = topico(id), q = t?.questoes[i];
    if (!q) { a.ex.splice(j, 1); salva(); return jogo(); }
    const r = a.r, fim = r != null, ops = q.tipo === "ce" ? [[true, "Certo"], [false, "Errado"]] : q.alternativas.map((x, k) => [k, "ABCDE"[k] + ") " + x]);
    return pinta(topo(a, c) + `<div class="ds-baixo"><h2>Exame de promoção</h2><p>Questão ${j + 1} de ${a.ex.length}, do banco do Aprovadex.</p><div class="ds-q">${q.fonte ? `<small>${esc(q.fonte)}</small>` : ""}${esc(q.enunciado)}</div><div class="ds-ops ${q.tipo === "ce" ? "duas" : ""}">${ops.map(([v, x]) => `<button data-e="${v}" ${fim ? "disabled" : ""} class="${fim ? v === q.gabarito ? "ok" : v === r ? "er" : "" : ""}">${esc(x)}</button>`).join("")}</div>
    ${fim ? `<div class="ds-ret ${r === q.gabarito ? "" : "er"}" data-foco><strong>${r === q.gabarito ? "Resposta correta" : "Resposta incorreta"}</strong><p>${esc(q.comentario || "")}</p>${r !== q.gabarito && io.responde ? "<small>A questão foi para o seu caderno de erros.</small>" : ""}</div>${link(id)}<button class="ds-ir" data-a="seg">${j + 1 < a.ex.length ? "Próxima questão" : "Ver resultado"}</button>` : ""}</div>`, foco);
  }
  final();
}
function final() {
  const c = car(), p = prog(c), a = p.at, f = c.fases[a.f], tot = f.oc.length + a.ex.length, pc = Math.round(100 * a.ac / tot), ok = pc >= LIMITE * 10, prox = c.fases[a.f + 1];
  if (ok) { p.f = Math.max(p.f, a.f + 1); p.n[a.f] = Math.max(p.n[a.f] || 0, pc); } for (let i = 0; i < p.n.length; i++) p.n[i] ??= null;
  const rever = [...new Set(a.er)]; p.at = null; salva(); tela = "fim";
  pinta(`<div class="ds-faixa">${cena(ok && prox ? prox.cena : f.cena, "")}</div><div class="ds-baixo"><h2>${ok ? prox ? "Promoção confirmada" : "Carreira completa" : "Ainda não foi desta vez"}</h2><p>${ok ? prox ? `Seu novo posto é ${esc(prox.nome)}: ${esc(prox.cargo.toLowerCase())}.` : "Você chegou ao topo. Refaça as fases para melhorar seus resultados ou comece outra carreira." : `Você precisa de ${LIMITE * 10}% para ser promovido. Reveja os assuntos abaixo e tente de novo.`}</p>
  <div class="ds-num"><div><b>${pc}%</b><span>de acertos</span></div><div><b>${a.ac} de ${tot}</b><span>decisões e questões</span></div><div><b>${a.pts}</b><span>pontos</span></div></div>
  ${rever.length ? `<h3>Para estudar</h3><div>${rever.map(t => `<div>${link(t, "Rever")}</div>`).join("")}</div>` : ""}
  <div class="ds-lin">${ok && prox ? `<button class="ds-ir" data-f="${a.f + 1}">Assumir o novo posto</button>` : `<button class="ds-ir" data-f="${a.f}">Jogar esta fase de novo</button>`}<button class="ds-sec" data-a="trilha">Ver a carreira</button><button class="ds-sec" data-ir="jogos">Todos os jogos</button></div></div>`);
}
function marca(ok, pts, t) { const a = prog(car()).at; if (ok) { a.ac++; a.sq++; a.pts += pts + Math.min(5, a.sq - 1) * 20; } else { a.sq = 0; a.er.push(t); } }
function clique(e) {
  const b = e.target.closest("button"); if (!b || !el.contains(b) || b.disabled) return;
  const s = b.dataset;
  if (s.ir) { location.hash = s.ir; return; }
  if (s.a === "trilha") { trilha(); return sobe(); }
  const c = car(); if (!c) return; const p = prog(c), a = p.at;
  if (s.f) { const f = +s.f; if (p.at?.f !== f) p.at = { f, i: -1, g: null, r: null, ac: 0, sq: 0, pts: 0, er: [], ex: sorteia(c.fases[f]) }; salva(); jogo(); return sobe(); }
  if (!a) return; const oc = c.fases[a.f].oc;
  if (s.g != null && a.g == null) { a.g = +s.g; if (a.g === oc[a.i][2]) a.pts += 40; salva(); return jogo(1); }
  if (s.r != null && a.r == null) { a.r = +s.r; marca(a.r === 0, 100, oc[a.i][7]); salva(); return jogo(1); }
  if (s.e != null && a.r == null) { const [id, i] = a.ex[a.i - oc.length], q = topico(id).questoes[i]; a.r = q.tipo === "ce" ? s.e === "true" : +s.e; marca(a.r === q.gabarito, 120, id); io.responde?.(id, i, a.r); salva(); return jogo(1); }
  if (s.a === "seg") { a.i++; a.g = a.r = null; salva(); jogo(); sobe(); }
}
window.JOGOS = { abrir(onde, r, opcoes) {
  const novo = JSON.stringify(opcoes.ler() || {}); if (el === onde && rota === r && novo === ult && onde.querySelector("#dsRaiz")) return;
  el = onde; rota = r; io = opcoes; d = JSON.parse(novo); ult = novo; A.estilo("ds-css2", CSS); el.onsubmit = null; el.onclick = clique;
  for (const c of CS) { const a = d[c.id]?.at; if (a && !c.fases[a.f]) d[c.id].at = null; }
  car() ? trilha() : central();
}, estado: () => d };
})();
