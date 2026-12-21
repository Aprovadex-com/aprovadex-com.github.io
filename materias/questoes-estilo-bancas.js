// Questões autorais do Aprovadex no estilo das bancas (Cebraspe: certo ou errado; FGV: múltipla escolha).
// Elaboradas a partir da legislação e da jurisprudência consolidada, com comentário próprio e nível de dificuldade.
// São acrescentadas ao final de cada tópico, sem alterar a numeração das questões já existentes.
(function () {
  function ADD(topico, estilo, lista) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    const fonte = "Questão autoral do Aprovadex · estilo " + estilo;
    alvo.questoes = (alvo.questoes || []).concat(lista.map(q => Object.assign({ fonte }, q)));
  }
  const ce = (enunciado, gabarito, dif, comentario) => ({ tipo: "ce", enunciado, gabarito, dif, comentario });
  const me = (enunciado, alternativas, gabarito, dif, comentario) => ({ tipo: "me", enunciado, alternativas, gabarito, dif, comentario });

  // ===================== DIREITO CIVIL =====================
  ADD("civil-1", "Cebraspe", [
    ce("Salvo disposição contrária, a lei começa a vigorar em todo o país quarenta e cinco dias depois de oficialmente publicada.", true, "fácil",
      "Certo. É a regra da vacatio legis do art. 1º da LINDB, aplicada quando a própria lei não fixa outro prazo."),
    ce("Nos Estados estrangeiros, a obrigatoriedade da lei brasileira, quando admitida, também se inicia quarenta e cinco dias depois de oficialmente publicada.", false, "média",
      "Errado. No exterior, o prazo é de três meses depois da publicação oficial (art. 1º, § 1º, da LINDB). A banca costuma trocar os dois prazos."),
    ce("Salvo disposição em contrário, a lei revogada se restaura por ter a lei revogadora perdido a vigência.", false, "média",
      "Errado. O art. 2º, § 3º, da LINDB afasta a repristinação automática. A lei revogada só volta a valer se houver previsão expressa.")
  ]);
  ADD("civil-1", "FGV", [
    me("Um secretário municipal anulou um contrato invocando apenas o princípio da moralidade, sem avaliar os efeitos práticos da medida. À luz da LINDB, com a redação dada pela Lei nº 13.655/2018, é correto afirmar que",
      ["a decisão é válida, pois princípios constitucionais dispensam motivação específica.",
       "nas esferas administrativa, controladora e judicial, não se decide com base em valores jurídicos abstratos sem que sejam consideradas as consequências práticas da decisão.",
       "a LINDB só se aplica a decisões judiciais, e não a atos administrativos.",
       "a análise das consequências práticas é exigida apenas quando houver dano ao erário superior a cem salários mínimos.",
       "a motivação pode ser dispensada quando o ato for praticado por autoridade de segundo escalão."],
      1, "difícil",
      "Alternativa B. É a redação do art. 20 da LINDB. O parágrafo único completa: a motivação deve demonstrar a necessidade e a adequação da medida, inclusive diante das alternativas possíveis.")
  ]);
  ADD("civil-3", "Cebraspe", [
    ce("É nulo o negócio jurídico celebrado por pessoa relativamente incapaz sem a devida assistência.", false, "fácil",
      "Errado. O negócio é anulável, e não nulo (art. 171, I, do CC). A nulidade atinge o negócio celebrado por absolutamente incapaz (art. 166, I)."),
    ce("O negócio jurídico nulo não é suscetível de confirmação, nem convalesce pelo decurso do tempo.", true, "fácil",
      "Certo. É o art. 169 do CC. Já o negócio anulável pode ser confirmado pelas partes (art. 172)."),
    ce("Na simulação, subsistirá o negócio que se dissimulou, se válido for na substância e na forma.", true, "média",
      "Certo. O negócio simulado é nulo, mas o negócio escondido pode ser aproveitado se preencher seus próprios requisitos (art. 167 do CC).")
  ]);
  ADD("civil-3", "FGV", [
    me("Joana assinou contrato sob coação. O prazo para pleitear a anulação do negócio é de",
      ["dois anos, contados da celebração do negócio.",
       "quatro anos, contados do dia em que cessar a coação.",
       "quatro anos, contados da celebração do negócio.",
       "três anos, contados do dia em que cessar a coação.",
       "dez anos, por se tratar de vício grave do consentimento."],
      1, "média",
      "Alternativa B. Art. 178, I, do CC. Nos casos de erro, dolo, fraude contra credores, estado de perigo e lesão, os mesmos quatro anos contam do dia em que se realizou o negócio (art. 178, II).")
  ]);
  ADD("civil-4", "Cebraspe", [
    ce("A prescrição pode ser alegada em qualquer grau de jurisdição, pela parte a quem aproveita.", true, "fácil",
      "Certo. Art. 193 do CC."),
    ce("Não corre a prescrição entre os cônjuges, na constância da sociedade conjugal.", true, "fácil",
      "Certo. Art. 197, I, do CC. A lei protege a harmonia familiar, evitando que um cônjuge precise processar o outro apenas para não perder o direito."),
    ce("Os prazos de prescrição podem ser alterados por acordo das partes, desde que por escrito.", false, "média",
      "Errado. Os prazos de prescrição não podem ser alterados por acordo das partes (art. 192 do CC).")
  ]);
  ADD("civil-4", "FGV", [
    me("Prescreve em quanto tempo a pretensão de reparação civil, segundo o Código Civil?",
      ["Um ano.", "Dois anos.", "Três anos.", "Cinco anos.", "Dez anos."],
      2, "média",
      "Alternativa C. Art. 206, § 3º, V, do CC. Atenção: em relações de consumo, o prazo para a pretensão por fato do produto ou do serviço é de cinco anos (art. 27 do CDC).")
  ]);
  ADD("civil-8", "Cebraspe", [
    ce("O incapaz responde pelos prejuízos que causar, se as pessoas por ele responsáveis não tiverem obrigação de fazê-lo ou não dispuserem de meios suficientes.", true, "difícil",
      "Certo. É a responsabilidade subsidiária e mitigada do incapaz (art. 928 do CC). A indenização deve ser equitativa e não pode privá-lo do necessário."),
    ce("Os pais respondem pelos atos dos filhos menores que estiverem sob sua autoridade e em sua companhia, desde que comprovada sua culpa na vigilância.", false, "média",
      "Errado. Os pais respondem ainda que não haja culpa de sua parte (art. 933 do CC). A responsabilidade é objetiva, embora dependa da culpa do filho.")
  ]);
  ADD("civil-8", "FGV", [
    me("Haverá obrigação de reparar o dano, independentemente de culpa,",
      ["somente nos casos expressamente previstos em lei.",
       "nos casos especificados em lei ou quando a atividade normalmente desenvolvida pelo autor do dano implicar, por sua natureza, risco para os direitos de outrem.",
       "sempre que o dano for moral.",
       "apenas quando o autor do dano for pessoa jurídica de direito público.",
       "quando o autor do dano agir em legítima defesa."],
      1, "média",
      "Alternativa B. Art. 927, parágrafo único, do CC: cláusula geral de responsabilidade objetiva pelo risco da atividade.")
  ]);
  ADD("civil-9", "Cebraspe", [
    ce("Não havendo convenção, ou sendo ela nula ou ineficaz, vigora quanto aos bens entre os cônjuges o regime da comunhão universal.", false, "fácil",
      "Errado. O regime legal supletivo é o da comunhão parcial (art. 1.640 do CC)."),
    ce("A união estável poderá converter-se em casamento, mediante pedido dos companheiros ao juiz e assento no Registro Civil.", true, "média",
      "Certo. É a redação do art. 1.726 do CC.")
  ]);

  // ===================== PROCESSO CIVIL =====================
  ADD("processo-civil-1", "Cebraspe", [
    ce("O juiz não pode decidir, em grau algum de jurisdição, com base em fundamento sobre o qual não se tenha dado às partes oportunidade de se manifestar, ainda que se trate de matéria que deva decidir de ofício.", true, "média",
      "Certo. É a vedação da decisão surpresa (art. 10 do CPC), desdobramento do contraditório substancial."),
    ce("Os juízes e os tribunais atenderão, obrigatoriamente, à ordem cronológica de conclusão para proferir sentença ou acórdão.", false, "difícil",
      "Errado. Desde a Lei nº 13.256/2016, o art. 12 do CPC fala em atender \"preferencialmente\" à ordem cronológica.")
  ]);
  ADD("processo-civil-1", "FGV", [
    me("Segundo as normas fundamentais do CPC, as partes têm o direito de obter em prazo razoável",
      ["apenas a sentença de mérito.",
       "a solução integral do mérito, incluída a atividade satisfativa.",
       "a citação do réu, cabendo ao juiz definir os demais prazos.",
       "somente a tutela provisória, se houver urgência.",
       "a solução do mérito, excluída a fase de cumprimento de sentença."],
      1, "fácil",
      "Alternativa B. Art. 4º do CPC. A duração razoável alcança também a satisfação do direito, ou seja, a execução.")
  ]);
  ADD("processo-civil-3", "Cebraspe", [
    ce("A tutela de urgência de natureza antecipada não será concedida quando houver perigo de irreversibilidade dos efeitos da decisão.", true, "média",
      "Certo. Art. 300, § 3º, do CPC. A jurisprudência admite flexibilizar a regra quando a irreversibilidade também ameaçar o direito do autor."),
    ce("A concessão da tutela da evidência depende da demonstração de perigo de dano ou de risco ao resultado útil do processo.", false, "fácil",
      "Errado. A tutela da evidência é concedida independentemente de perigo de dano ou de risco ao resultado útil do processo (art. 311 do CPC).")
  ]);
  ADD("processo-civil-3", "FGV", [
    me("Concedida a tutela antecipada em caráter antecedente e não interposto o recurso cabível, a decisão se estabiliza. O direito de rever, reformar ou invalidar a tutela estabilizada",
      ["não se sujeita a prazo.",
       "extingue-se após um ano, contado da concessão da tutela.",
       "extingue-se após dois anos, contados da ciência da decisão que extinguiu o processo.",
       "extingue-se após cinco anos, contados da intimação do réu.",
       "só pode ser exercido por ação rescisória."],
      2, "difícil",
      "Alternativa C. Art. 304, § 5º, do CPC. A decisão estabilizada não faz coisa julgada (§ 6º), por isso não se fala em ação rescisória.")
  ]);
  ADD("processo-civil-4", "Cebraspe", [
    ce("A audiência de conciliação ou de mediação não será realizada se qualquer das partes manifestar, expressamente, desinteresse na composição consensual.", false, "média",
      "Errado. A audiência só deixa de ser realizada se ambas as partes manifestarem desinteresse (art. 334, § 4º, I, do CPC) ou quando não se admitir a autocomposição."),
    ce("Se o réu não contestar a ação, será considerado revel e presumir-se-ão verdadeiras as alegações de fato formuladas pelo autor.", true, "fácil",
      "Certo. Art. 344 do CPC. O art. 345 traz as hipóteses em que a presunção não se produz, como direitos indisponíveis.")
  ]);
  ADD("processo-civil-4", "FGV", [
    me("No procedimento comum, o prazo para o réu oferecer contestação é de",
      ["cinco dias.", "dez dias.", "quinze dias.", "vinte dias.", "trinta dias."],
      2, "fácil",
      "Alternativa C. Art. 335 do CPC: quinze dias, contados em dias úteis (art. 219).")
  ]);

  // ===================== DIREITO ADMINISTRATIVO =====================
  ADD("administrativo-1", "Cebraspe", [
    ce("A nomeação de parente em linha reta da autoridade nomeante para cargo em comissão viola a Constituição Federal, ainda que não exista lei formal que a proíba.", true, "média",
      "Certo. Súmula Vinculante 13. Para o STF, a vedação ao nepotismo decorre diretamente dos princípios do art. 37 da CF.")
  ]);
  ADD("administrativo-1", "FGV", [
    me("A Constituição proíbe que constem, na publicidade dos atos, programas e obras dos órgãos públicos, nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades. A regra concretiza, sobretudo, o princípio da",
      ["legalidade.", "impessoalidade.", "eficiência.", "continuidade.", "autotutela."],
      1, "média",
      "Alternativa B. Art. 37, § 1º, da CF. A obra é da Administração, e não do agente que a executa.")
  ]);
  ADD("administrativo-2", "Cebraspe", [
    ce("A Administração pode anular seus próprios atos, quando eivados de vícios que os tornam ilegais, ou revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos.", true, "fácil",
      "Certo. Súmula 473 do STF, que traduz a autotutela administrativa."),
    ce("O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.", true, "média",
      "Certo. Art. 54 da Lei nº 9.784/1999.")
  ]);
  ADD("administrativo-2", "FGV", [
    me("Fiscais municipais apreenderam mercadorias deterioradas expostas à venda e as destruíram no mesmo dia, sem ordem judicial. O atributo do ato administrativo que permite essa atuação é a",
      ["presunção de legitimidade.", "tipicidade.", "autoexecutoriedade.", "imperatividade apenas.", "discricionariedade técnica."],
      2, "fácil",
      "Alternativa C. A autoexecutoriedade permite executar o ato pelos próprios meios da Administração, sem recorrer ao Judiciário, quando a lei autoriza ou há urgência.")
  ]);
  ADD("administrativo-3", "Cebraspe", [
    ce("A Lei nº 14.133/2021 não prevê as modalidades tomada de preços e convite.", true, "média",
      "Certo. O art. 28 da Lei nº 14.133/2021 prevê pregão, concorrência, concurso, leilão e diálogo competitivo.")
  ]);
  ADD("administrativo-3", "FGV", [
    me("A modalidade de licitação destinada a obras, serviços e compras em que a Administração realiza diálogos com licitantes previamente selecionados, para desenvolver alternativas capazes de atender às suas necessidades, é",
      ["o pregão.", "a concorrência.", "o concurso.", "o leilão.", "o diálogo competitivo."],
      4, "difícil",
      "Alternativa E. Art. 6º, XLII, e art. 32 da Lei nº 14.133/2021. É usado em objetos de inovação técnica ou tecnológica, quando a Administração não consegue definir sozinha a solução.")
  ]);
  ADD("administrativo-5", "Cebraspe", [
    ce("Após a Lei nº 14.230/2021, somente condutas dolosas configuram ato de improbidade administrativa.", true, "média",
      "Certo. Art. 1º, §§ 1º a 3º, da Lei nº 8.429/1992, na redação atual. A modalidade culposa do art. 10 deixou de existir.")
  ]);
  ADD("administrativo-6", "Cebraspe", [
    ce("As pessoas jurídicas de direito privado prestadoras de serviço público respondem objetivamente pelos danos que seus agentes causarem a terceiros, sejam eles usuários ou não usuários do serviço.", true, "média",
      "Certo. Art. 37, § 6º, da CF. O STF fixou que a responsabilidade objetiva alcança também o não usuário (RE 591.874, Plenário, 2009).")
  ]);
  ADD("administrativo-9", "Cebraspe", [
    ce("Salvo exigência legal, a interposição de recurso administrativo depende de caução.", false, "fácil",
      "Errado. Salvo exigência legal, o recurso independe de caução (art. 56, § 2º, da Lei nº 9.784/1999). A SV 21 proíbe exigir depósito ou arrolamento prévio."),
    ce("Salvo disposição legal específica, é de dez dias o prazo para interposição de recurso administrativo, contado a partir da ciência ou divulgação oficial da decisão recorrida.", true, "média",
      "Certo. Art. 59 da Lei nº 9.784/1999.")
  ]);
  ADD("administrativo-9", "FGV", [
    me("Em recurso administrativo regido pela Lei nº 9.784/1999, a autoridade competente concluiu que a decisão recorrida deveria ser agravada. Nesse caso,",
      ["é vedada a reformatio in pejus no processo administrativo.",
       "a decisão pode ser agravada, desde que o recorrente seja cientificado para formular alegações antes da decisão.",
       "a decisão pode ser agravada sem qualquer comunicação ao recorrente.",
       "o agravamento depende de autorização judicial.",
       "o recurso deve ser arquivado, pois a autoridade não pode modificar a decisão."],
      1, "difícil",
      "Alternativa B. Art. 64, parágrafo único, da Lei nº 9.784/1999. Na revisão de processos que resultem sanção, porém, não pode haver agravamento (art. 65, parágrafo único).")
  ]);

  // ===================== DIREITO CONSTITUCIONAL =====================
  ADD("constitucional-5", "Cebraspe", [
    ce("A Constituição não poderá ser emendada na vigência de intervenção federal, de estado de defesa ou de estado de sítio.", true, "fácil",
      "Certo. É a limitação circunstancial do art. 60, § 1º, da CF."),
    ce("A matéria constante de proposta de emenda rejeitada ou havida por prejudicada pode ser objeto de nova proposta na mesma sessão legislativa, desde que apresentada pela maioria absoluta dos membros de qualquer das Casas.", false, "difícil",
      "Errado. Para emendas, a vedação na mesma sessão legislativa é absoluta (art. 60, § 5º). A exceção da maioria absoluta vale para projetos de lei (art. 67), e é aí que a banca tenta confundir."),
    ce("O poder constituinte derivado decorrente é o atribuído aos Estados-membros para elaborarem suas próprias constituições.", true, "fácil",
      "Certo. Decorre do art. 25 da CF e do art. 11 do ADCT e deve observar os princípios da Constituição Federal.")
  ]);
  ADD("constitucional-5", "FGV", [
    me("Não constitui cláusula pétrea expressa no art. 60, § 4º, da Constituição Federal",
      ["a forma federativa de Estado.",
       "o voto direto, secreto, universal e periódico.",
       "a separação dos Poderes.",
       "os direitos e garantias individuais.",
       "a forma republicana de governo."],
      4, "média",
      "Alternativa E. A forma republicana não está no rol do art. 60, § 4º. Ela aparece como princípio sensível (art. 34, VII, a), cuja violação autoriza intervenção federal.")
  ]);
  ADD("constitucional-6", "Cebraspe", [
    ce("É permitida a destinação de recursos públicos para auxílios ou subvenções a instituições privadas com fins lucrativos que participem do SUS.", false, "média",
      "Errado. O art. 199, § 2º, da CF veda essa destinação. As instituições privadas participam do SUS de forma complementar, com preferência às filantrópicas e às sem fins lucrativos.")
  ]);

  // ===================== DIREITO TRIBUTÁRIO (foco municipal) =====================
  ADD("tributario-1", "Cebraspe", [
    ce("O serviço de iluminação pública pode ser remunerado mediante taxa instituída pelo Município.", false, "média",
      "Errado. Súmula Vinculante 41. O serviço é indivisível e por isso é custeado por contribuição própria (art. 149-A da CF), e não por taxa."),
    ce("É constitucional a adoção, no cálculo do valor de taxa, de um ou mais elementos da base de cálculo própria de determinado imposto, desde que não haja integral identidade entre uma base e outra.", true, "difícil",
      "Certo. Súmula Vinculante 29. O art. 145, § 2º, da CF só proíbe que a taxa tenha base de cálculo própria de imposto.")
  ]);
  ADD("tributario-1", "FGV", [
    me("O Município de Silvânia pretende instituir contribuição de melhoria em razão de obra de pavimentação. Segundo o CTN, a contribuição de melhoria tem como limite",
      ["total, o valor venal dos imóveis beneficiados, sem limite individual.",
       "total, a despesa realizada com a obra, e individual, o acréscimo de valor que da obra resultar para cada imóvel beneficiado.",
       "total, o dobro da despesa realizada, para formar reserva para obras futuras.",
       "individual, um por cento do valor venal do imóvel por ano.",
       "apenas o valor do IPTU lançado no exercício."],
      1, "difícil",
      "Alternativa B. Art. 81 do CTN. O fato gerador é a valorização imobiliária decorrente da obra pública.")
  ]);
  ADD("tributario-6", "Cebraspe", [
    ce("O parcelamento suspende a exigibilidade do crédito tributário.", true, "fácil",
      "Certo. Art. 151, VI, do CTN. Suspender não é extinguir: a dívida continua existindo até o pagamento da última parcela.")
  ]);
  ADD("tributario-7", "Cebraspe", [
    ce("A anistia é modalidade de extinção do crédito tributário.", false, "fácil",
      "Errado. A anistia e a isenção são modalidades de exclusão do crédito tributário (art. 175 do CTN). A anistia alcança as infrações cometidas antes da lei que a concede.")
  ]);
  ADD("tributario-8", "Cebraspe", [
    ce("A dívida regularmente inscrita goza da presunção de certeza e liquidez e tem o efeito de prova pré-constituída.", true, "média",
      "Certo. Art. 204 do CTN. A presunção é relativa e pode ser afastada por prova inequívoca do sujeito passivo ou de terceiro.")
  ]);
  ADD("tributario-9", "Cebraspe", [
    ce("O ITBI compete ao Município da situação do bem.", true, "fácil",
      "Certo. Art. 156, § 2º, II, da CF."),
    ce("O IPTU poderá ser progressivo em razão do valor do imóvel e ter alíquotas diferentes de acordo com a localização e o uso do imóvel.", true, "média",
      "Certo. Art. 156, § 1º, I e II, da CF, com a redação da EC 29/2000. Há ainda a progressividade no tempo do art. 182, § 4º, II, ligada à função social da propriedade.")
  ]);

  // ===================== DIREITO PENAL =====================
  ADD("penal-familia", "Cebraspe", [
    ce("Pratica bigamia quem, sendo casado, contrai novo casamento.", true, "fácil",
      "Certo. Art. 235 do CP. Quem, não sendo casado, contrai casamento com pessoa casada, sabendo dessa circunstância, também responde, com pena menor (§ 1º)."),
    ce("Configura abandono material deixar, sem justa causa, de prover a subsistência do cônjuge ou de filho menor de 18 anos ou inapto para o trabalho.", true, "média",
      "Certo. Art. 244 do CP. O tipo também alcança o ascendente inválido ou maior de 60 anos e o não pagamento de pensão alimentícia fixada.")
  ]);
})();
