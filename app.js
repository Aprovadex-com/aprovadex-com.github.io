{
const ORDEM = ["portugues", "constitucional", "administrativo", "penal", "processo-penal", "civil", "processo-civil"];
const MATS = (window.MATERIAS || []).slice().sort((a, b) => ORDEM.indexOf(a.id) - ORDEM.indexOf(b.id));
const CORES = ["#b23a48", "#0a8580", "#7a4fb0", "#c06a12", "#2f6fb3", "#5d7a1f", "#a3387a", "#3d6b6b"];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------- progresso ----------
const LS = "estudos-progresso-v1";
let st = { estudado: {}, resp: {} };
try { const s = JSON.parse(localStorage.getItem(LS)); if (s) st = Object.assign(st, s); } catch (e) {}
let db = null, docRef = null, carregadoDb = false, syncMsg = "Progresso salvo neste navegador.";
let timer = null;
function salvar() {
  try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {}
  if (!docRef || !carregadoDb) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    docRef.set(JSON.parse(JSON.stringify(st))).catch(() => {
      carregadoDb = false; syncMsg = "Progresso salvo neste navegador (seu acesso não permite salvar na conta).";
    });
  }, 600);
}
let usr = null, meuId = null, souDono = false;
(async () => {
  try {
    if (!window.claude?.use) { com.status = "indisponivel"; return; }
    const [d, u] = await Promise.all([claude.use("db"), claude.use("user")]);
    if (!d) { com.status = "indisponivel"; atualizaCom(); return; }
    db = d; usr = u;
    meuId = u ? await u.id() : null;
    souDono = u ? ((await u.isOwner()) ?? false) : false;
    com.pode = u ? await u.can("data.write") : null;
    iniciaComunidade();
    if (!meuId) return;
    docRef = db.doc("data/users/" + meuId + "/progresso");
    const snap = await docRef.get();
    if (snap.exists) {
      const r = snap.data();
      st = { estudado: Object.assign({}, st.estudado, r.estudado), resp: Object.assign({}, st.resp, r.resp), ultimo: r.ultimo || st.ultimo };
    }
    carregadoDb = true;
    syncMsg = "Progresso salvo na sua conta: aparece em qualquer aparelho.";
    salvar();
    if (location.hash !== "#comunidade") render();
  } catch (e) {}
})();

// ---------- comunidade ----------
const com = { status: "carregando", posts: [], resps: [], reacs: [], nomes: {}, pode: null, abertos: new Set(), pend: false };
const TIPOS = { duvida: "Dúvida", conquista: "Conquista", resumo: "Resumo", geral: "Geral" };
function iniciaComunidade() {
  const t = setTimeout(() => { if (com.status === "carregando") { com.status = "lento"; atualizaCom(); } }, 10000);
  const ok = () => { clearTimeout(t); com.status = "ok"; };
  const erro = () => { clearTimeout(t); com.status = "erro"; atualizaCom(); };
  db.collection("posts").orderBy("criado", "desc").limit(300).onSnapshot(s => { com.posts = s.docs.map(d => ({ id: d.id, ...d.data() })); if (!s.metadata.fromCache) ok(); nomes(); atualizaCom(); }, erro);
  db.collection("respostas").orderBy("criado", "asc").limit(1000).onSnapshot(s => { com.resps = s.docs.map(d => ({ id: d.id, ...d.data() })); nomes(); atualizaCom(); }, () => {});
  db.collection("reacoes").limit(1000).onSnapshot(s => { com.reacs = s.docs.map(d => ({ id: d.id, ...d.data() })); atualizaCom(); }, () => {});
}
async function nomes() {
  if (!usr?.profiles) return;
  const ids = [...new Set([...com.posts, ...com.resps].map(p => p.autor).filter(i => i && !(i in com.nomes)))];
  if (!ids.length) return;
  try { const ps = await usr.profiles(ids); ids.forEach(i => com.nomes[i] = ps?.[i]?.name || ""); atualizaCom(); } catch (e) {}
}
const nome = id => (id === meuId ? "Você" : com.nomes[id]) || "Participante";
const ini = id => { const n = com.nomes[id] || "?"; return n.split(/\s+/).slice(0, 2).map(x => x[0] || "").join("").toUpperCase() || "?"; };
function rel(ms) {
  const d = (Date.now() - ms) / 60000;
  if (!(d >= 0)) return "";
  if (d < 1) return "agora";
  if (d < 60) return "há " + Math.floor(d) + " min";
  if (d < 1440) return "há " + Math.floor(d / 60) + " h";
  return new Date(ms).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function postHtml(p, curto) {
  const rs = com.resps.filter(r => r.post === p.id);
  const rc = com.reacs.filter(r => r.post === p.id);
  const eu = rc.some(r => r.autor === meuId);
  const mat = MATS.find(m => m.id === p.materia);
  const tipo = TIPOS[p.tipo] ? p.tipo : "geral";
  const aberto = com.abertos.has(p.id);
  return `<article class="post"><div class="ph"><span class="av">${esc(ini(p.autor))}</span><div><b>${esc(nome(p.autor))}</b><small>${esc(rel(p.criado))}</small></div>
    <span class="tp tp-${tipo}">${TIPOS[tipo]}</span>${mat ? `<span class="mt">${esc(mat.nome)}</span>` : ""}</div>
    <p class="pt">${esc(p.texto || "")}</p>
    ${curto ? `<a class="lk" href="#comunidade">${rs.length} resposta${rs.length === 1 ? "" : "s"} · ${rc.length} parabéns</a>` : `
    <div class="pa"><button class="pb ${eu ? "on" : ""}" data-rc="${esc(p.id)}" ${com.pode === false || !meuId ? "disabled" : ""}>Parabéns${rc.length ? " · " + rc.length : ""}</button>
    <button class="pb" data-ab="${esc(p.id)}">${aberto ? "Fechar respostas" : "Responder"}${rs.length ? " · " + rs.length : ""}</button>
    ${p.autor === meuId || souDono ? `<button class="pb del" data-dp="${esc(p.id)}">Excluir</button>` : ""}</div>
    ${aberto ? `<div class="rs">${rs.map(r => `<div class="r"><span class="av sm">${esc(ini(r.autor))}</span><div><b>${esc(nome(r.autor))}</b> <small>${esc(rel(r.criado))}</small>${r.autor === meuId || souDono ? ` <button class="pb del sm" data-dr="${esc(r.id)}">Excluir</button>` : ""}<p>${esc(r.texto || "")}</p></div></div>`).join("")}
      ${com.pode === false || !meuId ? "" : `<form class="rf" data-rf="${esc(p.id)}"><textarea id="r-${esc(p.id)}" rows="2" maxlength="1500" placeholder="Escreva uma resposta" aria-label="Resposta"></textarea><button class="btn pri">Enviar</button></form>`}</div>` : ""}`}
  </article>`;
}
function filtro() { return $("#cfil")?.value || ""; }
function desenhaFeed() {
  const f = $("#feed"); if (!f) return;
  if (f.contains(document.activeElement) && document.activeElement.tagName === "TEXTAREA") { com.pend = true; return; }
  com.pend = false;
  const fl = filtro();
  const lista = com.posts.filter(p => !fl || p.tipo === fl || p.materia === fl);
  if (com.status === "indisponivel") f.innerHTML = `<div class="vazio"><h3>Comunidade indisponível aqui</h3><p>A comunidade funciona na versão do Aprovadex no Claude. <a href="https://claude.ai/artifact/UBpGnQBnxbAdkDbCybUAoi">Abrir a versão com comunidade</a> (é preciso ter conta no Claude e ter sido convidado).</p></div>`;
  else if (com.status === "erro") f.innerHTML = `<div class="vazio"><h3>Não foi possível carregar a comunidade</h3><p>Tente abrir a página novamente mais tarde.</p></div>`;
  else if (!lista.length && com.status !== "ok") f.innerHTML = `<p class="base">${com.status === "lento" ? "A comunidade está demorando para responder…" : "Carregando publicações…"}</p>`;
  else if (!lista.length) f.innerHTML = `<div class="vazio"><h3>${fl ? "Nada com esse filtro ainda" : "Nenhuma publicação ainda"}</h3><p>Publique a primeira dúvida, um resumo ou uma conquista para começar a conversa.</p></div>`;
  else f.innerHTML = lista.map(p => postHtml(p, false)).join("");
}
function desenhaPrev() {
  const v = $("#prev"); if (!v) return;
  const ps = com.posts.slice(0, 3);
  v.innerHTML = ps.length ? ps.map(p => postHtml(p, true)).join("") : `<div class="vazio sm"><p>${com.status === "indisponivel" ? `A comunidade funciona na <a href="https://claude.ai/artifact/UBpGnQBnxbAdkDbCybUAoi">versão do Aprovadex no Claude</a>.` : "Ainda não há publicações. Seja o primeiro a postar."}</p></div>`;
}
function atualizaCom() {
  if (location.hash === "#comunidade") { desenhaFeed(); avisoEscrita(); } else if (!location.hash || location.hash === "#") desenhaPrev();
}
function avisoEscrita() {
  const a = $("#caviso"), pf = $("#pf"); if (!a || !pf) return;
  const so = com.pode === false || (com.status !== "carregando" && !meuId);
  a.hidden = !so; pf.querySelectorAll("textarea,select,button").forEach(e => e.disabled = so);
}
function comunidade() {
  if (!$("#feed")) {
    $("#main").innerHTML = `<div class="crumb">Aprovadex</div><h2>Comunidade</h2><p class="base">Dúvidas, resumos e conquistas de quem estuda junto. Só quem tem acesso a este site vê as publicações.</p>
    <p class="aviso" id="caviso" hidden>Seu acesso permite ler, mas não publicar. Peça a quem administra o Aprovadex para te convidar com permissão de edição.</p>
    <form id="pf" class="compose"><textarea id="ptxt" rows="3" maxlength="2000" placeholder="Compartilhe uma dúvida, um resumo ou uma conquista" aria-label="Nova publicação"></textarea>
    <div class="crow"><select id="ptipo" aria-label="Tipo">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
    <select id="pmat" aria-label="Matéria"><option value="">Sem matéria</option>${MATS.map(m => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select>
    <button class="btn pri" id="ppub">Publicar</button></div><p class="erro" id="perro" hidden></p></form>
    <div class="fil"><label for="cfil">Mostrar</label><select id="cfil"><option value="">Tudo</option>${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}${MATS.map(m => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select></div>
    <div id="feed"></div>`;
  }
  desenhaFeed(); avisoEscrita();
}
async function grava(fn, errEl) {
  try { await fn(); return true; }
  catch (e) {
    if (e?.code === "invalid_argument") { com.pode = false; avisoEscrita(); }
    if (errEl) { errEl.hidden = false; errEl.textContent = e?.code === "quota_exceeded" ? "O espaço da comunidade está cheio. Exclua publicações antigas." : e?.code === "invalid_argument" ? "Seu acesso não permite publicar." : "Não foi possível salvar. Tente de novo."; }
    return false;
  }
}

// ---------- utilidades ----------
const todos = () => MATS.flatMap(m => m.topicos.map(t => ({ m, t })));
const acha = id => todos().find(x => x.t.id === id);
function placar(t) {
  const r = st.resp[t.id] || {}, qs = t.questoes || [];
  let feitas = 0, certas = 0;
  qs.forEach((q, i) => { if (i in r) { feitas++; if (r[i] === q.gabarito) certas++; } });
  return { feitas, certas, total: qs.length };
}
function geral() {
  let prontos = 0, est = 0, f = 0, c = 0;
  todos().forEach(({ t }) => { if (t.status === "pronto") { prontos++; if (st.estudado[t.id]) est++; const p = placar(t); f += p.feitas; c += p.certas; } });
  return { prontos, est, f, c };
}

// ---------- menu ----------
const abertas = new Set();
function menu(atual) {
  $("#menu").innerHTML = MATS.map(m => {
    const pr = m.topicos.filter(t => t.status === "pronto").length;
    const aberto = abertas.has(m.id);
    return `<div class="mat"><button data-mat="${m.id}" aria-expanded="${aberto}">${esc(m.nome)}<small>${pr}/${m.topicos.length}</small></button>
    ${aberto ? `<ul>${m.topicos.map(t => `<li><a href="#${t.id}" class="${t.status === "pronto" ? "" : "pend"}" ${t.id === atual ? 'aria-current="page"' : ""}><span class="dot ${st.estudado[t.id] ? "ok" : ""}"></span>${esc(t.titulo)}</a></li>`).join("")}</ul>` : ""}</div>`;
  }).join("");
}
$("#menu").addEventListener("click", e => {
  const b = e.target.closest("[data-mat]");
  if (b) { const id = b.dataset.mat; abertas.has(id) ? abertas.delete(id) : abertas.add(id); menu(location.hash.slice(1)); }
  else if (e.target.closest("a") && matchMedia("(max-width:860px)").matches) $("#nav").open = false;
});

const SIGLA = { portugues: "Pt", constitucional: "CF", administrativo: "Adm", penal: "Pen", "processo-penal": "PP", civil: "Civ", "processo-civil": "PC" };
const COR = { portugues: "#e8664f", constitucional: "#3b82f6", administrativo: "#14b8a6", penal: "#a855f7", "processo-penal": "#f59e0b", civil: "#ec4899", "processo-civil": "#22c55e" };

// ---------- telas ----------
let aba = "conteudo";
function inicio() {
  const g = geral();
  const pct = g.f ? Math.round(100 * g.c / g.f) : null;
  const ult = st.ultimo && acha(st.ultimo);
  const cont = ult || todos().find(x => x.t.status === "pronto" && !st.estudado[x.t.id]) || todos().find(x => x.t.status === "pronto");
  const ring = pct == null ? 0 : pct;
  $("#main").innerHTML = `
  <section class="hero"><div class="hin">
    <div class="hl">
      <p class="ola">Área jurídica</p>
      <h2>${ult ? "Continue de onde parou" : "Comece pelo primeiro tópico pronto"}</h2>
      ${cont ? `<a class="cont" href="#${cont.t.id}"><span class="sig" style="--c:${COR[cont.m.id]}">${SIGLA[cont.m.id] || ""}</span><span><small>${esc(cont.m.nome)}</small><b>${esc(cont.t.titulo)}</b></span><span class="seta" aria-hidden="true">→</span></a>` : ""}
      <div class="kpis">
        <div><b>${g.est}<i>/${g.prontos}</i></b><span>tópicos estudados</span></div>
        <div><b>${g.f}</b><span>questões respondidas</span></div>
      </div>
    </div>
    <div class="ring" style="--p:${ring}"><div><b>${pct == null ? "–" : pct + "%"}</b><span>de acertos</span></div></div>
  </div></section>
  <section class="sec"><div class="sin">
    <h3 class="tit">Matérias</h3>
    <div class="cards">${MATS.map(m => {
      const pr = m.topicos.filter(t => t.status === "pronto");
      const est = pr.filter(t => st.estudado[t.id]).length;
      const alvo = (pr[0] || m.topicos[0]).id;
      return `<a class="card" href="#${alvo}" style="--c:${COR[m.id]}"><span class="sig">${SIGLA[m.id] || ""}</span><h4>${esc(m.nome)}</h4><p>${pr.length ? `${pr.length} de ${m.topicos.length} tópicos prontos · ${est} estudado${est === 1 ? "" : "s"}` : `${m.topicos.length} tópicos · aguardando material`}</p><div class="prog"><i style="width:${m.topicos.length ? 100 * est / m.topicos.length : 0}%"></i><i class="pr" style="width:${m.topicos.length ? 100 * (pr.length - est) / m.topicos.length : 0}%"></i></div></a>`;
    }).join("")}</div>
    <div class="th"><h3 class="tit">Comunidade</h3><a class="btn" href="#comunidade">Abrir a comunidade</a></div>
    <div id="prev" class="prev"></div>
    <p class="sync">${esc(syncMsg)}</p>
  </div></section>`;
}

function topico(m, t) {
  abertas.add(m.id);
  if (st.ultimo !== t.id) { st.ultimo = t.id; salvar(); }
  const head = `<div class="crumb">${esc(m.nome)}</div><h2>${esc(t.titulo)}</h2>${t.base ? `<p class="base">Base: ${esc(t.base)}</p>` : ""}`;
  if (t.status !== "pronto") {
    $("#main").innerHTML = head + `<div class="vazio"><h3>Aguardando seu material</h3><p>Este tópico ainda não tem conteúdo. Envie o material na conversa com o Claude para que ele seja revisado, atualizado e publicado aqui com resumo, mapa mental e questões.</p></div>`;
    return;
  }
  const p = placar(t);
  $("#main").innerHTML = head + (t.atualizacao ? `<div class="atual">${esc(t.atualizacao)}</div>` : "") +
    `<div class="bar"><div class="tabs" role="tablist">
      <button role="tab" data-aba="conteudo" aria-selected="${aba === "conteudo"}">Conteúdo</button>
      <button role="tab" data-aba="mapa" aria-selected="${aba === "mapa"}">Mapa mental</button>
      <button role="tab" data-aba="questoes" aria-selected="${aba === "questoes"}">Questões <small>(${p.feitas}/${p.total})</small></button>
    </div><button class="btn ${st.estudado[t.id] ? "on" : ""}" id="estudei">${st.estudado[t.id] ? "Estudado ✓" : "Marcar como estudado"}</button></div><div class="pane" id="pane"></div>`;
  if (aba === "conteudo") $("#pane").innerHTML = `<div class="txt">${t.resumo}</div>`;
  if (aba === "mapa") mapa(t);
  if (aba === "questoes") questoes(t);
}

function no(n, d, cor) {
  const filhos = n.c || [];
  const c = d === 1 ? cor : d > 1 ? cor : "";
  const cls = d === 0 ? "raiz" : d === 1 ? "n1" : "";
  const btn = `<button class="node ${cls}" style="--c:${c}" ${filhos.length ? 'data-tg aria-expanded="true"' : ""}>${esc(n.t)}<span class="mais"></span></button>`;
  const sub = filhos.length ? `<ul>${filhos.map((f, i) => `<li>${no(f, d + 1, d === 0 ? CORES[i % CORES.length] : cor)}</li>`).join("")}</ul>` : "";
  return d === 0 ? `<div class="row">${btn}${sub}</div>` : btn + sub;
}
function mapa(t) {
  $("#pane").innerHTML = `<div class="mmtools"><button class="btn" id="mmab">Expandir tudo</button><button class="btn" id="mmfe">Recolher ramos</button></div>
  <p class="base" style="margin:0 0 8px">Toque em um item para abrir ou fechar o ramo.</p><div class="mm">${no(t.mapa, 0, "")}</div>`;
}
function marcaRamo(li, fechar) {
  li.classList.toggle("fechado", fechar);
  const b = li.querySelector(":scope>.node"), n = li.querySelectorAll(":scope>ul>li").length;
  b.setAttribute("aria-expanded", !fechar);
  b.querySelector(".mais").textContent = fechar ? "+" + n : "";
}

function questoes(t) {
  const r = st.resp[t.id] || {}, p = placar(t);
  const L = "ABCDE";
  $("#pane").innerHTML = `<div class="qhead"><div class="score"><b>${p.certas} de ${p.feitas} certas</b><div class="meter"><i style="width:${p.feitas ? 100 * p.certas / p.feitas : 0}%"></i></div></div>
  ${p.feitas ? `<button class="btn" id="refazer">Refazer questões</button>` : ""}</div>` +
  t.questoes.map((q, i) => {
    const feita = i in r, v = r[i];
    const ops = q.tipo === "ce" ? [[true, "Certo"], [false, "Errado"]] : q.alternativas.map((a, k) => [k, `<b>${L[k]})</b> <span>${esc(a)}</span>`]);
    return `<div class="q"><div class="tag">Questão ${i + 1} · ${q.tipo === "ce" ? "Certo ou errado" : "Múltipla escolha"}</div><p>${esc(q.enunciado)}</p>
    <div class="ops ${q.tipo}">${ops.map(([val, lab]) => {
      let c = "";
      if (feita) { if (val === q.gabarito) c = "certa"; else if (val === v) c = "errada"; }
      return `<button class="op ${c}" data-q="${i}" data-v="${val}" ${feita ? "disabled" : ""}>${lab}</button>`;
    }).join("")}</div>
    ${feita ? `<div class="com"><b class="${v === q.gabarito ? "ok" : "no"}">${v === q.gabarito ? "Você acertou." : "Você errou."}</b> ${esc(q.comentario)}</div>` : ""}</div>`;
  }).join("");
}

function render() {
  const id = location.hash.slice(1);
  const x = id && acha(id);
  const mat = id && MATS.find(m => m.id === id);
  const ehCom = id === "comunidade";
  if (x) topico(x.m, x.t);
  else if (mat) { location.replace("#" + mat.topicos[0].id); return; }
  else if (ehCom) comunidade();
  else { inicio(); desenhaPrev(); }
  document.body.classList.toggle("home", !x && !ehCom);
  const nc = $("#nav-com"); if (nc) nc.toggleAttribute("aria-current", ehCom);
  const ni = $("#nav-inicio"), nm = $("#nav-mat");
  if (ni && nm) {
    ni.toggleAttribute("aria-current", !x && !ehCom); nm.toggleAttribute("aria-current", !!x);
    const alvo = (st.ultimo && acha(st.ultimo)) || todos().find(y => y.t.status === "pronto");
    if (alvo) nm.href = "#" + alvo.t.id;
  }
  menu(x ? x.t.id : "");
}

$("#main").addEventListener("click", e => {
  const id = location.hash.slice(1), x = acha(id);
  const tab = e.target.closest("[data-aba]");
  if (tab) { aba = tab.dataset.aba; render(); return; }
  if (e.target.closest("#estudei") && x) { st.estudado[x.t.id] = !st.estudado[x.t.id]; salvar(); render(); return; }
  const op = e.target.closest(".op");
  if (op && x && !op.disabled) {
    const q = x.t.questoes[+op.dataset.q];
    const raw = op.dataset.v, v = q.tipo === "ce" ? raw === "true" : +raw;
    (st.resp[x.t.id] = st.resp[x.t.id] || {})[op.dataset.q] = v;
    salvar(); const y = scrollY; render(); scrollTo(0, y); return;
  }
  if (e.target.closest("#refazer") && x) { delete st.resp[x.t.id]; salvar(); render(); return; }
  const tg = e.target.closest("[data-tg]");
  if (tg) { const li = tg.parentElement; if (li.tagName === "LI") marcaRamo(li, !li.classList.contains("fechado")); return; }
  if (e.target.closest("#mmab")) document.querySelectorAll(".mm li").forEach(li => li.querySelector(":scope>ul") && marcaRamo(li, false));
  if (e.target.closest("#mmfe")) document.querySelectorAll(".mm .row>ul>li").forEach(li => li.querySelector(":scope>ul") && marcaRamo(li, true));
});

$("#main").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  if (!db || !meuId) return;
  if (f.id === "pf") {
    const t = $("#ptxt"), txt = t.value.trim(), er = $("#perro"); er.hidden = true;
    if (!txt) { t.focus(); return; }
    const b = $("#ppub"); b.disabled = true;
    const ok = await grava(() => db.collection("posts").add({ autor: meuId, texto: txt, tipo: $("#ptipo").value, materia: $("#pmat").value, criado: Date.now() }), er);
    b.disabled = false;
    if (ok) { t.value = ""; }
  }
  if (f.dataset.rf) {
    const t = f.querySelector("textarea"), txt = t.value.trim();
    if (!txt) return;
    const ok = await grava(() => db.collection("respostas").add({ post: f.dataset.rf, autor: meuId, texto: txt, criado: Date.now() }));
    if (ok) { t.value = ""; t.blur(); desenhaFeed(); }
  }
});
$("#main").addEventListener("change", e => { if (e.target.id === "cfil") desenhaFeed(); });
$("#main").addEventListener("focusout", () => { if (com.pend) setTimeout(() => { if (com.pend) desenhaFeed(); }, 0); });
$("#main").addEventListener("click", async e => {
  const rc = e.target.closest("[data-rc]"), ab = e.target.closest("[data-ab]"), dp = e.target.closest("[data-dp]"), dr = e.target.closest("[data-dr]");
  if (ab) { const id = ab.dataset.ab; com.abertos.has(id) ? com.abertos.delete(id) : com.abertos.add(id); com.pend = false; desenhaFeed(); const t = document.getElementById("r-" + id); if (t) t.focus(); return; }
  if (!db || !meuId) return;
  if (rc) {
    rc.disabled = true;
    const mine = com.reacs.filter(r => r.post === rc.dataset.rc && r.autor === meuId);
    await grava(() => mine.length ? Promise.all(mine.map(r => db.doc("reacoes/" + r.id).delete())) : db.collection("reacoes").add({ post: rc.dataset.rc, autor: meuId, criado: Date.now() }));
    rc.disabled = false;
  }
  if (dp) {
    if (dp.dataset.ok !== "1") { dp.dataset.ok = "1"; dp.textContent = "Confirmar exclusão"; return; }
    const pid = dp.dataset.dp;
    await grava(async () => {
      for (const r of com.resps.filter(r => r.post === pid)) await db.doc("respostas/" + r.id).delete();
      for (const r of com.reacs.filter(r => r.post === pid)) await db.doc("reacoes/" + r.id).delete();
      await db.doc("posts/" + pid).delete();
    });
  }
  if (dr) {
    if (dr.dataset.ok !== "1") { dr.dataset.ok = "1"; dr.textContent = "Confirmar"; return; }
    await grava(() => db.doc("respostas/" + dr.dataset.dr).delete());
  }
});

addEventListener("hashchange", () => { aba = "conteudo"; render(); scrollTo(0, 0); });
if (matchMedia("(max-width:860px)").matches) $("#nav").open = false;
render();
}
