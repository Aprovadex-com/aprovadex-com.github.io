// Direito Processual Penal
(window.MATERIAS = window.MATERIAS || []).push({
  id: "processo-penal",
  nome: "Processo Penal",
  leis: [
    { nome: "Código de Processo Penal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689compilado.htm" },
    { nome: "Código Penal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" },
    { nome: "Constituição Federal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" }
  ],
  topicos: [
    {
      id: "pp-inquerito",
      titulo: "Inquérito policial",
      status: "pronto",
      base: "CPP, arts. 3º-A a 3º-F e 4º a 23; Lei 12.830/2013; Súmula Vinculante 14",
      atualizacao: "Inclui as alterações da Lei 13.964/2019 (Pacote Anticrime) e o julgamento das ADIs 6298, 6299, 6300 e 6305 pelo STF, concluído em 2023.",
      resumo: `
<h3>Conceito e natureza</h3>
<p>O inquérito policial é procedimento administrativo, conduzido pela polícia judiciária, destinado a reunir elementos de informação sobre a autoria e a materialidade da infração penal, para subsidiar a formação da <i>opinio delicti</i> do titular da ação penal. Não é processo: nele não há acusação formal, e por isso não incidem plenamente o contraditório e a ampla defesa.</p>

<h3>Características</h3>
<p>É <b>escrito</b> (art. 9º), <b>sigiloso</b> (art. 20), <b>inquisitivo</b>, <b>oficioso</b> nos crimes de ação pública incondicionada, <b>indisponível</b> para a autoridade policial, que não pode mandar arquivar os autos (art. 17), e <b>dispensável</b>, pois a denúncia pode basear-se em outras peças de informação (arts. 12, 39, § 5º, e 46, § 1º).</p>
<p>O sigilo não alcança o defensor quanto aos elementos já documentados:</p>
<blockquote><b>Súmula Vinculante 14.</b> É direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, já documentados em procedimento investigatório realizado por órgão com competência de polícia judiciária, digam respeito ao exercício do direito de defesa.</blockquote>

<h3>Instauração (art. 5º)</h3>
<p>Nos crimes de ação pública incondicionada, o inquérito é iniciado de ofício, mediante requisição do Ministério Público ou da autoridade judiciária, ou a requerimento do ofendido ou de quem tiver qualidade para representá-lo. Com o art. 3º-A do CPP, que veda a iniciativa do juiz na fase de investigação, a requisição judicial passou a ser vista pela doutrina como incompatível com o sistema acusatório.</p>
<p>Na ação pública <b>condicionada</b>, o inquérito não pode ser iniciado sem a representação do ofendido ou a requisição do Ministro da Justiça (§ 4º). Na ação <b>privada</b>, depende de requerimento de quem tenha qualidade para intentá-la (§ 5º). Do despacho que indeferir o requerimento de abertura cabe recurso para o chefe de Polícia (§ 2º).</p>

<h3>Prazos de conclusão</h3>
<p>Pela regra geral do CPP (art. 10), o inquérito termina em <b>10 dias</b> se o indiciado estiver preso, contado o prazo da execução da prisão, e em <b>30 dias</b> se estiver solto. Estando solto e sendo o fato de difícil elucidação, a autoridade pode requerer ao juiz a devolução dos autos para novas diligências (§ 3º).</p>
<div class="tabela scroll"><table><thead><tr><th>Hipótese</th><th>Preso</th><th>Solto</th></tr></thead><tbody>
<tr><td>Regra do CPP (art. 10)</td><td>10 dias</td><td>30 dias</td></tr>
<tr><td>Justiça Federal (Lei 5.010/1966, art. 66)</td><td>15 + 15 dias</td><td>30 dias</td></tr>
<tr><td>Lei de Drogas (Lei 11.343/2006, art. 51)</td><td>30 dias, duplicáveis</td><td>90 dias, duplicáveis</td></tr>
</tbody></table></div>

<h3>Indiciamento</h3>
<p>O indiciamento é ato privativo do delegado de polícia, que se dá por ato fundamentado, mediante análise técnico-jurídica do fato, indicando autoria, materialidade e suas circunstâncias (Lei 12.830/2013, art. 2º, § 6º).</p>

<h3>Arquivamento</h3>
<p>A autoridade policial não pode arquivar o inquérito (art. 17). Com a redação dada pela Lei 13.964/2019, o art. 28 do CPP passou a prever que, ordenado o arquivamento, o Ministério Público comunicará à vítima, ao investigado e à autoridade policial e encaminhará os autos à instância de revisão ministerial para fins de homologação.</p>
<div class="atual"><b>Ponto de atualização.</b> No julgamento das ADIs 6298, 6299, 6300 e 6305, o STF conferiu interpretação conforme ao art. 28: o Ministério Público, ao se manifestar pelo arquivamento, submete sua manifestação ao juiz competente e comunica a vítima, o investigado e a autoridade policial. O juiz, verificando patente ilegalidade ou teratologia no ato de arquivamento, pode submeter a matéria à revisão da instância competente do órgão ministerial.</div>
<p>Depois de arquivado o inquérito, a autoridade policial poderá proceder a novas pesquisas se de outras provas tiver notícia (art. 18). A ação penal, porém, só pode ser iniciada com novas provas (Súmula 524 do STF). O arquivamento fundado em atipicidade do fato ou em extinção da punibilidade faz coisa julgada material.</p>

<h3>Valor probatório</h3>
<p>O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas (art. 155). Eventuais vícios do inquérito, em regra, não contaminam a ação penal.</p>

<h3>Juiz das garantias (arts. 3º-A a 3º-F)</h3>
<p>O juiz das garantias é responsável pelo controle da legalidade da investigação criminal e pela salvaguarda dos direitos individuais (art. 3º-B).</p>
<div class="atual"><b>Ponto de atualização.</b> O STF declarou constitucional o instituto e fixou sua implantação obrigatória no prazo de 12 meses, prorrogável uma vez por igual período. Entre outros pontos, o Tribunal assentou que a competência do juiz das garantias cessa com o <b>oferecimento</b> da denúncia (e não com o recebimento), declarou inconstitucional a regra de impedimento do art. 3º-D e afastou a aplicação do instituto aos processos de competência originária dos tribunais, aos do Tribunal do Júri, aos casos de violência doméstica e familiar e às infrações de menor potencial ofensivo.</div>

<h3>Incomunicabilidade</h3>
<p>A incomunicabilidade do indiciado prevista no art. 21 do CPP é considerada não recepcionada pela Constituição, que a veda até mesmo durante o estado de defesa (CF, art. 136, § 3º, IV).</p>
`,
      mapa: {
        t: "Inquérito policial",
        c: [
          { t: "Natureza", c: [{ t: "Procedimento administrativo" }, { t: "Não é processo" }, { t: "Elementos informativos" }] },
          { t: "Características", c: [{ t: "Escrito (art. 9º)" }, { t: "Sigiloso (art. 20)", c: [{ t: "SV 14: acesso do defensor" }] }, { t: "Inquisitivo" }, { t: "Oficioso" }, { t: "Indisponível (art. 17)" }, { t: "Dispensável" }] },
          { t: "Instauração (art. 5º)", c: [{ t: "Incondicionada: de ofício, requisição do MP, requerimento" }, { t: "Condicionada: representação ou requisição do MJ" }, { t: "Privada: requerimento do ofendido" }, { t: "Indeferimento: recurso ao chefe de Polícia" }] },
          { t: "Prazos", c: [{ t: "CPP: 10 preso / 30 solto" }, { t: "Federal: 15 + 15 preso" }, { t: "Drogas: 30 / 90, duplicáveis" }] },
          { t: "Indiciamento", c: [{ t: "Privativo do delegado" }, { t: "Ato fundamentado (Lei 12.830/2013)" }] },
          { t: "Arquivamento", c: [{ t: "Delegado não arquiva" }, { t: "Art. 28 + interpretação do STF" }, { t: "Novas provas (art. 18; Súm. 524 STF)" }, { t: "Atipicidade: coisa julgada material" }] },
          { t: "Valor probatório", c: [{ t: "Art. 155: não exclusivamente" }, { t: "Ressalva: cautelares, não repetíveis, antecipadas" }] },
          { t: "Juiz das garantias", c: [{ t: "Constitucional e obrigatório (STF)" }, { t: "Cessa com o oferecimento da denúncia" }, { t: "Não se aplica: Júri, originárias, violência doméstica, menor potencial" }] }
        ]
      },
      questoes: [
        { tipo: "ce", enunciado: "A autoridade policial poderá mandar arquivar autos de inquérito quando concluir pela atipicidade do fato investigado.", gabarito: false, comentario: "Errado. Nos termos do art. 17 do CPP, a autoridade policial não poderá mandar arquivar autos de inquérito, qualquer que seja o fundamento." },
        { tipo: "ce", enunciado: "Nos crimes de ação penal pública condicionada à representação, o inquérito policial não poderá ser iniciado sem ela.", gabarito: true, comentario: "Certo. É a previsão do art. 5º, § 4º, do CPP." },
        { tipo: "ce", enunciado: "O sigilo do inquérito policial é oponível ao defensor do investigado em relação aos elementos de prova já documentados nos autos.", gabarito: false, comentario: "Errado. A Súmula Vinculante 14 garante ao defensor acesso amplo aos elementos já documentados que digam respeito ao exercício do direito de defesa. Diligências em andamento podem permanecer sob sigilo." },
        { tipo: "ce", enunciado: "Segundo o entendimento do STF no julgamento das ações que impugnaram o Pacote Anticrime, a competência do juiz das garantias cessa com o recebimento da denúncia.", gabarito: false, comentario: "Errado. O STF conferiu interpretação conforme ao art. 3º-C do CPP para fixar que a competência do juiz das garantias cessa com o oferecimento da denúncia." },
        { tipo: "ce", enunciado: "O juiz pode fundamentar a condenação exclusivamente em elementos informativos colhidos no inquérito policial, desde que corroborados pela confissão extrajudicial.", gabarito: false, comentario: "Errado. O art. 155 do CPP veda a fundamentação exclusiva nos elementos informativos da investigação, ressalvando apenas as provas cautelares, não repetíveis e antecipadas. A confissão extrajudicial também é elemento colhido na investigação." },
        { tipo: "me", enunciado: "De acordo com a regra geral do CPP, o inquérito policial deverá terminar, estando o indiciado preso, no prazo de:", alternativas: ["5 dias", "10 dias", "15 dias", "30 dias", "90 dias"], gabarito: 1, comentario: "Art. 10 do CPP: 10 dias se preso, contado o prazo a partir do dia em que se executar a prisão, e 30 dias se solto." },
        { tipo: "me", enunciado: "Arquivado o inquérito policial por falta de base para a denúncia, é correto afirmar que:", alternativas: [
          "a decisão faz coisa julgada material e impede nova investigação.",
          "a autoridade policial poderá proceder a novas pesquisas se tiver notícia de outras provas.",
          "o Ministério Público poderá oferecer denúncia a qualquer tempo, independentemente de novas provas.",
          "o ofendido poderá ajuizar ação penal privada subsidiária da pública.",
          "o delegado de polícia deverá homologar o arquivamento."
        ], gabarito: 1, comentario: "Art. 18 do CPP. A ação penal, contudo, só poderá ser iniciada com novas provas (Súmula 524 do STF). Não cabe ação privada subsidiária, pois não houve inércia do MP." },
        { tipo: "ce", enunciado: "O indiciamento é ato privativo do delegado de polícia e deve ser fundamentado, mediante análise técnico-jurídica do fato.", gabarito: true, comentario: "Certo. É o que prevê o art. 2º, § 6º, da Lei 12.830/2013." }
      ]
    },
    { id: "pp-principios", titulo: "Princípios e sistemas processuais", status: "pendente" },
    { id: "pp-acao", titulo: "Ação penal", status: "pendente" },
    { id: "pp-anpp", titulo: "Acordo de não persecução penal", status: "pendente" },
    { id: "pp-competencia", titulo: "Jurisdição e competência", status: "pendente" },
    { id: "pp-provas", titulo: "Provas", status: "pendente" },
    { id: "pp-prisoes", titulo: "Prisões e medidas cautelares", status: "pendente" },
    { id: "pp-procedimentos", titulo: "Procedimentos e Tribunal do Júri", status: "pendente" },
    { id: "pp-nulidades", titulo: "Nulidades", status: "pendente" },
    { id: "pp-recursos", titulo: "Recursos e ações autônomas", status: "pendente" }
  ]
});
