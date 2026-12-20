// Questões de concursos públicos da área jurídica. Os enunciados, as alternativas e os gabaritos
// reproduzem as provas oficiais, que são atos oficiais (art. 8º, IV, da Lei 9.610/1998).
// Os comentários e os flashcards de Certo ou Errado são do Aprovadex.
// Tudo é acrescentado ao final de cada tópico, sem alterar a numeração das questões existentes.
(function () {
  function LIVRO(topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "me" }, q)));
  }
  LIVRO("penal-principios", [
 {
  "enunciado": "Ao assumir a titularidade da Delegacia de certo município no interior do estado do Rio de Janeiro, o delegado Tibúrcio percebe a existência de um inquérito policial instaurado para a investigação de crime de sonegação tributária de imposto municipal. Verifica, ainda, que o valor sonegado é ínfimo, embora haja a incidência de multa e juros. Assim, o Delegado passa a deliberar sobre a possível incidência do princípio da insignificância. Nessa situação hipotética, para chegar à conclusão correta, o delegado deverá considerar que, consoante a jurisprudência do STF e do STJ, o princípio da insignificância",
  "alternativas": [
   "tem aplicabilidade restrita aos tributos federais, não alcançando os estaduais e municipais, pois não há regulamentação regional ou local possível sobre seus parâmetros, uma vez que só a União pode legislar sobre matéria penal.",
   "é aplicável aos tributos de todos os entes federativos, desde que haja norma estadual ou municipal estabelecendo os parâmetros de aferição, considerados os juros e a multa.",
   "é aplicável aos tributos de todos os entes federativos, tendo como parâmetro os limites em que a União não executa seus créditos fiscais, desconsiderados os juros e a multa.",
   "é aplicável aos tributos de todos os entes federativos, tendo como parâmetro os limites em que a União não executa seus créditos fiscais, considerados os juros e a multa.",
   "é aplicável aos tributos de todos os entes federativos, desde que haja norma estadual ou municipal estabelecendo os parâmetros de aferição, desconsiderados os juros e a multa."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Para tributos federais, o parâmetro é o valor até o qual a União dispensa a execução fiscal. Para tributos estaduais e municipais, o STJ exige norma do próprio ente fixando o patamar, porque a liberalidade da União não se estende aos demais entes. E esse valor é aferido sobre o tributo originalmente lançado, sem somar juros e multa.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Acerca dos princípios que limitam e informam o Direito Penal, é CORRETO afirmar:",
  "alternativas": [
   "Em atenção ao princípio penal da lesividade, a Constituição Federal proíbe as penas de morte, salvo em caso de guerra declarada, e as consideradas cruéis.",
   "Em observância ao princípio da legalidade, a lei penal, na modalidade stricta, permite a analogia em in malam partem.",
   "O princípio da adequação social funciona como causa supralegal de exclusão da tipicidade, não podendo ser considerado criminoso o comportamento humano socialmente aceito e adequado, que, embora tipificado em lei, não afronte o sentimento social de justiça.",
   "O Superior Tribunal de Justiça, em decisão baseada no princípio da individualização das penas, firmou entendimento no sentido de que pena cumprida em condição indigna pode ser contada em dobro."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. A adequação social afasta a tipicidade material de condutas aceitas pela sociedade (furo de orelha, tatuagem). A está errada porque a vedação da pena de morte decorre da humanidade das penas, não da lesividade. B inverte a legalidade estrita, que proíbe a analogia in malam partem. D: no cômputo em dobro da pena cumprida em condições degradantes (caso do Instituto Plácido de Sá Carvalho), o STJ invocou o princípio da fraternidade e a decisão da Corte IDH, não a individualização.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "Com relação aos princípios e às garantias penais, assinale a opção correta.",
  "alternativas": [
   "A proibição da previsão de tipos penais vagos decorre do princípio da reserva legal em matéria penal.",
   "Em nome da proibição do caráter perpétuo da pena, conforme entendimento do STJ, o cumprimento de medida de segurança se sujeita ao limite máximo de trinta anos.",
   "O princípio da culpabilidade afasta a responsabilização objetiva em matéria penal, de modo que a punição penal exige a demonstração de conduta dolosa ou culposa.",
   "O princípio da adequação social serve de parâmetro fundamental ao julgador, que, à luz das condutas formalmente típicas, deve decidir quais sejam merecedoras de punição criminal.",
   "Conforme o princípio da subsidiariedade, o direito penal somente tutela uma pequena fração dos bens jurídicos protegidos nas hipóteses em que se verifica uma lesão ou ameaça de lesão mais intensa aos bens de maior relevância."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Pelo princípio da culpabilidade, ninguém responde penalmente sem dolo ou culpa (art. 19 do CP); está vedada a responsabilidade objetiva. A erra porque a proibição de tipos vagos decorre da taxatividade (lex certa), desdobramento da legalidade, e não da reserva legal. B: pela Súmula 527 do STJ, a medida de segurança não pode ultrapassar o limite máximo da pena abstratamente cominada ao delito.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "enunciado": "O princípio da insignificância, que defende a não intervenção do Direito Penal para coibir ações típicas que causem ínfima lesão ao bem jurídico tutelado é afastado pela jurisprudência do Superior Tribunal de Justiça, por sua Súmula 599, em relação aos crimes",
  "alternativas": [
   "praticados contra as mulheres ou em condição de violência de gênero.",
   "contra o meio ambiente.",
   "contra a Administração Pública.",
   "contra a criança e o adolescente.",
   "de menor potencial ofensivo."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Súmula 599 do STJ: o princípio da insignificância é inaplicável aos crimes contra a Administração Pública. Atenção: o STF admite exceções pontuais, e o próprio STJ aceita a insignificância no descaminho, com base no valor do tributo.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Segundo entendimento sumulado do Superior Tribunal de Justiça, INAPLICÁVEL o princípio da insignificância",
  "alternativas": [
   "aos crimes ambientais e aos crimes patrimoniais sem violência ou grave ameaça à pessoa, se reincidente o acusado.",
   "aos crimes praticados contra a criança e o adolescente e aos crimes contra a ordem tributária.",
   "às contravenções penais praticadas contra a mulher no âmbito das relações domésticas e aos crimes contra a Administração pública.",
   "aos crimes de licitações e às infrações de menor potencial ofensivo, já que regidas por lei especial.",
   "aos crimes de violação de direito autoral e aos crimes previstos no estatuto do desarmamento."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Súmula 589 do STJ: é inaplicável a insignificância nos crimes ou contravenções praticados contra a mulher no âmbito das relações domésticas. Súmula 599 do STJ: inaplicável aos crimes contra a Administração Pública. As demais combinações não correspondem a súmulas do STJ.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "O estudo das teorias relaciona-se intimamente com as finalidades da pena. Nesse sentido, a teoria que sustenta que a única função efetivamente desempenhada pela pena seria a neutralização do condenado, especialmente quando a prisão acarreta seu afastamento da sociedade, é a teoria",
  "alternativas": [
   "das janelas quebradas.",
   "relativa.",
   "unificadora.",
   "absoluta.",
   "agnóstica."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. A teoria agnóstica (ou negativa) da pena, associada a Zaffaroni, sustenta que a pena não cumpre as funções declaradas (retribuição, prevenção) e que, na prática, apenas neutraliza o condenado. A teoria absoluta é retributiva; a relativa, preventiva; a unificadora, que o CP adota no art. 59, combina retribuição e prevenção.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Constitui uma das características do direito penal do inimigo",
  "alternativas": [
   "a legislação diferenciada.",
   "a punição a partir de atos executórios.",
   "a não utilização de medidas de segurança.",
   "a observância das garantias processuais penais.",
   "o abrandamento das penas na antecipação da tutela penal."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. O direito penal do inimigo (Jakobs) trata certos autores como inimigos, com legislação diferenciada: antecipação da punição a atos preparatórios, penas desproporcionalmente altas e supressão de garantias processuais. Por isso B, D e E descrevem o oposto.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-aplicacao", [
 {
  "enunciado": "Sobre o chamado “direito penal transitório”, houve quebra do princípio da continuidade normativo-típica, com a consequente abolitio criminis por meio da revogação de um tipo penal no caso de:",
  "alternativas": [
   "apropriação indébita previdenciária;",
   "crimes contra a honra praticados por meio da imprensa;",
   "rapto violento ou mediante fraude;",
   "crimes contra a propriedade industrial;",
   "roubo majorado pelo emprego de arma branca."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. A Lei 13.654/2018 revogou o inciso que previa o aumento pelo emprego de arma (inclusive branca) no roubo, sem transferir a conduta para outro dispositivo: houve abolitio da majorante, que retroage. A Lei 13.964/2019 a reinseriu (art. 157, § 2º, VII), mas só para fatos posteriores. Nos demais casos houve continuidade normativo-típica: o rapto passou ao art. 148, § 1º, V, e a apropriação previdenciária ao art. 168-A.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Em viagem ao Rio de Janeiro, Paolo, italiano, filho do embaixador da Itália no Brasil, registrado como dependente deste, com quem vive, foi à Lapa, onde se embriagou. Com a capacidade psicomotora comprometida, assumiu a direção de um veículo e, em seguida, devido à embriaguez, atropelou e matou uma pessoa. Nessa situação hipotética,",
  "alternativas": [
   "Paolo não possui imunidade diplomática, devendo a lei do Estado acreditante ser aplicada com primazia sobre a lei brasileira.",
   "Paolo não poderá ser punido pela lei brasileira, pois, salvo em caso de renúncia, possui imunidade diplomática, embora possa ser punido pelas leis do Estado acreditante.",
   "Paolo será isento de pena, seja no Brasil, seja no Estado acreditante, pois possui imunidade diplomática, salvo se renunciá-la.",
   "embora Paolo possua imunidade diplomática, excetuada a hipótese de renúncia, ela se restringe aos atos de ofício, razão pela qual ele poderá ser punido pela lei brasileira.",
   "como Paolo não fazia parte de missão diplomática, ele não possui nenhum tipo de imunidade penal, razão pela qual poderá ser punido pela lei brasileira."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pela Convenção de Viena sobre Relações Diplomáticas (art. 37), os membros da família do agente diplomático que com ele vivam gozam das mesmas imunidades. A imunidade afasta a jurisdição brasileira, mas não impede o processo no Estado acreditante, e pode ser renunciada pelo Estado de origem.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 }
]);
  LIVRO("penal-fato-tipico", [
 {
  "enunciado": "Em relação à tipicidade penal, correto afirmar que",
  "alternativas": [
   "é excluída pelos chamados princípios da insignificância e adequação social, ausentes tipicidade formal e material, respectivamente.",
   "o consentimento do ofendido, às vezes, pode afastar a própria tipicidade da conduta e, em outras, constituir causa supralegal de exclusão da ilicitude, segundo entendimento doutrinário.",
   "o erro sobre elemento do tipo exclui o dolo e, por isso, incide sobre a ilicitude do comportamento, refletindo na culpabilidade, de modo a excluí-la ou atenuá-la.",
   "é afastada nas hipóteses de crime impossível e arrependimento posterior.",
   "o dolo, segundo a teoria finalista, constitui elemento normativo do tipo."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. O consentimento do ofendido afasta a tipicidade quando o dissenso integra o tipo (ex.: violação de domicílio) e, fora disso, funciona como causa supralegal de exclusão da ilicitude, se o bem for disponível. A: insignificância e adequação social afastam a tipicidade material. C: o erro de tipo exclui o dolo, situando-se na tipicidade. D: arrependimento posterior é causa de diminuição de pena. E: para o finalismo, o dolo é elemento subjetivo do tipo.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "No que toca à classificação doutrinária dos crimes,",
  "alternativas": [
   "é imprescindível a ocorrência de resultado naturalístico para a consumação dos delitos materiais e formais.",
   "é normativa a relação de causalidade nos crimes omissivos impróprios ou comissivos por omissão, prescindindo de resultado naturalístico para a sua consumação.",
   "os crimes unissubsistentes são aqueles em que há iter criminis e o comportamento criminoso pode ser cindido.",
   "os crimes omissivos próprios dependem de resultado naturalístico para a sua consumação.",
   "os crimes comissivos são aqueles que requerem comportamento positivo, independendo de resultado naturalístico para a sua consumação, se formais."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Crime comissivo exige ação positiva; se for formal, consuma-se independentemente do resultado naturalístico. A: o crime formal dispensa o resultado. B: nos omissivos impróprios o resultado é necessário, e o nexo é normativo. C: unissubsistente é o crime de ato único, que não admite fracionamento. D: o omissivo próprio é de mera conduta.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "A frase “O tipo de ação se constitui por meio da combinação entre uma norma incriminadora da parte especial e uma norma não incriminadora da parte geral do Código Penal”, corresponde ao conceito de:",
  "alternativas": [
   "Tipo penal aberto.",
   "Norma penal em branco.",
   "Tipicidade direta.",
   "Tipicidade indireta.",
   "Tipo penal de complementação heteróloga."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Tipicidade indireta (ou mediata) ocorre quando a adequação do fato ao tipo depende de uma norma de extensão da Parte Geral, como a tentativa (art. 14, II) e a participação (art. 29). Na tipicidade direta, o fato se ajusta diretamente ao tipo da Parte Especial.",
  "banca": "MPE-PR",
  "fonte": "MPE-PR · Promotor de Justiça · 2019"
 },
 {
  "enunciado": "Para se determinar quando uma ação é causa de um resultado, foram elaboradas várias teorias. A respeito destas teorias, assinale a alternativa incorreta:",
  "alternativas": [
   "Para a Teoria da equivalência das condições, causa é a condição sem a qual o resultado não teria ocorrido.",
   "Para a Teoria da causalidade adequada, causa é a condição mais adequada para produzir o resultado, fundando-se em um juízo de possibilidade ou de probabilidade à relação causal.",
   "Para a Teoria da qualidade do efeito, causa é a condição da qual depende a qualidade do resultado, havendo diferenciação entre condições estáticas e dinâmicas, sendo que somente estas últimas seriam causa decisiva ou eficiente para o efeito.",
   "Para a Teoria da imputação objetiva, não há diferenças entre níveis de admissibilidade de riscos permitidos, posto que o nível de proteção que cada tipo penal guarda é axiologicamente o mesmo."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Pede-se a incorreta. A imputação objetiva trabalha justamente com graus de risco: só é imputável o resultado decorrente da criação de um risco proibido, ou do incremento de um risco permitido, que se realiza no resultado. As demais alternativas descrevem corretamente as teorias causais.",
  "banca": "MPE-PR",
  "fonte": "MPE-PR · Promotor de Justiça · 2019"
 }
]);
  LIVRO("penal-dolo-culpa", [
 {
  "enunciado": "A respeito do delito culposo, é correto afirmar que",
  "alternativas": [
   "admite a coautoria e a participação.",
   "admite a compensação de culpas.",
   "a culpa pode ser presumida.",
   "é possível a concorrência de culpas."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. No crime culposo não há compensação de culpas: a culpa da vítima não exclui a do agente, salvo se exclusiva. É possível, porém, a concorrência de culpas, em que dois agentes contribuem culposamente e cada um responde pelo resultado. A culpa nunca se presume. A doutrina majoritária admite coautoria em crime culposo, mas não participação.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-iter", [
 {
  "enunciado": "Sobre os institutos da desistência voluntária, do arrependimento eficaz e do arrependimento posterior, é correto afirmar que:",
  "alternativas": [
   "a não consumação, por circunstâncias alheias à vontade do agente, é compatível com a desistência voluntária;",
   "o reconhecimento da desistência voluntária dispensa o exame do iter criminis;",
   "as circunstâncias inerentes à vontade do agente são irrelevantes para a configuração da desistência voluntária;",
   "o arrependimento eficaz e a desistência voluntária somente são aplicáveis a delito que não tenha sido consumado;",
   "o reconhecimento da desistência voluntária dispensa o exame do elemento subjetivo da conduta."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Desistência voluntária e arrependimento eficaz (art. 15 do CP) pressupõem que o crime não se consumou: o agente responde só pelos atos já praticados. A: se a consumação não ocorre por circunstâncias alheias, há tentativa. B, C e E: é preciso examinar o iter criminis e a vontade do agente para distinguir desistência de tentativa.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "No tocante à tentativa, acertado afirmar que",
  "alternativas": [
   "é impunível nos casos de contravenção penal e de falta grave no curso da execução penal.",
   "o cálculo da prescrição em abstrato é regulado pelo máximo da pena cominada ao delito imputado, menos dois terços.",
   "não incide o respectivo redutor na fixação da quantidade de dias-multa.",
   "é aplicável o redutor mínimo de um terço para efeito de verificação de cabimento da suspensão condicional do processo.",
   "é possível nos crimes formais, se plurissubsistentes."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Crime formal plurissubsistente admite tentativa (ex.: extorsão em que a ameaça não chega à vítima). A: a tentativa de contravenção não é punível (art. 4º da LCP), mas a falta grave tentada é punida (art. 49, parágrafo único, da LEP). B e D: para a prescrição, considera-se a menor redução (1/3); para a suspensão condicional do processo, a maior (2/3), em favor do réu.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("penal-ilicitude", [
 {
  "enunciado": "São excludentes de ilicitude,",
  "alternativas": [
   "a coação irresistível e o aborto terapêutico.",
   "a obediência hierárquica e a legítima defesa.",
   "o estrito cumprimento do dever legal e o aborto terapêutico.",
   "a obediência hierárquica e o estrito cumprimento do dever legal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Estrito cumprimento do dever legal (art. 23, III) e aborto necessário ou terapêutico (art. 128, I) excluem a ilicitude. A coação moral irresistível e a obediência hierárquica (art. 22) excluem a culpabilidade, por inexigibilidade de conduta diversa.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "“Espécie” de legítima defesa que a doutrina afirma ser inexistente, pois a situação fática não é reconhecida como legítima defesa e não exclui a ilicitude de ação:",
  "alternativas": [
   "legítima defesa recíproca.",
   "legítima defesa própria.",
   "legítima defesa putativa.",
   "legítima defesa de terceiro.",
   "legítima defesa em proteção a quem consente com a agressão de terceiro a bem indisponível."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Não existe legítima defesa recíproca, porque a legítima defesa pressupõe agressão injusta, e quem reage legitimamente não pratica agressão injusta. Admite-se, porém, legítima defesa real contra legítima defesa putativa, e legítima defesa putativa recíproca.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-culpabilidade", [
 {
  "enunciado": "Com relação à ilicitude e à culpabilidade é CORRETO afirmar:",
  "alternativas": [
   "A prática de fato típico em razão de obediência à ordem não manifestamente ilegal de superior hierárquico é hipótese de inexigibilidade de conduta diversa e pode excluir a culpabilidade do agente.",
   "Com relação à natureza jurídica do estado de necessidade, a doutrina destaca que para a teoria unitária, ou é o estado de necessidade justificante, funcionando como causa de exclusão da ilicitude da conduta do agente ou exculpante, excludente da culpabilidade.",
   "O Código Penal Brasileiro adota a teoria limitada da culpabilidade pela qual as descriminantes putativas sempre são consideradas erro de proibição.",
   "Segundo entendimento doutrinário e jurisprudencial, a ausência de lesividade seria causa supralegal de exclusão da tipicidade, enquanto a inexigibilidade de conduta diversa e o consentimento do ofendido, quando não integrante do tipo penal, excluem a culpabilidade da conduta do agente."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. A obediência à ordem não manifestamente ilegal (art. 22) é hipótese de inexigibilidade de conduta diversa e exclui a culpabilidade do subordinado; responde o autor da ordem. B descreve a teoria diferenciadora; a unitária, adotada pelo CP, trata o estado de necessidade sempre como justificante. C: pela teoria limitada, o erro sobre a situação de fato é erro de tipo permissivo (art. 20, § 1º).",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "No sistema brasileiro de aplicação de pena, o desconhecimento da lei",
  "alternativas": [
   "é causa de diminuição da pena.",
   "não tem qualquer consequência para a pena.",
   "socorre como atenuante apenas aos menores de 21 (vinte e um) anos.",
   "isenta de pena por afastar a potencial consciência da ilicitude e, consequentemente, a culpabilidade.",
   "é circunstância atenuante da pena."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O desconhecimento da lei é inescusável (art. 21), mas funciona como circunstância atenuante (art. 65, II). Não se confunde com o erro de proibição, que recai sobre a ilicitude do fato e pode isentar de pena ou reduzi-la.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-dosimetria", [
 {
  "enunciado": "Na aplicação da pena,",
  "alternativas": [
   "incidindo as causas de diminuição da tentativa e do arrependimento posterior, pode o juiz limitar-se a uma só diminuição, prevalecendo, todavia, a causa que mais diminua.",
   "o juiz, na terceira fase do cálculo, ao fixar a fração de acréscimo pela causa de aumento identificada, sempre atentará à culpabilidade, aos antecedentes, à conduta social, à personalidade do agente, aos motivos, às circunstâncias e consequências do crime, bem como ao comportamento da vítima.",
   "as qualificadoras, representando fatores de acréscimo assinalados em quantidades fixas ou em limites, incidem na terceira fase do cálculo, não permitindo, contudo, a fixação da pena acima do máximo legal.",
   "se concorrerem duas qualificadoras em um mesmo crime, aceita a jurisprudência que só uma delas incida como tal, podendo a outra servir como circunstância agravante, se cabível.",
   "se reconhecido o crime continuado específico, aplica-se a pena de um só dos delitos, se idênticas, ou a mais grave, se diversas, aumentada, em qualquer caso, de um sexto a dois terços, considerado o número de infrações cometidas, incidindo a extinção da punibilidade sobre o total da pena imposta."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Havendo duas qualificadoras, uma qualifica o crime e a outra é usada como agravante, se prevista nos arts. 61 e 62, ou como circunstância judicial do art. 59. A: o art. 68, parágrafo único, só vale para causas da Parte Especial. B: as circunstâncias do art. 59 orientam a primeira fase. C: qualificadoras fixam novos limites de pena, não incidem na terceira fase. E: no crime continuado específico o aumento vai até o triplo, e a extinção da punibilidade incide sobre cada crime isoladamente (art. 119 e Súmula 497 do STF).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Quando o Tribunal de Justiça, em julgamento de apelação criminal exclusiva da defesa, afasta uma circunstância judicial negativa do Art. 59 do Código Penal, reconhecida no édito condenatório de primeiro grau, deve:",
  "alternativas": [
   "manter a pena final inalterada;",
   "reduzir ao mínimo legal a pena-base;",
   "devolver ao primeiro grau para nova sentença;",
   "compensar o valor final nas demais fases;",
   "reduzir proporcionalmente a pena-base."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. A Terceira Seção do STJ firmou que, afastada uma circunstância judicial negativa em recurso exclusivo da defesa, o tribunal deve reduzir proporcionalmente a pena-base. Manter a pena com outros fundamentos implicaria reformatio in pejus (art. 617 do CPP).",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 }
]);
  LIVRO("penal-concurso-crimes", [
 {
  "enunciado": "No cálculo da pena,",
  "alternativas": [
   "o aumento pelo crime continuado comum, incidente na terceira etapa, decorrerá da culpabilidade, dos antecedentes, da conduta social e da personalidade do agente, bem como dos motivos e das circunstâncias, aplicando-se a pena de um só dos crimes, se idênticas, ou mais grave, se diversas, até o triplo.",
   "se reconhecido o concurso formal, próprio ou impróprio, as penas de multa são aplicadas distinta e integralmente.",
   "o juiz, havendo concurso de causas de aumento ou de diminuição previstas na parte geral do Código Penal, pode limitar-se a um só aumento ou a uma só diminuição, prevalecendo, todavia, a causa que mais aumente ou diminua.",
   "o acréscimo na pena privativa de liberdade pelo concurso formal impróprio, incidente na terceira etapa, deve considerar o número de vítimas.",
   "o arrependimento posterior como circunstância atenuante incide na segunda fase do cálculo, mas não pode conduzir a pena abaixo do mínimo legal."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 72 do CP: no concurso de crimes, as penas de multa são aplicadas distinta e integralmente, inclusive no concurso formal. A: no crime continuado comum o aumento é de 1/6 a 2/3, conforme o número de infrações; o triplo é do continuado específico. C: o art. 68, parágrafo único, trata das causas da Parte Especial. D: no concurso formal impróprio as penas se somam. E: o arrependimento posterior é causa de diminuição, aplicada na terceira fase.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Quanto ao concurso formal,",
  "alternativas": [
   "a pena poderá exceder a que seria cabível pela regra do concurso material, se a ação ou omissão é dolosa e os crimes concorrentes resultarem de desígnios autônomos.",
   "aplicável a suspensão condicional do processo em relação às infrações penais cometidas em concurso formal impróprio ou imperfeito, uma vez que se considera a pena de cada uma, isoladamente, ainda que a somatória ultrapasse o limite de um ano.",
   "as penas de multa são aplicadas distinta e integralmente no caso de concurso formal impróprio ou imperfeito, incidindo a extinção da punibilidade sobre a pena privativa de liberdade de cada crime, isoladamente.",
   "há concurso formal próprio quando o agente, mediante uma só ação ou omissão, pratica dois ou mais crimes da mesma espécie, aplicando-se a mais grave das penas cabíveis ou, se iguais, somente uma delas, mas aumentada, em qualquer caso, de um sexto a dois terços.",
   "a pena pode ser aumentada até o triplo no caso de concurso formal impróprio ou imperfeito, considerando o Juiz a culpabilidade, os antecedentes, a conduta social e a personalidade do agente, bem como os motivos e as circunstâncias dos crimes."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. As multas são aplicadas distinta e integralmente (art. 72) e a extinção da punibilidade incide sobre a pena de cada crime isoladamente (art. 119). A: a regra do concurso material funciona como teto do concurso formal próprio (art. 70, parágrafo único). B: Súmula 243 do STJ. D: o concurso formal não exige crimes da mesma espécie. E: o aumento até o triplo é do crime continuado específico.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-penas", [
 {
  "enunciado": "Conforme a legislação e o entendimento jurisprudencial dos tribunais superiores acerca da fixação e execução da pena, é CORRETO afirmar:",
  "alternativas": [
   "A existência de circunstância atenuante pode conduzir à redução da pena abaixo do mínimo legal.",
   "A jurisprudência admite a fixação de regime inicial de cumprimento de pena semiaberto ao reincidente condenado a pena igual ou inferior a quatro anos.",
   "A pena unificada para atender ao limite de quarenta anos de cumprimento, determinado pelo art. 75 do Código Penal, é considerada para a concessão dos benefícios prisionais previstos na lei de execução penal, conforme consolidada jurisprudência do STF.",
   "Consoante expressa previsão legal, a embriaguez culposa é circunstância atenuante apta a reduzir a reprimenda nessa fase."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula 269 do STJ: é admissível o regime semiaberto aos reincidentes condenados a pena igual ou inferior a quatro anos, se favoráveis as circunstâncias judiciais. A: Súmula 231 do STJ. C: Súmula 715 do STF; os benefícios consideram a pena total aplicada. D: embriaguez culposa não é atenuante.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "No que se refere às penas restritivas de direitos,",
  "alternativas": [
   "a prestação de serviços à comunidade é aplicável a qualquer condenação não superior a quatro anos, facultado ao condenado cumpri-la em menor tempo, nunca inferior à metade da pena privativa de liberdade, se a pena substituída foi superior a um ano.",
   "a prestação pecuniária, se não paga, não poderá ser convertida em pena privativa de liberdade e será considerada dívida de valor, aplicando-se as normas da legislação relativa à dívida ativa da Fazenda Pública.",
   "a correspondente execução independe do trânsito em julgado da condenação, mas poderá o juiz, motivadamente, alterar a forma de cumprimento da prestação de serviços à comunidade, ajustando-a às condições pessoais do condenado.",
   "o juiz poderá estabelecer condição especial para a concessão do regime aberto, sem prejuízo das gerais e obrigatórias, desde que não constitua pena substitutiva.",
   "o descumprimento injustificado da restrição, imposta em sentença condenatória ou acordada em sede de transação penal, conduz à conversão para pena privativa de liberdade."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Súmula 493 do STJ: é inadmissível fixar pena substitutiva como condição especial do regime aberto. Ou seja, o juiz pode impor condições especiais, desde que não sejam penas restritivas de direitos. A: a prestação de serviços cabe em condenações superiores a seis meses (art. 46). B descreve a pena de multa (art. 51). C: a execução da pena restritiva exige trânsito em julgado (art. 147 da LEP). E: o descumprimento da transação penal não se converte em prisão (Súmula Vinculante 35).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-prd-multa", [
 {
  "enunciado": "No que concerne à aplicação das penas restritivas de direitos dos arts. 43 a 48 do CP, é correto afirmar que",
  "alternativas": [
   "ao reincidente é vedada a substituição da privativa de liberdade.",
   "o benefício não pode ser aplicado mais de uma vez no interregno de 5 (cinco) anos ao mesmo réu.",
   "a pena restritiva de direitos se converte em privativa de liberdade sempre que ocorrer o descumprimento da restrição imposta.",
   "os crimes culposos admitem sua aplicação em substituição às privativas de liberdade, independentemente da pena aplicada.",
   "penas privativas de até 2 (dois) anos em regime aberto podem ser substituídas por uma multa ou por uma pena restritiva de direitos."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 44, I, do CP: nos crimes culposos, a substituição cabe qualquer que seja a pena aplicada. A: o reincidente não específico pode obter a substituição, se socialmente recomendável (art. 44, § 3º). B confunde com a transação penal. C: a conversão pressupõe descumprimento injustificado. E: até um ano, multa ou uma restritiva; acima de um ano, uma restritiva e multa ou duas restritivas (art. 44, § 2º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-sursis-lc", [
 {
  "enunciado": "Sobre o instituto do livramento condicional, é correto afirmar que",
  "alternativas": [
   "deverá ser revogado no caso de nova condenação à pena privativa de liberdade, ainda que a decisão esteja sujeita a recurso.",
   "para sua concessão, é de rigor que o condenado não tenha cometido falta grave nos últimos 12 meses.",
   "obriga o recolhimento do egresso ao seu local de moradia em horário determinado.",
   "é cabível para as penas restritivas de direitos e penas pecuniárias."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Com a Lei 13.964/2019, o art. 83, III, b, do CP exige o não cometimento de falta grave nos últimos 12 meses. A: a revogação obrigatória exige sentença irrecorrível (art. 86). C: o recolhimento em horário fixado é condição facultativa (art. 132, § 2º, da LEP). D: o livramento só se aplica à pena privativa de liberdade.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Quanto ao livramento condicional,",
  "alternativas": [
   "a falta grave interrompe o prazo para a sua obtenção, da mesma forma que se verifica para a progressão de regime.",
   "a ausência de suspensão ou revogação antes do término do período de prova não dá ensejo à extinção da punibilidade pelo integral cumprimento da pena.",
   "é exigível o cumprimento de dois terços da pena para o condenado por associação para o tráfico, a despeito da não hediondez do delito, segundo entendimento do Superior Tribunal de Justiça.",
   "é cabível ao condenado a pena igual ou superior a dois anos, desde que comprovado o não cometimento de falta grave nos últimos vinte e quatro meses.",
   "a pena unificada para atender o limite de quarenta anos de cumprimento deve ser considerada para efeito de concessão do benefício."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O STJ exige dois terços da pena para o livramento do condenado por associação para o tráfico, por força do art. 44, parágrafo único, da Lei 11.343/2006, embora o crime não seja equiparado a hediondo. A: Súmula 441 do STJ. B: art. 90 do CP. D: o prazo é de 12 meses sem falta grave. E: Súmula 715 do STF.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Em relação ao livramento condicional, correto afirmar que",
  "alternativas": [
   "a prática de falta grave não interrompe o prazo para sua obtenção, mas o Juiz só poderá revogá-lo a requerimento do Ministério Público ou mediante representação do Conselho Penitenciário, ouvido o liberado.",
   "as penas correspondentes a infrações diversas não podem ser somadas para atingir o limite mínimo necessário para a sua concessão.",
   "condicionada a sua concessão à prévia progressão do condenado ao regime aberto, por expressa previsão legal.",
   "obrigatória a revogação se o liberado deixar de cumprir qualquer das obrigações constantes da sentença concessiva.",
   "a ausência de suspensão ou revogação antes do término do período de prova enseja extinção da punibilidade pelo integral cumprimento da pena."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 90 do CP: se até o término do livramento ele não foi revogado, considera-se extinta a pena. A: a revogação pode ocorrer também de ofício (art. 143 da LEP). B: as penas podem ser somadas (art. 84). C: não se exige passagem pelo regime aberto. D: o descumprimento de condição é causa de revogação facultativa (art. 87).",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-acao", [
 {
  "enunciado": "A ação penal é pública condicionada",
  "alternativas": [
   "no crime de dano cometido por motivo egoístico.",
   "no crime de exercício arbitrário das próprias razões, se não há emprego de violência.",
   "no crime contra a honra de servidor público em razão do exercício de suas funções, admitindo-se, porém, a legitimidade concorrente do ofendido para oferecimento de queixa.",
   "nos crimes contra a liberdade sexual, se a vítima é maior de quatorze e menor de dezoito anos.",
   "no crime de estelionato, salvo, entre outras situações, se a vítima for maior de sessenta anos."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Súmula 714 do STF: no crime contra a honra de servidor em razão das funções, a legitimidade é concorrente: queixa do ofendido ou ação pública condicionada à representação. A e B: dano por motivo egoístico e exercício arbitrário sem violência são de ação privada (arts. 167 e 345). D: crimes sexuais são de ação pública incondicionada desde a Lei 13.718/2018. E: no estelionato a exceção é para vítima maior de 70 anos, entre outras (art. 171, § 5º).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A ação penal é",
  "alternativas": [
   "pública condicionada à representação no crime de estupro de vulnerável.",
   "privada no crime de dano qualificado por motivo egoístico.",
   "exclusiva do Ministério Público, embora condicionada à representação do ofendido, por crime contra a honra de servidor público em razão do exercício de suas funções.",
   "privada, em qualquer situação, no crime de exercício arbitrário das próprias razões.",
   "pública condicionada à representação no crime de furto cometido em prejuízo de irmão, legítimo ou ilegítimo, independentemente da idade deste."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pelo art. 167 do CP, o dano qualificado por motivo egoístico (art. 163, parágrafo único, IV) é de ação privada. A: estupro de vulnerável é de ação pública incondicionada. C: Súmula 714 do STF, legitimidade concorrente. D: com violência, o exercício arbitrário é de ação pública. E: a imunidade relativa do art. 182 não se aplica se a vítima tiver 60 anos ou mais (art. 183, III).",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-punibilidade", [
 {
  "enunciado": "Com relação às causas de extinção da punibilidade, é CORRETO afirmar:",
  "alternativas": [
   "A concessão do perdão judicial nos casos previstos em lei é causa extintiva da punibilidade do crime, subsistindo, porém, o efeito condenatório da reincidência.",
   "Havendo a extinção da punibilidade de um crime de furto, se estende ela ao consequente crime de receptação da coisa subtraída em razão do princípio da indivisibilidade da ação penal.",
   "Na hipótese de crime de peculato doloso, o ressarcimento do dano precedente à sentença irrecorrível exclui a punibilidade.",
   "Nos casos de continuidade delitiva, a extinção da punibilidade pela prescrição regula-se pela pena imposta a cada um dos crimes, isoladamente, afastando-se o acréscimo decorrente da continuação."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 119 do CP e Súmula 497 do STF: no crime continuado, a prescrição considera a pena de cada crime, sem o acréscimo da continuação. A: Súmula 18 do STJ; a sentença que concede perdão judicial é declaratória e não gera reincidência (art. 120). B: art. 108; a extinção da punibilidade do crime pressuposto não se estende ao outro. C: a reparação extingue a punibilidade só no peculato culposo (art. 312, § 3º).",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "Com relação a causas extintivas de punibilidade, assinale a opção correta, de acordo com a jurisprudência dos tribunais superiores.",
  "alternativas": [
   "O indulto extingue os efeitos penais primários e secundários, penais e não penais, da condenação, exceto para fins de reincidência penal.",
   "Dada sua natureza hedionda, o delito de tráfico de entorpecentes privilegiado não é passível de indulto.",
   "A reincidência penal implica o aumento, em um terço, do prazo da prescrição da pretensão punitiva.",
   "A extinção da punibilidade de crime antecedente não interfere na punibilidade do delito de lavagem de dinheiro.",
   "A sentença que concede o perdão judicial afasta os efeitos penais da sentença penal condenatória, exceto para fins de reincidência."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. A lavagem de dinheiro é autônoma: a extinção da punibilidade da infração antecedente não impede a punição da lavagem (art. 2º, § 1º, da Lei 9.613/1998). A: o indulto atinge só os efeitos primários (Súmula 631 do STJ). B: o tráfico privilegiado não é hediondo (art. 112, § 5º, da LEP). C: a reincidência aumenta só a prescrição executória (Súmula 220 do STJ). E: o perdão judicial não gera reincidência (art. 120).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "enunciado": "No tocante à prescrição, correto afirmar que",
  "alternativas": [
   "cometido o homicídio qualificado para ocultar outro crime, a prescrição deste impede a qualificação daquele.",
   "os crimes mais leves prescrevem com os mais graves, se cometidos em concurso de delitos.",
   "é regulada pelo total da pena nos casos de evasão do condenado ou de revogação do livramento condicional.",
   "não se aplicam às penas restritivas de direito os mesmos prazos previstos para as privativas de liberdade.",
   "a sua ocorrência em relação ao crime de furto não alcança a receptação que o tinha como pressuposto."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 108 do CP: a extinção da punibilidade de crime que é pressuposto de outro não se estende a este. Assim, prescrito o furto, a receptação continua punível. A: a extinção da punibilidade de um crime conexo não impede a agravação do outro (art. 108, parte final). B: em concurso, cada crime prescreve isoladamente (art. 119). C: art. 113; regula-se pelo tempo que resta da pena. D: as restritivas seguem os prazos das privativas (art. 109, parágrafo único).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "INCORRETO afirmar que, antes de passar em julgado a sentença final, a prescrição não ocorre enquanto",
  "alternativas": [
   "o acusado, citado por edital, não comparecer, nem constituir advogado.",
   "o agente cumpre pena no estrangeiro.",
   "não resolvido incidente de insanidade mental do acusado.",
   "suspenso condicionalmente o processo.",
   "não resolvida, em outro processo, questão de que dependa o reconhecimento da existência do crime."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Pede-se a incorreta. O incidente de insanidade mental não suspende a prescrição. Suspendem: a citação por edital sem comparecimento (art. 366 do CPP), o cumprimento de pena no estrangeiro (art. 116, II, do CP), a suspensão condicional do processo (art. 89, § 6º, da Lei 9.099/1995) e a questão prejudicial (art. 116, I).",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-pessoa", [
 {
  "enunciado": "Desolados após a morte dos pais em um acidente de trânsito, os irmãos Paulo e Roberto, com 21 anos e 19 anos de idade, respectivamente, fizeram um pacto de suicídio a dois em 20/2/2022: fecharam as portas e janelas do apartamento, e Paulo abriu a válvula de gás. Após poucos minutos, ambos desmaiaram. Os vizinhos sentiram o forte odor de gás e arrombaram o apartamento, evitando o óbito dos irmãos. Em decorrência da queda da própria altura, Paulo sofreu lesão corporal leve, e Roberto, lesão corporal gravíssima. Acerca dessa situação hipotética, é correto afirmar que",
  "alternativas": [
   "Paulo e Roberto não poderão ser responsabilizados criminalmente, por se tratar de autolesões.",
   "Paulo deverá responder pelo crime de homicídio na forma tentada (art. 121 c/c art. 14, inc. II, do Código Penal), e Roberto, pelo crime de induzimento, instigação ou auxílio a suicídio ou a automutilação na forma simples (art. 122, caput, do Código Penal).",
   "Paulo deverá responder pelo crime de induzimento, instigação ou auxílio a suicídio ou a automutilação na forma qualificada (art. 122, § 1.º, do Código Penal), e Roberto não poderá ser responsabilizado criminalmente.",
   "Paulo deverá responder pelo crime de induzimento, instigação ou auxílio a suicídio ou a automutilação na forma qualificada (art. 122, § 1.º, do Código Penal), e Roberto, pelo crime de induzimento, instigação ou auxílio a suicídio ou a automutilação na forma simples (art. 122, caput, do Código Penal).",
   "Paulo deverá responder pelo crime de homicídio na forma tentada (art. 121 c/c art. 14, inc. II, do Código Penal), e Roberto não poderá ser responsabilizado criminalmente."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. No pacto de morte, quem executa o ato que poderia matar ambos responde por homicídio (tentado, se ninguém morreu). Quem apenas aderiu e sobreviveu responde pelo art. 122, que, desde a Lei 13.968/2019, pune o induzimento ou auxílio mesmo sem resultado. A forma do § 1º depende de lesão grave ou gravíssima na vítima do induzimento: Paulo sofreu só lesão leve, daí a forma simples para Roberto.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Quanto aos crimes contra a honra, correto afirmar que",
  "alternativas": [
   "não constitui difamação ou calúnia punível a ofensa irrogada em juízo, na discussão da causa, pela parte ou por seu procurador.",
   "cabível a exceção da verdade na difamação e na injúria.",
   "há isenção de pena se o querelado, antes da sentença, se retrata cabalmente da difamação ou da injúria.",
   "a ação penal é pública incondicionada na injúria com preconceito.",
   "possível a propositura de ação penal privada no caso de servidor público ofendido em razão do exercício de suas funções."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Súmula 714 do STF: o servidor ofendido em razão das funções pode oferecer queixa, em legitimidade concorrente com o Ministério Público. A: a imunidade judiciária do art. 142, I, alcança injúria e difamação, não a calúnia. B: a exceção da verdade cabe na calúnia e, na difamação, só contra funcionário público (art. 139, parágrafo único). C: a retratação vale para calúnia e difamação (art. 143). D: a injúria com preconceito que permaneceu no CP (art. 140, § 3º) é de ação pública condicionada à representação (art. 145, parágrafo único).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Na hipótese de réu condenado por crime de homicídio doloso, tendo sido reconhecidas duas qualificadoras, é correto afirmar que",
  "alternativas": [
   "uma qualificará o delito e a outra poderá ser usada para elevar a pena como agravante, se prevista no rol legal (artigo 61, CP).",
   "uma qualificará o delito e a outra poderá ser usada para majorar a pena-base e também como agravante, se prevista no rol legal (artigo 61, do CP).",
   "uma qualificará o delito e a outra poderá ser usada como causa de aumento de pena.",
   "uma qualificará o delito e a outra poderá ser usada para elevar a pena como agravante em qualquer hipótese."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Com duas qualificadoras, uma qualifica o homicídio e a outra pode elevar a pena na segunda fase, como agravante, se tiver correspondência nos arts. 61 e 62. Sem essa correspondência, é usada como circunstância judicial. Usá-la duas vezes (B) seria bis in idem.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-patrimonio", [
 {
  "enunciado": "No que se refere ao crime de roubo,",
  "alternativas": [
   "passou a ser considerado hediondo, em qualquer modalidade, pela Lei no 13.964, de 24 de dezembro de 2019.",
   "se consuma com a inversão da posse do bem mediante emprego de violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata ao agente e recuperação da coisa roubada, revelando-se imprescindível, porém, a posse mansa e pacífica ou desvigiada.",
   "configura-se na forma imprópria quando o agente, antes de subtraída a coisa, emprega violência ou grave ameaça, a fim de assegurar a impunidade do crime ou a detenção da coisa para si ou para outrem.",
   "já não constitui causa de aumento da pena o emprego de arma branca.",
   "a fração de aumento pela majorante do emprego de arma de fogo dependerá da natureza do instrumento."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 157, § 2º-A, I (aumento de 2/3 para arma de fogo) e § 2º-B (pena em dobro para arma de uso restrito ou proibido): a fração depende da natureza da arma. A: só algumas formas de roubo são hediondas. B: Súmula 582 do STJ; dispensa-se a posse mansa e pacífica. C: no roubo impróprio, a violência vem depois da subtração. D: a arma branca voltou a majorar o roubo (art. 157, § 2º, VII).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "João invade um museu público disposto a furtar um quadro. Durante a ação, quando já estava tirando o quadro da parede, depara-se com um vigilante. Diante da ordem imperativa para largar o quadro, e temendo ser alvejado, vulnera o vigilante com um projétil de arma de fogo. O vigilante vem a óbito; e João, impressionado pelos acontecimentos, deixa a cena do crime sem carregar o quadro. De acordo com o entendimento sumulado pelo Supremo Tribunal Federal, praticou-se",
  "alternativas": [
   "furto qualificado tentado em concurso com homicídio qualificado consumado.",
   "roubo próprio tentado em concurso com homicídio consumado.",
   "roubo impróprio tentado em concurso com homicídio consumado.",
   "latrocínio tentado.",
   "latrocínio consumado."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Súmula 610 do STF: há latrocínio consumado quando o homicídio se consuma, ainda que não se realize a subtração. A violência empregada para assegurar a detenção da coisa, durante a subtração, caracteriza o roubo, e o resultado morte o torna latrocínio.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-adm", [
 {
  "enunciado": "A respeito dos crimes contra a administração pública, assinale a opção correta.",
  "alternativas": [
   "A conduta de médico particular solicitar o pagamento de valor em dinheiro para atender paciente pelo Sistema Único de Saúde não configura crime funcional, pois o agente não se enquadra no conceito de funcionário público para fins penais.",
   "Comete o crime de prevaricação funcionário público que, por indulgência, deixa de responsabilizar subordinado que tenha cometido infração no exercício do cargo.",
   "Particular que aquiesce com a exigência de funcionário público, quando este comete o crime de concussão, entregando-lhe o valor pedido em razão do exercício de sua função, não comete nenhum crime nesse caso.",
   "O crime de corrupção passiva somente se configura com a efetiva prática ou omissão da conduta funcional do servidor, já que o chamado ato de ofício integra o tipo penal.",
   "Quem oferece dinheiro a perito para que este elabore laudo favorável à sua pretensão comete crime de corrupção ativa, definido no art. 333 do Código Penal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Na concussão, o particular que cede à exigência é vítima e não comete crime. A: o médico particular que atende pelo SUS é funcionário público por equiparação (art. 327, § 1º). B descreve a condescendência criminosa (art. 320). D: a corrupção passiva é formal; consuma-se com a solicitação ou o recebimento. E: oferecer vantagem a perito configura o crime do art. 343.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Qual o tratamento penal a ser dispensado ao funcionário público que, ocupando cargo em comissão, solicita, para si, em razão da função, vantagem ilícita?",
  "alternativas": [
   "Não poderá responder pelo delito de corrupção passiva, por não ocupar cargo efetivo.",
   "Responderá pelo crime de corrupção passiva, podendo ter a pena reduzida, eis que não ocupa cargo efetivo.",
   "Responderá pelo crime de corrupção passiva, devendo a pena ser aumentada da terça parte.",
   "Responderá pelo crime de corrupção passiva, podendo ter a pena aumentada em até 1/3."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 327, § 2º, do CP: a pena é aumentada da terça parte quando o autor ocupa cargo em comissão ou função de direção ou assessoramento. É aumento fixo, não variável.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Constitui crime de",
  "alternativas": [
   "tráfico de influência, delito contra a administração da justiça, solicitar ou receber dinheiro ou qualquer outra utilidade, a pretexto de influir em juiz, jurado, órgão do Ministério Público, funcionário da justiça, perito, tradutor, intérprete ou testemunha.",
   "tergiversação, delito contra a administração da justiça, o ato do advogado ou procurador judicial que defende na mesma causa, sucessivamente, partes contrárias.",
   "exploração de prestígio, delito praticado por particular contra a administração em geral, solicitar, exigir, cobrar ou obter, para si ou para outrem, vantagem ou promessa de vantagem, a pretexto de influir em ato praticado por funcionário público no exercício da função.",
   "patrocínio infiel, delito praticado por funcionário púbico contra a administração em geral, patrocinar, direta ou indiretamente, interesse privado perante a administração pública, valendo-se da qualidade de funcionário.",
   "favorecimento real, delito contra a administração da justiça, auxiliar a subtrair-se à ação de autoridade pública autor de crime a que é cominada pena de reclusão."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 355, parágrafo único, do CP: a tergiversação (defender, na mesma causa, sucessivamente partes contrárias) é crime contra a administração da justiça. A descreve a exploração de prestígio (art. 357). C descreve o tráfico de influência (art. 332). D descreve a advocacia administrativa (art. 321). E descreve o favorecimento pessoal (art. 348).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("pp-principios", [
 {
  "enunciado": "No tocante às garantias constitucionais aplicáveis ao processo penal,",
  "alternativas": [
   "todos os julgamentos dos órgãos do Poder Judiciário serão públicos, e fundamentadas todas as decisões, sob pena de nulidade, podendo a lei limitar a presença, em determinados atos, às próprias partes e a seus advogados, mas não somente a estes.",
   "o civilmente identificado jamais pode ser submetido a identificação criminal, sob pena de caracterização de constrangimento ilegal.",
   "o preso tem direito à identificação do responsável por sua prisão, mas nem sempre por seu interrogatório policial.",
   "a razoável duração do processo e os meios que garantam a celeridade de sua tramitação são garantias exclusivamente aplicáveis à ação penal.",
   "a garantia do juiz natural é contemplada, mas não só, na previsão de proibição de juízo ou tribunal de exceção."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O juiz natural está no art. 5º, XXXVII (vedação a tribunal de exceção), e também no LIII (processo pela autoridade competente). A: a lei pode limitar a presença às partes e advogados, ou somente a estes (art. 93, IX). B: há identificação criminal nas hipóteses legais (art. 5º, LVIII). C: o preso tem direito à identificação dos responsáveis pela prisão e pelo interrogatório (LXIV). D: a razoável duração vale também para o processo administrativo (LXXVIII).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("pp-inquerito", [
 {
  "enunciado": "Assinale a opção correta, acerca de inquérito policial.",
  "alternativas": [
   "A autoridade policial que preside o inquérito policial para apurar crime de ação penal pública pode, fundamentadamente, decidir sobre a conveniência e(ou) oportunidade de diligências requisitadas pelo Ministério Público.",
   "O inquérito policial, consoante o princípio da oficialidade, poderá ser instaurado apenas de ofício pela autoridade policial ou mediante requisição do Ministério Público.",
   "Com base em denúncia anônima de fato criminoso, a autoridade policial pode, independentemente de apuração prévia, instaurar inquérito policial com fundamento exclusivo naquela informação anônima.",
   "Não se permite ao indiciado qualquer tipo de intervenção probatória durante o inquérito policial.",
   "O investigado deve ter acesso a todos os elementos já documentados nos autos do inquérito policial, ressalvadas as diligências em andamento cuja eficácia dependa do sigilo."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Súmula Vinculante 14: o defensor tem acesso amplo aos elementos já documentados, mas não às diligências em andamento cuja eficácia dependa do sigilo. A: requisição do MP deve ser cumprida. B: o inquérito também se instaura por requerimento do ofendido e por requisição judicial, segundo o texto do CPP. C: a denúncia anônima exige diligências preliminares antes da instauração. D: o indiciado pode requerer diligências (art. 14).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "O inquérito policial é atividade investigatória realizada por órgãos oficiais, não podendo ficar a cargo do particular, ainda que a titularidade do exercício da ação penal pelo crime investigado seja atribuída ao ofendido. Considerando-se as características do inquérito policial, é correto afirmar que o texto anterior discorre sobre",
  "alternativas": [
   "o procedimento escrito do inquérito policial.",
   "a indisponibilidade do inquérito policial.",
   "a oficiosidade do inquérito policial.",
   "a oficialidade do inquérito policial.",
   "a dispensabilidade do inquérito policial."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Oficialidade: o inquérito é conduzido por órgão oficial do Estado, a polícia judiciária, mesmo nos crimes de ação privada. Não se confunde com a oficiosidade, que é o dever de agir de ofício nos crimes de ação pública incondicionada.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Sobre o inquérito policial, é CORRETO afirmar:",
  "alternativas": [
   "Não caberá qualquer recurso em face do despacho da autoridade policial que indeferir a abertura de inquérito policial.",
   "O acesso do advogado independe de procuração do investigado, mesmo que os autos do inquérito policial estejam conclusos à autoridade policial.",
   "O inquérito policial pode ser instaurado de ofício pela autoridade policial ou por requisição do Ministério Público, em casos de crime de ação penal pública condicionada à representação, desde que haja repercussão social do fato.",
   "O representante do Ministério Público, com atuação na área de investigação criminal, pode avocar a presidência do inquérito policial, em sede de controle difuso da atividade policial."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pelo art. 7º, XIV, do Estatuto da OAB, o advogado pode examinar autos de investigação, mesmo sem procuração, em qualquer instituição. A: cabe recurso ao chefe de Polícia (art. 5º, § 2º, do CPP). C: na ação pública condicionada, o inquérito depende de representação (art. 5º, § 4º). D: o Ministério Público não pode avocar a presidência do inquérito.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "Nos literais e expressos termos do art. 13 do CPP, incumbe à autoridade policial, entre outras funções:",
  "alternativas": [
   "providenciar o comparecimento do acusado preso, em Juízo, mediante prévia requisição.",
   "manter a guarda de bens apreendidos e objetos do crime até o trânsito em julgado da ação penal.",
   "fornecer às autoridades judiciárias as informações necessárias à instrução e julgamento dos processos.",
   "cumprir as ordens de busca e apreensão e demais decisões cautelares que tenha requisitado.",
   "servir como testemunha em ações penais quando arrolada por qualquer das partes."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 13, I, do CPP: incumbe à autoridade policial fornecer às autoridades judiciárias as informações necessárias à instrução e ao julgamento dos processos. O mesmo artigo prevê cumprir mandados de prisão, realizar diligências requisitadas e representar pela prisão preventiva.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Com relação às características do inquérito policial (IP), assinale a opção correta.",
  "alternativas": [
   "O IP, por consistir em procedimento indispensável à formação da opinio delicti, deverá acompanhar a denúncia ou a queixa criminal.",
   "Não poderá haver restrição de acesso, com base em sigilo, ao defensor do investigado, que deve ter amplo acesso aos elementos de prova já documentados no IP, no que diga respeito ao exercício do direito de defesa.",
   "É viável a oposição de exceção de suspeição à autoridade policial responsável pelas investigações, embora o IP seja um procedimento de natureza inquisitorial.",
   "Não se admite a utilização de elementos colhidos no IP, salvo quando se tratar de provas irrepetíveis, como fundamento para a decisão condenatória.",
   "A autoridade policial não poderá determinar o arquivamento dos autos de IP, salvo na hipótese de manifesta atipicidade da conduta investigada."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula Vinculante 14: o sigilo não pode ser oposto ao defensor quanto aos elementos já documentados que digam respeito ao direito de defesa. A: o inquérito é dispensável. C: não se opõe suspeição às autoridades policiais (art. 107). D: o art. 155 ressalva as provas cautelares, não repetíveis e antecipadas, e não só as irrepetíveis. E: a autoridade policial nunca arquiva inquérito (art. 17).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Sobre o inquérito policial, controle externo da atividade policial e poder investigatório do Ministério Público, analise as assertivas abaixo e assinale a alternativa incorreta:",
  "alternativas": [
   "O inquérito policial pode ser instaurado de ofício, por requisição do Ministério Público e a requerimento do ofendido em casos de crime de ação penal pública incondicionada.",
   "O membro do “Parquet”, com atuação na área de investigação criminal, pode avocar a presidência do inquérito policial, em sede de controle difuso da atividade policial.",
   "No exercício do controle externo da atividade policial, o membro do “Parquet”, pode requisitar informações, a serem prestadas pela autoridade, acerca de inquérito policial não concluído no prazo legal, bem assim requisitar sua imediata remessa ao Ministério Público ou Poder Judiciário, no estado em que se encontre.",
   "O membro do Ministério Público pode encaminhar peças de informação em seu poder diretamente ao Juizado Especial Criminal, caso a infração seja de menor potencial ofensivo.",
   "No inquérito policial, a autoridade policial assegurará o sigilo necessário à elucidação do fato ou exigido pelo interesse da sociedade e, no procedimento investigatório criminal, os atos e peças, em regra, são públicos."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pede-se a incorreta. O controle externo permite ao MP requisitar informações e diligências, mas não avocar a presidência do inquérito, que é atribuição da polícia judiciária. As demais assertivas estão de acordo com o CPP, a Lei 9.099/1995 e as normas do CNMP.",
  "banca": "MPE-PR",
  "fonte": "MPE-PR · Promotor de Justiça · 2019"
 }
]);
  LIVRO("pp-acao", [
 {
  "enunciado": "Oferecendo o ofendido ação penal privada subsidiária da pública, o Ministério Público, nos exatos termos do art. 29 do CPP,",
  "alternativas": [
   "perde interesse processual e deixa de intervir nos autos.",
   "pode intervir em todos os termos do processo, contudo, sem capacidade recursal.",
   "perde a possibilidade de representar pelo arquivamento do inquérito e não pode repudiar a queixa.",
   "pode aditar a queixa.",
   "deixa de ser parte e passa a atuar como custos legis e não pode, por exemplo, fornecer elementos de prova."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 29 do CPP: na ação privada subsidiária, o MP pode aditar a queixa, repudiá-la e oferecer denúncia substitutiva, intervir em todos os termos, fornecer provas, interpor recurso e retomar a ação como parte principal em caso de negligência do querelante.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Em relação aos crimes patrimoniais, a ação penal, no crime de",
  "alternativas": [
   "furto contra o cônjuge separado judicialmente, será pública condicionada à representação.",
   "introdução de animais em propriedade alheia, será pública condicionada à representação.",
   "dano, será sempre pública incondicionada.",
   "apropriação indébita contra irmão maior de 60 (sessenta) anos, será pública condicionada à representação.",
   "furto contra tio com quem coabita, será pública condicionada à representação em relação ao estranho que participou do crime."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 182, I, do CP: o crime patrimonial contra cônjuge separado judicialmente depende de representação. B: a introdução de animais em propriedade alheia é de ação privada (art. 167). C: algumas formas de dano são de ação privada. D e E: a imunidade relativa não vale para vítima com 60 anos ou mais nem para o estranho que participa do crime (art. 183, II e III).",
  "banca": "MPE-SP",
  "fonte": "MPE-SP · Promotor de Justiça · 2019"
 }
]);
  LIVRO("pp-anpp", [
 {
  "enunciado": "Em relação ao acordo de não persecução penal, a legislação vigente estabelece:",
  "alternativas": [
   "É cabível acordo de não persecução penal para infração penal praticada sem violência ou grave ameaça, com pena mínima igual ou inferior a quatro anos.",
   "A vítima será intimada da homologação do acordo de não persecução penal, mas não de seu descumprimento.",
   "É cabível acordo de não persecução penal, mesmo se o agente tiver se beneficiado, nos cinco anos anteriores ao cometimento da infração penal, em transação penal ou suspensão condicional do processo.",
   "Para aferição da pena mínima cominada ao delito, não devem ser consideradas as causas de aumento e diminuição aplicáveis ao caso.",
   "Se o juiz considerar inadequadas, insuficientes ou abusivas as condições dispostas no acordo de não persecução penal, devolverá os autos ao Ministério Público para que seja reformulada a proposta de acordo, com concordância do investigado e seu defensor."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 28-A, § 5º, do CPP: se o juiz considerar inadequadas, insuficientes ou abusivas as condições, devolve os autos ao MP para reformular a proposta, com a concordância do investigado e de seu defensor. A: pena mínima inferior a quatro anos. B: a vítima é intimada da homologação e do descumprimento (§ 9º). C: o benefício nos cinco anos anteriores impede o acordo (§ 2º, III). D: as causas de aumento e de diminuição devem ser consideradas (§ 1º).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("pp-competencia", [
 {
  "enunciado": "Num crime de estelionato praticado em Belo Horizonte contra uma agência bancária do Banco do Brasil S.A, no qual o agente obteve vantagem financeira, é CORRETO afirmar que a competência para a ação penal é da",
  "alternativas": [
   "Justiça Estadual ou da Justiça Federal, a depender da regra de prevenção.",
   "Justiça Estadual ou da Justiça Federal, o que será definido a partir da autoridade policial responsável pela condução do inquérito, respectivamente, Polícia Civil ou Polícia Federal.",
   "Justiça Estadual.",
   "Justiça Federal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O Banco do Brasil é sociedade de economia mista; os crimes contra ela são da Justiça Estadual (Súmula 42 do STJ). Seria federal se a vítima fosse a Caixa Econômica Federal, que é empresa pública.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "No tocante à competência no processo penal, o Código de Processo Penal estabelece:",
  "alternativas": [
   "Quando incerto o limite territorial entre duas ou mais jurisdições, ou quando incerta a jurisdição por ter sido a infração consumada ou tentada nas divisas de duas ou mais jurisdições, a competência firmar-se-á pelo domicílio ou residência do réu.",
   "Na determinação da competência por conexão ou continência, no concurso de jurisdições de mesma categoria, preponderará sempre a competência por prevenção.",
   "Nos casos de exclusiva ação de iniciativa privada, o querelante poderá preferir o foro de seu domicílio ou residência, ainda quando conhecido o lugar da infração.",
   "Em caso de estelionato praticado mediante depósito, a competência será definida pelo local de domicílio da vítima e, em caso de pluralidade de vítimas, a competência firmar-se-á pela prevenção.",
   "A competência será, de regra, determinada pelo lugar em que se consumar a infração, ou, no caso de tentativa, pelo lugar em que for praticado o primeiro ato de execução."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 70, § 4º, do CPP (Lei 14.155/2021): no estelionato por depósito, transferência ou cheque sem fundos, a competência é do domicílio da vítima e, havendo várias vítimas, firma-se pela prevenção. A: divisa incerta resolve-se por prevenção (art. 70, § 3º). C: o querelante pode optar pelo domicílio do réu, não pelo seu (art. 73). E: na tentativa vale o lugar do último ato de execução.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Deputado federal eleito pelo estado do Ceará que praticar crime de estelionato em São Luís – MA antes de entrar em exercício no cargo eletivo deverá ser processado no(a)",
  "alternativas": [
   "Supremo Tribunal Federal.",
   "Superior Tribunal de Justiça.",
   "justiça federal do Ceará, em razão do cargo ocupado.",
   "justiça estadual comum do Ceará, na comarca de Fortaleza.",
   "justiça estadual comum do Maranhão, na comarca de São Luís."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Após a AP 937, o foro no STF alcança só crimes cometidos durante o exercício do cargo e relacionados às funções. Crime anterior à posse e sem relação com o mandato segue a regra comum: Justiça Estadual do lugar da consumação.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "enunciado": "Sobre competência, nos termos do Código de Processo Penal, analise as assertivas abaixo e assinale a alternativa incorreta:",
  "alternativas": [
   "A competência será, de regra, determinada pelo lugar em que se consumar a infração, ou, no caso de tentativa, pelo lugar em que for praticado o último ato de execução.",
   "Tratando-se de infração continuada ou permanente, praticada em território de duas ou mais jurisdições, a competência firmar-se-á pela prevenção.",
   "Não sendo conhecido o lugar da infração, a competência regular-se-á pelo juízo que primeiro praticou algum ato processual.",
   "Havendo conexão ou continência, no concurso de jurisdições da mesma categoria, prevalecerá a do lugar em que houver ocorrido o maior número de infrações, se as respectivas penas forem de igual gravidade.",
   "Se reconhecida inicialmente ao júri a competência por conexão ou continência, o juiz, se vier a desclassificar a infração ou impronunciar ou absolver o acusado, de maneira que exclua a competência do júri, remeterá o processo ao juízo competente."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Pede-se a incorreta. Não sendo conhecido o lugar da infração, a competência regula-se pelo domicílio ou residência do réu (art. 72 do CPP), e não pelo juízo que primeiro praticou algum ato. As demais assertivas reproduzem os arts. 70, 71, 78 e 81, parágrafo único.",
  "banca": "MPE-PR",
  "fonte": "MPE-PR · Promotor de Justiça · 2019"
 },
 {
  "enunciado": "No que concerne à competência, o STF entende, por súmula, que",
  "alternativas": [
   "o foro competente para o processo e o julgamento dos crimes de estelionato, sob a modalidade da emissão dolosa de cheque sem provisão de fundos, é o do local onde o título foi emitido (521).",
   "a competência do Tribunal de Justiça para julgar prefeitos se restringe aos crimes de competência da Justiça comum estadual; nos demais casos, a competência originária caberá ao respectivo tribunal de segundo grau (702).",
   "salvo ocorrência de tráfico para o exterior ou entre Estados da Federação, quando, então, a competência será da Justiça Federal, compete à Justiça dos Estados o processo e o julgamento dos crimes relativos a entorpecentes (522).",
   "o foro por prerrogativa de função estabelecido pela Constituição Estadual prevalece sobre a competência constitucional do Tribunal do Júri (721).",
   "é competente o Supremo Tribunal Federal para julgar conflito de jurisdição entre juiz de direito do Estado e a Justiça Militar local (555)."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula 702 do STF: a competência do TJ para julgar prefeitos restringe-se aos crimes da Justiça Comum Estadual; nos demais casos, a competência originária é do respectivo tribunal de segundo grau (TRF ou TRE). A: Súmula 521; vale o local da recusa do pagamento. C: a Súmula 522 não menciona tráfico interestadual. D: Súmula 721; prevalece o Júri. E: Súmula 555; competente é o TJ.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Em matéria de competência,",
  "alternativas": [
   "cabe à Justiça Estadual do local da apreensão da droga remetida do exterior pela via postal processar e julgar o respectivo crime de tráfico.",
   "cabe à Justiça Comum Estadual processar e julgar crime em que indígena figure como vítima, mas não quando a ele for atribuída a autoria da infração.",
   "a conexão determina a reunião dos processos, ainda que um deles já tenha sido julgado.",
   "cabe ao Tribunal de Justiça do Estado processar e julgar o mandado de segurança contra ato do juizado especial.",
   "fica firmada em razão da entidade ou órgão ao qual apresentado o documento público falso, independentemente da qualificação do órgão expedidor."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Súmula 546 do STJ: no uso de documento falso, a competência é definida pela entidade ou órgão a quem o documento foi apresentado, independentemente do órgão expedidor. A: tráfico internacional é federal. B: Súmula 140 do STJ, estadual tanto para indígena autor como vítima. C: Súmula 235 do STJ. D: Súmula 376 do STJ; compete à turma recursal.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Caso seja verificada conexão probatória entre fatos concernentes a crimes de competência da justiça estadual e a crimes de competência da justiça federal, é correto afirmar que",
  "alternativas": [
   "o processamento e o julgamento dos crimes de forma unificada não é possível, em razão da impossibilidade de modificação da regra de competência material pela conexão.",
   "o juízo estadual é o competente para o processamento e o julgamento dos crimes conexos, com exceção da hipótese de posterior sentença absolutória em relação ao delito estadual.",
   "o juízo federal é o competente para o processamento e o julgamento dos crimes conexos, independentemente da pena prevista para cada um dos delitos.",
   "o juízo federal é o competente para o processamento e o julgamento dos crimes conexos, salvo o caso de ser prevista pena mais grave ao delito estadual.",
   "o juízo federal é o competente para o processamento e o julgamento unificado dos crimes, excluída a hipótese de posterior sentença absolutória em relação ao delito federal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Súmula 122 do STJ: compete à Justiça Federal o processo e julgamento unificado dos crimes conexos de competência federal e estadual, não se aplicando a regra do art. 78, II, a, do CPP. Ou seja, pouco importa qual pena é mais grave.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Sobre as disposições processuais especiais da Lei nº 9.613/1998 (que dispõe sobre os crimes de “lavagem” ou ocultação de bens, direitos e valores, e dá outras providências), é INCORRETO afirmar:",
  "alternativas": [
   "No curso das investigações de crimes de lavagem de bens, direitos ou valores, ordens de prisão ou medidas assecuratórias de bens, direitos ou valores poderão ser suspensas pelo juiz, ouvido o Ministério Público, quando a sua execução imediata puder comprometer as investigações.",
   "No processo por crime previsto na Lei nº 9.613/1998, não se aplica o disposto no art. 366 do CPP, devendo o acusado que não comparecer nem constituir advogado ser citado por edital, prosseguindo o feito até o julgamento, com a nomeação de defensor dativo.",
   "O processo e o julgamento dos crimes previstos na Lei nº 9.613/1998 independem do processo e julgamento das infrações penais antecedentes, ainda que praticados em outro país, cabendo ao juiz competente para os crimes previstos nesta Lei a decisão sobre a unidade de processo e julgamento.",
   "O processo e o julgamento dos crimes previstos na Lei nº 9.613/1998 não são da competência da Justiça Federal nas hipóteses em que a infração penal antecedente for de competência da Justiça Federal, tendo em vista serem crimes autônomos."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Pede-se a incorreta. A Lei 9.613/1998 (art. 2º, III, b) atribui à Justiça Federal a lavagem quando a infração antecedente for de competência federal. As demais repetem a lei: suspensão de ordens de prisão (art. 4º-B), inaplicabilidade do art. 366 do CPP (art. 2º, § 2º) e autonomia do processo (art. 2º, II).",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 }
]);
  LIVRO("pp-provas", [
 {
  "enunciado": "O Superior Tribunal de Justiça tem entendido, quanto ao ingresso forçado em domicílio, que não é suficiente apenas a ocorrência de crime permanente, sendo necessárias fundadas razões de que um delito está sendo cometido, para assim justificar a entrada na residência do agente, ou, ainda, a autorização para que os policiais entrem no domicílio. Segundo a nova orientação jurisprudencial, a comprovação dessa autorização, com prova da voluntariedade do consentimento, constitui:",
  "alternativas": [
   "interesse processual do acusado;",
   "interesse processual da acusação;",
   "faculdade da acusação;",
   "faculdade do acusado;",
   "ônus da acusação."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Para o STJ, cabe à acusação provar a voluntariedade do consentimento do morador para o ingresso policial, preferencialmente por registro escrito e audiovisual. A dúvida sobre o consentimento torna ilícita a prova obtida.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "O interrogatório do acusado",
  "alternativas": [
   "pode ser realizado por sistema de videoconferência, desde que necessária a medida para prevenir risco à segurança pública e intimadas as partes da decisão que o determinar com 05 (cinco) dias de antecedência.",
   "em processo por tráfico de entorpecentes deve ocorrer após a inquirição das testemunhas arroladas pela acusação e pela defesa, nesta ordem, sob pena de nulidade do feito, independentemente da data de encerramento da instrução criminal.",
   "deve ser realizado novamente nas hipóteses de emendatio libelli e mutatio libelli.",
   "pode ser procedido novamente a todo tempo a pedido fundamentado de qualquer das partes, vedada, no entanto, a repetição do ato por determinação de ofício do juiz.",
   "pode ser novamente realizado por tribunal, câmara ou turma no julgamento de recurso de apelação."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 616 do CPP: no julgamento das apelações, o tribunal pode proceder a novo interrogatório do acusado. A: a videoconferência é para réu preso e exige intimação com 10 dias de antecedência (art. 185, §§ 2º e 3º). B: a regra do interrogatório ao final vale para processos com instrução não encerrada até a publicação da ata do HC 127.900 do STF. C: não há essa obrigatoriedade. D: o juiz pode repetir o ato de ofício (art. 196).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Com base na orientação jurisprudencial assentada no STJ, em relação à prova, é correto afirmar que, no crime de",
  "alternativas": [
   "embriaguez na condução de veículo automotor, a prova sobre a alteração da capacidade psicomotora do condutor não admite prova testemunhal.",
   "tráfico de drogas, é necessário prova de que a venda vise aos frequentadores do estabelecimento de ensino, para o reconhecimento da respectiva majorante.",
   "furto, a comprovação da causa de aumento do rompimento de obstáculo, quando desaparecerem os vestígios, não admite prova testemunhal.",
   "receptação, uma vez apreendida a res furtiva em poder do réu, cabe à defesa apresentar prova acerca da origem lícita do bem.",
   "roubo, é imprescindível a apreensão e perícia da arma de fogo, para a comprovação da respectiva causa de aumento."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Para o STJ, apreendido o bem em poder do acusado, cabe à defesa demonstrar a origem lícita ou o desconhecimento da origem ilícita (art. 156 do CPP). A: a embriaguez ao volante admite prova testemunhal (art. 306, § 2º, do CTB). C: desaparecidos os vestígios, a prova testemunhal supre o exame (art. 167). E: a apreensão e a perícia da arma são dispensáveis se houver outros meios de prova.",
  "banca": "MPE-SP",
  "fonte": "MPE-SP · Promotor de Justiça · 2019"
 },
 {
  "enunciado": "Com base na orientação jurisprudencial assentada no STJ quanto à ilicitude da prova, é considerada ilícita a prova",
  "alternativas": [
   "obtida por meio de revista íntima em estabelecimentos prisionais, por violar o direito à intimidade, quando realizada conforme as normas administrativas e houver fundada suspeita de tráfico.",
   "obtida diretamente dos dados constantes de aparelho celular, decorrentes de mensagens de textos SMS ou conversas por meio de WhatsApp, quando ausente prévia autorização judicial.",
   "obtida através de busca pessoal em mulher realizada por policial masculino, por violar o direito à intimidade, quando comprovado que a presença de uma policial feminina para a realização do ato importará retardamento da diligência.",
   "resultante de escuta ambiental realizada por um dos interlocutores, sem o conhecimento do outro, por violar o direito à intimidade.",
   "decorrente de busca domiciliar e apreensão de droga, desprovida do respectivo mandado, ante a inviolabilidade do domicílio, quando houver fundadas razões de prática da traficância."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Para o STJ, é ilícita a prova obtida diretamente de mensagens de celular (SMS, WhatsApp) sem autorização judicial. A, C e D descrevem provas lícitas. E: havendo fundadas razões de flagrante de crime permanente, o ingresso sem mandado é lícito.",
  "banca": "MPE-SP",
  "fonte": "MPE-SP · Promotor de Justiça · 2019"
 },
 {
  "enunciado": "Nos termos do art. 158, parágrafo único, do CPP, dar-se-á prioridade à realização do exame de corpo de delito quando se tratar de crime",
  "alternativas": [
   "cometido por idoso.",
   "cometido por réu preso temporariamente.",
   "cometido por réu preso preventivamente.",
   "hediondo.",
   "que envolva violência doméstica e familiar contra mulher."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 158, parágrafo único, do CPP: tem prioridade o exame de corpo de delito em crime que envolva violência doméstica e familiar contra a mulher, ou violência contra criança, adolescente, idoso ou pessoa com deficiência.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "A doutrina denomina “confissão qualificada” aquela em que o acusado",
  "alternativas": [
   "admite a prática criminosa, mas alega, em sua defesa, alguma causa que o beneficia, como uma excludente de ilicitude.",
   "não só confessa os fatos cometidos por si, mas também aponta os demais coautores ou partícipes da empreitada criminosa.",
   "fica em silêncio; contudo, tal modalidade não fora recepcionada pela Constituição de 1988, que garante nenhum prejuízo ao acusado nesses casos.",
   "colabora ativamente com a apuração do crime, inclusive interrompendo ou impedindo que os fatos se consumem.",
   "se retrata da negativa dos fatos ocorrida perante a autoridade policial e admite-os espontaneamente perante o magistrado."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Na confissão qualificada, o réu admite o fato mas alega em seu favor uma tese defensiva, como legítima defesa. Para o STJ (Súmula 545), se a confissão for usada para fundamentar a condenação, incide a atenuante do art. 65, III, d, do CP.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Em relação à colaboração premiada, assinale a opção correta.",
  "alternativas": [
   "A colaboração premiada é benefício de natureza personalíssima cujos efeitos, no entanto, são extensíveis a corréus.",
   "Em caso de conflito de interesses entre a parte que pretende a colaboração e seu advogado ou defensor público, ou em se tratando de colaborador hipossuficiente, deve prevalecer o interesse manifestado pela defesa técnica (advogado constituído ou defensor público), porquanto esta é a mais habilitada para avaliar a conveniência e oportunidade do prosseguimento da proposta.",
   "A homologação do acordo de colaboração premiada determina, necessariamente, a efetivação dos benefícios nele acertados.",
   "Cabe ao órgão julgador da ação penal que vier a ser deflagrada sobre fatos objeto da colaboração decidir sobre a extensão e a aplicabilidade dos benefícios pactuados no acordo de colaboração homologado.",
   "Apesar de ser um negócio jurídico processual personalíssimo, o acordo de colaboração premiada, conforme entendimento unânime do Pleno do STF, pode ser impugnado por coautores ou partícipes do colaborador na organização criminosa e nas infrações penais por ela praticadas."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. O STF assentou que o acordo homologado não garante, por si, os benefícios: cabe ao juízo da sentença verificar a eficácia da colaboração e aplicar o prêmio (art. 4º, § 11, da Lei 12.850/2013). A: os efeitos são pessoais. B: prevalece a vontade do colaborador, que deve estar assistido. C: a homologação examina só regularidade, legalidade e voluntariedade. E: o STF entendeu que o acordo, como negócio personalíssimo, não pode ser impugnado por coautores ou partícipes.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Em relação ao acordo de colaboração premiada, a Lei de Organização Criminosa, Lei no 12.850, de 02 de agosto de 2013, estabelece:",
  "alternativas": [
   "Configura violação de sigilo e quebra de confiança e da boa-fé a divulgação das tratativas iniciais acerca do acordo de colaboração premiada, assim como de documento que formalize tais tratativas, até o levantamento de sigilo por decisão judicial.",
   "Medidas cautelares reais ou pessoais podem ser decretadas com fundamento apenas nas declarações do colaborador, as quais, porém, são insuficientes, como fundamento único, para decisão de recebimento de denúncia e sentença condenatória.",
   "Dado o sigilo, o registro das tratativas e dos atos de colaboração não deve ser feito por meios ou recursos de gravação magnética, estenotipia ou técnica similar.",
   "Caso não haja indeferimento sumário de acordo de colaboração premiada, as partes deverão firmar termo de confidencialidade para prosseguimento das tratativas, mas isso não vincula os órgãos envolvidos na negociação, nem impede o indeferimento posterior sem justa causa.",
   "Se beneficiado por perdão judicial ou não denunciado, o colaborador não poderá ser ouvido em juízo, mas apenas na fase de investigação."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 3º-B da Lei 12.850/2013: o recebimento da proposta marca o início das negociações, e sua divulgação antes do levantamento do sigilo configura violação de sigilo e quebra da confiança e da boa-fé. B: nenhuma medida cautelar pode se fundar apenas nas declarações do colaborador (art. 4º, § 16). C: o registro deve ser feito por gravação (art. 4º, § 13). D: o termo de confidencialidade vincula e impede o indeferimento posterior sem justa causa (art. 3º-B, § 2º). E: o colaborador pode ser ouvido em juízo (art. 4º, § 12).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("pp-prisoes", [
 {
  "enunciado": "Assinale a opção correta no que concerne a prisão e medidas cautelares.",
  "alternativas": [
   "Por ser a prisão medida urgente, admite-se que ela seja efetuada em qualquer lugar e dia, e a qualquer hora.",
   "Dispensa-se a assinatura no mandado de prisão quando a autoridade judiciária responsável por sua expedição se fizer presente em seu cumprimento.",
   "A falta de exibição de mandado não obsta a prisão se a infração for inafiançável.",
   "Tanto o ato de prisão quanto a aplicação de medidas cautelares requerem que sejam observados a necessidade, a adequação, a regulamentação, os usos e costumes e os princípios gerais de direito.",
   "Ao juiz é proibido dispensar a manifestação da parte contrária antes de decidir sobre o pedido de medida cautelar."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 287 do CPP: se a infração for inafiançável, a falta de exibição do mandado não obsta a prisão, e o preso é apresentado imediatamente ao juiz. A: a prisão respeita a inviolabilidade do domicílio (art. 283, § 2º). B: o mandado deve ser assinado pela autoridade (art. 285, parágrafo único). D: o art. 282 fala em necessidade e adequação. E: em urgência ou perigo de ineficácia, dispensa-se a oitiva prévia (art. 282, § 3º).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "A respeito da prisão em flagrante, é INCORRETO afirmar:",
  "alternativas": [
   "A realização de audiência de custódia se restringe aos casos de prisão em flagrante delito.",
   "Nos crimes permanentes, a prisão em flagrante pode ser efetuada enquanto não cessar a permanência.",
   "O presidente da república não pode ser preso em flagrante delito por mais grave que seja o crime praticado.",
   "Se o autor do delito não foi preso no local da infração e não está sendo perseguido, sua apresentação espontânea perante a autoridade policial impede a prisão em flagrante."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Pede-se a incorreta. A audiência de custódia vale para toda espécie de prisão, inclusive temporária, preventiva e definitiva, como decidiu o STF e prevê o art. 287 do CPP. B: art. 303. C: art. 86, § 3º, da CF. D: a apresentação espontânea, sem perseguição, afasta o flagrante.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "Em relação à prisão preventiva e às medidas cautelares alternativas à prisão, o Código de Processo Penal estabelece:",
  "alternativas": [
   "A decisão que decretar, substituir ou denegar a prisão preventiva será motivada e fundamentada, admitindo-se, no caso de denegação da prisão, que haja simples indicação do ato normativo aplicável ao caso.",
   "O juiz pode revogar a prisão preventiva se, no correr da investigação ou do processo, verificar a falta de motivo para que ela subsista, mas o mesmo juiz já não pode depois novamente decretá-la.",
   "A decisão que decretar a prisão preventiva deve ser motivada e fundamentada em receio de perigo e existência concreta de fatos novos ou contemporâneos que justifiquem a aplicação da medida adotada.",
   "O juiz somente pode substituir a prisão preventiva pela domiciliar quando o agente for maior de oitenta anos e extremamente debilitado por motivo de doença grave.",
   "A suspensão do exercício de função pública ou de atividade de natureza econômica ou financeira é medida cautelar diversa da prisão, cabível independentemente de haver receio de utilização da função ou atividade para a prática de infrações penais."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 312, § 2º, e art. 315, § 1º, do CPP: a decisão deve indicar receio de perigo e fatos novos ou contemporâneos. A: não se considera fundamentada a decisão que apenas indica o ato normativo (art. 315, § 2º, I). B: a preventiva pode ser novamente decretada (art. 316). D: as hipóteses do art. 318 são alternativas. E: a suspensão da função exige justo receio de uso para infrações (art. 319, VI).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A prisão preventiva imposta à mulher gestante ou que for mãe ou responsável por crianças ou pessoas com deficiência será substituída por prisão domiciliar, desde que",
  "alternativas": [
   "não se trate a gestante de reincidente ou portadora de maus antecedentes.",
   "não seja a gestante líder de organização criminosa ou participante de associação criminosa.",
   "não se trate de acusada por crime hediondo ou equiparado.",
   "não tenha cometido crime com violência ou grave ameaça à pessoa e não tenha cometido o crime contra seu filho ou dependente.",
   "tenha havido prévia reparação do dano e as circunstâncias do fato e a personalidade da gestante indicarem se tratar de medida suficiente à prevenção e reprovação do crime."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 318-A do CPP: a preventiva da gestante, mãe ou responsável por criança ou pessoa com deficiência é substituída por domiciliar, desde que o crime não tenha sido cometido com violência ou grave ameaça nem contra o filho ou dependente.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Com referência à aplicação das medidas cautelares e à concessão da liberdade provisória, assinale a opção correta.",
  "alternativas": [
   "As medidas cautelares podem ser decretadas no curso da investigação criminal, de ofício, pelo magistrado, ou por representação da autoridade policial ou do Ministério Público.",
   "O descumprimento de qualquer das obrigações impostas a título de medida cautelar é causa suficiente para a decretação imediata de prisão preventiva.",
   "A concessão de liberdade provisória por meio de pagamento de fiança, quando cabível, não impede a cumulação da fiança com outras medidas cautelares.",
   "Ausentes os requisitos para a decretação da prisão preventiva, é admissível a concessão de liberdade provisória aos crimes hediondos mediante o arbitramento de fiança.",
   "O não comparecimento aos atos do processo, quando regularmente intimado e sem motivo justo, é causa de quebra da fiança, cuja declaração independe de decisão judicial."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 319, § 4º, do CPP: a fiança pode ser cumulada com outras medidas cautelares. A: desde a Lei 13.964/2019, o juiz não decreta cautelares de ofício. B: no descumprimento, o juiz pode substituir, cumular e, em último caso, decretar a preventiva (art. 282, § 4º). D: crimes hediondos são inafiançáveis (art. 323, II), sem prejuízo da liberdade provisória sem fiança. E: a quebra da fiança é declarada pelo juiz (art. 341).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-procedimentos", [
 {
  "enunciado": "Em relação ao procedimento dos crimes dolosos contra a vida, é correto afirmar que é:",
  "alternativas": [
   "inadmissível a pronúncia do réu, sem qualquer lastro probatório produzido em juízo, fundamentada exclusivamente em elementos informativos colhidos na fase inquisitorial;",
   "admissível a pronúncia do réu, sem qualquer lastro probatório produzido em juízo, fundamentada exclusivamente em elementos informativos colhidos na fase inquisitorial;",
   "inadmissível a pronúncia do réu, com lastro probatório produzido em juízo, fundamentada supletivamente em elementos informativos colhidos na fase inquisitorial;",
   "admissível a pronúncia do réu, sem qualquer lastro probatório produzido em juízo, desde que haja pedido de produção de provas em plenário;",
   "inadmissível a pronúncia do réu, com lastro probatório produzido em juízo, sem que haja a reprodução perante o Conselho de Sentença."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Para o STJ, a pronúncia não pode se fundar exclusivamente em elementos do inquérito, não confirmados em juízo (art. 155 do CPP). A orientação foi firmada pela Sexta Turma e confirmada pela Quinta Turma.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Cabível a absolvição sumária",
  "alternativas": [
   "se demonstrada a existência de causa de exclusão do crime, mas unicamente no procedimento do júri.",
   "se provado, no procedimento comum, não ser o acusado autor ou partícipe do fato.",
   "por inimputabilidade, em determinada situação, no procedimento do júri.",
   "se demonstrada, no procedimento comum, a manifesta existência de qualquer causa excludente da culpabilidade.",
   "sempre que demonstrada, no procedimento do júri, a existência de causa de isenção de pena."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 415, parágrafo único, do CPP: no Júri, a inimputabilidade só gera absolvição sumária se for a única tese defensiva. A: o procedimento comum também prevê absolvição sumária por excludente (art. 397, I). B: não ser autor ou partícipe é hipótese do Júri (art. 415, II). D: o art. 397, II, ressalva a inimputabilidade. E: não é sempre, pela ressalva da inimputabilidade.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "De acordo com as previsões legalmente estabelecidas (CPP, art. 427 e 428), é correto afirmar que o desaforamento",
  "alternativas": [
   "pode ser determinado, se houver dúvida quanto à imparcialidade do Júri.",
   "deve ser indeferido de pronto, se motivado unicamente por excesso de serviço do órgão judicial.",
   "pode ocorrer, a fim de preservar a segurança pessoal da vítima e de seus familiares.",
   "pode ser determinado de ofício pelo Juiz Presidente do Tribunal do Júri.",
   "quando deferido, deve levar o julgamento para Comarca de outra região do Estado."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 427 do CPP: o desaforamento cabe por interesse da ordem pública, dúvida sobre a imparcialidade do júri ou risco à segurança pessoal do acusado. Também cabe por excesso de serviço (art. 428). Exige requerimento ou representação, e prefere-se comarca da mesma região.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Ao final da primeira fase do procedimento do júri,",
  "alternativas": [
   "o Juiz, ao pronunciar o réu, não pode reconhecer em seu favor a existência de causa especial de diminuição da pena.",
   "o Juiz deve sempre absolver o acusado desde logo no caso de inimputabilidade decorrente de doença mental ou desenvolvimento mental incompleto ou retardado.",
   "não se convencendo da materialidade do fato ou da existência de indícios suficientes de autoria ou de participação, o Juiz, fundamentadamente, impronunciará o acusado, mas sempre será possível a formulação de nova denúncia ou queixa se houver prova nova.",
   "quando o Juiz se convencer da existência de crime diverso, em discordância com a acusação, deve sentenciar o feito, independentemente da natureza da infração reconhecida.",
   "o Juiz deve impronunciar o réu se ficar comprovado não ser ele autor ou partícipe do fato."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Na pronúncia, o juiz indica as qualificadoras e as causas de aumento, mas não reconhece causas de diminuição, que ficam para o Conselho de Sentença (art. 413, § 1º). B: só se a inimputabilidade for a única tese. C: nova denúncia só enquanto não extinta a punibilidade (art. 414). D: se o crime não for da competência do Júri, remete ao juiz competente (art. 419). E: é hipótese de absolvição sumária (art. 415, II).",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "De acordo com o Código de Processo Penal, assinale a opção correta acerca do instituto do desaforamento do tribunal do júri.",
  "alternativas": [
   "O pedido de desaforamento será distribuído imediatamente e terá preferência de tramitação somente quando for referente a réu preso.",
   "O relator poderá determinar, fundamentadamente, a suspensão do julgamento pelo júri quando os motivos alegados forem relevantes.",
   "O pedido de desaforamento não será cabível em nenhuma hipótese caso já tenha sido realizado um primeiro julgamento anulado.",
   "A pendência de julgamento de recurso interposto contra a decisão de pronúncia não impede que seja realizado pedido de desaforamento.",
   "O desaforamento poderá ser determinado caso o júri não possa ser realizado, por excesso de serviço, no prazo de três meses após o trânsito em julgado da sentença de pronúncia."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 427, § 2º, do CPP: sendo relevantes os motivos, o relator pode determinar fundamentadamente a suspensão do julgamento pelo Júri. A: a preferência de julgamento não depende de réu preso. C: cabe quanto a fato ocorrido durante ou após julgamento anulado (§ 4º). D: a pendência de recurso contra a pronúncia impede o pedido. E: o prazo do art. 428 é de seis meses.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-nulidades", [
 {
  "enunciado": "Segundo entendimento sumulado,",
  "alternativas": [
   "é nulo o julgamento da apelação após a manifestação nos autos da renúncia do único defensor, ainda que o réu tenha sido previamente intimado para constituir outro.",
   "salvo quando nula a decisão de primeiro grau, o acórdão que provê o recurso contra a rejeição da denúncia vale, desde logo, pelo recebimento dela.",
   "a renúncia do réu ao direito de apelação, manifestada sem a assistência do defensor, impede o conhecimento da apelação por este interposta.",
   "constitui nulidade a falta de intimação do denunciado para oferecer contrarrazões ao recurso interposto da rejeição da denúncia, mas a nomeação de defensor dativo a supre.",
   "é cabível apelação da decisão que determina o sequestro de bens no processo penal."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula 709 do STF. A: Súmula 708; é nulo se o réu não foi intimado previamente. C: Súmula 705; a renúncia do réu não impede o conhecimento da apelação do defensor. D: Súmula 707; a nomeação de dativo não supre a falta de intimação. E: nenhuma súmula prevê isso.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A ausência da assinatura das testemunhas em relatório circunstanciado de busca e apreensão legalmente realizada pela polícia consiste em",
  "alternativas": [
   "causa de nulidade absoluta da diligência realizada em qualquer tipo de procedimento penal.",
   "causa de nulidade relativa da diligência realizada, que será validada somente se as testemunhas forem ouvidas em juízo posteriormente.",
   "mera irregularidade formal na diligência realizada, não sendo causa de nulidade.",
   "causa de nulidade relativa da diligência realizada, que será validada somente se o advogado de defesa tiver comparecido na delegacia após a realização do ato.",
   "nulidade absoluta, desde que a diligência tenha sido realizada para atender procedimento da Lei de Combate às Organizações Criminosas."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. A falta de assinatura das testemunhas no auto de busca e apreensão é mera irregularidade, que não invalida a diligência legalmente realizada, à falta de prejuízo demonstrado.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "enunciado": "Em tema de nulidades, correto afirmar que",
  "alternativas": [
   "a deficiência da defesa, no processo penal, constitui nulidade absoluta, independentemente de prova de prejuízo para o réu.",
   "não é nula a citação por edital que indica o dispositivo da lei penal, embora não transcreva a denúncia ou queixa, ou não resuma os fatos em que se baseia.",
   "não é nula a decisão que determina o desaforamento de processo da competência do júri sem audiência da defesa.",
   "é absoluta a nulidade do processo criminal por falta de intimação da expedição de precatória para inquirição de testemunha.",
   "não é nulo o julgamento ulterior pelo júri com a participação de jurado que funcionou em julgamento anterior do mesmo processo."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula 366 do STF. A: Súmula 523; a falta de defesa é nulidade absoluta, mas a deficiência só anula se houver prejuízo. C: Súmula 712; é nula. D: Súmula 155; é relativa. E: Súmula 206; é nulo.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Em relação às causas de convalidação do ato processual, assinale a alternativa correta.",
  "alternativas": [
   "A nulidade por ilegitimidade do representante da parte não poderá ser sanada, ainda que haja ratificação dos atos processuais.",
   "A falta ou a nulidade da intimação ou notificação não poderá ser sanada se o interessado comparecer em juízo, antes de o ato consumar-se e declarar que o faz para o único fim de argui-la.",
   "Quando puder decidir o mérito a favor da parte a quem aproveite a decretação da nulidade, o juiz não a pronunciará.",
   "A incompetência territorial ou relativa do juízo anula todos os atos instrutórios, devendo o processo, quando for declarada a nulidade, ser remetido ao juiz competente.",
   "As omissões da denúncia ou da queixa poderão ser supridas a todo o tempo, até antes do encerramento da instrução criminal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Pelo princípio do prejuízo, se o juiz puder decidir o mérito a favor de quem aproveitaria a nulidade, não a pronuncia (art. 282, § 2º, do CPC, aplicável por analogia). A: a ilegitimidade do representante pode ser sanada por ratificação (art. 568 do CPP). B: o comparecimento sana a falta de intimação (art. 570). D: a incompetência anula só os atos decisórios (art. 567). E: as omissões podem ser supridas até a sentença final (art. 569).",
  "banca": "MPE-SP",
  "fonte": "MPE-SP · Promotor de Justiça · 2019"
 }
]);
  LIVRO("pp-recursos", [
 {
  "enunciado": "No texto da lei processual (artigo 609, parágrafo único, CPP), “quando não for unânime a decisão de segunda instância, desfavorável ao réu, admitem-se embargos infringentes e de nulidade, que poderão ser opostos dentro de 10 (dez) dias, a contar da publicação de acórdão, na forma do art. 613.” Diante desse cenário legal, é correto afirmar que",
  "alternativas": [
   "estando o acórdão desfavorável ao réu devidamente fundamentado, em observância ao princípio constitucional (artigo 93, IX, CF), dispensável é a apresentação do voto vencido.",
   "a apresentação do voto divergente somente será obrigatória quando a decisão contida no v. acórdão for desfavorável ao réu e estar o voto vencido fundamentado em tese que contrarie a íntegra da posição vencedora.",
   "a lei penal processual é omissa e, por isso, a apresentação do voto divergente é mera faculdade do julgador.",
   "o voto divergente integra o acórdão e é obrigatória a sua apresentação, sob pena de nulidade, desde a vigência do atual Código de Processo Civil (Lei no 13.105/2015)."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Pelo art. 941, § 3º, do CPC, aplicável ao processo penal, o voto vencido é parte integrante do acórdão. Sua ausência prejudica os embargos infringentes, cuja matéria se limita à divergência, e gera nulidade.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Não prevalece de forma absoluta, no processo penal, o princípio tantum devolutum quantum appellatum, razão pela qual, de forma dominante na jurisprudência, o tribunal não fica impedido de reformar a decisão em decorrência da análise plena do julgado, mesmo constatado recurso exclusivo da acusação, desde que verificado e fundamentado equívoco nela apontado, e que beneficie o réu, o que é feito por força do artigo 617 do CPP, a contrario sensu, que permite concluir ser vedada somente a reformatio in pejus e não a reformatio in mellius. A exceção a essa regra, por decisão de entendimento consolidado pela Corte Suprema, diz respeito",
  "alternativas": [
   "às apelações contra as decisões definitivas, se interpostas por acusação e defesa, sobre a mesma questão.",
   "às apelações contra as decisões do Júri.",
   "aos recursos interpostos pela acusação e pelos quais se questiona a classificação jurídica do fato reconhecido como crime.",
   "aos recursos interpostos de forma parcial pela defesa, conforme autoriza o artigo 593 do Código de Processo Penal."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula 713 do STF: o efeito devolutivo da apelação contra decisões do Júri é adstrito aos fundamentos da interposição. Assim, o tribunal não pode reformar livremente, nem em favor do réu, além do que foi impugnado.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "No tocante à revisão criminal, correto afirmar que",
  "alternativas": [
   "será processada e julgada em primeira instância, por juízo diverso da condenação, se a decisão condenatória transitou em julgado sem a interposição de recurso.",
   "será julgada extinta se o condenado falecer em seu curso e requerida a absolvição por contrariedade à evidência dos autos.",
   "inadmissível, em qualquer situação, a reiteração de pedido já apreciado em revisão anterior.",
   "possível, no julgamento de procedência, a absolvição do réu, a alteração da classificação da infração, a modificação da pena ou a anulação do processo.",
   "inadmissível sem recolhimento do condenado à prisão, se imposta pena privativa de liberdade em regime fechado."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 626 do CPP: julgada procedente a revisão, o tribunal pode alterar a classificação, absolver, modificar a pena ou anular o processo, vedado agravar a pena. A: a revisão é julgada pelos tribunais. B: falecido o réu, o tribunal nomeia curador (art. 631). C: a reiteração é admitida com novas provas (art. 622, parágrafo único). E: Súmula 393 do STF.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("constitucional-1", [
 {
  "enunciado": "Em operação conjunta das polícias civil e militar, Xisto foi preso em flagrante pela prática do crime de tráfico de entorpecentes. A prisão foi noticiada nos maiores jornais do país, além de haver repercutido nas redes sociais. Após o transcurso do processo criminal, Xisto foi absolvido por ausência de provas. Em sequência, Xisto ajuizou ação objetivando (i) retirar dos provedores de busca os resultados que levassem a matérias divulgadas pelos jornais, (ii) retirar as próprias matérias divulgadas, indicando, para isso, as empresas jornalísticas. Considerando essa situação, assinale a opção correta acerca do que foi solicitado por Xisto.",
  "alternativas": [
   "Os pedidos devem ser julgados improcedentes, apenas porque, nesse caso, a sentença absolutória fundamentou-se na ausência de provas. Se, contudo, a sentença tivesse sido fundada na negativa de autoria, haveria o direito ao esquecimento do fato em questão.",
   "Os pedidos devem ser julgados integralmente procedentes, tendo-se em vista que o direito constitucional à imagem e à privacidade garante a qualquer indivíduo o direito subjetivo de não ser ligado a crime do qual foi posteriormente absolvido.",
   "Deve ser julgado procedente apenas o pedido referente aos provedores de busca, na medida em que amplificam desproporcionalmente o fato pretérito, mas deve ser julgado improcedente a solicitação relativa às empresas jornalísticas, que estão cobertas pela liberdade de imprensa.",
   "Os pedidos devem ser julgados improcedentes, tendo-se em vista que o direito constitucional brasileiro não consagra um “direito ao esquecimento”, desde que os fatos tenham sido noticiados sem excessos e não haja dolo.",
   "O pedido deve ser julgado procedente em face das empresas jornalísticas, visto que foram responsáveis diretas pela divulgação dos fatos, mas improcedente em face dos provedores de busca, que não respondem pela informação meramente indexada."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. No Tema 786, o STF fixou que é incompatível com a Constituição um direito ao esquecimento entendido como poder de impedir a divulgação de fatos verídicos e licitamente obtidos, pelo simples passar do tempo. Eventuais excessos ou abusos são examinados caso a caso, com base nas regras de proteção da honra, da imagem e da privacidade.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Em relação aos direitos e garantias fundamentais da defesa técnica do investigado e do preso em flagrante, assinale a opção correta.",
  "alternativas": [
   "O advogado do investigado pode sempre acessar todos os depoimentos prestados por testemunhas desde que documentados nos autos, mesmo sem a devida procuração nos autos.",
   "O advogado do investigado não pode sempre acessar todos os depoimentos prestados por testemunhas, mesmo que documentados nos autos, mas apenas as provas que digam respeito do seu assistido.",
   "O advogado do investigado pode sempre acessar todos os depoimentos prestados por testemunhas, desde que documentados nos autos e munido da devida procuração.",
   "O advogado do investigado não pode acessar os depoimentos prestados por testemunhas, mesmo que documentados nos autos, porque a súmula vinculante 14 é mitigada na fase pré-processual da investigação.",
   "O advogado do investigado não pode acessar os depoimentos prestados por testemunhas, mesmo que documentados nos autos, porque o sigilo do inquérito do art. 20 do CPP é oponível a ele."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Súmula Vinculante 14: o defensor tem acesso amplo aos elementos de prova já documentados que digam respeito ao exercício do direito de defesa do representado. O acesso, portanto, não alcança tudo o que consta dos autos, e sim o que interessa ao seu assistido. Também não abrange diligências em andamento.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "De acordo com o entendimento do STF, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, a polícia judiciária só pode invadir domicílio alheio sem consentimento do morador, a fim de apreender quaisquer objetos que possam interessar à investigação criminal, se atendidos dois requisitos constitucionais que respeitam o princípio do(a)",
  "alternativas": [
   "sigilo.",
   "legalidade.",
   "ampla defesa.",
   "reserva da jurisdição.",
   "privacidade."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Fora das hipóteses de flagrante, desastre ou socorro, a entrada sem consentimento exige determinação judicial e só pode ocorrer durante o dia (art. 5º, XI, da CF). A exigência de ordem judicial é expressão da cláusula de reserva de jurisdição.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Art. 5.º [...] LXIII – o preso será informado de seus direitos, entre os quais o de permanecer calado, sendo-lhe assegurada a assistência da família e de advogado; Brasil. Constituição Federal de 1988. Consagrado no dispositivo constitucional reproduzido anteriormente, o direito do preso ao silêncio",
  "alternativas": [
   "inclui o direito a não responder perguntas, mas esse silêncio em relação às perguntas formuladas pelo juiz competente poderá ser valorado em prejuízo da defesa, conforme o caso concreto em julgamento.",
   "inclui o direito a não responder perguntas formuladas pela autoridade policial, salvo aquelas relacionadas a crimes contra criança e adolescente.",
   "não inclui a vedação de exames de ingerência corporal, tais como o exame de alcoolemia, o fornecimento de padrões gráficos, o soro da verdade e a ingestão de substância química para descoberta da verdade.",
   "inclui a exigência legal de o acusado ser informado pela autoridade do direito de permanecer calado, sendo, entretanto, advertido de que o seu silêncio importará em confissão da matéria de fato.",
   "inclui o direito a não participar na formação da culpa, não produzindo o acusado provas contra si; nesse sentido, o silêncio atua no controle da qualidade e idoneidade do material probatório."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O direito ao silêncio é desdobramento do princípio de que ninguém é obrigado a produzir prova contra si mesmo. A: o silêncio não pode ser interpretado em prejuízo da defesa. B: não há essa exceção. C: a proteção alcança intervenções corporais que dependam da colaboração ativa do acusado. D: o silêncio não importa confissão (art. 186, parágrafo único, do CPP).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · 2022"
 },
 {
  "enunciado": "A política de cotas raciais adotada por universidade pública, segundo o entendimento do STF, é",
  "alternativas": [
   "constitucional na medida em que transforma o judiciário em árbitro, segundo um critério absolutamente artificial, o fenótipo, para conceder direitos, o que atende o princípio da reserva de jurisdição.",
   "constitucional, também chamada de discriminação reversa, apenas se a sua manutenção estiver condicionada à persistência, no tempo, do quadro de exclusão social que lhe deu origem.",
   "inconstitucional em vista de que são objetivos fundamentais da República Federativa do Brasil promover o bem de todos, sem preconceito de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.",
   "inconstitucional porque constitui uma forma de racismo reverso, o que é vedado pelo princípio da isonomia e da igualdade, ambos previstos no artigo 5º da Constituição Federal.",
   "uma ação afirmativa constitucionalmente válida, desde que prevista em lei complementar nacional."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Na ADPF 186, o STF declarou constitucional a política de cotas étnico-raciais da UnB, como ação afirmativa voltada a corrigir desigualdades históricas, desde que transitória e proporcional. A manutenção depende da persistência do quadro de exclusão que a justificou. E: não se exige lei complementar.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "A respeito da figura denominada Estado de coisas inconstitucional, é correto afirmar que",
  "alternativas": [
   "não se trata de medida reconhecida pela jurisprudência do Supremo Tribunal Federal, que apenas admite o controle judicial de políticas públicas por meio de ações individuais ou coletivas, mas não controle por controle concentrado de constitucionalidade.",
   "encontra fundamento nos casos de inadimplemento reiterado de direitos fundamentais pelos poderes do Estado, sem que haja possibilidade de remédio para vias tradicionais, ocasião em que o tribunal assume o papel de coordenador de políticas públicas por meio da denominada tutela estruturante.",
   "é um dos mecanismos do sistema constitucional de crises, figurando ao lado do Estado de Defesa e do Estado de Sítio, que somente pode ser instaurado após a convocação do Conselho da República, e permite a suspensão de certos direitos fundamentais, como o da liberdade de locomoção.",
   "é medida importada do Tribunal Constitucional da Colômbia, por meio do qual o Supremo Tribunal Federal declara a existência de uma violação massiva a direitos fundamentais, mas que se restringe a papel exclusivamente simbólico.",
   "a declaração do Estado de coisas inconstitucional é inviável em sede de controle concentrado de constitucionalidade, tendo-se em vista que, nesse modelo, somente se aprecia o conteúdo da lei em tese em face do parâmetro constitucional."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. O estado de coisas inconstitucional foi reconhecido pelo STF na ADPF 347, sobre o sistema prisional. Pressupõe violação massiva e generalizada de direitos fundamentais, causada pela inércia reiterada de diversas autoridades, e autoriza decisões estruturais em que o tribunal coordena a atuação dos poderes. Foi reconhecido em controle concentrado e não tem natureza meramente simbólica.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 }
]);
  LIVRO("constitucional-2", [
 {
  "enunciado": "Compete ao Município",
  "alternativas": [
   "legislar sobre regime de portos e navegação lacustre.",
   "instituir, mediante lei complementar, regiões metropolitanas, aglomerações urbanas e microrregiões.",
   "explorar diretamente, ou mediante concessão, os serviços locais de gás canalizado.",
   "fixar o horário de funcionamento de estabelecimento comercial.",
   "legislar sobre imposto sobre serviços de qualquer natureza e transmissão causa mortis."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Súmula Vinculante 38: é competente o Município para fixar o horário de funcionamento de estabelecimento comercial. A: competência privativa da União (art. 22, X). B e C: competências dos Estados (art. 25, §§ 2º e 3º). E: o ISS é municipal, mas o imposto sobre transmissão causa mortis é estadual (art. 155, I).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "A respeito da organização do Estado brasileiro, assinale a opção correta.",
  "alternativas": [
   "O princípio da divisão dos poderes não é absoluto, havendo, por conseguinte, exceções, tal como a possibilidade de delegação, pelo Senado Federal, de atribuições legislativas ao presidente da República.",
   "Os estados-membros poderão intervir em seus municípios para reorganizar suas finanças.",
   "Lei complementar estadual pode criar região metropolitana, constituída por aglomeração de municípios limítrofes, para integrar a organização, o planejamento e a execução de funções públicas de interesse comum.",
   "Ao Distrito Federal são atribuídas todas as competências legislativas reservadas aos estados e municípios.",
   "O texto constitucional permite a divisão do Distrito Federal em municípios."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 25, § 3º, da CF: os Estados podem, mediante lei complementar, instituir regiões metropolitanas, aglomerações urbanas e microrregiões. B: reorganizar finanças é hipótese de intervenção federal nos Estados (art. 34, V), não de intervenção estadual nos Municípios (art. 35). D: o DF não tem todas as competências; a organização do seu Judiciário e do seu Ministério Público cabe à União (art. 22, XVII). E: é vedada a divisão do DF em Municípios (art. 32).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · 2022"
 },
 {
  "enunciado": "Ao dispor em matéria de servidores públicos titulares de cargos efetivos e de policiais militares, a Constituição Federal",
  "alternativas": [
   "determina que a aposentadoria compulsória no âmbito de ambas as categorias dá-se aos setenta anos de idade, ou aos setenta e cinco anos de idade, na forma da lei complementar editada pela União.",
   "veda aos policiais militares a acumulação remunerada de cargos públicos, ainda que haja compatibilidade de horários, embora permita aos servidores públicos efetivos acumular o exercício do cargo público nas hipóteses previstas na Constituição Federal, incidindo o limite remuneratório máximo sobre a somatória da remuneração percebida em todos os cargos.",
   "assegura a ambas as categorias os direitos de sindicalização e de greve, na forma da lei, devendo, no último caso, ser garantida a continuidade da prestação de serviços públicos.",
   "atribui à União competência para editar normas gerais tanto em matéria de inatividade e pensão das polícias militares, como sobre previdência social dos servidores públicos efetivos dos Estados.",
   "determina que deverá ser aplicada a pena de demissão ao policial militar que, contando com menos de dez anos de serviço, candidatar-se a cargo eletivo federal ou estadual, não se aplicando a mesma regra aos servidores públicos efetivos, que poderão acumular o exercício do mandato eletivo federal ou estadual com o cargo público, caso haja compatibilidade de horário."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Compete à União legislar sobre normas gerais de inatividades e pensões das polícias militares (art. 22, XXI) e, no campo concorrente, editar normas gerais de previdência social (art. 24, XII e § 1º). A: os militares estaduais não seguem a aposentadoria compulsória do art. 40. B: desde a EC 101/2019, os militares estaduais podem acumular nas hipóteses do art. 37, XVI (art. 42, § 3º). C: ao militar são proibidas a sindicalização e a greve (art. 142, § 3º, IV). E: o militar com menos de dez anos de serviço deve afastar-se da atividade (art. 14, § 8º, I).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("constitucional-3", [
 {
  "enunciado": "Quanto às emendas à Constituição Federal, é correto afirmar:",
  "alternativas": [
   "A proposta será discutida e votada em cada Casa do Congresso Nacional, em dois turnos, considerando-se aprovada se obtiver, em ambos, dois terços dos votos dos respectivos membros.",
   "A Constituição não poderá ser emendada na vigência de estado de defesa.",
   "A Constituição Federal poderá ser emendada mediante proposta de um terço, no mínimo, das Assembleias Legislativas das unidades da federação, manifestando-se, cada uma delas, pela maioria relativa de seus membros.",
   "Trata-se do exercício do poder constituinte originário, que encontra limites em disposições específicas da própria Constituição Federal.",
   "Não será objeto de deliberação a proposta de emenda constitucional tendente a abolir o voto proporcional."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 60, § 1º, da CF: a Constituição não pode ser emendada na vigência de intervenção federal, estado de defesa ou estado de sítio. A: o quórum é de três quintos. C: a proposta das Assembleias exige mais da metade delas. D: trata-se de poder constituinte derivado reformador. E: a cláusula pétrea é o voto direto, secreto, universal e periódico, não o sistema proporcional.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "São de iniciativa privativa do Presidente da República, EXCETO as leis que versarem sobre",
  "alternativas": [
   "modificação do efetivo das forças armadas.",
   "normas gerais para organização da Defensoria e do Ministério Público dos Estados.",
   "matéria tributária da competência da União.",
   "servidores públicos da União e dos Territórios, seu regime jurídico, provimento de cargos, estabilidade e aposentadoria.",
   "organização administrativa e judiciária dos Territórios."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Pede-se a exceção. A matéria tributária não é de iniciativa privativa do Presidente; o art. 61, § 1º, II, b, refere-se apenas à matéria tributária dos Territórios, e o STF entende que a iniciativa em matéria tributária é concorrente. As demais hipóteses constam do art. 61, § 1º.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "No que se refere ao Poder Legislativo nacional, compete",
  "alternativas": [
   "concorrentemente à Câmara dos Deputados e ao Senado Federal aprovar, após arguição pública, a escolha de diretores do Banco Central.",
   "exclusivamente ao Congresso Nacional apreciar os atos de concessão e renovação de concessão de emissoras de rádio e televisão.",
   "privativamente à Câmara dos Deputados estabelecer limites globais e condições para o montante da dívida mobiliária dos Municípios.",
   "privativamente ao Senado Federal eleger os membros do Conselho da República.",
   "exclusivamente ao Congresso Nacional suspender a execução, no todo ou em parte, de lei declarada inconstitucional por decisão definitiva do Supremo Tribunal Federal."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 49, XII, da CF: é da competência exclusiva do Congresso Nacional apreciar os atos de concessão e renovação de concessão de emissoras de rádio e televisão. A: compete privativamente ao Senado (art. 52, III, d). C: compete ao Senado (art. 52, IX). D: os membros do Conselho da República são eleitos pelo Senado e pela Câmara, dois por cada Casa (art. 89, VII). E: compete privativamente ao Senado (art. 52, X).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "As medidas provisórias",
  "alternativas": [
   "deverão ser examinadas por comissão mista de Deputados e Senadores e sobre elas emitir parecer antes de serem apreciadas em sessão conjunta do Congresso Nacional.",
   "poderão ter a vigência prorrogada uma única vez, por igual período, no prazo de trinta dias, contado de sua publicação, se não tiver a sua votação encerrada no Congresso Nacional.",
   "não podem ser editadas para tratar de matéria atinente ao estatuto dos servidores públicos federais.",
   "podem ser editadas para tratar de matéria reservada à lei complementar.",
   "podem ser editadas por governador de Estado desde que haja previsão na constituição local, respeitado o modelo adotado pela Constituição Federal."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O STF admite a edição de medidas provisórias por governador, desde que prevista na Constituição Estadual e observado o modelo federal. A: o parecer da comissão mista antecede a apreciação em sessão separada de cada Casa, não em sessão conjunta (art. 62, § 9º). B: a prorrogação é por sessenta dias (art. 62, §§ 3º e 7º). C: não há essa vedação. D: é vedada MP sobre matéria reservada a lei complementar (art. 62, § 1º, III).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 }
]);
  LIVRO("constitucional-4", [
 {
  "enunciado": "Lei do Município de Teresina poderá ser objeto de controle",
  "alternativas": [
   "concentrado de constitucionalidade perante o Supremo Tribunal Federal em face da Constituição Federal por meio de arguição de descumprimento de preceito fundamental.",
   "concentrado de constitucionalidade perante o Tribunal de Justiça em face da Constituição Estadual por meio de arguição de descumprimento de preceito fundamental.",
   "concentrado de constitucionalidade perante o Tribunal de Justiça em face da Constituição Estadual por meio de ação declaratória de constitucionalidade.",
   "difuso de constitucionalidade perante o Tribunal de Justiça em face da Constituição Estadual por meio de ação direta de inconstitucionalidade.",
   "concentrado de constitucionalidade perante o Supremo Tribunal Federal em face da Constituição Federal por meio de ação direta de inconstitucionalidade."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Lei municipal não pode ser impugnada por ADI no STF, porque o art. 102, I, a, só abrange leis federais e estaduais. A via concentrada no STF, em face da Constituição Federal, é a ADPF (art. 1º, parágrafo único, I, da Lei 9.882/1999). No Tribunal de Justiça, o parâmetro é a Constituição Estadual, por representação de inconstitucionalidade (art. 125, § 2º).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "Lei do Município “Alpha” dispôs sobre o aumento da remuneração apenas dos Delegados do sexo masculino que atuam na Delegacia local. No que tange ao controle de constitucionalidade desta lei, no Supremo Tribunal Federal, é CORRETO afirmar:",
  "alternativas": [
   "Apenas por meio do Recurso Extraordinário, a constitucionalidade desta lei poderá ser alçada àquela jurisdição.",
   "É cabível, neste caso, representação de inconstitucionalidade interventiva, proposta pelo Presidente da República, para promoção de intervenção federal naquele município.",
   "É possível a análise originária de constitucionalidade desta lei, caso seja questionada e reconhecida pela Suprema Corte, a ofensa a preceito fundamental da Constituição federal.",
   "Somente por meio de Ação Direta de Inconstitucionalidade Genérica, poderá ser verificada a constitucionalidade desta lei."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. A ADPF é cabível contra lei municipal que ofenda preceito fundamental (art. 1º, parágrafo único, I, da Lei 9.882/1999), o que permite análise originária pelo STF. A: além do recurso extraordinário, há a ADPF. B: a intervenção federal não alcança Municípios situados em Estados. D: a ADI não se presta a impugnar lei municipal.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "Considerando o sistema de controle de constitucionalidade previsto na Constituição Federal, mostra-se",
  "alternativas": [
   "incabível, no exercício do controle jurisdicional abstrato e principal de constitucionalidade por omissão, que seja fixado prazo para que o órgão administrativo supra a omissão inconstitucional.",
   "incabível a produção de efeitos repristinatórios à decisão judicial que declara a inconstitucionalidade de lei ou de ato normativo em sede de controle abstrato de constitucionalidade.",
   "cabível o exercício do controle concreto e incidental, bem como do controle abstrato e principal de constitucionalidade, em face da Constituição Federal, de tratados internacionais que tenham sido incorporados ao direito brasileiro.",
   "cabível o exercício do controle de constitucionalidade de lei municipal em face da Constituição Federal, realizado originariamente pelo Supremo Tribunal Federal em sede de ação direta de inconstitucionalidade.",
   "cabível o exercício do controle jurisdicional abstrato e principal de constitucionalidade de decreto regulamentar que contrarie os limites que lhe foram impostos pela lei regulamentada, por violação ao princípio constitucional da legalidade."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Tratados internacionais incorporados ao direito brasileiro podem ter sua constitucionalidade examinada tanto em controle difuso quanto em controle concentrado. A: na ADO, para órgão administrativo, a Constituição fixa prazo de trinta dias (art. 103, § 2º). B: a declaração de inconstitucionalidade produz, em regra, efeito repristinatório. D: lei municipal não é objeto de ADI no STF. E: decreto que extrapola a lei incorre em ilegalidade, e não em inconstitucionalidade direta.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A Constituição Federal prevê dois instrumentos distintos para garantir efetividade às normas constitucionais de eficácia limitada, quando houver injustificada omissão do legislador ou do Poder Público na tarefa de complementar aquela espécie normativa. São eles:",
  "alternativas": [
   "ação direta de inconstitucionalidade por omissão e mandado de injunção.",
   "ação declaratória de constitucionalidade e mandado de segurança.",
   "arguição de descumprimento de preceito fundamental e mandado de injunção.",
   "incidente de arguição de inconstitucionalidade e mandado de segurança.",
   "ação direta de inconstitucionalidade e mandado de segurança."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. A Constituição prevê dois instrumentos contra a omissão inconstitucional: a ADI por omissão (art. 103, § 2º), de controle abstrato, e o mandado de injunção (art. 5º, LXXI), voltado a viabilizar o exercício de direitos no caso concreto.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "Conforme a jurisprudência do STF, a decisão de órgão fracionário de tribunal que, embora não declare expressamente a inconstitucionalidade de lei, afaste sua incidência, no todo ou em parte, viola, especificamente,",
  "alternativas": [
   "a cláusula de reserva de plenário.",
   "a presunção de constitucionalidade da lei.",
   "a sistemática do controle difuso de constitucionalidade.",
   "o princípio da motivação adequada das decisões judiciais.",
   "o princípio da segurança jurídica."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Súmula Vinculante 10: viola a cláusula de reserva de plenário (art. 97 da CF) a decisão de órgão fracionário que, embora não declare expressamente a inconstitucionalidade da lei, afasta sua incidência no todo ou em parte.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "enunciado": "A Constituição Federal estabelece que a Arguição de Descumprimento de Preceito Fundamental (ADPF), dela decorrente, será apreciada pelo Supremo Tribunal Federal (STF), na forma da lei. A esse propósito, considerada a regulamentação da matéria à luz da jurisprudência da referida Corte,",
  "alternativas": [
   "em sede de medida liminar, pode ser determinada a suspensão dos efeitos de decisões judiciais relacionadas com a matéria objeto da ADPF, admitida a relativização dos decorrentes de coisa julgada, por decisão de maioria qualificada do STF, diante de circunstâncias de excepcional interesse social.",
   "admite-se o ingresso de amici curiae na ADPF, pela aplicação, por analogia, do estabelecido em lei relativamente à ação direta de inconstitucionalidade, desde que demonstradas a relevância da matéria e a representatividade dos postulantes.",
   "considerado seu caráter subsidiário, não pode a ADPF ser conhecida como ação direta de inconstitucionalidade, acaso manejada em hipótese de cabimento desta, sendo inaplicável o princípio da fungibilidade entre ações de controle concentrado.",
   "não se admite a modulação dos efeitos da declaração de inconstitucionalidade em sede de ADPF, por ausência de previsão legal, diferentemente do que ocorre em relação às ações direta de inconstitucionalidade e declaratória de constitucionalidade.",
   "as normas processuais destinadas a resguardar os interesses da Fazenda Pública, a exemplo da exigência de intimação pessoal dos entes públicos para início da contagem de prazos, são aplicáveis no âmbito da ADPF, embora não o sejam nos demais processos de controle concentrado, por sua natureza objetiva."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. O STF admite amici curiae na ADPF, por analogia com a Lei 9.868/1999, desde que demonstradas a relevância da matéria e a representatividade dos postulantes. A: a liminar não alcança efeitos decorrentes da coisa julgada (art. 5º, § 3º, da Lei 9.882/1999). C: o STF admite a fungibilidade entre ADPF e ADI. D: a modulação está prevista no art. 11 da Lei 9.882/1999. E: prerrogativas processuais da Fazenda não se aplicam aos processos objetivos.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "A respeito do controle concentrado de constitucionalidade, assinale a alternativa correta.",
  "alternativas": [
   "O Chefe do Poder Executivo não possui legitimidade para figurar no polo passivo de ação direta de inconstitucionalidade por omissão.",
   "Por serem legitimados para ajuizar ações de controle concentrado de constitucionalidade, os partidos políticos e as entidades de classe possuem capacidade postulatória especial para propositura da ação.",
   "Os Tribunais de Contas podem exercer o controle de constitucionalidade abstrato relativamente às normas que lhe sejam submetidas à apreciação.",
   "A declaração de inconstitucionalidade por arrastamento, em respeito ao princípio da adstrição, somente pode albergar os dispositivos legais expressamente indicados na petição inicial.",
   "O princípio da fungibilidade pode ser aplicado ao processo constitucional objetivo nos casos em que, apesar da impropriedade da via escolhida, estiverem presentes os requisitos para outra ação."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O STF admite a fungibilidade entre as ações de controle concentrado (ADI, ADPF, ADO), quando presentes os requisitos da ação adequada. A: o chefe do Executivo pode figurar como requerido na ADO. B: partidos políticos e entidades de classe precisam de advogado, pois não têm capacidade postulatória especial. C: o Tribunal de Contas não exerce controle abstrato. D: a inconstitucionalidade por arrastamento atinge justamente dispositivos não impugnados, mas dependentes dos declarados inconstitucionais.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 }
]);
  LIVRO("administrativo-1", [
 {
  "enunciado": "Os princípios constitucionais do direito administrativo",
  "alternativas": [
   "podem ser aplicados diretamente pelo gestor público, mas não em sentido contrário à lei (contra legem), ainda que o interesse público aponte neste sentido.",
   "podem justificar decisões administrativas sem a intermediação da lei, tal como aconteceu com a interpretação feita pelo Conselho Nacional de Justiça acerca de nepotismo.",
   "são enumerados taxativamente no caput do art. 37 da CF, que define seus limites e possibilidades.",
   "não se limitam à lista do art. 37 da CF, embora impliquem, ontologicamente, comandos genéricos incapazes de vincular positivamente a ação administrativa.",
   "são imponderáveis, porquanto enunciam máximas fundamentais para a compreensão do direito administrativo."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Na ADC 12, o STF validou a Resolução 7 do CNJ, que vedou o nepotismo no Judiciário, por entender que ela decorria diretamente dos princípios do art. 37, sem necessidade de lei. A mesma lógica levou à Súmula Vinculante 13. C e D: os princípios não se esgotam no art. 37 e vinculam a atuação administrativa.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Paulo, servidor público estadual, verificou, durante pesquisas na Web, que seu contracheque encontrava-se acessível no sítio eletrônico do governo do estado, em que são divulgadas informações sobre a remuneração paga aos servidores públicos. Inconformado, Paulo ingressou com uma ação para a retirada de seu nome do sítio eletrônico, requerendo, ainda, reparação por danos morais, por violação do seu direito constitucional à privacidade e à intimidade. Considerando essa situação hipotética, as normas sobre a transparência ativa e a Lei Geral de Proteção de Dados Pessoais (LGPD), assinale a opção correta.",
  "alternativas": [
   "É legítima a publicação, em sítio eletrônico mantido pela administração pública, dos nomes dos seus servidores e do valor dos correspondentes vencimentos e vantagens pecuniárias, ressalvando-se os descontos de caráter pessoal.",
   "A divulgação nominalizada dos dados do servidor relacionados a seus vencimentos e vantagens fere o direito à privacidade e à intimidade dos agentes públicos, fragilizando a segurança física e pessoal do servidor.",
   "É ilegítima a publicação dos nomes dos servidores, pois a LGPD tem por objetivo proteger os direitos fundamentais de liberdade e de privacidade de qualquer pessoa natural ou pessoa jurídica de direito público ou privado.",
   "É possível a publicação dos vencimentos e das vantagens pecuniárias referentes aos cargos públicos, desde que não seja divulgado o nome real dos agentes públicos, em razão da LGPD.",
   "Em razão da prevalência do princípio da publicidade administrativa, é legítima a divulgação, na íntegra, dos comprovantes de pagamento dos servidores, pois tais documentos mostram informação de interesse coletivo ou geral."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. No Tema 483 (ARE 652.777), o STF afirmou ser legítima a publicação, em sítio eletrônico oficial, dos nomes dos servidores e dos valores dos vencimentos e vantagens pecuniárias. A LGPD não impede a transparência ativa prevista em lei, mas descontos de caráter pessoal não devem ser divulgados.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Segundo Celso Antônio Bandeira de Mello, “O interesse público, o interesse do todo, do conjunto social, nada mais é que a dimensão pública dos interesses individuais, ou seja, dos interesses de cada indivíduo enquanto partícipe da Sociedade [...]”. A partir dessa afirmativa, marque a opção CORRETA:",
  "alternativas": [
   "O interesse público não é uma faceta dos interesses coletivos, mas apenas o interesse de um todo abstrato.",
   "O interesse público se constitui no interesse do todo, do próprio conjunto social, mas não se confunde com a somatória dos interesses individuais, peculiares de cada qual.",
   "Pode haver um interesse público discordante do interesse de cada um dos membros da Sociedade.",
   "Todo e qualquer interesse do Estado corresponde a um interesse público."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. O interesse público é a dimensão pública dos interesses individuais, isto é, dos interesses de cada um enquanto membro da sociedade; não equivale à simples soma desses interesses. C: não pode haver interesse público que contrarie o interesse de todos e de cada um dos membros da sociedade. D: o interesse secundário do Estado, como pessoa jurídica, nem sempre coincide com o interesse público primário.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 }
]);
  LIVRO("administrativo-2", [
 {
  "enunciado": "Maria, Servidora Pública Municipal, em janeiro de 2017 foi nomeada para ocupar um cargo em comissão junto à Secretaria Municipal de Turismo. Em julho de 2019, ao retornar das férias, ela tomou conhecimento de que havia sido exonerada e, após consulta ao referido ato veiculado no Diário Oficial do Município, para sua maior surpresa, constava que sua exoneração ocorrera “a pedido”. Com base na “Teoria dos Motivos Determinantes”, é CORRETO afirmar:",
  "alternativas": [
   "Havendo comprovação de que o motivo expresso não guarda compatibilidade com a realidade fática, o ato pode ser anulado pelo Poder Judiciário.",
   "O administrador não se vincula ao motivo exposto no ato administrativo sem que a lei assim o exigisse.",
   "O ato é válido, eis que a exoneração de servidores para cargos públicos em comissão leva em conta os critérios de conveniência e oportunidade da Administração Pública.",
   "O vício no motivo constitui óbice ao controle judicial sobre o ato administrativo."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Pela teoria dos motivos determinantes, o motivo declarado vincula a validade do ato, ainda que a lei dispensasse a motivação, como na exoneração de cargo em comissão. Provado que o motivo é falso, o ato pode ser anulado pelo Judiciário. B e C negam essa vinculação. D: o vício no motivo é justamente o que permite o controle judicial.",
  "banca": "FUMARC",
  "fonte": "FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "enunciado": "A Lei Federal que disciplina processo administrativo também trata da anulação, revogação e convalidação dos atos administrativos. A partir do referido texto legal, é correto afirmar que",
  "alternativas": [
   "o direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em dez anos, contados da data em que foram praticados, salvo comprovada má-fé.",
   "é nula a motivação que consistir em declaração de mera concordância com fundamentos de anteriores pareceres, informações, decisões ou propostas, vez que tais fundamentos não são considerados parte integrante do ato.",
   "em decisão na qual se evidencie acarretar lesão ao interesse público, os atos que apresentarem defeitos sanáveis, desde que não cause prejuízo a terceiros, poderão ser convalidados pela própria Administração.",
   "na solução de vários assuntos da mesma natureza, é nula a utilização de qualquer meio mecânico que reproduza os fundamentos das decisões, mesmo que não prejudique direito ou garantia dos interessados.",
   "se considera exercício do direito de anular qualquer medida de autoridade administrativa que importe impugnação à validade do ato administrativo."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 54, § 2º, da Lei 9.784/1999: considera-se exercício do direito de anular qualquer medida de autoridade administrativa que importe impugnação à validade do ato. A: o prazo decadencial é de cinco anos. B: admite-se a motivação por remissão a pareceres anteriores, que passam a integrar o ato (art. 50, § 1º). C: a convalidação exige ausência de lesão ao interesse público e de prejuízo a terceiros (art. 55). D: o meio mecânico é admitido se não prejudicar direito dos interessados (art. 50, § 2º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 }
]);
  LIVRO("administrativo-3", [
 {
  "enunciado": "No que diz respeito ao tema licitações e inovações trazidas pela Lei n.º 14.133/2021, assinale a opção correta.",
  "alternativas": [
   "Entre os regimes de execução do contrato foi incluído o da contratação integrada e semi-integrada, em que o contratado elabora e desenvolve o projeto básico executivo, tendo sido vedados o fornecimento e a prestação de serviço associado.",
   "Quanto às modalidades de licitação, não mais são previstas a tomada de preços, convite e leilão.",
   "A utilização de meios alternativos de resolução de controvérsias, como a conciliação e a mediação, bem como a arbitragem, passaram a ser expressamente vedados.",
   "Existe a previsão da criação do Portal Nacional de Contratações Públicas (PNCP) para divulgação centralizada e obrigatória dos atos exigidos por lei.",
   "A previsão da alocação de riscos tornou-se obrigatória no instrumento convocatório e no contrato."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. O art. 174 da Lei 14.133/2021 criou o Portal Nacional de Contratações Públicas, sítio oficial para a divulgação centralizada e obrigatória dos atos exigidos pela lei. B: o leilão continua previsto (art. 28, IV). C: os meios alternativos de solução de controvérsias são expressamente admitidos (art. 151). E: a matriz de riscos é, em regra, facultativa e só se torna obrigatória em hipóteses específicas, como contratações de grande vulto e regimes integrado e semi-integrado (art. 22, § 3º).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Assinale a opção correta, consoante entendimento atual da doutrina e jurisprudência dos tribunais superiores.",
  "alternativas": [
   "A União e os estados possuem competência concorrente para legislar sobre normas gerais de licitação, podendo os municípios adaptar tais normas gerais às suas realidades.",
   "Em regra, é desnecessária a prévia licitação para permissão da exploração de serviço público de transporte coletivo de passageiros, sendo a licitação imprescindível no que se refere à concessão do transporte público coletivo de passageiros.",
   "Sociedade empresária em recuperação judicial não pode participar de licitação, em razão de ser presumida sua inviabilidade econômica.",
   "A alienação do controle acionário de empresas públicas e sociedades de economia mista exige autorização legislativa e licitação.",
   "Dado o princípio da intranscendência subjetiva das sanções financeiras, os municípios só podem fazer jus a certidão positiva de débitos, com efeitos de negativa, quando a Câmara Municipal não possuir débitos com a Fazenda Nacional."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Na ADI 5624, o STF decidiu que a alienação do controle acionário de empresas públicas e sociedades de economia mista exige autorização legislativa e licitação. Isso não se exige para a venda de subsidiárias e controladas. A: compete privativamente à União legislar sobre normas gerais (art. 22, XXVII). B: a permissão de serviço público exige licitação (art. 175). C: a recuperação judicial, por si, não impede a participação.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "O Estado Alfa realizou o chamado, pela nova Lei de Licitação (Lei nº 14.133/2021), procedimento de credenciamento, na medida em que realizou um processo administrativo de chamamento público, convocando interessados em prestar determinados serviços para que, preenchidos os requisitos necessários, se credenciassem no órgão para executar o objeto quando convocados. Cumpridas todas as formalidades legais, na presente hipótese, de acordo com o citado diploma legal, em se tratando de caso de objeto que deva ser contratado por meio de credenciamento, a licitação é:",
  "alternativas": [
   "inexigível, por expressa previsão legal;",
   "dispensável, por expressa previsão legal;",
   "obrigatória, na modalidade diálogo competitivo;",
   "obrigatória, na modalidade pregão;",
   "obrigatória, na modalidade leilão."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Pelo art. 74, IV, da Lei 14.133/2021, é inexigível a licitação nos objetos que devam ou possam ser contratados por credenciamento. Isso porque todos os interessados que preencham os requisitos podem ser contratados, o que inviabiliza a competição.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Em matéria da modalidade de licitação pregão, assinale a opção correta.",
  "alternativas": [
   "No pregão, assim como no regime diferenciado de contratações públicas, a fase da habilitação antecede a de julgamento.",
   "O pregão é a modalidade de licitação obrigatória para a aquisição de bens e serviços não comuns, cujos padrões de desempenho e qualidade não podem ser objetivamente definidos no edital.",
   "A modalidade de licitação pregão enseja maior celeridade, na medida em que apresenta fase em que são feitos lances verbais ou de forma eletrônica.",
   "O pregão admite apenas a disputa aberta, com propostas transmitidas por lances públicos e sucessivos, sendo vedada a disputa fechada.",
   "Com o advento da Lei n.º 14.133/2021 passaram a ser viáveis apenas de forma eletrônica contratações em que a modalidade pregão puder ser combinada com a modalidade diálogo competitivo."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O pregão tem fase de lances, verbais ou eletrônicos, o que lhe dá maior celeridade. A: no pregão a fase de julgamento antecede a de habilitação, como regra também na Lei 14.133/2021 (art. 17). B: o pregão destina-se a bens e serviços comuns (art. 6º, XLI). D: os modos de disputa aberto e fechado podem ser combinados; o que se veda é o modo fechado isolado quando o critério for menor preço ou maior desconto (art. 56, § 1º).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Uma vez classificadas as propostas técnicas, proceder-se-á à abertura das propostas de preço dos licitantes que tenham atingido os requisitos mínimos estabelecidos no instrumento convocatório, ponderando-se as pontuações atingidas em ambas as propostas, conforme fórmula prevista no edital, que deve observar a valorização máxima de 70% para a proposta técnica [...]. O procedimento acima descrito é necessariamente empregado",
  "alternativas": [
   "na modalidade de licitação concorrência.",
   "ao se adotar o critério de julgamento por melhor técnica ou conteúdo artístico.",
   "na modalidade de licitação pregão.",
   "ao se adotar o critério de julgamento por técnica e preço.",
   "na modalidade de licitação concurso."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. No julgamento por técnica e preço, as propostas técnica e de preço são ponderadas segundo fórmula do edital, com valoração máxima de 70% para a técnica (art. 36 da Lei 14.133/2021). Trata-se de critério de julgamento, não de modalidade.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "Assinale a alternativa correta em se tratando de contratação direta pelo Poder Público.",
  "alternativas": [
   "Na hipótese de dispensa de licitação, não há possibilidade de competição que justifique a licitação.",
   "A Lei obriga a dispensa de licitação, que fica inserida na competência vinculada da Administração.",
   "Nos casos de inexigibilidade de licitação, não há possibilidade de competição.",
   "A Lei faculta a inexigibilidade de licitação, que fica inserida na competência discricionária da Administração.",
   "Nos casos de inexigibilidade e de dispensa, a licitação é viável."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. A inexigibilidade decorre da inviabilidade de competição (art. 74 da Lei 14.133/2021). Na dispensa, a competição seria possível, mas a lei autoriza a contratação direta. A e E: invertem os conceitos. B e D: a dispensa é, em regra, uma faculdade, enquanto a inexigibilidade decorre da própria realidade fática.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "A Lei de Licitações, Lei no 14.133, de 1o de abril de 2021, dispõe sobre a elaboração do projeto básico, que pode ser sintetizado como sendo o conjunto de elementos necessários e suficientes, com nível de precisão adequado para definir e dimensionar a obra ou o serviço, ou o complexo de obras ou de serviços objeto da licitação [...]” (art. 6o, XXV). O projeto básico",
  "alternativas": [
   "deve obrigatoriamente ser elaborado por comissão composta por servidores efetivos ou empregados públicos do quadro permanente da Administração pública.",
   "é dispensável na licitação de obras e serviços de engenharia quando for adotado o regime de contratação integrada ou semi-integrada.",
   "é elemento obrigatório e deve compor a fase preparatória em todas as contratações de obras e serviços de engenharia.",
   "deve sempre conter orçamento detalhado do custo global da obra, fundamentado em quantitativos de serviços e fornecimentos propriamente avaliados.",
   "deve ser elaborado com base nas indicações de estudo técnico preliminar, documento que caracteriza o interesse público envolvido e aponta a melhor solução para sua satisfação."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O projeto básico deve ser elaborado com base no estudo técnico preliminar, que caracteriza o interesse público envolvido e indica a melhor solução (art. 6º, XX e XXV, da Lei 14.133/2021). B: a dispensa do projeto básico vale para a contratação integrada, mas não para a semi-integrada (art. 46, § 2º). C: pela mesma razão, não é exigido em todas as contratações.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("administrativo-4", [
 {
  "enunciado": "Com base no disposto na Lei n.º 14.133/2021 a respeito dos contratos administrativos, assinale a opção correta.",
  "alternativas": [
   "O contratado é obrigado a aceitar, nas mesmas condições contratuais, supressões de até 25% do valor inicial atualizado do contrato que se fizerem nas obras, nos serviços ou nas compras, razão pela qual não lhe cabe pleitear da administração o valor dos custos de materiais eventualmente já adquiridos e colocados no local dos trabalhos.",
   "O contratado tem direito à extinção do contrato em caso de suspensão da sua execução, por ordem escrita da administração, por prazo igual ou superior a dois meses.",
   "Com vistas à continuidade da atividade administrativa, a administração poderá determinar que a declaração de nulidade do contrato só tenha eficácia em momento futuro, suficiente para efetuar nova contratação.",
   "Em nenhuma hipótese será admitido o pagamento antecipado, parcial ou total, relativo a parcelas contratuais vinculadas ao fornecimento de bens, à execução de obras ou à prestação de serviços.",
   "A aplicação das sanções administrativas ao contratado dar-se-á por meio de processo de responsabilização, cuja instauração interrompe a prescrição, estabelecida em prazos que variam de seis meses a cinco anos, conforme a gravidade da infração."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 148, § 2º, da Lei 14.133/2021: para preservar a continuidade da atividade administrativa, a declaração de nulidade pode ter eficácia apenas em momento futuro, suficiente para nova contratação. A: o contratado deve aceitar a supressão, mas tem direito ao pagamento dos materiais já adquiridos e postos no local (art. 129). B: o prazo é superior a três meses (art. 137, § 2º, II). D: o pagamento antecipado é admitido excepcionalmente (art. 145, § 1º). E: a prescrição é de cinco anos (art. 158, § 4º).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · 2022"
 },
 {
  "enunciado": "O direito administrativo contemporâneo é marcado pela tendência de promover maior consensualidade nas relações administrativas. Os métodos alternativos de resolução de conflitos, antes reservados aos conflitos de natureza privada, passaram a compor a caixa de ferramentas da Administração pública. É certo, porém, que tais ferramentas devem ser devidamente adaptadas ao uso no ambiente público, dada a primazia dos interesses gerais da coletividade. A propósito de tal tema, a legislação vigente estatui:",
  "alternativas": [
   "Os contratos administrativos são passíveis de extinção por força de decisão arbitral, caso haja convenção relativa à adoção desse meio de resolução de controvérsias.",
   "Para que um litígio contratual envolvendo a Administração pública seja objeto de arbitragem, é obrigatório que haja prévia cláusula compromissória entre as partes da relação contratual.",
   "A arbitragem envolvendo relações contratuais da Administração pública não abrange questões relacionadas ao inadimplemento contratual do contratado, aspecto atinente ao poder regulatório da Administração e, portanto, indisponível.",
   "Dada a indisponibilidade do interesse público, sentenças arbitrais envolvendo a Administração pública somente são executáveis após homologação judicial que ateste a validade da convenção e a regularidade formal do procedimento arbitral.",
   "Uma vez que haja processo arbitral ou judicial em curso, afasta-se a hipótese de uso da mediação, quando a Administração pública for parte, visto que se operou preclusão administrativa."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 138, III, da Lei 14.133/2021: a extinção do contrato pode ser determinada por decisão arbitral, se houver cláusula compromissória ou compromisso arbitral. B: o compromisso pode ser firmado depois, por aditamento (art. 153). C: o inadimplemento contratual está entre as matérias arbitráveis (art. 151, parágrafo único). D: a sentença arbitral não depende de homologação judicial.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("administrativo-5", [
 {
  "enunciado": "Com referência ao regime jurídico da improbidade administrativa disposto na Lei n.º 8.429/1992, com alterações introduzidas pela Lei n.º 14.230/2021, assinale a opção correta.",
  "alternativas": [
   "O elemento subjetivo do tipo da improbidade é o dolo, assim considerada a vontade livre e consciente de alcançar o resultado ilícito tipificado nas condutas ímprobas elencadas na lei, bastando a voluntariedade do agente.",
   "A lei passou a admitir expressamente a configuração de improbidade administrativa em hipótese de conduta isolada e exclusiva de um sujeito privado, ainda que sem a participação de algum agente público.",
   "A conduta de deixar de prestar contas com o intuito de ocultar irregularidades não constitui improbidade administrativa se não restarem efetivamente comprovadas irregularidades nas contas.",
   "O prazo prescricional da ação para aplicação de sanções por improbidade administrativa é de cinco anos, contado da ocorrência do fato ou, em se tratando de infrações permanentes, do dia em que tiver cessado a permanência.",
   "Os atos de improbidade administrativa que atentam contra os princípios da administração pública não mais importam em perda da função pública e suspensão dos direitos políticos."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Com a Lei 14.230/2021, o art. 12, III, deixou de prever perda da função pública e suspensão dos direitos políticos para os atos que atentam contra os princípios. A: exige-se dolo específico, e não basta a voluntariedade do agente (art. 1º, §§ 2º e 3º). B: o particular só responde se induzir ou concorrer com agente público (art. 3º). C: deixar de prestar contas para ocultar irregularidades é ato de improbidade (art. 11, VI). D: a prescrição é de oito anos (art. 23).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · 2022"
 }
]);
  LIVRO("administrativo-6", [
 {
  "enunciado": "Em conhecido acórdão proferido em regime de repercussão geral, versando sobre a morte de detento em presídio –Recurso Extraordinário 841.526 (Tema 592) – o Supremo Tribunal Federal confirmou decisão do Tribunal de Justiça do Rio Grande do Sul, calcada em doutrina que, no tocante ao regime de responsabilização estatal em condutas omissivas, distingue-a conforme a natureza da omissão. Segundo tal doutrina, em caso de omissão específica, deve ser aplicado o regime de responsabilização",
  "alternativas": [
   "integral; em caso de omissão genérica, aplica-se o regime de responsabilização objetiva.",
   "objetiva; em caso de omissão genérica, aplica-se o regime de responsabilização subjetiva.",
   "subjetiva; em caso de omissão genérica, aplica-se o regime de responsabilização objetiva.",
   "objetiva; em caso de omissão genérica, não há possibilidade de responsabilização.",
   "subjetiva apenas em relação ao agente, exonerado o ente estatal de qualquer responsabilidade; em caso de omissão genérica, aplica-se o regime de responsabilização objetiva do ente estatal."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. No Tema 592 (RE 841.526), o STF reconheceu a responsabilidade do Estado pela morte de detento, com base na distinção entre omissão específica, que gera responsabilidade objetiva, e omissão genérica, que exige demonstração de culpa do serviço (responsabilidade subjetiva).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "De acordo com o entendimento majoritário e atual do STJ, a responsabilidade civil do Estado por condutas omissivas é",
  "alternativas": [
   "objetiva, bastando que sejam comprovadas a existência do dano, efetivo ou presumido, e a existência de nexo causal entre conduta e dano.",
   "objetiva, bastando a comprovação da culpa in vigilando e do dano efetivo.",
   "subjetiva, sendo necessário comprovar negligência na atuação estatal, o dano causado e o nexo causal entre ambos.",
   "subjetiva, sendo necessário comprovar a existência de dolo e dano, mas sendo dispensada a verificação da existência de nexo causal entre ambos.",
   "objetiva, bastando que seja comprovada a negligência estatal no dever de vigilância, admitindo-se, assim, a responsabilização por dano efetivo ou presumido."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O gabarito reflete a orientação que prevalecia no STJ à época da prova: na omissão estatal, a responsabilidade é subjetiva, exigindo negligência, dano e nexo causal. Atenção: o STF tem precedentes pela responsabilidade objetiva quando há dever específico de agir, como no Tema 592.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("civil-2", [
 {
  "enunciado": "Acerca dos direitos fundamentais, à luz do direito civilista, assinale a opção correta.",
  "alternativas": [
   "De acordo com Código Civil Brasileiro, seja qual for a circunstância, cada pessoa tem a liberdade para dispor do próprio corpo do modo que bem desejar, tanto por meio de mutilações quanto por qualquer forma de diminuição permanente da integridade física.",
   "Com exceção dos casos previstos em lei, os direitos da personalidade são irrenunciáveis e poderão ser transmitidos, caso o seu exercício sofra limitação voluntária.",
   "Os direitos da personalidade são direitos essenciais à dignidade e integridade e dependem da capacidade civil da pessoa, podendo ser citados os direitos a vida, liberdade, privacidade e intimidade.",
   "Abstratamente, os direitos fundamentais, entre os quais o direito da personalidade, sempre terão grau de importância entre si, independentemente da análise do caso em concreto.",
   "Ao tratar da proteção à integridade física e do direito ao próprio corpo, o Código Civil Brasileiro traz a possibilidade de recusa em submeter-se a tratamento ou intervenção médica em situações em que o procedimento demonstre risco à vida da pessoa."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 15 do CC: ninguém pode ser constrangido a submeter-se, com risco de vida, a tratamento médico ou intervenção cirúrgica. A: salvo exigência médica, é defeso o ato de disposição do próprio corpo que importe diminuição permanente da integridade física (art. 13). B: os direitos da personalidade são intransmissíveis e irrenunciáveis (art. 11). C: não dependem da capacidade civil. D: entre direitos fundamentais não há hierarquia abstrata; o conflito se resolve por ponderação no caso concreto.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Quanto às pessoas jurídicas:",
  "alternativas": [
   "Começa a existência legal daquelas de direito privado com o início efetivo de suas atividades associativas ou empresariais, independentemente de inscrição formal de seus atos constitutivos.",
   "Se tiverem a administração coletiva, as decisões se tomarão pela unanimidade de votos dos presentes, salvo estipulação diversa nos atos constitutivos.",
   "São livres a criação, organização, estrutura interna e funcionamento das organizações religiosas, podendo porém o Poder Público negar-lhes reconhecimento ou registro dos atos constitutivos se contrários à moral, aos bons costumes e ao consenso social.",
   "São de direito privado, entre outras, as associações, as sociedades, as fundações e as autarquias, excluídas as associações públicas.",
   "As pessoas jurídicas de direito público interno são civilmente responsáveis por atos dos seus agentes que nessa qualidade causem danos a terceiros, ressalvado direito regressivo contra os causadores do dano, se houver, por parte destes, culpa ou dolo."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 43 do CC: as pessoas jurídicas de direito público interno respondem pelos atos de seus agentes, ressalvado o regresso contra o causador do dano que agiu com culpa ou dolo. A: a existência legal começa com a inscrição do ato constitutivo (art. 45). B: as decisões são tomadas pela maioria de votos (art. 48). C: é vedado ao Poder Público negar reconhecimento às organizações religiosas (art. 44, § 1º). D: autarquias são de direito público (art. 41).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "Em relação aos bens:",
  "alternativas": [
   "Consideram-se imóveis para os efeitos legais os direitos pessoais de caráter patrimonial e respectivas ações.",
   "Aqueles naturalmente divisíveis podem tornar-se indivisíveis por determinação da lei mas não pela vontade das partes, por impossibilidade física.",
   "São móveis aqueles suscetíveis de movimento próprio, ou de remoção por força alheia, ainda que com alteração da substância ou da destinação econômico-social.",
   "São consumíveis os bens móveis cujo uso importa destruição imediata da própria substância, sendo também considerados tais os destinados à alienação.",
   "Perdem o caráter de imóveis aquelas edificações que, separadas do solo, mas conservando a sua unidade, forem removidas para outro local."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 86 do CC: são consumíveis os bens móveis cujo uso importa destruição imediata da própria substância, sendo também considerados tais os destinados à alienação. A: os direitos pessoais de caráter patrimonial são móveis (art. 83, III). B: a indivisibilidade pode decorrer também da vontade das partes (art. 88). C: a remoção deve ocorrer sem alteração da substância ou da destinação (art. 82). E: tais edificações não perdem o caráter de imóveis (art. 81, I).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 }
]);
  LIVRO("civil-3", [
 {
  "enunciado": "O Banco BPF S/A ajuizou execução por título extrajudicial em face de João Pedro para satisfação de sua dívida. No momento da penhora de um automóvel que cobriria o valor devido, o executado informou que este fora vendido para seu filho, Bernardo. O automóvel se encontra efetivamente na posse de Bernardo, que dele vem se utilizando, e a transferência da propriedade foi registrada administrativamente junto ao Detran. No entanto, o executado não obteve êxito em comprovar o valor supostamente pago pela venda do carro, ficando claro que o negócio jurídico efetivamente celebrado fora uma doação. Diante disso, deve ser reconhecida a:",
  "alternativas": [
   "nulidade do contrato de compra e venda do carro por simulação relativa objetiva;",
   "anulabilidade do contrato de compra e venda do carro por simulação absoluta;",
   "inexistência do contrato de compra e venda do carro por simulação relativa subjetiva;",
   "nulidade do contrato de compra e venda do carro por simulação absoluta;",
   "anulabilidade do contrato de compra e venda do carro por simulação relativa objetiva."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Houve simulação relativa: as partes declararam compra e venda para encobrir uma doação. O negócio simulado é nulo, mas subsiste o dissimulado, se válido na substância e na forma (art. 167 do CC). É objetiva porque recai sobre a natureza do negócio. A simulação gera nulidade, e não anulabilidade.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 }
]);
  LIVRO("civil-4", [
 {
  "enunciado": "Em conformidade com a atual jurisprudência dominante do Superior Tribunal de Justiça, em contrato de compra e venda de imóvel em que ficar constatado que a área do bem é inferior àquela indicada no negócio, o prazo para a restituição do valor pago a mais",
  "alternativas": [
   "pode ser interrompido em razão de qualquer ato inequívoco extrajudicial que importe em reconhecimento do direito pelo devedor.",
   "é decadencial de um ano.",
   "é decadencial, e, na inexistência de prazo específico, aplica-se, por analogia, o prazo geral de decadência de cinco anos referido no Código Civil.",
   "é prescricional de cinco anos.",
   "é prescricional, e, na inexistência de prazo específico, aplica-se o prazo geral de prescrição de dez anos referido no Código Civil."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Na venda ad mensuram com área menor que a declarada, o comprador pode pedir complemento, resolução ou abatimento no prazo decadencial de um ano (art. 501 do CC). O STJ entende que esse mesmo prazo se aplica à pretensão de restituir o valor pago a mais, afastando o prazo geral de prescrição.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · 2022"
 }
]);
  LIVRO("civil-5", [
 {
  "enunciado": "Acerca de adimplemento e extinção das obrigações, assinale a opção correta.",
  "alternativas": [
   "O credor não é obrigado a receber prestação diversa da que lhe é devida, salvo se mais valiosa.",
   "O pagamento deve ser efetuado no domicílio do credor, salvo se as partes convencionarem diversamente, ou se o contrário resultar da lei, da natureza da obrigação ou das circunstâncias.",
   "A entrega do título ao devedor firma a presunção do pagamento.",
   "Nos termos do Código Civil, a remissão de dívida pelo credor extingue a obrigação independentemente de aceitação do devedor.",
   "A obrigação se extingue por compensação quando na mesma pessoa se confundem as qualidades de credor e devedor."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 324 do CC: a entrega do título ao devedor firma a presunção de pagamento. A: o credor não é obrigado a receber prestação diversa, ainda que mais valiosa (art. 313). B: a regra é o domicílio do devedor (art. 327). D: a remissão exige aceitação do devedor (art. 385). E: a hipótese descrita é de confusão, não de compensação (art. 381).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "Acerca da transmissão das obrigações, prevista no Código Civil Brasileiro, assinale a opção correta.",
  "alternativas": [
   "A cessão de contrato, também chamada cessão de posição contratual, é vedada no direito brasileiro, mesmo se ambos os contratantes estiverem de acordo com a cessão.",
   "Salvo disposição em contrário, na cessão de um crédito abrangem-se todos os seus acessórios.",
   "Na cessão de crédito, salvo estipulação em contrário, o cedente responde pela solvência do devedor.",
   "Na cessão de crédito pro solvendo, o cedente responde apenas pela existência e validade do crédito cedido.",
   "Na assunção de dívida, o novo devedor pode opor ao credor todas as exceções pessoais que competiam ao devedor primitivo."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 287 do CC: salvo disposição em contrário, a cessão de um crédito abrange todos os seus acessórios. A: a cessão da posição contratual é admitida. C: o cedente só responde pela solvência do devedor se assim estipular (art. 296). D: na cessão pro solvendo o cedente responde também pela solvência. E: o novo devedor não pode opor as exceções pessoais do devedor primitivo (art. 302).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "enunciado": "A respeito das obrigações solidárias, assinale a alternativa correta.",
  "alternativas": [
   "No silêncio do contrato e na ausência de disposição legal, presume-se a solidariedade dos devedores, podendo o credor exigir o pagamento integral do débito contra todos e cada um dos devedores.",
   "Falecendo um dos credores solidários e sendo a obrigação divisível, qualquer um dos herdeiros pode exigir o pagamento integral da cota pertencente ao credor falecido, procedendo em seguida ao rateio entre os demais herdeiros, se houver.",
   "Falecendo um dos devedores solidários e sendo a obrigação divisível, qualquer um de seus herdeiros pode ser chamado a responder pela cota do devedor falecido, ressalvado o direito de regresso contra os demais herdeiros, se houver.",
   "A propositura de ação pelo credor contra um ou alguns dos devedores implica renúncia à solidariedade quanto aos demais.",
   "O devedor solidário que pagar a dívida por inteiro tem direito de exigir a cota de cada um dos codevedores, individualmente."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 283 do CC: o devedor que satisfaz a dívida por inteiro tem direito a exigir de cada codevedor a sua quota. A: a solidariedade não se presume (art. 265). B e C: com a morte de credor ou devedor solidário, cada herdeiro, sendo a obrigação divisível, só tem direito ou responde pela quota correspondente ao seu quinhão hereditário (arts. 270 e 276). D: a propositura de ação contra alguns não importa renúncia à solidariedade (art. 275, parágrafo único).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "O pagamento",
  "alternativas": [
   "feito de boa-fé ao credor putativo é válido, salvo se provado depois que ele não era credor.",
   "deve ser feito ao credor ou a quem de direito o represente, sob pena de só valer depois de por ele ratificado, ou tanto quanto reverter em seu proveito.",
   "não vale quando cientemente feito ao credor incapaz de quitar, em nenhuma hipótese.",
   "autoriza-se a recebê-lo o portador da quitação, fato que origina presunção absoluta.",
   "feito pelo devedor ao credor, apesar de intimado da penhora feita sobre o crédito, ou da impugnação a ele oposta por terceiros, não valerá contra estes, que poderão constranger o devedor a pagar de novo, prejudicado o direito de regresso contra o credor."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 308 do CC: o pagamento deve ser feito ao credor ou a quem o represente, sob pena de só valer depois de ratificado ou na medida em que reverter em seu proveito. A: o pagamento ao credor putativo de boa-fé é válido ainda que depois se prove que ele não era credor (art. 309). C: vale se o devedor provar que reverteu em benefício do incapaz (art. 310). D: a presunção é relativa (art. 311). E: o pagamento não vale contra os terceiros que fizeram a penhora ou a impugnação (art. 312).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Acerca do pagamento das obrigações, assinale a alternativa correta.",
  "alternativas": [
   "O terceiro não interessado pode pagar a dívida se o fizer em nome e à conta do devedor, salvo oposição deste, e se pagar a dívida em seu próprio nome, tem direito a reembolsar-se do que pagar, mas não se subroga nos direitos do credor.",
   "O pagamento feito de boa-fé ao credor putativo é válido, salvo se provado depois que não era credor; se o devedor pagar ao credor, apesar de intimado da penhora feita sobre o crédito, ou da impugnação a ele oposta por terceiros, o pagamento não valerá contra estes, que poderão constranger o devedor a pagar de novo, ficando-lhe ressalvado o regresso contra o credor.",
   "É ilícito convencionar o aumento progressivo de prestações sucessivas e são nulas as convenções de pagamento em ouro ou em moeda estrangeira, bem como para compensar a diferença entre o valor desta e o da moeda nacional, excetuados os casos previstos na legislação especial.",
   "Efetuar-se-á o pagamento no domicílio do devedor, salvo se as partes convencionarem diversamente, ou se o contrário resultar da lei, da natureza da obrigação ou das circunstâncias, e, se designados dois ou mais lugares, cabe ao devedor escolher entre eles.",
   "Ao credor assistirá o direito de cobrar a dívida antes de vencido o prazo estipulado no contrato, no caso de falência do devedor, recuperação judicial ou estado notório de insolvência."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Arts. 304, parágrafo único, e 305 do CC: o terceiro não interessado pode pagar em nome e à conta do devedor, salvo oposição deste; se pagar em seu próprio nome, tem direito a reembolso, mas não se sub-roga. B: o pagamento ao credor putativo vale ainda que depois se prove que não era credor (art. 309). C: é lícito convencionar aumento progressivo (art. 316). D: havendo vários lugares, a escolha cabe ao credor (art. 327, parágrafo único). E: o art. 333 não menciona a recuperação judicial.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "Quanto à mora e às perdas e danos, é correto afirmar:",
  "alternativas": [
   "A mora do credor subtrai o devedor isento de dolo à responsabilidade pela conservação da coisa, obriga o credor a ressarcir as despesas empregadas em conservá-la e sujeita-o a recebê-la pela estimação mais favorável ao devedor, se o seu valor oscilar entre o dia estabelecido para o pagamento e o da sua efetivação.",
   "Havendo fato ou omissão imputável ao devedor, este não incorre em mora.",
   "Nas obrigações provenientes de ato ilícito, considera-se o devedor em mora a partir do ajuizamento da ação indenizatória correspondente.",
   "O devedor em mora responde pela impossibilidade da prestação, salvo, em qualquer caso, se essa impossibilidade resultar de caso fortuito ou força maior.",
   "Salvo se a inexecução resultar de dolo do devedor, as perdas e danos só incluem os prejuízos efetivos e os lucros cessantes por efeito dela direto e imediato, sem prejuízo do disposto na lei processual."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 400 do CC: a mora do credor isenta o devedor sem dolo da responsabilidade pela conservação da coisa, obriga o credor a ressarcir as despesas de conservação e o sujeita a recebê-la pela estimação mais favorável ao devedor. B: sem fato ou omissão imputável ao devedor, não há mora (art. 396). C: no ato ilícito, a mora começa na data da prática (art. 398). D: há ressalvas no art. 399. E: a regra do dano direto e imediato vale ainda que a inexecução resulte de dolo (art. 403).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("civil-6", [
 {
  "enunciado": "O comodato",
  "alternativas": [
   "só pode ser exercido por um comodatário por vez, não sendo possível o comodato por duas ou mais pessoas simultaneamente, dado seu caráter de empréstimo gratuito.",
   "necessita sempre ter prazo convencional; não o tendo, o uso ou gozo da coisa emprestada poderá ser suspenso de imediato pelo comodante.",
   "pressupõe que o comodatário, se constituído em mora, além de por ela responder, pague, até restituir a coisa emprestada, o aluguel da coisa que for arbitrado pelo comodante.",
   "é o empréstimo gratuito de coisas fungíveis, perfazendo-se com a tradição do objeto.",
   "implica a possibilidade de o comodatário recobrar do comodante as despesas feitas com o uso e gozo da coisa emprestada."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 582 do CC: o comodatário em mora responde por ela e paga, até restituir a coisa, o aluguel arbitrado pelo comodante. A: o comodato pode ser simultâneo a várias pessoas, que respondem solidariamente (art. 585). B: sem prazo convencional, presume-se o necessário para o uso concedido (art. 581). D: o comodato é empréstimo de coisas não fungíveis (art. 579). E: o comodatário não pode recobrar as despesas de uso e gozo (art. 584).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "A compra e venda",
  "alternativas": [
   "transfere o domínio da coisa pelo só fato da celebração do contrato.",
   "pode ter por objeto coisa atual ou futura; neste caso, ficará sem efeito o contrato se esta não vier a existir, salvo se a intenção das partes era a de concluir contrato aleatório.",
   "deve ter a fixação do preço efetuada somente pelas partes, vedada a fixação por terceiros por sua potestividade.",
   "não pode ter o preço fixado por taxa de mercado ou de bolsa, por sua aleatoriedade e incerteza.",
   "é defesa entre cônjuges, em relação a bens excluídos da comunhão."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 483 do CC: a compra e venda pode ter por objeto coisa atual ou futura; se esta não vier a existir, o contrato fica sem efeito, salvo se as partes quiseram celebrar contrato aleatório. A: o domínio se transfere pela tradição ou pelo registro, não pelo contrato. C: o preço pode ser fixado por terceiro (art. 485). D: pode ser fixado por taxa de mercado ou de bolsa (art. 486). E: é lícita entre cônjuges quanto a bens excluídos da comunhão (art. 499).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Considerando as disposições do Código Civil acerca do contrato de compra e venda, é correto afirmar:",
  "alternativas": [
   "No caso de venda ad corpus, havendo diferença de área superior a 5%, o comprador pode exigir a complementação da área e, não sendo possível, a resolução do contrato ou o abatimento do preço.",
   "No caso de venda ad mensuram, havendo diferença de área superior a 5%, o comprador pode exigir a complementação da área e, não sendo possível, a resolução do contrato ou o abatimento do preço.",
   "No caso de venda por amostra, havendo divergência entre a amostra e a descrição contida no contrato, tem-se como válida a entrega da coisa conforme descrita no contrato.",
   "No caso de venda a contento, o negócio só se aperfeiçoa com a entrega integral da coisa pelo vendedor ao comprador.",
   "No caso da venda com reserva de domínio, a coisa é entregue desde logo ao comprador, mas o vendedor se reserva o direito de propriedade, correndo por sua conta o risco de perecimento da coisa."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 500 do CC: na venda ad mensuram, se a área não corresponder às dimensões dadas, o comprador pode exigir o complemento e, não sendo possível, a resolução ou o abatimento do preço; presume-se enunciativa a diferença de até um vigésimo. A: na venda ad corpus não há complemento (art. 500, § 3º). C: prevalece a amostra (art. 484, parágrafo único). D: a venda a contento só se aperfeiçoa com a manifestação de agrado do comprador (art. 509). E: o risco passa ao comprador desde a entrega (art. 524).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 }
]);
  LIVRO("processo-civil-1", [
 {
  "enunciado": "No que tange à jurisdição, é correto afirmar:",
  "alternativas": [
   "em obediência ao princípio da inafastabilidade da jurisdição, em nenhuma hipótese a parte precisará exaurir a via administrativa de solução de conflitos, podendo sempre, desde logo, buscar a solução pela via do Poder Judiciário.",
   "a integração obrigatória à relação jurídico-processual concerne ao princípio da inevitabilidade da jurisdição, gerando o estado de sujeição das partes às decisões jurisdicionais.",
   "o princípio segundo o qual ninguém será processado senão pela autoridade competente diz respeito à indelegabilidade da jurisdição.",
   "nos procedimentos especiais de jurisdição voluntária, a intervenção do Judiciário não é obrigatória para que se obtenha o bem da vida pretendido, mostrando-se sempre facultativa essa interferência.",
   "em obediência ao princípio do juiz natural, é defesa a criação de varas especializadas, câmaras especializadas nos tribunais ou foros distritais."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pela inevitabilidade, as partes se sujeitam à jurisdição e não podem evitar seus efeitos. A: há exceções ao acesso imediato, como a Justiça Desportiva (art. 217, § 1º, da CF). C: a regra descrita é a do juiz natural. D: em vários procedimentos de jurisdição voluntária a intervenção judicial é obrigatória. E: varas e câmaras especializadas não violam o juiz natural.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Caso haja precedente judicial firmado por tribunal superior em julgamento de caso repetitivo, a distinção (distinguishing), técnica processual por meio da qual o Poder Judiciário deixa de aplicar o referido precedente a outro caso concreto por considerar que não há semelhança entre o paradigma e o novo caso examinado, poderá ser realizada",
  "alternativas": [
   "por decisão de qualquer órgão jurisdicional.",
   "somente por decisão colegiada ou monocrática de tribunal.",
   "somente por decisão colegiada de tribunal.",
   "somente por decisão colegiada ou monocrática do tribunal superior que firmou o precedente.",
   "somente por decisão colegiada do tribunal superior que firmou o precedente."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Qualquer órgão jurisdicional pode fazer a distinção, demonstrando que o caso tem particularidades que afastam o precedente. É o que se extrai do art. 489, § 1º, VI, do CPC, que exige essa demonstração para deixar de seguir precedente invocado pela parte.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 }
]);
  LIVRO("processo-civil-2", [
 {
  "enunciado": "André, domiciliado em Macapá, ajuizou ação de reintegração de posse de imóvel de sua propriedade, situado em Laranjal do Jari, em face de Paulo, domiciliado em Santana. Considerando que a demanda foi intentada perante juízo cível da Comarca de Macapá, o magistrado, tomando contato com a petição inicial, deve:",
  "alternativas": [
   "declinar, de ofício, da competência em favor do juízo cível da Comarca de Laranjal do Jari;",
   "declinar, de ofício, da competência em favor do juízo cível da Comarca de Santana;",
   "determinar a citação de Paulo, já reconhecendo que a competência é do juízo cível da Comarca de Macapá;",
   "determinar a citação de Paulo e, caso este suscite a incompetência, ordenar a remessa dos autos ao juízo cível da Comarca de Santana;",
   "reconhecer a incompetência do juízo cível da Comarca de Macapá e extinguir o feito, sem resolução do mérito."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 47, § 2º, do CPC: a ação possessória imobiliária deve ser proposta no foro de situação da coisa, cujo juízo tem competência absoluta. Por isso, a incompetência deve ser declarada de ofício, com remessa ao juízo de Laranjal do Jari, onde está o imóvel (art. 64, §§ 1º e 3º).",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Coexistem, em juízos cíveis de comarcas distintas, dois processos, ainda não sentenciados. Em um deles, o credor de uma obrigação contratual pleiteia a condenação do devedor a cumpri-la, ao passo que, no outro, o devedor persegue a declaração de nulidade do mesmo contrato. Nesse cenário, é correto afirmar que os feitos:",
  "alternativas": [
   "devem ser reunidos para julgamento conjunto pelo órgão judicial onde tiver ocorrido a primeira citação válida;",
   "devem ser reunidos para julgamento conjunto pelo órgão judicial onde tiver ocorrido a primeira distribuição;",
   "devem ser reunidos para julgamento conjunto pelo órgão judicial que tiver proferido o primeiro provimento liminar positivo;",
   "não devem ser reunidos, suspendendo-se o curso daquele que foi distribuído em segundo lugar, no aguardo do julgamento do primeiro;",
   "não devem ser reunidos, extinguindo-se aquele que foi distribuído em segundo lugar, em razão da litispendência."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. As ações são conexas, pois têm a mesma causa de pedir (o contrato), e devem ser reunidas (art. 55, § 1º, do CPC). A reunião se faz no juízo prevento, e a prevenção é fixada pelo registro ou distribuição da petição inicial (arts. 58 e 59).",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "De acordo com a legislação e princípios que regem a matéria,",
  "alternativas": [
   "a competência em razão da matéria constitui pressuposto de constituição e de desenvolvimento válido e regular do processo e sua não observância acarreta sua extinção sem resolução do mérito.",
   "a competência em razão da matéria constitui pressuposto de constituição e de desenvolvimento válido e regular do processo e sua não observância acarreta sua extinção com resolução do mérito.",
   "a incompetência territorial, no âmbito dos Juizados Especiais Cíveis, implica extinção do processo sem resolução de mérito.",
   "a abusividade da cláusula de eleição de foro é matéria de ordem pública, e, independentemente da natureza da relação, não se sujeita à preclusão.",
   "os processos de ações conexas devem ser reunidos para decisão conjunta, ainda que um deles já tenha sido sentenciado."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. No Juizado Especial Cível, a incompetência territorial leva à extinção do processo sem resolução do mérito (art. 51, III, da Lei 9.099/1995). A e B: no CPC, a incompetência gera a remessa dos autos ao juízo competente (art. 64, § 3º). D: a abusividade da cláusula de eleição de foro deve ser alegada na contestação, sob pena de preclusão (art. 63, § 4º). E: a conexão não determina a reunião se um dos processos já foi julgado (Súmula 235 do STJ e art. 55, § 1º, do CPC).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("processo-civil-3", [
 {
  "enunciado": "Proposta demanda em face de ente público para fornecimento de medicamento, foi concedida tutela de urgência em 02.09 para fornecimento imediato, tendo o réu sido intimado na mesma data. A liminar não foi cumprida. Diante desse fato, o juízo prolatou em 06.10 nova decisão fixando multa diária de R$ 5.000,00, retroativa a 02.09, até que a tutela de urgência fosse cumprida. Com base nesses fatos, pode-se afirmar que",
  "alternativas": [
   "é cabível a fixação de multa diária nessas hipóteses contra o ente público, no entanto ela não pode retroagir.",
   "é cabível a fixação de multa diária nessas hipóteses contra o ente público, no entanto ela deve ficar limitada ao valor equivalente a doze meses de fornecimento do medicamento.",
   "é cabível a fixação de multa diária nessas hipóteses contra o ente público e ela pode retroagir com base no poder geral de cautela do juiz.",
   "não é cabível a fixação de multa diária nessas hipóteses contra o ente público e ela, por consequência, não poderia retroagir."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. A multa cominatória pode ser fixada contra o Poder Público para compelir o cumprimento de obrigação, inclusive de fornecer medicamento. Mas a multa tem função coercitiva e só passa a incidir depois de fixada e intimado o obrigado; não pode retroagir a período anterior à decisão que a impôs.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Foi decretada, liminarmente, a ordem de entrega do objeto custodiado, sob cominação de multa, em ação reipersecutória fundada em prova documental adequada de contrato de depósito. Essa decisão liminar tem natureza de",
  "alternativas": [
   "tutela antecipada incidente.",
   "tutela antecipada antecedente.",
   "tutela de evidência.",
   "tutela cautelar antecedente.",
   "tutela cautelar incidente."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. Art. 311, III, do CPC: a tutela da evidência é concedida, independentemente de perigo de dano, quando se tratar de pedido reipersecutório fundado em prova documental adequada do contrato de depósito, com ordem de entrega do objeto sob cominação de multa.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "A tutela provisória",
  "alternativas": [
   "da evidência será concedida sempre e unicamente quando caracterizado o abuso do direito de defesa ou o manifesto propósito protelatório da parte.",
   "observará o rol taxativo previsto na norma processual.",
   "conserva sua eficácia na pendência do processo, mas pode a qualquer tempo ser modificada, embora não revogada.",
   "de urgência de natureza antecipada só poderá ser concedida após justificação prévia.",
   "de urgência de natureza cautelar pode ser efetivada mediante arresto, sequestro, arrolamento de bens, registro de protesto contra alienação de bem e qualquer outra medida idônea para asseguração do direito."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 301 do CPC: a tutela cautelar pode ser efetivada por arresto, sequestro, arrolamento de bens, registro de protesto contra alienação de bem e qualquer outra medida idônea. A: o art. 311 traz outras hipóteses de tutela da evidência. B: o rol não é taxativo, dado o poder geral do art. 297. C: a tutela pode ser revogada ou modificada a qualquer tempo (art. 296). D: pode ser concedida liminarmente ou após justificação (art. 300, § 2º).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("processo-civil-4", [
 {
  "enunciado": "Em uma demanda entre particulares na qual se discute a metragem de um imóvel para fins de acertamento de um direito, as partes somente protestaram por provas orais. O juiz, de ofício, determinou a produção de prova pericial e documental, para exercer seu juízo de mérito sobre a causa. Nesse cenário, pode-se afirmar que o julgador agiu de forma:",
  "alternativas": [
   "correta, uma vez que cabe ao juiz, de ofício ou a requerimento da parte, determinar as provas necessárias ao julgamento do mérito;",
   "incorreta, uma vez que viola o princípio da inércia, já que cabe às partes a iniciativa da produção probatória de seus direitos;",
   "incorreta, uma vez que o julgamento deve ser feito de acordo com as provas produzidas nos autos, não se admitindo ao juiz determinar as provas;",
   "correta, pois só cabe ao julgador verificar a quem ele deve atribuir o ônus da prova, não sendo mais ônus do autor a prova do seu direito;",
   "incorreta, uma vez que cabe ao réu a prova de que a afirmativa do autor sobre a metragem do imóvel não representa a veracidade dos fatos."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 370 do CPC: cabe ao juiz, de ofício ou a requerimento da parte, determinar as provas necessárias ao julgamento do mérito. A iniciativa probatória do juiz não viola a inércia, que diz respeito à instauração do processo.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Mévio vendeu um carro a Tício, que se obrigou a pagá-lo em vinte e quatro prestações mensais sucessivas. No quarto mês, porém, Tício caiu em inadimplência, razão pela qual Mévio ajuizou ação de cobrança do débito vencido, a qual foi julgada procedente. Na sentença, o juiz, além dos consectários compreendidos no pedido, deverá condenar Tício ao pagamento",
  "alternativas": [
   "apenas do débito vencido, sobre pena de a sentença ser considerada ultra petita.",
   "do débito vencido e das prestações vincendas, enquanto durar a obrigação, ainda que Mévio não as tenha pedido expressamente, se, no curso do processo, não forem pagas nem consignadas.",
   "apenas do débito vencido, pois é vedado ao juiz proferir sentença genérica.",
   "apenas do débito vencido, sob pena de a sentença ser considerada extra petita.",
   "do débito vencido e das prestações que se vencerem até a citação, ainda que Mévio não as tenha pedido expressamente, se, no curso do processo, não forem pagas nem consignadas."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Art. 323 do CPC: na ação que tiver por objeto prestações sucessivas, estas são consideradas incluídas no pedido, independentemente de declaração expressa, e serão incluídas na condenação enquanto durar a obrigação, se não forem pagas ou consignadas. Trata-se de pedido implícito, sem violação da congruência.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "O valor da causa",
  "alternativas": [
   "é utilizado, qualquer que seja, como base de cálculo para fixação dos honorários advocatícios, nas causas em que impossível mensurar o proveito econômico.",
   "pode ser meramente estimado, e não o da condenação pretendida, nas ações nas quais se pede compensação por dano moral.",
   "constitui matéria dispositiva, não podendo ser alterado, a pedido da parte nem de ofício, se não constar de impugnação, em preliminar de contestação.",
   "corresponde à somatória dos pedidos principal e subsidiário, nas ações que contenham pedidos principal e subsidiário.",
   "deve levar em consideração o pedido de tutela final, no procedimento de tutela antecipada requerida em caráter antecedente."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. Art. 303, § 4º, do CPC: na tutela antecipada antecedente, o valor da causa deve considerar o pedido de tutela final. A: quando inestimável o proveito, os honorários seguem a apreciação equitativa (art. 85, § 8º). B: no dano moral, o valor da causa é o valor pretendido (art. 292, V). C: o juiz pode corrigir o valor de ofício (art. 292, § 3º). D: no pedido subsidiário, vale o valor do principal (art. 292, VIII).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A reconvenção",
  "alternativas": [
   "prossegue mesmo que ocorra causa extintiva que impeça o exame de mérito da ação principal.",
   "dispensa a atribuição de valor à causa.",
   "pode ser proposta apenas pelo réu contra o próprio autor.",
   "não leva, se improcedente, à condenação em honorários advocatícios, os quais são devidos apenas pela procedência do pedido principal.",
   "só pode ser proposta se oferecida contestação."
  ],
  "gabarito": 0,
  "comentario": "Gabarito: A. Art. 343, § 2º, do CPC: a desistência da ação ou a ocorrência de causa extintiva que impeça o exame de mérito da ação principal não obsta o prosseguimento da reconvenção. B: a reconvenção tem valor da causa. C: pode envolver terceiros (§§ 3º e 4º). D: há condenação em honorários na reconvenção (art. 85, § 1º). E: o réu pode reconvir sem contestar (§ 6º).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "No tocante à citação, é correto afirmar:",
  "alternativas": [
   "a interrupção da prescrição, operada pelo despacho que ordena a citação, retroagirá à data da prática do fato que originou a demanda.",
   "quando frustrada a citação pessoal, por meio de oficial de justiça, esta far-se-á por via postal e, mostrando-se infrutífera, por edital.",
   "a citação válida, salvo se ordenada por juízo incompetente, induz litispendência, torna litigiosa a coisa e constitui em mora o devedor.",
   "não se fará citação quando se verificar que o citando é mentalmente incapaz ou está impossibilitado de recebê-la.",
   "a citação será sempre pessoal, salvo exclusivamente a feita na pessoa do curador do incapaz."
  ],
  "gabarito": 3,
  "comentario": "Gabarito: D. Art. 245 do CPC: não se fará citação quando o citando for mentalmente incapaz ou estiver impossibilitado de recebê-la. A: a interrupção da prescrição retroage à data da propositura da ação (art. 240, § 1º). B: a regra é a citação pelo correio, e o oficial de justiça atua se ela for frustrada (art. 249). C: os efeitos ocorrem ainda que a citação seja ordenada por juízo incompetente (art. 240). E: há outras hipóteses de citação por representante (art. 242).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("processo-civil-5", [
 {
  "enunciado": "No curso do procedimento, o réu reconheceu a procedência do pedido de ressarcimento do dano material, que foi julgado procedente por meio de uma decisão interlocutória, que não foi objeto de recurso. Todavia, contestou o pedido de reparação de dano moral, uma vez que entendeu ser este inexistente. Após o regular prosseguimento do feito, sobreveio sentença, em que foi julgado procedente in totum o pedido de reparação do dano moral. Nesse cenário, pretendendo o réu recorrer dessa sentença, é correto afirmar que:",
  "alternativas": [
   "cabe apelação para rediscutir integralmente a lide, uma vez que a decisão interlocutória proferida no curso do processo não é coberta pela preclusão;",
   "cabe agravo de instrumento quanto à condenação em dano material e apelação quanto ao pedido de dano moral, que devem ser interpostos simultaneamente;",
   "há coisa julgada em relação ao pedido de ressarcimento de dano material, cabendo apenas apelação quanto à condenação em dano moral;",
   "o julgador incidiu em error in procedendo, uma vez que as questões de mérito devem ser decididas simultaneamente na sentença, que deve ser única;",
   "cabe agravo de instrumento quanto às duas manifestações judiciais, uma vez que este é a espécie recursal das decisões que versarem sobre o mérito do processo."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O julgamento antecipado parcial do mérito (art. 356 do CPC) é decisão de mérito impugnável por agravo de instrumento (§ 5º). Não interposto o agravo, forma-se coisa julgada sobre o dano material, e a apelação contra a sentença fica restrita ao dano moral.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Em uma demanda judicial proposta por um único autor em face de dois réus, em litisconsórcio passivo comum, apenas um deles ofereceu contestação, não obstante ter o revel constituído procurador distinto e de outro escritório de advocacia. Tratando-se de autos eletrônicos, e sabendo-se que o juízo julgou procedente o pedido, é correto afirmar que:",
  "alternativas": [
   "será contado em dobro o prazo para que qualquer um dos litisconsortes ofereça o recurso de apelação;",
   "não será admissível a apelação do réu revel, uma vez que a revelia gerou presunção de certeza do direito do autor;",
   "o prazo para o réu contestante oferecer o recurso de apelação não será contado em dobro;",
   "o prazo para o réu contestante recorrer será contado em dobro, e para o réu revel será contado de forma simples;",
   "o prazo para o autor recorrer será contado em dobro, caso entenda existir interesse recursal."
  ],
  "gabarito": 2,
  "comentario": "Gabarito: C. O prazo em dobro dos litisconsortes com procuradores diferentes (art. 229 do CPC) não se aplica aos processos em autos eletrônicos (§ 2º). Assim, o prazo de apelação é simples para todos.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Publicada sentença em que houve sucumbência recíproca, pois os pedidos de ressarcimento de dano material e reparação pelo dano moral foram parcialmente concedidos, ambas as partes apelaram de forma independente. O recurso da parte autora pretendia apenas a majoração da condenação fixada pelo juiz pelo dano material. Todavia, após ser surpreendido com o recurso da parte ré, que pretendia unicamente a redução da condenação fixada pelo dano moral, o autor interpõe, no prazo das contrarrazões, apelação pela via adesiva, buscando agora a integralidade também da verba pretendida a título de dano moral, que não fora objeto do recurso anterior. Nesse cenário, esse recurso adesivo:",
  "alternativas": [
   "deve ser admitido, pois a apelação interposta pela via independente foi parcial, não abrangendo a parte da sentença que se referia ao dano moral;",
   "não deve ser admitido, pois o recurso interposto pela via adesiva demandaria o prévio consentimento da parte contrária;",
   "deve ser admitido, uma vez que o autor foi intimado da apelação do réu após já ter interposto sua apelação pela via independente;",
   "não deve ser admitido, por não ser cabível em sede de recurso de apelação;",
   "não deve ser admitido, pois houve preclusão consumativa, uma vez que o recurso adesivo não serve para complementação de recurso já interposto."
  ],
  "gabarito": 4,
  "comentario": "Gabarito: E. O recurso adesivo não serve para complementar recurso que a própria parte já interpôs. Ao apelar de forma independente, o autor exerceu o direito de recorrer e sofreu preclusão consumativa quanto ao que deixou de impugnar.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Quanto aos princípios recursais,",
  "alternativas": [
   "o princípio da taxatividade recursal tem sido mitigado, admitindo-se a criação de recursos não previstos expressamente em lei, desde que as partes criem tais recursos de comum acordo, como negócio jurídico-processual.",
   "pelo princípio da singularidade ou unirrecorribilidade afirma-se que só se admite uma espécie recursal como meio de impugnação de cada decisão judicial, mostrando-se defeso interpor sucessiva ou concomitantemente duas espécies recursais contra a mesma decisão.",
   "o princípio da dialeticidade diz respeito ao elemento volitivo, ou seja, à vontade da parte em recorrer, expressa na interposição do recurso correspondente à situação jurídica dos autos.",
   "o princípio da fungibilidade não foi previsto normativamente no atual ordenamento jurídico processual, não mais se podendo receber um recurso por outro em situações de pretensa dúvida.",
   "o princípio da reformatio in pejus, ou seja, reforma para piorar a situação de quem recorre, não foi admitido em nenhuma hipótese no atual processo civil brasileiro."
  ],
  "gabarito": 1,
  "comentario": "Gabarito: B. Pela singularidade (unirrecorribilidade), cada decisão comporta, em regra, uma única espécie recursal. A: os recursos são previstos em lei, e as partes não podem criá-los. C: a dialeticidade exige que o recurso impugne especificamente os fundamentos da decisão. D: a fungibilidade tem previsão expressa, por exemplo, nos arts. 1.024, § 3º, 1.032 e 1.033 do CPC. E: a vedação à reformatio in pejus é a regra, e não algo inadmitido.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  // Flashcards de Certo ou Errado
  LIVRO("penal-principios", [
 {
  "tipo": "ce",
  "enunciado": "O princípio da insignificância não se aplica aos crimes contra a Administração Pública, segundo súmula do STJ.",
  "gabarito": true,
  "comentario": "Certo. Súmula 599 do STJ. O STJ admite, porém, a insignificância no descaminho.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O STJ admite o princípio da insignificância nas infrações praticadas contra a mulher no âmbito doméstico, quando a lesão for mínima.",
  "gabarito": false,
  "comentario": "Errado. Súmula 589 do STJ: é inaplicável a insignificância nos crimes ou contravenções praticados contra a mulher no âmbito das relações domésticas.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "Para tributos estaduais, o patamar da insignificância é o mesmo fixado pela União para dispensar suas execuções fiscais.",
  "gabarito": false,
  "comentario": "Errado. Para o STJ, nos tributos estaduais e municipais é preciso norma do próprio ente fixando o valor; o parâmetro federal não se estende automaticamente.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A teoria agnóstica da pena sustenta que a pena não cumpre as funções declaradas de retribuição e prevenção.",
  "gabarito": true,
  "comentario": "Certo. Para essa corrente, associada a Zaffaroni, a pena tem apenas a função real de neutralizar o condenado.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O direito penal do inimigo caracteriza-se pela antecipação da punição a atos preparatórios e pela redução de garantias processuais.",
  "gabarito": true,
  "comentario": "Certo. São traços típicos da proposta de Jakobs, ao lado de penas desproporcionalmente altas.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-aplicacao", [
 {
  "tipo": "ce",
  "enunciado": "A revogação do aumento de pena pelo emprego de arma branca no roubo, pela Lei 13.654/2018, configurou novatio legis in mellius, que retroage.",
  "gabarito": true,
  "comentario": "Certo. A majorante só voltou com a Lei 13.964/2019 (art. 157, § 2º, VII), aplicável a fatos posteriores.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Os familiares do agente diplomático que com ele vivam também gozam de imunidade de jurisdição penal.",
  "gabarito": true,
  "comentario": "Certo. Art. 37 da Convenção de Viena sobre Relações Diplomáticas.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 }
]);
  LIVRO("penal-fato-tipico", [
 {
  "tipo": "ce",
  "enunciado": "Há tipicidade indireta quando a adequação do fato ao tipo depende de norma de extensão, como a tentativa ou a participação.",
  "gabarito": true,
  "comentario": "Certo. Ex.: art. 14, II, e art. 29 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão MPE-PR · Promotor de Justiça · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O crime omissivo impróprio dispensa a ocorrência de resultado naturalístico.",
  "gabarito": false,
  "comentario": "Errado. No omissivo impróprio o agente responde pelo resultado que tinha o dever de evitar (art. 13, § 2º, do CP); é o omissivo próprio que se consuma com a simples omissão.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-dolo-culpa", [
 {
  "tipo": "ce",
  "enunciado": "No direito penal admite-se a compensação de culpas, de modo que a culpa da vítima exclui a do agente.",
  "gabarito": false,
  "comentario": "Errado. Não há compensação de culpas. Só a culpa exclusiva da vítima afasta a responsabilidade do agente.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-iter", [
 {
  "tipo": "ce",
  "enunciado": "Na desistência voluntária, o agente responde apenas pelos atos já praticados.",
  "gabarito": true,
  "comentario": "Certo. Art. 15 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A falta grave tentada é punida com a sanção correspondente à falta consumada.",
  "gabarito": true,
  "comentario": "Certo. Art. 49, parágrafo único, da LEP. Já a tentativa de contravenção não é punível (art. 4º da LCP).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("penal-ilicitude", [
 {
  "tipo": "ce",
  "enunciado": "Admite-se legítima defesa real recíproca.",
  "gabarito": false,
  "comentario": "Errado. Quem reage legitimamente não pratica agressão injusta, logo não cabe legítima defesa contra legítima defesa real.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "A obediência hierárquica a ordem não manifestamente ilegal é causa de exclusão da ilicitude.",
  "gabarito": false,
  "comentario": "Errado. Ela exclui a culpabilidade, por inexigibilidade de conduta diversa (art. 22 do CP).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-culpabilidade", [
 {
  "tipo": "ce",
  "enunciado": "O desconhecimento da lei é inescusável, mas pode funcionar como circunstância atenuante.",
  "gabarito": true,
  "comentario": "Certo. Arts. 21 e 65, II, do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O CP adota a teoria diferenciadora do estado de necessidade.",
  "gabarito": false,
  "comentario": "Errado. O CP adota a teoria unitária: o estado de necessidade é sempre justificante (art. 24).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 }
]);
  LIVRO("penal-dosimetria", [
 {
  "tipo": "ce",
  "enunciado": "Afastada uma circunstância judicial negativa em recurso exclusivo da defesa, o tribunal deve reduzir proporcionalmente a pena-base.",
  "gabarito": true,
  "comentario": "Certo. Entendimento da Terceira Seção do STJ, para evitar reformatio in pejus indireta.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Havendo duas qualificadoras no homicídio, a segunda pode ser usada como agravante, se tiver correspondência nos arts. 61 e 62 do CP.",
  "gabarito": true,
  "comentario": "Certo. Sem essa correspondência, é valorada como circunstância judicial do art. 59.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("penal-concurso-crimes", [
 {
  "tipo": "ce",
  "enunciado": "No concurso de crimes, as penas de multa são aplicadas distinta e integralmente.",
  "gabarito": true,
  "comentario": "Certo. Art. 72 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "No crime continuado comum, o aumento de pena pode chegar ao triplo.",
  "gabarito": false,
  "comentario": "Errado. No continuado comum o aumento é de 1/6 a 2/3. O aumento até o triplo é do continuado específico (art. 71, parágrafo único).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-penas", [
 {
  "tipo": "ce",
  "enunciado": "O reincidente condenado a pena de até quatro anos pode iniciar no regime semiaberto, se favoráveis as circunstâncias judiciais.",
  "gabarito": true,
  "comentario": "Certo. Súmula 269 do STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O juiz pode fixar prestação de serviços à comunidade como condição especial do regime aberto.",
  "gabarito": false,
  "comentario": "Errado. Súmula 493 do STJ: é inadmissível fixar pena substitutiva como condição especial do regime aberto.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-prd-multa", [
 {
  "tipo": "ce",
  "enunciado": "Nos crimes culposos, a pena privativa de liberdade pode ser substituída por restritiva de direitos qualquer que seja a pena aplicada.",
  "gabarito": true,
  "comentario": "Certo. Art. 44, I, do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-sursis-lc", [
 {
  "tipo": "ce",
  "enunciado": "O livramento condicional exige não cometimento de falta grave nos últimos 12 meses.",
  "gabarito": true,
  "comentario": "Certo. Art. 83, III, b, do CP, com redação da Lei 13.964/2019.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "Se até o término do período de prova o livramento não for revogado, considera-se extinta a pena.",
  "gabarito": true,
  "comentario": "Certo. Art. 90 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O condenado por associação para o tráfico pode obter livramento condicional após cumprir um terço da pena.",
  "gabarito": false,
  "comentario": "Errado. O art. 44, parágrafo único, da Lei 11.343/2006 exige dois terços, conforme o STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-acao", [
 {
  "tipo": "ce",
  "enunciado": "No crime contra a honra de servidor em razão das funções, a legitimidade é concorrente entre o ofendido e o Ministério Público.",
  "gabarito": true,
  "comentario": "Certo. Súmula 714 do STF: queixa do ofendido ou ação pública condicionada à representação.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "A imunidade relativa do art. 182 do CP aplica-se ainda que a vítima tenha 60 anos ou mais.",
  "gabarito": false,
  "comentario": "Errado. O art. 183, III, afasta as imunidades quando a vítima é pessoa com idade igual ou superior a 60 anos.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-punibilidade", [
 {
  "tipo": "ce",
  "enunciado": "No crime continuado, a prescrição regula-se pela pena imposta na sentença, sem o acréscimo da continuação.",
  "gabarito": true,
  "comentario": "Certo. Súmula 497 do STF e art. 119 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O indulto extingue os efeitos primários e secundários da condenação.",
  "gabarito": false,
  "comentario": "Errado. Súmula 631 do STJ: o indulto extingue só os efeitos primários; os secundários, penais ou extrapenais, permanecem.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "A instauração de incidente de insanidade mental suspende o prazo prescricional.",
  "gabarito": false,
  "comentario": "Errado. O incidente suspende o processo, mas não a prescrição. São causas suspensivas, por exemplo, as do art. 116 do CP e do art. 366 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 }
]);
  LIVRO("penal-pessoa", [
 {
  "tipo": "ce",
  "enunciado": "O induzimento ao suicídio é punível ainda que a vítima não sofra lesão.",
  "gabarito": true,
  "comentario": "Certo. Desde a Lei 13.968/2019, o art. 122 pune a conduta mesmo sem resultado; lesão grave ou morte qualificam o crime.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A retratação do querelado antes da sentença isenta de pena na calúnia e na difamação, mas não na injúria.",
  "gabarito": true,
  "comentario": "Certo. Art. 143 do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("penal-patrimonio", [
 {
  "tipo": "ce",
  "enunciado": "Há latrocínio consumado quando o homicídio se consuma, ainda que não se realize a subtração.",
  "gabarito": true,
  "comentario": "Certo. Súmula 610 do STF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O roubo se consuma com a inversão da posse, dispensada a posse mansa e pacífica.",
  "gabarito": true,
  "comentario": "Certo. Súmula 582 do STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("penal-adm", [
 {
  "tipo": "ce",
  "enunciado": "A pena dos crimes funcionais é aumentada da terça parte quando o autor ocupa cargo em comissão ou função de direção.",
  "gabarito": true,
  "comentario": "Certo. Art. 327, § 2º, do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O particular que cede à exigência do funcionário na concussão comete corrupção ativa.",
  "gabarito": false,
  "comentario": "Errado. Na concussão, o particular é vítima. A corrupção ativa pressupõe oferecimento ou promessa espontânea.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Defender na mesma causa, simultânea ou sucessivamente, partes contrárias configura o crime de patrocínio simultâneo ou tergiversação.",
  "gabarito": true,
  "comentario": "Certo. Art. 355, parágrafo único, do CP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("pp-principios", [
 {
  "tipo": "ce",
  "enunciado": "A Constituição veda a criação de juízo ou tribunal de exceção.",
  "gabarito": true,
  "comentario": "Certo. Art. 5º, XXXVII, da CF, expressão do juiz natural.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("pp-inquerito", [
 {
  "tipo": "ce",
  "enunciado": "O defensor tem direito de acesso às diligências em andamento no inquérito, ainda que dependam de sigilo.",
  "gabarito": false,
  "comentario": "Errado. A SV 14 garante acesso apenas aos elementos já documentados.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A autoridade policial pode mandar arquivar autos de inquérito quando não houver justa causa.",
  "gabarito": false,
  "comentario": "Errado. Art. 17 do CPP: a autoridade policial não pode mandar arquivar autos de inquérito.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O advogado pode examinar autos de investigação, mesmo sem procuração, salvo quando sujeitos a sigilo.",
  "gabarito": true,
  "comentario": "Certo. Art. 7º, XIV, do Estatuto da OAB; havendo sigilo, exige-se procuração (§ 10).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "Não se pode opor suspeição às autoridades policiais nos atos do inquérito, mas elas devem declarar-se suspeitas quando houver motivo legal.",
  "gabarito": true,
  "comentario": "Certo. Art. 107 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-acao", [
 {
  "tipo": "ce",
  "enunciado": "Na ação penal privada subsidiária, o Ministério Público pode repudiar a queixa e oferecer denúncia substitutiva.",
  "gabarito": true,
  "comentario": "Certo. Art. 29 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-anpp", [
 {
  "tipo": "ce",
  "enunciado": "Se o juiz considerar inadequadas as condições do ANPP, pode reformulá-las diretamente na homologação.",
  "gabarito": false,
  "comentario": "Errado. O juiz devolve os autos ao MP para que reformule a proposta (art. 28-A, § 5º, do CPP).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "Ter sido beneficiado com ANPP, transação ou suspensão condicional do processo nos cinco anos anteriores impede novo acordo.",
  "gabarito": true,
  "comentario": "Certo. Art. 28-A, § 2º, III, do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("pp-competencia", [
 {
  "tipo": "ce",
  "enunciado": "Compete à Justiça Estadual julgar crimes contra o Banco do Brasil, sociedade de economia mista.",
  "gabarito": true,
  "comentario": "Certo. Súmula 42 do STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "No estelionato praticado mediante transferência bancária, a competência é do lugar da vítima.",
  "gabarito": true,
  "comentario": "Certo. Art. 70, § 4º, do CPP (Lei 14.155/2021); havendo várias vítimas, firma-se pela prevenção.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "No uso de documento falso, a competência é fixada pelo órgão expedidor do documento.",
  "gabarito": false,
  "comentario": "Errado. Súmula 546 do STJ: define-se pela entidade ou órgão a quem o documento foi apresentado.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "Nos crimes conexos de competência federal e estadual, prevalece a Justiça Federal, não se aplicando a regra da pena mais grave.",
  "gabarito": true,
  "comentario": "Certo. Súmula 122 do STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "Não sendo conhecido o lugar da infração, a competência regula-se pelo domicílio ou residência do réu.",
  "gabarito": true,
  "comentario": "Certo. Art. 72 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão MPE-PR · Promotor de Justiça · 2019"
 }
]);
  LIVRO("pp-provas", [
 {
  "tipo": "ce",
  "enunciado": "Cabe à acusação provar a voluntariedade do consentimento do morador para o ingresso policial no domicílio.",
  "gabarito": true,
  "comentario": "Certo. Entendimento do STJ, que recomenda registro escrito e audiovisual.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "É lícita a prova obtida por policial que acessa as mensagens de WhatsApp do celular apreendido, sem autorização judicial.",
  "gabarito": false,
  "comentario": "Errado. O STJ considera ilícita essa prova.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão MPE-SP · Promotor de Justiça · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "Tem prioridade o exame de corpo de delito em crime de violência doméstica contra a mulher.",
  "gabarito": true,
  "comentario": "Certo. Art. 158, parágrafo único, I, do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "Nenhuma medida cautelar real ou pessoal pode ser decretada com fundamento apenas nas declarações do colaborador.",
  "gabarito": true,
  "comentario": "Certo. Art. 4º, § 16, I, da Lei 12.850/2013.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "No julgamento da apelação, o tribunal pode proceder a novo interrogatório do acusado.",
  "gabarito": true,
  "comentario": "Certo. Art. 616 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("pp-prisoes", [
 {
  "tipo": "ce",
  "enunciado": "Sendo a infração inafiançável, a falta de exibição do mandado não impede a prisão.",
  "gabarito": true,
  "comentario": "Certo. Art. 287 do CPP; o preso é imediatamente apresentado ao juiz.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A audiência de custódia é exigida apenas na prisão em flagrante.",
  "gabarito": false,
  "comentario": "Errado. O STF estendeu a audiência de custódia a todas as modalidades de prisão.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "A fiança pode ser cumulada com outras medidas cautelares.",
  "gabarito": true,
  "comentario": "Certo. Art. 319, § 4º, do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "A prisão preventiva da gestante será substituída por domiciliar, desde que o crime não tenha sido cometido com violência ou grave ameaça nem contra seu filho ou dependente.",
  "gabarito": true,
  "comentario": "Certo. Art. 318-A do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-procedimentos", [
 {
  "tipo": "ce",
  "enunciado": "A pronúncia pode fundar-se exclusivamente em elementos do inquérito policial.",
  "gabarito": false,
  "comentario": "Errado. O STJ não admite pronúncia baseada apenas em elementos informativos não confirmados em juízo.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "No Júri, a inimputabilidade só gera absolvição sumária se for a única tese defensiva.",
  "gabarito": true,
  "comentario": "Certo. Art. 415, parágrafo único, do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "Na pronúncia, o juiz deve reconhecer as causas de diminuição de pena alegadas pela defesa.",
  "gabarito": false,
  "comentario": "Errado. A pronúncia indica qualificadoras e causas de aumento; as de diminuição ficam para o Conselho de Sentença (art. 413, § 1º).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "O desaforamento pode ser determinado em razão de comprovado excesso de serviço.",
  "gabarito": true,
  "comentario": "Certo. Art. 428 do CPP.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-RJ · Juiz de Direito · 2019"
 }
]);
  LIVRO("pp-nulidades", [
 {
  "tipo": "ce",
  "enunciado": "A falta de defesa é nulidade absoluta, mas a deficiência só anula o processo se houver prejuízo para o réu.",
  "gabarito": true,
  "comentario": "Certo. Súmula 523 do STF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "tipo": "ce",
  "enunciado": "A incompetência do juízo anula todos os atos do processo, inclusive os instrutórios.",
  "gabarito": false,
  "comentario": "Errado. Anula apenas os atos decisórios (art. 567 do CPP).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão MPE-SP · Promotor de Justiça · 2019"
 }
]);
  LIVRO("pp-recursos", [
 {
  "tipo": "ce",
  "enunciado": "O efeito devolutivo da apelação contra decisões do Júri é adstrito aos fundamentos da interposição.",
  "gabarito": true,
  "comentario": "Certo. Súmula 713 do STF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "Julgada procedente a revisão criminal, o tribunal pode agravar a pena imposta pela decisão revista.",
  "gabarito": false,
  "comentario": "Errado. O art. 626, parágrafo único, do CPP veda o agravamento.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "O voto vencido integra o acórdão, inclusive para fins de prequestionamento.",
  "gabarito": true,
  "comentario": "Certo. Art. 941, § 3º, do CPC, aplicado também ao processo penal.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · TJ-SP · Juiz de Direito · 2021"
 }
]);
  LIVRO("constitucional-1", [
 {
  "tipo": "ce",
  "enunciado": "O STF reconheceu um direito ao esquecimento que impede a divulgação de fatos verídicos pelo simples decurso do tempo.",
  "gabarito": false,
  "comentario": "Errado. No Tema 786, o STF declarou essa ideia incompatível com a Constituição; abusos são analisados caso a caso.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A entrada em domicílio sem consentimento, fora das hipóteses de flagrante, desastre ou socorro, depende de ordem judicial e só pode ocorrer durante o dia.",
  "gabarito": true,
  "comentario": "Certo. Art. 5º, XI, da CF, que consagra a reserva de jurisdição.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O silêncio do acusado pode ser interpretado em prejuízo da defesa.",
  "gabarito": false,
  "comentario": "Errado. O silêncio não importa confissão nem pode ser valorado contra o réu (art. 186, parágrafo único, do CPP).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O STF declarou constitucional a política de cotas raciais em universidades públicas.",
  "gabarito": true,
  "comentario": "Certo. ADPF 186, como ação afirmativa transitória e proporcional.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O STF reconheceu o estado de coisas inconstitucional no sistema prisional brasileiro.",
  "gabarito": true,
  "comentario": "Certo. ADPF 347.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 }
]);
  LIVRO("constitucional-2", [
 {
  "tipo": "ce",
  "enunciado": "Compete ao Município fixar o horário de funcionamento de estabelecimento comercial.",
  "gabarito": true,
  "comentario": "Certo. Súmula Vinculante 38.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Os Estados podem, mediante lei ordinária, instituir regiões metropolitanas.",
  "gabarito": false,
  "comentario": "Errado. Exige-se lei complementar estadual (art. 25, § 3º, da CF).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "É vedado aos militares estaduais o direito de greve e a sindicalização.",
  "gabarito": true,
  "comentario": "Certo. Art. 142, § 3º, IV, aplicável aos militares dos Estados pelo art. 42, § 1º, da CF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("constitucional-3", [
 {
  "tipo": "ce",
  "enunciado": "A Constituição não pode ser emendada na vigência de estado de defesa.",
  "gabarito": true,
  "comentario": "Certo. Art. 60, § 1º, da CF, que também menciona intervenção federal e estado de sítio.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A proposta de emenda constitucional é aprovada se obtiver, em dois turnos, dois terços dos votos em cada Casa.",
  "gabarito": false,
  "comentario": "Errado. O quórum é de três quintos (art. 60, § 2º, da CF).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "As leis sobre matéria tributária federal são de iniciativa privativa do Presidente da República.",
  "gabarito": false,
  "comentario": "Errado. A iniciativa em matéria tributária é concorrente; o art. 61, § 1º, II, b, refere-se só aos Territórios.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Os Estados podem prever na Constituição Estadual a edição de medidas provisórias pelo governador.",
  "gabarito": true,
  "comentario": "Certo. O STF admite, desde que observado o modelo federal.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Compete exclusivamente ao Congresso Nacional apreciar os atos de concessão e renovação de concessão de emissoras de rádio e televisão.",
  "gabarito": true,
  "comentario": "Certo. Art. 49, XII, da CF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 }
]);
  LIVRO("constitucional-4", [
 {
  "tipo": "ce",
  "enunciado": "Lei municipal pode ser impugnada perante o STF por ação direta de inconstitucionalidade.",
  "gabarito": false,
  "comentario": "Errado. A ADI não alcança lei municipal (art. 102, I, a); a via no STF é a ADPF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Viola a cláusula de reserva de plenário a decisão de órgão fracionário que afasta a incidência de lei sem declarar expressamente sua inconstitucionalidade.",
  "gabarito": true,
  "comentario": "Certo. Súmula Vinculante 10.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · MP-CE · Promotor de Justiça · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "A Lei 9.882/1999 admite a modulação dos efeitos da decisão proferida em ADPF.",
  "gabarito": true,
  "comentario": "Certo. Art. 11 da Lei 9.882/1999.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "Na ADO, declarada a omissão de órgão administrativo, a Constituição fixa prazo de trinta dias para que a supra.",
  "gabarito": true,
  "comentario": "Certo. Art. 103, § 2º, da CF.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O STF não admite a fungibilidade entre as ações de controle concentrado.",
  "gabarito": false,
  "comentario": "Errado. O STF admite, por exemplo, receber ADPF como ADI quando presentes os requisitos desta.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 }
]);
  LIVRO("administrativo-1", [
 {
  "tipo": "ce",
  "enunciado": "É legítima a publicação, em sítio oficial, dos nomes dos servidores e dos valores de seus vencimentos.",
  "gabarito": true,
  "comentario": "Certo. Tema 483 do STF (ARE 652.777).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Os princípios da Administração Pública restringem-se aos enumerados no caput do art. 37 da CF.",
  "gabarito": false,
  "comentario": "Errado. O rol não é taxativo; há outros princípios expressos e implícitos, como razoabilidade e segurança jurídica.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 }
]);
  LIVRO("administrativo-2", [
 {
  "tipo": "ce",
  "enunciado": "Pela teoria dos motivos determinantes, o motivo declarado vincula a validade do ato, ainda que a lei não exigisse motivação.",
  "gabarito": true,
  "comentario": "Certo. Provado falso o motivo, o ato pode ser anulado.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FUMARC · PC-MG · Delegado de Polícia · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O direito da Administração de anular atos favoráveis aos destinatários decai em dez anos, salvo má-fé.",
  "gabarito": false,
  "comentario": "Errado. O prazo é de cinco anos (art. 54 da Lei 9.784/1999).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 }
]);
  LIVRO("administrativo-3", [
 {
  "tipo": "ce",
  "enunciado": "É inexigível a licitação para objetos contratados por meio de credenciamento.",
  "gabarito": true,
  "comentario": "Certo. Art. 74, IV, da Lei 14.133/2021.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A Lei 14.133/2021 extinguiu o leilão como modalidade de licitação.",
  "gabarito": false,
  "comentario": "Errado. O leilão permanece (art. 28, IV). Foram extintos a tomada de preços e o convite.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A alienação do controle acionário de empresa estatal exige autorização legislativa e licitação.",
  "gabarito": true,
  "comentario": "Certo. ADI 5624; a exigência não se estende à venda de subsidiárias.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Na inexigibilidade de licitação há inviabilidade de competição.",
  "gabarito": true,
  "comentario": "Certo. Na dispensa, a competição é possível, mas a lei autoriza a contratação direta.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 }
]);
  LIVRO("administrativo-4", [
 {
  "tipo": "ce",
  "enunciado": "Pela Lei 14.133/2021, a declaração de nulidade do contrato pode ter eficácia apenas em momento futuro, para viabilizar nova contratação.",
  "gabarito": true,
  "comentario": "Certo. Art. 148, § 2º.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O inadimplemento contratual não pode ser submetido à arbitragem nos contratos administrativos.",
  "gabarito": false,
  "comentario": "Errado. É matéria arbitrável (art. 151, parágrafo único, da Lei 14.133/2021).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("administrativo-5", [
 {
  "tipo": "ce",
  "enunciado": "Após a Lei 14.230/2021, a improbidade exige dolo, não bastando a voluntariedade do agente.",
  "gabarito": true,
  "comentario": "Certo. Art. 1º, §§ 2º e 3º, da Lei 8.429/1992.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O prazo prescricional da ação de improbidade passou a ser de oito anos.",
  "gabarito": true,
  "comentario": "Certo. Art. 23 da Lei 8.429/1992, com redação da Lei 14.230/2021.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 }
]);
  LIVRO("administrativo-6", [
 {
  "tipo": "ce",
  "enunciado": "Segundo a doutrina adotada pelo STF no Tema 592, a omissão específica do Estado gera responsabilidade objetiva.",
  "gabarito": true,
  "comentario": "Certo. Na omissão genérica, exige-se a culpa do serviço.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("civil-2", [
 {
  "tipo": "ce",
  "enunciado": "Ninguém pode ser constrangido a submeter-se, com risco de vida, a tratamento médico ou intervenção cirúrgica.",
  "gabarito": true,
  "comentario": "Certo. Art. 15 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A existência legal da pessoa jurídica de direito privado começa com o início de suas atividades.",
  "gabarito": false,
  "comentario": "Errado. Começa com a inscrição do ato constitutivo no registro (art. 45 do CC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Os bens naturalmente divisíveis podem tornar-se indivisíveis por vontade das partes.",
  "gabarito": true,
  "comentario": "Certo. Art. 88 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 }
]);
  LIVRO("civil-3", [
 {
  "tipo": "ce",
  "enunciado": "Na simulação relativa, o negócio simulado é nulo, mas subsiste o dissimulado, se válido na substância e na forma.",
  "gabarito": true,
  "comentario": "Certo. Art. 167 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 }
]);
  LIVRO("civil-4", [
 {
  "tipo": "ce",
  "enunciado": "Na venda ad mensuram, o prazo para pedir a restituição do valor pago a mais é decadencial de um ano.",
  "gabarito": true,
  "comentario": "Certo. Art. 501 do CC, segundo o STJ.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · 2022"
 }
]);
  LIVRO("civil-5", [
 {
  "tipo": "ce",
  "enunciado": "A entrega do título ao devedor firma a presunção de pagamento.",
  "gabarito": true,
  "comentario": "Certo. Art. 324 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · PC-RJ · Delegado de Polícia · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A solidariedade presume-se no silêncio do contrato.",
  "gabarito": false,
  "comentario": "Errado. A solidariedade não se presume; resulta da lei ou da vontade das partes (art. 265 do CC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "O pagamento feito de boa-fé ao credor putativo é válido, ainda que se prove depois que ele não era credor.",
  "gabarito": true,
  "comentario": "Certo. Art. 309 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "O terceiro não interessado que paga a dívida em seu próprio nome sub-roga-se nos direitos do credor.",
  "gabarito": false,
  "comentario": "Errado. Tem direito ao reembolso, mas não se sub-roga (art. 305 do CC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "Nas obrigações provenientes de ato ilícito, o devedor está em mora desde que o praticou.",
  "gabarito": true,
  "comentario": "Certo. Art. 398 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("civil-6", [
 {
  "tipo": "ce",
  "enunciado": "O comodatário em mora deve pagar, até restituir a coisa, o aluguel arbitrado pelo comodante.",
  "gabarito": true,
  "comentario": "Certo. Art. 582 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Na compra e venda, o preço pode ser deixado ao arbítrio de terceiro designado pelas partes.",
  "gabarito": true,
  "comentario": "Certo. Art. 485 do CC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "Na venda ad corpus, o comprador pode exigir o complemento da área se a diferença superar um vigésimo.",
  "gabarito": false,
  "comentario": "Errado. Na venda ad corpus não há complemento de área (art. 500, § 3º, do CC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 }
]);
  LIVRO("processo-civil-1", [
 {
  "tipo": "ce",
  "enunciado": "A distinção (distinguishing) pode ser feita por qualquer órgão jurisdicional.",
  "gabarito": true,
  "comentario": "Certo. Art. 489, § 1º, VI, do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Cebraspe · MP-CE · Promotor de Justiça · 2020"
 }
]);
  LIVRO("processo-civil-2", [
 {
  "tipo": "ce",
  "enunciado": "A ação possessória imobiliária deve ser proposta no foro de situação da coisa, cujo juízo tem competência absoluta.",
  "gabarito": true,
  "comentario": "Certo. Art. 47, § 2º, do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "O registro ou a distribuição da petição inicial torna prevento o juízo.",
  "gabarito": true,
  "comentario": "Certo. Art. 59 do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "No Juizado Especial Cível, a incompetência territorial leva à extinção do processo sem resolução do mérito.",
  "gabarito": true,
  "comentario": "Certo. Art. 51, III, da Lei 9.099/1995.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 }
]);
  LIVRO("processo-civil-3", [
 {
  "tipo": "ce",
  "enunciado": "A tutela da evidência é cabível no pedido reipersecutório fundado em prova documental do contrato de depósito.",
  "gabarito": true,
  "comentario": "Certo. Art. 311, III, do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "tipo": "ce",
  "enunciado": "A tutela de urgência antecipada só pode ser concedida após justificação prévia.",
  "gabarito": false,
  "comentario": "Errado. Pode ser concedida liminarmente ou após justificação (art. 300, § 2º, do CPC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("processo-civil-4", [
 {
  "tipo": "ce",
  "enunciado": "O juiz pode determinar de ofício as provas necessárias ao julgamento do mérito.",
  "gabarito": true,
  "comentario": "Certo. Art. 370 do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "A reconvenção depende da apresentação de contestação.",
  "gabarito": false,
  "comentario": "Errado. O réu pode reconvir independentemente de contestar (art. 343, § 6º, do CPC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "Nas prestações sucessivas, as parcelas vincendas consideram-se incluídas no pedido, independentemente de declaração expressa.",
  "gabarito": true,
  "comentario": "Certo. Art. 323 do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "tipo": "ce",
  "enunciado": "A interrupção da prescrição pelo despacho que ordena a citação retroage à data da propositura da ação.",
  "gabarito": true,
  "comentario": "Certo. Art. 240, § 1º, do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
  LIVRO("processo-civil-5", [
 {
  "tipo": "ce",
  "enunciado": "A decisão que julga parcialmente o mérito de forma antecipada é impugnável por agravo de instrumento.",
  "gabarito": true,
  "comentario": "Certo. Art. 356, § 5º, do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Nos processos em autos eletrônicos, os litisconsortes com procuradores diferentes têm prazo em dobro.",
  "gabarito": false,
  "comentario": "Errado. O prazo em dobro não se aplica a autos eletrônicos (art. 229, § 2º, do CPC).",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "tipo": "ce",
  "enunciado": "Indeferida a petição inicial e interposta apelação, o juiz pode retratar-se em cinco dias.",
  "gabarito": true,
  "comentario": "Certo. Art. 331 do CPC.",
  "banca": "Aprovadex",
  "fonte": "Flashcard Aprovadex, a partir de questão FCC · TJ-MS · Juiz de Direito · 2020"
 }
]);
})();
