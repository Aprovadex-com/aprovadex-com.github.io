// Questões autorais dos novos tópicos de Direito Constitucional (7 a 12), elaboradas a partir da Constituição, da legislação e da jurisprudência.
// São acrescentadas ao final de cada tópico, sem alterar a numeração das questões já existentes.
(function () {
  const FONTE = "Questão autoral do Aprovadex";
  function AUTORAL(topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "ce", fonte: FONTE }, q)));
  }
  const ce = (enunciado, gabarito, comentario) => ({ enunciado, gabarito, comentario });

  AUTORAL("constitucional-7", [
    ce("O habeas corpus pode ser impetrado contra ato de particular que restrinja ilegalmente a liberdade de locomoção.", true, "Certo. O art. 5º, LXVIII, da CF não exige que o coator seja autoridade. É o caso do hospital que retém o paciente por falta de pagamento."),
    ce("Cabe habeas corpus contra decisão condenatória que tenha aplicado exclusivamente pena de multa.", false, "Errado. Súmula 693 do STF: não há risco à liberdade de locomoção."),
    ce("Para impetrar mandado de segurança coletivo, a organização sindical deve estar constituída e em funcionamento há pelo menos um ano.", false, "Errado. O requisito de um ano do art. 5º, LXX, b, da CF aplica-se apenas às associações."),
    ce("A impetração de mandado de segurança coletivo por entidade de classe em favor dos associados independe de autorização destes.", true, "Certo. Súmula 629 do STF. A entidade atua como substituta processual."),
    ce("O cidadão que deseja obter informações sobre os gastos públicos de um Município com publicidade deve se valer do habeas data.", false, "Errado. O habeas data protege informações sobre a pessoa do impetrante. No caso, cabe pedido pela Lei de Acesso à Informação e, se negado, mandado de segurança."),
    ce("Reconhecida a mora legislativa, o mandado de injunção pode ser deferido para fixar prazo ao órgão impetrado e, se a omissão persistir, estabelecer as condições de exercício do direito.", true, "Certo. Art. 8º da Lei 13.300/2016, que adotou a posição concretista intermediária."),
    ce("O Ministério Público tem legitimidade para propor ação popular em defesa do patrimônio público.", false, "Errado. Só o cidadão pode propô-la (art. 5º, LXXIII, da CF). O Ministério Público acompanha a ação e pode assumi-la se o autor desistir."),
    ce("Compete originariamente ao STF julgar ação popular proposta contra ato do Presidente da República.", false, "Errado. Não há foro por prerrogativa de função na ação popular. Em regra, a competência é do juiz de primeiro grau."),
    ce("Negada injustamente a certidão requerida para defesa de direito, o remédio cabível é o mandado de segurança.", true, "Certo. Protege-se o direito à certidão (art. 5º, XXXIV, b, da CF), e não o acesso a dados pessoais por habeas data.")
  ]);

  AUTORAL("constitucional-8", [
    ce("Com a EC 141/2026, a duração normal do trabalho não pode exceder oito horas diárias e quarenta horas semanais, observada a regra de transição.", true, "Certo. A emenda alterou o art. 7º, XIII, da CF. Na transição, o limite é de quarenta e duas horas durante o primeiro ano de redução."),
    ce("A Constituição assegura o direito de greve aos policiais civis, desde que mantido efetivo mínimo.", false, "Errado. O STF vedou a greve aos policiais civis e a todos os servidores que atuam diretamente na segurança pública (Tema 541)."),
    ce("O brasileiro que adquire voluntariamente outra nacionalidade perde a brasileira.", false, "Errado. Desde a EC 131/2023, a aquisição de outra nacionalidade não gera a perda. É preciso pedido expresso do interessado ou cancelamento judicial da naturalização."),
    ce("O cargo de Senador da República é privativo de brasileiro nato.", false, "Errado. Só o cargo de Presidente do Senado é privativo de nato (art. 12, § 3º, III, da CF)."),
    ce("A pessoa nascida no exterior e adotada por brasileiro pode ter reconhecida a nacionalidade originária brasileira.", true, "Certo. Foi o que decidiu o STF no Tema 1.253, em 2026, com base na igualdade entre os filhos."),
    ce("O analfabeto pode votar, mas não pode ser votado.", true, "Certo. O alistamento e o voto são facultativos para ele (art. 14, § 1º, II, a), e ele é inelegível (art. 14, § 4º)."),
    ce("A Constituição prevê a suspensão dos direitos políticos da pessoa presa provisoriamente, enquanto durar o recolhimento.", true, "Certo. Art. 15, III-A, da CF, incluído pela EC 142/2026. Antes, a suspensão dependia de condenação criminal transitada em julgado."),
    ce("O Governador que pretende concorrer à reeleição deve renunciar ao mandato até seis meses antes do pleito.", false, "Errado. A renúncia só é exigida para concorrer a outros cargos (art. 14, § 6º, da CF)."),
    ce("São permitidas as coligações partidárias nas eleições proporcionais.", false, "Errado. A EC 97/2017 as proibiu nas eleições proporcionais. Elas são admitidas nas majoritárias (art. 17, § 1º, da CF)."),
    ce("O Senador que troca de partido sem justa causa perde o mandato por infidelidade partidária.", false, "Errado. A perda por infidelidade não se aplica aos eleitos pelo sistema majoritário (Súmula 67 do TSE).")
  ]);

  AUTORAL("constitucional-9", [
    ce("O silêncio do Presidente da República durante os quinze dias úteis de que dispõe para apreciar o projeto importa veto tácito.", false, "Errado. O silêncio importa sanção (art. 66, § 3º, da CF)."),
    ce("O veto parcial pode recair sobre palavras ou expressões isoladas de um artigo.", false, "Errado. O veto parcial só abrange texto integral de artigo, parágrafo, inciso ou alínea (art. 66, § 2º, da CF)."),
    ce("O veto pode ser rejeitado pelo voto da maioria absoluta dos Deputados e dos Senadores, em sessão conjunta.", true, "Certo. Art. 66, § 4º, da CF. Desde a EC 76/2013, a votação é aberta."),
    ce("É vedada a edição de medida provisória sobre direito penal e sobre matéria reservada a lei complementar.", true, "Certo. Art. 62, § 1º, I, b, e III, da CF."),
    ce("A lei complementar é hierarquicamente superior à lei ordinária.", false, "Errado. Não há hierarquia. A diferença está no quórum e na matéria reservada pela Constituição."),
    ce("A matéria constante de proposta de emenda rejeitada pode ser reapresentada na mesma sessão legislativa por proposta da maioria absoluta de qualquer das Casas.", false, "Errado. Essa exceção vale para projeto de lei (art. 67). A proposta de emenda rejeitada não pode voltar na mesma sessão legislativa (art. 60, § 5º)."),
    ce("Verificada ilegalidade em contrato administrativo, o Tribunal de Contas da União pode sustá-lo de imediato, comunicando a decisão ao Congresso Nacional.", false, "Errado. A sustação de contrato cabe ao Congresso Nacional. O TCU decide a respeito se não houver providência em noventa dias (art. 71, §§ 1º e 2º, da CF)."),
    ce("O Tribunal de Contas pode julgar as contas de gestão do Prefeito que atua como ordenador de despesas e lhe imputar débito e multa.", true, "Certo. ADPF 982 (2025). Para fins de inelegibilidade, porém, o julgamento cabe à Câmara Municipal."),
    ce("A Constituição veda a extinção de Tribunais de Contas.", true, "Certo. A EC 139/2026 os declarou instituições permanentes e essenciais ao controle externo.")
  ]);

  AUTORAL("constitucional-10", [
    ce("O Conselho Nacional de Justiça é órgão do Poder Judiciário, mas não exerce função jurisdicional.", true, "Certo. Está no art. 92, I-A, da CF. Suas atribuições são administrativas, financeiras e disciplinares."),
    ce("O CNJ pode exercer controle disciplinar sobre os Ministros do STF.", false, "Errado. O STF e seus Ministros não se submetem ao CNJ (ADI 3.367)."),
    ce("O CNJ só pode instaurar processo disciplinar contra magistrado depois de esgotada a atuação da corregedoria local.", false, "Errado. A competência do CNJ é concorrente, e não subsidiária."),
    ce("Compete ao STJ processar e julgar os Governadores nos crimes comuns.", true, "Certo. Art. 105, I, a, da CF."),
    ce("Compete ao STF homologar sentenças estrangeiras.", false, "Errado. Desde a EC 45/2004, a competência é do STJ (art. 105, I, i, da CF). A execução cabe ao juiz federal."),
    ce("A súmula vinculante aprovada pelo STF impede que o Poder Legislativo edite lei em sentido contrário.", false, "Errado. O efeito vinculante alcança os demais órgãos do Judiciário e a administração pública (art. 103-A da CF), e não a função legislativa."),
    ce("A aprovação de súmula vinculante exige decisão de dois terços dos membros do STF, após reiteradas decisões sobre matéria constitucional.", true, "Certo. Art. 103-A, caput, da CF. São oito Ministros."),
    ce("As causas em que for parte sociedade de economia mista federal são, em regra, da competência da Justiça Federal.", false, "Errado. A competência é, em regra, da Justiça Estadual (Súmula 556 do STF). O art. 109, I, da CF menciona só a União, autarquia e empresa pública federal."),
    ce("Pela redação dada pela EC 143/2026 ao art. 109, § 2º, da Constituição, quem demanda contra a União pode sempre optar por ajuizar a ação no Distrito Federal.", false, "Errado. A emenda retirou essa opção geral. Restam o domicílio do autor, o local do ato ou fato e o da situação da coisa.")
  ]);

  AUTORAL("constitucional-11", [
    ce("São princípios institucionais do Ministério Público a unidade, a indivisibilidade e a independência funcional.", true, "Certo. Art. 127, § 1º, da CF. São os mesmos da Defensoria Pública (art. 134, § 4º)."),
    ce("O Procurador-Geral da República é escolhido a partir de lista tríplice formada pelos integrantes da carreira, por exigência constitucional.", false, "Errado. A Constituição exige lista tríplice apenas para os Procuradores-Gerais dos Estados e do DF (art. 128, § 3º). O PGR é escolhido entre integrantes da carreira e aprovado pelo Senado (§ 1º)."),
    ce("O Ministério Público pode conduzir investigação criminal por autoridade própria, devendo comunicar imediatamente ao juiz a sua instauração e o seu encerramento.", true, "Certo. Tema 184 e ADIs 2.943, 3.309 e 3.318 do STF. Também se aplicam os prazos do inquérito policial."),
    ce("O Ministério Público junto ao Tribunal de Contas integra o Ministério Público comum.", false, "Errado. É instituição própria, ligada à estrutura do Tribunal de Contas. Só se aplicam a seus membros as regras sobre direitos, vedações e forma de investidura (art. 130 da CF)."),
    ce("O Advogado-Geral da União deve ser escolhido entre integrantes da carreira, com aprovação do Senado Federal.", false, "Errado. É de livre nomeação pelo Presidente, entre cidadãos maiores de trinta e cinco anos, de notável saber jurídico e reputação ilibada (art. 131, § 1º, da CF)."),
    ce("Os Procuradores dos Estados gozam de vitaliciedade após três anos de efetivo exercício.", false, "Errado. Gozam de estabilidade após três anos, mediante avaliação de desempenho (art. 132, parágrafo único, da CF)."),
    ce("A Defensoria Pública tem legitimidade para propor ação civil pública em defesa de direitos de pessoas necessitadas.", true, "Certo. ADI 3.943 e Tema 607 do STF."),
    ce("A falta de defesa técnica por advogado no processo administrativo disciplinar ofende a Constituição.", false, "Errado. Súmula Vinculante 5.")
  ]);

  AUTORAL("constitucional-12", [
    ce("O estado de defesa depende de autorização prévia do Congresso Nacional.", false, "Errado. O Presidente decreta e submete o ato ao Congresso em vinte e quatro horas (art. 136, § 4º, da CF). A autorização prévia é exigida no estado de sítio (art. 137)."),
    ce("Durante o estado de defesa, é vedada a incomunicabilidade do preso.", true, "Certo. Art. 136, § 3º, IV, da CF."),
    ce("O art. 142 da Constituição atribui às Forças Armadas a função de poder moderador em conflitos entre os Poderes.", false, "Errado. O STF rejeitou essa leitura na ADI 6.457."),
    ce("Pela EC 142/2026, a polícia rodoviária federal destina-se ao policiamento ostensivo das rodovias, ferrovias e hidrovias federais.", true, "Certo. Art. 144, § 2º, da CF. A polícia ferroviária federal deixou de constar do rol do art. 144."),
    ce("Os Municípios podem constituir polícias municipais, de natureza civil, com atribuição para apurar infrações penais.", false, "Errado. As polícias municipais fazem policiamento ostensivo e comunitário (art. 144, § 8º-A, da CF). A apuração de infrações penais cabe às polícias judiciárias."),
    ce("É vedada a coexistência, no mesmo Município, de órgãos municipais de segurança pública com atribuições sobrepostas.", true, "Certo. Art. 144, § 8º-A, III, da CF, incluído pela EC 142/2026."),
    ce("A polícia federal exerce, com exclusividade, as funções de polícia judiciária da União.", true, "Certo. Art. 144, § 1º, IV, da CF."),
    ce("Às polícias penais cabe a apuração dos crimes praticados no interior dos estabelecimentos penais.", false, "Errado. Cabem-lhes a custódia, a ordem e disciplina e a segurança dos estabelecimentos (art. 144, § 5º-A, da CF). A apuração é da polícia judiciária."),
    ce("As guardas municipais estão sujeitas ao controle externo pelo Ministério Público.", true, "Certo. Art. 144, § 8º-B, da CF. O STF já havia afirmado esse controle no Tema 656.")
  ]);
})();
