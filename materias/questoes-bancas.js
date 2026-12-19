// Questões de concursos públicos, transcritas das provas oficiais.
// Gabaritos conferidos com os gabaritos oficiais definitivos (após recursos).
// Os comentários são do Aprovadex. As questões são acrescentadas ao final de cada tópico.
(function () {
  const PROVAS = {
    pcpe: { banca: "Cebraspe", fonte: "Cebraspe · PC-PE · Delegado de Polícia · 2024" },
    pcmg: { banca: "FGV", fonte: "FGV · PC-MG · Delegado de Polícia Substituto · 2025" }
  };
  function BANCA(prova, topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "me" }, PROVAS[prova], q)));
  }
  const ITENS = ["Nenhum item está certo.", "Apenas o item I está certo.", "Apenas o item II está certo.", "Apenas o item III está certo.", "Todos os itens estão certos."];

  // ===================== CEBRASPE · PC-PE · DELEGADO (aplicação em 3/3/2024) =====================
  BANCA("pcpe", "pp-inquerito", [
    { enunciado: "No que se relaciona à incomunicabilidade do acusado, julgue os itens a seguir, de acordo com o Código de Processo Penal (CPP).\nI A incomunicabilidade do indiciado dependerá sempre de despacho nos autos e somente será permitida quando o interesse da sociedade ou a conveniência da investigação o exigir.\nII A incomunicabilidade, que não excederá de três dias, será decretada por despacho fundamentado do juiz, a requerimento da autoridade policial, desde que oficiada pelo órgão do Ministério Público.\nIII Nos crimes contra a saúde pública, a incomunicabilidade só poderá ser decretada se houver requerimento do ministro da Justiça.\nAssinale a opção correta.",
      alternativas: ITENS, gabarito: 0,
      comentario: "Gabarito definitivo: A. No gabarito preliminar a resposta era B, e a banca a alterou após os recursos, por entender que nenhum item está certo. Os itens II e III deturpam o art. 21 do CPP: o requerimento pode ser da autoridade policial ou do Ministério Público, e não existe a hipótese do ministro da Justiça. Quanto ao item I, a doutrina majoritária entende que a incomunicabilidade não foi recepcionada pela Constituição, que a proíbe até durante o estado de defesa (art. 136, § 3º, IV)." },
    { enunciado: "Assim que a autoridade policial tomar conhecimento da ocorrência de infração penal, deverá, dentre outras providências,",
      alternativas: [
        "dirigir-se ao local, apreender os objetos que tiverem relação com o fato, providenciando para que não se alterem estado e conservação das coisas após o término da perícia criminal.",
        "oficiar o juiz de garantias, dirigir-se ao local, apreender os menores infratores que tiverem relação com o fato, providenciando para que não se alterem estado e conservação das coisas após o término da perícia criminal.",
        "dirigir-se ao local, providenciando para que não se alterem estado e conservação das coisas até a chegada dos peritos criminais e apreender os objetos que tiverem relação com o fato, após liberados pelos peritos criminais.",
        "encaminhar os objetos que tiverem relação com o fato, providenciando a liberação do local onde ocorreu a prática delituosa para a execução da perícia criminal.",
        "dirigir-se ao local, providenciar a simulação do fato utilizando-se dos objetos encontrados em posse do(s) agente(s), enquanto a perícia criminal se inicia."
      ], gabarito: 2,
      comentario: "Gabarito: C. É a literalidade do art. 6º, I e II, do CPP: preservar o local até a chegada dos peritos e apreender os objetos depois de liberados por eles." }
  ]);
  BANCA("pcpe", "pp-prisoes", [
    { enunciado: "O juiz, para decretar a prisão preventiva, deverá",
      alternativas: [
        "abster-se de seguir enunciado de súmula, jurisprudência ou precedente invocado pela parte, justificando sua posição no princípio do in dubio pro societate.",
        "limitar-se à indicação de ato normativo, prescindindo de explicações quanto à sua relação com a causa ou a questão decidida.",
        "empregar conceitos jurídicos indeterminados, explicitando os motivos jusfilosóficos que condicionam sua incidência teórica.",
        "invocar precedente ou enunciado de súmulas e construir teses novas sobre os fundamentos determinantes que afastam a inimputabilidade do agente.",
        "indicar concretamente a existência de fatos novos ou contemporâneos que justifiquem a aplicação da medida adotada."
      ], gabarito: 4,
      comentario: "Gabarito: E. Art. 315, § 1º, do CPP: na motivação da preventiva, o juiz deve indicar concretamente a existência de fatos novos ou contemporâneos que justifiquem a medida. O § 2º do mesmo artigo considera não fundamentada a decisão que se limita a indicar ato normativo ou emprega conceitos jurídicos indeterminados sem explicar o motivo de sua incidência." }
  ]);
  BANCA("pcpe", "pp-provas", [
    { enunciado: "No que se relaciona à produção de provas no processo penal, julgue os itens seguintes.\nI A prova da alegação incumbirá a quem a fizer, não sendo facultado ao juiz de ofício ordenar, antes de iniciada a ação penal, a produção antecipada de provas, ainda que consideradas urgentes e relevantes, em razão do respeito às garantias constitucionais do indiciado.\nII O juiz formará sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar sua decisão exclusivamente nos elementos informativos colhidos na investigação, ressalvadas as provas cautelares, não repetíveis e antecipadas.\nIII São inadmissíveis as provas derivadas das ilícitas, salvo quando não evidenciado o nexo de causalidade entre umas e outras, ou quando as derivadas puderem ser obtidas por uma fonte independente das primeiras.\nAssinale a opção correta.",
      alternativas: ["Apenas o item I está certo.", "Apenas o item II está certo.", "Apenas os itens I e III estão certos.", "Apenas os itens II e III estão certos.", "Todos os itens estão certos."], gabarito: 3,
      comentario: "Gabarito: D. O item II reproduz o art. 155 e o item III, o art. 157, § 1º, do CPP. O item I está errado porque, pela redação do art. 156, I, o juiz pode, de ofício, ordenar a produção antecipada de provas urgentes e relevantes antes da ação penal, observadas a necessidade, a adequação e a proporcionalidade." },
    { enunciado: "Assinale a opção que apresenta e descreve corretamente as fases do procedimento probatório.",
      alternativas: [
        "A investigação é a etapa em que se requer a produção dos meios de prova; a pronúncia consiste na avaliação dos requerimentos feitos na fase anterior com deferimento ou indeferimento; a fundamentação corresponde à realização dos atos processuais destinados à produção da prova; a sentença ocorre no momento em que o juiz aprecia as provas produzidas ao longo da fase probatória e profere a decisão.",
        "O indiciamento é a etapa em que se requer a produção dos meios de prova; a triagem consiste na avaliação dos requerimentos feitos na fase anterior com deferimento ou indeferimento; a argumentação corresponde à realização dos atos processuais destinados à produção da prova; e a valoração ocorre no momento em que o juiz aprecia as provas produzidas ao longo da fase probatória e profere a decisão.",
        "A proposição é a etapa em que se requer a produção dos meios de prova; a admissão consiste na avaliação dos requerimentos feitos na fase anterior com deferimento ou indeferimento; a produção corresponde à realização dos atos processuais destinados à produção da prova; e a valoração ocorre no momento em que o juiz aprecia as provas produzidas ao longo da fase probatória e profere a decisão.",
        "A tese é a etapa em que se requer a produção dos meios de prova; a antítese consiste na avaliação dos requerimentos feitos na fase anterior com deferimento ou indeferimento; a conclusão corresponde à realização dos atos processuais destinados à produção da prova; e o recurso ocorre no momento em que o juiz aprecia as provas produzidas ao longo da fase probatória e profere a decisão.",
        "As preliminares são a etapa em que se requer a produção dos meios de prova; a revisão consiste na avaliação dos requerimentos feitos na fase anterior com deferimento ou indeferimento; a produção corresponde à realização dos atos processuais destinados à produção da prova; e a verificação ocorre no momento em que o juiz aprecia as provas produzidas ao longo da fase probatória e profere a decisão."
      ], gabarito: 2,
      comentario: "Gabarito: C. As quatro fases do procedimento probatório são proposição, admissão, produção e valoração." }
  ]);
  BANCA("pcpe", "pp-principios", [
    { enunciado: "Julgue os itens a seguir, no que se refere ao sistema inquisitivo.\nI O sistema inquisitivo é caracterizado pela concentração de poder nas mãos do julgador, que exerce, também, a função de acusador.\nII No sistema inquisitivo, a confissão do réu é considerada a rainha das provas.\nIII O sistema inquisitivo privilegia os debates orais, com procedimentos escritos formalizados.\nIV No sistema inquisitivo, o procedimento é público, pautado pelo princípio do contraditório, e a defesa do réu é atuante.\nEstão certos apenas os itens",
      alternativas: ["I e II.", "I e IV.", "II e III.", "I, III e IV.", "II, III e IV."], gabarito: 0,
      comentario: "Gabarito: A. No sistema inquisitivo, o julgador concentra as funções de acusar e julgar, e a confissão é tratada como a rainha das provas. O procedimento é escrito e sigiloso, sem contraditório efetivo, o que torna errados os itens III e IV." },
    { enunciado: "No sistema misto, o processo se divide em",
      alternativas: [
        "duas grandes fases: na fase de instrução preliminar, com elementos do sistema acusatório, predomina o procedimento público, escrito e sujeito ao contraditório, enquanto, na fase de julgamento, com a predominância do sistema inquisitivo, a oralidade, o sigilo e a intervenção de juízes togados conduzem a valoração das provas.",
        "três fases distintas: na primeira, há predominância do viés inquisitorial, com formalismo excessivo e pouco espaço para a ampla defesa e o contraditório; na segunda fase, predomina a argumentação e o contraditório; na terceira fase, há a participação popular efetivada pela atuação dos tribunos e dos juízes leigos.",
        "três fases distintas e interligadas: na primeira, há predominância do viés inquisitorial, com formalismo nas reduções a termo e pouco espaço para a ampla defesa e o contraditório; na segunda fase, predomina a consulta popular com a participação dos jurisconsultos que mediam os debates; na terceira, há o envio dos autos para o oficial da ouvidoria real para a chancela do soberano.",
        "duas grandes fases: na fase de instrução preliminar, com os elementos do sistema inquisitivo, predomina a procedimento secreto, escrito e sem contraditório; enquanto, na fase de julgamento, com a predominância do sistema acusatório, presentes se fazem a oralidade, a publicidade, o contraditório, a concentração dos atos processuais, a intervenção de juízes populares e a livre apreciação das provas.",
        "duas fases: na primeira fase há predominância da oralidade, o libelo acusatório é lido e a pronúncia é formalizada; e, na segunda fase, ocorre o debate entre defesa e acusação."
      ], gabarito: 3,
      comentario: "Gabarito: D. O sistema misto, surgido após a Revolução Francesa, combina uma instrução preliminar inquisitiva (secreta, escrita e sem contraditório) com uma fase de julgamento acusatória (oral, pública e com contraditório)." }
  ]);
  BANCA("pcpe", "pp-procedimentos", [
    { enunciado: "No que diz respeito ao termo circunstanciado de ocorrência assinale a opção correta, com base na Lei n.º 9.099/1995.",
      alternativas: [
        "Cabe à autoridade policial que tomar conhecimento da ocorrência lavrar o termo circunstanciado e encaminhá-lo imediatamente ao juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários.",
        "Cabe à autoridade policial que tomar conhecimento da ocorrência requerer a prisão preventiva ao parquet, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários.",
        "Cabe ao Ministério Público, ao tomar conhecimento da ocorrência, lavrar o termo circunstanciado e encaminhá-lo imediatamente à autoridade policial, com o autor do fato e a vítima, para que sejam por esta providenciadas as requisições dos exames periciais necessários.",
        "Ao autor de crime inafiançável que, após a lavratura do termo circunstanciado, for imediatamente encaminhado ao juizado ou assumir o compromisso de a ele comparecer, não se imporá prisão em flagrante.",
        "Na audiência preliminar, presente o representante do Ministério Público, o autor do fato e a vítima e, se possível, o responsável civil, acompanhados por seus advogados, o juiz esclarecerá sobre a possibilidade da composição dos danos e da aceitação da proposta de aplicação imediata de pena em regime semiaberto."
      ], gabarito: 0,
      comentario: "Gabarito: A. É o art. 69, caput, da Lei 9.099/1995. A dispensa do flagrante do parágrafo único se refere ao autor do fato de infração de menor potencial ofensivo, e a proposta da audiência preliminar é de pena não privativa de liberdade (art. 72)." }
  ]);
  BANCA("pcpe", "pp-nulidades", [
    { enunciado: "No que concerne à nulidade absoluta, julgue os itens a seguir.\nI O reconhecimento de uma nulidade absoluta está condicionado à comprovação do prejuízo.\nII A nulidade absoluta pode ser declarada de ofício ou mediante invocação da parte interessada.\nIII O prejuízo e o não atingimento dos fins são presumidos na nulidade absoluta.\nIV A nulidade absoluta é insanável, não se convalida e tampouco é convalidada pela preclusão ou trânsito em julgado.\nAssinale a opção correta.",
      alternativas: ["Apenas os itens I, II e III estão certos.", "Apenas os itens I, II e IV estão certos.", "Apenas os itens I, III e IV estão certos.", "Apenas os itens II, III e IV estão certos.", "Todos os itens estão certos."], gabarito: 3,
      comentario: "Gabarito: D. Segundo a doutrina tradicional adotada pela banca, na nulidade absoluta o prejuízo é presumido, ela pode ser reconhecida de ofício e não se convalida. Atenção: os tribunais superiores vêm exigindo a demonstração de prejuízo também em muitos casos de nulidade absoluta (art. 563 do CPP)." },
    { enunciado: "No que concerne à nulidade relativa, julgue os itens a seguir.\nI Caracteriza nulidade relativa a violação de norma infraconstitucional que tutela interesse preponderante das partes.\nII A nulidade relativa não pode ser conhecida de ofício, dependendo da postulação da parte interessada e a parte deve demonstrar o prejuízo sofrido.\nIII A nulidade relativa não convalida com a preclusão.\nAssinale a opção correta.",
      alternativas: ["Nenhum item está certo.", "Apenas os itens I e II estão certos.", "Apenas os itens I e III estão certos.", "Apenas os itens II e III estão certos.", "Todos os itens estão certos."], gabarito: 1,
      comentario: "Gabarito: B. A nulidade relativa protege interesse preponderante das partes, depende de arguição no momento oportuno e da prova do prejuízo. Se não for arguida a tempo, convalida-se pela preclusão (art. 572 do CPP)." }
  ]);
  BANCA("pcpe", "penal-principios", [
    { enunciado: "De acordo com o entendimento jurisprudencial do Supremo Tribunal Federal (STF) acerca dos princípios penais fundamentais, a aplicabilidade do princípio da insignificância deve ser analisada em conexão com os postulados",
      alternativas: ["da fragmentariedade e da intervenção mínima.", "do controle social e da fragmentariedade.", "do controle social e da subsidiariedade.", "da subsidiariedade e da intervenção mínima.", "do controle social e da intervenção mínima."], gabarito: 0,
      comentario: "Gabarito: A. No HC 84.412, o STF afirmou que a insignificância deve ser analisada em conexão com os postulados da fragmentariedade e da intervenção mínima do Estado em matéria penal, e fixou os quatro vetores: mínima ofensividade da conduta, nenhuma periculosidade social da ação, reduzido grau de reprovabilidade do comportamento e inexpressividade da lesão jurídica." }
  ]);
  BANCA("pcpe", "penal-fato-tipico", [
    { enunciado: "Durante o carnaval, Alberto supôs que Bruno estaria olhando para sua namorada. Estando sob efeito de álcool, Alberto agrediu Bruno com chutes e joelhadas na região do abdômen, o que ocasionou a queda de Bruno, fazendo-o chocar-se contra o meio-fio da calçada, onde bateu a cabeça, vindo a óbito. No exame pericial, constatou-se que a causa da morte foi hemorragia encefálica em razão da ruptura de um aneurisma cerebral congênito, situação desconhecida tanto pelo autor, como pela vítima e por seus familiares. Nessa situação hipotética, de acordo com o entendimento do STJ, a conduta de Alberto configura",
      alternativas: ["fato atípico.", "lesão corporal de natureza grave.", "lesão corporal seguida de morte.", "homicídio qualificado pela torpeza.", "lesão corporal simples."], gabarito: 4,
      comentario: "Gabarito: E. A banca se baseou em julgado do STJ divulgado no Informativo 492, com fatos semelhantes. Como a morte decorreu de condição preexistente e desconhecida de todos, o resultado não era previsível para o agressor e não pode ser atribuído a ele nem a título de culpa (art. 19 do CP). Responde apenas pela lesão corporal que praticou." }
  ]);
  BANCA("pcpe", "penal-prd-multa", [
    { enunciado: "De acordo com o entendimento do STJ, ainda que o agente não seja reincidente em crime doloso e as circunstâncias judiciais lhes sejam favoráveis, é vedada a substituição da pena privativa de liberdade por outra pena restritiva de direitos na hipótese de condenação por",
      alternativas: ["furto qualificado.", "roubo tentado praticado com simulacro de arma de fogo.", "homicídio culposo.", "peculato doloso.", "corrupção ativa."], gabarito: 1,
      comentario: "Gabarito: B. Pelo Tema 1.171 do STJ, o uso de simulacro de arma configura a grave ameaça do roubo, o que impede a substituição (art. 44, I, do CP), mesmo na forma tentada." }
  ]);
  BANCA("pcpe", "penal-punibilidade", [
    { enunciado: "Conforme o que dispõe o CP quanto aos crimes de infanticídio, cuja pena aplicável é de detenção de dois a seis anos, a prescrição, em regra, ocorrerá em",
      alternativas: ["4 anos.", "6 anos.", "8 anos.", "12 anos.", "16 anos."], gabarito: 3,
      comentario: "Gabarito: D. Antes do trânsito em julgado, a prescrição regula-se pelo máximo da pena. Pena máxima de 6 anos (superior a 4 e não excedente a 8) prescreve em 12 anos (art. 109, III, do CP)." },
    { enunciado: "No que se refere à prescrição conforme o CP, assinale a opção correta.",
      alternativas: [
        "A prescrição da pretensão executória não se aplica àqueles que estejam submetidos ao regime de medida de segurança.",
        "Aplica-se a redução do prazo prescricional ao maior de 60 anos, na data da sentença, conforme recente entendimento do STJ.",
        "Aplica-se a redução do prazo prescricional na hipótese de o acusado completar 70 anos entre a data de prolação da sentença condenatória e a data do trânsito em julgado para a condenação.",
        "Calcula-se a prescrição, antes do trânsito em julgado, pela pena em abstrato, incluindo-se as causas de aumento de pena, entre elas eventual concurso de crimes.",
        "Aplica-se a redução do prazo prescricional ao indivíduo que tenha respondido ao processo penal e que possua 20 anos de idade na data da sentença."
      ], gabarito: 4,
      comentario: "Gabarito: E. O prazo cai pela metade para quem era menor de 21 anos na data do fato ou maior de 70 na data da sentença (art. 115 do CP). Quem tem 20 anos na sentença tinha menos de 21 no fato. O STJ não estende a redução a quem completa 70 anos depois da sentença. O acréscimo do concurso de crimes não entra no cálculo (art. 119)." }
  ]);
  BANCA("pcpe", "penal-pessoa", [
    { enunciado: "De acordo com o que prevê o Código Penal (CP) acerca dos crimes contra a pessoa, caracteriza, obrigatoriamente, uma qualificadora do crime de homicídio o seu cometimento",
      alternativas: ["contra vítima menor de 14 anos, apenas quando praticado na modalidade culposa.", "por motivo de vingança.", "contra a mulher, apenas no caso de menosprezo ou discriminação em razão do seu gênero.", "com emprego de arma de fogo de uso restrito.", "contra primo de policial civil, em razão da função exercida."], gabarito: 3,
      comentario: "Gabarito: D. O emprego de arma de fogo de uso restrito ou proibido qualifica o homicídio (art. 121, § 2º, VIII, do CP). A vingança não é qualificadora por si só; pode ou não ser motivo torpe. Atualização: desde a Lei 14.994/2024, o feminicídio é crime autônomo (art. 121-A)." }
  ]);
  BANCA("pcpe", "penal-patrimonio", [
    { enunciado: "De acordo com o entendimento jurisprudencial do STJ, o agente que, mediante violência ou grave ameaça pelo uso de arma fogo, subtrai coisa alheia móvel para usá-la, sem intenção de tê-la como própria, ou seja, sem o ânimo de apossamento definitivo, configura",
      alternativas: ["conduta atípica.", "tentativa de roubo.", "constrangimento ilegal.", "furto consumado.", "roubo consumado."], gabarito: 4,
      comentario: "Gabarito: E. Para o STJ, o roubo é crime complexo, que protege também a integridade física e a liberdade da vítima. Por isso, o chamado roubo de uso é típico e configura o art. 157 do CP." }
  ]);
  BANCA("pcpe", "penal-adm", [
    { enunciado: "Carlos, policial militar, em policiamento ostensivo, deu ordem legal de parada ao veículo dirigido por Marcos, que tinha acabado de praticar um roubo. Mesmo recebendo a ordem de parada do policial, Marcos saiu em fuga, tendo sido capturado posteriormente. Na situação hipotética apresentada, conforme o entendimento do STJ, Marcos praticou",
      alternativas: ["roubo, apenas.", "roubo em concurso com o crime de desacato.", "roubo em concurso com o crime de resistência.", "roubo em concurso com o crime de desobediência.", "roubo em concurso com o crime de evasão mediante violência contra a pessoa."], gabarito: 3,
      comentario: "Gabarito: D. Tema 1.060 do STJ: a desobediência à ordem legal de parada, emanada por agentes públicos em contexto de policiamento ostensivo, constitui o crime do art. 330 do CP." },
    { enunciado: "No âmbito dos crimes contra a administração pública, o ato de solicitar para si vantagem a pretexto de influir em ato praticado por funcionário público, insinuando o agente que a vantagem é também destinada ao funcionário público, caracteriza o crime de",
      alternativas: ["corrupção ativa.", "corrupção passiva.", "tráfico de influência na modalidade comum.", "tráfico de influência com causa de aumento de pena.", "prevaricação."], gabarito: 3,
      comentario: "Gabarito: D. É o tráfico de influência (art. 332 do CP). Se o agente alega ou insinua que a vantagem também se destina ao funcionário, a pena é aumentada da metade (parágrafo único)." }
  ]);

  // ===================== FGV · PC-MG · DELEGADO SUBSTITUTO (aplicação em 26/1/2025, prova tipo 1) =====================
  BANCA("pcmg", "pp-inquerito", [
    { enunciado: "Acerca das disposições do Código de Processo Penal sobre o inquérito policial, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) Logo que tiver conhecimento da prática da infração penal, a autoridade policial deverá colher informações sobre a existência de filhos, respectivas idades e se possuem alguma deficiência e o nome e o contato de eventual responsável pelos cuidados dos filhos, indicado pela pessoa presa.\n( ) Para verificar a possibilidade de haver a infração sido praticada de determinado modo, a autoridade policial poderá proceder à reprodução simulada dos fatos, desde que essa não contrarie a moralidade ou a ordem pública.\n( ) Nos crimes em que não couber ação penal de iniciativa pública, os autos do inquérito permanecerão na Delegacia de Polícia, onde aguardarão a iniciativa do ofendido ou de seu representante legal, ou serão entregues ao requerente, se o pedir, mediante traslado.\nAs afirmativas são, respectivamente,",
      alternativas: ["V – F – V.", "F – V – F.", "V – V – F.", "F – F – F.", "V – V – V."], gabarito: 2,
      comentario: "Gabarito: C. A primeira reproduz o art. 6º, X, e a segunda, o art. 7º do CPP. A terceira é falsa: pelo art. 19, os autos são remetidos ao juízo competente, onde aguardam a iniciativa do ofendido." }
  ]);
  BANCA("pcmg", "pp-prisoes", [
    { enunciado: "Após encerrar o curso de formação na Academia de Polícia, Jonas foi designado para atuar como Delegado de Polícia na unidade policial de Viçosa/MG. Ao chegar ao local, o referido agente público constatou a existência de inquéritos policiais em curso que versavam sobre os mais variados delitos, a saber: associação criminosa simples, incêndio simples, tráfico de drogas, extorsão simples e roubo simples. Analisando, separadamente, os autos, Jonas concluiu que a decretação da prisão temporária dos investigados, em cada um dos inquéritos policiais, mostra-se imprescindível para as investigações, além de existirem fundadas razões de autoria nos crimes elencados. Nesse cenário, considerando as disposições da Lei nº 7.960/1989, a decretação da prisão temporária não caberá para o crime de",
      alternativas: ["associação criminosa simples.", "tráfico de drogas.", "extorsão simples.", "incêndio simples.", "roubo simples."], gabarito: 3,
      comentario: "Gabarito: D. O incêndio não está no rol do art. 1º, III, da Lei 7.960/1989. Os demais crimes estão previstos." },
    { enunciado: "Caetano, primário e portador de bons antecedentes, capturado em flagrante pela prática do crime de furto simples, foi levado à presença de Sophia, Delegada de Polícia de plantão, ocasião em que o advogado constituído solicitou à autoridade policial a concessão de fiança em favor do seu cliente. Nesse cenário, considerando as disposições do Código de Processo Penal, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) Para determinar o valor da fiança, a autoridade terá em consideração a natureza da infração, as condições pessoais de fortuna e vida pregressa do acusado, as circunstâncias indicativas de sua periculosidade, bem como a importância provável das custas do processo, até o final do julgamento.\n( ) O réu afiançado não poderá, sob pena de cassação da fiança, mudar de residência, sem prévia permissão da autoridade processante, ou ausentar-se por mais de quinze dias de sua residência, sem comunicar àquela autoridade o lugar onde será encontrado.\n( ) A fiança tomada por termo obrigará o afiançado a comparecer perante a autoridade, todas as vezes que for intimado para atos do inquérito e da instrução criminal e para o julgamento. Quando o réu não comparecer, a fiança será havida como quebrada.\nAs afirmativas são, respectivamente,",
      alternativas: ["V – F – V.", "F – V – F.", "V – V – V.", "F – F – V.", "V – F – F."], gabarito: 0,
      comentario: "Gabarito: A. A primeira é o art. 326 e a terceira, o art. 327 do CPP. A segunda é falsa por dois motivos: o prazo do art. 328 é de oito dias, e a consequência é o quebramento da fiança, não a cassação." },
    { enunciado: "Após a realização de grande operação policial, que ensejou no cumprimento de mandados de prisão preventiva em detrimento de diversas pessoas, o Juízo competente da Comarca de Vespasiano/MG recebeu requerimentos objetivando a substituição da prisão preventiva por prisão domiciliar. Dessa forma, o referido agente público buscou, junto à legislação processual, as hipóteses que legitimam, em tese, o acolhimento das postulações. Nesse cenário, considerando as disposições do Código de Processo Penal, não poderá o Juiz substituir a prisão preventiva pela domiciliar quando o agente for",
      alternativas: ["homem, caso seja o único responsável pelos cuidados do filho de até doze anos de idade incompletos.", "imprescindível aos cuidados especiais de pessoa menor de doze anos de idade ou com deficiência.", "mulher com filho de até doze anos de idade incompletos.", "extremamente debilitado por motivo de doença grave.", "maior de oitenta anos."], gabarito: 1,
      comentario: "Gabarito: B. O art. 318, III, do CPP fala em pessoa menor de seis anos de idade ou com deficiência, e não de doze. As demais hipóteses estão no art. 318." },
    { enunciado: "Frederico, Delegado de Polícia, lavrou auto de prisão em flagrante delito em detrimento de Daniel, capturado pela prática do crime de extorsão mediante o emprego de arma de fogo. Por ocasião da audiência de custódia, o Ministério Público manifestou-se no sentido da homologação da prisão flagrancial, seguida da conversão dessa em prisão preventiva. Contudo, o Juízo, seguindo a linha intelectiva da Defensoria Pública, relaxou a prisão em flagrante. Irresignado com a decisão judicial e por entender que a prisão flagrancial é hígida, o órgão ministerial pretende recorrer da decisão prolatada. Nesse cenário, considerando as disposições do Código de Processo Penal, o Ministério Público poderá interpor",
      alternativas: ["embargos infringentes e de nulidade.", "recurso em sentido estrito.", "agravo em execução.", "recurso de apelação.", "recurso inominado."], gabarito: 1,
      comentario: "Gabarito: B. Cabe recurso em sentido estrito da decisão que relaxar a prisão em flagrante (art. 581, V, do CPP)." }
  ]);
  BANCA("pcmg", "pp-competencia", [
    { enunciado: "Marcos, Delegado de Polícia no Estado Alfa, representou pela expedição de mandado de busca e apreensão a ser cumprido no endereço de uma das lideranças da organização criminosa XYZ. Obtida a autorização judicial, realizou-se a diligência policial, sendo certo que Marcos, fortuitamente, encontrou indícios de participação, nos crimes perpetrados pelo grupo criminoso, de Carlos, Delegado de Polícia do Estado Alfa, de Mário, Juiz Estadual vinculado ao Tribunal de Justiça do Estado Alfa, e de Eduardo, membro do Ministério Público da União que oficia perante o Tribunal Regional Federal da 6ª Região. Nesse cenário, considerando as disposições da Constituição Federal, é correto afirmar que",
      alternativas: [
        "Carlos não possui foro por prerrogativa de função, devendo ser processado e julgado em primeira instância. Por sua vez, Eduardo tem prerrogativa de foro perante o Superior Tribunal de Justiça. A seu turno, Mário faz jus a julgamento originário no âmbito do Tribunal de Justiça do Estado Alfa.",
        "Carlos não possui foro por prerrogativa de função, devendo ser processado e julgado em primeira instância. Por sua vez, Eduardo e Mário têm prerrogativa de foro perante o Tribunal de Justiça do Estado Alfa.",
        "Carlos não possui foro por prerrogativa de função, devendo ser processado e julgado em primeira instância. Por sua vez, Eduardo e Mário têm prerrogativa de foro perante o Superior Tribunal de Justiça.",
        "Carlos possui foro por prerrogativa de função junto ao Tribunal de Justiça do Estado Alfa. Por sua vez, Eduardo e Mário têm prerrogativa de foro perante o Superior Tribunal de Justiça.",
        "Carlos, Eduardo e Mário possuem foro por prerrogativa de função junto ao Tribunal de Justiça do Estado Alfa."
      ], gabarito: 0,
      comentario: "Gabarito: A. O delegado não tem foro por prerrogativa na Constituição Federal. O membro do MPU que oficia perante tribunal é julgado pelo STJ (art. 105, I, a, da CF). O juiz estadual é julgado pelo Tribunal de Justiça (art. 96, III)." }
  ]);
  BANCA("pcmg", "pp-provas", [
    { enunciado: "Matheus, Delegado de Polícia, foi ouvido em uma ação penal em curso no âmbito da qual Márcio figura como réu. Durante o depoimento, a autoridade policial tratou de uma complexa investigação realizada pela PCMG, em razão da prática de crimes violentos contra o patrimônio, no Centro de Belo Horizonte/MG. Posteriormente, a defesa técnica de Márcio requereu a acareação entre Matheus, ouvido na qualidade de testemunha, e o acusado Márcio, em razão de divergências em suas declarações sobre circunstâncias relevantes para a relação processual. Nesse cenário, considerando as disposições do Código de Processo Penal, assinale a afirmativa correta.",
      alternativas: [
        "A acareação entre acusado e testemunha é cabível, sendo certo que os acareados serão reperguntados, para que expliquem os pontos de divergências, reduzindo-se a termo o ato de acareação.",
        "A acareação entre acusado e testemunha é cabível, sendo certo que, persistindo a divergência relevante, o Juiz descartará as declarações dos acareados por ocasião da formação da sua convicção.",
        "A acareação envolvendo pessoa acusada da prática de crime não é cabível, por não prestar o compromisso legal de dizer a verdade.",
        "A acareação entre acusado e testemunha não é cabível, mas somente entre testemunhas.",
        "A acareação entre acusado e testemunha não é cabível, mas somente entre acusados."
      ], gabarito: 0,
      comentario: "Gabarito: A. A acareação é admitida entre acusados, entre acusado e testemunha, entre testemunhas e entre estas e o ofendido (art. 229 do CPP). Os acareados são reperguntados sobre os pontos de divergência, e o ato é reduzido a termo (parágrafo único)." }
  ]);
  BANCA("pcmg", "pp-procedimentos", [
    { enunciado: "Tício e Mévio foram encaminhados à presença da autoridade policial responsável pelo plantão da Delegacia de Polícia de Santa Luzia/MG, em razão da prática, pelo primeiro, de um crime contra a honra do último, caracterizador de infração penal de menor potencial ofensivo. De acordo com a narrativa e considerando as disposições da Lei nº 9.099/1995, analise as afirmativas a seguir.\nI. A autoridade policial que tomar conhecimento da ocorrência lavrará termo circunstanciado e o encaminhará imediatamente ao Juizado, com o autor do fato e a vítima, providenciando-se as requisições dos exames periciais necessários.\nII. Ao autor do fato que, após a lavratura do termo, for imediatamente encaminhado ao Juizado ou assumir o compromisso de a ele comparecer, não se imporá prisão em flagrante, nem se exigirá fiança.\nIII. Comparecendo o autor do fato e a vítima, e não sendo possível a realização imediata da audiência preliminar, será designada data próxima, da qual ambos sairão cientes. Na falta do comparecimento de qualquer dos envolvidos, a Secretaria providenciará sua intimação e, se for o caso, a do responsável civil, na forma da lei.\nEstá correto o que se afirma em",
      alternativas: ["I, apenas.", "II, apenas.", "III, apenas.", "I e III, apenas.", "I, II e III."], gabarito: 4,
      comentario: "Gabarito: E. Os três itens reproduzem a Lei 9.099/1995: art. 69, caput (I), art. 69, parágrafo único (II), e arts. 70 e 71 (III)." }
  ]);
  BANCA("pcmg", "pp-anpp", [
    { enunciado: "Após a conclusão do inquérito policial deflagrado para apurar suposto crime de estelionato praticado por Mário, ensejando prejuízo de cinco mil reais à vítima, o Ministério Público ofereceu ao suposto autor do fato a celebração de um acordo de não persecução penal. De acordo com a narrativa e considerando as disposições do Código de Processo Penal, analise as afirmativas a seguir.\nI. Se o Juiz considerar inadequadas, insuficientes ou abusivas as condições dispostas no acordo de não persecução penal, remeterá os autos a órgão superior do Ministério Público, com concordância do investigado e seu defensor.\nII. Para a homologação do acordo de não persecução penal, será realizada audiência na qual o Juiz deverá verificar a sua voluntariedade, por meio da oitiva do investigado na presença do seu defensor, e sua legalidade.\nIII. A vítima será intimada da homologação do acordo de não persecução penal e de seu descumprimento.\nEstá correto o que se afirma em",
      alternativas: ["I, apenas.", "II, apenas.", "III, apenas.", "II e III, apenas.", "I, II e III."], gabarito: 3,
      comentario: "Gabarito: D. O item II é o § 4º e o item III, o § 9º do art. 28-A do CPP. O item I está errado: nesse caso, o juiz devolve os autos ao Ministério Público para que reformule a proposta, com a concordância do investigado e de seu defensor (§ 5º). A remessa ao órgão superior do MP ocorre quando o próprio MP se recusa a propor o acordo (§ 14)." }
  ]);
})();
