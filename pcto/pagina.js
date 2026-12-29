// Aba do concurso PC-TO, Oficial Investigador. Rotas: #concurso-pcto, #concurso-pcto-<matéria> e #concurso-pcto-redacao.
window.paginaPcto = function (id, H) {
  const { esc, ico, st, salvar, acha, nQ, moldura } = H, D = window.PCTO_CONCURSO, L = window.PCTO_LEIS, R = "concurso-pcto";
  const feitos = st.pcto ||= {}, sub = id.slice(R.length + 1);
  const chave = (m, n) => m.id + "." + n, nFeitos = m => m.passos.filter((p, n) => feitos[chave(m, n)]).length;
  const itensDe = m => {
    const txt = " " + window.PCTO26.pctoinvestigador.blocos.find(b => b[0] === m.bloco)[1].join(" ");
    return txt.split(/\s(?=\d+(?:\.\d+)? [A-ZÁÉÍÓÚÂÊÔÃ])/).map(s => s.trim()).filter(Boolean).map(s => { const k = s.indexOf(" "); return { n: s.slice(0, k), t: s.slice(k + 1) }; });
  };
  const topo = n => +n.split(".")[0];
  const pdf = (m, l) => `<li><a href="pcto/lei-seca/${m.id}/${l[0]}" target="_blank" rel="noopener">${esc(l[1])}</a> <span>PDF · ${l[3]} páginas</span></li>`;
  const css = `<style>
.centro>h2{margin:26px 0 12px}.centro>.base{margin-bottom:16px}
.pc-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr));gap:12px;margin:0 0 22px}
.rede .pc-c{display:flex;gap:12px;align-items:center;padding:14px;border:1px solid var(--line);border-radius:16px;background:var(--bg);text-decoration:none;color:var(--ink)}
.pc-c:hover{border-color:var(--c)}.pc-c .sig{width:44px;height:44px}.pc-c>span:last-child{flex:1}.pc-c b{display:block;line-height:1.25}
.pc-b{display:block;height:6px;border-radius:3px;background:var(--soft);margin-top:8px;overflow:hidden}.pc-b i{display:block;height:100%;background:var(--ok)}
.pc-d{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0}.pc-d dt{font-weight:700}.pc-d dd{margin:0}
.pc-l{list-style:none;margin:8px 0 0;padding:0}.pc-l li{padding:9px 0;border-top:1px solid var(--line)}.pc-l span{color:var(--mute);font-size:13px}
.pc-i{margin:8px 0 0;padding:0;list-style:none}.pc-i li{margin:5px 0;overflow-wrap:anywhere}.pc-i .s{padding-left:18px}
.pc-p h3{display:flex;gap:10px;align-items:baseline;font-size:19px}.pc-p h3 i{font-style:normal;color:var(--mute);font-size:14px;flex:none}
.pc-p h4{font-size:14px;margin:16px 0 4px;color:var(--h)}.pc-p p{margin:4px 0}
.pc-ok{display:flex;gap:10px;align-items:center;margin-top:16px;min-height:44px;font-weight:650;cursor:pointer}.pc-ok input{width:22px;height:22px;margin:0;flex:none;accent-color:var(--ok)}
</style>`;
  const volta = `<div class="links" style="margin-bottom:14px"><a href="#${R}">← Todas as matérias do concurso</a></div>`;
  const mat = D.materias.find(m => m.id === sub);
  if (sub && !mat && sub !== "redacao") { location.replace("#" + R); return; }

  if (sub === "redacao") {
    const r = D.redacao;
    moldura(R, `${css}${volta}<h1>Redação</h1>
    <section class="ficha txt"><details><summary><b>Guia: o que a banca pede e como construir</b></summary>${r.guia}</details></section>
    <section class="ficha"><h3>Folha de treino</h3><p>Quinze linhas numeradas, espaço para rascunho e tabela de correção.</p><a class="ir" href="${r.folha}" target="_blank" rel="noopener">Abrir a folha em PDF</a></section>
    <h2>${r.temas.length} temas para treinar</h2><p class="base">Seis já foram cobrados pelo Cebraspe em polícias civis; os outros são apostas com base no edital. Escreva à mão, em até 55 minutos e 15 linhas, sem consulta. Só depois abra a conferência. Em todos, 1 ponto fica para apresentação e estrutura.</p>
    ${r.temas.map((t, n) => `<article class="ficha pc-p"><h3><i>${n + 1}</i>${esc(t[0])}</h3><small>${esc(t[1])}${t[2] ? ` · <a href="${t[2]}" target="_blank" rel="noopener">prova original</a>` : ""}</small>
      <ol>${t[3].map(x => `<li>${esc(x.replace(/\[([\d,]+)\]$/, "($1 pontos)"))}</li>`).join("")}</ol>
      <details><summary><b>Conferência: abra só depois de escrever</b></summary><ul>${t[4].map(x => `<li>${x}</li>`).join("")}</ul>${t[5] ? `<p><a href="${t[5]}" target="_blank" rel="noopener">Comparar com a referência</a></p>` : ""}</details></article>`).join("")}`);
    return;
  }

  if (mat) {
    const itens = itensDe(mat), leis = L[mat.id] || [], usadas = new Set();
    const passos = mat.passos.map(([tit, nums, onde, aulas], n) => {
      const doPasso = leis.filter(l => l[2].some(i => nums.includes(topo(i))));
      doPasso.forEach(l => usadas.add(l));
      const as = (aulas || []).map(acha).filter(x => x && x.t.status === "pronto");
      return `<article class="ficha pc-p"><h3><i>Passo ${n + 1}</i>${esc(tit)}</h3>
        <h4>O que o edital pede</h4><ul class="pc-i">${nums.flatMap(k => itens.filter(i => topo(i.n) === k)).map(i => `<li class="${i.n.includes(".") ? "s" : ""}"><b>${i.n}</b> ${esc(i.t)}</li>`).join("")}</ul>
        ${onde ? `<h4>Onde estudar de graça</h4><p>${onde}</p>` : ""}
        ${as.length ? `<h4>Aulas no Aprovadex</h4><ul class="pc-l">${as.map(({ t }) => `<li><a href="#${t.id}">${esc(t.titulo)}</a>${nQ(t) ? ` · <a href="#praticar-${t.id}">${nQ(t)} questões</a>` : ""}</li>`).join("")}</ul>` : ""}
        ${doPasso.length ? `<h4>Lei seca</h4><ul class="pc-l">${doPasso.map(l => pdf(mat, l)).join("")}</ul>` : ""}
        <label class="pc-ok"><input type="checkbox" data-pc="${chave(mat, n)}" ${feitos[chave(mat, n)] ? "checked" : ""}> Passo estudado</label></article>`;
    }).join("");
    const consulta = leis.filter(l => !usadas.has(l));
    moldura(R, `${css}${volta}<h1>${esc(mat.nome)}</h1><p class="base">${mat.q} das 80 questões da prova. ${esc(mat.intro)}</p>
      ${mat.apostila ? `<section class="ficha"><h3>Apostila gratuita</h3>${mat.apostila === "preparo" ? "<p>Em preparação, com teoria e questões comentadas. Ela aparece aqui quando ficar pronta.</p>" : `<p>${esc(mat.apostila.desc)}</p><a class="ir" href="pcto/apostilas/${mat.apostila.arq}" target="_blank" rel="noopener">Abrir a apostila em PDF</a>${mat.apostila.simulado && acha(mat.apostila.simulado) ? ` <a class="ir" style="margin-top:8px" href="#praticar-${mat.apostila.simulado}">Fazer o simulado</a>` : ""}`}</section>` : ""}
      ${passos}
      ${consulta.length ? `<section class="ficha"><h3>Textos completos, para consulta</h3><ul class="pc-l">${consulta.map(l => pdf(mat, l)).join("")}</ul></section>` : ""}
      <section class="ficha"><h3>Pontos que pedem mais atenção</h3><ul>${mat.atencao.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
      ${volta}`);
    document.querySelectorAll("[data-pc]").forEach(c => c.onchange = () => { feitos[c.dataset.pc] = c.checked; salvar(); });
    return;
  }

  const total = D.materias.reduce((n, m) => n + m.passos.length, 0), ok = D.materias.reduce((n, m) => n + nFeitos(m), 0);
  const nLeis = Object.values(L).reduce((n, x) => n + x.length, 0);
  const dias = Math.ceil((new Date("2027-04-25T00:00:00") - Date.now()) / 864e5);
  moldura(R, `${css}<section class="heroAzul"><div class="sobre">Concurso PC-TO · Cebraspe</div><h1>Oficial Investigador de Polícia Civil</h1>
    <p>${D.materias.length} matérias do edital, em passos de estudo, com ${nLeis} PDFs de lei seca e a redação.</p>
    <div class="heroStats"><div><strong>${dias > 0 ? dias : "—"}</strong><span>dias até a prova</span></div><div><strong>${ok}<small>/${total}</small></strong><span>passos estudados</span></div><div><strong>80</strong><span>questões</span></div></div></section>
    <h2>Matérias</h2><div class="pc-g">${D.materias.map(m => `<a class="pc-c" href="#${R}-${m.id}" style="--c:${m.cor}"><span class="sig">${m.sigla}</span><span><b>${esc(m.nome)}</b><small>${m.q} questões · ${nFeitos(m)}/${m.passos.length} passos</small><i class="pc-b"><i style="width:${100 * nFeitos(m) / m.passos.length}%"></i></i></span></a>`).join("")}
    <a class="pc-c" href="#${R}-redacao" style="--c:#ff6a4d"><span class="sig">Red</span><span><b>Redação</b><small>20 pontos · guia e ${D.redacao.temas.length} temas</small></span></a></div>
    <section class="ficha"><h3>Datas previstas</h3><dl class="pc-d"><dt>11/1 a 1º/2</dt><dd>Inscrição e pedido de isenção, das 10h do primeiro dia às 18h do último (Brasília)</dd><dt>Até 26/2</dt><dd>Pagamento da taxa de R$ 220</dd><dt>12/4</dt><dd>Locais de prova</dd><dt>25/4/2027</dt><dd>Prova objetiva e redação</dd></dl>
    <p><small>As datas podem mudar. Confira na <a href="https://www.cebraspe.org.br/concursos/pc_to_26_oficial" target="_blank" rel="noopener">página oficial do Cebraspe</a>.</small></p></section>
    <section class="ficha"><h3>Como é a prova</h3><p>São 80 questões de múltipla escolha, de A a E, sem desconto por erro. É preciso acertar pelo menos 40. A redação tem até 15 linhas e exige no mínimo 10 dos 20 pontos.</p>
    <a class="ir" href="#planejar-pctoinvestigador">Montar meu cronograma</a></section>
    <section class="ficha"><h3>Mudanças recentes que caem</h3><ul>
      <li>A Emenda Constitucional 142, de 3/12/2026, reescreveu o art. 144 da Constituição.</li>
      <li>A Lei 15.587, de 15/12/2026, mudou penas da Lei de Crimes Ambientais.</li>
      <li>A Lei 15.358/2026 criou o marco legal do combate ao crime organizado.</li>
      <li>O Decreto 12.975/2026 alterou o regulamento do Marco Civil da Internet.</li></ul>
      <p><small>Vale a legislação em vigor até a publicação do edital, em 17/12/2026 (item 18.32). Os PDFs trazem essas mudanças e avisam o que veio depois. Texto consultado em 29/12/2026.</small></p></section>`);
};
