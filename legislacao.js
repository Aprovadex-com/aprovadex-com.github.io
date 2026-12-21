// Legislação explicada: lei seca artigo por artigo, com destaques e comentários.
window.LEGISLACAO = window.LEGISLACAO || [];
window.LEGIS_NOTAS = window.LEGIS_NOTAS || {};
let H = {}; // utilitários do app.js, entregues na chamada
const LEIS_CATALOGO = [
  { id: "constituicao-federal", nome: "Constituição Federal", norma: "Constituição de 1988, arts. 1º a 250", v: "cf2" },
  { id: "adct", nome: "ADCT", norma: "Ato das Disposições Constitucionais Transitórias", v: "cf2" },
  { id: "codigo-penal", nome: "Código Penal", norma: "Decreto-Lei nº 2.848/1940", v: "cp1" },
  { id: "codigo-processo-penal", nome: "Código de Processo Penal", norma: "Decreto-Lei nº 3.689/1941", v: "cpp1" },
  { id: "mandado-seguranca", nome: "Lei do Mandado de Segurança", norma: "Lei nº 12.016/2009", v: "cf1" },
  { id: "mandado-injuncao", nome: "Lei do Mandado de Injunção", norma: "Lei nº 13.300/2016", v: "cf1" },
  { id: "habeas-data", nome: "Lei do Habeas Data", norma: "Lei nº 9.507/1997", v: "cf1" },
  { id: "acao-popular", nome: "Lei da Ação Popular", norma: "Lei nº 4.717/1965", v: "cf1" },
  { id: "adi-adc-ado", nome: "Lei da ADI, ADO e ADC", norma: "Lei nº 9.868/1999", v: "cf1" },
  { id: "adpf", nome: "Lei da ADPF", norma: "Lei nº 9.882/1999", v: "cf1" },
  { id: "adi-interventiva", nome: "Lei da Representação Interventiva", norma: "Lei nº 12.562/2011", v: "cf1" },
  { id: "sumula-vinculante", nome: "Lei da Súmula Vinculante", norma: "Lei nº 11.417/2006", v: "cf1" },
  { id: "soberania-popular", nome: "Lei da Soberania Popular", norma: "Lei nº 9.709/1998", v: "cf1" },
  { id: "cpi", nome: "Lei das CPIs", norma: "Lei nº 1.579/1952", v: "cf1" },
  { nome: "Lei de Execução Penal", norma: "Lei nº 7.210/1984" },
  { nome: "Lei de Drogas", norma: "Lei nº 11.343/2006" },
  { nome: "Lei Maria da Penha", norma: "Lei nº 11.340/2006" },
  { nome: "Lei dos Crimes Hediondos", norma: "Lei nº 8.072/1990" },
  { nome: "Lei de Improbidade Administrativa", norma: "Lei nº 8.429/1992" },
  { nome: "Lei de Licitações e Contratos", norma: "Lei nº 14.133/2021" },
  { nome: "Estatuto da Criança e do Adolescente", norma: "Lei nº 8.069/1990" }
];
let leiFiltro = { q: "", estrela: false, notas: true };

function carregaLei(id, pronto) {
  const cat = LEIS_CATALOGO.find(l => l.id === id);
  if (!cat) return false;
  if (LEGISLACAO.some(l => l.id === id) && LEGIS_NOTAS[id]) { pronto(); return true; }
  let falta = 2;
  const fim = () => { if (--falta === 0) pronto(); };
  for (const arq of [id, id + "-notas"]) {
    const s = document.createElement("script");
    s.src = `materias/legislacao/${arq}.js?v=${cat.v}`;
    s.onload = fim;
    s.onerror = fim;
    document.head.appendChild(s);
  }
  return true;
}

const NUM_PAL = "um|uma|dois|duas|tr[êe]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|quatorze|catorze|quinze|dezesseis|dezoito|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|quinhentos|mil";
const RE_DESTAQUE = new RegExp(
  "(\\b\\d+(?:[.,]\\d+)?(?:\\/\\d+)?\\s*\\([^)]{1,60}\\)(?:\\s*(?:anos?|meses|m[êe]s|dias?|horas?|vezes|salários?[- ]m[íi]nimos?))?" +
  "|\\b(?:" + NUM_PAL + ")(?:\\s+e\\s+(?:" + NUM_PAL + "))?(?:\\s+(?:a|e)\\s+(?:" + NUM_PAL + ")(?:\\s+e\\s+(?:" + NUM_PAL + "))?)?\\s+(?:anos?|meses|dias?|horas?|salários?\\s+m[íi]nimos?|dias-multa)\\b" +
  "|\\b\\d+(?:[.,]\\d+)*(?:%|\\s+(?:anos?|meses|m[êe]s|dias?|horas?|turnos?|vezes|membros|habitantes|milh(?:ão|ões)|mil)\\b)" +
  "|\\b(?:um|dois)\\s+(?:sexto|quinto|quarto|terço|terços|sextos)\\b|\\bmetade\\b|\\bdobro\\b|\\btriplo\\b|\\b\\d+\\/\\d+\\b)" +
  "|(\\b(?:não|nem|salvo|exceto|ressalvad[oa]s?|sem|ainda que|embora|desde que|somente|só|apenas|vedad[oa]s?|independentemente|nunca|jamais)\\b)",
  "gi");

function destaqueLei(txt) {
  let h = H.esc(txt).replace(RE_DESTAQUE, (m, num, neg) => num ? `<span class="lnum">${m}</span>` : `<span class="lneg">${m}</span>`);
  h = h.replace(/^(Parágrafo único\.?\s*-?|§\s*\d+º?(?:-[A-Z])?\.?\s*-?|[IVXLCDM]+(?:-[A-Z])?\s*[-–]|[a-z]\)|Pena\s*[-–:])/, "<b>$1</b>");
  return h;
}

function linhaLei(l, i, art) {
  const [txt, nota] = l;
  const rev = nota && /revogad/i.test(nota) && txt.replace(/^(Art\.|§|[IVXL]+|[a-z]\)|Parágrafo único)[\s\dº°oA-Z.,–-]*$/i, "").trim() === "";
  const cls = i === 0 ? "lcap" : /^§|^Parágrafo/.test(txt) ? "lpar" : /^[IVXLCDM]+(?:-[A-Z])?\s*[-–]/.test(txt) ? "linc" : /^[a-z]\)/.test(txt) ? "lali" : /^Pena/.test(txt) ? "lpena" : "lpar";
  const rot = i === 0 ? `<b class="lart">Art. ${H.esc(art)}${/^\d$/.test(art) ? "º" : ""}${/^\d+$/.test(art) ? "" : ""}</b> ` : "";
  const corpo = rev ? `<s>${H.esc(txt || "")}</s> <span class="lrev">(${H.esc(nota)})</span>` : destaqueLei(txt) + (nota ? ` <span class="lred">(${H.esc(nota)})</span>` : "");
  return `<p class="${cls}${rev ? " lrevog" : ""}">${rot}${corpo}</p>`;
}

function artigoLei(it, notas) {
  const n = notas[it.a] || {};
  const linhas = it.l.map((l, i) => (it.s && it.s[i] ? `<p class="lrub">${H.esc(it.s[i])}</p>` : "") + linhaLei(l, i, it.a)).join("");
  const busca = H.semAcento(`art ${it.a} ${it.r || ""} ${it.l.map(l => l[0]).join(" ")} ${n.c ? n.c.replace(/<[^>]+>/g, " ") : ""} ${(n.j || []).join(" ").replace(/<[^>]+>/g, " ")}`);
  return `<article class="lartigo${n.e ? " lestrela" : ""}" id="lei-art-${H.esc(it.a)}" data-busca="${H.esc(busca)}" data-estrela="${n.e ? 1 : 0}">
    ${it.r ? `<p class="lrubrica">${H.esc(it.r)}</p>` : ""}
    <div class="ltexto">${n.e ? '<span class="lstar" title="Artigo muito cobrado">★</span>' : ""}${linhas}</div>
    ${n.c || n.s || n.j ? `<div class="lnota">${n.c ? `<p class="lnotaTit">Explicando</p>${n.c}` : ""}${n.j ? `<div class="ljur"><p class="lnotaTit">Jurisprudência</p>${n.j.map(s => `<p>${s}</p>`).join("")}</div>` : ""}${n.s ? `<div class="lsum">${n.s.map(s => `<p>${s}</p>`).join("")}</div>` : ""}</div>` : ""}
  </article>`;
}

function paginaLegislacao(id, aux) {
  if (aux) H = aux;
  const e = H.estatisticas();
  const leiId = id.startsWith("lei-") ? id.slice(4) : "";
  let centro;
  if (leiId) {
    const lei = LEGISLACAO.find(l => l.id === leiId);
    if (!lei || !LEGIS_NOTAS[leiId]) {
      if (!carregaLei(leiId, () => { if (location.hash === "#" + id) paginaLegislacao(id); })) { location.replace("#legislacao"); return; }
      centro = `<p class="ficha">Carregando a lei…</p>`;
    } else {
      const notas = LEGIS_NOTAS[leiId] || {};
      const nEstrela = Object.values(notas).filter(x => x.e).length;
      const heads = lei.itens.map((it, k) => it.h ? `<button type="button" data-ir="lei-h-${k}">${H.esc(it.h)}</button>` : "").join("");
      centro = `<div class="escolha noprint"><a href="#legislacao">← Legislação</a></div>
      <header class="ficha leiCapa"><small>LEGISLAÇÃO EXPLICADA</small><h1>${H.esc(lei.nome)}</h1><p>${H.esc(lei.norma)}. ${H.esc(lei.aviso || "Texto compilado conforme a fonte oficial, com destaques e comentários do Aprovadex.")} <a href="${H.esc(lei.fonte)}" target="_blank" rel="noopener">Ver no Planalto</a></p>
      <p class="legenda"><span class="lnum">números e prazos</span> <span class="lneg">negações e exceções</span> <span class="lstarL">★ mais cobrados</span> <span class="lredL">(redação e revogações)</span></p></header>
      <div class="leiBarra noprint"><input id="leiBusca" type="search" class="busca" placeholder="Buscar artigo ou palavra (ex.: 121, peculato, prescrição)" value="${H.esc(leiFiltro.q)}" aria-label="Buscar na lei">
        <label><input type="checkbox" id="leiEstrela" ${leiFiltro.estrela ? "checked" : ""}> Só os ${nEstrela} mais cobrados</label>
        <label><input type="checkbox" id="leiNotas" ${leiFiltro.notas ? "checked" : ""}> Mostrar comentários</label></div>
      <details class="ficha leiSumario noprint"><summary>Sumário da lei</summary><div>${heads}</div></details>
      <div id="leiCorpo" class="leiCorpo${leiFiltro.notas ? "" : " semNotas"}">${lei.itens.map((it, k) => it.h ? `<h2 class="ltit" id="lei-h-${k}">${H.esc(it.h)}</h2>` : artigoLei(it, notas)).join("")}</div>
      <p id="leiVazio" class="ficha" hidden>Nenhum artigo encontrado.</p>`;
    }
  } else {
    centro = `<h1>Legislação explicada</h1>
    <p class="ficha">A lei seca, artigo por artigo, com os pontos de prova destacados: números e prazos em roxo, negações e exceções em laranja, estrela nos artigos mais cobrados e um comentário explicando o que cada dispositivo quer dizer, com as súmulas relacionadas.</p>
    ${LEIS_CATALOGO.map(l => l.id ? `<a class="ficha leiCard" href="#lei-${l.id}"><b>${H.esc(l.nome)}</b><small>${H.esc(l.norma)} · disponível</small></a>` : `<div class="ficha leiCard breve"><b>${H.esc(l.nome)}</b><small>${H.esc(l.norma)} · em preparação</small></div>`).join("")}`;
  }
  H.$("#main").innerHTML = `<div class="rede"><div class="lateral" tabindex="0" role="navigation" aria-label="Menu lateral"><nav>${H.navegacao("")}</nav>
    <a href="#legislacao" aria-current="page">${H.ico("lei")} Legislação</a><a href="#apostilas">${H.ico("livro")} Apostilas</a><a href="#edital">${H.ico("questao")} Edital</a><a href="#plano">${H.ico("raio")} Plano de estudos</a><a href="#materias">${H.ico("livro")} Matérias</a><a href="#comunidade">${H.ico("nota")} Comunidade</a></div>
    <div class="centro">${centro}</div><div class="direita">${H.painelPessoal(e)}</div></div>`;
  const corpo = H.$("#leiCorpo");
  if (!corpo) return;
  const filtra = () => {
    const q = H.semAcento(leiFiltro.q.trim());
    const nArt = /^(art\.?\s*)?(\d+(-[a-z])*)$/i.exec(leiFiltro.q.trim());
    let vis = 0;
    corpo.querySelectorAll(".lartigo").forEach(a => {
      let ok = !leiFiltro.estrela || a.dataset.estrela === "1";
      if (ok && q) ok = nArt ? (a.id === "lei-art-" + nArt[2].toUpperCase() || (!nArt[3] && a.id.startsWith("lei-art-" + nArt[2] + "-"))) : a.dataset.busca.includes(q);
      a.hidden = !ok; vis += ok;
    });
    corpo.querySelectorAll(".ltit").forEach(h => h.hidden = !!(q || leiFiltro.estrela));
    H.$("#leiVazio").hidden = vis > 0;
  };
  H.$("#leiBusca").oninput = ev => { leiFiltro.q = ev.target.value; filtra(); };
  H.$("#leiEstrela").onchange = ev => { leiFiltro.estrela = ev.target.checked; filtra(); };
  H.$("#leiNotas").onchange = ev => { leiFiltro.notas = ev.target.checked; corpo.classList.toggle("semNotas", !leiFiltro.notas); };
  document.querySelectorAll("[data-ir]").forEach(b => b.onclick = () => { leiFiltro.q = ""; leiFiltro.estrela = false; H.$("#leiBusca").value = ""; H.$("#leiEstrela").checked = false; filtra(); document.getElementById(b.dataset.ir)?.scrollIntoView({ behavior: "smooth" }); });
  filtra();
}
