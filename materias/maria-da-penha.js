// Lei Maria da Penha (Lei 11.340/2006)
// Matéria criada aqui, com cinco tópicos prontos, questões no estilo das bancas e flashcards.
// Texto próprio do Aprovadex, a partir da lei e da doutrina indicada em cada tópico.
(function () {
  const M = (window.MATERIAS = window.MATERIAS || []);
  if (M.some(x => x.id === "maria-da-penha")) return;
  const LEI = { nome: "Lei 11.340/2006: Lei Maria da Penha (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm" };
  const DOUTRINA = "CUNHA, Rogério Sanches; PINTO, Ronaldo Batista. Violência doméstica: Lei Maria da Penha comentada artigo por artigo. 16. ed. São Paulo: JusPodivm, 2025.";
  const ce = (enunciado, gabarito, dif, comentario) => ({ tipo: "ce", enunciado, gabarito, dif, comentario, fonte: "Questão autoral do Aprovadex · estilo Cebraspe" });
  const me = (enunciado, alternativas, gabarito, dif, comentario) => ({ tipo: "me", enunciado, alternativas, gabarito, dif, comentario, fonte: "Questão autoral do Aprovadex · estilo FGV" });
  const fc = (enunciado, gabarito, comentario, e, x, p) => ({ tipo: "ce", enunciado, gabarito, comentario, explica: { e, x, p }, fonte: "Flashcard Aprovadex" });

  const topicos = [
  {
    id: "maria-da-penha-1",
    titulo: "Conceito, âmbito de aplicação e formas de violência",
    base: "Lei 11.340/2006, arts. 1º a 8º e 40-A",
    resumo: `
<p><b>Roteiro da aula.</b> Antes de falar em medida protetiva ou em processo, a prova quer saber quando a lei se aplica. Vamos ver: (1) a finalidade da lei; (2) o conceito de violência doméstica e familiar; (3) os três âmbitos do art. 5º; (4) quem pode ser vítima e quem pode ser agressor; (5) as cinco formas de violência do art. 7º; (6) as políticas de prevenção; e (7) um quadro de revisão.</p>

<h3>1. Para que serve a lei</h3>
<p>A Lei 11.340/2006 cria mecanismos para <b>coibir e prevenir</b> a violência doméstica e familiar contra a mulher, com fundamento no art. 226, § 8º, da Constituição e nos tratados internacionais assinados pelo Brasil. Ela não é só uma lei penal. Tem normas de assistência social, saúde, segurança pública, processo civil e processo penal. Por isso aparece em editais de Penal, Processo Penal, Direitos Humanos e Defensoria.</p>
<p>O art. 6º diz que a violência doméstica e familiar contra a mulher é uma das formas de <b>violação dos direitos humanos</b>. Guarde essa frase, porque as bancas costumam copiá-la.</p>

<h3>2. O conceito</h3>
<blockquote><b>Art. 5º.</b> Para os efeitos desta Lei, configura violência doméstica e familiar contra a mulher qualquer ação ou omissão baseada no gênero que lhe cause morte, lesão, sofrimento físico, sexual ou psicológico e dano moral ou patrimonial.</blockquote>
<p>Note os elementos: <b>ação ou omissão</b>, <b>baseada no gênero</b> e um resultado (morte, lesão, sofrimento ou dano). A Lei 14.550/2023 incluiu o art. 40-A, que manda aplicar a lei a todas as situações do art. 5º <b>independentemente da causa ou da motivação</b> dos atos e da condição do ofensor ou da ofendida. Com isso, perdeu força a tese de que seria preciso provar, em cada caso, uma motivação especial de gênero.</p>

<h3>3. Os três âmbitos do art. 5º</h3>
<ul>
<li><b>Unidade doméstica (inciso I):</b> espaço de convívio permanente de pessoas, com ou sem vínculo familiar, inclusive as esporadicamente agregadas. Exemplo: a empregada doméstica que mora no emprego.</li>
<li><b>Família (inciso II):</b> comunidade de indivíduos que são ou se consideram aparentados, por laços naturais, por afinidade ou por vontade expressa. Exemplo: agressão do filho contra a mãe, do irmão contra a irmã.</li>
<li><b>Relação íntima de afeto (inciso III):</b> qualquer relação em que o agressor conviva ou tenha convivido com a ofendida, <b>independentemente de coabitação</b>. Namorados e ex-namorados entram aqui.</li>
</ul>
<div class="alerta"><b>Súmula 600 do STJ:</b> para a configuração da violência doméstica e familiar prevista no art. 5º, não se exige a coabitação entre autor e vítima.</div>
<p>O parágrafo único do art. 5º completa: as relações pessoais enunciadas <b>independem de orientação sexual</b>. Assim, a lei protege a mulher agredida pela companheira.</p>

<h3>4. Sujeitos</h3>
<p><b>Vítima:</b> sempre mulher. O STJ (REsp 1.977.124, Sexta Turma, 2022) reconheceu a aplicação da lei à <b>mulher transexual</b>, porque o critério é o gênero, e não o sexo biológico.</p>
<p><b>Agressor:</b> pode ser homem ou mulher. O que importa é a vítima mulher no contexto do art. 5º. A mãe que agride a filha, ou a companheira que agride a companheira, também responde nos termos da lei.</p>

<h3>5. As cinco formas de violência (art. 7º)</h3>
<ul>
<li><b>Física:</b> ofensa à integridade ou à saúde corporal.</li>
<li><b>Psicológica:</b> dano emocional, diminuição da autoestima, controle de ações e decisões por ameaça, constrangimento, humilhação, manipulação, isolamento, vigilância constante, perseguição, chantagem, ridicularização, entre outras condutas. A Lei 14.188/2021 criou o crime de violência psicológica contra a mulher no art. 147-B do Código Penal.</li>
<li><b>Sexual:</b> constranger a presenciar, manter ou participar de relação sexual não desejada; impedir o uso de método contraceptivo; forçar matrimônio, gravidez, aborto ou prostituição; limitar direitos sexuais e reprodutivos.</li>
<li><b>Patrimonial:</b> retenção, subtração, destruição de objetos, instrumentos de trabalho, documentos, bens e recursos econômicos.</li>
<li><b>Moral:</b> calúnia, difamação ou injúria.</li>
</ul>
<div class="alerta">O rol do art. 7º é <b>exemplificativo</b>: a lei usa a expressão "entre outras".</div>

<h3>6. Prevenção e assistência</h3>
<p>Os arts. 8º e 9º preveem políticas integradas entre Judiciário, Ministério Público, Defensoria, segurança pública, saúde e assistência social. Entre as medidas de assistência do art. 9º, o juiz assegura à mulher a <b>manutenção do vínculo trabalhista</b>, quando necessário o afastamento do local de trabalho, por <b>até seis meses</b>, e o acesso prioritário à remoção quando servidora pública.</p>

<h3>7. Quadro de revisão</h3>
<ul>
<li>Lei protege a mulher; o agressor pode ser homem ou mulher.</li>
<li>Três âmbitos: unidade doméstica, família, relação íntima de afeto.</li>
<li>Relação íntima de afeto dispensa coabitação (Súmula 600 do STJ).</li>
<li>Cinco formas: física, psicológica, sexual, patrimonial e moral, em rol exemplificativo.</li>
<li>Art. 40-A: aplica-se independentemente da causa ou da motivação.</li>
</ul>`,
    mapa: { t: "Âmbito e formas", c: [
      { t: "Conceito", c: [{ t: "Ação ou omissão" }, { t: "Baseada no gênero" }, { t: "Art. 40-A: qualquer motivação" }] },
      { t: "Âmbitos", c: [{ t: "Unidade doméstica" }, { t: "Família" }, { t: "Relação íntima de afeto" }] },
      { t: "Sujeitos", c: [{ t: "Vítima mulher, inclusive trans" }, { t: "Agressor homem ou mulher" }] },
      { t: "Formas", c: [{ t: "Física" }, { t: "Psicológica" }, { t: "Sexual" }, { t: "Patrimonial" }, { t: "Moral" }] }
    ] },
    questoes: [
      ce("Para a configuração da violência doméstica no âmbito de relação íntima de afeto, exige-se que agressor e vítima residam ou tenham residido sob o mesmo teto.", false, "fácil", "Errado. O art. 5º, III, dispensa a coabitação, e a Súmula 600 do STJ confirma esse entendimento."),
      ce("As relações pessoais enunciadas no art. 5º da Lei Maria da Penha independem de orientação sexual.", true, "fácil", "Certo. É o texto do parágrafo único do art. 5º."),
      ce("A Lei Maria da Penha somente se aplica quando o agressor for do sexo masculino.", false, "fácil", "Errado. O sujeito passivo é a mulher; o sujeito ativo pode ser homem ou mulher, desde que presente o contexto do art. 5º."),
      ce("A retenção de documentos pessoais da mulher pelo companheiro, para impedir que ela deixe a residência, configura violência patrimonial nos termos da Lei 11.340/2006.", true, "média", "Certo. O art. 7º, IV, inclui a retenção de documentos pessoais entre as formas de violência patrimonial."),
      ce("O rol de formas de violência doméstica previsto no art. 7º da Lei Maria da Penha é taxativo.", false, "média", "Errado. O caput do art. 7º usa a expressão \"entre outras\", o que torna o rol exemplificativo."),
      me("Joana, 30 anos, foi agredida verbalmente e humilhada em público pelo ex-namorado, com quem nunca morou, poucos dias depois do término. Considerando a Lei 11.340/2006, assinale a afirmativa correta.", [
        "A lei não se aplica, porque não houve coabitação entre os envolvidos.",
        "A lei não se aplica, porque o namoro já havia terminado.",
        "A lei se aplica, porque a relação íntima de afeto independe de coabitação e abrange relações já encerradas.",
        "A lei se aplica apenas se houver lesão corporal.",
        "A lei se aplica apenas se a vítima comprovar dependência econômica do agressor."
      ], 2, "fácil", "Alternativa C. O art. 5º, III, alcança quem conviva ou tenha convivido com a ofendida, independentemente de coabitação. A violência moral e a psicológica também estão no art. 7º."),
      me("Segundo a Lei Maria da Penha, a violência doméstica e familiar contra a mulher constitui", [
        "infração penal de menor potencial ofensivo.",
        "uma das formas de violação dos direitos humanos.",
        "ilícito exclusivamente civil.",
        "crime de ação penal privada.",
        "contravenção penal de competência dos juizados especiais."
      ], 1, "fácil", "Alternativa B. É o texto do art. 6º da Lei 11.340/2006."),
      ce("Segundo o art. 40-A da Lei 11.340/2006, incluído pela Lei 14.550/2023, a lei se aplica às situações do art. 5º independentemente da causa ou da motivação dos atos de violência.", true, "média", "Certo. O dispositivo também afasta a exigência de verificar a condição do ofensor ou da ofendida."),
      fc("A Lei Maria da Penha protege a mulher transexual.", true, "Certo. O STJ (REsp 1.977.124, 2022) aplicou a lei à mulher trans.",
        "O critério da lei é o gênero. A identidade de gênero feminina basta para atrair a proteção, sem exigência de cirurgia ou de alteração do registro.",
        "Uma mulher trans agredida pelo companheiro pode pedir medida protetiva com base na Lei 11.340/2006.",
        "A banca pode afirmar que a lei exige sexo biológico feminino. Está errado."),
      fc("Ex-namorado que nunca morou com a vítima pode responder nos termos da Lei Maria da Penha.", true, "Certo. Art. 5º, III, e Súmula 600 do STJ.",
        "A relação íntima de afeto abrange quem conviva ou tenha convivido com a ofendida, sem exigir coabitação.",
        "Agressão praticada pelo ex-namorado, motivada pelo fim do relacionamento, atrai a lei.",
        "Cuidado com itens que exigem coabitação ou relação atual."),
      fc("São cinco as formas de violência previstas no art. 7º: física, psicológica, sexual, patrimonial e moral.", true, "Certo. Art. 7º, incisos I a V.",
        "A lei descreve cada forma e deixa claro que a lista é exemplificativa.",
        "Destruir o celular da companheira para controlá-la é violência patrimonial; xingá-la publicamente é violência moral.",
        "A banca às vezes troca moral por institucional. Não existe violência institucional no art. 7º.")
    ]
  },
  {
    id: "maria-da-penha-2",
    titulo: "Atendimento pela autoridade policial e afastamento imediato do agressor",
    base: "Lei 11.340/2006, arts. 10 a 12-C",
    resumo: `
<p><b>Roteiro da aula.</b> A primeira porta que a mulher costuma procurar é a delegacia. A lei detalha o que a polícia deve fazer e, em casos graves, autoriza o afastamento imediato do agressor antes mesmo da decisão judicial. Vamos ver: (1) as providências imediatas; (2) o atendimento especializado; (3) o procedimento do art. 12; (4) o afastamento do art. 12-C; e (5) um quadro de revisão.</p>

<h3>1. Providências imediatas</h3>
<p>Na iminência ou na prática de violência, a autoridade policial que tomar conhecimento da ocorrência adota <b>de imediato</b> as providências legais (art. 10). O mesmo vale para o descumprimento de medida protetiva já deferida (parágrafo único). O art. 11 lista o atendimento: garantir proteção policial, encaminhar a ofendida ao hospital e ao IML, fornecer transporte para abrigo quando houver risco de vida, acompanhá-la para retirar seus pertences e informá-la dos direitos e serviços disponíveis, inclusive os de assistência judiciária.</p>

<h3>2. Atendimento especializado</h3>
<p>O art. 10-A, incluído pela Lei 13.505/2017, garante atendimento policial e pericial <b>especializado, ininterrupto</b> e prestado <b>preferencialmente por servidores do sexo feminino</b> previamente capacitados. Na inquirição, a lei manda preservar a integridade física, psíquica e emocional da depoente, impede o contato direto com o investigado e evita a <b>revitimização</b>, com sucessivas inquirições sobre o mesmo fato.</p>

<h3>3. O procedimento do art. 12</h3>
<p>Feito o registro da ocorrência, a autoridade policial, entre outras providências:</p>
<ul>
<li>ouve a ofendida, lavra o boletim e toma a <b>representação a termo</b>, se apresentada;</li>
<li>colhe provas e determina o exame de corpo de delito;</li>
<li>remete, no prazo de <b>48 horas</b>, expediente apartado ao juiz com o pedido da ofendida para a concessão de medidas protetivas;</li>
<li>ouve o agressor e as testemunhas e junta a folha de antecedentes, indicando mandados de prisão e registros de outras ocorrências;</li>
<li>verifica se o agressor tem registro de porte ou posse de arma de fogo e, se tiver, comunica o fato à instituição responsável (inciso VI-A, da Lei 13.880/2019);</li>
<li>remete o inquérito ao juiz e ao Ministério Público no prazo legal.</li>
</ul>
<p>O formulário nacional de avaliação de risco, previsto na Lei 14.149/2021, ajuda a identificar fatores como o acesso fácil a arma de fogo, que a doutrina aponta como indicador grave de desfecho letal.</p>

<h3>4. Afastamento imediato do agressor (art. 12-C)</h3>
<p>Verificada a existência de <b>risco atual ou iminente à vida ou à integridade física ou psicológica</b> da mulher ou de seus dependentes, o agressor será <b>imediatamente afastado</b> do lar, do domicílio ou do local de convivência com a ofendida:</p>
<ul>
<li>pela <b>autoridade judicial</b>;</li>
<li>pelo <b>delegado de polícia</b>, quando o Município <b>não for sede de comarca</b>;</li>
<li>pelo <b>policial</b>, quando o Município não for sede de comarca e <b>não houver delegado disponível</b> no momento da denúncia.</li>
</ul>
<p>Nos dois últimos casos, o juiz é comunicado em <b>24 horas</b> e decide, em igual prazo, sobre a manutenção ou a revogação da medida, dando ciência ao Ministério Público. Havendo risco à integridade da ofendida ou à efetividade da medida, não se concede liberdade provisória ao preso.</p>
<div class="alerta">A ordem é escalonada: primeiro o juiz; depois o delegado, se a cidade não for sede de comarca; por último o policial, se também faltar delegado. Questões trocam essa ordem com frequência.</div>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Atendimento ininterrupto e preferencialmente por servidoras.</li>
<li>Pedido de medida protetiva vai ao juiz em 48 horas.</li>
<li>Art. 12-C: juiz, delegado (Município sem comarca) ou policial (sem comarca e sem delegado).</li>
<li>Comunicação ao juiz em 24 horas, que decide em 24 horas.</li>
</ul>`,
    mapa: { t: "Atuação policial", c: [
      { t: "Imediata", c: [{ t: "Proteção e hospital" }, { t: "Abrigo se risco de vida" }, { t: "Informar direitos" }] },
      { t: "Art. 10-A", c: [{ t: "Ininterrupto" }, { t: "Preferência por servidoras" }, { t: "Sem revitimização" }] },
      { t: "Art. 12", c: [{ t: "Pedido ao juiz em 48 h" }, { t: "Verificar arma" }] },
      { t: "Art. 12-C", c: [{ t: "Juiz" }, { t: "Delegado: sem comarca" }, { t: "Policial: sem delegado" }, { t: "Juiz decide em 24 h" }] }
    ] },
    questoes: [
      ce("Constatado risco atual à integridade física da mulher, o delegado de polícia pode afastar o agressor do lar, ainda que o Município seja sede de comarca.", false, "média", "Errado. O art. 12-C, II, só autoriza o delegado quando o Município não for sede de comarca."),
      ce("O policial pode determinar o afastamento imediato do agressor quando o Município não for sede de comarca e não houver delegado disponível no momento da denúncia.", true, "média", "Certo. Art. 12-C, III."),
      ce("O pedido da ofendida para concessão de medidas protetivas deve ser remetido pela autoridade policial ao juiz no prazo de 48 horas.", true, "fácil", "Certo. Art. 12, III."),
      ce("Nos casos de afastamento determinado pelo delegado ou pelo policial, o juiz deve ser comunicado em 48 horas e decidir em até cinco dias.", false, "média", "Errado. O art. 12-C, § 1º, fixa 24 horas para a comunicação e 24 horas para a decisão, com ciência ao Ministério Público."),
      ce("O atendimento policial à mulher em situação de violência doméstica deve ser prestado, obrigatoriamente, por servidoras do sexo feminino.", false, "fácil", "Errado. O art. 10-A fala em atendimento preferencialmente prestado por servidores do sexo feminino."),
      me("Em Município que não é sede de comarca, uma mulher procura a delegacia relatando ameaças de morte do companheiro, que está em casa com uma arma. O delegado está presente. Nos termos da Lei 11.340/2006,", [
        "o delegado deve aguardar decisão judicial para afastar o agressor.",
        "o delegado pode afastar imediatamente o agressor do lar, comunicando o juiz em 24 horas.",
        "somente o policial pode afastar o agressor, por estar em atividade ostensiva.",
        "o afastamento depende de representação formal da vítima no prazo de seis meses.",
        "o afastamento só é possível após a oitiva do agressor."
      ], 1, "média", "Alternativa B. Art. 12-C, II, e § 1º. O juiz decide em 24 horas sobre a manutenção ou a revogação."),
      fc("O afastamento imediato do art. 12-C pode ser fundado em risco à integridade psicológica da mulher.", true, "Certo. A Lei 14.188/2021 incluiu a integridade psicológica no art. 12-C.",
        "O risco pode ser à vida, à integridade física ou à integridade psicológica da mulher ou de seus dependentes.",
        "Perseguição constante e ameaças podem justificar o afastamento, mesmo sem lesão física.",
        "Itens que limitam o art. 12-C à integridade física estão desatualizados."),
      fc("Pela ordem do art. 12-C, o policial só afasta o agressor se o Município não for sede de comarca e não houver delegado disponível.", true, "Certo. Art. 12-C, III.",
        "A competência é escalonada: juiz, delegado e, por último, policial.",
        "Em cidade pequena, sem fórum e sem delegado no plantão, o policial militar que atende a ocorrência pode afastar o agressor.",
        "A banca costuma afirmar que o policial pode agir em qualquer caso de urgência. Errado.")
    ]
  },
  {
    id: "maria-da-penha-3",
    titulo: "Medidas protetivas de urgência",
    base: "Lei 11.340/2006, arts. 18 a 24",
    resumo: `
<p><b>Roteiro da aula.</b> As medidas protetivas são o coração da lei e o tema mais cobrado. Vamos ver: (1) quem pede e quem concede; (2) a natureza jurídica; (3) as mudanças da Lei 14.550/2023; (4) as medidas que obrigam o agressor (art. 22); (5) as medidas em favor da ofendida (arts. 23 e 24); (6) casos dos tribunais; e (7) um quadro de revisão.</p>

<h3>1. Quem pede e quem concede</h3>
<p>Recebido o expediente, o juiz tem <b>48 horas</b> para decidir sobre as medidas, encaminhar a ofendida à assistência judiciária, quando for o caso, comunicar o Ministério Público e determinar a apreensão de arma de fogo sob a posse do agressor (art. 18). As medidas são concedidas pelo juiz a <b>requerimento do Ministério Público ou a pedido da ofendida</b> (art. 19), e podem ser deferidas <b>de imediato</b>, independentemente de audiência das partes e de manifestação do Ministério Público, que deve ser prontamente comunicado (§ 1º). Podem ser aplicadas isolada ou cumulativamente e substituídas a qualquer tempo (§ 2º).</p>
<p>A ofendida não precisa de advogado para pedir a medida. Ela formula o pedido na delegacia, e a autoridade policial o encaminha ao juiz.</p>

<h3>2. Natureza jurídica</h3>
<p>Há quem veja nas medidas protetivas uma cautelar criminal, ligada a um processo penal. Ganhou força, porém, a leitura de que se trata de <b>tutela inibitória de urgência</b>, de natureza cível ou mista, voltada à proteção de um direito fundamental. A doutrina de Cunha e Pinto acompanha essa tese e tira dela consequências práticas:</p>
<ul>
<li>a medida pode ser concedida mesmo que o fato não configure crime, como em certos casos de violência psicológica;</li>
<li>independe de processo criminal e pode subsistir se a vítima não representar ou se o inquérito for arquivado;</li>
<li>pode ser concedida por juiz com competência cível;</li>
<li>na dúvida sobre a segurança da vítima, protege-se. É a lógica da <b>precaução</b>, e não do <i>in dubio pro reo</i>;</li>
<li>a medida dura enquanto for necessária. Medidas protetivas protegem pessoas, e não processos.</li>
</ul>

<h3>3. A Lei 14.550/2023</h3>
<p>Essa lei incorporou ao texto o que a doutrina vinha defendendo. Os novos parágrafos do art. 19 dizem que:</p>
<ul>
<li>as medidas são concedidas em <b>juízo de cognição sumária</b>, a partir do depoimento da ofendida perante a autoridade policial ou de suas alegações escritas, e só podem ser indeferidas se a avaliação de risco indicar que ele não existe (§ 4º);</li>
<li>são concedidas <b>independentemente</b> da tipificação penal da violência, do ajuizamento de ação penal ou cível, da existência de inquérito policial ou do registro de boletim de ocorrência (§ 5º);</li>
<li>vigoram <b>enquanto persistir o risco</b> à integridade da ofendida ou de seus dependentes (§ 6º).</li>
</ul>
<div class="alerta">Não há prazo fixo de duração na lei. A medida vale enquanto houver risco. Itens que falam em validade de 90 dias ou vinculação obrigatória a inquérito estão errados.</div>

<h3>4. Medidas que obrigam o agressor (art. 22)</h3>
<ul>
<li><b>I.</b> Suspensão da posse ou restrição do porte de armas, com comunicação ao órgão competente. Se o agressor for policial, militar ou outro profissional com porte funcional, o juiz comunica a corporação, e o superior imediato fica responsável pelo cumprimento, sob pena de prevaricação ou desobediência (§ 2º).</li>
<li><b>II.</b> Afastamento do lar, domicílio ou local de convivência.</li>
<li><b>III.</b> Proibição de condutas: aproximação da ofendida, de familiares e testemunhas, com limite mínimo de distância; contato por qualquer meio de comunicação; frequência a determinados lugares.</li>
<li><b>IV.</b> Restrição ou suspensão de visitas aos dependentes menores, ouvida a equipe multidisciplinar.</li>
<li><b>V.</b> Prestação de alimentos provisionais ou provisórios.</li>
<li><b>VI.</b> Comparecimento a programas de recuperação e reeducação.</li>
<li><b>VII.</b> Acompanhamento psicossocial, individual ou em grupo.</li>
</ul>
<p>Os incisos VI e VII vieram com a Lei 13.984/2020, mas já eram aplicados na prática com base no rol aberto. O rol é <b>exemplificativo</b> ("entre outras"), e o § 1º permite outras medidas da legislação, sempre comunicadas ao Ministério Público. O juiz pode requisitar auxílio da força policial a qualquer momento (§ 3º).</p>
<p>Sobre a distância mínima, a doutrina recomenda limites claros e verificáveis, como proibir o agressor de passar pela rua da vítima ou de se aproximar do local de trabalho dela, em vez de um raio abstrato difícil de medir. Também alerta que a medida não pode impedir, na prática, toda a liberdade de locomoção do agressor.</p>

<h3>5. Medidas em favor da ofendida (arts. 23 e 24)</h3>
<p>O juiz pode, entre outras medidas (art. 23):</p>
<ul>
<li>encaminhar a ofendida e seus dependentes a programa de proteção ou atendimento;</li>
<li>determinar a recondução dela ao domicílio, após o afastamento do agressor;</li>
<li>determinar o afastamento da ofendida do lar, sem prejuízo dos direitos relativos a bens, guarda e alimentos;</li>
<li>determinar a separação de corpos;</li>
<li>determinar a matrícula ou transferência dos dependentes para escola próxima do domicílio;</li>
<li>conceder auxílio-aluguel, com valor fixado conforme a situação de vulnerabilidade (Lei 14.674/2023).</li>
</ul>
<p>Para proteger o patrimônio do casal ou da mulher, o art. 24 prevê: restituição de bens subtraídos pelo agressor; proibição temporária de atos e contratos de compra, venda e locação de bens comuns, salvo autorização judicial; suspensão de procurações; e prestação de caução provisória por perdas e danos.</p>

<h3>6. Casos dos tribunais</h3>
<ul>
<li><b>Alimentos:</b> a decisão do juízo criminal que fixa alimentos provisórios como medida protetiva é título hábil para cobrança imediata e admite prisão civil em caso de inadimplemento (STJ, RHC 100.446, 2018).</li>
<li><b>Imóvel comum:</b> a vítima coproprietária que ficou no imóvel por força de medida protetiva não deve aluguel ao agressor afastado (STJ, REsp 1.966.556, 2022).</li>
<li><b>Contato com os filhos:</b> o STJ admite que a medida proíba o contato com a vítima e, ao mesmo tempo, preserve o convívio com a filha por meio de terceira pessoa (AgRg no RHC 152.166, 2021).</li>
<li><b>Divórcio no juizado:</b> a ofendida pode propor ação de divórcio ou de dissolução de união estável no Juizado de Violência Doméstica, excluída a partilha de bens (art. 14-A, da Lei 13.894/2019).</li>
</ul>

<h3>7. Quadro de revisão</h3>
<ul>
<li>Pedido: Ministério Público ou ofendida. Decisão em 48 horas, sem necessidade de audiência.</li>
<li>Independem de crime, inquérito, ação ou boletim de ocorrência (art. 19, § 5º).</li>
<li>Valem enquanto houver risco (art. 19, § 6º).</li>
<li>Art. 22: armas, afastamento, distância, contato, visitas, alimentos, programas e acompanhamento.</li>
<li>Arts. 23 e 24: proteção da mulher e do patrimônio, inclusive auxílio-aluguel.</li>
</ul>`,
    mapa: { t: "Medidas protetivas", c: [
      { t: "Concessão", c: [{ t: "MP ou ofendida" }, { t: "48 horas" }, { t: "Sem audiência" }] },
      { t: "Lei 14.550/2023", c: [{ t: "Cognição sumária" }, { t: "Independem de crime ou BO" }, { t: "Enquanto houver risco" }] },
      { t: "Art. 22 (agressor)", c: [{ t: "Armas" }, { t: "Afastamento" }, { t: "Distância e contato" }, { t: "Visitas" }, { t: "Alimentos" }, { t: "Programas" }] },
      { t: "Arts. 23 e 24 (ofendida)", c: [{ t: "Recondução" }, { t: "Escola próxima" }, { t: "Auxílio-aluguel" }, { t: "Proteção patrimonial" }] }
    ] },
    questoes: [
      ce("As medidas protetivas de urgência podem ser concedidas pelo juiz de imediato, independentemente de audiência das partes e de manifestação do Ministério Público.", true, "fácil", "Certo. Art. 19, § 1º. O Ministério Público deve ser prontamente comunicado."),
      ce("A concessão de medida protetiva de urgência depende da prévia instauração de inquérito policial ou do registro de boletim de ocorrência.", false, "fácil", "Errado. O art. 19, § 5º, incluído pela Lei 14.550/2023, afasta essas exigências."),
      ce("As medidas protetivas de urgência vigoram pelo prazo máximo de noventa dias, prorrogável uma única vez.", false, "média", "Errado. Não há prazo fixo: vigoram enquanto persistir o risco (art. 19, § 6º)."),
      ce("O rol de medidas protetivas que obrigam o agressor, previsto no art. 22 da Lei Maria da Penha, é exemplificativo.", true, "fácil", "Certo. O caput usa \"entre outras\", e o § 1º admite outras medidas previstas na legislação."),
      ce("A decisão do juízo criminal que fixa alimentos provisórios como medida protetiva não autoriza a prisão civil do devedor, que depende de ação própria na vara de família.", false, "difícil", "Errado. O STJ (RHC 100.446) entende que a decisão é título hábil para cobrança imediata e admite prisão civil."),
      ce("Segundo o STJ, a vítima de violência doméstica que permanece com exclusividade no imóvel comum, por força de medida protetiva, deve pagar aluguel ao agressor coproprietário.", false, "média", "Errado. O STJ (REsp 1.966.556) afastou o arbitramento de aluguel nesse caso."),
      me("Entre as medidas protetivas que obrigam o agressor, previstas no art. 22 da Lei 11.340/2006, NÃO se inclui", [
        "o afastamento do lar, domicílio ou local de convivência com a ofendida.",
        "a suspensão da posse ou restrição do porte de armas.",
        "o comparecimento a programas de recuperação e reeducação.",
        "a matrícula dos dependentes da ofendida em escola próxima de seu domicílio.",
        "a prestação de alimentos provisionais ou provisórios."
      ], 3, "média", "Alternativa D. A matrícula ou transferência dos dependentes é medida à ofendida, prevista no art. 23, V. As demais estão no art. 22."),
      me("Sobre as medidas protetivas de urgência, à luz das alterações da Lei 14.550/2023, assinale a afirmativa correta.", [
        "Exigem prova pré-constituída de crime e só podem ser concedidas após a oitiva do agressor.",
        "São concedidas em juízo de cognição sumária, com base no depoimento da ofendida, e só podem ser indeferidas se a avaliação indicar inexistência de risco.",
        "Dependem do ajuizamento de ação penal no prazo de trinta dias.",
        "Perdem eficácia com o arquivamento do inquérito policial.",
        "Só podem ser requeridas por advogado constituído pela ofendida."
      ], 1, "média", "Alternativa B. Art. 19, §§ 4º a 6º. O pedido pode ser feito pela própria ofendida, e a medida independe de inquérito ou ação."),
      fc("A medida protetiva pode ser concedida mesmo que o fato não configure crime.", true, "Certo. Art. 19, § 5º: independe da tipificação penal da violência.",
        "A medida protege a mulher contra a violência, e não um processo penal. Por isso não exige que a conduta seja crime.",
        "Controle obsessivo das redes sociais e vigilância constante podem justificar proibição de contato, mesmo sem crime definido.",
        "A banca pode vincular a medida a crime ou contravenção. Errado depois da Lei 14.550/2023."),
      fc("A ofendida pode pedir medida protetiva diretamente na delegacia, sem advogado.", true, "Certo. Arts. 12, III, e 19.",
        "A autoridade policial toma o pedido e o remete ao juiz em 48 horas.",
        "A mulher relata a agressão no plantão, pede o afastamento do companheiro, e o expediente segue ao juiz.",
        "Não confunda com o art. 27, que trata da assistência por advogado nos atos processuais."),
      fc("Auxílio-aluguel é medida protetiva prevista na Lei Maria da Penha.", true, "Certo. Art. 23, VI, incluído pela Lei 14.674/2023.",
        "O juiz pode conceder auxílio-aluguel à ofendida em situação de vulnerabilidade social e econômica, por período determinado.",
        "A mulher que deixa a casa do agressor e não tem para onde ir pode receber o auxílio.",
        "Fica no art. 23, entre as medidas à ofendida, e não no art. 22.")
    ]
  },
  {
    id: "maria-da-penha-4",
    titulo: "Descumprimento de medida protetiva e prisão do agressor",
    base: "Lei 11.340/2006, arts. 20, 21 e 24-A; CPP, art. 313, III",
    resumo: `
<p><b>Roteiro da aula.</b> Medida protetiva sem consequência para o descumprimento seria só um papel. Vamos ver: (1) o crime do art. 24-A; (2) fiança e flagrante; (3) a relação com o feminicídio; (4) a prisão preventiva; (5) a comunicação à ofendida; e (6) um quadro de revisão.</p>

<h3>1. O crime do art. 24-A</h3>
<p>Antes da Lei 13.641/2018, o STJ entendia que descumprir medida protetiva não era crime de desobediência, porque a lei já previa outras consequências. Para fechar essa lacuna, foi criado o art. 24-A:</p>
<blockquote><b>Art. 24-A.</b> Descumprir decisão judicial que defere medidas protetivas de urgência previstas nesta Lei.</blockquote>
<p>A Lei 14.994/2024, o chamado pacote antifeminicídio, endureceu a pena, que passou a ser de <b>reclusão, de 2 a 5 anos, e multa</b>. O crime se configura <b>independentemente da competência civil ou criminal</b> do juiz que deferiu a medida (§ 1º), e a punição não exclui outras sanções cabíveis (§ 3º).</p>
<p>É crime doloso: o agente precisa saber da medida. Por isso a intimação do agressor é tão importante, e a ofendida não pode ser encarregada de entregá-la (art. 21, parágrafo único).</p>

<h3>2. Fiança e flagrante</h3>
<p>Na hipótese de prisão em flagrante, <b>apenas a autoridade judicial</b> pode conceder fiança (art. 24-A, § 2º). O delegado não pode arbitrá-la nesse crime, ainda que, pela pena, a regra geral do CPP o permitisse em outros delitos.</p>

<h3>3. Relação com o feminicídio</h3>
<p>A Lei 14.994/2024 transformou o feminicídio em crime autônomo, no art. 121-A do Código Penal, com pena de reclusão de 20 a 40 anos. A pena é aumentada quando o crime é cometido em descumprimento das medidas protetivas dos incisos I, II e III do art. 22. Nesse caso, segundo a doutrina, o agente não responde também pelo art. 24-A, para evitar <i>bis in idem</i>: o descumprimento já foi usado para aumentar a pena do homicídio.</p>

<h3>4. Prisão preventiva</h3>
<p>Em qualquer fase do inquérito ou da instrução, cabe a <b>prisão preventiva</b> do agressor (art. 20). O CPP, no art. 313, III, admite a preventiva quando o crime envolver violência doméstica e familiar contra a mulher, para garantir a execução das medidas protetivas, mesmo que a pena máxima não supere quatro anos. O texto do art. 20 ainda menciona a decretação de ofício, mas, depois da Lei 13.964/2019, prevalece nos tribunais superiores que o juiz depende de requerimento do Ministério Público, do querelante ou do assistente, ou de representação da autoridade policial.</p>
<p>O juiz pode revogar a preventiva se faltar motivo e decretá-la de novo se sobrevierem razões (art. 20, parágrafo único).</p>

<h3>5. A ofendida precisa saber</h3>
<p>A ofendida é notificada dos atos processuais relativos ao agressor, especialmente do <b>ingresso e da saída da prisão</b>, sem prejuízo da intimação do seu advogado ou defensor (art. 21).</p>

<h3>6. Quadro de revisão</h3>
<ul>
<li>Art. 24-A: reclusão de 2 a 5 anos e multa (Lei 14.994/2024).</li>
<li>Independe da competência civil ou criminal do juiz que deferiu a medida.</li>
<li>Flagrante: só o juiz concede fiança.</li>
<li>Feminicídio com descumprimento dos incisos I a III do art. 22: aumento de pena, sem art. 24-A em concurso.</li>
<li>Preventiva para garantir medidas protetivas: CPP, art. 313, III.</li>
</ul>`,
    mapa: { t: "Descumprimento", c: [
      { t: "Art. 24-A", c: [{ t: "Reclusão 2 a 5 anos e multa" }, { t: "Juiz cível ou criminal" }, { t: "Fiança só pelo juiz" }] },
      { t: "Feminicídio", c: [{ t: "Art. 121-A" }, { t: "Aumento por descumprir art. 22, I a III" }] },
      { t: "Preventiva", c: [{ t: "Art. 20" }, { t: "CPP, art. 313, III" }] },
      { t: "Ofendida", c: [{ t: "Notificada da prisão e soltura" }, { t: "Não entrega intimação" }] }
    ] },
    questoes: [
      ce("O crime de descumprimento de medida protetiva de urgência configura-se independentemente da competência civil ou criminal do juiz que deferiu as medidas.", true, "fácil", "Certo. Art. 24-A, § 1º."),
      ce("Na hipótese de prisão em flagrante pelo crime do art. 24-A da Lei Maria da Penha, a fiança pode ser concedida pelo delegado de polícia.", false, "média", "Errado. O § 2º do art. 24-A reserva a concessão de fiança à autoridade judicial."),
      ce("Após a Lei 14.994/2024, o crime de descumprimento de medida protetiva de urgência é punido com reclusão de dois a cinco anos e multa.", true, "média", "Certo. A Lei 14.994/2024 substituiu a pena original, de detenção de três meses a dois anos."),
      ce("A prisão preventiva do agressor, para garantir a execução das medidas protetivas de urgência, só é admitida se o crime tiver pena máxima superior a quatro anos.", false, "média", "Errado. O art. 313, III, do CPP admite a preventiva nesse caso, independentemente do limite de pena do inciso I."),
      ce("A ofendida deve ser notificada dos atos processuais relativos ao agressor, especialmente dos pertinentes ao ingresso e à saída da prisão.", true, "fácil", "Certo. Art. 21 da Lei 11.340/2006."),
      me("Paulo foi intimado de medida protetiva que o proibia de se aproximar da ex-companheira. Dias depois, foi preso em flagrante na porta da casa dela. Sobre o caso, assinale a afirmativa correta.", [
        "Paulo responde por desobediência, art. 330 do Código Penal.",
        "Paulo responde pelo crime do art. 24-A da Lei Maria da Penha, e somente o juiz pode conceder-lhe fiança.",
        "A conduta é atípica, pois a única consequência do descumprimento é a prisão preventiva.",
        "O delegado deve arbitrar fiança, por se tratar de crime de menor potencial ofensivo.",
        "Paulo só responde pelo crime se a medida tiver sido deferida por juiz criminal."
      ], 1, "média", "Alternativa B. Art. 24-A, caput, §§ 1º e 2º. O crime não é de menor potencial ofensivo, e a Lei 9.099/1995 não se aplica (art. 41)."),
      fc("Descumprir medida protetiva é crime previsto na própria Lei Maria da Penha.", true, "Certo. Art. 24-A, incluído pela Lei 13.641/2018.",
        "Antes de 2018, o STJ não reconhecia desobediência. A lei criou tipo próprio.",
        "O agressor proibido de contato que envia mensagens à vítima pratica o crime do art. 24-A.",
        "Cuidado com a pena: depois da Lei 14.994/2024, é reclusão de 2 a 5 anos e multa."),
      fc("No flagrante do art. 24-A, o delegado não pode conceder fiança.", true, "Certo. Art. 24-A, § 2º.",
        "A lei reservou a fiança ao juiz, para que ele avalie o risco à vítima.",
        "Preso o agressor na porta da casa da vítima, o auto segue ao juiz, que decide sobre fiança e cautelares.",
        "Não aplique a regra geral do art. 322 do CPP a esse crime.")
    ]
  },
  {
    id: "maria-da-penha-5",
    titulo: "Aspectos processuais, súmulas e atuação da Defensoria Pública",
    base: "Lei 11.340/2006, arts. 13 a 17, 27 a 29, 33 e 41; Súmulas 536, 542, 588 e 589 do STJ",
    resumo: `
<p><b>Roteiro da aula.</b> Fechamos a lei com as regras de processo e com o que os tribunais consolidaram. Vamos ver: (1) os juizados especializados; (2) a vedação da Lei 9.099/1995; (3) a ação penal e a renúncia; (4) as penas vedadas; (5) as súmulas do STJ; (6) a assistência jurídica e a Defensoria; e (7) um quadro de revisão.</p>

<h3>1. Juizados de Violência Doméstica e Familiar</h3>
<p>Os Juizados de Violência Doméstica e Familiar contra a Mulher têm competência <b>cível e criminal</b> (art. 14). Enquanto não estruturados, as varas criminais acumulam essas competências (art. 33), com preferência para o processamento dessas causas. Para os processos cíveis, a ofendida pode escolher o foro do seu domicílio, do lugar do fato ou do domicílio do agressor (art. 15). Desde a Lei 13.894/2019, ela pode propor divórcio ou dissolução de união estável no próprio juizado, excluída a partilha de bens (art. 14-A).</p>

<h3>2. Não se aplica a Lei 9.099/1995</h3>
<blockquote><b>Art. 41.</b> Aos crimes praticados com violência doméstica e familiar contra a mulher, independentemente da pena prevista, não se aplica a Lei nº 9.099, de 26 de setembro de 1995.</blockquote>
<p>O STF declarou a constitucionalidade desse artigo (ADC 19). O STJ estendeu o raciocínio:</p>
<div class="alerta"><b>Súmula 536 do STJ:</b> a suspensão condicional do processo e a transação penal não se aplicam na hipótese de delitos sujeitos ao rito da Lei Maria da Penha.</div>

<h3>3. Ação penal e renúncia</h3>
<p>Na ADI 4.424, o STF decidiu que a ação penal no crime de <b>lesão corporal</b> praticado contra a mulher no âmbito doméstico é <b>pública incondicionada</b>, qualquer que seja a extensão da lesão. O STJ consolidou:</p>
<div class="alerta"><b>Súmula 542 do STJ:</b> a ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada.</div>
<p>Nos crimes que continuam dependendo de representação, a <b>renúncia</b> (na verdade, retratação da representação) só é admitida <b>perante o juiz</b>, em audiência especialmente designada para isso, <b>antes do recebimento da denúncia</b> e ouvido o Ministério Público (art. 16). O STF, na ADI 7.267, fixou que essa audiência não é obrigatória: só ocorre se a ofendida manifestar a intenção de se retratar.</p>

<h3>4. Penas vedadas</h3>
<p>É vedada a aplicação de pena de <b>cesta básica</b> ou outras de prestação pecuniária, bem como a substituição da pena que implique o <b>pagamento isolado de multa</b> (art. 17).</p>
<div class="alerta"><b>Súmula 588 do STJ:</b> a prática de crime ou contravenção penal contra a mulher com violência ou grave ameaça no ambiente doméstico impossibilita a substituição da pena privativa de liberdade por restritiva de direitos.<br><b>Súmula 589 do STJ:</b> é inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.</div>

<h3>5. Assistência jurídica e Defensoria Pública</h3>
<p>Em todos os atos processuais, cíveis e criminais, a mulher deve estar acompanhada de <b>advogado</b>, ressalvado o pedido de medida protetiva, que ela pode fazer sozinha (art. 27). O art. 28 garante a toda mulher em situação de violência doméstica o acesso aos serviços de <b>Defensoria Pública</b> ou de assistência judiciária gratuita, em sede policial e judicial, mediante <b>atendimento específico e humanizado</b>.</p>
<p>Esse ponto interessa a quem presta concurso para Defensoria. A instituição atua na orientação da vítima, no pedido de medidas protetivas, nas ações de família ligadas à violência e na educação em direitos. O art. 35 ainda prevê centros de educação e reabilitação para agressores, onde funcionam os programas do art. 22, VI.</p>

<h3>6. Equipe multidisciplinar</h3>
<p>Os juizados podem contar com equipe de atendimento multidisciplinar, integrada por profissionais das áreas psicossocial, jurídica e de saúde (art. 29). Ela fornece subsídios por escrito ao juiz, ao Ministério Público e à Defensoria, e é ouvida, por exemplo, antes da restrição de visitas aos filhos.</p>

<h3>7. Quadro de revisão</h3>
<ul>
<li>Juizado especializado: competência cível e criminal.</li>
<li>Sem Lei 9.099/1995: nada de transação nem de suspensão condicional (Súmula 536).</li>
<li>Lesão corporal doméstica: ação pública incondicionada (Súmula 542).</li>
<li>Retratação: só em audiência perante o juiz, antes do recebimento da denúncia.</li>
<li>Sem cesta básica, sem multa isolada, sem restritiva de direitos com violência (Súmula 588) e sem insignificância (Súmula 589).</li>
<li>Defensoria: atendimento específico e humanizado (art. 28).</li>
</ul>`,
    mapa: { t: "Processo e súmulas", c: [
      { t: "Juizado", c: [{ t: "Cível e criminal" }, { t: "Divórcio sem partilha" }] },
      { t: "Lei 9.099 afastada", c: [{ t: "Art. 41" }, { t: "Súmula 536" }] },
      { t: "Ação penal", c: [{ t: "Lesão: incondicionada (542)" }, { t: "Retratação em audiência" }] },
      { t: "Penas", c: [{ t: "Sem cesta básica" }, { t: "Súmula 588" }, { t: "Súmula 589" }] },
      { t: "Defensoria", c: [{ t: "Art. 28" }, { t: "Atendimento humanizado" }] }
    ] },
    questoes: [
      ce("A suspensão condicional do processo é aplicável aos crimes praticados com violência doméstica contra a mulher cuja pena mínima não ultrapasse um ano.", false, "fácil", "Errado. Art. 41 da Lei 11.340/2006 e Súmula 536 do STJ."),
      ce("A ação penal relativa ao crime de lesão corporal resultante de violência doméstica contra a mulher é pública incondicionada.", true, "fácil", "Certo. Súmula 542 do STJ e ADI 4.424."),
      ce("Nas ações penais públicas condicionadas à representação, a ofendida pode renunciar à representação perante a autoridade policial, até o oferecimento da denúncia.", false, "média", "Errado. O art. 16 exige que a retratação ocorra perante o juiz, em audiência designada para esse fim, antes do recebimento da denúncia, ouvido o Ministério Público."),
      ce("É inaplicável o princípio da insignificância nos crimes ou contravenções penais praticados contra a mulher no âmbito das relações domésticas.", true, "fácil", "Certo. Súmula 589 do STJ."),
      ce("Nos crimes de violência doméstica contra a mulher, admite-se a substituição da pena privativa de liberdade por prestação pecuniária consistente no pagamento de cestas básicas.", false, "fácil", "Errado. Art. 17 da Lei 11.340/2006."),
      ce("É garantido a toda mulher em situação de violência doméstica e familiar o acesso aos serviços de Defensoria Pública ou de assistência judiciária gratuita, em sede policial e judicial, mediante atendimento específico e humanizado.", true, "fácil", "Certo. É o texto do art. 28."),
      me("Maria registrou ocorrência de ameaça contra o ex-marido e, semanas depois, arrependida, procurou o cartório da vara para se retratar. A denúncia ainda não havia sido recebida. Considerando a Lei Maria da Penha e a jurisprudência do STF, a retratação", [
        "pode ser feita por simples petição, dispensada a oitiva do Ministério Público.",
        "deve ser feita perante o juiz, em audiência especialmente designada, antes do recebimento da denúncia, ouvido o Ministério Público.",
        "é vedada em qualquer crime praticado com violência doméstica.",
        "pode ser feita até a sentença, perante o delegado de polícia.",
        "depende de audiência obrigatória designada de ofício em todos os processos."
      ], 1, "média", "Alternativa B. Art. 16. Na ADI 7.267, o STF afastou a designação de ofício: a audiência ocorre quando a vítima manifesta a intenção de se retratar."),
      me("De acordo com a jurisprudência sumulada do STJ sobre violência doméstica contra a mulher, é correto afirmar que", [
        "a transação penal é cabível nas contravenções penais.",
        "a coabitação é requisito para a aplicação da lei.",
        "a prática de crime com violência ou grave ameaça no ambiente doméstico impede a substituição da pena privativa de liberdade por restritiva de direitos.",
        "a lesão corporal leve depende de representação da vítima.",
        "o princípio da insignificância se aplica aos crimes patrimoniais sem violência."
      ], 2, "média", "Alternativa C. Súmula 588. As demais contrariam as Súmulas 536, 600, 542 e 589."),
      fc("Transação penal e suspensão condicional do processo não se aplicam aos delitos da Lei Maria da Penha.", true, "Certo. Súmula 536 do STJ e art. 41.",
        "O art. 41 afasta toda a Lei 9.099/1995, independentemente da pena prevista.",
        "Mesmo uma contravenção de vias de fato contra a companheira não admite transação penal.",
        "Não confunda com o ANPP, que tem regra própria no CPP e também é vedado nesses casos (art. 28-A, § 2º, IV)."),
      fc("Na lesão corporal doméstica contra a mulher, a ação penal é pública incondicionada.", true, "Certo. Súmula 542 do STJ e ADI 4.424.",
        "O STF entendeu que exigir representação deixava a vítima exposta à pressão do agressor.",
        "Ainda que a vítima diga que não quer processar o companheiro, o Ministério Público pode oferecer denúncia.",
        "A regra vale para a lesão corporal. Para a ameaça, leia com atenção a redação atual do art. 147 do Código Penal."),
      fc("A mulher em situação de violência tem direito a atendimento específico e humanizado pela Defensoria Pública.", true, "Certo. Art. 28 da Lei 11.340/2006.",
        "O acesso vale em sede policial e judicial, e a lei quer um atendimento preparado para a situação de violência, sem revitimização.",
        "A vítima pode procurar a Defensoria para pedir medidas protetivas e ajuizar divórcio no juizado especializado.",
        "Tema certo em provas de Defensoria, como a DPDF.")
    ]
  }
  ];

  M.push({ id: "maria-da-penha", nome: "Lei Maria da Penha", sigla: "LMP", leis: [LEI],
    topicos: topicos.map(t => Object.assign({ status: "pronto", doutrina: DOUTRINA, leis: [LEI] }, t)) });
})();
