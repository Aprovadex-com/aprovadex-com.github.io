// Questões autorais do Aprovadex, elaboradas a partir da legislação e da jurisprudência consolidada.
// São acrescentadas ao final de cada tópico, sem alterar a numeração das questões já existentes.
(function () {
  const FONTE = "Questão autoral do Aprovadex";
  function AUTORAL(topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "ce", fonte: FONTE }, q)));
  }
  const ce = (enunciado, gabarito, comentario) => ({ enunciado, gabarito, comentario });

  // ===================== DIREITO PENAL =====================
  AUTORAL("penal-iter", [
    ce("Salvo disposição em contrário, a tentativa é punida com a pena correspondente ao crime consumado, diminuída de um a dois terços.", true, "Certo. Art. 14, parágrafo único, do CP."),
    ce("Na desistência voluntária, o agente responde pela tentativa do crime que pretendia praticar, com a pena reduzida.", false, "Errado. Na desistência voluntária e no arrependimento eficaz, o agente responde apenas pelos atos já praticados (art. 15 do CP), e não pela tentativa."),
    ce("Não se pune a tentativa quando, por ineficácia absoluta do meio ou por absoluta impropriedade do objeto, é impossível consumar-se o crime.", true, "Certo. É o crime impossível (art. 17 do CP). Se a ineficácia ou a impropriedade forem apenas relativas, há tentativa punível."),
    ce("O arrependimento posterior exige crime cometido sem violência ou grave ameaça à pessoa e reparação do dano ou restituição da coisa, por ato voluntário do agente, até o recebimento da denúncia ou da queixa.", true, "Certo. Art. 16 do CP. A consequência é a redução da pena de um a dois terços."),
    ce("A tentativa de contravenção penal é punível com a pena da contravenção consumada, reduzida de um a dois terços.", false, "Errado. Não é punível a tentativa de contravenção (art. 4º da Lei de Contravenções Penais)."),
    { tipo: "me", enunciado: "Em regra, os atos preparatórios:", alternativas: [
      "são punidos como tentativa, com redução de um a dois terços.",
      "são punidos com a mesma pena do crime consumado.",
      "não são puníveis, salvo quando a lei os descreve como crime autônomo.",
      "são punidos apenas nos crimes hediondos.",
      "são punidos sempre que o agente confessar a intenção criminosa."
    ], gabarito: 2, comentario: "Gabarito: C. A tentativa exige o início da execução (art. 14, II, do CP). Os atos preparatórios só são punidos quando a lei os transforma em crime autônomo, como na associação criminosa (art. 288) e na posse de petrechos para falsificação de moeda (art. 291)." }
  ]);
  AUTORAL("penal-ilicitude", [
    ce("Não há crime quando o agente pratica o fato em estado de necessidade, em legítima defesa, em estrito cumprimento de dever legal ou no exercício regular de direito.", true, "Certo. São as excludentes de ilicitude do art. 23 do CP."),
    ce("Nas hipóteses de exclusão da ilicitude, o agente responde pelo excesso doloso ou culposo.", true, "Certo. Art. 23, parágrafo único, do CP."),
    ce("Admite-se legítima defesa contra agressão futura, desde que certa e grave.", false, "Errado. A legítima defesa exige agressão injusta, atual ou iminente (art. 25 do CP). Contra agressão futura não há legítima defesa."),
    ce("Considera-se também em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes, observados os requisitos legais.", true, "Certo. Art. 25, parágrafo único, do CP, incluído pela Lei 13.964/2019."),
    ce("Pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo.", false, "Errado. Art. 24, § 1º, do CP: não pode alegar estado de necessidade quem tinha o dever legal de enfrentar o perigo, como o bombeiro em serviço."),
    ce("Embora seja razoável exigir-se o sacrifício do direito ameaçado, a pena poderá ser reduzida de um a dois terços.", true, "Certo. Art. 24, § 2º, do CP. Nesse caso, não há exclusão da ilicitude, apenas redução da pena.")
  ]);
  AUTORAL("penal-culpabilidade", [
    ce("Os menores de dezoito anos são penalmente inimputáveis, ficando sujeitos às normas da legislação especial.", true, "Certo. Art. 27 do CP e art. 228 da Constituição. Aplica-se o ECA."),
    ce("A emoção e a paixão excluem a imputabilidade penal.", false, "Errado. Art. 28, I, do CP: a emoção e a paixão não excluem a imputabilidade. Podem, conforme o caso, funcionar como atenuante ou privilégio."),
    ce("É isento de pena o agente que, por embriaguez completa proveniente de caso fortuito ou força maior, era, ao tempo da ação, inteiramente incapaz de entender o caráter ilícito do fato ou de determinar-se de acordo com esse entendimento.", true, "Certo. Art. 28, § 1º, do CP. A embriaguez voluntária ou culposa não exclui a imputabilidade."),
    ce("O erro sobre a ilicitude do fato, se inevitável, isenta de pena; se evitável, poderá diminuí-la de um sexto a um terço.", true, "Certo. Art. 21 do CP (erro de proibição)."),
    ce("Na semi-imputabilidade, a pena pode ser reduzida de um a dois terços.", true, "Certo. Art. 26, parágrafo único, do CP. O juiz também pode substituir a pena por medida de segurança, se o condenado necessitar de especial tratamento curativo (art. 98)."),
    ce("Se o fato é cometido sob coação moral irresistível, só é punível o autor da coação.", true, "Certo. Art. 22 do CP. A coação moral irresistível exclui a culpabilidade do coagido, por inexigibilidade de conduta diversa.")
  ]);
  AUTORAL("penal-concurso-pessoas", [
    ce("Quem, de qualquer modo, concorre para o crime incide nas penas a este cominadas, na medida de sua culpabilidade.", true, "Certo. Art. 29, caput, do CP, que adota a teoria monista, com atenção à culpabilidade de cada um."),
    ce("Se a participação for de menor importância, a pena pode ser diminuída de um sexto a um terço.", true, "Certo. Art. 29, § 1º, do CP. A redução não se aplica ao coautor."),
    ce("Se algum dos concorrentes quis participar de crime menos grave, aplica-se a ele a pena deste, aumentada até a metade se o resultado mais grave era previsível.", true, "Certo. Art. 29, § 2º, do CP (cooperação dolosamente distinta)."),
    ce("As circunstâncias e as condições de caráter pessoal comunicam-se sempre aos coautores e partícipes.", false, "Errado. Art. 30 do CP: não se comunicam, salvo quando elementares do crime. Por isso o particular que concorre com o funcionário público responde por peculato, se conhecer essa condição."),
    ce("O ajuste, a determinação, a instigação e o auxílio, salvo disposição expressa em contrário, não são puníveis se o crime não chega, pelo menos, a ser tentado.", true, "Certo. Art. 31 do CP.")
  ]);
  AUTORAL("penal-penas", [
    ce("A pena de reclusão deve ser cumprida em regime fechado, semiaberto ou aberto; a de detenção, em regime semiaberto ou aberto, salvo necessidade de transferência a regime fechado.", true, "Certo. Art. 33, caput, do CP."),
    ce("O condenado não reincidente, cuja pena seja superior a quatro anos e não exceda a oito, poderá, desde o princípio, cumpri-la em regime semiaberto.", true, "Certo. Art. 33, § 2º, b, do CP."),
    ce("O tempo de cumprimento das penas privativas de liberdade não pode ser superior a trinta anos.", false, "Errado. Desde a Lei 13.964/2019, o limite é de quarenta anos (art. 75 do CP)."),
    ce("Fixada a pena-base no mínimo legal, é vedado o estabelecimento de regime prisional mais gravoso do que o cabível em razão da sanção imposta, com base apenas na gravidade abstrata do delito.", true, "Certo. Súmula 440 do STJ. No mesmo sentido, as Súmulas 718 e 719 do STF."),
    ce("É admissível a adoção do regime prisional semiaberto aos reincidentes condenados a pena igual ou inferior a quatro anos, se favoráveis as circunstâncias judiciais.", true, "Certo. Súmula 269 do STJ.")
  ]);
  AUTORAL("penal-punibilidade", [
    ce("O casamento do agente com a vítima ainda extingue a punibilidade nos crimes contra a dignidade sexual.", false, "Errado. Essa hipótese foi revogada pela Lei 11.106/2005. Ela não consta mais do art. 107 do CP."),
    ce("A prescrição, antes de transitar em julgado a sentença final, ocorre em três anos se o máximo da pena for inferior a um ano.", true, "Certo. Art. 109, VI, do CP, com a redação da Lei 12.234/2010. Antes, o prazo era de dois anos."),
    ce("Antes de passar em julgado a sentença final, a prescrição não corre enquanto o agente cumpre pena no exterior.", true, "Certo. Art. 116, II, do CP."),
    ce("A sentença concessiva do perdão judicial é declaratória da extinção da punibilidade, não subsistindo qualquer efeito condenatório.", true, "Certo. Súmula 18 do STJ. O art. 120 do CP também afasta a reincidência."),
    ce("A prescrição não corre enquanto não cumprido ou não rescindido o acordo de não persecução penal.", true, "Certo. Art. 116, IV, do CP, incluído pela Lei 13.964/2019.")
  ]);
  AUTORAL("penal-pessoa", [
    ce("Desde a Lei 14.994/2024, o feminicídio é crime autônomo, punido com reclusão de vinte a quarenta anos.", true, "Certo. Art. 121-A do CP. Antes, o feminicídio era uma qualificadora do homicídio."),
    ce("Na hipótese de homicídio culposo, o juiz poderá deixar de aplicar a pena se as consequências da infração atingirem o próprio agente de forma tão grave que a sanção penal se torne desnecessária.", true, "Certo. É o perdão judicial do art. 121, § 5º, do CP."),
    ce("A lesão corporal que resulta em incapacidade para as ocupações habituais por mais de trinta dias é classificada como gravíssima.", false, "Errado. Ela é grave (art. 129, § 1º, I, do CP). As gravíssimas estão no § 2º, como a incapacidade permanente para o trabalho e a perda ou inutilização de membro."),
    ce("Configura infanticídio matar, sob a influência do estado puerperal, o próprio filho, durante o parto ou logo após.", true, "Certo. Art. 123 do CP."),
    ce("Não se pune o aborto praticado por médico se não há outro meio de salvar a vida da gestante, nem o aborto de gravidez resultante de estupro, precedido de consentimento da gestante ou, quando incapaz, de seu representante legal.", true, "Certo. Art. 128, I e II, do CP. O STF também afastou a tipicidade na antecipação do parto de feto anencéfalo (ADPF 54).")
  ]);
  AUTORAL("penal-patrimonio", [
    ce("Consuma-se o crime de roubo com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente e recuperação da coisa roubada, sendo prescindível a posse mansa e pacífica ou desvigiada.", true, "Certo. Súmula 582 do STJ, que adota a teoria da amotio (ou apprehensio)."),
    ce("A existência de sistema de vigilância realizado por monitoramento eletrônico ou de segurança no interior de estabelecimento comercial torna impossível a configuração do crime de furto.", false, "Errado. Súmula 567 do STJ: a vigilância, por si só, não torna impossível o furto."),
    ce("É isento de pena o filho que pratica roubo contra o próprio pai.", false, "Errado. A imunidade do art. 181 do CP não se aplica ao roubo, à extorsão e aos crimes com violência ou grave ameaça (art. 183, I), nem quando a vítima tem 60 anos ou mais (art. 183, III)."),
    ce("Em regra, o estelionato procede-se mediante representação, salvo se a vítima for a Administração Pública, criança ou adolescente, pessoa com deficiência mental, maior de 70 anos ou incapaz.", true, "Certo. Art. 171, § 5º, do CP, incluído pela Lei 13.964/2019."),
    ce("Há crime de latrocínio quando o homicídio se consuma, ainda que não realize o agente a subtração de bens da vítima.", true, "Certo. Súmula 610 do STF. O latrocínio é julgado pelo juiz singular, e não pelo Júri (Súmula 603 do STF).")
  ]);
  AUTORAL("penal-adm", [
    ce("No peculato culposo, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.", true, "Certo. Art. 312, § 3º, do CP. A regra vale apenas para o peculato culposo."),
    ce("Exigir, para si ou para outrem, vantagem indevida em razão da função caracteriza o crime de corrupção passiva.", false, "Errado. O verbo exigir caracteriza a concussão (art. 316 do CP). A corrupção passiva tem os verbos solicitar, receber ou aceitar promessa (art. 317)."),
    ce("Para os efeitos penais, considera-se funcionário público quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública.", true, "Certo. Art. 327, caput, do CP. O § 1º equipara quem trabalha em entidade paraestatal ou em empresa contratada para atividade típica da Administração."),
    ce("Segundo o STJ, o princípio da insignificância é inaplicável aos crimes contra a Administração Pública.", true, "Certo. Súmula 599 do STJ. O STJ admite exceção no descaminho, crime tributário, até o limite fixado em sua jurisprudência."),
    ce("Retardar ou deixar de praticar, indevidamente, ato de ofício, ou praticá-lo contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal, caracteriza prevaricação.", true, "Certo. Art. 319 do CP.")
  ]);

  // ===================== PROCESSO PENAL =====================
  AUTORAL("pp-principios", [
    ce("O processo penal terá estrutura acusatória, vedadas a iniciativa do juiz na fase de investigação e a substituição da atuação probatória do órgão de acusação.", true, "Certo. Art. 3º-A do CPP, incluído pela Lei 13.964/2019 e declarado constitucional pelo STF nas ADIs 6.298, 6.299, 6.300 e 6.305."),
    ce("Ninguém será considerado culpado até o trânsito em julgado de sentença penal condenatória.", true, "Certo. Art. 5º, LVII, da Constituição (presunção de inocência). Nas ADCs 43, 44 e 54, o STF vedou a execução provisória da pena após a condenação em segunda instância."),
    ce("Segundo o STF, a soberania dos veredictos do Tribunal do Júri autoriza a imediata execução da condenação imposta pelo Conselho de Sentença, independentemente do total da pena aplicada.", true, "Certo. Tema 1.068 da repercussão geral, julgado em 2024."),
    ce("Pelo princípio do nemo tenetur se detegere, o investigado pode ser obrigado a participar da reconstituição do crime.", false, "Errado. Ninguém é obrigado a produzir prova contra si mesmo. O investigado não pode ser compelido a participar da reprodução simulada dos fatos.")
  ]);
  AUTORAL("pp-provas", [
    ce("São inadmissíveis, devendo ser desentranhadas do processo, as provas ilícitas, assim entendidas as obtidas em violação a normas constitucionais ou legais.", true, "Certo. Art. 157, caput, do CPP, e art. 5º, LVI, da Constituição."),
    ce("Quando a infração deixar vestígios, será indispensável o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão do acusado.", true, "Certo. Art. 158 do CPP."),
    ce("O silêncio do acusado no interrogatório importa confissão e pode ser interpretado em prejuízo da defesa.", false, "Errado. Art. 186, parágrafo único, do CPP: o silêncio não importará confissão nem poderá ser interpretado em prejuízo da defesa."),
    ce("Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história cronológica do vestígio coletado em locais ou em vítimas de crimes, para rastrear sua posse e manuseio a partir de seu reconhecimento até o descarte.", true, "Certo. Art. 158-A do CPP, incluído pela Lei 13.964/2019."),
    ce("O cônjuge do acusado pode recusar-se a depor como testemunha, salvo quando não for possível, por outro modo, obter-se ou integrar-se a prova do fato e de suas circunstâncias.", true, "Certo. Art. 206 do CPP. A regra vale também para ascendente, descendente, afim em linha reta, irmão, pai, mãe e filho adotivo do acusado.")
  ]);
  AUTORAL("pp-competencia", [
    ce("A competência será, de regra, determinada pelo lugar em que se consumar a infração, ou, no caso de tentativa, pelo lugar em que for praticado o último ato de execução.", true, "Certo. Art. 70, caput, do CPP (teoria do resultado)."),
    ce("A competência constitucional do Tribunal do Júri prevalece sobre o foro por prerrogativa de função estabelecido exclusivamente pela Constituição estadual.", true, "Certo. Súmula Vinculante 45."),
    ce("Compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual.", true, "Certo. Súmula 122 do STJ. Não se aplica, nesse caso, a regra do art. 78, II, a, do CPP."),
    ce("Compete à Justiça Federal processar e julgar as contravenções penais praticadas em detrimento de bens, serviços ou interesses da União.", false, "Errado. O art. 109, IV, da Constituição exclui as contravenções da competência federal. Elas são julgadas pela Justiça Estadual (Súmula 38 do STJ)."),
    ce("Nos crimes de estelionato praticados mediante depósito, transferência de valores ou cheque sem fundos, a competência é definida pelo local do domicílio da vítima.", true, "Certo. Art. 70, § 4º, do CPP, incluído pela Lei 14.155/2021. Havendo pluralidade de vítimas, a competência firma-se pela prevenção.")
  ]);
  AUTORAL("pp-procedimentos", [
    ce("O procedimento comum ordinário é adotado quando o crime tiver sanção máxima cominada igual ou superior a quatro anos de pena privativa de liberdade.", true, "Certo. Art. 394, § 1º, I, do CPP. O sumário é para pena máxima inferior a quatro anos, e o sumaríssimo, para as infrações de menor potencial ofensivo."),
    ce("Recebida a denúncia, o juiz ordenará a citação do acusado para responder à acusação, por escrito, no prazo de dez dias.", true, "Certo. Art. 396 do CPP."),
    ce("O latrocínio, por resultar em morte, é julgado pelo Tribunal do Júri.", false, "Errado. Súmula 603 do STF: a competência para o processo e julgamento de latrocínio é do juiz singular, e não do Tribunal do Júri. O latrocínio é crime contra o patrimônio."),
    ce("O juiz deverá absolver sumariamente o acusado quando verificar a existência manifesta de causa excludente da culpabilidade, inclusive a inimputabilidade.", false, "Errado. O art. 397, II, do CPP ressalva a inimputabilidade, porque o inimputável pode receber medida de segurança, o que exige instrução.")
  ]);
  AUTORAL("pp-nulidades", [
    ce("Nenhum ato será declarado nulo, se da nulidade não resultar prejuízo para a acusação ou para a defesa.", true, "Certo. Art. 563 do CPP (pas de nullité sans grief)."),
    ce("No processo penal, a falta da defesa constitui nulidade absoluta, mas a sua deficiência só o anulará se houver prova de prejuízo para o réu.", true, "Certo. Súmula 523 do STF."),
    ce("A parte pode arguir a nulidade a que tenha dado causa, desde que demonstre o prejuízo.", false, "Errado. Art. 565 do CPP: nenhuma das partes poderá arguir nulidade a que haja dado causa ou para que tenha concorrido."),
    ce("Constitui nulidade a falta de intimação do denunciado para oferecer contrarrazões ao recurso interposto da rejeição da denúncia, não a suprindo a nomeação de defensor dativo.", true, "Certo. Súmula 707 do STF.")
  ]);
  AUTORAL("pp-recursos", [
    ce("O prazo para interposição da apelação no processo penal é de cinco dias.", true, "Certo. Art. 593 do CPP. As razões são apresentadas depois, em oito dias (art. 600)."),
    ce("Da decisão de pronúncia cabe apelação.", false, "Errado. Da pronúncia cabe recurso em sentido estrito (art. 581, IV, do CPP). Da impronúncia e da absolvição sumária cabe apelação (art. 416)."),
    ce("No julgamento de recurso exclusivo da defesa, o tribunal não pode agravar a pena imposta ao réu.", true, "Certo. É a vedação da reformatio in pejus (art. 617 do CPP)."),
    ce("A revisão criminal poderá ser requerida em qualquer tempo, antes da extinção da pena ou após.", true, "Certo. Art. 622 do CPP. A revisão só existe em favor do condenado."),
    ce("Os embargos infringentes e de nulidade podem ser opostos pela acusação contra acórdão não unânime de segunda instância.", false, "Errado. São exclusivos da defesa e cabem quando a decisão não unânime for desfavorável ao réu (art. 609, parágrafo único, do CPP).")
  ]);

  // ===================== CONSTITUCIONAL E ADMINISTRATIVO =====================
  AUTORAL("constitucional-1", [
    ce("As normas definidoras dos direitos e garantias fundamentais têm aplicação imediata.", true, "Certo. Art. 5º, § 1º, da Constituição."),
    ce("Os tratados e convenções internacionais sobre direitos humanos aprovados, em cada Casa do Congresso Nacional, em dois turnos, por três quintos dos votos dos respectivos membros, são equivalentes às emendas constitucionais.", true, "Certo. Art. 5º, § 3º, da Constituição, incluído pela EC 45/2004."),
    ce("Por determinação judicial, é permitido ingressar na casa de alguém, sem consentimento do morador, a qualquer hora do dia ou da noite.", false, "Errado. Por determinação judicial, apenas durante o dia. À noite, só em flagrante delito, desastre ou para prestar socorro (art. 5º, XI)."),
    ce("A prática do racismo constitui crime inafiançável e imprescritível, sujeito à pena de reclusão.", true, "Certo. Art. 5º, XLII, da Constituição."),
    ce("O brasileiro naturalizado não pode ser extraditado em nenhuma hipótese.", false, "Errado. O nato nunca é extraditado. O naturalizado pode ser, em caso de crime comum praticado antes da naturalização ou de comprovado envolvimento em tráfico ilícito de entorpecentes (art. 5º, LI).")
  ]);
  AUTORAL("administrativo-1", [
    ce("A administração pública obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência.", true, "Certo. Art. 37, caput, da Constituição. O princípio da eficiência foi incluído pela EC 19/1998."),
    ce("A nomeação de cônjuge da autoridade nomeante para cargo em comissão na mesma pessoa jurídica viola a Constituição Federal.", true, "Certo. Súmula Vinculante 13 (nepotismo)."),
    ce("A Administração pode anular seus próprios atos quando eivados de vícios que os tornem ilegais, ou revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada a apreciação judicial.", true, "Certo. Súmula 473 do STF (autotutela)."),
    ce("O direito da Administração de anular atos administrativos de que decorram efeitos favoráveis para os destinatários decai em dez anos, contados da data em que foram praticados.", false, "Errado. No âmbito federal, o prazo é de cinco anos, salvo comprovada má-fé (art. 54 da Lei 9.784/1999).")
  ]);
})();
