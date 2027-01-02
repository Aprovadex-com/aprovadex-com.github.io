{
const ORDEM = ["portugues", "constitucional", "administrativo", "penal", "processo-penal", "civil", "processo-civil"];
const prioridade = m => ORDEM.includes(m.id) ? ORDEM.indexOf(m.id) : ORDEM.length;
const MATS = (window.MATERIAS || []).slice().sort((a, b) => prioridade(a) - prioridade(b));
const CORES = ["#b23a48", "#0a8580", "#7a4fb0", "#c06a12", "#2f6fb3", "#5d7a1f", "#a3387a", "#3d6b6b"];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------- progresso ----------
let LS = "estudos-progresso-v1";
let st = { estudado: {}, resp: {} };
try { const s = JSON.parse(localStorage.getItem(LS)); if (s) st = Object.assign(st, s); } catch (e) {}
let db = null, docRef = null, carregadoDb = false, syncMsg = "Progresso salvo neste navegador.";
let timer = null;
function salvar() {
  try { localStorage.setItem(LS, JSON.stringify(st)); } catch (e) {}
  if (!docRef || !carregadoDb) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    docRef.set(JSON.parse(JSON.stringify({...st,notas:undefined}))).catch(() => {
      carregadoDb = false; syncMsg = "Progresso salvo neste navegador (seu acesso não permite salvar na conta).";
    });
  }, 600);
}
const com = { status: "carregando", posts: [], resps: [], reacs: [], dens: [], nomes: {}, pode: null, abertos: new Set(), pend: false };
let usr = null, meuId = null, souDono = false;
// No site público o acesso exige conta: sem login, só a tela de entrada e as páginas informativas.
let sessaoVerificada = false;
const ROTAS_LIVRES = ["inicio","entrar","cadastro","como-funciona","regras","privacidade"];
const rotaLivre = id => ROTAS_LIVRES.includes(id);
function exigeConta(){ if(window.AUTH && !meuId && !rotaLivre(location.hash.slice(1))) location.replace("#inicio"); }
(async () => {
  try {
    const P = window.PLATAFORMA;
    if (!P?.use) { com.status = "indisponivel"; return; }
    const [d, u] = await Promise.all([P.use("db"), P.use("user")]);
    if (!d) { com.status = "indisponivel"; atualizaCom(); return; }
    db = d; usr = u;
    meuId = u ? await u.id() : null;
    sessaoVerificada = true;
    if (window.AUTH) { if (!meuId) exigeConta(); else if ($("#main .aguardaConta")) render(); }
    if(meuId){
      LS += ":" + meuId;
      st = {estudado:{},resp:{}};
      try { Object.assign(st,JSON.parse(localStorage.getItem(LS))); } catch {}
    }
    if(meuId)contaTopo(location.hash.slice(1));
    if(window.AUTH && (meuId&&["#inicio","#entrar","#cadastro"].includes(location.hash)||location.hash==="#perfil" || (meuId && location.hash.startsWith("#meu-edital"))))render();
    souDono = u ? ((await u.isOwner()) ?? false) : false;
    com.pode = u ? await u.can("data.write") : null;
    iniciaComunidade();
    if (window.AUTH && location.hash === "#comunidade") desenhaConta();
    if (!meuId) return;
    docRef = db.doc("data/users/" + meuId + "/progresso");
    const snap = await docRef.get();
    if (snap.exists) {
      const r = snap.data();
      st = { ...st,...r,premios:{...st.premios,...r.premios}, estudado: Object.assign({}, st.estudado, r.estudado), resp: Object.assign({}, st.resp, r.resp), ultimo: r.ultimo || st.ultimo };
    }
    carregadoDb = true;
    syncMsg = "Progresso salvo na sua conta: aparece em qualquer aparelho.";
    salvar();
    if (location.hash !== "#comunidade" && !location.hash.startsWith("#grupo-") && !$("#editorFoco textarea") && !$("#nomeGrupo")) render();
  } catch (e) { if (!sessaoVerificada) { sessaoVerificada = true; exigeConta(); } if (com.status === "carregando") { com.status = "erro"; atualizaCom(); } }
})();

// ---------- comunidade ----------
const TIPOS = { duvida: "Dúvida", conquista: "Conquista", resumo: "Resumo", geral: "Geral" };
function iniciaComunidade() {
  const t = setTimeout(() => { if (com.status === "carregando") { com.status = "lento"; atualizaCom(); } }, 10000);
  const ok = () => { clearTimeout(t); com.status = "ok"; };
  const erro = () => { clearTimeout(t); com.status = "erro"; atualizaCom(); };
  db.collection("posts").orderBy("criado", "desc").limit(300).onSnapshot(s => { com.posts = s.docs.map(d => ({ id: d.id, ...d.data() })); if (!s.metadata.fromCache) ok(); nomes(); atualizaCom(); }, erro);
  db.collection("respostas").orderBy("criado", "asc").limit(1000).onSnapshot(s => { com.resps = s.docs.map(d => ({ id: d.id, ...d.data() })); nomes(); atualizaCom(); }, () => {});
  db.collection("reacoes").limit(1000).onSnapshot(s => { com.reacs = s.docs.map(d => ({ id: d.id, ...d.data() })); atualizaCom(); }, () => {});
  if (window.AUTH && souDono) db.collection("denuncias").limit(1000).onSnapshot(s => { com.dens = s.docs.map(d => ({ id: d.id, ...d.data() })); atualizaCom(); }, () => {});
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
  const dn = com.dens.filter(d => d.post === p.id).length;
  return `<article class="post"><div class="ph"><span class="av">${esc(ini(p.autor))}</span><div><b>${esc(nome(p.autor))}</b><small>${esc(rel(p.criado))}</small></div>
    <span class="tp tp-${tipo}">${TIPOS[tipo]}</span>${mat ? `<span class="mt">${esc(mat.nome)}</span>` : ""}</div>
    ${p.texto ? `<p class="pt">${esc(p.texto)}</p>` : ""}
    ${p.texto?.startsWith(prefixoGrupo)?`<a class="lk" href="#grupo-${esc(p.id)}">Abrir grupo de estudos →</a>`:""}
    ${arqHtml(p.arquivo)}
    ${curto ? `<a class="lk" href="#comunidade">${rs.length} resposta${rs.length === 1 ? "" : "s"} · ${rc.length} parabéns</a>` : `
    <div class="pa"><button class="pb ${eu ? "on" : ""}" data-rc="${esc(p.id)}" ${com.pode === false || !meuId ? "disabled" : ""}>Parabéns${rc.length ? " · " + rc.length : ""}</button>
    <button class="pb" data-ab="${esc(p.id)}">${aberto ? "Fechar respostas" : "Responder"}${rs.length ? " · " + rs.length : ""}</button>
    ${p.autor === meuId || souDono ? `<button class="pb del" data-dp="${esc(p.id)}">Excluir</button>` : ""}
    ${window.AUTH && meuId && p.autor !== meuId ? `<button class="pb del" data-dn="${esc(p.id)}">Denunciar</button>` : ""}
    ${souDono && dn ? `<span class="dn">${dn} denúncia${dn === 1 ? "" : "s"}</span>` : ""}</div>
    ${aberto ? `<div class="rs">${rs.map(r => `<div class="r"><span class="av sm">${esc(ini(r.autor))}</span><div><b>${esc(nome(r.autor))}</b> <small>${esc(rel(r.criado))}</small>${r.autor === meuId || souDono ? ` <button class="pb del sm" data-dr="${esc(r.id)}">Excluir</button>` : ""}<p>${esc(r.texto || "")}</p></div></div>`).join("")}
      ${com.pode === false || !meuId ? "" : `<form class="rf" data-rf="${esc(p.id)}"><textarea id="r-${esc(p.id)}" rows="2" maxlength="1500" placeholder="Escreva uma resposta" aria-label="Resposta"></textarea><button class="btn pri">Enviar</button></form>`}</div>` : ""}`}
  </article>`;
}
function arqHtml(a) {
  if (!a || typeof a.url !== "string" || !a.url.startsWith("https://")) return "";
  const mb = !a.tamanho ? "" : a.tamanho < 1048576 ? Math.max(1, Math.round(a.tamanho / 1024)) + " KB" : (a.tamanho / 1048576).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " MB";
  const img = /^image\//.test(a.tipo || "");
  return `<a class="arq" href="${esc(a.url)}" target="_blank" rel="noopener">${img ? `<img src="${esc(a.url)}" alt="" loading="lazy">` : `<span class="ico">PDF</span>`}<span><b>${esc(a.nome || "Arquivo")}</b><small>${img ? "Imagem" : "Abrir ou baixar"}${mb ? " · " + mb : ""}</small></span></a>`;
}
function filtro() { return $("#cfil")?.value || ""; }
function desenhaFeed() {
  const f = $("#feed"); if (!f) return;
  if (f.contains(document.activeElement) && document.activeElement.tagName === "TEXTAREA") { com.pend = true; return; }
  com.pend = false;
  const fl = filtro();
  const lista = com.posts.filter(p => !fl || p.tipo === fl || p.materia === fl);
  if (com.status === "indisponivel" && window.COMUNIDADE_EM_PREPARO) f.innerHTML = `<div class="vazio"><h3>A comunidade abre em breve</h3><p>Estamos preparando o espaço para publicar dúvidas, resumos e arquivos. Enquanto isso, veja <a href="#como-enviar">como vai funcionar o envio de arquivos</a>.</p></div>`;
  else if (com.status === "indisponivel") f.innerHTML = `<div class="vazio"><h3>Comunidade indisponível no momento</h3><p>Tente novamente mais tarde.</p></div>`;
  else if (com.status === "erro") f.innerHTML = `<div class="vazio"><h3>Não foi possível carregar a comunidade</h3><p>Tente abrir a página novamente mais tarde.</p></div>`;
  else if (!lista.length && com.status !== "ok") f.innerHTML = `<p class="base">${com.status === "lento" ? "A comunidade está demorando para responder…" : "Carregando publicações…"}</p>`;
  else if (!lista.length) f.innerHTML = `<div class="vazio"><h3>${fl ? "Nada com esse filtro ainda" : "Nenhuma publicação ainda"}</h3><p>Publique a primeira dúvida, um resumo ou uma conquista para começar a conversa.</p></div>`;
  else f.innerHTML = lista.map(p => postHtml(p, false)).join("");
}
function desenhaPrev() {
  const v = $("#prev"); if (!v) return;
  const ps = com.posts.slice(0, 3);
  v.innerHTML = ps.length ? ps.map(p => postHtml(p, true)).join("") : `<div class="vazio sm"><p>${com.status === "indisponivel" && window.COMUNIDADE_EM_PREPARO ? "A comunidade abre em breve." : com.status === "indisponivel" ? "A comunidade está indisponível no momento." : "Ainda não há publicações. Seja o primeiro a postar."}</p></div>`;
}
function atualizaCom() {
  if (location.hash === "#comunidade") { desenhaFeed(); avisoEscrita(); } else if (!location.hash || location.hash === "#") desenhaPrev();
}
function avisoEscrita() {
  const a = $("#caviso"), pf = $("#pf"); if (!a || !pf) return;
  const so = com.pode === false || (com.status !== "carregando" && !meuId) || (window.COMUNIDADE_EM_PREPARO === true);
  a.hidden = !so || !!window.AUTH || !!window.COMUNIDADE_EM_PREPARO; pf.querySelectorAll("textarea,select,button,input").forEach(e => e.disabled = so);
}
function comunidade() {
  if (!$("#feed")) {
    moldura("comunidade", `<section class="heroAzul heroCom"><div class="sobre">Estuda junto, passa junto.</div><h1>Comunidade</h1><p>${window.AUTH || window.COMUNIDADE_EM_PREPARO ? "Dúvidas, resumos, arquivos e conquistas de quem estuda junto. As publicações ficam visíveis para todos os membros do site." : "Dúvidas, resumos e conquistas de quem estuda junto. Só quem tem acesso a este site vê as publicações."}</p>
    <p class="links heroLinks"><a href="#como-enviar">Como enviar um arquivo</a><a href="#regras">Regras da comunidade</a><a href="#privacidade">Privacidade</a></p></section>
    <div id="conta"></div>
    <p class="aviso" id="caviso" hidden>Seu acesso permite ler, mas não publicar. Peça a quem administra o Aprovadex para te convidar com permissão de edição.</p>
    <form id="pf" class="compose"><textarea id="ptxt" rows="3" maxlength="2000" placeholder="Compartilhe uma dúvida, um resumo ou uma conquista" aria-label="Nova publicação"></textarea>
    <div class="crow"><select id="ptipo" aria-label="Tipo">${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
    <select id="pmat" aria-label="Matéria"><option value="">Sem matéria</option>${MATS.map(m => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select>
    ${window.AUTH ? `<label class="anexo" for="parq"><span id="parqn">Anexar arquivo</span><small>PDF, JPG, PNG ou WEBP, até 10 MB</small><input type="file" id="parq" accept="application/pdf,image/jpeg,image/png,image/webp"></label>` : ""}
    <button class="btn pri" id="ppub">Publicar</button></div><p class="erro" id="perro" hidden></p></form>
    <div class="fil"><label for="cfil">Mostrar</label><select id="cfil"><option value="">Tudo</option>${Object.entries(TIPOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}${MATS.map(m => `<option value="${m.id}">${esc(m.nome)}</option>`).join("")}</select></div>
    <div id="feed"></div>`);
  }
  desenhaFeed(); avisoEscrita(); desenhaConta();
}
function desenhaConta() {
  const c = $("#conta"); if (!c || !window.AUTH) return;
  if (c.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return;
  const A = window.AUTH;
  if(A.redefinir) c.innerHTML=`<form class="login" data-conta="trocar"><h3>Nova senha</h3><input id="lsenha" type="password" autocomplete="new-password" required minlength="6" aria-label="Nova senha"><button class="btn">Salvar senha</button><p id="lerro" hidden></p></form>`;
  else if (A.logado && A.nome) c.innerHTML = `<p class="conta">Você entrou como <b>${esc(A.nome)}</b>. <button class="pb" data-conta="sair">Sair</button><span id="lerro" hidden></span></p>`;
  else if (A.logado) c.innerHTML = `<form class="login" data-conta="nome"><h3>Como você quer aparecer na comunidade?</h3><input id="lnome2" value="${esc(String(A.sugestao||"").slice(0,60))}" maxlength="60" placeholder="Seu nome" aria-label="Seu nome" autocomplete="name"><button class="btn pri">Salvar nome</button><p class="erro" id="lerro" hidden></p></form>`;
  else if (location.hash === "#perfil") c.innerHTML = `<section class="ficha convitePerfil">${$(".logo svg").outerHTML}<div><b>Entre na sua conta</b><p>Salve seu progresso em qualquer aparelho e participe da comunidade.</p><a class="ir" href="#entrar">Entrar</a> <a href="#cadastro">Criar conta grátis</a></div></section>`;
  else c.innerHTML = `<form class="login" data-conta="entrar"><h3>Entrar ou criar conta</h3>
    ${window.APROVADEX_SUPABASE?.google ? '<button class="btn google" type="button" data-conta="google">Continuar com Google</button><p>Ou use seu e-mail</p>' : ""}<p class="base">Para ler, publicar, responder ou enviar arquivos, entre com sua conta gratuita.</p>
    <div class="lgrid"><input id="lnome" maxlength="60" placeholder="Seu nome (só para criar conta)" aria-label="Seu nome" autocomplete="name">
    <input id="lemail" type="email" placeholder="E-mail" aria-label="E-mail" autocomplete="email">
    <input id="lsenha" type="password" placeholder="Senha (mínimo 6 caracteres)" aria-label="Senha" autocomplete="current-password"></div>
    <div class="crow"><button class="btn pri" data-l="entrar">Entrar</button><button class="btn" data-l="criar" type="button">Criar conta</button><button type="button" class="pb" data-conta="recuperar">Esqueci minha senha</button></div>
    <p class="erro" id="lerro" hidden></p><p class="base small">Ao criar a conta você concorda com as <a href="#regras">regras</a> e a <a href="#privacidade">política de privacidade</a>.</p></form>`;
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
  const r = st.resp[t.id] || {}, qs = qsDe(t);
  let feitas = 0, certas = 0;
  qs.forEach(({q, i}) => { if (i in r) { feitas++; if (r[i] === q.gabarito) certas++; } });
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

// Painel de entrada: primeira tela depois do login, com os caminhos do site.
function painel(){
  const e=estatisticas(), g=geral();
  const pct=e.feitas.length?Math.round(100*e.certas.length/e.feitas.length):null;
  const nome=(window.AUTH?.nome||st.apelido||"").trim().split(/\s/)[0];
  const ult=st.ultimo&&acha(st.ultimo);
  const cont=ult||todos().find(x=>x.t.status==="pronto"&&!st.estudado[x.t.id])||todos().find(x=>x.t.status==="pronto");
  const erros=caderno(e), hojeErros=erros.filter(vencida).length;
  const nq=todos().reduce((n,{t})=>n+nQ(t),0), nf=todos().reduce((n,{t})=>n+(t.questoes||[]).filter(ehFlash).length,0);
  const prontas=todos().filter(x=>x.t.status==="pronto").length;
  const destinos=[
    ["concurso-pcto","lei","Concurso PC-TO · Oficial Investigador","As 12 matérias do edital, lei seca em PDF e redação.","#12275a"],
    ["","feed","Feed","Explicações de cada tópico em formato de post, para ler como uma aula.","#ff6a4d"],
    ["meu-edital","livro","Meu edital",temFoco()?orgaoDe(destinoFoco())+" · "+cargoDe(destinoFoco()):"Escolha o edital e o cargo que você vai prestar.","#3b82f6"],
    ["questoes","questao","Questões",`${nq} questões · ${e.feitas.filter(x=>!ehFlash(x.q)).length} resolvidas`,"#14b8a6"],
    ["flashcards","cards","Flashcards",`${nf} cartões para revisão rápida`,"#a855f7"],
    ["erros","erros","Caderno de erros",hojeErros?`${hojeErros} para revisar hoje`:"Você está em dia com as revisões","#ef4444"],
    ["meu-edital-cronograma","raio","Cronograma","O que estudar hoje, com teoria, questões e revisão.","#f59e0b"],
    ["legislacao","lei","Legislação explicada","Lei seca comentada, artigo por artigo.","#0ea5e9"],
    ["apostilas","livro","Apostilas",`${prontas} apostilas prontas para ler ou salvar em PDF`,"#ec4899"],
    ["jogos","trofeu","Jogos","Investigue, tipifique crimes e suba de cargo enquanto estuda.","#ff6a4d"],
    ["materias","nota","Matérias",`${MATS.length} matérias com resumo, mapa mental e questões`,"#22c55e"],
    ["alvos","trofeu","Alvos","Concursos com edital publicado e previstos.","#eab308"],
    ["ranking","trofeu","Ranking","Seus pontos por matéria.","#6366f1"],
    ["comunidade","nota","Comunidade","Dúvidas, resumos e conquistas de quem estuda junto.","#f97316"]
  ];
  $("#main").innerHTML=`<section class="hero painelHero"><div class="lancFundo" aria-hidden="true"><i></i><i></i><i></i></div><div class="hin">
    <div class="hl">
      <p class="ola">${esc(new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"}))}</p>
      <h2>${nome?"Olá, "+esc(nome)+"!":"Bem-vindo de volta!"}</h2>
      <p class="painelLema">Estuda junto, passa junto.</p>
      <a class="cont contPcto" href="#concurso-pcto"><span class="sig" style="--c:#12275a">TO</span><span><small>Concurso PC-TO</small><b>Oficial Investigador: matérias do edital</b></span><span class="seta" aria-hidden="true">→</span></a>
      ${cont?`<a class="cont" href="#${cont.t.id}"><span class="sig" style="--c:${COR[cont.m.id]}">${SIGLA[cont.m.id]||""}</span><span><small>${ult?"Continue de onde parou":"Comece por aqui"} · ${esc(cont.m.nome)}</small><b>${esc(cont.t.titulo)}</b></span><span class="seta" aria-hidden="true">→</span></a>`:""}
      <a class="cont contJogos" href="#jogos"><span class="sig" style="--c:#ff6a4d">${ico("trofeu")}</span><span><small>Aprenda jogando</small><b>Jogos do Aprovadex</b></span><span class="seta" aria-hidden="true">→</span></a>
      <div class="kpis">
        <div><b>${g.est}<i>/${g.prontos}</i></b><span>tópicos estudados</span></div>
        <div><b>${e.feitas.length}</b><span>questões respondidas</span></div>
        <div><b>${e.xp}</b><span>XP</span></div>
        <div><b>${e.sequencia}<i class="chama">🔥</i></b><span>dias seguidos</span></div>
        <div><b>${e.feitas.length>=10?pct+"%":"—"}</b><span>${e.feitas.length>=10?"de acerto":"acerto (após 10 questões)"}</span></div>
      </div>
    </div>
    <a class="ring metaRing ${e.hoje>=5?"cumprida":""}" href="#questoes" style="--p:${Math.min(100,e.hoje*20)}" aria-label="Meta do dia: ${Math.min(e.hoje,5)} de 5 questões"><div>${e.hoje>=5?`<b>✓</b><span>Meta cumprida</span>`:`<b>${e.hoje}<i>/5</i></b><span>questões hoje</span><small>Meta do dia</small>`}</div></a>
  </div></section>
  <section class="sec"><div class="sin">
    <h3 class="tit">Para onde vamos hoje?</h3>
    <div class="cards painelCards">${destinos.map(([r,i,t,d,c])=>`<a class="card" href="#${r}" style="--c:${c}"><span class="sig">${ico(i)}</span><h4>${t}</h4><p>${esc(d)}</p></a>`).join("")}</div>
  </div></section>`;
}

// ---------- telas ----------
let aba = "conteudo";
MATS.forEach((m,i)=>{ SIGLA[m.id] ||= m.sigla; COR[m.id] ||= CORES[i % CORES.length]; });
function inicio() {
  const g = geral();
  const pct = g.f ? Math.round(100 * g.c / g.f) : null;
  const ult = st.ultimo && acha(st.ultimo);
  const cont = ult || todos().find(x => x.t.status === "pronto" && !st.estudado[x.t.id]) || todos().find(x => x.t.status === "pronto");
  moldura(null, `<section class="heroAzul heroMat"><div class="heroGrid"><div><div class="sobre">Matérias</div><h1>${ult ? "Continue de onde parou" : "Comece pelo primeiro tópico"}</h1>
    ${cont ? `<a class="contCard" href="#${cont.t.id}"><span class="sig" style="--c:${COR[cont.m.id]}">${SIGLA[cont.m.id] || ""}</span><span><small>${ult ? "Continue de onde parou" : "Comece por aqui"} · ${esc(cont.m.nome)}</small><b>${esc(cont.t.titulo)}</b></span><span class="seta" aria-hidden="true">→</span></a>` : ""}</div>
    <div class="heroAnel" style="--p:${pct || 0}"><div><b>${pct == null ? "—" : pct + "%"}</b><span>de acerto</span></div></div></div>
    <div class="heroStats"><div><strong>${g.est}<small>/${g.prontos}</small></strong><span>tópicos estudados</span></div><div><strong>${g.f}</strong><span>questões respondidas</span></div><div><strong>${MATS.length}</strong><span>matérias</span></div></div></section>
    <input class="buscaMat" id="buscaMat" type="search" placeholder="Buscar matéria ou tópico" aria-label="Buscar matéria ou tópico">
    <div class="matGrade">${MATS.map(m => {
      const pr = m.topicos.filter(t => t.status === "pronto");
      const est = pr.filter(t => st.estudado[t.id]).length;
      return `<details class="matCard" style="--c:${COR[m.id]}" data-busca="${esc(semAcento(m.nome+" "+m.topicos.map(t=>t.titulo).join(" ")))}"><summary><span class="sig">${SIGLA[m.id] || ""}</span><span class="matNome"><b>${esc(m.nome)}</b><small>${pr.length} de ${m.topicos.length} tópicos prontos · ${est} estudado${est === 1 ? "" : "s"}</small><i class="barra"><i style="width:${pr.length ? 100 * est / pr.length : 0}%"></i></i></span></summary>
        <ol>${m.topicos.map(t => `<li data-busca="${esc(semAcento(t.titulo))}"><a href="#${t.id}" class="${t.status === "pronto" ? "" : "pend"}"><span class="dot ${st.estudado[t.id] ? "ok" : ""}"></span>${esc(t.titulo)}</a><small>${t.status === "pronto" ? (nQ(t) ? nQ(t) + " questões" : "teoria") : "em preparação"}</small></li>`).join("")}</ol></details>`;
    }).join("")}</div>`);
  $("#buscaMat").oninput = ev => {
    const q = semAcento(ev.target.value.trim());
    document.querySelectorAll(".matCard").forEach(d => {
      const ok = !q || d.dataset.busca.includes(q);
      d.hidden = !ok; d.open = !!q && ok;
      d.querySelectorAll("li").forEach(li => li.hidden = !!q && !li.dataset.busca.includes(q) && !semAcento(d.querySelector("b").textContent).includes(q));
    });
  };
}

function topico(m, t) {
  if (st.ultimo !== t.id) { st.ultimo = t.id; salvar(); }
  const k = m.topicos.indexOf(t), ant = m.topicos[k - 1], prox = m.topicos[k + 1];
  const head = `<section class="heroAzul heroTop"><div class="crumb topCrumb"><a href="#materias">Matérias</a> › <select id="topSel" aria-label="Escolher tópico de ${esc(m.nome)}">${m.topicos.map(x => `<option value="${x.id}" ${x === t ? "selected" : ""}>${esc(m.nome)} · ${esc(x.titulo)}${x.status === "pronto" ? "" : " (em preparação)"}</option>`).join("")}</select></div>
    <div class="sobre">${esc(m.nome)} · tópico ${k + 1} de ${m.topicos.length}</div><h1 class="topTit">${esc(t.titulo)}</h1>
    ${t.base ? `<p class="base">Base: ${esc(t.base)}</p>` : ""}${t.doutrina ? `<p class="base">Referência bibliográfica: ${esc(t.doutrina)}</p>` : ""}${(t.leis || m.leis || []).length ? `<p class="base">Legislação: ${(t.leis || m.leis).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nome)}</a>`).join(" · ")}</p>` : ""}</section>
    <div class="links">${t.status === "pronto" ? `<a href="#post-${t.id}">Rever post</a><a href="#apostila-${t.id}">Apostila (PDF)</a>` : ""}${nQ(t) ? `<a href="#praticar-${t.id}">Treinar questões</a>` : ""}<a href="#flashcards-${t.id}">Flashcards</a><a href="#erros">Caderno de erros</a></div>`;
  const pe = `<nav class="topNav" aria-label="Tópicos vizinhos">${ant ? `<a href="#${ant.id}"><small>← Anterior</small>${esc(ant.titulo)}</a>` : "<span></span>"}${prox ? `<a href="#${prox.id}" class="prox"><small>Próximo →</small>${esc(prox.titulo)}</a>` : ""}</nav>`;
  if (t.status !== "pronto") {
    moldura(null, head + `<div class="vazio"><h3>Em preparação</h3><p>Este tópico ainda não tem conteúdo. Em breve ele terá resumo, mapa mental e questões.</p></div>` + pe);
  } else {
    const p = placar(t);
    moldura(null, head + (t.atualizacao ? `<div class="atual">${esc(t.atualizacao)}</div>` : "") +
    `<div class="bar"><div class="tabs" role="tablist">
      <button role="tab" data-aba="conteudo" aria-selected="${aba === "conteudo"}">Conteúdo</button>
      <button role="tab" data-aba="mapa" aria-selected="${aba === "mapa"}">Mapa mental</button>
      <button role="tab" data-aba="questoes" aria-selected="${aba === "questoes"}">Questões <small>(${p.feitas}/${p.total})</small></button>
    </div><button class="btn ${st.estudado[t.id] ? "on" : ""}" id="estudei">${st.estudado[t.id] ? "Estudado ✓" : "Marcar como estudado"}</button></div><div class="pane" id="pane"></div>` + pe);
    if (aba === "conteudo") $("#pane").innerHTML = `<div class="txt">${t.resumo}</div>`;
    if (aba === "mapa") mapa(t);
    if (aba === "questoes") questoes(t);
  }
  $("#topSel").onchange = ev => { location.hash = ev.target.value; };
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

// Flashcards ficam só na aba Flashcards; o banco de questões traz apenas questões.
const ehFlash=q=>/^Flashcard Aprovadex/.test(q?.fonte||"");
const qsDe=t=>(t.questoes||[]).map((q,i)=>({q,i})).filter(x=>!ehFlash(x.q));
const nQ=t=>qsDe(t).length;
const DIFS=["fácil","média","difícil"];
function dificuldade(q){
  if(q.dif)return DIFS.includes(q.dif)?q.dif:"média";
  const f=semAcento((q.fonte||"").toLowerCase()), n=((q.enunciado||"")+(q.alternativas||[]).join(" ")).length;
  let p=0;
  if(/juiz|magistratura|promotor|procurador|defensor|delegado|ministerio publico|\bmp[a-z]*-|\bmpe\b|cartorio|notarial/.test(f))p+=.5;
  if(q.tipo==="ce"){if(n>230)p+=1;else if(n<110)p-=1;}else{if(n>1250)p+=1;else if(n<600)p-=1;}
  if(/exceto|incorret|nao e correto|nao esta correto/.test(semAcento((q.enunciado||"").toLowerCase())))p+=.5;
  return p>=1?"difícil":p<0?"fácil":"média";
}
const corDif=d=>d==="fácil"?"facil":d==="difícil"?"dificil":"media";
const situacaoQ=(t,i,q)=>{const r=st.resp[t.id]||{};return !(i in r)?"nova":r[i]===q.gabarito?"certa":"errada";};

function questoes(t) {
  const r = st.resp[t.id] || {}, p = placar(t), lista=qsDe(t);
  $("#pane").innerHTML = `<div class="qhead"><div class="score"><b>${p.certas} de ${p.feitas} certas</b><div class="meter"><i style="width:${p.feitas ? 100 * p.certas / p.feitas : 0}%"></i></div></div>
  <a class="btn" href="#questoes" data-mat-banco="${acha(t.id)?.m.id||""}">Abrir no banco de questões</a>${p.feitas ? `<button class="btn" id="refazer">Refazer questões</button>` : ""}</div>` +
  (lista.map(({q,i},n)=>cartaoQuestao(q,i,r,n+1)).join("")||`<p class="base">Este assunto ainda não tem questões. Treine com os <a href="#flashcards-${t.id}">flashcards</a>.</p>`);
}
const explicaDe=q=>q.explica||window.EXPLICACOES?.[(q.enunciado||"").slice(0,90)];
// Questões com tabela ou lista trazem também o texto em HTML próprio do site.
const enunciadoDe=q=>q.enunciadoHtml?`<div class="rico enun">${q.enunciadoHtml}</div>`:`<p>${esc(q.enunciado)}</p>`;
const comentarioDe=q=>q.comentarioHtml?`<div class="rico">${q.comentarioHtml}</div>`:`<p>${esc(q.comentario)}</p>`;
function explicacao(q,t){
  const x=explicaDe(q);
  if(!x)return `${comentarioDe(q)}${t?.base?`<small>${esc(t.base)}</small>`:""}`;
  return `<div class="explica">${x.e?`<h4>Entenda</h4><p>${esc(x.e)}</p>`:""}${x.x?`<div class="exemploCard"><h4>Exemplo</h4><p>${esc(x.x)}</p></div>`:""}${x.p?`<div class="naProva"><h4>Na prova</h4><p>${esc(x.p)}</p></div>`:""}
    <h4>Fundamento</h4>${comentarioDe(q)}${t?.base?`<small>${esc(t.base)}</small>`:""}${t?.status==="pronto"?`<a href="#post-${t.id}">Rever a teoria deste assunto →</a>`:""}</div>`;
}
const textoBase=q=>q.texto?`<details class="textoBase"><summary>Ler o texto${q.texto.titulo?" · "+esc(q.texto.titulo):""}</summary><ol>${q.texto.linhas.map(l=>`<li>${esc(l)}</li>`).join("")}</ol>${q.texto.fonte?`<small>${esc(q.texto.fonte)}</small>`:""}</details>`:"";
function cartaoQuestao(q,i,r,numero){
    const L = "ABCDE";
    const feita = i in r, v = r[i], d=dificuldade(q), flash=ehFlash(q);
    const ops = q.tipo === "ce" ? [[true, "Certo"], [false, "Errado"]] : q.alternativas.map((a, k) => [k, `<b>${L[k]})</b> <span>${esc(a)}</span>`]);
    return `<div class="q"><div class="qtags"><span class="tag">${flash?"Cartão":"Questão"} ${numero}</span><span class="chip">${q.tipo === "ce" ? "Certo ou errado" : "Múltipla escolha"}</span>${flash?"":`<span class="chip dif ${corDif(d)}" title="Nível de dificuldade">${d[0].toUpperCase()+d.slice(1)}</span>`}${feita?`<span class="chip ${v===q.gabarito?"ok":"no"}">${v===q.gabarito?"✓ Resolvida · acertou":"✗ Resolvida · errou"}</span>`:""}</div>${q.fonte ? `<div class="fonteQ">${esc(q.fonte)}</div>` : ""}${textoBase(q)}${enunciadoDe(q)}
    <div class="ops ${q.tipo}">${ops.map(([val, lab]) => {
      let c = "";
      if (feita) { if (val === q.gabarito) c = "certa"; else if (val === v) c = "errada"; }
      return `<button class="op ${c}" data-q="${i}" data-v="${val}" ${feita ? "disabled" : ""}>${lab}</button>`;
    }).join("")}</div>
    ${feita ? `<div class="com"><b class="${v === q.gabarito ? "ok" : "no"}">${v === q.gabarito ? "Você acertou." : "Você errou."}</b> ${explicaDe(q)?explicacao(q):q.comentarioHtml?comentarioDe(q):esc(q.comentario)}</div>` : ""}</div>`;
}

// ---------- banco de questões ----------
let navAberto = false, materiaBanco = "", bancaBanco = "", posBanco = 0, difBanco = "", sitBanco = "", tipoBanco = "", paginaNav = 0;
const origemQ = q => q.banca || (/estilo (Cebraspe|FGV)/.exec(q.fonte||"")?.[0].replace("estilo","Aprovadex · estilo")) || "Aprovadex";
const POR_PAGINA=40;
function bancoQuestoes() {
  const materias = materiasAlvo().filter(m=>m.topicos.some(t=>nQ(t)));
  if(!materias.some(m=>m.id===materiaBanco))materiaBanco="";
  if(!materias.length){moldura("questoes","<h1>Questões</h1><p>Nenhuma questão disponível para este alvo.</p>");return;}
  const doAlvo = todos().filter(({t})=>noAlvo(t)).flatMap(({m,t})=>qsDe(t).map(({q,i})=>({m,t,q,i,k:chaveQ(t,i)})));
  const daMateria = doAlvo.filter(x=>!materiaBanco||x.m.id===materiaBanco);
  const bancas = [...new Set(daMateria.map(x=>origemQ(x.q)))].sort((a,b)=>a.startsWith("Aprovadex")-b.startsWith("Aprovadex")||a.localeCompare(b));
  if (bancaBanco && !bancas.includes(bancaBanco)) bancaBanco = "";
  const itens = daMateria.filter(x=>(!bancaBanco||origemQ(x.q)===bancaBanco)&&(!difBanco||dificuldade(x.q)===difBanco)&&(!tipoBanco||x.q.tipo===tipoBanco)&&
    (!sitBanco||(sitBanco==="nova"?situacaoQ(x.t,x.i,x.q)==="nova":sitBanco==="feita"?situacaoQ(x.t,x.i,x.q)!=="nova":situacaoQ(x.t,x.i,x.q)===sitBanco)));
  const sit = doAlvo.map(x=>situacaoQ(x.t,x.i,x.q));
  const feitasG = sit.filter(s=>s!=="nova").length, certasG = sit.filter(s=>s==="certa").length;
  const pct = feitasG?Math.round(100*certasG/feitasG):0;
  const opt=(v,atual,txt)=>`<option value="${esc(v)}" ${v===atual?"selected":""}>${esc(txt)}</option>`;
  const filtros = `<div class="qfiltros">
      <label>Matéria<select id="disciplina">${opt("",materiaBanco,"Todas as matérias")}${materias.map(x=>opt(x.id,materiaBanco,x.nome)).join("")}</select></label>
      <label>Banca<select id="bancaQ">${opt("",bancaBanco,"Todas as bancas")}${bancas.map(b=>opt(b,bancaBanco,b==="Aprovadex"?"Questões do Aprovadex":b)).join("")}</select></label>
      <label>Dificuldade<select id="difQ">${opt("",difBanco,"Todas")}${DIFS.map(d=>opt(d,difBanco,d[0].toUpperCase()+d.slice(1))).join("")}</select></label>
      <label>Tipo<select id="tipoQ">${opt("",tipoBanco,"Todos")}${opt("ce",tipoBanco,"Certo ou errado")}${opt("me",tipoBanco,"Múltipla escolha")}</select></label>
      <label>Situação<select id="sitQ">${opt("",sitBanco,"Todas")}${opt("nova",sitBanco,"Não resolvidas")}${opt("feita",sitBanco,"Resolvidas")}${opt("certa",sitBanco,"Acertei")}${opt("errada",sitBanco,"Errei")}</select></label>
      ${materiaBanco||bancaBanco||difBanco||sitBanco||tipoBanco?'<button class="btn" id="limparQ">Limpar filtros</button>':""}</div>`;
  const hero = `<section class="qhero heroAzul"><div><div class="sobre">Questões</div><h1>Banco de questões</h1><p>Questões de provas da área jurídica e questões autorais do Aprovadex no estilo das bancas, com comentário e gabarito. Flashcards ficam na <a href="#flashcards">aba própria</a>.</p>
      <div class="qacoes"><button class="ir" data-atalho="nova">Continuar de onde parei →</button><button class="btn" data-atalho="errada">Refazer as que errei</button></div></div>
      <div class="qnums"><div><strong>${feitasG}</strong>de ${doAlvo.length} resolvidas</div><div><strong>${pct}%</strong>de acerto</div><div><strong>${doAlvo.length-feitasG}</strong>por fazer</div></div>
      <div class="meter"><i style="width:${doAlvo.length?100*feitasG/doAlvo.length:0}%"></i></div></section>`;
  if(!itens.length){
    moldura("questoes",hero+filtros+`<section class="ficha"><h3>Nenhuma questão com esses filtros</h3><p>Mude a matéria, a banca ou a situação para ver outras questões.</p></section>`);
    ligaBanco([]);return;
  }
  if (posBanco >= itens.length) posBanco = 0;
  if (posBanco < 0) posBanco = itens.length-1;
  const pagina=Math.floor(posBanco/POR_PAGINA), ini=pagina*POR_PAGINA, fim=Math.min(itens.length,ini+POR_PAGINA);
  const {m,t,q,i,k} = itens[posBanco];
  const respostas = st.resp[t.id]||{};
  const navQ = `<details class="qnav" ${innerWidth>=900||navAberto?"open":""}><summary class="qnavtopo"><b>${itens.length} questões nesta seleção · você está na ${posBanco+1}ª</b><span><i class="pt certa"></i>acertei <i class="pt errada"></i>errei <i class="pt nova"></i>não resolvida</span></summary>
      <div class="qchips">${itens.slice(ini,fim).map((x,n)=>`<button class="qchip ${situacaoQ(x.t,x.i,x.q)} ${ini+n===posBanco?"atual":""}" data-pos="${ini+n}" aria-label="Questão ${ini+n+1}" ${ini+n===posBanco?'aria-current="true"':""}>${ini+n+1}</button>`).join("")}</div>
      ${itens.length>POR_PAGINA?`<div class="qpag"><button class="btn" data-pag="${ini-POR_PAGINA}" ${pagina===0?"disabled":""}>‹ Anteriores</button><span>${ini+1} a ${fim} de ${itens.length}</span><button class="btn" data-pag="${fim}" ${fim>=itens.length?"disabled":""}>Seguintes ›</button></div>`:""}</details>`;
  moldura("questoes", hero + filtros + navQ + `
    <div class="qlocal">${esc(m.nome)} · <a href="#${t.id}">${esc(t.titulo)}</a></div>
    <div aria-live="polite" class="qatual">${cartaoQuestao(q,i,respostas,posBanco+1)}</div>
    ${st.erros?.[k]?`<a class="avisoErro" href="#erros">Caderno de erros · ${prazoTexto(st.erros[k])} →</a>`:""}
    <div class="qpasso"><button class="btn" id="anterior">← Anterior</button>
    ${i in respostas?'<button class="btn" id="repetir">Refazer esta</button>':""}
    <button class="ir" id="proxima">${posBanco===itens.length-1?"Voltar à primeira":"Próxima →"}</button></div>
    <p class="atalhosQ">No computador: teclas <kbd>A</kbd> a <kbd>E</kbd> ou <kbd>C</kbd>/<kbd>E</kbd> para responder e <kbd>←</kbd> <kbd>→</kbd> para navegar.</p>
    <div class="links"><a href="#post-${t.id}">Rever a teoria</a><a href="#apostila-${t.id}">Apostila (PDF)</a><a href="#erros">Caderno de erros</a></div>
    <section class="qcoment" id="qcoment" data-q="${esc(k)}"><h3>${ico("nota")} Comentários dos alunos</h3><div class="lista">Carregando comentários…</div>
      <form id="formComent"><textarea maxlength="1500" required placeholder="Explique o seu raciocínio, aponte uma dúvida ou compartilhe uma dica sobre esta questão."></textarea><button class="ir">Comentar</button></form>
      <small>Comentários ficam visíveis para todos os alunos com conta. Siga as <a href="#regras">regras da comunidade</a>.</small></section>`);
  ligaBanco(itens);
  const repetir=$("#repetir");
  if(repetir) repetir.onclick=()=>{delete respostas[i]; salvar(); bancoQuestoes();};
  document.querySelectorAll("#main .qatual .op").forEach(btn=>btn.onclick=()=>{
    responder(t,btn); $("#xp").textContent=estatisticas().xp+" XP";
    const y=scrollY; bancoQuestoes(); scrollTo(0,y);
  });
  carregaComentarios(k);
}
function ligaBanco(itens){
  const muda=(sel,f)=>{const el=$(sel); if(el) el.onchange=e=>{f(e.target.value); posBanco=0; bancoQuestoes();};};
  muda("#disciplina",v=>materiaBanco=v); muda("#bancaQ",v=>bancaBanco=v); muda("#difQ",v=>difBanco=v); muda("#sitQ",v=>sitBanco=v); muda("#tipoQ",v=>tipoBanco=v);
  if($("#limparQ"))$("#limparQ").onclick=()=>{materiaBanco=bancaBanco=difBanco=sitBanco=tipoBanco="";posBanco=0;bancoQuestoes();};
  document.querySelectorAll("[data-atalho]").forEach(b=>b.onclick=()=>{sitBanco=b.dataset.atalho;posBanco=0;bancoQuestoes();});
  const vai=p=>{posBanco=p;bancoQuestoes();$(".qlocal")?.scrollIntoView({block:"start"});};
  const nav=$(".qnav"); if(nav) nav.ontoggle=()=>{navAberto=nav.open;};
  document.querySelectorAll("[data-pos]").forEach(b=>b.onclick=()=>vai(Number(b.dataset.pos)));
  document.querySelectorAll("[data-pag]").forEach(b=>b.onclick=()=>{posBanco=Number(b.dataset.pag);bancoQuestoes();});
  if($("#anterior"))$("#anterior").onclick=()=>vai(posBanco-1);
  if($("#proxima"))$("#proxima").onclick=()=>vai((posBanco+1)%itens.length);
}
async function carregaComentarios(k){
  const box=$("#qcoment"); if(!box)return;
  const lista=box.querySelector(".lista"), form=$("#formComent");
  if(!window.AUTH?.comentarios){lista.innerHTML="<p class='base'>Os comentários ficam disponíveis com a conta conectada.</p>";form.hidden=true;return;}
  const pinta=async()=>{
    try{
      const {lista:cs,perfis,eu,admin}=await window.AUTH.comentarios(k);
      if($("#qcoment")?.dataset.q!==k)return;
      lista.innerHTML=cs.length?cs.map(c=>`<div class="mensagem"><b>${c.autor===eu?"Você":esc(perfis[c.autor]?.name||"Participante")}</b><small>${esc(new Date(Number(c.criado)).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"}))}</small><p>${esc(c.texto)}</p>${c.autor===eu||admin?`<button class="link" data-apaga="${esc(c.id)}">Excluir</button>`:""}</div>`).join(""):"<p class='base'>Ainda não há comentários. Seja o primeiro a explicar esta questão.</p>";
      lista.querySelectorAll("[data-apaga]").forEach(b=>b.onclick=async()=>{if(!confirm("Excluir este comentário?"))return;try{await window.AUTH.apagarComentario(b.dataset.apaga);pinta();}catch(e){alert("Não foi possível excluir.");}});
    }catch(e){lista.innerHTML="<p class='base'>Os comentários ainda não estão disponíveis. Tente de novo mais tarde.</p>";form.hidden=true;}
  };
  form.onsubmit=async e=>{
    e.preventDefault(); e.stopPropagation();
    const campo=form.querySelector("textarea"), texto=campo.value.trim(); if(!texto)return;
    const b=form.querySelector("button"); b.disabled=true;
    try{await window.AUTH.comentar(k,texto);campo.value="";await pinta();}catch(er){alert("Não foi possível enviar o comentário. Confira se você está conectado.");}
    b.disabled=false;
  };
  pinta();
}
function responder(t,op){
  estatisticas();
  const i=Number(op.dataset.q), raw=op.dataset.v, ja=!!premiadas()[chaveQ(t,i)];
  (st.resp[t.id] ||= {})[i]=t.questoes[i].tipo==="ce"?raw==="true":Number(raw);
  registrar(t,i); creditar(t,i); salvar();
  const ok=st.resp[t.id][i]===t.questoes[i].gabarito;
  avisoRapido(ok?(ja?"Acertou de novo!":"Acertou! +10 XP"):"Errou. A questão foi para o caderno de erros.",ok?"ok":"no");
  document.body.classList.add("respondeu"); clearTimeout(responder.tm); responder.tm=setTimeout(()=>document.body.classList.remove("respondeu"),700);
}
// Aviso flutuante curto, usado nas respostas e em outras ações.
function avisoRapido(txt,tipo=""){
  let box=document.getElementById("avisos");
  if(!box){box=document.createElement("div");box.id="avisos";box.setAttribute("aria-live","polite");document.body.appendChild(box);}
  const el=document.createElement("div");el.className="aviso "+tipo;el.textContent=txt;box.appendChild(el);
  setTimeout(()=>el.classList.add("sai"),2200);setTimeout(()=>el.remove(),2600);
}

const PAGINAS = {
  "como-enviar": `<div class="crumb"><a href="#comunidade">Comunidade</a></div><h2>Como enviar um arquivo</h2>
  <p class="base">Resumos, mapas mentais feitos à mão, fotos do caderno e PDFs de estudo podem ser compartilhados na aba Comunidade. É rápido.</p>
  <ol class="passos">
    <li><b>Crie sua conta.</b> Na aba <a href="#comunidade">Comunidade</a>, preencha seu nome, e-mail e uma senha de pelo menos 6 caracteres e toque em <b>Criar conta</b>. Nas próximas vezes, basta usar <b>Entrar</b>.</li>
    <li><b>Escreva uma mensagem.</b> Conte do que se trata o arquivo: assunto, matéria e, se for o caso, de onde veio a informação. Uma boa descrição ajuda quem procura.</li>
    <li><b>Escolha o tipo e a matéria.</b> Use Resumo para material de estudo, Dúvida para perguntas e Conquista para comemorar uma aprovação.</li>
    <li><b>Anexe o arquivo.</b> Toque em <b>Anexar arquivo</b> e escolha o arquivo no celular ou no computador. São aceitos PDF, JPG, PNG e WEBP, com até 10 MB.</li>
    <li><b>Publique.</b> Toque em <b>Publicar</b> e aguarde a mensagem sumir do campo. Sua publicação aparece no topo da comunidade, com o arquivo pronto para abrir ou baixar.</li>
  </ol>
  <h3 class="tit">Dicas</h3>
  <p>Dê ao arquivo um nome claro antes de enviar, como <i>resumo-inquerito-policial.pdf</i>. Em fotos de caderno, prefira boa luz e a folha inteira no enquadramento. Se o PDF passar de 10 MB, use um compactador de PDF gratuito antes de enviar.</p>
  <h3 class="tit">O que não pode ser enviado</h3>
  <p>Material de cursinhos pagos, livros, apostilas ou qualquer conteúdo protegido por direitos autorais sem autorização; documentos com dados pessoais de outras pessoas; e qualquer conteúdo sem relação com estudos. Esse tipo de envio é removido. Veja as <a href="#regras">regras da comunidade</a>.</p>`,
  "regras": `<div class="crumb"><a href="#comunidade">Comunidade</a></div><h2>Regras da comunidade</h2>
  <p class="base">A comunidade do Aprovadex existe para quem estuda trocar conhecimento com respeito. Ao publicar, você concorda com estas regras.</p>
  <ol class="passos">
    <li><b>Respeito sempre.</b> Não são aceitos ataques pessoais, preconceito, assédio ou linguagem ofensiva.</li>
    <li><b>Só conteúdo próprio ou livre.</b> Compartilhe resumos e materiais feitos por você ou de uso livre, como textos de lei e documentos públicos. Não envie material de cursinhos, livros ou apostilas protegidos por direitos autorais.</li>
    <li><b>Foco nos estudos.</b> Publicações devem tratar de concursos, matérias, rotina de estudos ou conquistas.</li>
    <li><b>Sem propaganda.</b> Divulgação de cursos, produtos, grupos pagos ou links comerciais não é permitida.</li>
    <li><b>Proteja dados pessoais.</b> Não publique documentos, números ou informações pessoais suas ou de outras pessoas.</li>
    <li><b>Cuidado com a informação.</b> Ao afirmar algo sobre lei ou jurisprudência, indique a fonte. Conteúdo da comunidade não substitui a leitura do texto oficial.</li>
  </ol>
  <p>Viu algo errado? Use o botão <b>Denunciar</b> na publicação. A administração pode remover publicações, arquivos e contas que descumpram estas regras.</p>`,
  "privacidade": `<div class="crumb"><a href="#comunidade">Comunidade</a></div><h2>Política de privacidade</h2><p>Parte dos seus dados fica neste navegador. Com a conta conectada, o Supabase também recebe o progresso, os pontos, as datas de prática, as curtidas e os itens salvos. As anotações permanecem locais. No login Google, o serviço de autenticação recebe os dados básicos do perfil e o e-mail. Confira o nome antes de torná-lo público. Outras pessoas com acesso ao mesmo navegador podem consultá-los. Limpar os dados do site apaga os registros locais.</p>
  <p class="base">Este texto explica, de forma simples, quais dados o Aprovadex guarda e para quê, em atenção à Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
  <h3 class="tit">Quais dados guardamos</h3>
  <p>Ao criar uma conta, guardamos seu nome de exibição, seu e-mail e uma senha protegida. Também ficam guardados o que você publica na comunidade (textos, respostas e arquivos) e, se você estiver conectado, seu progresso nos estudos, como tópicos estudados e questões respondidas. Quem não cria conta pode usar o conteúdo de estudo normalmente; nesse caso, o progresso fica salvo apenas no próprio navegador.</p>
  <h3 class="tit">Para que usamos</h3>
  <p>Os dados servem apenas para permitir o login, mostrar suas publicações com seu nome e salvar seu progresso. Não vendemos nem compartilhamos seus dados com anunciantes.</p>
  <h3 class="tit">O que fica público</h3>
  <p>Seu nome de exibição, suas publicações, respostas e arquivos enviados ficam visíveis para os demais membros do site. Seu e-mail não aparece para ninguém.</p>
  <h3 class="tit">Onde ficam os dados</h3>
  <p>Os dados são armazenados no serviço Supabase, contratado para hospedar o banco de dados e os arquivos do site.</p>
  <h3 class="tit">Seus direitos</h3>
  <p>Você pode apagar suas publicações e respostas a qualquer momento pelo botão Excluir. Também pode pedir a exclusão da sua conta e de todos os seus dados à administração do Aprovadex.</p>
  <h3 class="tit">Contato</h3>
  <p>Dúvidas, pedidos de exclusão de dados ou comunicações sobre direitos autorais: <a href="mailto:contato.aprovadex@gmail.com">contato.aprovadex@gmail.com</a>.</p>`
};
// Progresso pessoal. A pontuação fica separada das respostas para permitir novas tentativas.
const diaLocal = (d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].join("-");
const chaveQ=(t,i)=>t.id+"."+i;
const premiadas=()=>st.premios ||= {};
function creditar(t,i){
  const k=chaveQ(t,i);
  if(!(st.dias ||= []).includes(diaLocal())) st.dias.push(diaLocal());
  (st.atividade ||= {})[k]=diaLocal();
  if(st.resp[t.id][i]===t.questoes[i].gabarito && !premiadas()[k]) st.premios[k]=diaLocal();
}
function estatisticas(){
  const lista=todos().flatMap(({m,t})=>(t.questoes||[]).map((q,i)=>({m,t,q,i,k:chaveQ(t,i)})));
  const feitas=lista.filter(({t,i})=>i in (st.resp[t.id]||{}));
  let migrou=false;
  for(const {t,i,k} of feitas)if(!st.historico?.[k]){registrar(t,i,true);migrou=true;}
  const certas=feitas.filter(({t,i,q})=>st.resp[t.id][i]===q.gabarito);
  certas.forEach(({k})=>premiadas()[k] ||= "anterior");
  if(migrou)salvar();
  const xp=lista.filter(x=>premiadas()[x.k]).length*10;
  const hoje=lista.filter(x=>st.atividade?.[x.k]===diaLocal()).length;
  const dias=new Set(st.dias||[]);
  const data=new Date();
  if(!dias.has(diaLocal(data)))data.setDate(data.getDate()-1);
  let sequencia=0;
  while(dias.has(diaLocal(data))){sequencia++;data.setDate(data.getDate()-1);}
  return {lista,feitas,certas,xp,hoje,sequencia};
}
const icones={
 cards:"M6 6h15v15H6ZM3 17V3h14M10 11h7m-7 5h5",
 erros:"M6 3h15v18H6zM3 7h5M3 12h5M3 17h5M12 9l5 6m0-6-5 6",
 feed:"M3 10 12 3l9 7v11h-6v-7H9v7H3Z",
 livro:"M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
 questao:"M9 4H4v17h16V4h-5M9 2h6v5H9zM8 14l3 3 5-6",
 perfil:"M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0",
 salvo:"M5 3h14v18l-7-5-7 5Z",
 gostar:"M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z",
 nota:"M3 4h18v13H9l-6 4Z M7 9h10M7 13h6",
 enviar:"M3 10 21 3l-7 18-3-8Z M11 13 21 3",
 trofeu:"M7 3h10v6a5 5 0 0 1-10 0ZM7 5H2q0 7 6 7m9-7h5q0 7-6 7m-4 2v6m-5 1h10",
 raio:"M14 2 4 14h7l-1 8 10-13h-7Z",
 lei:"M12 3v18M6 21h12M4 7h16M4 7l-3 7a3 3 0 0 0 6 0ZM20 7l-3 7a3 3 0 0 0 6 0Z"
};
function ico(id){return `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="${icones[id]}"/></svg>`;}
const atalhos=[["","feed","Feed"],["concurso-pcto","lei","PC-TO"],["meu-edital","livro","Meu edital"],["flashcards","cards","Flashcards"],["questoes","questao","Questões"],["erros","erros","Erros"],["alvos","trofeu","Alvos"]];
const navegacao=id=>atalhos.map(([rota,icone,titulo])=>`<a href="#${rota}" ${id===rota&&(rota||/^#?$/.test(location.hash)||/^#post-/.test(location.hash))?'aria-current="page"':""}>${ico(icone)}${titulo}</a>`).join("");
// Menu lateral único para todas as páginas no formato de rede.
const SECUNDARIOS=[["jogos","trofeu","Jogos"],["legislacao","lei","Legislação"],["apostilas","livro","Apostilas"],["meu-edital-cronograma","raio","Cronograma"],["meu-edital-programa","questao","Conteúdo do edital"],["posts","nota","Posts por matéria"],["materias","livro","Matérias"],["ranking","trofeu","Ranking"],["salvos","salvo","Salvos"],["comunidade","nota","Comunidade"],["adicionar-edital","nota","Adicionar meu edital"],["como-funciona","questao","Como funciona"]];
function menuLateral(rota){
  const h=location.hash.slice(1), atual=r=>h===r||(r==="jogos"&&ehJogo(h))||(r==="apostilas"&&h.startsWith("apostila-"))||(r==="legislacao"&&h.startsWith("lei-"));
  const escuro=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
  return `<div class="lateral" tabindex="0" role="navigation" aria-label="Menu lateral"><a href="#painel" class="irPainel">${ico("raio")} Painel</a><nav>${navegacao(rota)}</nav>${(st.concursos||[]).filter(c=>EDITAIS[c]).map(c=>`<a href="#concurso-${c}" ${h.startsWith("concurso-"+c)?'aria-current="page"':""}>${ico("trofeu")} ${esc(orgaoDe(c).replace(/^Prefeitura de /,""))}: ${esc(cargoDe(c).replace(/ \(.*\)$/,""))}</a>`).join("")}${SECUNDARIOS.map(([r,i,t])=>`<a href="#${r}" ${atual(r)?'aria-current="page"':""}>${ico(i)} ${t}</a>`).join("")}
    <button class="temaBtn" data-tema>${escuro?"☀ Modo claro":"☾ Modo escuro"}</button></div>`;
}
const editoriais={
 "penal-dolo-culpa":["Dolo eventual ou culpa consciente?","Nos dois casos, a pessoa prevê o resultado. A diferença está na atitude diante do risco.","No dolo eventual, o agente assume o risco de produzir o resultado. Na culpa consciente, confia que conseguirá evitá-lo. A mera previsão, sozinha, não resolve a questão."],
 "constitucional-fundamentos":["É preciso pedir licença para protestar?","Uma reunião pacífica em praça pública exige aviso prévio. Mas aviso e autorização são coisas diferentes."],
 "consumidor-fundamentos":["Comprei online. Posso desistir?","O produto chegou em perfeito estado, mas você mudou de ideia. O que diz o CDC?"],
 "pp-inquerito":["Quem pode arquivar o inquérito?","A autoridade policial pode conduzir a investigação, mas não pode mandar arquivar os autos. Essa distinção aparece no art. 17 do CPP."],
 "penal-principios":["Sem lei anterior, existe crime?","O princípio da legalidade exige lei anterior que defina o crime e prévia cominação legal da pena."],
 "penal-aplicacao":["A lei penal pode voltar no tempo?","A lei penal mais benéfica pode retroagir, inclusive após o trânsito em julgado da condenação."],
 "penal-fato-tipico":["O que torna um fato típico?","Comece pela conduta e pela descrição legal. Nos crimes materiais, investigue também o resultado e o nexo causal."],
 "penal-erro-tipo":["Quando o erro exclui o dolo?","O erro sobre elemento constitutivo do tipo legal exclui o dolo. Pode restar punição por crime culposo se houver previsão legal."]
};
const ordemEditorial=Object.keys(editoriais);
const publicacoes=todos().filter(x=>x.t.status==="pronto"&&(nQ(x.t)||x.t.resumo));
publicacoes.sort((a,b)=>ordemEditorial.concat(a.t.id).indexOf(a.t.id)-ordemEditorial.concat(b.t.id).indexOf(b.t.id));
function arte(n){
  return `<svg class="arte" viewBox="0 0 240 240" aria-hidden="true">
    <circle cx="132" cy="120" r="97" fill="none" stroke="white" opacity=".24"/>
    <circle cx="132" cy="120" r="83" fill="none" stroke="white" opacity=".18"/>
    <circle cx="132" cy="120" r="68" fill="#ff7759"/>
    <g fill="#ffefd4" stroke="#102551" stroke-width="3" stroke-linejoin="round">
    ${n%2===0?`<path d="M119 83h8l5 108h-18Z"/><path d="m37 83 85-17 85 17-3 6-82-10-82 10Z"/>
    <path d="m22 143 35-58 30 58m70 0 30-58 35 58" fill="none" stroke="#fff2da"/>
    <path d="M15 141h79a41 37 0 0 1-79 0m135 0h79a41 37 0 0 1-79 0"/>
    <circle cx="122" cy="70" r="10"/><path d="M87 204v-10l24-9h22l24 9v10Z"/>`:
    `<path d="m23 96 99-55 99 55Zm10 0h178v12H33zM30 185h184v10H30zm-10 10h204v10H20z"/>
    ${[46,90,134,178].map(x=>`<path d="M${x} 108h20v77h-20z" /><path d="M${x+9} 116v61"/>`).join("")}<circle cx="122" cy="75" r="10"/>`}
    </g></svg>`;
}
let filtroSocial="", limiteFeed=5;
function vistaPost({m,t},n,aberto){
  const [titulo,chamada,extra]=editoriais[t.id]||[t.titulo,""];
  const dicas={
    "pp-inquerito":"Imagine que o delegado não encontre indícios suficientes. Ele relata as diligências e encaminha os autos. A falta de indícios não lhe dá poder para arquivar o inquérito.",
    "penal-principios":"Uma conduta praticada hoje não pode ser punida como crime por uma lei que só entra em vigor amanhã. Confira a data do fato e a vigência da norma.",
    "penal-aplicacao":"Se uma nova lei reduz a pena aplicável ao fato, compare os regimes e aplique o mais favorável. A regra também alcança quem já cumpre pena.",
    "penal-fato-tipico":"No homicídio consumado, por exemplo, é preciso ligar a morte à conduta do agente. A simples coincidência no tempo não prova o nexo causal.",
    "penal-erro-tipo":"Quem leva por engano uma mala idêntica à sua acredita que o objeto é próprio. O erro recai sobre a condição de coisa alheia e afasta o dolo de furto."
  };
  const teoria=extra || dicas[t.id] || (t.id.endsWith("-fundamentos")?t.mapa.c[0].c[0].t:"");
  const salvo=st.salvos?.[t.id],curtida=st.curtidas?.[t.id];

  return `<article class="publicacao" data-post="${t.id}">
    <div class="autor"><span class="selo"><svg width="32" height="32" viewBox="0 0 48 48" aria-hidden="true">${$(".logo svg").innerHTML}</svg></span><div><b>Aprovadex</b><small>${esc(m.nome)}</small></div>
    <button data-acao="salvos" aria-label="Salvar publicação" aria-pressed="${!!salvo}">${ico("salvo")}</button></div>
    <div class="capa cor${n%4}"><div><small>${t.id.endsWith("fundamentos")?"LEI EM FOCO":"DIREITO NA PRÁTICA"}</small><h2>${esc(titulo)}</h2></div>${arte(n)}</div>
    <div class="textoPost">${chamada?`<p>${esc(chamada)}</p>`:""}${teoria?`<p>${esc(teoria)}</p>`:""}
    ${t.id.endsWith("-fundamentos")?`<p><b>Exemplo</b> · ${esc(t.mapa.c[1].c[0].t)}</p>`:""}
    ${t.resumo?`<div class="corpoPost txt${aberto?"":" recolhido"}">${t.resumo}${t.mapa?`<h3>Esquema para revisão</h3>${esquema(t.mapa,0)}`:""}</div>${aberto?"":`<button type="button" class="btn lerMais" data-acao="expandir">Continuar lendo ↓</button>`}`:""}
    <small>${esc(t.base||"")}</small><a href="#apostila-${t.id}">Abrir como apostila (PDF) →</a></div>
    <div class="acoes"><button data-acao="curtidas" aria-pressed="${!!curtida}">${ico("gostar")}${curtida?"Curti":"Curtir"}</button>
    <button data-acao="nota">${ico("nota")}${st.notas?.[t.id]?"Minha nota":"Anotar"}</button>
    <button data-acao="enviar">${ico("enviar")}Compartilhar</button></div>
    <form hidden class="anotar"><textarea maxlength="1200" aria-label="Anotação privada" placeholder="Sua anotação neste navegador">${esc(st.notas?.[t.id]||"")}</textarea><button class="btn">Salvar nota</button> <button type="button" data-acao="discutir">Enviar para debate ↗</button></form>
    ${nQ(t)?`<div class="praticar"><a class="ir" href="#praticar-${t.id}">Resolver ${nQ(t)} questões →</a>
    <a href="#flashcards-${t.id}">${ico("cards")} Flashcards</a></div>`:""}</article>`;
}
function painelPessoal(e){
  const nomePerfil=window.AUTH?.nome||st.apelido||"Estudante";
  return `<section class="pessoal"><div class="autor"><span class="selo">${esc(nomePerfil.slice(0,1).toUpperCase())}</span><div><b>${esc(nomePerfil)}</b><small>Nível ${1+Math.floor(e.xp/100)} · ${e.xp} XP</small></div></div>
    <progress max="100" value="${e.xp%100}"></progress><small>Faltam ${100-e.xp%100} XP para o próximo nível</small>
    <div class="numeros"><div class="anel" style="--p:${e.feitas.length?Math.round(100*e.certas.length/e.feitas.length):0}"><b>${e.feitas.length?Math.round(100*e.certas.length/e.feitas.length)+"%":"—"}</b><span>acertos</span></div><div><b>${e.feitas.length}</b>questões</div><div><b>${e.sequencia}<i class="chama">🔥</i></b>sequência</div></div></section>
    <section class="meta"><b>${ico("raio")} Desafio diário</b><p>Responda 5 questões diferentes</p><progress max="5" value="${e.hoje}"></progress><small>${e.hoje>=5?"Meta concluída!":e.hoje+" de 5 hoje"}</small><a href="#questoes">Praticar →</a></section>`;
}
function diagnostico(e){
  const tentativas=e.lista.flatMap(x=>st.historico?.[x.k]||[]);
  const periodo=d=>tentativas.filter(a=>a.quando && Date.now()-a.quando<d*86400000);
  const saldo=d=>periodo(d).filter(a=>a.ok).length+" de "+periodo(d).length;
  const recuperadas=caderno(e).filter(x=>st.historico[x.k].at(-1).ok).length;
  return `<section class="ficha"><h3>Minha evolução</h3>${resumoErros(e)}
    <p>Acertos nos últimos 7 dias · ${saldo(7)}<br>Acertos nos últimos 30 dias · ${saldo(30)}</p>
    <p>${recuperadas} questões recuperadas · ${tentativas.filter(a=>a.flash).length} flashcards respondidos</p>
    <a href="#erros">Abrir caderno de erros →</a></section>`;
}
function perfilSocial(e,ranking){
  const linhas=MATS.map(m=>{
    const feitas=e.feitas.filter(x=>x.m===m).length;
    const certas=e.certas.filter(x=>x.m===m).length;
    const xp=e.lista.filter(x=>x.m===m && premiadas()[x.k]).length*10;
    return {m,feitas,certas,xp};
  }).filter(x=>x.feitas||x.xp).sort((a,b)=>b.xp-a.xp||b.certas-a.certas);
  return `<h1>${ranking?"Ranking por matéria":"Meu progresso"}</h1>
    ${!ranking?`<div id="conta">${window.AUTH?"":'<section class="ficha"><b>Perfil de visitante</b><p>Seu progresso fica neste navegador.</p><a href="#entrar">Entrar ou criar conta →</a></section>'}</div><section class="ficha"><p><a href="#salvos">Publicações salvas</a> · <a href="#curtidas">Curtidas</a></p></section>`:""}
    ${!ranking?diagnostico(e):""}
    <section class="ficha"><h3>${ranking?"Seus pontos":"Desempenho por matéria"}</h3>
    <p>O primeiro acerto em cada questão vale 10 XP. Refazer não acumula pontos. Dados neste navegador.</p>
    ${linhas.map(({m,feitas,certas,xp},i)=>`<div class="linhaXP"><b>${i+1}. ${esc(m.nome)}</b><small>${certas}/${feitas} acertos</small><strong>${xp} XP</strong></div>`).join("")||'<a href="#questoes">Responder a primeira questão →</a>'}</section>
    ${ranking?"":`<section class="ficha"><h3>Conquistas</h3>
    ${[[e.xp>=10,"Primeiro acerto"],[e.xp>=100,"10 questões certas"],[e.sequencia>=7,"7 dias seguidos"]].map(([ok,titulo])=>`<p>${ok?"✓":"○"} ${titulo}</p>`).join("")}</section><section class="ficha"><h3>Histórico de questões</h3>${e.feitas.map(({t,i,q})=>`<details><summary>${st.resp[t.id][i]===q.gabarito?"✓":"✗"} ${esc(t.titulo)} · ${i+1}</summary><p>${esc(q.enunciado)}</p><p>${esc(q.comentario)}</p><a href="#${t.id}">Rever aula</a></details>`).join("")||"Você ainda não respondeu questões."}</section>`}
  `;
}
function vitrine(){
  const erros=caderno(estatisticas()).filter(x=>x.nivel<5);
  const revisar=erros.find(vencida), item=revisar||erros[0];
  const nome=(window.AUTH?.nome||st.apelido||"").trim().split(/\s/)[0];
  const atalhos=[["meu-edital-cronograma","raio","Cronograma"],["meu-edital","livro","Meu edital"],["legislacao","lei","Legislação"],["erros","nota","Revisões"]];
  const e=estatisticas(), pct=e.feitas.length?Math.round(100*e.certas.length/e.feitas.length)+"%":"—";
  const nRev=erros.filter(vencida).length;
  const frase=revisar?`Você tem ${nRev} quest${nRev===1?"ão":"ões"} para revisar hoje. Revisar no dia certo é o que fixa a matéria.`:item?`Vale reforçar: ${item.t.titulo}.`:st.plano?"Seu cronograma de hoje já está pronto.":"Comece resolvendo questões e o site monta seu caderno de erros.";
  return `<section class="vitrine">
    <div class="heroAzul heroFeed"><div class="heroGrid"><div>
      <div class="sobre">${new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"})}</div>
      <h1>${nome?"Olá, "+esc(nome)+"!":"Vamos estudar?"}</h1>
      <p>${esc(frase)}</p>
      <a class="heroCta" href="${revisar?"#revisar":item?"#post-"+item.t.id:st.plano?"#meu-edital-cronograma":"#questoes"}">${revisar?"Revisar agora":item?"Reforçar teoria":st.plano?"Ver cronograma de hoje":"Praticar questões"} →</a></div>
      <div class="heroAnel" style="--p:${Math.min(100,e.hoje*20)}" title="Meta diária: 5 questões"><div><b>${Math.min(e.hoje,5)}/5</b><span>meta de hoje</span></div></div></div>
      <div class="heroStats"><div><strong>${e.xp}</strong><span>XP</span></div><div><strong>${e.sequencia}<i class="chama">🔥</i></strong><span>dias seguidos</span></div><div><strong>${pct}</strong><span>de acerto</span></div><div><strong>${nRev}</strong><span>revisões hoje</span></div></div>
    </div>
    <nav class="vias" aria-label="Atalhos de estudo">${atalhos.map(([id,i,t])=>`<a href="#${id}">${ico(i)}${t}</a>`).join("")}
      <details><summary>••• <span>Mais</span></summary><div>
      <a href="#meu-edital-programa">Conteúdo do edital</a><a href="#apostilas">Apostilas</a><a href="#desafio">Desafiar amigos</a><a href="#como-funciona">Como funciona</a></div></details>
    </nav></section>`;
}

async function enviarEstudo(text,url){
  text = document.querySelector('meta[property="og:title"]').content + "\n" + text;
  try{
    if(navigator.share){await navigator.share({title:"Aprovadex",text,url});return;}
    await navigator.clipboard.writeText(text+" "+url);
    alert("Texto e link copiados.");
  }catch(e){if(e.name!=="AbortError")prompt("Copie para compartilhar",text+" "+url);}
}
function linkEstudo(hash){return location.href.split("#")[0]+"#"+hash;}
const intervalos=[1,3,7,15,30];
const dataBR=d=>new Date(d).toLocaleDateString("pt-BR");
function registrar(t,i,antiga=false){
  const k=chaveQ(t,i),v=st.resp[t.id][i],ok=t.questoes[i].gabarito===v;
  const h=(st.historico ||= {})[k] ||= [];
  const origem=antiga?"Histórico anterior":location.hash.startsWith("#flashcards")?"Flashcards":
    /^#(revisar|refazer)/.test(location.hash)?"Revisão":location.hash.startsWith("#desafio")?"Desafio":"Questões";
  h.push({v,ok,origem,flash:!antiga&&location.hash.startsWith("#flashcards"),quando:antiga?null:Date.now()});
  const erros=st.erros ||= {};
  const anterior=erros[k];
  if(ok && (!anterior || anterior.nivel===5))return;
  // Um acerto antecipado vale XP, mas não pula etapas de revisão.
  if(ok && anterior.data>Date.now())return;
  const nivel=ok?anterior.nivel+1:0;
  const prazo=new Date();
  prazo.setHours(0,0,0,0);
  prazo.setDate(prazo.getDate()+(intervalos[nivel]||0));
  erros[k]={nivel,data:antiga?0:+prazo};
}
function caderno(e){
  return e.lista.filter(x=>noAlvo(x.t)&&st.erros?.[x.k]).map(x=>({...x,...st.erros[x.k]}))
    .sort((a,b)=>a.data-b.data);
}
const vencida=x=>x.nivel<5 && x.data<=Date.now();
const prazoTexto=x=>x.nivel===5?"Dominada":vencida(x)?"Revisar hoje":"Revisão em "+dataBR(x.data);
const rotulo=(q,v)=>q.tipo==="ce"?(v?"Certo":"Errado"):q.alternativas[v];
const opcoesMaterias=lista=>[...new Set(lista.map(x=>x.m))].map(m=>`<option value="${m.id}">${esc(m.nome)} (${lista.filter(x=>x.m===m).length})</option>`).join("");
function moldura(rota,html){
  $("#main").innerHTML=`<div class="rede estudos">${menuLateral(rota)}
    <div class="centro">${html}</div><div class="direita">${painelPessoal(estatisticas())}</div></div>`;
}
// Jogos (pasta jogos). O progresso fica em st.dossie e st.jogos, junto com o resto da conta.
const ehJogo=id=>id==="dossie"||id==="jogos"||id.startsWith("jogo-");
function paginaJogo(id){
  if($("#palcoJogo")?.dataset.id!==id)$("#main").innerHTML=`<div class="rede dossiePag">${menuLateral("jogos")}<div class="centro" id="palcoJogo" data-id="${esc(id)}"></div></div>`;
  const el=$("#palcoJogo"), copia=x=>x&&JSON.parse(JSON.stringify(x));
  if(id==="dossie")return window.DOSSIE.abrir(el,{manter:true,ler:()=>copia(st.dossie),gravar:d=>{st.dossie=d;salvar();},
    link:t=>acha(t)?`<a class="ds-lk" href="#${t}">Estudar este assunto: ${esc(acha(t).t.titulo)}</a>`:""});
  window.JOGOS.abrir(el,id,{ler:()=>copia(st.jogos),gravar:d=>{st.jogos=d;salvar();},dossie:()=>st.dossie,respostas:()=>st.resp,
    // As questões do exame valem como as do banco: XP, meta do dia e caderno de erros.
    responde:(tid,i,v)=>{const t=acha(tid).t;estatisticas();(st.resp[tid] ||= {})[i]=v;registrar(t,i);creditar(t,i);salvar();$("#xp").textContent=estatisticas().xp+" XP";}});
}
function resumoErros(e){
  const erros=caderno(e), hoje=erros.filter(vencida).length;
  return `<div class="placares"><div><strong>${erros.length}</strong>Já erradas</div><div><strong>${hoje}</strong>Para hoje</div><div><strong>${erros.filter(x=>x.nivel===5).length}</strong>Dominadas</div></div>`;
}
const origemTentativa=a=>a.origem||(a.flash?"Flashcards":a.quando?"Questões":"Histórico anterior");
const fontesErro=k=>[...new Set(st.historico[k].filter(a=>!a.ok).map(origemTentativa))];
function cronograma(lista){
  const painel=$("#cronograma");
  const dias=Array.from({length:35},(_,i)=>{
    const d=new Date();
    d.setHours(0,0,0,0);
    d.setDate(d.getDate()+i);
    return {d,itens:[]};
  });
  for(const x of lista){
    if(x.nivel===5)continue;
    const destino=vencida(x)?dias[0]:dias.find(({d})=>diaLocal(d)===diaLocal(new Date(x.data)));
    destino?.itens.push(x);
  }
  let dia=Math.max(0,dias.findIndex(x=>x.itens.length));
  const curta=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"});
  function pintar(){
    const inicio=dia-dia%7;
    const {d,itens}=dias[dia];
    const temas=new Map();
    for(const x of itens){
      if(!temas.has(x.t.id))temas.set(x.t.id,[]);
      temas.get(x.t.id).push(x);
    }
    painel.innerHTML=`<h3>Cronograma de revisão</h3>
      <div class="semana"><button data-dia="${inicio-7}" aria-label="Semana anterior" ${!inicio?"disabled":""}>‹</button>
      <b>${curta(dias[inicio].d)} a ${curta(dias[inicio+6].d)}</b>
      <button data-dia="${inicio+7}" aria-label="Próxima semana" ${inicio===28?"disabled":""}>›</button></div>
      <div class="calendario">${dias.slice(inicio,inicio+7).map(({d,itens},n)=>`<button data-dia="${inicio+n}" aria-pressed="${dia===inicio+n}" aria-label="${dataBR(d)}, ${itens.length} para revisar">
        ${inicio+n?d.toLocaleDateString("pt-BR",{weekday:"short"}).replace(".",""):"Hoje"}
        <strong>${d.getDate()}</strong><span>${itens.length||"–"}</span></button>`).join("")}</div>
      <div aria-live="polite"><div class="linhaDia"><b>${dia?dataBR(d):"Hoje, "+curta(d)}</b><span>${itens.length} para revisar</span></div>
      ${[...temas.values()].map(grupo=>{
        const {m,t}=grupo[0],atrasadas=grupo.filter(x=>x.data&&x.data<+dias[0].d).length;
        const fontes=[...new Set(grupo.flatMap(x=>fontesErro(x.k)))];
        return `<div class="assuntoDia"><small>${esc(m.nome)} · ${grupo.length} ${grupo.length===1?"item":"itens"}${atrasadas?" · "+atrasadas+" em atraso":""}</small>
        <b>${esc(t.titulo)}</b><small>${esc(fontes.join(" e "))}</small>
        <div class="linhaDia"><a href="#post-${t.id}">Rever conteúdo</a>
        ${dia?`<a href="#${t.id}">Aula completa →</a>`:`<a class="ir" href="#revisar-${t.id}">Revisar assunto →</a>`}</div></div>`;
      }).join("")||"<p>Sem revisão marcada para este dia.</p>"}</div>
      <small>Os números indicam questões únicas. Revisões atrasadas entram em Hoje. Cada resposta atualiza a próxima data.</small>`;
    painel.querySelectorAll("[data-dia]").forEach(b=>b.onclick=()=>{dia=Number(b.dataset.dia);pintar();});
  }
  pintar();
}

const MOTIVOS=[["conteudo","Não sabia o conteúdo"],["confundi","Confundi institutos"],["detalhe","Detalhe da lei (prazo, número)"],["leitura","Li rápido ou caí na pegadinha"]];
function motivosHTML(k){
  const atual=st.motivos?.[k];
  return `<div class="motivos" data-chave="${esc(k)}"><small>Por que errei?</small>${MOTIVOS.map(([id,nome])=>`<button type="button" data-motivo="${id}" aria-pressed="${atual===id}">${nome}</button>`).join("")}</div>`;
}
document.addEventListener("click",ev=>{
  const b=ev.target.closest("[data-motivo]");if(!b)return;
  const box=b.closest(".motivos"),k=box.dataset.chave,m=st.motivos ||= {};
  m[k]=m[k]===b.dataset.motivo?undefined:b.dataset.motivo;salvar();
  box.querySelectorAll("[data-motivo]").forEach(x=>x.setAttribute("aria-pressed",String(m[k]===x.dataset.motivo)));
});
function pontosFracos(lista){
  const pend=lista.filter(x=>x.nivel<5),por=new Map();
  for(const x of pend){if(!por.has(x.t.id))por.set(x.t.id,{m:x.m,t:x.t,n:0,mot:{}});const g=por.get(x.t.id);g.n++;const mo=st.motivos?.[x.k];if(mo)g.mot[mo]=(g.mot[mo]||0)+1;}
  const top=[...por.values()].sort((a,b)=>b.n-a.n).slice(0,4);
  if(!top.length)return"";
  const dica=g=>{const [mo]=Object.entries(g.mot).sort((a,b)=>b[1]-a[1])[0]||[];
    return mo==="conteudo"?"Releia o post antes de refazer.":mo==="confundi"?"Compare os institutos nas tabelas do post.":mo==="detalhe"?"Revise prazos e números no esquema do post.":mo==="leitura"?"Refaça com calma, grifando as palavras-chave.":"";};
  return `<section class="ficha fracos"><h3>Pontos fracos</h3><p>Assuntos com mais erros pendentes. Comece por eles.</p>${top.map(g=>`<div class="assuntoDia"><small>${esc(g.m.nome)} · ${g.n} ${g.n===1?"erro pendente":"erros pendentes"}</small><b>${esc(g.t.titulo)}</b>${dica(g)?`<small>${dica(g)}</small>`:""}
    <div class="linhaDia"><a href="#post-${g.t.id}">Rever teoria</a><a class="ir" href="#revisar-${g.t.id}">Refazer erros →</a></div></div>`).join("")}</section>`;
}
function errosPagina(){
  const e=estatisticas(), lista=caderno(e), hoje=lista.filter(vencida);
  moldura("erros",`<h1>Caderno de erros</h1><section class="ficha">${resumoErros(e)}
    ${hoje.length?'<a class="ir" href="#revisar">Iniciar revisão de hoje →</a>':'<p>Você está em dia com as revisões.</p>'}
    <details><summary>Como funciona a revisão?</summary><p>Depois de um erro, revise em 1 dia. Acertos na data prevista ou depois agendam novas revisões em 3, 7, 15 e 30 dias. O quinto acerto marca a questão como dominada. Antecipar o treino mantém a data. Errar reinicia o ciclo.</p></details></section>
    ${pontosFracos(lista)}
    <section class="ficha" id="cronograma"></section>
    ${lista.length?`<h3>Questões do caderno</h3><div class="filtros"><select id="emateria" aria-label="Matéria"><option value="">Todas as matérias</option>${opcoesMaterias(lista)}</select>
    <select id="origemErro" aria-label="Origem do erro"><option value="">Todas as origens</option>${[...new Set(lista.flatMap(x=>fontesErro(x.k)))].map(f=>`<option>${esc(f)}</option>`).join("")}</select>
    <select id="motivoErro" aria-label="Motivo do erro"><option value="">Todos os motivos</option>${MOTIVOS.map(([id,n])=>`<option value="${id}">${n}</option>`).join("")}<option value="sem">Sem motivo marcado</option></select>
    <select id="estado" aria-label="Situação"><option value="">Todas</option><option value="dia">Hoje</option><option value="pend">Pendentes</option><option value="fim">Dominadas</option></select></div><div id="falhas"></div>`:
    '<div class="ficha"><h3>Nenhum erro registrado</h3><p>As questões que você errar aparecerão aqui com a explicação e a data de revisão.</p><a href="#flashcards">Praticar flashcards →</a></div>'}`);
  cronograma(lista);
  if(!lista.length)return;
  function atualizar(){
    const estado=$("#estado").value, mat=$("#emateria").value;
    $("#falhas").innerHTML=lista.filter(x=>(!$("#origemErro").value||fontesErro(x.k).includes($("#origemErro").value))&&(!mat||mat===x.m.id)&&(!$("#motivoErro").value||($("#motivoErro").value==="sem"?!st.motivos?.[x.k]:st.motivos?.[x.k]===$("#motivoErro").value))&&(!estado||(estado==="dia"?vencida(x):estado==="pend"?x.nivel<5:x.nivel===5))).map(x=>{
      const {m,t,i,q,k}=x, h=st.historico[k], falhas=h.filter(a=>!a.ok);
      return `<article class="ficha"><small>${esc(m.nome)} · Questão ${i+1}</small><h3>${esc(t.titulo)}</h3>
        <small>Erros em ${esc(fontesErro(k).join(" e "))}</small><p class="prazo">${prazoTexto(x)} · ${x.nivel}/5 revisões</p>${textoBase(q)}${enunciadoDe(q)}
        <p>Último erro: ${esc(rotulo(q,falhas.at(-1).v))}</p>
        ${motivosHTML(k)}
        <details><summary>Gabarito e explicação</summary><b>Gabarito: ${esc(rotulo(q,q.gabarito))}</b>${explicacao(q,t)}</details>
        <details><summary>Histórico · ${falhas.length} erro(s) em ${h.length} tentativa(s)</summary>${h.slice().reverse().map(a=>`<p>${a.quando?dataBR(a.quando):"Antes da atualização"} · ${esc(origemTentativa(a))} · ${a.ok?"Acerto":"Erro"} · ${esc(rotulo(q,a.v))}</p>`).join("")}</details>
        <details><summary>Minhas anotações</summary><textarea maxlength="1200" aria-label="Anotação da questão" data-nota="${k}">${esc(st.notas?.["erro-"+k]||"")}</textarea><small>Salvamento automático neste navegador</small></details>
        <div class="filtros"><a href="#post-${t.id}">Rever post</a><a href="#${t.id}">Teoria</a><a class="ir" href="#refazer-${k}">Refazer →</a></div></article>`;
    }).join("")||"<p>Nenhuma questão neste filtro.</p>";
  }
  $("#falhas").oninput=ev=>{if(ev.target.dataset.nota)(st.notas ||= {})["erro-"+ev.target.dataset.nota]=ev.target.value;salvar();};
  $("#origemErro").onchange=$("#emateria").onchange=$("#estado").onchange=$("#motivoErro").onchange=atualizar;
  atualizar();
}
function treinoPagina(id){
  const e=estatisticas(), flash=id.startsWith("flashcards"), revisao=id.startsWith("revisar")||id.startsWith("refazer-");
  const assunto=id.replace(/^(flashcards|praticar)-/,"");
  const todosCards=id==="flashcards";
  const base=id.startsWith("revisar")?caderno(e).filter(x=>id==="revisar"?vencida(x):x.nivel<5&&x.t.id===id.slice(8)):e.lista.filter(x=>id.startsWith("refazer-")?x.k===id.slice(8):
    (todosCards?noAlvo(x.t):x.t.id===assunto)&&(flash?ehFlash(x.q):!ehFlash(x.q)));
  const titulo=flash?"Flashcards":revisao?"Revisão":"Questões do post";
  moldura(flash?"flashcards":revisao?"erros":"questoes",`<h1>${titulo}</h1>
    ${todosCards?`<div class="filtros"><select id="fcMat" aria-label="Matéria"><option value="">Todas as matérias</option>${opcoesMaterias(base)}</select><label><input type="checkbox" id="fcSalvos"> Só salvos</label><label><input type="checkbox" id="fcErros"> Só os que errei</label></div>`:""}
    <div id="rodada" aria-live="polite"></div>`);
  const box=$("#rodada");
  let fila=base,pos=0,acertos=0;
  function pintar(){
    const item=fila[pos];
    if(!item){
      box.innerHTML=`<section class="ficha"><h3>${pos?`Rodada concluída · ${acertos} de ${pos} acertos`:flash?"Nenhum flashcard nesta seleção":"Nenhuma questão nesta seleção"}</h3>${!pos&&flash&&!todosCards?`<p>Este assunto ainda não tem flashcards. <a href="#praticar-${assunto}">Resolva as questões dele →</a></p>`:""}<h3 hidden></h3><p><a href="#erros">Caderno de erros →</a></p><a href="#">Voltar ao feed</a> ${pos&&!revisao?'<button id="reiniciar" class="btn">Praticar novamente</button>':""}</section>`;
      if($("#reiniciar")) $("#reiniciar").onclick=()=>{pos=acertos=0;pintar();};
      return;
    }
    const {t,m,i,q,k}=item, ganho=!!premiadas()[k];
    box.innerHTML=`<div class="pilha"><div class="cabCard"><span>${esc(m.nome)}</span><span>${pos+1} / ${fila.length}</span></div>
      <progress value="${pos+1}" max="${fila.length}"></progress>
      <div class="cabCard"><b>${esc(t.titulo)}</b>${flash?`<button id="guardar" aria-label="Salvar cartão" aria-pressed="${!!st.cartoes?.[k]}">${ico("salvo")}</button>`:""}</div>
      <div class="face">${cartaoQuestao(q,i,{},pos+1)}</div>
      <div class="rodCard">${ganho?"XP já recebido":"Primeiro acerto · +10 XP"}</div></div>
      <div class="filtros"><a href="#post-${t.id}">Rever post</a><a href="#${t.id}">Aula completa</a><a href="#erros">Caderno de erros</a></div>`;
    if($("#guardar"))$("#guardar").onclick=ev=>{
      (st.cartoes ||= {})[k]=!st.cartoes[k];salvar();ev.currentTarget.setAttribute("aria-pressed",String(st.cartoes[k]));
    };
    box.querySelectorAll(".op").forEach(btn=>btn.onclick=()=>{
      responder(t,btn);
      const v=st.resp[t.id][i], ok=v===q.gabarito;
      if(ok)acertos++;
      const dados=estatisticas();
      $("#xp").textContent=dados.xp+" XP";
      $(".direita").innerHTML=painelPessoal(dados);
      $(".face").innerHTML=`<div class="verso"><h2 class="${ok?"ok":"no"}">${ok?"Acertou!"+(ganho?"":" +10 XP"):"Vamos revisar"}</h2>
        <p>Você marcou <b>${esc(rotulo(q,v))}</b></p><p>Gabarito: <b>${esc(rotulo(q,q.gabarito))}</b></p>
        ${explicacao(q,t)}
        ${!ok?motivosHTML(k):""}
        ${st.erros?.[k]?`<p class="prazo"><a href="#erros">Caderno de erros · ${prazoTexto(st.erros[k])} →</a></p>`:""}</div>`;
      $(".rodCard").innerHTML=`<button class="ir" id="seguir">${pos+1===fila.length?"Ver resultado":flash?"Próximo cartão ↑":"Próxima questão →"}</button>`;
      $("#seguir").onclick=()=>{pos++;pintar();window.scrollTo(0,0);};
      if(flash){
        const card=$(".pilha");let inicio;
        card.ontouchstart=ev=>{inicio=ev.touches[0].clientY;};
        card.ontouchend=ev=>{if(inicio-ev.changedTouches[0].clientY>80&&card.getBoundingClientRect().bottom<=innerHeight)$("#seguir")?.click();};
      }
    });
  }
  if(todosCards)$("#fcMat").onchange=$("#fcSalvos").onchange=$("#fcErros").onchange=()=>{
    fila=base.filter(x=>(!$("#fcMat").value||x.m.id===$("#fcMat").value)&&(!$("#fcSalvos").checked||st.cartoes?.[x.k])&&(!$("#fcErros").checked||(st.erros?.[x.k]&&st.erros[x.k].nivel<5)));
    pos=acertos=0;pintar();
  };
  pintar();
}

function desafioAmigos(id){
  const seed=/^desafio-\d{1,8}$/.test(id)?Number(id.slice(8)):Number(new Date().toISOString().slice(0,10).replaceAll("-",""));
  const lista=estatisticas().lista.filter(x=>noAlvo(x.t)&&!ehFlash(x.q));
  const rodada=Array.from({length:5},(_,i)=>lista[(seed+i*17)%lista.length]);
  let etapa=0,pontos=0;
  function mostrar(){
    const item=rodada[etapa];
    $("#main").innerHTML=`<div class="rede">${menuLateral(null)}
      <div class="centro"><h1>Desafio entre amigos</h1><section class="ficha">
      <p>Compartilhe o link e compare os resultados da mesma rodada de 5 questões. Cada um joga no próprio aparelho.</p>
      <button class="btn" id="convite">${item?"Convidar amigos ↗":"Compartilhar resultado ↗"}</button>
      <div aria-live="polite">${item?cartaoQuestao(item.q,item.i,{},etapa+1):`<h2>${pontos} de 5 acertos</h2><a href="#desafio-${(seed+1)%100000000}">Nova rodada →</a>`}</div>
      <button id="avancar" class="btn" hidden>Continuar →</button></section></div></div>`;
    $("#convite").onclick=()=>enviarEstudo((item?"Teste seus conhecimentos jurídicos!":"Acertei "+pontos+" de 5 no Aprovadex!")+" Topa o desafio?",linkEstudo("desafio-"+seed));
    $("#main").querySelectorAll(".op").forEach(btn=>btn.onclick=()=>{
      responder(item.t,btn);
      const r=st.resp[item.t.id];
      if(r[item.i]===item.q.gabarito)pontos++;
      $("#xp").textContent=estatisticas().xp+" XP";
      $("#main [aria-live]").innerHTML=cartaoQuestao(item.q,item.i,r,etapa+1);
      $("#avancar").hidden=false;
      $("#avancar").onclick=()=>{etapa++;mostrar();};
    });
  }
  mostrar();
}


// Assuntos: agrupam os tópicos de cada matéria na aba de posts por matéria.
const ASSUNTOS={
  constitucional:[["Teoria da Constituição",["constitucional-5"]],["Direitos fundamentais",["constitucional-fundamentos","constitucional-1","constitucional-7","constitucional-8"]],["Organização do Estado e dos Poderes",["constitucional-2","constitucional-3","constitucional-9","constitucional-10","constitucional-11"]],["Controle de constitucionalidade",["constitucional-4"]],["Defesa do Estado e segurança pública",["constitucional-12"]],["Ordem social e econômica",["constitucional-6"]]],
  penal:[["Introdução e aplicação da lei penal",["penal-fundamentos","penal-principios","penal-aplicacao"]],["Teoria do crime",["penal-fato-tipico","penal-dolo-culpa","penal-erro-tipo","penal-iter","penal-ilicitude","penal-culpabilidade","penal-concurso-pessoas"]],["Teoria da pena",["penal-penas","penal-dosimetria","penal-prd-multa","penal-concurso-crimes","penal-sursis-lc","penal-efeitos-ms"]],["Ação penal e punibilidade",["penal-acao","penal-punibilidade"]],["Parte especial",["penal-pessoa","penal-patrimonio","penal-dignidade-sexual","penal-familia","penal-incolumidade","penal-fe-publica","penal-adm","penal-outros"]]],
  portugues:[["Leitura e texto",["portugues-1"]],["Ortografia",["portugues-2"]],["Morfologia",["portugues-3"]],["Sintaxe",["portugues-8","portugues-4","portugues-5","portugues-7"]],["Pontuação",["portugues-6"]]],
  "processo-penal":[["Fundamentos e princípios",["processo-penal-fundamentos","pp-principios"]],["Investigação e ação penal",["pp-inquerito","pp-acao","pp-anpp"]],["Jurisdição e competência",["pp-competencia"]],["Provas",["pp-provas"]],["Prisões e medidas cautelares",["pp-prisoes"]],["Procedimentos",["pp-procedimentos"]],["Nulidades e recursos",["pp-nulidades","pp-recursos"]]]
};
function assuntosDe(m){
  const grupos=(ASSUNTOS[m.id]||[]).map(([nome,ids])=>[nome,m.topicos.filter(t=>ids.includes(t.id))]).filter(g=>g[1].length);
  const usados=new Set(grupos.flatMap(g=>g[1]));
  const resto=m.topicos.filter(t=>!usados.has(t));
  if(resto.length)grupos.push([grupos.length?"Outros assuntos":"Assuntos do edital",resto]);
  return grupos;
}
const palavrasMapa=n=>n?[n.t,...(n.c||[]).map(palavrasMapa)].join(" "):"";
function postsPorMateria(){
  const temPost=t=>publicacoes.some(x=>x.t===t);
  const mats=materiasAlvo().filter(m=>!filtroSocial||m.id===filtroSocial).sort((a,b)=>b.topicos.filter(temPost).length-a.topicos.filter(temPost).length);
  const total=publicacoes.filter(x=>noAlvo(x.t)).length;
  return `<p class="ficha">${total} posts que explicam a matéria, organizados por matéria e assunto, na ordem do edital. Toque em um tópico para ler a explicação completa.</p>
    <input id="buscaPost" class="busca" type="search" placeholder="Buscar assunto" aria-label="Buscar assunto">
    ${mats.map(m=>{
      const n=m.topicos.filter(temPost).length;
      return `<section class="ficha estante" data-mat="${m.id}"><h3>${esc(m.nome)} <small>${n} de ${m.topicos.length} posts</small></h3>
      ${assuntosDe(m).map(([nome,ts])=>`<h4 class="assunto">${esc(nome)}</h4><ol>${ts.map(t=>temPost(t)
        ?`<li data-busca="${esc(semAcento(t.titulo+" "+nome+" "+palavrasMapa(t.mapa)+" "+(t.base||"")))}"><a href="#post-${t.id}">${esc(t.titulo)}</a><small>${nQ(t)?nQ(t)+" questões":"Explicação"}${st.estudado?.[t.id]?" · estudado ✓":""}</small></li>`
        :`<li class="breve" data-busca="${esc(semAcento(t.titulo+" "+nome))}"><span>${esc(t.titulo)}</span><small>Em preparação</small></li>`).join("")}</ol>`).join("")}</section>`;
    }).join("")}`;
}
function social(id){
  const e=estatisticas();
  const perfil=["perfil","ranking"].includes(id);
  const unico=id.startsWith("post-");
  const porMateria=id==="posts";
  const grupo=["salvos","curtidas"].includes(id)?id:"";
  const lista=publicacoes.filter(({t,m})=>unico?t.id===id.slice(5):noAlvo(t)&&(!grupo||st[grupo]?.[t.id])&&(!filtroSocial||m.id===filtroSocial));
  $("#main").innerHTML=`<div class="rede">
    ${menuLateral(id)}
    <div class="centro">${perfil?perfilSocial(e,id==="ranking"):`
    ${!grupo&&!unico&&!porMateria?vitrine():""}<div class="escolha"><a href="#" ${!grupo&&!porMateria?'aria-current="page"':""}>Feed jurídico</a><a href="#posts" ${porMateria?'aria-current="page"':""}>Por matéria</a><a href="#apostilas">Apostilas</a><a href="#salvos" ${grupo==="salvos"?'aria-current="page"':""}>Salvos</a>
    ${unico?"":`<select id="assunto" aria-label="Filtrar por matéria"><option value="">Todas as matérias</option>${MATS.filter(m=>publicacoes.some(x=>x.m===m&&noAlvo(x.t))).map(m=>`<option value="${m.id}" ${m.id===filtroSocial?"selected":""}>${esc(m.nome)}</option>`).join("")}</select>`}</div>
    ${porMateria?postsPorMateria():`${lista.slice(0,limiteFeed).map(x=>vistaPost(x,publicacoes.indexOf(x),unico)).join("")||'<p class="ficha">Nenhuma publicação aqui. <a href="#">Ver feed</a></p>'}
    ${lista.length>limiteFeed?'<button class="btn" id="maisPosts">Mais publicações ↓</button>':""}`}`}</div>
    <div class="direita">${painelPessoal(e)}</div></div>`;
  if($("#assunto")) $("#assunto").onchange=ev=>{filtroSocial=ev.target.value;limiteFeed=5;social(id);};
  if($("#maisPosts")) $("#maisPosts").onclick=()=>{limiteFeed+=5;social(id);};
  if($("#buscaPost")) $("#buscaPost").oninput=ev=>{const q=semAcento(ev.target.value.trim());
    for(const sec of document.querySelectorAll(".estante")){let vis=0;
      for(const li of sec.querySelectorAll("li")){const ok=!q||li.dataset.busca.includes(q);li.hidden=!ok;vis+=ok;}
      for(const h of sec.querySelectorAll("h4.assunto")){let el=h.nextElementSibling;h.hidden=!!q&&![...el.querySelectorAll("li")].some(li=>!li.hidden);}
      sec.hidden=!!q&&!vis;}};
  if($("#conta") && window.AUTH){
    desenhaConta();
    if(window.AUTH.aviso)$("#conta").prepend(window.AUTH.aviso);

  }


  for(const post of document.querySelectorAll("[data-post]")){
    const {t}=acha(post.dataset.post);
    const form=post.querySelector("form");
    form.onsubmit=ev=>{ev.preventDefault();(st.notas ||= {})[t.id]=form.querySelector("textarea").value.trim();salvar();form.hidden=true;post.querySelector('[data-acao="nota"]').innerHTML=ico("nota")+(st.notas[t.id]?"Minha nota":"Anotar");};
    post.onclick=async ev=>{
      const b=ev.target.closest("button");
      if(!b)return;
      const acao=b.dataset.acao;
      if(acao==="discutir")return enviarEstudo(form.querySelector("textarea").value.trim()||t.titulo,linkEstudo("post-"+t.id));
      if(acao==="expandir"){const c=post.querySelector(".corpoPost");const ab=c.classList.toggle("recolhido");b.textContent=ab?"Continuar lendo ↓":"Recolher ↑";if(ab)post.scrollIntoView({block:"start"});return;}
      if(acao==="nota"){form.hidden=!form.hidden;if(!form.hidden)form.querySelector("textarea").focus();return;}
      if(acao==="enviar"){
        const url=location.href.split("#")[0]+"#post-"+t.id;
        await enviarEstudo(t.titulo,url);
        return;
      }
      if(acao==="salvos"||acao==="curtidas"){
        (st[acao] ||= {})[t.id]=!st[acao][t.id];salvar();
        if(grupo===acao){social(id);return;}
        b.setAttribute("aria-pressed",String(st[acao][t.id]));
        if(acao==="curtidas")b.innerHTML=ico("gostar")+(st[acao][t.id]?"Curti":"Curtir");
        return;
      }
    };
  }
}

// Apostilas: cada tópico pronto vira um material de leitura no formato de documento.
let filtroApostila="";
const semAcento=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function esquema(n,d){
  const f=n.c||[];
  return d===0?`<ul class="esq">${f.map(x=>esquema(x,1)).join("")}</ul>`:`<li>${esc(n.t)}${f.length?`<ul>${f.map(x=>esquema(x,d+1)).join("")}</ul>`:""}</li>`;
}
function apostilas(id){
  const e=estatisticas();
  const doc=id.startsWith("apostila-")&&acha(id.slice(9));
  let centro;
  if(doc&&doc.t.status==="pronto"){
    const {m,t}=doc;
    const prontos=m.topicos.filter(x=>noAlvo(x)&&x.status==="pronto");
    const k=prontos.indexOf(t),ant=prontos[k-1],prox=prontos[k+1];
    const leis=t.leis||m.leis||[];
    centro=`<div class="escolha noprint"><a href="#apostilas">← Todas as apostilas</a><button class="btn" id="imprimir">Salvar em PDF</button></div>
    <div class="noprint ficha">${temFoco()?`<a href="#meu-edital-livros">Meu edital · ${esc(cargoDe(destinoFoco()))}</a> ${botaoApostila(t,destinoFoco())}`:`<a href="#meu-edital">Escolha seu edital</a> para salvar apostilas e acompanhar o que falta estudar.`}</div>
    <article class="folha">
      <header class="capaFolha"><small>APOSTILA · ${esc(m.nome.toUpperCase())}</small><h1>${esc(t.titulo)}</h1>
      ${t.base?`<p><b>Base legal:</b> ${esc(t.base)}</p>`:""}
      ${t.doutrina?`<p><b>Referência bibliográfica:</b> ${esc(t.doutrina)}</p>`:""}
      ${leis.length?`<p><b>Legislação:</b> ${leis.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.nome)}</a>`).join(" · ")}</p>`:""}
      ${t.atualizacao?`<p class="atual">${esc(t.atualizacao)}</p>`:""}</header>
      <section class="txt">${t.resumo}</section>
      ${t.mapa?`<section class="txt"><h3>Esquema para revisão</h3>${esquema(t.mapa,0)}</section>`:""}
      <footer class="pefolha">Aprovadex · Estuda junto, passa junto. Material de estudo. Confira os textos legais na fonte oficial.</footer>
    </article>
    <div class="praticar noprint">${nQ(t)?`<a class="ir" href="#praticar-${t.id}">Resolver ${nQ(t)} questões →</a>`:""}<a href="#flashcards-${t.id}">${ico("cards")} Flashcards</a><a href="#${t.id}">Mapa mental interativo</a></div>
    <div class="vizinhos noprint">${ant?`<a href="#apostila-${ant.id}">← ${esc(ant.titulo)}</a>`:"<span></span>"}${prox?`<a href="#apostila-${prox.id}">${esc(prox.titulo)} →</a>`:""}</div>`;
  } else {
    const prontas=m=>m.topicos.filter(t=>t.status==="pronto").length;
    const mats=materiasAlvo().filter(m=>!filtroApostila||m.id===filtroApostila).sort((a,b)=>(prontas(b)>0)-(prontas(a)>0));
    const total=todos().filter(x=>noAlvo(x.t)&&x.t.status==="pronto").length;
    centro=`<h1>Apostilas</h1>
    <div class="escolha"><a href="#">Feed jurídico</a><a href="#apostilas" aria-current="page">Apostilas</a>
    <select id="matApostila" aria-label="Filtrar por matéria"><option value="">Todas as matérias</option>${materiasAlvo().map(m=>`<option value="${m.id}" ${m.id===filtroApostila?"selected":""}>${esc(m.nome)}</option>`).join("")}</select></div>
    <p class="ficha">${total} apostilas prontas, organizadas por matéria e na ordem do edital. Cada uma reúne o resumo, a base legal, a referência bibliográfica e um esquema para revisão, e pode ser salva em PDF.</p>
    <input id="buscaApostila" class="busca" type="search" placeholder="Buscar tópico" aria-label="Buscar tópico">
    ${mats.map(m=>{
      const pr=m.topicos.filter(t=>t.status==="pronto").length;
      if(!pr&&!filtroApostila)return `<section class="ficha estante breveMat"><h3>${esc(m.nome)} <small>Em preparação</small></h3><p>${m.topicos.length} tópicos previstos: ${esc(m.topicos.map(t=>t.titulo).join(", "))}.</p></section>`;
      return `<section class="ficha estante" data-mat="${m.id}"><h3>${esc(m.nome)} <small>${pr} de ${m.topicos.length} prontas</small></h3><ol>${m.topicos.map(t=>t.status==="pronto"
        ?`<li data-busca="${esc(semAcento(t.titulo))}"><a href="#apostila-${t.id}">${esc(t.titulo)}</a><small>${nQ(t)} questões${st.estudado[t.id]?" · estudado ✓":""}</small></li>`
        :`<li class="breve" data-busca="${esc(semAcento(t.titulo))}"><span>${esc(t.titulo)}</span><small>Em preparação</small></li>`).join("")}</ol></section>`;
    }).join("")}`;
  }
  $("#main").innerHTML=`<div class="rede">${menuLateral(null)}
    <div class="centro">${centro}</div><div class="direita">${painelPessoal(e)}</div></div>`;
  ligarLivros(destinoFoco());
  if($("#imprimir"))$("#imprimir").onclick=()=>window.print();
  if($("#matApostila"))$("#matApostila").onchange=ev=>{filtroApostila=ev.target.value;apostilas(id);};
  if($("#buscaApostila"))$("#buscaApostila").oninput=ev=>{
    const q=semAcento(ev.target.value.trim()).replace(/(ao|oes|aes)$/,"");
    document.querySelectorAll(".breveMat").forEach(sec=>sec.hidden=!!q);document.querySelectorAll(".estante:not(.breveMat)").forEach(sec=>{let n=0;sec.querySelectorAll("li").forEach(li=>{const ok=!q||li.dataset.busca.includes(q);li.hidden=!ok;n+=ok;});sec.hidden=!n;});
  };
}

// Edital verticalizado e plano de estudos.
// Os modelos reúnem as matérias usuais de cada carreira; o estudante deve conferir o edital oficial do seu concurso.
const INFO_RL=["Noções de informática","Raciocínio lógico"];
// Assuntos extras dos modelos por carreira que já têm matéria no site.
const EXTRA_MATERIA={"Noções de informática":"informatica","Raciocínio lógico":"raciocinio-logico","Contabilidade":"contabilidade","Contabilidade geral":"contabilidade"};
const EDITAIS={
  delegado:{grupo:"Carreiras policiais",nome:"Delegado de Polícia Civil",materias:["penal","processo-penal","constitucional","administrativo","especial","humanos","civil"],extras:{"Criminologia":["Conceito, objeto e métodos","Escolas criminológicas","Vitimologia"],"Medicina Legal":["Traumatologia forense","Tanatologia","Sexologia forense"]}},
  investigador:{grupo:"Carreiras policiais",nome:"Investigador / Oficial Investigador de Polícia",materias:["portugues","penal","processo-penal","constitucional","administrativo","especial","humanos"],extras:{"Conhecimentos gerais":INFO_RL.concat(["Criminologia"])}},
  escrivao:{grupo:"Carreiras policiais",nome:"Escrivão de Polícia",materias:["portugues","penal","processo-penal","constitucional","administrativo","especial","humanos"],extras:{"Conhecimentos gerais":INFO_RL.concat(["Redação oficial"])}},
  pf:{grupo:"Carreiras policiais",nome:"Polícia Federal (Agente e Escrivão)",materias:["portugues","constitucional","administrativo","penal","processo-penal","especial"],extras:{"Conhecimentos gerais":INFO_RL.concat(["Estatística","Contabilidade"])}},
  prf:{grupo:"Carreiras policiais",nome:"Policial Rodoviário Federal",materias:["portugues","constitucional","administrativo","penal","processo-penal","humanos","especial"],extras:{"Conhecimentos específicos":["Legislação de trânsito (CTB)","Física aplicada","Noções de informática","Raciocínio lógico"]}},
  penal_pol:{grupo:"Carreiras policiais",nome:"Policial Penal",materias:["portugues","penal","processo-penal","constitucional","administrativo","especial","humanos"],extras:{"Conhecimentos gerais":INFO_RL}},
  juiz:{grupo:"Carreiras jurídicas",nome:"Juiz de Direito",materias:["constitucional","administrativo","civil","processo-civil","penal","processo-penal","empresarial","tributario","ambiental","eleitoral","consumidor","eca","humanos"],extras:{"Formação humanística":["Sociologia do Direito","Psicologia judiciária","Ética e estatuto da magistratura","Filosofia do Direito"]}},
  promotor:{grupo:"Carreiras jurídicas",nome:"Promotor de Justiça",materias:["penal","processo-penal","constitucional","administrativo","civil","processo-civil","eca","consumidor","ambiental","eleitoral","humanos","especial"],extras:{"Ministério Público":["Princípios institucionais do Ministério Público","Lei Orgânica do Ministério Público"]}},
  defensor:{grupo:"Carreiras jurídicas",nome:"Defensor Público",materias:["constitucional","administrativo","civil","processo-civil","penal","processo-penal","eca","consumidor","humanos","especial"],extras:{"Defensoria Pública":["Princípios institucionais da Defensoria Pública","Lei Complementar 80/1994"]}},
  procurador:{grupo:"Carreiras jurídicas",nome:"Procurador do Estado ou do Município",materias:["constitucional","administrativo","tributario","financeiro","civil","processo-civil","empresarial","trabalho","processo-trabalho","ambiental","previdenciario"],extras:{"Legislação do ente":["Constituição do Estado ou Lei Orgânica do Município","Estatuto dos servidores do ente"]}},
  agu:{grupo:"Carreiras jurídicas",nome:"Advocacia-Geral da União",materias:["constitucional","administrativo","tributario","financeiro","civil","processo-civil","empresarial","trabalho","processo-trabalho","previdenciario","ambiental","internacional","penal","processo-penal"],extras:{"Advocacia pública":["Lei Complementar 73/1993"]}},
  cartorio:{grupo:"Carreiras jurídicas",nome:"Cartórios (Notários e Registradores)",materias:["constitucional","administrativo","civil","processo-civil","empresarial","tributario","penal"],extras:{"Registros públicos":["Lei 6.015/1973 (Registros Públicos)","Lei 8.935/1994 (Notários e Registradores)","Lei 9.492/1997 (Protesto)"]}},
  analista:{grupo:"Tribunais e administração",nome:"Analista Judiciário (Área Judiciária)",materias:["portugues","constitucional","administrativo","civil","processo-civil","penal","processo-penal","humanos"],extras:{"Legislação do servidor":["Lei 8.112/1990 (regime jurídico dos servidores)","Lei 9.784/1999 (processo administrativo federal)"]}},
  tecnico:{grupo:"Tribunais e administração",nome:"Técnico Judiciário",materias:["portugues","constitucional","administrativo","processo-civil","processo-penal"],extras:{"Conhecimentos gerais":["Lei 8.112/1990 (regime jurídico dos servidores)"].concat(INFO_RL)}},
  inss:{grupo:"Tribunais e administração",nome:"Técnico do Seguro Social (INSS)",materias:["portugues","previdenciario","constitucional","administrativo"],extras:{"Conhecimentos gerais":["Ética no serviço público"].concat(INFO_RL)}},
  fiscal:{grupo:"Área fiscal",nome:"Auditor Fiscal",materias:["portugues","tributario","constitucional","administrativo","financeiro","empresarial","civil"],extras:{"Conhecimentos específicos":["Contabilidade geral","Auditoria","Raciocínio lógico"]}},
  oab:{grupo:"OAB",nome:"Exame da OAB (1ª fase)",materias:["etica","constitucional","humanos","internacional","tributario","financeiro","administrativo","ambiental","civil","eca","consumidor","empresarial","processo-civil","penal","processo-penal","trabalho","processo-trabalho","previdenciario","eleitoral"],extras:{"Filosofia do Direito":["Correntes do pensamento jurídico","Justiça e direito"]}},
  importado:{grupo:"Monte o seu",nome:"Meu edital importado",desc:"Confira os tópicos que você importou em Plano de estudos."},
  personalizado:{grupo:"Monte o seu",nome:"Monte o seu edital",materias:[],extras:{}}
};
for(const e of Object.values(EDITAIS))e.desc ||= e.grupo==="Monte o seu"?"Escolha abaixo as matérias que caem na sua prova.":"Modelo com as matérias que costumam aparecer nos editais de "+e.nome+".";
const chaveExtra=(m,t)=>"x-"+semAcento(m+"-"+t).replace(/[^a-z0-9]+/g,"-");
// Importação local. Só os nomes e tópicos confirmados entram no progresso.
const normalEdital=s=>semAcento(s).replace(/[^a-z0-9]+/g," ").trim();
const aliasesEdital=new Map(MATS.map(m=>[normalEdital(m.nome),m.nome]));
for(const [alias,nome] of Object.entries({
  "direito processual penal":"Processo Penal","direito processual civil":"Processo Civil",
  "direito processual do trabalho":"Processo do Trabalho","portugues":"Língua Portuguesa",
  "eca":"Estatuto da Criança e do Adolescente","legislacao penal especial":"Legislação Especial"
}))aliasesEdital.set(alias,nome);
for(const nome of ["Informática","Raciocínio Lógico","Matemática","Atualidades","Contabilidade","Medicina Legal","Criminologia","Legislação Institucional","Língua Inglesa","Conhecimentos Gerais","Conhecimentos Específicos"])aliasesEdital.set(normalEdital(nome),nome);

function extrairPrograma(texto){
  const partes=[];
  let grupo=null;
  const semNumero=s=>s.replace(/^\s*(?:(?:\d+(?:\.\d+)*|[IVXLCDM]+)[.)\s:–—-]+|[•●▪–—-]+)\s*/,"").trim();
  for(let linha of texto.split(/\r?\n/)){
    linha=semNumero(linha.replace(/\s+/g," "));
    if(!linha||/^\d+$/.test(linha))continue;
    const cab=linha.split(/:|\s[–—-]\s|\s+(?=\d+[.)]?\s)/,1)[0].trim();
    const chave=normalEdital(cab);
    if(/^(?:anexo|cronograma|das inscricoes|dos recursos|disposicoes finais|das disposicoes finais)\b/.test(chave)){grupo=null;continue;}
    if(/^(?:conteudo programatico|conteudos programaticos|programa das provas)/.test(chave)){grupo=null;continue;}
    const materia=aliasesEdital.get(chave);
    const outro=cab.length>=3&&cab.length<72&&(/[A-ZÁ-Ú]{3}/.test(cab)&&cab===cab.toUpperCase()||linha[cab.length]===":"&&!grupo);
    if(materia||outro){
      grupo={nome:materia||cab,linhas:[]};partes.push(grupo);
      linha=linha.slice(cab.length).replace(/^[\s:–—-]+/,"");
    }
    if(grupo&&linha)grupo.linhas.push(linha);
  }
  return partes.flatMap(g=>{
    const topicos=g.linhas.join("\n").split(/;|\n|\s+(?=\d+(?:\.\d+)*[.)]?\s+[A-ZÁÉÍÓÚÇ])/).map(semNumero).filter(Boolean);
    return (topicos.length?topicos:[g.nome]).map(t=>g.nome+" | "+t);
  }).join("\n");
}
function lerLinhas(valor){
  const grupos=new Map();
  for(const [i,linha] of valor.split("\n").entries()){
    if(!linha.trim())continue;
    const [nome,t,...resto]=linha.split("|").map(v=>v.trim());
    if(!nome||!t||resto.length||nome.length>120||t.length>600)throw Error("Confira a linha "+(i+1)+". Use Matéria | Tópico, com até 120 caracteres na matéria e 600 no tópico.");
    const materia=aliasesEdital.get(normalEdital(nome))||nome;
    if(!grupos.has(materia))grupos.set(materia,new Set());
    grupos.get(materia).add(t);
  }
  if(!grupos.size)throw Error("Inclua pelo menos uma matéria e um tópico.");
  const lista=Array.from(grupos,([nome,itens])=>({nome,itens:[...itens]}));
  if(lista.reduce((n,b)=>n+b.itens.length,0)>800)throw Error("Selecione somente o programa do cargo desejado, com até 800 tópicos.");
  return lista;
}
function blocosImportados(){
  return (st.programa||[]).map(({nome,itens})=>{
    const m=MATS.find(x=>x.nome===nome);
    return {nome,itens:itens.map(t=>{
      const topico=m?.topicos.find(x=>normalEdital(x.titulo)===normalEdital(t));
      const k=topico?.id||"imp-"+encodeURIComponent(JSON.stringify([nome,t]));
      return {k,t,topico,m,materia:nome};
    })};
  });
}
function caixaImportacao(){
  const anterior=(st.programa||[]).flatMap(g=>g.itens.map(t=>g.nome+" | "+t)).join("\n");
  return `<details class="ficha importar" id="importar"><summary><b>Enviar meu edital</b><small>PDF, TXT ou texto do conteúdo programático</small></summary>
    <p>O arquivo é lido neste navegador. Para editais com vários cargos, use as páginas do seu cargo.</p>
    ${st.plano?'<p><b>Ao gerar um novo plano, você substituirá o atual.</b> O progresso dos tópicos iguais é mantido.</p>':""}
    <label>1. Escolha o arquivo (até 20 MB)<input id="arquivoPlano" type="file" accept=".pdf,.txt,application/pdf,text/plain"></label>
    <div class="paginas" hidden><label>Da página<input id="pagInicio" type="number" min="1" value="1"></label><label>Até a página<input id="pagFim" type="number" min="1"></label>
    <button id="lerPdf" class="btn" type="button">Ler páginas</button></div>
    <label>2. Revise ou cole o conteúdo programático<textarea id="programa" rows="6" placeholder="Direito Penal: 1. Dolo e culpa; 2. Erro de tipo"></textarea></label>
    <button class="btn" type="button" id="identificar">Identificar matérias e tópicos</button>
    <p id="retorno" role="status"></p>
    <label>3. Confira a lista e edite o que precisar<textarea rows="7" id="listaPrograma" placeholder="Direito Penal | Dolo e culpa">${esc(anterior)}</textarea></label>
    <small>Uma linha por tópico no formato Matéria | Tópico. Exclua cabeçalhos, instruções e itens de outros cargos. Você pode adicionar matérias que ainda não têm aulas.</small>
    <button class="ir" type="button" id="usarPrograma">Usar no plano de estudos →</button>
    <p id="confirmarPrograma" role="status"></p>
    </details>`;
}
function ligarImportacao(f){
  const caixa=$("#importar"), entrada=$("#arquivoPlano"), texto=$("#programa"), lista=$("#listaPrograma");
  const aviso=$("#retorno"), resumo=$("#confirmarPrograma"), concurso=$("#concurso");
  if(!caixa)return;
  const ajuste=f.closest("details"), pdfBotao=$("#lerPdf");
  let pdf,versao=0;
  if(lista.value)contar();
  function abrir(){
    if(ajuste)ajuste.open=true;
    concurso.value="importado";
  }
  function contar(){
    try{
      const g=lerLinhas(lista.value);
      resumo.textContent=g.length+" matéria(s) · "+g.reduce((n,b)=>n+b.itens.length,0)+" tópico(s). Só a lista confirmada será salva ao gerar o plano.";
      return true;
    }catch(e){resumo.textContent=e.message;return false;}
  }
  function analisar(){
    const resultado=extrairPrograma(texto.value);
    if(!resultado){lista.value="";resumo.textContent="";aviso.textContent="Não reconheci as matérias. Confira o trecho ou preencha a lista manualmente.";return;}
    lista.value=resultado;abrir();contar();
    aviso.textContent="Confira a divisão sugerida abaixo antes de gerar o plano.";
  }
  $("#identificar").onclick=analisar;
  lista.oninput=()=>{abrir();contar();};
  $("#usarPrograma").onclick=()=>{
    if(!contar())return;
    abrir();f.scrollIntoView({block:"center"});$("#pProva").focus({preventScroll:true});
  };
  concurso.onchange=()=>{if(concurso.value==="importado"){caixa.open=true;caixa.scrollIntoView();}};
  entrada.onchange=async()=>{
    const arquivo=entrada.files[0],atual=++versao;
    $(".paginas").hidden=true;
    pdf?.destroy();pdf=null;
    if(!arquivo)return;
    if(arquivo.size>20*1024*1024){aviso.textContent="Arquivo acima de 20 MB. Cole apenas o conteúdo programático.";return;}
    texto.value=lista.value=resumo.textContent="";
    aviso.textContent="Lendo arquivo…";
    try{
      if(/\.txt$/i.test(arquivo.name)){
        const txt=await arquivo.text();if(atual!==versao)return;
        texto.value=txt;analisar();return;
      }
      if(!/\.pdf$/i.test(arquivo.name)){aviso.textContent="Use PDF ou TXT.";return;}
      const url="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/";
      const lib=await import(url+"pdf.min.mjs");
      lib.GlobalWorkerOptions.workerSrc=url+"pdf.worker.min.mjs";
      const doc=await lib.getDocument({data:await arquivo.arrayBuffer(),isEvalSupported:false}).promise;
      if(atual!==versao){doc.destroy();return;}
      pdf=doc;$(".paginas").hidden=false;
      $("#pagInicio").value=1;$("#pagFim").value=pdf.numPages;
      aviso.textContent=pdf.numPages+" página(s). Selecione o intervalo e clique em Ler páginas.";
      pdfBotao.disabled=false;
    }catch{if(atual===versao)aviso.textContent="Não foi possível abrir o arquivo. Use um PDF sem senha ou cole o conteúdo abaixo.";}
  };
  pdfBotao.onclick=async()=>{
    const a=Number($("#pagInicio").value),b=Number($("#pagFim").value),atual=versao;
    if(!pdf||!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>pdf.numPages||b-a>=100){
      aviso.textContent="Escolha um intervalo válido de até 100 páginas.";return;
    }
    pdfBotao.disabled=true;
    try{
      let txt="";
      for(let n=a;n<=b;n++){
        if(atual!==versao||!caixa.isConnected)return;
        aviso.textContent="Lendo página "+n+" de "+b+"…";
        const page=await pdf.getPage(n), data=await page.getTextContent();
        txt+=data.items.map(x=>(x.str||"")+(x.hasEOL?"\n":" ")).join("")+"\n";
        page.cleanup();
      }
      if(atual!==versao)return;
      texto.value=txt.trim();
      if(!texto.value){aviso.textContent="Não há texto selecionável. Para páginas escaneadas, use reconhecimento de texto e cole o resultado.";return;}
      analisar();
    }catch{if(atual===versao)aviso.textContent="Falha ao ler as páginas. Cole o programa manualmente.";}
    finally{if(atual===versao)pdfBotao.disabled=false;}
  };
}

const certames={...window.PCTO26,...window.ALVO_FGV,...window.ALVO_SILVANIA,...window.ALVO_DPDF};
const policias=[
  ["pcmg","PC-MG","Minas Gerais","https://www.policiacivil.mg.gov.br/"],
  ["pcgo","PC-GO","Goiás","https://www.policiacivil.go.gov.br/"]
];
const carreirasPC=[["investigador","Investigação"],["delegado","Delegado"]];
for(const [sigla,nome,estado,url] of policias){
  for(const [modelo,cargo] of carreirasPC){
    certames[sigla+modelo]={nome:nome+" · "+cargo+" (pré-edital)",modelo,url,prova:""};
  }
}
const portal=id=>!certames[id]?"":certames[id].url||"https://conhecimento.fgv.br/concursos/"+id;
// Palavras do edital (já sem acento e pontuação) que ligam um trecho a cada aula. Sem entrada aqui, vale o título da aula.
const AULA_EXPRESSAO={"penal-principios":"legalidade","penal-erro-tipo":"erro de tipo","penal-dolo-culpa":"dolo","administrativo-1":"principios","constitucional-fundamentos":"direitos e garantias","constitucional-1":"direitos e garantias fundamentais|direitos e deveres individuais|direitos individuais","constitucional-2":"organizacao do estado|federacao|estado federal|organizacao politico.administrativa|reparticao de competencias","constitucional-3":"poder executivo|poder legislativo|organizacao dos poderes|poderes do estado","constitucional-4":"controle de constitucionalidade","constitucional-5":"poder constituinte|hermeneutica|teoria (geral )?da constituicao|aplicabilidade|eficacia plena|classificac(ao|oes) das constituicoes","constitucional-6":"ordem social|ordem economica|tributacao e do orcamento","constitucional-7":"remedios|habeas corpus|mandado de seguranca|mandado de injuncao","constitucional-8":"direitos sociais|nacionalidade|direitos politicos|partidos politicos","constitucional-9":"processo legislativo|tribuna(l|is) de contas|fiscalizacao contabil","constitucional-10":"poder judiciario|conselho nacional de justica|\\bcnj\\b|sumulas? vinculantes?","constitucional-11":"funcoes essenciais|ministerio publico|defensoria publica","constitucional-12":"seguranca publica|estado de defesa|estado de sitio|defesa do estado","civil-fundamentos":"pessoas naturais","processo-civil-fundamentos":"normas fundamentais","tributario-fundamentos":"tributos","maria-da-penha-4":"medidas protetivas","maria-da-penha-5":"defensoria","raciocinio-logico-1":"conectivos|proposic","raciocinio-logico-2":"equivalencias|negac","raciocinio-logico-3":"deducao|argument","raciocinio-logico-4":"conjuntos","raciocinio-logico-5":"proporc|porcentagem","raciocinio-logico-6":"sequencial|progress","raciocinio-logico-7":"contagem|probabilidade","raciocinio-logico-8":"juros","raciocinio-logico-9":"estatistica|media",
  "informatica-1":"windows|linux|sistemas? operaciona","informatica-2":"\\bword\\b|\\bexcel\\b|powerpoint|planilha|edicao de textos?|edito(r|res) de textos?|processador de textos?|libreoffice|microsoft (office|365)","informatica-3":"navegador|correio eletronico|\\be mail\\b|internet|intranet","informatica-4":"arquivos|pastas","informatica-5":"seguranca da informacao|virus|codigos maliciosos|malware|phishing|backup","informatica-6":"assinatura (eletronica|digital)|assinatura e certificacao|certificacao digital|certificado digital|processo (administrativo )?eletronico|sistemas eletronicos de processos","informatica-7":"protecao de dados|\\blgpd\\b|13 709",
  "pcto-legislacao-1":"3 461 2019","pcto-legislacao-2":"14 735 2023","pcto-legislacao-3":"4 653 2025"};
// Oficial Investigador da PC-TO: as aulas de cada item do edital já estão definidas nos passos da aba do concurso.
// Blocos de outro cargo com o mesmo texto usam a mesma ligação. Devolve null quando o bloco não é desse edital.
function aulasPcto(nome,partes){
  const ref=window.PCTO26?.pctoinvestigador?.blocos.find(b=>b[0]===nome&&b[1].join(" ")===partes.join(" "));
  const mat=ref&&window.PCTO_CONCURSO?.materias.find(m=>m.bloco===nome);
  if(!mat)return null;
  return partes.map(texto=>{
    const nums=new Set([...texto.matchAll(/(?:^|\s)(\d+)(?:\.\d+)? (?=[A-ZÁÉÍÓÚÂÊÔÃ])/g)].map(x=>+x[1]));
    const ids=mat.passos.slice().sort((a,b)=>a[1][0]-b[1][0]).filter(p=>p[1].some(n=>nums.has(n))).flatMap(p=>p[3]||[]);
    return [...new Set(ids)].map(acha).filter(x=>x?.t.status==="pronto").map(({m,t})=>({m,t}));
  });
}
// Matéria do site com uma aula só (fundamentos): ela abre o primeiro item do bloco, mesmo sem palavra em comum.
function aulaUnica(aulas,itens,usados){
  for(const m of aulas){
    const prontas=m.topicos.filter(t=>t.status==="pronto"), i=itens[0];
    if(!i||prontas.length!==1||usados.has(prontas[0].id))continue;
    usados.add(prontas[0].id);i.relacionadas.push({m,t:prontas[0]});i.topico||=prontas[0];i.m||=m;
  }
}
const cacheAlvo=new Map();
function modulosAlvo(id){
  if(cacheAlvo.has(id))return cacheAlvo.get(id);
  if(certames[id].modelo){
    const grupos=itensEdital(certames[id].modelo).map((b,n)=>{
      const itens=[];
      for(let j=0;j<b.itens.length;j+=4){
        const parte=b.itens.slice(j,j+4);
        const relacionadas=parte.flatMap(i=>i.relacionadas||(i.topico?.status==="pronto"?[{t:i.topico,m:i.m}]:[]));
        itens.push({k:id+"-"+n+"-"+j,t:b.nome+" · Bloco "+(j/4+1),materia:b.nome,
          texto:parte.map(i=>i.t).join(" • "),pre:true,relacionadas,topico:relacionadas[0]?.t,m:relacionadas[0]?.m});
      }
      return {nome:b.nome,itens};
    });
    cacheAlvo.set(id,grupos);
    return grupos;
  }
  const usados=new Set();
  const blocos=certames[id].blocos.map(([nome,partes],b)=>{
    const disciplina=normalEdital(nome).replace("processual","processo");
    const aulas=MATS.filter(m=>{
      const titulo=normalEdital(m.nome);
      return disciplina.includes(titulo)||m.id==="eca"&&disciplina.includes("crianca e")||
        m.id==="financeiro"&&disciplina.includes("tributario e financeiro")||
        m.id==="raciocinio-logico"&&/\b(matematica|raciocinio logico)/.test(disciplina)||
        m.id==="informatica"&&/\binformatica\b/.test(disciplina)||
        m.id==="pcto-legislacao"&&id==="pctodelegado"&&disciplina==="legislacao estadual";
    });
    const porNome=aulas.slice(), prontas=certames[id].sec?aulasPcto(nome,partes):null;
    // Conhecimentos específicos: busca no próprio texto do bloco as disciplinas que o site já cobre.
    if(!aulas.length&&/especific/.test(disciplina)){
      const textoBloco=normalEdital(partes.join(" "));
      aulas.push(...MATS.filter(m=>{const n=normalEdital(m.nome).replace(/^direito /,"");if(/penal/.test(m.id)&&!/direito (processual )?penal|codigo (de processo )?penal/.test(textoBloco))return false;return n.length>4&&new RegExp("\\b"+n+"\\b").test(textoBloco);}));
    }
    if(/especific/.test(disciplina)&&/\binformatica\b/.test(normalEdital(partes.join(" "))))aulas.push(...MATS.filter(m=>m.id==="informatica"&&!aulas.includes(m)));
    const espec=/especific/.test(disciplina), curto=m=>normalEdital(m.nome).replace(/^direito /,"");
    const aulasT=aulas.flatMap(m=>m.topicos.filter(t=>t.status==="pronto").map(t=>({m,t})));
    const itens=partes.map((texto,i)=>{
      const trecho=normalEdital(texto);
      const relacionadas=prontas?prontas[i]:aulasT.filter(({t,m})=>{
        if(espec&&m.id==="informatica"){if(!/\binformatica\b|correio eletronico|redes de computadores|lei geral de protecao de dados/.test(trecho))return false;}
        else if(espec&&!new RegExp("\\b"+curto(m)).test(trecho)&&!(m.id==="administrativo"&&/administracao publica/.test(trecho)))return false;
        const palavras=normalEdital(t.titulo).split(" ").filter(s=>s.length>3&&!["direito","penal","geral","principios","tipo","processo"].includes(s));
        const expressao=AULA_EXPRESSAO[t.id];
        return (m.id==="informatica"||!usados.has(t.id))&&(expressao?new RegExp(expressao).test(trecho):palavras.length&&trecho.includes(palavras[0])&&(palavras.length===1||palavras.slice(1).some(p=>trecho.includes(p))));
      });
      relacionadas.forEach(x=>usados.add(x.t.id));
      return {k:id+(certames[id].sec?"-2026-":"-")+b+"-"+i,t:nome+" · Bloco "+(i+1)+"/"+partes.length,texto,relacionadas,topico:relacionadas[0]?.t,m:relacionadas[0]?.m,materia:nome};
    });
    if(!prontas)aulaUnica(porNome,itens,usados);
    return {nome,itens};
  });
  cacheAlvo.set(id,blocos);
  return blocos;
}
for(const [id,c] of Object.entries(certames)){
  EDITAIS[id]={grupo:"Alvos do momento",nome:c.nome,desc:c.desc?c.desc:c.municipal?`Banca Aroeira · Edital 01/2026 da Prefeitura de Silvânia-GO. Prova objetiva em ${dataBR(c.prova+"T12:00:00")}. Inscrições de 10/02 a 04/03/2027 em aroeira.org.br. Conteúdo do Anexo III dividido em blocos de estudo.`:c.sec?`Cebraspe · Edital nº 1 de 17/12/2026 · Item ${c.sec}.2. Prova prevista para ${dataBR(c.prova+"T12:00:00")}.`:c.modelo?"Trilha preliminar por carreira. Consulte o órgão para confirmar as exigências do cargo.":"Anexo I da FGV dividido em blocos de estudo. Confira retificações na página oficial."};
  c.ids=new Set(modulosAlvo(id).flatMap(b=>b.itens.flatMap(i=>i.relacionadas.map(a=>a.t.id))));
}
function alvoAtual(){return Object.hasOwn(certames,st.alvo)?certames[st.alvo]:null;}
function noAlvo(t){return !alvoAtual()||alvoAtual().ids.has(t.id);}
function materiasAlvo(){
  return alvoAtual()?MATS.map(m=>({...m,topicos:m.topicos.filter(noAlvo)})).filter(m=>m.topicos.length):MATS;
}
function mudarAlvo(id){
  st.alvo=certames[id]?id:null;
  materiaBanco=bancaBanco=difBanco=sitBanco=tipoBanco=filtroApostila=filtroSocial="";posBanco=0;
}

function paginaAlvos(){
  const atual=alvoAtual(), hoje=meiaNoite(Date.now());
  const cartoes=pc=>Object.entries(certames).filter(([,c])=>!c.modelo&&!c.municipal&&!c.outro&&!!c.sec===pc).map(([id,c])=>{
    const dias=Math.round((meiaNoite(c.prova+"T12:00:00")-hoje)/864e5);
    const blocos=modulosAlvo(id);
    return `<article class="ficha alvo"><small>${pc?"Cebraspe":"FGV"} · ${dias>0?dias+" dias até a prova":dias===0?"Prova prevista para hoje":"Data prevista já passou"}</small>
    <h2>${esc(c.nome)}</h2><p>${pc?"Provas objetiva e discursiva":"Prova objetiva"} · ${dataBR(c.prova+"T12:00:00")}</p>
    <details><summary>O que cai · ${blocos.length} áreas</summary>
    ${blocos.map(b=>`<details><summary>${esc(b.nome)}</summary>${b.itens.map(i=>`<p>${esc(i.texto)}</p>`).join("")}</details>`).join("")}</details>
    <p>${c.ids.size} aulas relacionadas disponíveis. Os blocos sem aula continuam no cronograma para estudo com material externo.</p>
    <div class="filtros"><a target="_blank" rel="noopener" href="${portal(id)}">Edital oficial ↗</a>
    <a class="ir" href="#concurso-${id}">Abrir aba do concurso →</a></div></article>`;
  }).join("");
  moldura("alvos",`<h1>Alvos do momento</h1>
  <p class="base">Cada concurso tem uma aba própria com panorama, trilha e cronograma. Abra a dos editais que você vai prestar.</p>
  ${seusConcursos()}
  ${atual?`<section class="ficha"><small>Seu foco atual</small><h3>${esc(atual.nome)}</h3><div class="links"><a href="#meu-edital-cronograma">Cronograma</a><a href="#meu-edital-programa">Conteúdo</a><a href="#questoes">Questões</a><a href="#flashcards">Flashcards</a><button class="btn" id="sairAlvo">Mostrar todas as matérias</button></div></section>`:""}
  <h2>DPDF · Edital publicado</h2>
  <p class="base">Defensoria Pública do Distrito Federal · Instituto ACCESS · Inscrições de 03/12/2026 a 07/01/2027 · Remuneração inicial de R$ 11.514,95. Confira retificações em <a href="https://www.access.org.br" target="_blank" rel="noopener">access.org.br ↗</a>.</p>
  ${Object.entries(certames).filter(([,c])=>c.outro).map(([id,c])=>{const dias=Math.round((meiaNoite(c.prova+"T12:00:00")-hoje)/864e5),blocos=modulosAlvo(id);
    return `<article class="ficha alvo"><small>${esc(c.banca)} · ${dias>0?dias+" dias até a prova":dias===0?"Prova prevista para hoje":"Data prevista já passou"}</small>
    <h2>${esc(c.nome)}</h2><p>Provas objetiva (70 questões) e discursiva · ${dataBR(c.prova+"T12:00:00")} · 3 vagas imediatas e cadastro reserva</p>
    <details><summary>O que cai · ${blocos.length} áreas</summary>
    ${blocos.map(b=>`<details><summary>${esc(b.nome)}</summary>${b.itens.map(i=>`<p>${esc(i.texto)}</p>`).join("")}</details>`).join("")}</details>
    <p>${c.ids.size} aulas relacionadas disponíveis. Os blocos sem aula continuam no cronograma para estudo com material externo.</p>
    <div class="filtros"><a target="_blank" rel="noopener" href="${portal(id)}">Página da banca ↗</a>
    <a class="ir" href="#concurso-${id}">Abrir aba do concurso →</a></div></article>`;}).join("")}
  <h2>PC-TO · Editais publicados</h2>
  <p class="base">Editais nº 1 de 17/12/2026 · Inscrições e pedidos de isenção previstos de 11/01/2027 às 10h até 01/02/2027 às 18h (Brasília). Confira retificações no Cebraspe.</p>
  ${cartoes(true)}
  <h2>PC-MG e PC-GO</h2>
  <p class="base">Pré-edital · As trilhas usam a mesma base por carreira nos dois estados. A data é uma meta sua. Confira cargos, inscrições e matérias no órgão responsável.</p>
  ${policias.map(([sigla,nome,estado,url])=>`<article class="ficha alvo">
    <small>Polícia Civil · ${estado}</small><h2>${nome}</h2>
    ${carreirasPC.map(([modelo,cargo])=>{
      const id=sigla+modelo, areas=modulosAlvo(id);
      return `<details><summary>${cargo} · ${areas.length} áreas</summary>
        ${areas.map(b=>`<details><summary>${esc(b.nome)}</summary>${b.itens.map(i=>`<p>${esc(i.texto)}</p>`).join("")}</details>`).join("")}
        <a class="ir" href="#concurso-${id}">Abrir aba de ${cargo} →</a></details>`;
    }).join("")}
    <a href="${url}" target="_blank" rel="noopener">Portal oficial ↗</a></article>`).join("")}
  <h2>Prefeitura de Silvânia-GO</h2><p class="base">Concurso Público 01/2026 · Banca Aroeira · Inscrições de 10/02 a 04/03/2027 · Provas objetivas em 04/04/2027 (nível superior) e 11/04/2027 (nível médio). Confira retificações em <a href="https://www.aroeira.org.br" target="_blank" rel="noopener">aroeira.org.br ↗</a>.</p>
  <article class="ficha alvo">${Object.keys(certames).filter(id=>certames[id].municipal).map(id=>`<p><a href="#concurso-${id}">${esc(cargoDe(id))} →</a> <small>Prova em ${dataBR(certames[id].prova+"T12:00:00")}</small></p>`).join("")}<small>Analista de Controle Interno inclui auditoria governamental. Fiscal de Serviços Públicos inclui o Código de Posturas e a fiscalização de obras.</small></article>
  <h2>Editais da FGV</h2><p class="base">Seleção conferida em 20/12/2026. As datas são previstas. Confira inscrições e retificações na banca.</p>
  ${cartoes(false)}
  <section class="ficha"><h3>Outro concurso?</h3><p>Envie seu próprio edital: o site cria uma aba para ele, com panorama, trilha e cronograma.</p><a href="#adicionar-edital">Adicionar meu edital →</a> · <a href="#meu-edital-cronograma">Modelos por carreira →</a></section>`);
  document.querySelectorAll("[data-foco]").forEach(a=>a.onclick=()=>{st.foco=st.edital=a.dataset.foco;salvar();});
  if($("#sairAlvo"))$("#sairAlvo").onclick=()=>{mudarAlvo(null);salvar();paginaAlvos();};
}
// ---------- Aba própria de cada concurso: panorama, trilha do conhecimento e cronograma ----------
// Rotas: #concurso-<id>, #concurso-<id>-trilha, #concurso-<id>-cronograma e #adicionar-edital.
// Vale para os editais de Alvos e para os editais enviados pelo estudante (ids "meu-...").
const BASE_ABA=["portugues","constitucional","administrativo"];
function editalProprio(id){return (st.meusEditais||[]).find(e=>e.id===id);}
function registraMeus(){
  for(const e of st.meusEditais||[])EDITAIS[e.id]={grupo:"Meus editais",nome:e.orgao+" · "+e.cargo,desc:"Edital enviado por você"+(e.banca?", banca "+e.banca:"")+".",meu:true};
}
function blocosProprios(id){
  const e=editalProprio(id); if(!e)return [];
  return e.programa.map(({nome,itens})=>{
    const disc=normalEdital(nome).replace("processual","processo");
    const aulas=MATS.filter(m=>{const t=normalEdital(m.nome);return disc.includes(t)||(disc.length>5&&t.includes(disc))||
      m.id==="raciocinio-logico"&&/\b(matematica|raciocinio logico)/.test(disc)||m.id==="informatica"&&/informatica/.test(disc);});
    const aulasT=aulas.flatMap(m=>m.topicos.filter(t=>t.status==="pronto").map(t=>({m,t}))), usados=new Set();
    const lista=itens.map(t=>{
      const tr=normalEdital(t);
      const relacionadas=aulasT.filter(({t:tp})=>{
        if(usados.has(tp.id))return false;
        if(AULA_EXPRESSAO[tp.id]&&new RegExp(AULA_EXPRESSAO[tp.id]).test(tr))return true;
        const p=normalEdital(tp.titulo).split(" ").filter(s=>s.length>3&&!["direito","penal","geral","principios","tipo","processo","nocoes","basicas"].includes(s));
        return p.length&&tr.includes(p[0])&&(p.length===1||p.slice(1).some(x=>tr.includes(x)));
      });
      relacionadas.forEach(x=>usados.add(x.t.id));
      return {k:"imp-"+encodeURIComponent(JSON.stringify([nome,t])),t,texto:t,relacionadas,topico:relacionadas[0]?.t,m:relacionadas[0]?.m,materia:nome};
    });
    aulaUnica(aulas,lista,usados);
    return {nome,itens:lista};
  });
}
const provaDe=id=>certames[id]?.prova||editalProprio(id)?.prova||(st.plano?.concurso===id?st.plano.prova:"");
const bancaDe=id=>certames[id]?.banca||(certames[id]?.sec?"Cebraspe":certames[id]?.municipal?"Aroeira":certames[id]&&!certames[id].modelo&&!certames[id].outro?"FGV":"")||editalProprio(id)?.banca||"";
function chaveMat(nome){
  const n=normalEdital(nome).replace("processual","processo").replace(/^(nocoes|conhecimentos) (basicas |basicos |gerais )?(de |do |da |dos |das |em |sobre )?/,"");
  const m=MATS.find(m=>{const t=normalEdital(m.nome).replace(/^nocoes de /,"");return n===t||(t.length>5&&n.includes(t));});
  if(m)return m.id;
  if(/portugu/.test(n))return "portugues";
  if(/racioc|matemat/.test(n))return "raciocinio-logico";
  return n;
}
// Blocos genéricos ("Conhecimentos específicos") recebem a matéria que domina os itens, quando há uma.
function chaveBloco(b){
  const k=chaveMat(b.nome);
  if(!/especific/.test(k))return {k,nome:b.nome};
  const txt=b.itens.map(i=>normalEdital(i.texto||i.t));
  let melhor=null;
  for(const m of MATS.filter(m=>/^Direito /.test(m.nome))){const w=normalEdital(m.nome).replace(/^(direito|nocoes de|legislacao)\s+/,"").split(" ")[0];if(w.length<5)continue;
    const n=txt.filter(t=>t.includes(w.slice(0,-1))).length;if(!melhor||n>melhor.n)melhor={m,n};}
  return melhor&&melhor.n>=Math.max(2,txt.length*0.4)?{k:melhor.m.id,nome:b.nome+" · "+melhor.m.nome}:{k,nome:b.nome};
}
// Monta panorama e trilha de um concurso a partir do conteúdo programático.
function modeloAba(id){
  const blocos=itensEdital(id).filter(b=>b.itens.length);
  const outros=(st.concursos||[]).filter(o=>o!==id&&EDITAIS[o]).map(o=>({id:o,ks:new Set(itensEdital(o).map(b=>chaveBloco(b).k))}));
  const total=blocos.reduce((n,b)=>n+b.itens.length,0)||1;
  const mats=blocos.map(b=>{
    const {k,nome}=chaveBloco(b), itens=b.itens;
    const comAula=itens.filter(i=>materiaisItem(i).length).length, feitos=itens.filter(i=>st.estudado[i.k]).length;
    return {k,nome,itens,peso:itens.length/total,comAula,feitos,base:BASE_ABA.includes(k),comum:outros.filter(o=>o.ks.has(k)).map(o=>o.id)};
  });
  const ordem=mats.slice().sort((a,b)=>(b.base-a.base)||(b.comum.length-a.comum.length)||(b.peso-a.peso));
  // Cada passo junta itens de uma matéria até cerca de 3 horas de estudo.
  const horasItem=i=>String(i.texto||i.t).length>160?2:1.25;
  const fatias=m=>{const out=[];let cur=[],h=0;for(const i of m.itens){cur.push(i);h+=horasItem(i);if(h>=3){out.push({mat:m,itens:cur,h});cur=[];h=0;}}if(cur.length)out.push({mat:m,itens:cur,h:Math.max(h,1.5)});return out;};
  const filas=new Map(ordem.map(m=>[m.k+m.nome,fatias(m)]));
  const rodizio=lista=>{const qs=lista.map(m=>filas.get(m.k+m.nome)).filter(q=>q.length), out=[];while(qs.some(q=>q.length))for(const q of qs)if(q.length)out.push(q.shift());return out;};
  let acum=0;const nucleo=ordem.filter(m=>{const dentro=acum<0.6||m.base;acum+=m.peso;return dentro;});
  const fases=[
    {nome:"Fase 1 · Fundamentos",por:"Um primeiro passo em cada matéria, começando pelas que servem de base para as outras e pelas que caem também nos seus outros concursos. Assim você enxerga o edital inteiro cedo e evita deixar matéria sem ver.",passos:ordem.map(m=>filas.get(m.k+m.nome).shift()).filter(Boolean)},
    {nome:"Fase 2 · Núcleo do edital",por:"As matérias que concentram a maior parte do conteúdo, em rodízio, para não passar dias seguidos na mesma.",passos:rodizio(nucleo)},
    {nome:"Fase 3 · Complementares",por:"O restante do conteúdo, também em rodízio.",passos:rodizio(ordem)}
  ].filter(f=>f.passos.length);
  const b=bancaDe(id);
  fases.push({nome:"Fase 4 · Reta final",por:"Nas últimas semanas, o foco sai da teoria nova e vai para revisão e treino.",final:true,passos:[
    {k:"fim-"+id+"-1",titulo:"Revisão geral",txt:"Releia os mapas mentais e os quadros de revisão das apostilas e refaça as questões do caderno de erros.",links:[["#erros","Caderno de erros"],["#revisar","Revisões do dia"]],h:6},
    {k:"fim-"+id+"-2",titulo:"Questões"+(b?" no estilo "+b:""),txt:"Resolva blocos de questões cronometrados, matéria por matéria, começando pelas de maior peso.",links:[["#questoes","Banco de questões"],["#flashcards","Flashcards"]],h:6},
    {k:"fim-"+id+"-3",titulo:"Simulado completo e lei seca",txt:"Faça pelo menos um simulado no tempo da prova e leia a lei seca dos artigos mais cobrados.",links:[["#legislacao","Legislação explicada"]],h:6}]});
  let n=0;
  for(const f of fases)for(const p of f.passos){p.n=++n;if(!f.final)p.k=p.itens.map(i=>i.k);}
  return {blocos,mats,ordem,fases,passos:fases.flatMap(f=>f.passos),total};
}
const passoFeito=p=>Array.isArray(p.k)?p.k.every(k=>st.estudado[k]):!!st.estudado[p.k];
function cronogramaAba(id,M){
  const cfg=(st.cfgAba||={})[id]||{horas:3,dias:[1,2,3,4,5,6]};
  const prova=provaDe(id)||cfg.meta||"";
  const hoje=meiaNoite(Date.now()), fim=prova?meiaNoite(prova+"T12:00:00"):null;
  if(!fim||fim<=hoje)return {cfg,prova,semanas:[],sobra:[],semData:true};
  const dias=[];for(let d=new Date(hoje);d<fim;d.setDate(d.getDate()+1))if(cfg.dias.includes(d.getDay()))dias.push(new Date(d));
  const nReta=Math.min(21,Math.max(3,Math.round(dias.length*0.15)));
  const pend=M.passos.filter(p=>!passoFeito(p)), teoria=pend.filter(p=>p.itens), fins=pend.filter(p=>!p.itens);
  const plano=[];let fila=teoria.slice(),resto=fila.length?fila[0].h:0;
  dias.forEach((d,ix)=>{
    const reta=ix>=dias.length-nReta, dia={d,reta,passos:[]};
    let cap=cfg.horas;
    if(!reta)while(cap>0&&fila.length){const p=fila[0];if(!dia.passos.includes(p))dia.passos.push(p);const usa=Math.min(cap,resto);cap-=usa;resto-=usa;if(resto<=0.01){fila.shift();resto=fila.length?fila[0].h:0;}}
    plano.push(dia);
  });
  const semanas=[];
  for(const dia of plano){const ini=new Date(dia.d);ini.setDate(ini.getDate()-((ini.getDay()+6)%7));const k=ini.getTime();
    let s=semanas.find(x=>x.k===k);if(!s)semanas.push(s={k,ini,dias:0,passos:[],reta:false});s.dias++;s.reta||=dia.reta;dia.passos.forEach(p=>{if(!s.passos.includes(p))s.passos.push(p);});}
  return {cfg,prova,semanas,sobra:fila,fins,nReta,nDias:dias.length};
}
function abaConcurso(rota){
  registraMeus();
  let sub="",id=rota.slice(9);
  const m=id.match(/-(trilha|cronograma)$/);if(m){sub=m[1];id=id.slice(0,-m[0].length);}
  if(!EDITAIS[id]){location.replace("#alvos");return;}
  const lista=st.concursos||=[];if(!lista.includes(id)){lista.push(id);salvar();}
  const M=modeloAba(id), prova=provaDe(id), banca=bancaDe(id), hoje=meiaNoite(Date.now());
  const faltam=prova?Math.round((meiaNoite(prova+"T12:00:00")-hoje)/864e5):null;
  const feitos=M.passos.filter(passoFeito).length, prox=M.passos.find(p=>!passoFeito(p)), pct=Math.round(100*feitos/(M.passos.length||1));
  const R="concurso-"+id, abas=[["","Panorama"],["trilha","Trilha do conhecimento"],["cronograma","Cronograma"]];
  const nomeMat=mt=>esc(mt.nome);
  const itemHtml=i=>{const mats=materiaisItem(i);return `<li><span>${esc(rotuloItem(i))}</span>${trechoEdital(i)}${mats.length?`<span class="abaLinks">${mats.map(t=>`<a href="#post-${t.id}">${esc(t.titulo)}</a>${nQ(t)?`<a href="#praticar-${t.id}">${nQ(t)} questões</a>`:""}`).join("")}</span>`:`<small class="semMat">Ainda sem aula no site: estude pela lei seca e por material externo.</small>`}</li>`;};
  const passoHtml=(p,aberto)=>{const ok=passoFeito(p);
    return `<details class="ficha passoAba ${ok?"ok":""} ${p===prox?"atual":""}" ${aberto?"open":""}><summary><i>${ok?"✓":p.n}</i><span><b>${p.itens?nomeMat(p.mat):esc(p.titulo)}</b><small>${p.itens&&p.mat.comum.length?"Matéria comum · ":""}${p.itens?`${p.itens.length} ${p.itens.length>1?"itens":"item"} do edital · cerca de ${fmtH(p.h*60)}`:"Reta final"}${p===prox?" · próximo passo":""}</small></span></summary>
    ${p.itens?`<ul class="itensAba">${p.itens.map(itemHtml).join("")}</ul>`:`<p>${esc(p.txt)}</p><p class="abaLinks">${p.links.map(([h,t])=>`<a href="${h}">${t}</a>`).join("")}</p>`}
    <label class="pc-ok"><input type="checkbox" data-passo="${p.n}" ${ok?"checked":""}> Concluí este passo</label></details>`;};
  let corpo="";
  if(sub==="trilha"){
    corpo=`<p class="base">A trilha divide o edital em ${M.passos.length} passos. Cada passo é uma sessão de estudo de cerca de 3 horas, com os itens do edital, a aula do site quando houver e as questões. Ao concluir, marque o passo: o progresso vale também para o Meu edital e o cronograma${(st.concursos||[]).length>1?", e os itens equivalentes dos seus outros concursos são marcados juntos":""}.</p>
    ${M.fases.map(f=>`<h2>${esc(f.nome)}</h2><p class="base">${esc(f.por)}</p>${f.passos.map(p=>passoHtml(p,p===prox)).join("")}`).join("")}`;
  }else if(sub==="cronograma"){
    const C=cronogramaAba(id,M);
    const form=`<form id="cfgAba" class="ficha planoForm"><h3>Seu tempo de estudo</h3>
      ${certames[id]?.prova||editalProprio(id)?.prova?"":`<label>Data da prova ou da sua meta <input type="date" id="aMeta" required value="${C.prova||""}" min="${new Date(Date.now()+864e5).toISOString().slice(0,10)}"></label>`}
      <label>Horas por dia <input type="number" id="aHoras" min="1" max="14" step="0.5" value="${C.cfg.horas}"></label>
      <fieldset><legend>Dias de estudo</legend>${DIAS.map((n,i)=>`<label class="dia"><input type="checkbox" value="${i}" ${C.cfg.dias.includes(i)?"checked":""}> ${n}</label>`).join("")}</fieldset>
      <button class="ir">Atualizar cronograma</button></form>`;
    if(C.semData)corpo=`<section class="ficha"><p>Informe a data da prova ou uma meta para o site distribuir a trilha pelas semanas que faltam.</p></section>${form}`;
    else corpo=`<section class="ficha resumoPlano"><div class="placares"><div><strong>${faltam}</strong>dias até a prova</div><div><strong>${C.nDias}</strong>dias de estudo</div><div><strong>${M.passos.length-feitos}</strong>passos pendentes</div></div>
      ${C.sobra.length?`<p class="alerta">Com ${C.cfg.horas} h por dia, ${C.sobra.length} passos da teoria não cabem antes da reta final. Aumente as horas, inclua mais dias ou dê prioridade às fases 1 e 2.</p>`:`<p>A teoria inteira cabe antes da reta final, que ocupa os últimos ${C.nReta} dias de estudo.</p>`}</section>
      ${C.semanas.map((s,ix)=>{const f=new Date(s.ini);f.setDate(f.getDate()+6);return `<details class="ficha semana" ${ix<2?"open":""}><summary><b>Semana ${ix+1} · ${s.ini.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})} a ${f.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}</b><small>${s.dias} dia${s.dias>1?"s":""} de estudo${s.reta?" · reta final":""}</small></summary>
        ${s.passos.length?`<ul class="pc-l">${s.passos.map(p=>`<li><a href="#${R}-trilha">Passo ${p.n} · ${nomeMat(p.mat)}</a> <span>${esc(rotuloItem(p.itens[0]))}${p.itens.length>1?` e mais ${p.itens.length-1}`:""}</span></li>`).join("")}</ul>`:""}
        ${s.reta?`<p class="reta">Reta final: revisão geral, questões${banca?" no estilo "+esc(banca):""} e simulado.</p>`:""}</details>`;}).join("")}
      <section class="ficha"><h3>Quer o plano dia a dia?</h3><p>O cronograma diário divide cada dia em teoria, questões e revisão espaçada.</p><a class="ir" href="#meu-edital-cronograma" id="crDiario">Gerar cronograma diário →</a></section>
      <details class="ficha"><summary><b>Ajustar horas e dias</b></summary>${form}</details>`;
  }else{
    const comum=M.ordem.slice(0,3);
    corpo=`<section class="ficha"><h3>Por onde começar</h3>
      <ol class="comeco">${comum.map(mt=>`<li><b>${nomeMat(mt)}</b> · ${mt.comum.length?`cai também em ${mt.comum.map(o=>esc(orgaoDe(o))).join(" e ")}, então o estudo vale duas vezes`:mt.base?"é base para as outras matérias e costuma ter muitas questões":`concentra ${Math.round(mt.peso*100)}% do conteúdo do edital`}.</li>`).join("")}</ol>
      ${prox?`<a class="ir" href="#${R}-trilha">${feitos?"Continuar":"Começar"} pelo passo ${prox.n} →</a>`:"<p>Você concluiu toda a trilha. Agora é revisar e treinar.</p>"}</section>
    <h2>O que cai · ${M.mats.length} matérias</h2><p class="base">O peso é a parte do conteúdo programático que cada matéria ocupa. Ele dá uma ideia do tamanho, mas confira no edital o número de questões de cada uma.</p>
    <div class="matsAba">${M.ordem.map(mt=>`<article class="ficha ${mt.comum.length?"comum":""}"><b>${nomeMat(mt)}</b>${mt.comum.length?`<span class="tagComum">Comum com ${mt.comum.map(o=>esc(orgaoDe(o))).join(", ")}</span>`:""}<small>${mt.itens.length} ${mt.itens.length>1?"itens":"item"} · peso ${Math.max(1,Math.round(mt.peso*100))}% · ${mt.comAula?`${mt.comAula} com aula no site`:"sem aula no site ainda"}</small>
      <i class="pc-b"><i style="width:${Math.round(100*mt.feitos/mt.itens.length)}%"></i></i><small>${mt.feitos} de ${mt.itens.length} estudados</small></article>`).join("")}</div>
    <section class="ficha"><h3>Como funciona a trilha</h3><p>O site dividiu o edital em <b>${M.passos.length} passos</b>, organizados em fases: primeiro os fundamentos de cada matéria, depois o núcleo do edital, os complementos e, por fim, a reta final. O cronograma distribui esses passos pelas semanas até a prova.</p>
      <div class="links"><a href="#${R}-trilha">Ver a trilha</a><a href="#${R}-cronograma">Ver o cronograma</a>${certames[id]?`<a target="_blank" rel="noopener" href="${portal(id)}">Edital oficial ↗</a>`:""}</div></section>
    ${id==="pctoinvestigador"?`<section class="ficha"><h3>Material próprio da PC-TO</h3><p>Lei seca em PDF, apostilas gratuitas por matéria e redação ficam na aba especial do concurso.</p><a class="ir" href="#concurso-pcto">Abrir a aba PC-TO →</a></section>`:""}
    ${editalProprio(id)?`<section class="ficha"><h3>Edital enviado por você</h3><p>Para trocar o conteúdo, envie o edital de novo. Excluir remove esta aba; o progresso dos itens fica guardado.</p><button class="btn" id="excluirAba">Excluir este concurso</button></section>`:""}`;
  }
  moldura(R,`<div class="foco"><section class="heroAzul heroEdital"><div class="sobre">${esc(orgaoDe(id))}${banca?" · "+esc(banca):""}</div><h1>${esc(cargoDe(id))}</h1>
    <p>${faltam!=null&&faltam>=0?`Faltam <b>${faltam} dia${faltam===1?"":"s"}</b> para a prova, em ${dataBR(prova+"T12:00:00")}.`:"Informe a data da prova na aba Cronograma para ver a contagem regressiva."}</p>
    <div class="heroStats"><div><strong>${M.mats.length}</strong><span>matérias</span></div><div><strong>${M.total}</strong><span>itens do edital</span></div><div><strong>${feitos}<small>/${M.passos.length}</small></strong><span>passos concluídos</span></div><div><strong>${pct}%</strong><span>da trilha</span></div></div>
    <i class="barraHero"><i style="width:${pct}%"></i></i></section>
    <nav aria-label="Abas do concurso">${abas.map(([k,n])=>`<a href="#${R}${k?"-"+k:""}" ${k===sub?'aria-current="page"':""}>${n}</a>`).join("")}</nav>${corpo}</div>`);
  document.querySelectorAll("[data-passo]").forEach(cb=>cb.onchange=()=>{
    const p=M.passos[+cb.dataset.passo-1];st.estudado||={};
    for(const k of Array.isArray(p.k)?p.k:[p.k]){if(cb.checked)st.estudado[k]=Date.now();else delete st.estudado[k];}
    if(p.itens)marcaEquivalentes(id,p,cb.checked);
    salvar();const y=scrollY;abaConcurso(rota);scrollTo(0,y);
  });
  const f=$("#cfgAba");
  if(f)f.onsubmit=e=>{e.preventDefault();
    const dias=[...f.querySelectorAll(".dia input:checked")].map(x=>+x.value), horas=+$("#aHoras").value, meta=$("#aMeta")?.value;
    if(!dias.length||!(horas>=1))return;
    st.cfgAba[id]={horas,dias,meta:meta||st.cfgAba[id]?.meta};salvar();abaConcurso(rota);scrollTo(0,0);};
  if($("#crDiario"))$("#crDiario").onclick=()=>{const c=st.cfgAba?.[id]||{horas:3,dias:[1,2,3,4,5,6]},p=provaDe(id)||c.meta;
    if(p&&new Date(p+"T12:00:00")>new Date()){mudarAlvo(id);st.plano={concurso:id,prova:p,horas:c.horas,dias:c.dias,edital26:true};}st.foco=st.edital=id;salvar();};
  if($("#excluirAba"))$("#excluirAba").onclick=()=>{if(!confirm("Excluir este concurso e a aba dele?"))return;
    st.meusEditais=st.meusEditais.filter(e=>e.id!==id);st.concursos=st.concursos.filter(x=>x!==id);delete EDITAIS[id];
    if(st.plano?.concurso===id)st.plano=null;if(st.foco===id)st.foco=st.edital=null;salvar();location.hash="#alvos";};
}
// Formulário para enviar um edital que não está em Alvos. O arquivo é lido no navegador.
function adicionarEdital(){
  moldura("alvos",`<div class="foco"><section class="heroAzul heroEdital"><div class="sobre">Alvos · novo concurso</div><h1>Adicionar meu edital</h1>
    <p>Informe o concurso e o cargo e envie o conteúdo programático. O site cria uma aba só para esse concurso, com panorama, trilha do conhecimento e cronograma.</p></section>
    <form id="novoEd" class="ficha planoForm">
      <label>1. Órgão ou concurso<input id="nOrgao" required maxlength="80" placeholder="Ex.: Prefeitura de Goiânia"></label>
      <label>2. Cargo<input id="nCargo" required maxlength="100" placeholder="Ex.: Auditor de Tributos"></label>
      <label>3. Banca (opcional)<input id="nBanca" maxlength="40" placeholder="Ex.: FGV"></label>
      <label>4. Data da prova (se já tiver)<input type="date" id="nProva" min="${new Date(Date.now()+864e5).toISOString().slice(0,10)}"></label>
      <label>5. Edital em PDF ou TXT (opcional)<input id="nArq" type="file" accept=".pdf,.txt,application/pdf,text/plain"></label>
      <div class="paginas" hidden><label>Da página<input id="nIni" type="number" min="1" value="1"></label><label>Até a página<input id="nFim" type="number" min="1"></label><button id="nLer" class="btn" type="button">Ler páginas</button></div>
      <label>6. Cole ou revise o conteúdo programático do seu cargo<textarea id="nTexto" rows="7" placeholder="LÍNGUA PORTUGUESA: 1. Compreensão de textos. 2. Ortografia…&#10;DIREITO TRIBUTÁRIO: 1. Sistema Tributário Nacional…"></textarea></label>
      <button class="btn" type="button" id="nIdent">Identificar matérias</button><p id="nAviso" role="status"></p>
      <label>7. Confira a lista (uma linha por item, no formato Matéria | Item)<textarea id="nLista" rows="8" placeholder="Língua Portuguesa | Compreensão de textos"></textarea></label>
      <p id="nResumo" role="status"></p><p class="erro" id="nErro" hidden></p>
      <button class="ir">Criar a aba do concurso →</button></form></div>`);
  const aviso=$("#nAviso"),texto=$("#nTexto"),lista=$("#nLista"),resumo=$("#nResumo");let pdf=null;
  const contar=()=>{try{const g=lerLinhas(lista.value);resumo.textContent=g.length+" matéria(s) e "+g.reduce((n,b)=>n+b.itens.length,0)+" item(ns).";return g;}catch(e){resumo.textContent=lista.value.trim()?e.message:"";return null;}};
  const analisar=()=>{const r=extrairPrograma(texto.value);if(!r){aviso.textContent="Não reconheci as matérias. Deixe o nome de cada matéria em uma linha, em maiúsculas ou seguido de dois-pontos, ou preencha a lista à mão.";return;}lista.value=r;contar();aviso.textContent="Confira a divisão abaixo e apague o que não for do seu cargo.";};
  $("#nIdent").onclick=analisar;lista.oninput=contar;
  $("#nArq").onchange=async()=>{const a=$("#nArq").files[0];$(".paginas").hidden=true;pdf?.destroy();pdf=null;if(!a)return;
    if(a.size>20*1024*1024){aviso.textContent="Arquivo acima de 20 MB. Cole apenas o conteúdo programático.";return;}
    aviso.textContent="Lendo arquivo…";
    try{if(/\.txt$/i.test(a.name)){texto.value=await a.text();analisar();return;}
      const url="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.10.38/",lib=await import(url+"pdf.min.mjs");lib.GlobalWorkerOptions.workerSrc=url+"pdf.worker.min.mjs";
      pdf=await lib.getDocument({data:await a.arrayBuffer(),isEvalSupported:false}).promise;$(".paginas").hidden=false;$("#nFim").value=pdf.numPages;
      aviso.textContent=pdf.numPages+" página(s). Indique as páginas do conteúdo programático do seu cargo e clique em Ler páginas.";
    }catch{aviso.textContent="Não foi possível abrir o arquivo. Use um PDF sem senha ou cole o conteúdo.";}};
  $("#nLer").onclick=async()=>{const a=+$("#nIni").value,b=+$("#nFim").value;
    if(!pdf||a<1||b<a||b>pdf.numPages||b-a>=100){aviso.textContent="Escolha um intervalo válido de até 100 páginas.";return;}
    let txt="";try{for(let n=a;n<=b;n++){aviso.textContent="Lendo página "+n+" de "+b+"…";const pg=await pdf.getPage(n),d=await pg.getTextContent();txt+=d.items.map(x=>(x.str||"")+(x.hasEOL?"\n":" ")).join("")+"\n";}
      texto.value=txt.trim();if(!texto.value){aviso.textContent="Essas páginas não têm texto selecionável. Cole o conteúdo à mão.";return;}analisar();}catch{aviso.textContent="Falha ao ler as páginas. Cole o conteúdo à mão.";}};
  $("#novoEd").onsubmit=e=>{e.preventDefault();const er=$("#nErro");er.hidden=true;
    if(!lista.value.trim()&&texto.value.trim())analisar();
    let programa;try{programa=lerLinhas(lista.value);}catch(x){er.hidden=false;er.textContent=x.message;return;}
    const id="meu-"+Date.now().toString(36);
    (st.meusEditais||=[]).push({id,orgao:$("#nOrgao").value.trim(),cargo:$("#nCargo").value.trim(),banca:$("#nBanca").value.trim(),prova:$("#nProva").value,programa});
    registraMeus();salvar();location.hash="#concurso-"+id;};
}

// Aproveitar matéria comum: ao concluir um passo, marca nos outros concursos acompanhados
// os itens da mesma matéria com o mesmo texto ou com a mesma aula do site.
function marcaEquivalentes(id,p,marcar){
  const k=p.mat.k, textos=new Set(p.itens.map(i=>normalEdital(i.texto||i.t))), aulas=new Set(p.itens.flatMap(i=>materiaisItem(i).map(t=>t.id)));
  for(const o of st.concursos||[]){if(o===id||!EDITAIS[o])continue;
    for(const b of itensEdital(o)){if(chaveBloco(b).k!==k)continue;
      for(const i of b.itens){const igual=textos.has(normalEdital(i.texto||i.t)), mats=materiaisItem(i);
        if(igual||(mats.length&&mats.every(t=>aulas.has(t.id)))){if(marcar)st.estudado[i.k]=st.estudado[i.k]||Date.now();else delete st.estudado[i.k];}}}}
}
// Bloco do topo de Alvos: abas abertas e matérias em comum entre elas.
function seusConcursos(){
  registraMeus();
  const ids=(st.concursos||[]).filter(id=>EDITAIS[id]);
  const comuns=new Map();
  for(const id of ids)for(const b of itensEdital(id)){const {k,nome}=chaveBloco(b);const c=comuns.get(k)||{nome:nome.replace(/^.* · /,""),ids:new Set(),n:0};c.ids.add(id);c.n+=b.itens.length;comuns.set(k,c);}
  const lista=[...comuns.values()].filter(c=>c.ids.size>1).sort((a,b)=>b.ids.size-a.ids.size||b.n-a.n);
  return `<section class="ficha seusConc"><h3>Seus concursos</h3>
    ${ids.length?`<p>Cada concurso tem a própria aba, com panorama, trilha do conhecimento e cronograma.</p><div class="links">${ids.map(id=>`<a href="#concurso-${id}">${esc(orgaoDe(id))} · ${esc(cargoDe(id))}</a>`).join("")}</div>`
      :`<p>Abra a aba de um concurso para ver o panorama do edital, por onde começar, a trilha do conhecimento e o cronograma. Você pode acompanhar mais de um.</p>`}
    <div class="links"><a href="#adicionar-edital">+ Adicionar meu edital</a></div></section>
  ${lista.length?`<section class="ficha"><h3>Aproveite as matérias em comum</h3><p>${lista.length} matéria${lista.length>1?"s caem":" cai"} em mais de um dos seus concursos. Estude primeiro estas: ao concluir um passo numa aba, os itens equivalentes das outras abas são marcados juntos.</p>
    <ul class="pc-l">${lista.map(c=>`<li><b>${esc(c.nome)}</b> <span>${[...c.ids].map(id=>esc(orgaoDe(id))+" ("+esc(cargoDe(id))+")").join(" · ")}</span></li>`).join("")}</ul></section>`
    :ids.length===1?`<section class="ficha"><h3>Vai prestar mais de um concurso?</h3><p>Abra a aba de outro edital abaixo. O site mostra aqui as matérias em comum e marca o estudo nos dois.</p></section>`:""}`;
}
function linksAlvo(i){
  return `<details class="trecho"><summary>${i.pre?"Temas sugeridos":"Conteúdo do edital"}</summary><p>${esc(i.texto)}</p></details>
  ${i.relacionadas.map(({t})=>`<div class="links"><a href="#apostila-${t.id}">${esc(t.titulo)}</a>${nQ(t)?`<a href="#praticar-${t.id}">Questões →</a>`:""}</div>`).join("")||'<small>Estude este bloco com material externo.</small>'}`;
}

function itensEdital(id){
  if(Object.hasOwn(certames,id))return modulosAlvo(id);
  if(id==="importado")return blocosImportados();
  if(id.startsWith("meu-"))return blocosProprios(id);
  const ed=EDITAIS[id]; if(!ed)return [];
  const lista=id==="personalizado"?(st.editalMaterias||[]):ed.materias;
  const blocos=lista.map(mid=>MATS.find(m=>m.id===mid)).filter(Boolean).map(m=>({nome:m.nome,id:m.id,itens:m.topicos.map(t=>({k:t.id,t:t.titulo,topico:t,m}))}));
  for(const [nome,lista] of Object.entries(ed.extras||{}))blocos.push({nome,id:chaveExtra(nome,""),itens:lista.map(t=>{const m=MATS.find(m=>m.id===EXTRA_MATERIA[t]), relacionadas=m?m.topicos.filter(x=>x.status==="pronto").map(x=>({m,t:x})):[];return {k:chaveExtra(nome,t),t,topico:relacionadas[0]?.t||null,m,relacionadas};})});
  return blocos;
}
function progressoEdital(blocos){
  const itens=blocos.flatMap(b=>b.itens), n=itens.length||1;
  const est=itens.filter(i=>st.estudado[i.k]).length, rev=itens.filter(i=>st.revisado?.[i.k]).length;
  return {n:itens.length,est,rev,pe:Math.round(100*est/n),pr:Math.round(100*rev/n)};
}
function seletorConcurso(atual){
  const grupos=[...new Set(Object.values(EDITAIS).map(e=>e.grupo))];
  return `<select id="concurso" aria-label="Concurso">${EDITAIS[atual]?"":'<option value="" selected disabled>Escolha o concurso…</option>'}${grupos.map(g=>`<optgroup label="${esc(g)}">${Object.entries(EDITAIS).filter(([,e])=>e.grupo===g).map(([k,e])=>`<option value="${k}" ${k===atual?"selected":""}>${esc(e.nome)}</option>`).join("")}</optgroup>`).join("")}</select>`;
}
function linksItem(i){
  if(i.texto)return linksAlvo(i);
  const t=i.topico; if(!t)return `<small class="semMat">Sem material no site ainda</small>`;
  const nq=nQ(t)||0;
  return `<span class="linksItem">${t.status==="pronto"?`<a href="#apostila-${t.id}">Apostila</a>`:`<small class="semMat">Apostila em preparação</small>`}${nq?`<a href="#praticar-${t.id}">${nq} questões</a>`:""}</span>`;
}
// O caderno pessoal é local e nunca faz parte das publicações da comunidade.
const temFoco=()=>!!(EDITAIS[st.foco]||EDITAIS[st.plano?.concurso]||EDITAIS[st.edital]);
const destinoFoco=()=>EDITAIS[st.foco]?st.foco:EDITAIS[st.plano?.concurso]?st.plano.concurso:EDITAIS[st.edital]?st.edital:"delegado";
const chaveFoco=id=>LS+":foco:"+id;
function lerFoco(id){
  try{return JSON.parse(localStorage.getItem(chaveFoco(id)))||{};}catch{return {};}
}
function guardarFoco(id,dados){
  try{localStorage.setItem(chaveFoco(id),JSON.stringify(dados));return true;}
  catch{alert("Não foi possível salvar neste navegador. Copie seu texto antes de sair.");return false;}
}
function botaoApostila(t,id){
  const dados=lerFoco(id);
  const livros=dados.livros ||= [];
  const nome=livros.includes(t.id)?"Remover dos salvos":"Salvar apostila";
  return `<button class="btn" data-livro="${t.id}" aria-pressed="${livros.includes(t.id)}">${nome}</button>`;
}
function ligarLivros(id,atualizar){
  document.querySelectorAll("[data-livro]").forEach(b=>b.onclick=()=>{
    const dados=lerFoco(id),livros=new Set(dados.livros||[]),k=b.dataset.livro;
    if(livros.has(k))livros.delete(k);else livros.add(k);
    dados.livros=[...livros];
    if(guardarFoco(id,dados)){
      b.setAttribute("aria-pressed",String(livros.has(k)));
      b.textContent=livros.has(k)?"Remover dos salvos":"Salvar apostila";
      atualizar?.();
    }
  });
}
const prefixoGrupo="Grupo de estudos · ";
function fichaGrupo(id){
  const grupos=lerFoco(id).grupos||[];
  return `<section class="ficha"><h3>Estude com amigos</h3>
    <p>Combine uma sessão sem publicar no site. Só o convite escrito abaixo e o link do material serão compartilhados.</p>
    <label>Mensagem do convite<textarea id="sessaoAmigos" rows="3" maxlength="700">Vamos estudar ${esc(EDITAIS[id].nome)} juntos? Que tal resolver cinco questões e comparar as respostas?</textarea></label>
    <label>Material do encontro<select id="pauta"><option value="desafio-${new Date().toISOString().slice(0,10).replaceAll("-","")}">Desafio do dia</option>
    ${(lerFoco(id).livros||[]).map(k=>acha(k)).filter(Boolean).map(({t})=>`<option value="apostila-${t.id}">${esc(t.titulo)}</option>`).join("")}</select></label>
    <button class="ir" id="encontro">Compartilhar convite ↗</button></section>
    <section class="ficha"><h3>Grupos públicos</h3>
    ${grupos.map(g=>`<p><a href="#grupo-${esc(g.id)}">${esc(g.nome)} →</a></p>`).join("")}
    <p>O nome, a pauta e as mensagens ficam visíveis a todos na Comunidade. Qualquer pessoa com conta pode participar. Seus textos pessoais ficam fora do grupo.</p>
    ${meuId?`<label>Nome do grupo<input id="nomeGrupo" maxlength="70" placeholder="Ex. Turma de Penal"></label>
    <label>Pauta inicial<textarea id="metaGrupo" maxlength="800" rows="3" placeholder="O que vamos estudar nesta semana?"></textarea></label>
    <button id="novoGrupo" class="ir">Publicar grupo na Comunidade</button><p role="status" id="statusGrupo"></p>`:'<a href="#entrar">Entre para criar um grupo público →</a>'}</section>`;
}
function ligarGrupos(id){
  $("#encontro").onclick=()=>enviarEstudo($("#sessaoAmigos").value.trim(),linkEstudo($("#pauta").value));
  if(!$("#novoGrupo"))return;
  $("#novoGrupo").onclick=async ev=>{
    const nome=$("#nomeGrupo").value.trim(), meta=$("#metaGrupo").value.trim(),msg=$("#statusGrupo"),btn=ev.currentTarget;
    if(!nome||!meta){msg.textContent="Informe o nome e a pauta.";return;}
    btn.disabled=true;
    try{
      const p=await db.collection("posts").add({autor:meuId,tipo:"geral",materia:"",texto:prefixoGrupo+nome+"\n"+meta,criado:Date.now()});
      const d=lerFoco(id);
      (d.grupos ||= []).push({id:p.id,nome});guardarFoco(id,d);
      location.hash="grupo-"+p.id;
    }catch{btn.disabled=false;msg.textContent="Não foi possível publicar. Confira sua conexão e sua conta.";}
  };
}
async function salaGrupo(gid){
  moldura("",'<div class="foco"><a href="#meu-edital-grupos">← Meus grupos</a><section class="ficha" id="sala">Carregando grupo…</section></div>');
  const sala=$("#sala");
  try{
    const {post,respostas,perfis}=await window.AUTH.lerGrupo(gid);
    if(!sala.isConnected)return;
    if(!post?.texto?.startsWith(prefixoGrupo))throw Error();
    const [titulo,...linhas]=post.texto.slice(prefixoGrupo.length).split("\n");
    const id=destinoFoco(), salvo=()=>lerFoco(id).grupos?.some(g=>g.id===gid);
    sala.innerHTML=`<small>Grupo público · Comunidade</small><h1>${esc(titulo)}</h1><p class="mensagem">${esc(linhas.join("\n"))}</p>
      <div class="filtros"><button id="convidar" class="ir">Convidar amigos ↗</button><button class="btn" id="fixar"></button></div>
      <small>Meu edital · ${esc(EDITAIS[id].nome)}</small>
      <h3>Conversa</h3><small>Até 100 mensagens, da mais recente para a mais antiga.</small><div id="conversa"></div>
      ${window.AUTH.logado?'<label>Mensagem pública<textarea rows="3" maxlength="1500" id="textoGrupo"></textarea></label><button class="ir" id="publicarGrupo">Enviar ao grupo</button>':'<a href="#entrar">Entre para responder</a>'}
      <button class="btn" id="atualizaGrupo">Atualizar conversa</button><p id="erroGrupo" role="status"></p><a href="#comunidade">Abrir Comunidade →</a>`;
    function conversa({respostas,perfis}){
      sala.querySelector("#conversa").innerHTML=respostas.map(r=>`<div class="mensagem"><b>${esc(perfis[r.autor]?.name||"Participante")}</b><small>${esc(new Date(Number(r.criado)).toLocaleString("pt-BR"))}</small>${esc(r.texto)}</div>`).join("")||"<p>Inicie a conversa com uma dúvida ou meta.</p>";
    }
    conversa({respostas,perfis});
    const fixar=$("#fixar"),erro=$("#erroGrupo");
    const rotulo=()=>fixar.textContent=salvo()?"Desafixar do edital":"Fixar no meu edital";
    rotulo();
    fixar.onclick=()=>{
      const d=lerFoco(id);
      d.grupos=salvo()?d.grupos.filter(g=>g.id!==gid):[...(d.grupos||[]),{id:gid,nome:titulo}];
      guardarFoco(id,d);rotulo();
    };
    $("#convidar").onclick=()=>enviarEstudo("Participe do grupo público "+titulo,linkEstudo("grupo-"+gid));
    const atualizar=async()=>{
      try{conversa(await window.AUTH.lerGrupo(gid));erro.textContent="";}
      catch{erro.textContent="Não foi possível atualizar a conversa.";}
    };
    $("#atualizaGrupo").onclick=atualizar;
    if($("#publicarGrupo"))$("#publicarGrupo").onclick=async ev=>{
      const campo=$("#textoGrupo"),texto=campo.value.trim(),btn=ev.currentTarget;
      if(!texto||!db||!meuId){erro.textContent="Confira sua conta e digite uma mensagem.";return;}
      btn.disabled=true;
      try{await db.collection("respostas").add({post:gid,autor:meuId,texto,criado:Date.now()});campo.value="";await atualizar();}
      catch{erro.textContent="Falha ao enviar. Seu texto foi mantido.";}
      finally{btn.disabled=false;}
    };
  }catch{sala.textContent="Não foi possível abrir este grupo. Verifique o link ou tente novamente.";}
}
function ligaEscolhaEdital(aba){
  const o=$("#mOrgao"), c=$("#mCargo"); if(!o)return;
  const escolhe=k=>{mudarAlvo(k);st.edital=st.foco=k;salvar();meuEdital(aba);};
  o.onchange=()=>{
    const ids=Object.keys(EDITAIS).filter(k=>orgaoDe(k)===o.value);
    if(ids.length===1){escolhe(ids[0]);return;}
    c.disabled=false;
    c.innerHTML='<option value="" selected disabled>Escolha o cargo…</option>'+ids.map(k=>`<option value="${k}">${esc(cargoDe(k))}</option>`).join("");
    c.focus();
  };
  c.onchange=()=>{if(c.value)escolhe(c.value);};
}
function meuEdital(aba){
  const id=destinoFoco(),d=lerFoco(id), blocos=itensEdital(id),p=progressoEdital(blocos);
  const assuntos=blocos.flatMap(b=>b.itens.map(i=>({...i,materia:b.nome})));
  const abas=[["inicio","Visão geral"],["cronograma","Cronograma"],["programa","Conteúdo"],["textos","Caderno"],["livros","Apostilas"],["grupos","Grupos"]];
  const livro=t=>`<div class="linhaLivro"><a href="#apostila-${t.id}">${esc(t.titulo)}</a>${botaoApostila(t,id)}</div>`;
  let corpo="";
  if(aba==="textos"){
    corpo=`<section class="ficha"><h3>Resumos e anotações</h3>
      <p>Textos pessoais salvos só neste navegador. Nada é publicado no grupo.</p>
      <button class="ir" id="novoTexto">+ Novo texto</button>
      <div id="editorFoco"></div><div id="textosFoco"></div></section>`;
  }else if(aba==="livros"){
    const salvos=(d.livros||[]).map(k=>acha(k)?.t).filter(Boolean);
    corpo=`<section class="ficha"><h3>Minhas apostilas · ${salvos.length}</h3>
      ${salvos.map(livro).join("")||"<p>Salve uma apostila para encontrá-la aqui.</p>"}
      <a href="#apostilas">Explorar todas as apostilas →</a></section>
      ${blocos.map(b=>{const pr=[...new Set(b.itens.flatMap(materiaisItem))];return pr.length?`<details class="ficha"><summary>${esc(b.nome)} · ${pr.length}</summary>${pr.map(livro).join("")}</details>`:"";}).join("")}`;
  }else if(aba==="grupos")corpo=fichaGrupo(id);
  else if(aba==="cronograma")corpo=cronogramaCorpo(id);
  else if(aba==="programa")corpo=programaCorpo(id);
  else{
    const proximo=assuntos.find(i=>!st.estudado[i.k]);
    const erros=caderno(estatisticas()).filter(x=>vencida(x)&&assuntos.some(i=>i.k===x.t.id));
    corpo=`${hojeResumo()}<section class="ficha"><h3>Seu progresso</h3>
      <div class="placares"><div><strong>${p.est}/${p.n}</strong>Estudados</div><div><strong>${p.rev}</strong>Revisados</div><div><strong>${erros.length}</strong>Erros para hoje</div></div>
      <progress max="100" value="${p.pe}"></progress>
      ${proximo?`<p>Próximo tópico · ${esc(proximo.materia)}</p><h3>${esc(proximo.t)}</h3>${linksItem(proximo)}`:p.n?"<p>Todos os tópicos foram estudados.</p>":"<p>Configure as matérias ou importe o edital no plano de estudos.</p>"}
      <div class="links"><a href="#meu-edital-programa">Ver conteúdo</a><a href="#meu-edital-cronograma">Cronograma</a><a href="#erros">Caderno de erros</a></div>
      ${st.plano?.concurso===id?`<p>Prova em ${dataBR(st.plano.prova+"T12:00:00")} · ${st.plano.horas} h por dia</p>`:st.plano?"<small>O plano ativo é de outro concurso. Trocar o foco mantém seu cronograma.</small>":""}</section>
      <section class="ficha"><h3>Meu material</h3><div class="links"><a href="#meu-edital-textos">${d.textos?.length||0} textos</a><a href="#meu-edital-livros">${d.livros?.length||0} apostilas salvas</a><a href="#meu-edital-grupos">Estudar com amigos →</a></div></section>`;
  }
  const dataProva=st.plano?.concurso===id?st.plano.prova:certames[id]?.prova, faltam=dataProva?Math.round((meiaNoite(dataProva+"T12:00:00")-meiaNoite(Date.now()))/864e5):null;
  const escolheu=temFoco(), org=escolheu?orgaoDe(id):"", cargosOrg=escolheu?Object.keys(EDITAIS).filter(k=>orgaoDe(k)===org):[];
  const escolha=`<div class="seletoresEdital"><label class="seletorVidro">1. Edital<select id="mOrgao">${escolheu?"":'<option value="" selected disabled>Escolha o edital…</option>'}${opcoesOrgao().map(o=>`<option ${o===org?"selected":""}>${esc(o)}</option>`).join("")}</select></label>
      <label class="seletorVidro">2. Cargo<select id="mCargo" ${escolheu?"":"disabled"}>${escolheu?cargosOrg.map(k=>`<option value="${k}" ${k===id?"selected":""}>${esc(cargoDe(k))}</option>`).join(""):'<option>Escolha antes o edital</option>'}</select></label></div>`;
  if(!escolheu){
    moldura("meu-edital",`<div class="foco"><section class="heroAzul heroEdital"><div class="sobre">Meu edital</div><h1>Qual concurso você vai prestar?</h1>
      <p>Escolha o edital e o cargo. O site monta o conteúdo programático, mostra o que já tem material aqui e gera o seu cronograma de estudo.</p>${escolha}</section>
      <section class="ficha"><h3>Ainda não sabe qual escolher?</h3><p>Veja os concursos com edital publicado e os previstos em <a href="#alvos">Alvos</a>. Se o seu concurso não está na lista, <a href="#plano">envie o seu edital</a> ou escolha "Monte o seu" para juntar as matérias você mesmo.</p></section></div>`);
    ligaEscolhaEdital(aba);
    return;
  }
  moldura("meu-edital",`<div class="foco"><section class="heroAzul heroEdital"><div class="sobre">Meu edital · ${esc(org)}</div><h1>${esc(cargoDe(id))}</h1>
      <p>${faltam!=null&&faltam>=0?`Faltam <b>${faltam} dia${faltam===1?"":"s"}</b> para a prova.`:"Defina a data da prova no cronograma para ver a contagem regressiva."}</p>
      ${escolha}
      <div class="heroStats"><div><strong>${p.est}<small>/${p.n}</small></strong><span>assuntos estudados</span></div><div><strong>${p.pe}%</strong><span>do edital</span></div><div><strong>${p.rev}</strong><span>revisados</span></div>${dataProva?`<div><strong>${dataBR(dataProva+"T12:00:00").slice(0,5)}<small>/${dataProva.slice(2,4)}</small></strong><span>data da prova</span></div>`:""}</div>
      <i class="barraHero"><i style="width:${p.pe}%"></i></i></section>
    <nav aria-label="Meu edital">${abas.map(([k,n])=>`<a href="#meu-edital${k==="inicio"?"":"-"+k}" ${k===aba?'aria-current="page"':""}>${n}</a>`).join("")}</nav>${corpo}</div>`);
  ligaEscolhaEdital(aba);
  if($("#abrirLista"))$("#abrirLista").onclick=()=>{st.edital=id;salvar();};
  if(aba==="livros")ligarLivros(id,()=>meuEdital(aba));
  if(aba==="grupos")ligarGrupos(id);
  if(aba==="cronograma"||aba==="programa"){ligaOrganiza(()=>meuEdital(aba));ligaFormCrono(()=>meuEdital(aba));
    document.querySelectorAll("[data-mat]").forEach(cb=>cb.onchange=()=>{st.editalMaterias=[...document.querySelectorAll("[data-mat]:checked")].map(x=>x.dataset.mat);salvar();const y=scrollY;meuEdital(aba);scrollTo(0,y);});}
  if(aba!=="textos")return;
  function listar(){
    $("#textosFoco").innerHTML=(d.textos||[]).map((x,i)=>`<article><small>${esc(x.tipo)} · ${esc(x.assunto||"Geral")}</small><h3>${esc(x.titulo)}</h3><p class="mensagem">${esc(x.corpo)}</p>
    <button class="btn" data-editar="${i}">Editar</button> <button class="btn" data-apagar="${i}">Excluir</button></article>`).join("");
    document.querySelectorAll("[data-editar]").forEach(b=>b.onclick=()=>editar(+b.dataset.editar));
    document.querySelectorAll("[data-apagar]").forEach(b=>b.onclick=()=>{
      if(confirm("Excluir este texto deste navegador?")){d.textos.splice(+b.dataset.apagar,1);if(guardarFoco(id,d))meuEdital(aba);}
    });
  }
  function editar(i){
    if($("#corpoFoco")&&!confirm("Descartar a edição atual?"))return;
    const x=d.textos?.[i]||{};
    $("#editorFoco").innerHTML=`<label>Tipo<select id="tipoFoco"><option>Resumo</option><option>Anotação</option></select></label>
      <label>Assunto<input id="assuntoFoco" list="opcoesFoco" maxlength="300" value="${esc(x.assunto||"")}"></label>
      <datalist id="opcoesFoco">${assuntos.map(a=>`<option value="${esc(a.materia+" · "+a.t)}"></option>`).join("")}</datalist>
      <label>Título<input id="tituloFoco" maxlength="120" value="${esc(x.titulo||"")}"></label>
      <label>Texto<textarea rows="7" maxlength="30000" id="corpoFoco">${esc(x.corpo||"")}</textarea></label>
      <button class="ir" id="gravarTexto">Salvar texto</button> <button class="btn" id="cancelarTexto">Cancelar</button><p role="status" id="msgTexto"></p>`;
    $("#tipoFoco").value=x.tipo||"Resumo";
    $("#cancelarTexto").onclick=()=>$("#editorFoco").replaceChildren();
    $("#gravarTexto").onclick=()=>{
      const item={tipo:$("#tipoFoco").value,assunto:$("#assuntoFoco").value.trim(),titulo:$("#tituloFoco").value.trim(),corpo:$("#corpoFoco").value.trim()};
      if(!item.titulo||!item.corpo){$("#msgTexto").textContent="Preencha o título e o texto.";return;}
      const textos=[...(d.textos||[])];
      if(i===undefined)textos.unshift(item);else textos[i]=item;
      if(guardarFoco(id,{...lerFoco(id),textos})){d.textos=textos;$("#editorFoco").replaceChildren();listar();}
    };
    $("#tituloFoco").focus();
  }
  $("#novoTexto").onclick=()=>editar();
  listar();
}

// ---------- cronograma de estudo (Meu edital) ----------
// Divide o dia em teoria, questões e revisão espaçada. A matéria do dia segue um rodízio
// proporcional ao tamanho de cada disciplina no edital.
const MIN_QUESTAO=3;
function orgaoDe(id){
  const c=certames[id], e=EDITAIS[id];
  if(c)return c.nome.split(" · ")[0];
  if(e.meu)return editalProprio(id)?.orgao||"Meus editais";
  return e.grupo==="Monte o seu"?"Monte o seu":"Modelo por carreira · "+e.grupo;
}
function cargoDe(id){
  const c=certames[id];
  if(EDITAIS[id]?.meu)return editalProprio(id)?.cargo||EDITAIS[id].nome;
  return c?c.nome.split(" · ").slice(1).join(" · "):EDITAIS[id].nome;
}
function opcoesOrgao(){
  const vistos=[];
  for(const id of Object.keys(EDITAIS)){const o=orgaoDe(id);if(!vistos.includes(o))vistos.push(o);}
  return vistos;
}
function rotuloItem(i){
  const t=String(i.texto||i.t).trim();
  if(!i.texto||t.length<=130)return t;
  return t.slice(0,t.lastIndexOf(" ",125))+"…";
}
const trechoEdital=i=>i.texto&&String(i.texto).trim().length>130?`<details class="trecho"><summary>Texto completo do edital</summary><p>${esc(i.texto)}</p></details>`:"";
function materiaisItem(i){
  const lista=i.relacionadas?i.relacionadas.map(x=>x.t):i.topico?.status==="pronto"?[i.topico]:[];
  return lista.filter(t=>t&&t.status==="pronto");
}
function conteudoItem(i,materia){
  const mats=materiaisItem(i);
  if(mats.length)return `<div class="matItem">${mats.map(t=>`<span><b>${esc((acha(t.id)?.m?.nome?acha(t.id).m.nome+" · ":"")+t.titulo)}</b><a href="#post-${t.id}">Explicação</a><a href="#apostila-${t.id}">Apostila (PDF)</a>${nQ(t)?`<a href="#praticar-${t.id}">${nQ(t)} questões</a>`:""}</span>`).join("")}</div>`;
  const busca="https://www.google.com/search?q="+encodeURIComponent((materia||"")+" "+String(i.texto||i.t).slice(0,140));
  return `<p class="semMat">Ainda não há material deste assunto no site. Estude por material externo (livro, lei seca ou curso). <a href="${busca}" target="_blank" rel="noopener">Pesquisar ↗</a></p>`;
}
function questoesMateria(itens){
  const vistos=new Set(), lista=[];
  for(const i of itens)for(const t of materiaisItem(i))if(nQ(t)&&!vistos.has(t.id)){vistos.add(t.id);lista.push(t);}
  return lista;
}
function montaCronograma(cfg){
  const blocos=itensEdital(cfg.concurso).filter(b=>b.itens.length);
  const hoje=meiaNoite(Date.now()), prova=meiaNoite(cfg.prova+"T12:00:00");
  const diasTotais=Math.max(0,Math.round((prova-hoje)/864e5));
  const reta=diasTotais>60?14:diasTotais>21?7:0;
  const cap=Math.round(cfg.horas*60), nMat=cfg.horas>3?2:1;
  const cinco=x=>Math.round(x/5)*5;
  const revMin=Math.max(15,cinco(cap*0.2));
  const porMateria=Math.floor((cap-revMin)/nMat);
  const teoriaMin=Math.max(15,cinco(porMateria*0.55)), questoesMin=Math.max(15,porMateria-teoriaMin);
  // Bloco do edital sem material no site: uma sessão. Assunto com apostila: 90 minutos ou mais.
  const durTeoria=i=>materiaisItem(i).length?Math.max(90,teoriaMin):teoriaMin;
  const mats=blocos.map(b=>({nome:b.nome,itens:b.itens,fila:b.itens.filter(i=>!st.estudado[i.k]).map(i=>({i,min:durTeoria(i)})),sessoes:0,qs:questoesMateria(b.itens)}));
  const restante=m=>m.fila.reduce((s,x)=>s+x.min,0);
  const totalTeoria=mats.reduce((s,m)=>s+restante(m),0);
  const revisoes=new Map(), agenda=(dia,item)=>{const k=meiaNoite(dia).getTime();(revisoes.get(k)||revisoes.set(k,[]).get(k)).push(item);};
  // Itens já estudados e ainda não revisados entram nas primeiras revisões.
  blocos.flatMap(b=>b.itens.map(i=>({...i,materia:b.nome}))).filter(i=>st.estudado[i.k]&&!st.revisado?.[i.k]).forEach((i,n)=>{const d=new Date(hoje);d.setDate(d.getDate()+Math.floor(n/2));agenda(d,{i,etapa:"pendente"});});
  const dias=[]; let ontem=[], horasDisp=0;
  for(let n=0;n<diasTotais;n++){
    const d=new Date(hoje); d.setDate(d.getDate()+n);
    if(!cfg.dias.includes(d.getDay()))continue;
    horasDisp+=cap;
    const dia={d,sessoes:[],revMin,revisoes:[],reta:n>=diasTotais-reta};
    // Revisões vencidas que caíram em dias sem estudo passam para o próximo dia de estudo.
    for(const [k,lista] of [...revisoes])if(k<=d.getTime()){dia.revisoes.push(...lista);revisoes.delete(k);}
    const comTeoria=mats.filter(m=>m.fila.length);
    if(!dia.reta&&comTeoria.length){
      const peso=m=>restante(m)/(m.sessoes+1)*(m.qs.length||m.itens.some(i=>materiaisItem(i).length)?1.2:1);
      const ordem=comTeoria.slice().sort((a,b)=>peso(b)-peso(a));
      const escolha=[...ordem.filter(m=>!ontem.includes(m)),...ordem.filter(m=>ontem.includes(m))].slice(0,nMat);
      for(const m of escolha){
        m.sessoes++;
        const s={materia:m.nome,teoria:[],qMin:questoesMin,qs:m.qs};
        let livre=teoriaMin;
        while(m.fila.length&&livre>=10){
          const x=m.fila[0], usa=Math.min(x.min,livre);
          s.teoria.push({i:x.i,usa,parcial:usa<x.min}); x.min-=usa; livre-=usa;
          if(x.min<=0){
            m.fila.shift();
            for(const [p,etapa] of [[1,"24 horas"],[7,"7 dias"],[30,"30 dias"]]){const r=new Date(d);r.setDate(r.getDate()+p);agenda(r,{i:{...x.i,materia:m.nome},etapa});}
          }
        }
        if(livre>=10)s.qMin+=livre;
        dia.sessoes.push(s);
      }
      ontem=escolha;
    }else{
      // Teoria concluída ou reta final: blocos de questões misturando matérias.
      const giro=mats.filter(m=>m.qs.length||m.itens.length);
      if(giro.length){
        const escolha=[0,1].slice(0,nMat).map(j=>giro[(dias.length*nMat+j)%giro.length]).filter((m,j,a)=>a.indexOf(m)===j);
        const cada=Math.floor((cap-revMin)/escolha.length);
        escolha.forEach(m=>dia.sessoes.push({materia:m.nome,teoria:[],qMin:cada,qs:m.qs,mista:true}));
      }
    }
    dias.push(dia);
  }
  const sobra=mats.filter(m=>m.fila.length).map(m=>({nome:m.nome,n:m.fila.length}));
  const totalQ=dias.reduce((s,d)=>s+d.sessoes.reduce((a,x)=>a+x.qMin,0),0);
  return {dias,sobra,diasTotais,horasDisp,totalTeoria,totalQ,teoriaMin,questoesMin,revMin,nMat,reta};
}
function sessaoHtml(s,marca=true,titulo=true){
  const nq=Math.max(1,Math.round(s.qMin/MIN_QUESTAO));
  const alvoQ=s.teoria.map(x=>materiaisItem(x.i).find(t=>nQ(t))).find(Boolean)||s.qs[0];
  return `<div class="sessao">${titulo?`<h4>${esc(s.materia)}</h4>`:""}<ul>
    ${s.teoria.map(x=>`<li>${marca?`<label><input type="checkbox" data-marca="estudado" data-k="${x.i.k}" ${st.estudado[x.i.k]?"checked":""}> `:""}<span class="tipo est">Teoria</span> ${esc(rotuloItem(x.i))} · ${fmtH(x.usa)}${x.parcial?" (continua na próxima sessão)":""}${marca?"</label>":""}
      ${trechoEdital(x.i)}${conteudoItem(x.i,s.materia)}</li>`).join("")}
    <li><span class="tipo qst">Questões</span> ${s.mista?"Bloco misto de ":""}cerca de ${nq} questões · ${fmtH(s.qMin)}
      ${alvoQ?`<a href="#praticar-${alvoQ.id}">Resolver no site →</a>`:`<small>Ainda não há questões desta matéria no site. Use um banco de questões externo, filtrando pela banca do seu concurso.</small>`}</li></ul></div>`;
}
function revisaoHtml(d){
  const vistos=new Set(), lista=d.revisoes.filter(r=>!vistos.has(r.i.k)&&vistos.add(r.i.k));
  return `<div class="sessao rev"><h4>Revisão · ${fmtH(d.revMin)}</h4><ul>
    ${lista.slice(0,6).map(r=>`<li><label><input type="checkbox" data-marca="revisado" data-k="${r.i.k}" ${st.revisado?.[r.i.k]?"checked":""}> <span class="tipo rev">${r.etapa==="pendente"?"Revisar":"Revisão de "+r.etapa}</span> ${esc(r.i.materia||"")} · ${esc(rotuloItem(r.i))}</label></li>`).join("")}
    ${lista.length>6?`<li><small>E mais ${lista.length-6} itens para revisar.</small></li>`:""}
    <li><span class="tipo rev">Erros</span> <a href="#revisar">Caderno de erros</a> e <a href="#flashcards">flashcards</a>${lista.length?"":", já que hoje não há assunto agendado para revisão"}.</li></ul></div>`;
}
function diaCrono(d,hojeT){
  const eHoje=d.d.getTime()===hojeT;
  const titulo=d.sessoes.length?d.sessoes.map(s=>s.materia).join(" e "):"Revisão";
  return `<div class="diaPlano ${eHoje?"hoje":""}"><h4><span class="dataCrono">${eHoje?"Hoje · ":""}${fmtDia(d.d)}</span> · ${esc(titulo)}</h4>
    ${d.reta?`<p class="reta">Reta final: sem matéria nova. Questões mistas, simulados no tempo da prova e revisão do caderno de erros.</p>`:""}
    ${d.sessoes.map(s=>sessaoHtml(s,true,d.sessoes.length>1)).join("")}${revisaoHtml(d)}</div>`;
}
function formCrono(cfg){
  const atual=EDITAIS[st.foco]?st.foco:EDITAIS[cfg?.concurso]?cfg.concurso:destinoFoco(), org=orgaoDe(atual);
  const cargos=Object.keys(EDITAIS).filter(id=>orgaoDe(id)===org);
  return `<form id="cronoForm" class="ficha planoForm"><h3>${cfg?"Ajustar cronograma":"Monte seu cronograma"}</h3>
    <label>1. Edital<select id="cOrgao">${opcoesOrgao().map(o=>`<option ${o===org?"selected":""}>${esc(o)}</option>`).join("")}</select></label>
    <label>2. Cargo<select id="cCargo">${cargos.map(id=>`<option value="${id}" ${id===atual?"selected":""}>${esc(cargoDe(id))}</option>`).join("")}</select></label>
    <label>3. Data da prova ou da sua meta <input type="date" id="cProva" required min="${new Date(Date.now()+864e5).toISOString().slice(0,10)}" value="${cfg?.prova||certames[atual]?.prova||""}"></label>
    <label>4. Horas de estudo por dia <input type="number" id="cHoras" min="1" max="14" step="0.5" required value="${cfg?.horas||2}"></label>
    <fieldset><legend>5. Dias em que vai estudar</legend>${DIAS.map((n,i)=>`<label class="dia"><input type="checkbox" value="${i}" ${(cfg?.dias||[1,2,3,4,5,6]).includes(i)?"checked":""}> ${n}</label>`).join("")}</fieldset>
    <p class="erro" id="cErro" hidden></p><button class="ir">${cfg?"Atualizar cronograma":"Gerar cronograma"}</button>
    <small>Seu concurso não está na lista? <a href="#plano">Envie o seu edital</a> e depois escolha "Monte o seu" e "Meu edital importado".</small></form>`;
}
function ligaFormCrono(redesenha){
  const f=$("#cronoForm"); if(!f)return;
  $("#cOrgao").onchange=()=>{
    const ids=Object.keys(EDITAIS).filter(id=>orgaoDe(id)===$("#cOrgao").value);
    $("#cCargo").innerHTML=ids.map(id=>`<option value="${id}">${esc(cargoDe(id))}</option>`).join("");
    $("#cCargo").onchange();
  };
  $("#cCargo").onchange=()=>{const c=certames[$("#cCargo").value];if(c?.prova)$("#cProva").value=c.prova;};
  f.onsubmit=e=>{e.preventDefault();
    const concurso=$("#cCargo").value, prova=$("#cProva").value, horas=+$("#cHoras").value;
    const dias=[...f.querySelectorAll(".dia input:checked")].map(x=>+x.value), er=$("#cErro"), falha=t=>{er.hidden=false;er.innerHTML=t;};
    er.hidden=true;
    if(!prova||new Date(prova+"T12:00:00")<=new Date())return falha("Informe uma data futura.");
    if(!dias.length)return falha("Escolha pelo menos um dia da semana.");
    if(!(horas>=1))return falha("Informe pelo menos 1 hora por dia.");
    if(concurso==="personalizado"&&!(st.editalMaterias||[]).length)return falha('Escolha antes as matérias na aba <a href="#meu-edital-programa">Conteúdo</a>.');
    if(concurso==="importado"&&!blocosImportados().length)return falha('Importe antes o seu edital em <a href="#plano">Plano de estudos</a>.');
    mudarAlvo(concurso);
    st.plano={concurso,prova,horas,dias,edital26:true}; st.foco=st.edital=concurso; salvar();
    if(location.hash!=="#meu-edital-cronograma")location.hash="#meu-edital-cronograma"; else{redesenha();scrollTo(0,0);}
  };
}
function cronogramaCorpo(id){
  const cfg=st.plano&&EDITAIS[st.plano.concurso]?st.plano:null;
  if(!cfg)return `<section class="ficha"><p>Escolha o edital e o cargo, informe quanto tempo você tem e o site monta o seu cronograma dia a dia: qual matéria estudar, quanto tempo de teoria, quantas questões resolver e o que revisar.</p></section>${formCrono(null)}`;
  const C=montaCronograma(cfg), hojeT=meiaNoite(Date.now()).getTime();
  const proximo=C.dias.find(d=>d.d.getTime()>=hojeT);
  const semanas=[]; C.dias.forEach(d=>{const ini=new Date(d.d);ini.setDate(ini.getDate()-((ini.getDay()+6)%7));const k=ini.getTime();(semanas.find(s=>s.k===k)||semanas[semanas.push({k,ini,dias:[]})-1]).dias.push(d);});
  return `${cfg.concurso!==id?`<p class="ficha">Este cronograma é de <b>${esc(EDITAIS[cfg.concurso].nome)}</b>. Para gerar o cronograma de <b>${esc(EDITAIS[id].nome)}</b>, use o formulário no fim da página.</p>`:""}
    <section class="ficha resumoPlano"><h3>${esc(EDITAIS[cfg.concurso].nome)}</h3>
    <div class="placares"><div><strong>${C.diasTotais}</strong>dias até a prova</div><div><strong>${cfg.horas}h</strong>por dia de estudo</div><div><strong>${Math.round(C.totalQ/MIN_QUESTAO)}</strong>questões previstas</div></div>
    <p>Cada dia de estudo tem ${C.nMat===2?"duas matérias, cada uma com":"uma matéria, com"} ${fmtH(C.teoriaMin)} de teoria e ${fmtH(C.questoesMin)} de questões (cerca de ${Math.round(C.questoesMin/MIN_QUESTAO)}), e termina com ${fmtH(C.revMin)} de revisão.${C.reta?` Os últimos ${C.reta} dias são de reta final, sem matéria nova.`:""}</p>
    ${C.sobra.length?`<p class="alerta">Com essa carga, a teoria não cabe inteira até a prova. Ficam de fora ${C.sobra.map(s=>`${s.n} ${s.n>1?"itens":"item"} de ${esc(s.nome)}`).join(", ")}. Aumente as horas por dia, inclua mais dias ou priorize as matérias de maior peso no edital.</p>`:`<p>A teoria do edital inteiro cabe no prazo. Depois dela, os dias viram blocos de questões mistas e revisão.</p>`}
    <details><summary>Como o cronograma foi montado</summary>
      <p><b>Uma matéria por dia, em rodízio.</b> Concentrar a atenção em uma disciplina por sessão rende mais do que pular entre várias. As matérias com mais assuntos no edital voltam com mais frequência, e a mesma matéria não se repete em dias seguidos quando há outra pendente.</p>
      <p><b>Questões logo depois da teoria.</b> Resolver questões obriga você a buscar a resposta na memória, e esse esforço fixa o conteúdo melhor do que reler o material. Por isso cada sessão reserva cerca de 45% do tempo para questões, calculadas em 3 minutos por questão.</p>
      <p><b>Revisão espaçada.</b> Cada assunto estudado volta para revisão 24 horas, 7 dias e 30 dias depois, que são os momentos em que a curva do esquecimento mais derruba o que foi aprendido. O tempo de revisão também cobre o caderno de erros e os flashcards.</p>
      <p><b>Reta final sem matéria nova.</b> Nas últimas semanas o foco passa a ser questões mistas, simulados no tempo da prova e revisão.</p>
      <small>Base: Dunlosky e outros, "Improving Students' Learning With Effective Learning Techniques", Psychological Science in the Public Interest, 2013, que classifica a prática com testes e a prática distribuída no tempo como as técnicas de maior utilidade.</small></details>
    <p class="base">Ao marcar um assunto como estudado ou revisado, o cronograma se reorganiza e os próximos avançam.</p></section>
    ${proximo?`<section class="ficha hojeCrono">${diaCrono(proximo,hojeT)}</section>`:""}
    ${semanas.map((s,i)=>`<details class="ficha semana" ${i===0?"open":""}><summary><b>Semana de ${s.ini.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}</b><small>${s.dias.map(d=>d.sessoes.map(x=>x.materia).join(" e ")||"Revisão").filter((x,j,a)=>a.indexOf(x)===j).slice(0,4).join(" · ")}</small></summary>${s.dias.filter(d=>d!==proximo).map(d=>diaCrono(d,hojeT)).join("")}</details>`).join("")}
    <details class="ficha" ${cfg.concurso!==id?"open":""} id="ajustaCrono"><summary><b>Ajustar edital, cargo, horas e dias</b></summary>${formCrono(cfg)}</details>`;
}
function programaCorpo(id){
  const blocos=itensEdital(id), p=progressoEdital(blocos);
  const comMat=blocos.flatMap(b=>b.itens).filter(i=>materiaisItem(i).length).length;
  const escolha=id==="personalizado"?`<section class="ficha"><h3>Matérias do seu edital</h3><div class="escolheMat">${MATS.map(m=>`<label><input type="checkbox" data-mat="${m.id}" ${(st.editalMaterias||[]).includes(m.id)?"checked":""}> ${esc(m.nome)}</label>`).join("")}</div></section>`:"";
  return `${escolha}<section class="ficha"><h3>Conteúdo programático</h3><p>${p.n} itens no edital, ${comMat} com explicação e apostila no site. Os demais aparecem com a indicação de material externo.</p>
    ${portal(id)?`<a href="${portal(id)}" target="_blank" rel="noopener">${certames[id].modelo?"Portal oficial":"Edital oficial"} ↗</a>`:""}
    <progress max="100" value="${p.pe}"></progress><small>${p.est} de ${p.n} estudados</small></section>
    ${blocos.map(b=>{const q=progressoEdital([b]);return `<details class="ficha blocoEdital"><summary><b>${esc(b.nome)}</b><small>${q.est}/${q.n} estudados</small></summary>
      <ol>${b.itens.map(i=>`<li><div class="itemEdital"><label><input type="checkbox" data-marca="estudado" data-k="${i.k}" ${st.estudado[i.k]?"checked":""}> ${esc(rotuloItem(i))}</label></div>
      ${trechoEdital(i)}${conteudoItem(i,b.nome)}</li>`).join("")}</ol></details>`;}).join("")}`;
}
function hojeResumo(){
  const cfg=st.plano&&EDITAIS[st.plano.concurso]?st.plano:null;
  if(!cfg)return `<section class="ficha"><h3>Seu cronograma</h3><p>Escolha o edital, o cargo e quantas horas você tem por dia. O site monta o que estudar em cada dia.</p><a class="ir" href="#meu-edital-cronograma">Montar cronograma →</a></section>`;
  const hojeT=meiaNoite(Date.now()).getTime(), d=montaCronograma(cfg).dias.find(x=>x.d.getTime()>=hojeT);
  if(!d)return "";
  const nome=d.sessoes.map(s=>s.materia).join(" e ")||"Revisão";
  return `<section class="ficha"><small>${d.d.getTime()===hojeT?"Hoje":"Próximo dia de estudo · "+fmtDia(d.d)}</small><h3>${esc(nome)} · ${cfg.horas}h</h3>
    <p>${d.sessoes.map(s=>`${esc(s.materia)}: ${s.teoria.length?fmtH(s.teoria.reduce((a,x)=>a+x.usa,0))+" de teoria e ":""}cerca de ${Math.round(s.qMin/MIN_QUESTAO)} questões`).join(". ")}${d.sessoes.length?". ":""}Revisão de ${fmtH(d.revMin)}.</p>
    <a class="ir" href="#meu-edital-cronograma">Ver o dia completo →</a></section>`;
}
function paginaEdital(){
  const id=EDITAIS[st.edital]?st.edital:"delegado", ed=EDITAIS[id], blocos=itensEdital(id), p=progressoEdital(blocos);
  const escolhaMaterias=id==="personalizado"?`<section class="ficha"><h3>Matérias do seu edital</h3><div class="escolheMat">${MATS.map(m=>`<label><input type="checkbox" data-mat="${m.id}" ${(st.editalMaterias||[]).includes(m.id)?"checked":""}> ${esc(m.nome)}</label>`).join("")}</div></section>`:"";
  moldura("",`<h1>Edital verticalizado</h1>
    <p><a href="#plano">Enviar meu edital no plano de estudos →</a></p>
    <div class="escolha" style="flex-wrap:wrap"><a href="#meu-edital">Meu edital</a><a href="#edital" aria-current="page">Edital</a><a href="#plano">Plano de estudos</a>${seletorConcurso(id)}</div>
    <section class="ficha">${portal(id)?`<a href="${portal(id)}" target="_blank" rel="noopener">${certames[id].modelo?"Portal oficial":"Edital oficial"} ↗</a>`:""}<p>${esc(ed.desc)} Confira sempre o edital oficial do seu concurso, porque os conteúdos variam.</p>
      <div class="barras"><div><b>${p.pe}%</b> estudado <small>${p.est} de ${p.n} itens</small><progress max="100" value="${p.pe}"></progress></div>
      <div><b>${p.pr}%</b> revisado <small>${p.rev} de ${p.n} itens</small><progress max="100" value="${p.pr}"></progress></div></div>
      <a class="ir" href="#plano">Montar meu plano de estudos →</a></section>${escolhaMaterias}
    ${blocos.map(b=>{const q=progressoEdital([b]);return `<details class="ficha blocoEdital" ${q.pe<100?"open":""}><summary><b>${esc(b.nome)}</b><small>${q.est}/${q.n} estudados · ${q.rev} revisados</small></summary>
      <ol>${b.itens.map(i=>`<li><div class="itemEdital"><span>${esc(i.t)}</span>${linksItem(i)}</div>
        <div class="marcas"><label><input type="checkbox" data-marca="estudado" data-k="${i.k}" ${st.estudado[i.k]?"checked":""}> Estudado</label>
        <label><input type="checkbox" data-marca="revisado" data-k="${i.k}" ${st.revisado?.[i.k]?"checked":""}> Revisado</label></div></li>`).join("")}</ol></details>`;}).join("")}`);
  document.querySelectorAll("[data-mat]").forEach(cb=>cb.onchange=()=>{st.editalMaterias=[...document.querySelectorAll("[data-mat]:checked")].map(x=>x.dataset.mat);salvar();const y=scrollY;paginaEdital();scrollTo(0,y);});
  ligaOrganiza(paginaEdital);
}
function ligaOrganiza(redesenha){
  const c=$("#concurso"); if(c&&!c.closest("#planoForm"))c.onchange=e=>{mudarAlvo(e.target.value);st.foco=st.edital=e.target.value;salvar();redesenha();};
  document.querySelectorAll("[data-marca]").forEach(cb=>cb.onchange=()=>{
    const campo=cb.dataset.marca==="estudado"?"estudado":"revisado"; st[campo] ||= {};
    if(cb.checked)st[campo][cb.dataset.k]=true; else delete st[campo][cb.dataset.k];
    if(campo==="estudado"&&certames[cb.dataset.k.split("-")[0]]){
      st.dataBloco ||= {};
      if(cb.checked)st.dataBloco[cb.dataset.k]=Date.now();
      else{delete st.dataBloco[cb.dataset.k];delete st.revisado?.[cb.dataset.k];}
    }
    if(campo==="revisado"&&cb.checked)st.estudado[cb.dataset.k]=true;
    salvar(); const y=scrollY; redesenha(); scrollTo(0,y);
  });
}
const DIAS=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const meiaNoite=d=>{const x=new Date(d);x.setHours(0,0,0,0);return x;};
const fmtDia=d=>d.toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"}).replace(".","");
const fmtH=min=>{const h=Math.floor(min/60),m=Math.round(min%60);return h?`${h}h${m?String(m).padStart(2,"0"):""}`:`${m} min`;};
function montaPlano(cfg){
  const blocos=itensEdital(cfg.concurso);
  // Intercala as matérias para não estudar uma só por semanas seguidas.
  const filas=blocos.map(b=>b.itens.slice()), ordem=[];
  while(filas.some(f=>f.length))filas.forEach(f=>{if(f.length)ordem.push(f.shift());});
  const dur=i=>i.texto?60:i.topico?.status==="pronto"?120:90;
  let tarefas=[...ordem.filter(i=>!st.estudado[i.k]).map(i=>({i,tipo:"estudo",min:dur(i)})),
                 ...ordem.filter(i=>!st.revisado?.[i.k]).map(i=>({i,tipo:"revisão",min:45}))];
  if(certames[cfg.concurso]){
    tarefas=[];
    for(const i of ordem){
      if(!st.estudado[i.k])tarefas.push({i,tipo:"estudo",min:60});
      if(!st.revisado?.[i.k])tarefas.push({i,tipo:"revisão",min:15});
    }
  }
  // Depois de estudar e revisar tudo, os dias restantes viram rodadas de questões por tópico.
  const comQuestoes=ordem.filter(i=>i.topico&&nQ(i.topico)); let giro=0;
  const proximaPratica=()=>comQuestoes.length?{i:comQuestoes[giro++%comQuestoes.length],tipo:"questões",min:40}:null;
  const hoje=meiaNoite(Date.now()), prova=meiaNoite(cfg.prova+"T12:00:00");
  const diasTotais=Math.round((prova-hoje)/864e5);
  const finalReta=certames[cfg.concurso]?0:diasTotais>21?7:0;
  const vencidas=caderno(estatisticas()).filter(vencida).length;
  const dias=[]; let fila=tarefas.slice(), necessario=tarefas.reduce((s,t)=>s+t.min,0), disponivel=0;
  const adiar=new Set(ordem.filter(i=>st.dataBloco?.[i.k]>=hoje.getTime()).map(i=>i.k));
  for(let n=0;n<diasTotais;n++){
    if(n)adiar.clear();
    const d=new Date(hoje); d.setDate(d.getDate()+n);
    if(!cfg.dias.includes(d.getDay()))continue;
    const cap=Math.round(cfg.horas*60); disponivel+=cap;
    const reta=n>=diasTotais-finalReta;
    const revisaoMin=Math.max(15,Math.round(cap*0.2));
    const dia={d,itens:[],rev:revisaoMin,reta};
    if(reta){dias.push(dia);continue;}
    let livre=cap-revisaoMin;
    while(fila.length&&livre>=15){
      const idx=fila.findIndex(t=>t.tipo!=="revisão"||!adiar.has(t.i.k));
      if(idx<0)break;
      const t=fila[idx], usa=Math.min(t.min,livre); dia.itens.push({...t,usa,parcial:usa<t.min}); t.min-=usa; livre-=usa; if(t.min<=0){
        fila.splice(idx,1);
        if(certames[cfg.concurso]&&t.tipo==="estudo")adiar.add(t.i.k);
      }
    }
    while(!fila.length&&livre>=30){const t=proximaPratica(); if(!t)break; const usa=Math.min(t.min,livre); dia.itens.push({...t,usa}); livre-=usa;}
    dias.push(dia);
  }
  return {dias,sobra:fila,necessario,disponivel,vencidas,diasTotais};
}
function paginaPlano(escolhido=""){
  const alvo=certames[escolhido];
  const cfg=alvo?null:st.plano||null;
  const novoEdital=cfg&&certames[cfg.concurso]?.sec&&!cfg.edital26;
  const formulario=`<form id="planoForm" class="ficha planoForm"><h3>${cfg?"Ajustar plano":"Monte seu plano"}</h3>
    <label>Concurso ${seletorConcurso(escolhido||(EDITAIS[cfg?.concurso]?cfg.concurso:EDITAIS[st.edital]?st.edital:""))}</label>
    <label>${(alvo||certames[cfg?.concurso])?.modelo?"Data da sua meta de estudo":"Data da prova ou meta"} <input type="date" id="pProva" required min="${new Date(Date.now()+864e5).toISOString().slice(0,10)}" value="${alvo?.prova||cfg?.prova||""}"></label>
    <label>Horas de estudo por dia <input type="number" id="pHoras" min="0.5" max="14" step="0.5" required value="${cfg?.horas||3}"></label>
    <fieldset><legend>Dias em que vai estudar</legend>${DIAS.map((n,i)=>`<label class="dia"><input type="checkbox" value="${i}" ${(cfg?.dias||[1,2,3,4,5,6]).includes(i)?"checked":""}> ${n}</label>`).join("")}</fieldset>
    <p class="erro" id="pErro" hidden></p><button class="ir">${cfg?"Atualizar plano":"Gerar plano"}</button></form>`;
  let corpo="";
  if(cfg){
    const P=montaPlano(cfg), hojeTxt=meiaNoite(Date.now()).getTime();
    const semanas=[]; P.dias.forEach(d=>{const ini=new Date(d.d);ini.setDate(ini.getDate()-((ini.getDay()+6)%7));const k=ini.getTime();(semanas.find(s=>s.k===k)||semanas[semanas.push({k,ini,dias:[]})-1]).dias.push(d);});
    const diaHtml=d=>{const ehHoje=d.d.getTime()===hojeTxt;
      return `<div class="diaPlano ${ehHoje?"hoje":""}"><h4>${ehHoje?"Hoje · ":""}${fmtDia(d.d)}</h4>
      ${d.reta?`<p class="reta">Reta final: refaça questões, revise o caderno de erros e leia os esquemas das apostilas.</p>`:""}
      <ul>${d.itens.map(x=>`<li>${x.tipo==="questões"?`<span class="tipo qst">Questões</span> ${esc(x.i.t)}`:`<label><input type="checkbox" data-marca="${x.tipo==="estudo"?"estudado":"revisado"}" data-k="${x.i.k}"> <span class="tipo ${x.tipo==="estudo"?"est":"rev"}">${x.tipo==="estudo"?"Estudar":"Revisar"}</span> ${esc(x.i.t)}</label>`}
        <small>${esc(x.i.materia||x.i.m?.nome||"")}${(x.i.materia||x.i.m)?" · ":""}${fmtH(x.usa)}${x.parcial?" (continua no próximo dia)":""}</small>${linksItem(x.i)}</li>`).join("")}
      <li class="revDia"><span class="tipo rev">Revisão</span> Caderno de erros e flashcards · ${fmtH(d.rev)}${ehHoje&&P.vencidas?` · <a href="#revisar">${P.vencidas} questões para hoje</a>`:ehHoje?' · <a href="#flashcards">Flashcards</a>':""}</li></ul></div>`;};
    const folga=P.disponivel-P.necessario;
    corpo=`<section class="ficha resumoPlano"><h3>${esc(EDITAIS[cfg.concurso].nome)}</h3><div class="placares"><div><strong>${P.diasTotais}</strong>dias até a ${certames[cfg.concurso]?.modelo?"meta":"prova"}</div><div><strong>${fmtH(P.disponivel)}</strong>de estudo previstas</div><div><strong>${fmtH(P.necessario)}</strong>para cobrir o programa</div></div>
      ${P.sobra.length?`<p class="alerta">Com essa carga horária, ${P.sobra.filter(t=>t.tipo==="estudo").length} tópicos para estudar e ${P.sobra.filter(t=>t.tipo==="revisão").length} revisões ficam de fora do plano. Aumente as horas por dia, inclua mais dias ou priorize as matérias de maior peso.</p>`:folga>0?`<p>O plano cobre o estudo e uma revisão completa do programa, com tempo diário para o caderno de erros. O tempo que sobra vira rodadas de questões${!certames[cfg.concurso]&&P.diasTotais>21?", e a última semana fica reservada para a reta final":""}.</p>`:""}
      <p class="base">${certames[cfg.concurso]?"Cada bloco prevê 60 minutos de estudo e 15 de revisão a partir do próximo dia de estudo disponível. ":""}O plano se reorganiza sozinho, ao marcar um item como estudado aqui, no edital ou na apostila, ele sai da agenda e os seguintes avançam.</p></section>
      ${semanas.map((s,i)=>`<details class="ficha semana" ${i<2?"open":""}><summary><b>Semana de ${s.ini.toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}</b><small>${(()=>{const it=s.dias.flatMap(d=>d.itens.filter(x=>!x.parcial));const n=t=>it.filter(x=>x.tipo===t).length;return [n("estudo")&&n("estudo")+" para estudar",n("revisão")&&n("revisão")+" revisões",n("questões")&&n("questões")+" rodadas de questões"].filter(Boolean).join(" · ")||"Reta final";})()}</small></summary>${s.dias.map(diaHtml).join("")}</details>`).join("")}`;
  }
  if(cfg)corpo=`<section class="ficha"><h3>Seu cronograma está em Meu edital</h3><p>O cronograma diário, com teoria, questões e revisões, fica na aba Cronograma do Meu edital.</p><a class="ir" href="#meu-edital-cronograma">Abrir cronograma →</a></section>`;
  moldura("",`<h1>Enviar meu edital</h1><p class="base">Envie o conteúdo programático do seu concurso. Depois de gerar, o cronograma aparece em Meu edital.</p>
    <div class="escolha" style="flex-wrap:wrap"><a href="#meu-edital">Meu edital</a><a href="#edital">Edital</a><a href="#plano" aria-current="page">Plano de estudos</a></div>
    ${alvo?`<section class="ficha"><h3>${esc(alvo.nome)}</h3><p>${alvo.modelo?"Trilha preliminar. Escolha uma data para concluir os estudos. Ajuste":"Ajuste a data,"} os dias e a carga horária. Ao gerar o plano, o feed, as apostilas, as questões e os flashcards passam a mostrar temas relacionados a este edital. Isso substitui o plano ativo e preserva seu histórico.</p><a href="#alvos">← Outros alvos</a></section>`:caixaImportacao()}
    ${novoEdital?`<p class="ficha">O conteúdo da PC-TO foi atualizado. Seu plano ainda usa a data escolhida no pré-edital. <a href="#planejar-${cfg.concurso}">Refazer com a data do edital →</a></p>`:""}
    ${cfg?corpo+`<details class="ficha"><summary><b>Ajustar data, horas e dias</b></summary>${formulario}</details>`:formulario}`);
  const f=$("#planoForm");
  f.onsubmit=e=>{e.preventDefault();
    const dias=[...f.querySelectorAll(".dia input:checked")].map(x=>+x.value), prova=$("#pProva").value, horas=+$("#pHoras").value;
    const er=$("#pErro"); er.hidden=true;
    if(!prova||new Date(prova+"T12:00:00")<=new Date()){er.hidden=false;er.textContent="Informe uma data futura.";return;}
    if(!dias.length){er.hidden=false;er.textContent="Escolha pelo menos um dia da semana.";return;}
    if(!(horas>=0.5)){er.hidden=false;er.textContent="Informe as horas por dia.";return;}
    if(!$("#concurso").value){er.hidden=false;er.textContent="Escolha o concurso.";return;}
    if($("#concurso").value==="personalizado"&&!(st.editalMaterias||[]).length){er.hidden=false;er.innerHTML='Para usar "Monte o seu edital", escolha antes as matérias na aba <a href="#edital">Edital</a>.';st.edital="personalizado";salvar();return;}
    if($("#concurso").value==="importado"){
      try{st.programa=lerLinhas($("#listaPrograma").value);}
      catch(x){er.hidden=false;er.textContent=x.message;$("#importar").open=true;return;}
    }
    mudarAlvo($("#concurso").value);
    st.plano={concurso:$("#concurso").value,prova,horas,dias,edital26:true}; st.foco=st.edital=st.plano.concurso; salvar(); location.hash="#meu-edital-cronograma";};
  ligaOrganiza(paginaPlano);
  if(alvo)$("#concurso").disabled=true;
  else{
    ligarImportacao(f);
    $("#concurso").addEventListener("change",ev=>{if(certames[ev.target.value])$("#pProva").value=certames[ev.target.value].prova;});
  }
}

// A entrada vale para uma carga do documento. A navegação interna usa o hash.
const retornoAuth=["code","error","recuperar"].some(k=>new URLSearchParams(location.search).has(k));
const destinoEntrada=["#como-funciona","#inicio","#entrar","#cadastro","","#"].includes(location.hash)?"#painel":location.hash;
if(history.state?.aposConta){
  history.replaceState(null,"");
}else if(!retornoAuth && window.AUTH && !["#cadastro","#como-funciona"].includes(location.hash)){
  history.replaceState(null,"","#inicio");
}
function recarregarConta(destino=location.hash){
  history.replaceState({aposConta:true},"",destino||"#");
  location.reload();
}
function painelConta(){
  const A=window.AUTH, nome=A?.logado?(A.nome||A.sugestao||"").trim():"";
  return `<button class="abrirConta" aria-haspopup="dialog" aria-controls="minhaConta" aria-label="Minha conta">
    <b>${nome?esc(Array.from(nome)[0].toUpperCase()):ico("perfil")}</b><span>${esc(nome.split(/\s/)[0]||"Minha conta")}</span>
  </button>
  <dialog id="minhaConta" aria-labelledby="tituloConta">
    <button class="fechaConta" aria-label="Fechar">×</button>
    <h2 id="tituloConta">Minha conta</h2>
    ${A?.logado?`<p>${esc(A.email)}</p>
      <form data-conta="nome">
        <label for="nomePainel">Nome na comunidade</label>
        <input id="nomePainel" required minlength="2" maxlength="60" autocomplete="name" value="${esc(nome.slice(0,60))}">
        <p>É assim que seu nome aparece nas publicações e respostas.</p>
        <button class="acaoConta">Salvar nome</button>
      </form>
      <p id="erroPainel" role="alert" hidden></p>
      <a href="#comunidade">Abrir comunidade →</a>
      <button class="sairConta" data-conta="sair">Sair da conta</button>`:
      `<p>Entre para participar da comunidade, compartilhar dúvidas e salvar seu progresso.</p>
      <a class="acaoConta" href="#entrar">Entrar</a>
      <a href="#cadastro">Criar conta grátis</a>`}
  </dialog>`;
}
function contaTopo(id){
  const slot=$("#contaTopo");
  slot.replaceChildren();
  if(["inicio","entrar","cadastro","como-funciona"].includes(id))return;
  const modelo=document.createElement("template");
  modelo.innerHTML=painelConta();
  const botao=modelo.content.querySelector("button");
  slot.append(botao);
  botao.onclick=()=>{
    const d=modelo.content.querySelector("dialog").cloneNode(true);
    $("#main").append(d);
    d.querySelector(".fechaConta").onclick=()=>d.close();
    d.addEventListener("close",()=>d.remove(),{once:true});
    d.querySelectorAll("a").forEach(a=>a.onclick=()=>d.close());
    d.showModal();
  };
}
function avisosDoSite(){
  return `    <section class="ficha"><h2>Perguntas frequentes</h2>
      <details><summary>O Aprovadex é pago?</summary><p>Não. É grátis e sempre será. Não há planos pagos nem conteúdo bloqueado.</p></details>
      <details><summary>Preciso criar conta?</summary><p>Sim. O acesso ao Aprovadex é feito com cadastro, que é gratuito e leva menos de um minuto. Com a conta, seu progresso fica guardado em qualquer aparelho e você pode participar da comunidade.</p></details>
      <details><summary>De onde vêm as questões?</summary><p>As questões de bancas foram transcritas das provas e dos gabaritos definitivos publicados pelas próprias organizadoras, com a indicação da banca, do órgão, do cargo e do ano. As demais são autorais do Aprovadex e vêm identificadas como tal.</p></details>
      <details><summary>Quais dados meus ficam guardados?</summary><p>Nome de exibição, e-mail e o seu progresso de estudo. O e-mail não aparece para ninguém. Veja a <a href="#privacidade">política de privacidade</a>.</p></details>
      <details><summary>Encontrei um erro. Como aviso?</summary><p>Escreva para <a href="mailto:contato.aprovadex@gmail.com">contato.aprovadex@gmail.com</a>. Toda correção é bem-vinda.</p></details>
    </section>
    <section class="ficha avisos"><h2>Avisos importantes</h2><ul>
      <li>O Aprovadex é um material de apoio ao estudo. Ele não substitui a leitura da legislação, do edital oficial do seu concurso e das obras de referência.</li>
      <li>Os textos legais devem ser conferidos na fonte oficial, como o portal planalto.gov.br, pois a legislação muda com frequência.</li>
      <li>O Aprovadex não tem vínculo com bancas organizadoras, órgãos públicos, a OAB ou o INEP. Os modelos de edital reúnem matérias usuais de cada carreira e não reproduzem nenhum edital específico.</li>
      <li>As obras doutrinárias citadas pertencem aos respectivos autores e editoras. Os resumos são elaborados pelo Aprovadex e indicam a referência consultada.</li>
      <li>O site não promete aprovação. O resultado depende da dedicação de cada estudante, e é justamente nisso que queremos ajudar.</li>
    </ul></section>
`;
}
function boasVindas(){
  const posicao=$(".lanc")?.scrollTop||0;
  const abertas=[...document.querySelectorAll(".lanc details")].map(d=>d.open);
  const aberto=$("#minhaConta")?.open;
  document.body.classList.add("lancador");
  $("#main").innerHTML=`<section class="lanc" aria-label="Boas-vindas ao Aprovadex">
    <div class="primeiraTela" tabindex="-1">
    <div class="lancFundo" aria-hidden="true"><i></i><i></i><i></i></div>
    ${painelConta()}
    <div class="lancConteudo">
      <div class="lancLogo">${$(".logo svg").outerHTML}<b>Aprovade<span class="mx">x</span></b></div>
      <p class="lancAltara">by <svg class="altaraSimb" viewBox="0 0 285 278" aria-hidden="true"><path d="M142 0 285 278h-75L142 139 74 278H0z" fill="currentColor"/><path d="M142 185 187 278H97z" fill="#3ec8f2"/></svg>Altara</p>
      <h1>Estuda junto,<br>passa <em>junto.</em></h1>
      <p class="lancSub">Resumos, mapas mentais, questões de concurso e plano de estudos em um só lugar.</p>
      <p class="gratis">É grátis e sempre será.</p>
      <div class="lancBotoes">
        ${window.AUTH?.logado?`<a class="lancPri" href="#" data-entrada>Continuar com minha conta →</a>
        <a class="lancSec" href="#entrar">Trocar de conta</a>`:`<a class="lancPri" href="#cadastro">Criar conta grátis</a>
        <a class="lancSec" href="#entrar">Já tenho conta</a>`}
      </div>
      <ul class="lancRecursos"><li>${ico("livro")}Apostilas</li><li>${ico("questao")}Questões de bancas</li><li>${ico("raio")}Plano de estudos</li><li>${ico("nota")}Comunidade</li></ul>
      <button class="lancComo" aria-controls="cartaAdm">Uma palavra de quem criou o Aprovadex ↓</button>
    </div></div>
    <article class="comoFunciona leituraInicio" id="cartaAdm" tabindex="-1" aria-labelledby="tituloCarta">
      <div class="assinaturaMarca">${$(".logo svg").outerHTML} Carta da administração</div>
      <h2 id="tituloCarta">Pra quem está <em>do outro lado da tela.</em></h2>
      <p>Talvez você tenha acabado de chegar do trabalho e só agora conseguiu sentar pra estudar. Ou talvez esteja aqui logo cedo, aproveitando o silêncio antes de a casa acordar.</p>
      <p>Seja qual for o seu horário, queria te dar as boas-vindas.</p>
      <p>Tem dia em que a gente lê a mesma página três vezes e, na hora de resolver a questão, erra de novo. E dá uma vontade danada de perguntar pra alguém “onde foi que eu me perdi?”</p>
      <p>Foi pensando nesses dias que eu criei o Aprovadex. Queria que você tivesse onde guardar aquela questão, voltar nela com calma e, se a dúvida continuasse, conversar com alguém que também está estudando.</p>
      <p>É daí que vem o nosso Caderno de Erros. Quando você erra uma questão ou um flashcard, o site guarda o que precisa ser revisto e marca uma revisão. E, se você só tiver meia hora amanhã, o plano de estudos ajuda a decidir por onde começar.</p>
      <p>Também quis deixar esse espaço aberto e gratuito. Já custa muito achar tempo pra estudar.</p>
      <p>Se você encontrar por aqui alguém com a mesma dúvida que um dia foi sua, pare um minutinho e conte como conseguiu entender. Às vezes, uma explicação com as suas palavras é o que faltava pra outra pessoa.</p>
      <p>É assim que eu espero que essa caminhada fique um pouco menos árdua pra todos nós.</p>
      <p class="despedida">Bons estudos. A gente se vê por aqui.</p>
      <p class="assina">Administração do Aprovadex</p>
      <a class="lerGuia" href="#como-funciona">Como funciona o Aprovadex →</a>
      ${avisosDoSite()}
      <button class="sobreVoltar">↑ Voltar à tela de entrada</button>
    </article></section>`;
  const tela=$(".lanc");
  tela.querySelectorAll("details").forEach((d,i)=>d.open=!!abertas[i]);
  tela.scrollTop=posicao;
  function irAte(elemento){
    elemento.focus({preventScroll:true});
    tela.scrollTo({top:elemento.offsetTop,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  }
  $(".lancComo").onclick=()=>irAte($("#cartaAdm"));
  $(".sobreVoltar").onclick=()=>irAte($(".primeiraTela"));
  const painel=$("#minhaConta");
  $(".abrirConta").onclick=()=>painel.showModal();
  $(".fechaConta").onclick=()=>painel.close();
  if(aberto)painel.showModal();
}
function comoFunciona(){
  $("#main").innerHTML=`<article class="comoFunciona">
    <header class="sobreMarca">${$(".logo svg").outerHTML}<b>Aprovade<span>x</span></b></header>
    <h1>Como funciona o Aprovadex</h1>
    <p class="sobreLema">Estuda junto, passa junto.</p>
    <p class="sobreAltara">Um produto <svg class="altaraSimb" viewBox="0 0 285 278" aria-hidden="true"><path d="M142 0 285 278h-75L142 139 74 278H0z" fill="currentColor"/><path d="M142 185 187 278H97z" fill="#3ec8f2"/></svg><b>Altara</b></p>
    <section class="origem">
      <h2>Por que criamos o Aprovadex</h2>
      <p>Quem estuda para uma prova conhece a cena. O edital está em uma aba, as anotações em outra e aquela questão que você queria refazer ficou perdida em algum lugar.</p>
      <p>Criamos o Aprovadex para reunir essas partes do estudo e aproximar quem está se preparando para o mesmo objetivo. A ideia é que, mesmo com pouco tempo no dia, você saiba por onde começar e o que precisa rever.</p>
      <p>O acesso é gratuito e feito com cadastro. Queremos que cada estudante possa aprender no próprio ritmo e compartilhar o que descobriu pelo caminho.</p>
      <p class="assina">Equipe Aprovadex</p>
    </section>
    <section class="rotina"><h2>Do edital à revisão</h2>
      <h3>O que estudar hoje?</h3>
      <p>Em Alvos do momento, você escolhe um concurso. Também pode enviar seu edital. Com a data da prova e as horas que você tem disponíveis, o plano distribui os assuntos e as revisões ao longo da semana.</p>
      <h3>Como saber se entendi?</h3>
      <p>Cada publicação do feed explica um assunto. Você pode aprofundar a leitura na apostila, resolver questões comentadas ou testar a memória com flashcards.</p>
      <div class="exemploSobre"><h3>O que acontece quando eu erro?</h3>
      <p>Imagine que você leu sobre dolo eventual e culpa consciente, mas confundiu os dois ao responder uma questão. O Aprovadex registra o erro no <strong>Caderno de Erros</strong> e agenda uma revisão. Quando chegar a hora, você pode tentar de novo. Isso também vale para os flashcards.</p></div>
      <h3>Com quem posso estudar?</h3>
      <p>Na comunidade, você pode perguntar como outra pessoa resolveu aquela questão, compartilhar um resumo ou reunir um grupo para estudar o mesmo edital.</p>
    </section>
    ${avisosDoSite()}
    <a class="sobreVoltar" href="#inicio">← Voltar à tela de entrada</a>
  </article>`;
}

const GOOGLE_G=`<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
function telaAcesso(criar){
  const A=window.AUTH, google=A&&window.APROVADEX_SUPABASE?.google;
  const marca=`<div class="marcaAcesso">${$(".logo svg").outerHTML}<b>Aprovade<span class="mx">x</span></b></div>`;
  const formulario=A?`
      ${google?`<button type="button" class="gbotao" data-conta="google">${GOOGLE_G}<span>${criar?"Criar conta com Google":"Entrar com Google"}</span></button>
      <div class="divisor">ou com e-mail</div>`:""}
      <form class="acessoForm" data-conta="${criar?"criar":"entrar"}" novalidate>
        ${criar?'<label>Nome<input id="lnome" maxlength="60" autocomplete="name" placeholder="Como quer aparecer na comunidade"></label>':""}
        <label>E-mail<input id="lemail" type="email" autocomplete="email" placeholder="voce@exemplo.com"></label>
        <label>Senha<span class="campoSenha"><input id="lsenha" type="password" minlength="6" autocomplete="${criar?"new-password":"current-password"}" placeholder="${criar?"Mínimo de 6 caracteres":"Sua senha"}"><button type="button" class="verSenha" aria-label="Mostrar senha">Mostrar</button></span></label>
        ${criar?"":'<button type="button" class="esqueci" data-conta="recuperar">Esqueci minha senha</button>'}
        <p class="erro" id="lerro" hidden></p>
        <button class="principal">${criar?"Criar minha conta":"Entrar"}</button>
      </form>
      <p class="troca">${criar?'Já tem conta? <a href="#entrar">Entrar</a>':'Ainda não tem conta? <a href="#cadastro">Criar conta grátis</a>'}</p>
      ${criar?'<small>Ao criar a conta, você concorda com as <a href="#regras">regras da comunidade</a> e a <a href="#privacidade">política de privacidade</a>. Você receberá um e-mail para confirmar o cadastro.</small>':""}`
    :`<p>O acesso por conta não está disponível nesta versão do site.</p>`;
  $("#main").innerHTML=`<section class="entrada">
    <div class="convite">
      ${marca}
      <h1>Estuda junto,<br>passa <em>junto.</em></h1>
      <p class="lema">Resumos, mapas mentais e questões de concurso em um só lugar.</p>
      <ul class="vantagens"><li>Apostilas por tópico, prontas para PDF</li><li>Questões de bancas com gabarito comentado</li><li>Progresso salvo na sua conta, em qualquer aparelho</li></ul>
      <div class="vitrineMovel" aria-hidden="true">
        <div class="vmLogo">${$(".logo svg")?.outerHTML||""}</div>
        <div class="vmCard vmQ"><small>Cebraspe · Direito Penal</small><p>No crime impossível, a ineficácia absoluta do meio afasta a punição da tentativa.</p><div class="vmOps"><span class="ok">✓ Certo</span><span>Errado</span></div></div>
        <div class="vmCard vmMeta"><div class="vmAnel"><b>4<i>/5</i></b></div><span>Meta do dia</span></div>
        <div class="vmCard vmFogo"><b>12 🔥</b><span>dias seguidos</span></div>
        <div class="vmCard vmXp">+10 XP</div>
      </div>
    </div>
    <div class="opcoes">
      ${A?.logado?`<h2>Bem-vindo de volta</h2>
      <p class="sub">Sua conta está conectada.</p>
      <a class="gbotao" href="#" data-entrada>Continuar com minha conta →</a>
      <button class="esqueci" type="button" data-conta="sair">Sair e trocar de conta</button>
      <p class="erro" id="lerro" hidden></p>`:`
      <nav aria-label="Acesso à conta"><a href="#entrar" ${!criar?'aria-current="page"':""}>Entrar</a><a href="#cadastro" ${criar?'aria-current="page"':""}>Criar conta</a></nav>
      <h2>${criar?"Crie sua conta":"Bem-vindo de volta"}</h2>
      <p class="sub">${criar?"Leva menos de um minuto e é gratuito.":"Entre para continuar de onde parou."}</p>
      ${formulario}
      <small>O acesso ao Aprovadex é feito com conta gratuita. Seu progresso fica salvo e aparece em qualquer aparelho.</small>`}
    </div></section>`;
  const ver=$(".verSenha");
  if(ver)ver.onclick=()=>{const i=$("#lsenha"),mostra=i.type==="password";i.type=mostra?"text":"password";ver.textContent=mostra?"Ocultar":"Mostrar";ver.setAttribute("aria-label",mostra?"Ocultar senha":"Mostrar senha");};
}

function render() {
  registraMeus();
  const id = location.hash.slice(1);
  if (window.AUTH && !meuId && !rotaLivre(id)) {
    if (sessaoVerificada) { location.replace("#inicio"); return; }
    $("#main").innerHTML = '<p class="aguardaConta ficha">Verificando sua conta…</p>';
    return;
  }
  const x = id && acha(id);
  const mat = id && MATS.find(m => m.id === id);
  const ehCom = id === "comunidade" || id in PAGINAS;
  const acesso=["entrar","cadastro"].includes(id);

  $("#acesso").href=window.AUTH?.logado?"#perfil":"#entrar";
  $("#acesso").hidden=true;
  contaTopo(id);
  const banco = id === "questoes";
  $("#nav-questoes").toggleAttribute("aria-current", banco);
  if(id==="clips"||id.startsWith("clip-")){location.replace("#flashcards");return;}
  const treino=/^(flashcards($|-)|praticar-|revisar($|-)|refazer-)/.test(id);
  const estudo=treino||id==="erros";
  const rota=id.startsWith("flashcards")?"flashcards":id.startsWith("praticar-")?"questoes":estudo?"erros":id;
  const desafio=id==="desafio"||id.startsWith("desafio-");
  document.body.classList.toggle("apresentacao",id==="como-funciona");
  if(id==="inicio"){boasVindas();return;}
  document.body.classList.remove("lancador");

  const como=id==="como-funciona";
  const apost=id==="apostilas"||id.startsWith("apostila-");
  const legis=id==="legislacao"||id.startsWith("lei-");
  const foco=/^meu-edital(?:-(?:textos|livros|grupos|cronograma|programa))?$/.test(id);
  const grupo=/^grupo-[0-9a-f-]{36}$/i.test(id);
  const organiza=foco||grupo||id==="edital"||id==="plano";
  const simulacao=/^(?:editar-social|(?:pessoas|pessoa|seguidores|seguindo|chat|mensagens|avisos)(?:-(?:eu|lara|caio|bia)){0,2})$/.test(id);
  if(simulacao){location.replace("#alvos");return;}
  const planejar=id.startsWith("planejar-")&&Object.hasOwn(certames,id.slice(9));
  // Edital e cronograma ficam reunidos em Meu edital.
  if(planejar){st.foco=st.edital=id.slice(9);salvar();location.replace("#meu-edital-cronograma");return;}
  if(id==="edital"){location.replace("#meu-edital-programa");return;}
  const alvos=planejar||id==="alvos";
  const telaMat = id==="materias";
  const ehPcto = id==="concurso-pcto"||id.startsWith("concurso-pcto-");
  const ehAba = (id.startsWith("concurso-")&&!ehPcto)||id==="adicionar-edital";
  const rede = banco || !!x || telaMat || alvos || acesso || estudo || desafio || !id || ["salvos","curtidas","ranking","perfil","posts"].includes(id) || id.startsWith("post-") || apost || legis || organiza || como || ehJogo(id) || ehPcto || ehAba;
  document.body.classList.toggle("social",rede||ehCom);
  document.body.classList.toggle("dados",id==="ranking");
  if(st.tema)document.documentElement.dataset.theme=st.tema;
  $("#xp").textContent=estatisticas().xp+" XP";
  $("#rodas").innerHTML=navegacao(ehPcto?"concurso-pcto":foco||grupo?"meu-edital":rota);
  if(acesso)telaAcesso(id==="cadastro");
  else if(planejar)paginaPlano(id.slice(9));
  else if(alvos)paginaAlvos();
  else if(id==="erros")errosPagina();
  else if(treino)treinoPagina(id);
  else if(desafio)desafioAmigos(id);
  else if(como)comoFunciona();
  else if(foco)meuEdital(id.slice(11)||"inicio");
  else if(grupo)salaGrupo(id.slice(6));
  else if(organiza)(id==="edital"?paginaEdital:paginaPlano)();
  else if(apost)apostilas(id);
  else if(legis)paginaLegislacao(id,{$,esc,ico,semAcento,estatisticas,navegacao,painelPessoal,menuLateral});
  else if(ehJogo(id))paginaJogo(id);
  else if(ehAba)(id==="adicionar-edital"?adicionarEdital():abaConcurso(id));
  else if(ehPcto)window.paginaPcto(id,{esc,ico,st,salvar,acha,nQ,moldura});
  else if (banco) bancoQuestoes();
  else if (x) topico(x.m, x.t);
  else if (telaMat) inicio();
  else if (id==="painel") painel();
  else if (rede) social(id);
  else if (id in PAGINAS) moldura(null, `<article class="ficha paginaTexto">${PAGINAS[id]}</article>`);
  else if (x) topico(x.m, x.t);
  else if (mat) { location.replace("#" + mat.topicos[0].id); return; }
  else if (ehCom) comunidade();
  else { inicio(); desenhaPrev(); }
  document.body.classList.toggle("home", rede || ehCom || !x);
  document.body.classList.toggle("modoFoco", !!st.modoFoco); botaoFoco();
  const nc = $("#nav-com"); if (nc) nc.toggleAttribute("aria-current", ehCom);
  if (id in PAGINAS) { const ni = $("#nav-inicio"), nm = $("#nav-mat"); ni?.removeAttribute("aria-current"); nm?.removeAttribute("aria-current"); menu(""); return; }
  const ni = $("#nav-inicio"), nm = $("#nav-mat");
  if (ni && nm) {
    ni.toggleAttribute("aria-current", !x && !ehCom && !banco && (!id || id.startsWith("post-"))); nm.toggleAttribute("aria-current", !!x);

    nm.href="#materias";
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
    responder(x.t,op); const y = scrollY; render(); scrollTo(0, y); return;
  }
  if (e.target.closest("#refazer") && x) { const r=st.resp[x.t.id]||{}; for(const {i} of qsDe(x.t)) delete r[i]; salvar(); render(); return; }
  const mb = e.target.closest("[data-mat-banco]");
  if (mb) { materiaBanco = mb.dataset.matBanco; bancaBanco=difBanco=sitBanco=tipoBanco=""; posBanco = 0; }
  const tg = e.target.closest("[data-tg]");
  if (tg) { const li = tg.parentElement; if (li.tagName === "LI") marcaRamo(li, !li.classList.contains("fechado")); return; }
  if (e.target.closest("#mmab")) document.querySelectorAll(".mm li").forEach(li => li.querySelector(":scope>ul") && marcaRamo(li, false));
  if (e.target.closest("#mmfe")) document.querySelectorAll(".mm .row>ul>li").forEach(li => li.querySelector(":scope>ul") && marcaRamo(li, true));
});

$("#main").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target;
  if (f.dataset.conta) { await conta(f.dataset.conta !== "entrar" ? f.dataset.conta : (e.submitter?.dataset.l || "entrar")); return; }
  if (!db || !meuId) return;
  if (f.id === "pf") {
    const t = $("#ptxt"), txt = t.value.trim(), er = $("#perro"); er.hidden = true;
    const arqEl = $("#parq"), arq = arqEl?.files?.[0];
    if (!txt && !arq) { t.focus(); return; }
    if (arq && arq.size > 10485760) { er.hidden = false; er.textContent = "O arquivo passa de 10 MB. Compacte o PDF ou envie uma imagem menor."; return; }
    if (arq && !/^(application\/pdf|image\/(jpeg|png|webp))$/.test(arq.type)) { er.hidden = false; er.textContent = "Tipo de arquivo não aceito. Envie PDF, JPG, PNG ou WEBP."; return; }
    const b = $("#ppub"); b.disabled = true; b.textContent = arq ? "Enviando arquivo…" : "Publicando…";
    let arquivo = null;
    if (arq) { try { arquivo = await window.AUTH.enviarArquivo(arq); } catch (x) { er.hidden = false; er.textContent = x.message; b.disabled = false; b.textContent = "Publicar"; return; } }
    const dados = { autor: meuId, texto: txt, tipo: $("#ptipo").value, materia: $("#pmat").value, criado: Date.now() };
    if (arquivo) dados.arquivo = arquivo;
    const ok = await grava(() => db.collection("posts").add(dados), er);
    b.disabled = false; b.textContent = "Publicar";
    if (ok) { t.value = ""; if (arqEl) { arqEl.value = ""; $("#parqn").textContent = "Anexar arquivo"; } }
  }
  if (f.dataset.rf) {
    const t = f.querySelector("textarea"), txt = t.value.trim();
    if (!txt) return;
    const ok = await grava(() => db.collection("respostas").add({ post: f.dataset.rf, autor: meuId, texto: txt, criado: Date.now() }));
    if (ok) { t.value = ""; t.blur(); desenhaFeed(); }
  }
});
$("#main").addEventListener("change", e => {
  if (e.target.id === "cfil") desenhaFeed();
  if (e.target.id === "parq") $("#parqn").textContent = e.target.files[0] ? "Arquivo: " + e.target.files[0].name : "Anexar arquivo";
});
async function conta(acao) {
  const A = window.AUTH, er = $("#minhaConta[open] #erroPainel")||$("#lerro"); if (!A) return;
  const v = i => ($(i)?.value || "").trim();
  er.hidden = true;
  const erro = m => { er.hidden = false; er.textContent = m; };
  try {
    if (acao === "google") return await A.google();
    if (acao === "recuperar") {
      if(!v("#lemail") || !$("#lemail").checkValidity())return erro("Informe um e-mail válido.");
      await A.recuperar(v("#lemail"));
      return erro("Se houver uma conta, abra o link enviado por e-mail neste navegador.");
    }
    if (acao === "trocar") {await A.trocar($("#lsenha").value);recarregarConta();return;}
    if (acao === "sair") { await A.sair(); location.reload(); return; }
    if (acao === "nome") { const n = v($("#minhaConta[open]")?"#nomePainel":"#lnome2"); if (n.length < 2) return erro("Digite seu nome."); await A.salvarNome(n); recarregarConta(); return; }
    const email = v("#lemail"), senha = $("#lsenha")?.value || "";
    if (!email || !senha) return erro("Preencha e-mail e senha.");
    if (acao === "criar") { const n = v("#lnome"); if (n.length < 2) return erro("Para criar a conta, preencha também o seu nome."); await A.criar(n, email, senha); }
    else await A.entrar(email, senha);
    recarregarConta(["#inicio","#entrar","#cadastro"].includes(location.hash)?destinoEntrada:location.hash);
  } catch (x) { erro(x.message || "Não foi possível concluir."); }
}
$("#main").addEventListener("focusout", () => { if (com.pend) setTimeout(() => { if (com.pend) desenhaFeed(); }, 0); });
$("#main").addEventListener("click", async e => {
  const en = e.target.closest("[data-entrada]");
  if (en) { e.preventDefault(); location.replace(destinoEntrada); return; }
  const ct = e.target.closest("button[data-conta]");
  if (ct) { conta(ct.dataset.conta); return; }
  const lb = e.target.closest("button[data-l=criar]");
  if (lb) { conta("criar"); return; }
  const dn = e.target.closest("[data-dn]");
  if (dn && db && meuId) {
    if (dn.dataset.ok !== "1") { dn.dataset.ok = "1"; dn.textContent = "Confirmar denúncia"; return; }
    dn.disabled = true;
    const ok = await grava(() => db.collection("denuncias").add({ post: dn.dataset.dn, autor: meuId, criado: Date.now() }));
    dn.textContent = ok ? "Denúncia enviada" : "Não foi possível denunciar";
    return;
  }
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
      if (!window.AUTH) for (const r of com.resps.filter(r => r.post === pid)) await db.doc("respostas/" + r.id).delete();
      if (!window.AUTH) for (const r of com.reacs.filter(r => r.post === pid)) await db.doc("reacoes/" + r.id).delete();
      await db.doc("posts/" + pid).delete();
    });
  }
  if (dr) {
    if (dr.dataset.ok !== "1") { dr.dataset.ok = "1"; dr.textContent = "Confirmar"; return; }
    await grava(() => db.doc("respostas/" + dr.dataset.dr).delete());
  }
});

addEventListener("hashchange", () => { filtroSocial=""; limiteFeed=5; aba = "conteudo"; render(); scrollTo(0, 0); entrada(); });
function botaoFoco(){
  let b=document.getElementById("modoFocoBtn");
  if(!b){b=document.createElement("button");b.id="modoFocoBtn";b.type="button";document.body.appendChild(b);b.onclick=alternaFoco;}
  b.textContent=st.modoFoco?"⤡ Sair do modo foco":"⤢ Modo foco";
  b.setAttribute("aria-pressed",String(!!st.modoFoco));
  b.title=st.modoFoco?"Mostrar de novo os menus laterais (tecla F)":"Esconder os menus laterais e ler só o conteúdo (tecla F)";
}
function alternaFoco(){st.modoFoco=!st.modoFoco;salvar();document.body.classList.toggle("modoFoco",st.modoFoco);botaoFoco();avisoRapido(st.modoFoco?"Modo foco ativado. Tecla F ou o botão no canto para sair.":"Menus laterais de volta.");}
function entrada(){const m=$("#main");if(!m)return;m.classList.remove("entra");void m.offsetWidth;m.classList.add("entra");}
document.addEventListener("click",e=>{
  if(!e.target.closest("[data-tema]"))return;
  const escuro=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
  st.tema=escuro?"light":"dark";salvar();render();
});
// Atalhos de teclado nas questões: A a E (ou 1 a 5), C ou E no certo/errado, setas para navegar.
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable)return;
  const card=$(".qatual .q")||$(".face .q")||$("#main [aria-live] .q");
  const k=e.key.toLowerCase();
  if(card){
    const ops=[...card.querySelectorAll(".op:not(:disabled)")];
    if(ops.length){
      let alvo=null;
      if(card.querySelector(".ops.ce")){if(k==="c")alvo=ops[0];if(k==="e")alvo=ops[1];}
      else{const n="abcde".indexOf(k)>=0?"abcde".indexOf(k):"12345".indexOf(k);if(n>=0)alvo=ops[n];}
      if(alvo){e.preventDefault();alvo.click();return;}
    }
  }
  if(k==="f"&&document.body.classList.contains("social")){e.preventDefault();alternaFoco();return;}
  if(e.key==="ArrowRight"){const b=$("#proxima")||$("#seguir")||$("#avancar:not([hidden])");if(b){e.preventDefault();b.click();}}
  if(e.key==="ArrowLeft"){const b=$("#anterior");if(b&&!b.disabled){e.preventDefault();b.click();}}
});
if (matchMedia("(max-width:860px)").matches) $("#nav").open = false;
render();
}
