// Questões de concursos de Direito Tributário (provas de 2017 a 2022), selecionadas do repositório de materiais.
// Os enunciados, as alternativas e os gabaritos reproduzem as provas oficiais, que são atos oficiais (art. 8º, IV, da Lei 9.610/1998).
// Os comentários são do Aprovadex, atualizados com a EC 132/2023 e as LCs 214/2025, 225/2026 e 227/2026 quando a mudança importa.
// Tudo é acrescentado ao final de cada tópico, sem alterar a numeração das questões existentes.
(function () {
  function EXAME(topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "me" }, q)));
  }
  EXAME("tributario-1", [
 {
  "enunciado": "A respeito das contribuições em matéria tributária, é correto afirmar que",
  "alternativas": [
   "os municípios não têm competência para a cobrança de tributos na forma de contribuições de qualquer natureza, que competem exclusivamente à União.",
   "as contribuições sociais incidirão também sobre a importação de produtos estrangeiros ou serviços.",
   "as contribuições de intervenção no domínio econômico não poderão ter alíquota específica, isto é, tendo por base a unidade de medida adotada para cobrança.",
   "as contribuições para custeio do regime próprio de previdência social não se submetem à chamada anterioridade nonagesimal.",
   "a instituição de contribuições se dá exclusivamente por meio de lei complementar do ente instituidor."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. As contribuições sociais e as CIDEs incidem também sobre a importação de produtos e serviços (CF, art. 149, § 2º, II). As demais estão erradas: Municípios cobram contribuição de melhoria, contribuição previdenciária dos próprios servidores e a contribuição de iluminação pública (arts. 145, III, 149, § 1º, e 149-A); a CIDE admite alíquota específica, por unidade de medida (art. 149, § 2º, III, b); a contribuição do regime próprio respeita a noventena; e só as contribuições residuais da seguridade (art. 195, § 4º) exigem lei complementar.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "O estado de Goiás instituiu, por lei ordinária, um departamento de fiscalização de postos de gasolina com objetivo de aferir permanentemente as condições de segurança e vigilância de tais locais, estabelecendo um licenciamento especial e anual para o funcionamento de tais estabelecimentos e instituindo uma taxa anual de R$ 1.000 a ser paga pelos empresários, relacionada a tal atividade estatal. A respeito dessa situação hipotética, assinale a opção correta.",
  "alternativas": [
   "A instituição do departamento de fiscalização de postos de gasolina como órgão competente com funcionamento regular é suficiente para caracterizar o exercício efetivo do poder de polícia.",
   "É desnecessária, para justificar a cobrança de taxa, a criação de órgão específico para o desempenho das atividades de fiscalização de postos de gasolina, por se tratar de competências inerentes às autoridades de segurança pública.",
   "Para observar o princípio da capacidade contributiva, a taxa deveria ter correspondência com o valor venal do imóvel a ser fiscalizado, sendo inconstitucional a cobrança de valor fixo por estabelecimento.",
   "A taxa em questão é inconstitucional, já que a segurança pública é um dever do Estado, constituindo um serviço indivisível, a ser mantido apenas por impostos, o que torna incabível a cobrança de taxa.",
   "Por ter caráter contraprestacional, a taxa só será devida caso o departamento de fiscalização de postos de gasolina faça visitas periódicas aos estabelecimentos, certificando-se do cumprimento das normas de segurança e vigilância de tais locais, de acordo com a legislação."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Para o STF (RE 588.322, Tema 217), a existência de órgão estruturado e em funcionamento para fiscalizar já demonstra o exercício efetivo do poder de polícia, sem necessidade de provar visitas a cada estabelecimento (por isso a E erra). A fiscalização de postos não é segurança pública indivisível (D), e a taxa não se mede pelo valor venal do imóvel (C), mas pelo custo da atividade estatal.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-GO · Delegado de Polícia · 2017"
 },
 {
  "enunciado": "José recebeu carnê de pagamento de contribuição de melhoria do Município Alfa referente à obra pública municipal que valorizou seu imóvel rural. Verificou que, no carnê, havia também a discriminação de pequeno valor de cobrança de taxa relativa ao custo de expedição do carnê, nos termos de nova lei municipal criadora dessa taxa. A respeito desse cenário e à luz do entendimento dominante do Supremo Tribunal Federal, é correto afirmar que:",
  "alternativas": [
   "a expedição de carnê de pagamento de tal tributo não pode ser remunerada por taxa;",
   "a expedição de carnê de pagamento de tal tributo pode ser remunerada por taxa, em razão de configurar serviço público específico e divisível;",
   "a expedição de carnê de pagamento de tal tributo pode ser remunerada por taxa, em razão de configurar exercício do poder de polícia;",
   "o Município Alfa não detém competência tributária para instituir tal contribuição de melhoria;",
   "o Município Alfa não pode instituir tal contribuição de melhoria referente a imóvel localizado em área rural."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Emitir carnê é atividade-meio da própria Administração, feita no interesse do Fisco: não é serviço público específico e divisível prestado ao contribuinte nem exercício de poder de polícia. O STF julgou inconstitucional taxa de expedição de guias (RE 789.218, Tema 721). O Município pode cobrar contribuição de melhoria de obra sua, e a lei não exclui imóveis rurais.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "No que diz respeito a taxas, é correto afirmar:",
  "alternativas": [
   "a simples disponibilização dos serviços, ainda que não de natureza compulsória, admite exigir a taxa de serviço.",
   "o simples exercício do poder de polícia não enseja a cobrança da taxa de polícia, mas sim o desempenho efetivo da atividade dirigida ao administrado. Assim, por exemplo, não é jurídico cobrar taxa de fiscalização se a pessoa política não mantém órgão fiscalizatório ou não desenvolve tal atividade.",
   "o caráter retributivo das taxas também está presente quando fixada e cobrada antecipadamente à disponibilização do serviço, como forma para sua viabilização.",
   "o princípio da capacidade contributiva também é de aplicação obrigatória na instituição das taxas."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A taxa de polícia exige exercício efetivo do poder de polícia; a jurisprudência aceita como prova a existência de órgão fiscalizador estruturado e atuante. Sem órgão e sem atividade, não há taxa. A cobrança pela utilização potencial vale só para serviços de uso compulsório (CTN, art. 79, I, b), a prestação do serviço tem de ser efetiva, e a capacidade contributiva é diretriz própria dos impostos, não regra obrigatória das taxas.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Conforme a CF, as contribuições de intervenção no domínio econômico",
  "alternativas": [
   "são de competência exclusiva da União.",
   "podem incidir sobre as receitas decorrentes de exportação.",
   "não podem incidir sobre a importação de serviços.",
   "devem ter alíquota somente ad valorem.",
   "podem instituir tratamento desigual entre contribuintes exclusivamente em razão de ocupação profissional."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. CIDE é de competência exclusiva da União (CF, art. 149). Ela não incide sobre receitas de exportação (art. 149, § 2º, I), incide sobre a importação de produtos e serviços (inciso II), pode ter alíquota ad valorem ou específica (inciso III) e se submete à isonomia, que proíbe distinção por ocupação profissional (art. 150, II).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-BA · Juiz de Direito · 2019"
 },
 {
  "enunciado": "O prefeito do Município X pretende instituir uma taxa para custear o serviço de coleta, remoção e destinação do lixo doméstico produzido no Município. A taxa será calculada em função da frequência da realização da coleta, remoção e destinação dos dejetos e da área construída do imóvel ou da testada do terreno. Acerca dessa taxa, é correto afirmar que ela é",
  "alternativas": [
   "ilegal, porque a coleta, remoção e destinação do lixo doméstico não podem ser considerados como serviço público específico e divisível.",
   "ilegal, porque sua base de cálculo utiliza elemento idêntico ao do IPTU, qual seja, a metragem da área construída ou a testada do imóvel.",
   "legal se houver equivalência razoável entre o valor cobrado do contribuinte e o custo individual do serviço que lhe é prestado.",
   "ilegal, porque não possui correspondência precisa com o valor despendido na prestação do serviço.",
   "legal, porque foi instituída em razão do exercício regular de poder de polícia, concernente à atividade da Administração Pública que regula ato de interesse público referente à higiene."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. A coleta de lixo domiciliar é serviço específico e divisível e pode ser custeada por taxa (Súmula Vinculante 19). Usar a área do imóvel como um dos elementos do cálculo é válido, desde que não haja identidade total com a base do IPTU, que é o valor venal (Súmula Vinculante 29). Não se exige correspondência matemática entre o valor e o custo, mas equivalência razoável. Também não é taxa de polícia, e sim de serviço.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "Município X cobra taxa por coleta de lixo urbano, feita por empresa contratada pela Administração municipal. O tributo é calculado sobre o valor, atribuído por lei municipal, da frente para a via pública do imóvel em que se dará a coleta, medida em metros lineares. O tributo é julgado inconstitucional. A taxa não pode ser cobrada porque:",
  "alternativas": [
   "a base de cálculo é semelhante ao valor venal do imóvel, base de cálculo do IPTU.",
   "a base de cálculo não é apropriada para prestação de serviços, prestando-se, somente, para o caso de taxa por exercício de poder de polícia.",
   "o serviço público é prestado por particular contratado, sendo, portanto, caso de cobrança de preço público diretamente pelo contratado.",
   "o serviço é, por natureza, indivisível, tendo em vista a impossibilidade de pesar o lixo no momento da coleta.",
   "a base de cálculo não tem pertinência com o serviço prestado ou posto à disposição."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A base de cálculo da taxa precisa guardar relação com o custo do serviço. A metragem da testada do imóvel nada diz sobre a quantidade de lixo recolhida, por isso a taxa caiu. O fato de o serviço ser executado por empresa contratada não muda a natureza da cobrança (C), e a coleta domiciliar é divisível (D). A testada também não se confunde com o valor venal (A).",
  "banca": "FCC",
  "fonte": "FCC · TJ-SC · Juiz de Direito · 2017"
 },
 {
  "enunciado": "Quando o tributo está relacionado com a descentralização da atividade pública, sendo instituído para o fim de dotar de recursos determinadas entidades, encarregadas pelo Estado de atender necessidades sociais específicas, referido tributo terá por característica a",
  "alternativas": [
   "fiscalidade.",
   "extrafiscalidade.",
   "parafiscalidade.",
   "seletividade.",
   "essencialidade."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Parafiscalidade é a delegação, por lei, da capacidade de arrecadar a uma pessoa distinta do ente que criou o tributo, que fica com o produto para custear suas finalidades. É o caso das anuidades dos conselhos profissionais. Fiscalidade é arrecadar para o próprio ente; extrafiscalidade é usar o tributo para intervir na economia ou na sociedade; seletividade e essencialidade são critérios de graduação de alíquotas.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São José do Rio Preto-SP · Procurador do Município · 2019"
 }
]);
  EXAME("tributario-2", [
 {
  "enunciado": "Art. 150. Sem prejuízo de outras garantias asseguradas ao contribuinte, é vedado à União, aos Estados, ao Distrito Federal e aos Municípios: [...] II – instituir tratamento desigual entre contribuintes que se encontrem em situação equivalente, proibida qualquer distinção em razão de ocupação profissional ou função por eles exercida, independentemente da denominação jurídica dos rendimentos, títulos ou direitos; Brasil. Constituição Federal de 1988. Considerando o princípio da isonomia tributária, previsto no dispositivo constitucional reproduzido anteriormente, assinale a opção correta, acerca da constitucionalidade de dispositivos da Lei estadual n.º 6.017/1996 (Lei do Imposto sobre a Propriedade de Veículos Automotores do Estado do Pará).",
  "alternativas": [
   "É inconstitucional a previsão da citada lei estadual que concede isenção do Imposto sobre a Propriedade de Veículos Automotores aos veículos de propriedade de pessoa com deficiência física, visual ou mental, severa ou profunda, ou de pessoa autista, incluídos os veículos cuja posse é detida em decorrência de contrato mercantil (leasing).",
   "É inconstitucional a previsão da citada lei estadual que concede imunidade do Imposto sobre a Propriedade de Veículos Automotores aos veículos pertencentes às instituições com finalidade filantrópica consideradas de utilidade pública.",
   "É constitucional a previsão da citada lei estadual que concede isenção do Imposto sobre a Propriedade de Veículos Automotores aos veículos de propriedade de entidades que tenham como objetivo o trabalho com pessoas com deficiência física, quando se tratar de veículos adaptados por exigência do órgão de trânsito, mesmo que sua posse seja detida em decorrência de contrato mercantil (leasing).",
   "É constitucional isenção do Imposto sobre a Propriedade de Veículos Automotores aos veículos de propriedade de quilombolas e indígenas, mesmo que sua posse seja detida em decorrência de contrato mercantil (leasing).",
   "É inconstitucional a previsão da citada lei estadual que concede isenção do Imposto sobre a Propriedade de Veículos Automotores aos veículos de propriedade de pessoa com deficiência física, visual ou mental, severa ou profunda, ou de pessoa autista, porque emprega tratamento desigual entre contribuintes."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Isonomia tributária significa tratar igualmente os iguais e desigualmente os desiguais. A isenção de IPVA para veículos adaptados de entidades que atendem pessoas com deficiência persegue finalidade legítima e não ofende o art. 150, II, ainda que o veículo esteja em leasing (o arrendatário costuma ser o contribuinte pela lei estadual). Por isso as alternativas que acusam inconstitucionalidade estão erradas; e imunidade só pode ser criada pela Constituição, não por lei estadual (B).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PGE-PA · Procurador do Estado · 2022"
 },
 {
  "enunciado": "A Lei Complementar n.º 192/2022 define os combustíveis sobre os quais incidirá uma única vez o ICMS. A seguir, estão reproduzidos o art. 9.º e respectivo parágrafo único desse diploma legal. Art. 9.º. As alíquotas da Contribuição para os Programas de Integração Social e de Formação do Patrimônio do Servidor Público (Contribuição para o PIS/Pasep) e da Contribuição para o Financiamento da Seguridade Social (Cofins) de que tratam os incisos II e III do caput do art. 4.º da Lei n.º 9.718, de 27 de novembro de 1998, o art. 2.º da Lei n.º 10.560, de 13 de novembro de 2002, os incisos II, III e IV do caput do art. 23 da Lei n.º 10.865, de 30 de abril de 2004, e os arts. 3.º e 4.º da Lei n.º 11.116, de 18 de maio de 2005, ficam reduzidas a 0 (zero) até 31 de dezembro de 2022, garantida às pessoas jurídicas da cadeia, incluído o adquirente final, a manutenção dos créditos vinculados. Parágrafo único. As alíquotas da Contribuição para os Programas de Integração Social e de Formação do Patrimônio do Servidor Público incidente na Importação de Produtos Estrangeiros ou Serviços (Contribuição para o PIS/Pasep-Importação) e da Contribuição Social para o Financiamento da Seguridade Social devida pelo Importador de Bens Estrangeiros ou Serviços do Exterior (Cofins-Importação) incidentes na importação de óleo diesel e suas correntes, de biodiesel e de gás liquefeito de petróleo, derivado de petróleo e de gás natural, e de querosene de aviação de que tratam o § 8.º do art. 8.º da Lei n.º 10.865, de 30 de abril de 2004, e o art. 7.º da Lei n.º 11.116, de 18 de maio de 2005, ficam reduzidas a 0 (zero) no prazo estabelecido no caput deste artigo. Tendo como referência o princípio da anterioridade, assinale a opção correta, referente ao dispositivo legal apresentado, que impõe aplicação imediata à regra que reduz a zero as alíquotas de contribuições sociais.",
  "alternativas": [
   "A norma não se aplica imediatamente, porque deve observar a anterioridade contributiva estabelecida no § 6.º do art. 195 da Constituição Federal de 1988.",
   "A norma se aplica imediatamente, porque está de acordo com a noventena do § 1.º do art. 150 da Constituição Federal de 1988.",
   "A norma não se aplica imediatamente, porque deve observar a anterioridade plena estabelecida na alínea “b” do inciso III do art. 150 da Constituição Federal de 1988.",
   "A norma não se aplica imediatamente, porque deve observar a anterioridade nonagesimal estabelecida no § 1.º do art. 150 da Constituição Federal de 1988, que exclui a anterioridade anual do ICMS- combustível.",
   "A norma se aplica imediatamente, porque sobre ela não incide a anterioridade, visto que se trata de norma que beneficia o contribuinte."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. As anterioridades anual e nonagesimal protegem o contribuinte contra a instituição ou o aumento de tributo. Norma que reduz alíquota a zero beneficia o contribuinte e pode produzir efeitos imediatamente. Nenhuma das regras de espera do art. 150, III, b e c, ou do art. 195, § 6º, se aplica a redução de carga.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PGE-PA · Procurador do Estado · 2022"
 },
 {
  "enunciado": "O art. 18-A do Código Tributário Nacional, cuja redação foi acrescentada pela Lei Complementar n.º 194/2022, estabelece que “Para fins da incidência do imposto de que trata o inciso II do caput do art. 155 da Constituição Federal, os combustíveis, o gás natural, a energia elétrica, as comunicações e o transporte coletivo são considerados bens e serviços essenciais e indispensáveis, que não podem ser tratados como supérfluos.”. A identificação dos bens e serviços como não supérfluos pela citada lei segue",
  "alternativas": [
   "a capacidade contributiva, implementada pelo subprincípio da proporcionalidade tributária, o qual mantém a mesma alíquota para bases de cálculo diferentes.",
   "a proporcionalidade do tributo, que prevê a aplicação de uma mesma alíquota a bases de cálculo de valores diferentes, evidenciando-se a proporcionalidade tributária.",
   "a seletividade do tributo, que prevê a aplicação de alíquotas menores a bens menos essenciais à sobrevivência humana.",
   "a seletividade do tributo, que prevê a aplicação de alíquotas menores a bens mais essenciais à sobrevivência humana.",
   "a progressividade do tributo, que prevê a aplicação de alíquotas menores em razão de menores bases de cálculo."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Seletividade em função da essencialidade quer dizer alíquotas menores para bens e serviços mais essenciais e maiores para os supérfluos. Ao declarar combustíveis, energia, comunicações e transporte coletivo como essenciais, a LC 194/2022 impediu alíquotas de ICMS acima da alíquota geral. A alternativa C inverte a lógica; proporcionalidade e progressividade são técnicas diferentes.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PGE-PA · Procurador do Estado · 2022"
 },
 {
  "enunciado": "Quanto ao princípio da capacidade contributiva, é possível concluir:",
  "alternativas": [
   "a possibilidade de graduação do tributo conforme a capacidade contributiva pressupõe que tenha como base de incidência situação efetivamente reveladora dessa capacidade, de modo que terá maior aplicação nos tributos com fato gerador não vinculado. A proibição do não confisco e a preservação do mínimo vital, como decorrência do princípio da capacidade contributiva, no entanto, são imposições para qualquer espécie tributária.",
   "diante da recomendação de que os impostos, sempre que possível, respeitarão a capacidade contributiva, há apenas uma autorização ao legislador ordinário e não norma de observância imperativa.",
   "o postulado da capacidade contributiva tem aplicação restrita às pessoas físicas.",
   "a incidência de custas e taxas judiciais com base no valor da causa ofende o princípio da capacidade contributiva, mesmo que estabelecidos limites mínimo e máximo."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. A capacidade contributiva se realiza sobretudo nos impostos, cujo fato gerador revela riqueza do contribuinte, mas o não confisco e a proteção do mínimo existencial valem para todas as espécies. O art. 145, § 1º, tem força normativa (não é mera recomendação, B), alcança pessoas físicas e jurídicas (C), e o STF admite custas e taxas judiciais calculadas sobre o valor da causa, desde que haja limites mínimo e máximo (D).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-SP · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A respeito do princípio da anterioridade tributária, é correto afirmar:",
  "alternativas": [
   "Medida provisória pode instituir ou majorar imposto e, neste caso, a obediência à anterioridade anual tributária pressupõe a sua conversão em lei até o último dia do exercício financeiro em que for editada, para que a nova norma possa ser aplicada no ano seguinte.",
   "A lei estadual que implique em postergação de novas hipóteses de creditamento relativo ao Imposto sobre Circulação de Mercadorias e Serviços (ICMS) sujeita-se à regra da anterioridade tributária.",
   "Há tributos que podem ser majorados sem precisar observar o princípio da anterioridade anual, todavia essas exceções se aplicam apenas a alguns impostos federais.",
   "O Senado Federal pode majorar alíquotas do Imposto sobre Circulação de Mercadorias e Serviços (ICMS) sem que seja aplicável o princípio da anterioridade anual.",
   "A majoração da base de cálculo do Imposto Sobre Propriedade Territorial Urbana (IPTU) deve respeitar o princípio da anterioridade nonagesimal."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Medida provisória que institui ou majora imposto só produz efeitos no exercício seguinte se for convertida em lei até o último dia do ano em que foi editada (CF, art. 62, § 2º); a regra não vale para II, IE, IPI, IOF e o imposto extraordinário de guerra. Postergar crédito de ICMS não é majorar tributo (B), há exceções à anterioridade também fora dos impostos federais (C), quem fixa as alíquotas internas de ICMS é o Estado (D), e a base do IPTU é exceção à noventena (E).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "De acordo com as limitações constitucionais ao poder de tributar, a fixação da base de cálculo do IPVA se submete à",
  "alternativas": [
   "anterioridade nonagesimal, sem necessidade de observância da anterioridade anual.",
   "anterioridade anual, sem necessidade de observância da anterioridade nonagesimal.",
   "anualidade, sem necessidade de observância da anterioridade nonagesimal.",
   "anualidade e à anterioridade anual, sem necessidade de observância da anterioridade nonagesimal.",
   "anterioridade anual e à anterioridade nonagesimal, sem necessidade de observância da anualidade."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A fixação da base de cálculo do IPVA e do IPTU é exceção apenas à noventena (CF, art. 150, § 1º). Por isso a lei que muda a base do IPVA publicada em dezembro já vale em 1º de janeiro, mas precisa respeitar a anterioridade anual. Não existe princípio da anualidade no sistema tributário atual.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-BA · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Considerando o regramento constitucional sobre limitações do poder de tributar, é INCORRETO afirmar que é vedado:",
  "alternativas": [
   "à União, aos Estados, ao Distrito Federal e aos Municípios instituir tratamento desigual entre contribuintes que se encontrem em situação equivalente, proibida qualquer distinção em razão de ocupação profissional ou função por eles exercida, independentemente da denominação jurídica dos rendimentos, títulos ou direitos.",
   "à União, aos Estados, ao Distrito Federal e aos Municípios instituir impostos sobre fonogramas e videofonogramas musicais produzidos no Brasil contendo obras musicais ou literomusicais de autores brasileiros e/ou obras em geral interpretadas por artistas brasileiros, bem como os suportes materiais ou arquivos digitais que os contenham, salvo na etapa de replicação industrial de mídias ópticas de leitura a laser.",
   "à União, aos Estados, ao Distrito Federal e aos Municípios estabelecer limitações ao tráfego de pessoas ou bens, por meio de tributos interestaduais ou intermunicipais, ressalvada a cobrança de pedágio pela utilização de vias conservadas pelo Poder Público.",
   "à União tributar a renda das obrigações da dívida pública dos Estados, do Distrito Federal e dos Municípios, bem como a remuneração e os proventos dos respectivos agentes públicos, ainda que em níveis inferiores aos que fixar para suas obrigações e para seus agentes.",
   "aos Estados, ao Distrito Federal e aos Municípios estabelecer diferença tributária entre bens e serviços, de qualquer natureza, em razão de sua procedência ou destino."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D (pede a incorreta). O art. 151, II, proíbe a União de tributar a renda da dívida pública dos outros entes e a remuneração dos seus agentes em níveis superiores aos que fixar para as próprias obrigações e agentes. Tributar em nível igual ou inferior é permitido. As demais alternativas reproduzem corretamente a isonomia (art. 150, II), a imunidade dos fonogramas (art. 150, VI, e), a liberdade de tráfego (art. 150, V) e a não discriminação pela procedência ou destino (art. 152).",
  "banca": "MP-RS",
  "fonte": "MP-RS · Promotor de Justiça · 2017"
 },
 {
  "enunciado": "Sabendo que, por disposição constitucional expressa, em regra, os princípios tributários e as limitações ao poder de tributar não se aplicam de forma idêntica a todas as espécies tributárias, assinale a opção correta a respeito da aplicação desses institutos.",
  "alternativas": [
   "Apenas aos impostos estaduais aplica-se o princípio que proíbe o estabelecimento de diferença tributária entre bens e serviços de qualquer natureza em razão de sua procedência ou seu destino.",
   "A aplicação do princípio da não vinculação de receita a despesa específica é limitada aos impostos.",
   "Em regra, o princípio da anterioridade do exercício aplica-se da mesma forma aos impostos e às contribuições sociais da seguridade social.",
   "O princípio da capacidade contributiva aplica-se sempre e necessariamente aos impostos.",
   "O princípio da anterioridade do exercício atinge, de forma ampla, as hipóteses de empréstimos compulsórios previstas no texto constitucional."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A vedação de vincular receita a órgão, fundo ou despesa é exclusiva dos impostos (CF, art. 167, IV), com as exceções ali previstas. A não discriminação do art. 152 alcança tributos de Estados e Municípios, não só impostos estaduais (A); as contribuições da seguridade seguem só a noventena (C); a capacidade contributiva se aplica aos impostos sempre que possível, não sempre (D); e o empréstimo compulsório de guerra ou calamidade não respeita a anterioridade (E).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-GO · Delegado de Polícia · 2017"
 },
 {
  "enunciado": "Instrução normativa expedida em dezembro de 2015 pelo secretário de Fazenda do Estado de Goiás estabeleceu que, para ter acesso ao sistema de informática de emissão de nota fiscal, relativa ao ICMS, o contribuinte deve estar em dia com suas obrigações tributárias estaduais. Em janeiro de 2016, a empresa Alfa Ltda., com pagamento de tributos em atraso, requereu acesso ao sistema e teve o seu pedido indeferido. Nessa situação hipotética,",
  "alternativas": [
   "ainda que a emissão de notas fiscais seja obrigação acessória, o princípio da legalidade estrita, vigente no direito tributário, impõe que tais deveres sejam previstos por lei ordinária, sendo inválida a restrição estabelecida por instrução normativa.",
   "o ICMS é tributo sujeito à anterioridade nonagesimal, de modo que, embora válida a instrução normativa, o indeferimento é ato insubsistente, por ter aplicado a instrução normativa antes do prazo constitucional.",
   "a interdição de emissão de notas fiscais é meio indireto de cobrança do tributo, já que inibe a continuidade da atividade profissional do contribuinte, o que torna a instrução normativa em questão inválida.",
   "o ICMS não é tributo sujeito à anterioridade nonagesimal, de modo que o indeferimento é válido.",
   "a emissão de notas fiscais é obrigação acessória, podendo ser regulada por ato infralegal, sendo válida a restrição estabelecida."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Impedir a emissão de nota fiscal de quem está em débito é sanção política, um meio indireto e coercitivo de cobrança que o STF rejeita (Súmulas 70, 323 e 547; RE 565.048, Tema 31). O Fisco deve cobrar pelas vias próprias, como a execução fiscal. A discussão sobre anterioridade (B e D) é irrelevante, porque obrigação acessória não está sujeita a ela.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-GO · Delegado de Polícia · 2017"
 }
]);
  EXAME("tributario-3", [
 {
  "enunciado": "O Município X, situado no Estado Y, resolveu renovar a frota de automóveis que utiliza em sua fiscalização ambiental, adquirindo, para tanto, novos veículos mediante alienação fiduciária em garantia ao Banco Lucro 100 S/A. O Estado Y então pretende cobrar IPVA desses automóveis, invocando dispositivo expresso de sua legislação estadual de que, em se tratando de alienação fiduciária em garantia, o devedor fiduciário responde solidariamente com o proprietário pelo pagamento do IPVA. À luz da Constituição da República de 1988 e do entendimento dominante do Supremo Tribunal Federal, o Estado Y:",
  "alternativas": [
   "poderá cobrar tal IPVA tanto do Município X como do Banco Lucro 100 S/A;",
   "poderá cobrar tal IPVA do Município X, mas não do Banco Lucro 100 S/A;",
   "poderá cobrar tal IPVA conjuntamente e pró-rata do Município X e do Banco Lucro 100 S/A;",
   "não poderá cobrar tal IPVA do Município X, mas sim do Banco Lucro 100 S/A;",
   "não poderá cobrar IPVA nem do Município X nem do Banco Lucro 100 S/A."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. O veículo é do Município, que é imune a impostos sobre patrimônio, renda e serviços dos demais entes (imunidade recíproca, CF, art. 150, VI, a). Para o STF, a alienação fiduciária em garantia não afasta a imunidade do ente que adquiriu o bem, e o credor fiduciário não pode ser cobrado no lugar dele (RE 727.851, Tema 685).",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "A respeito de imunidade tributária e isenção tributária, é correto afirmar que",
  "alternativas": [
   "a isenção está no campo infraconstitucional e corresponde a uma hipótese de não incidência da norma tributária.",
   "a imunidade está no plano constitucional e proíbe a própria instituição do tributo relativamente às situações e pessoas imunizadas.",
   "a isenção é criada diretamente pela Constituição Federal de 1988, sendo uma norma negativa de competência tributária.",
   "a imunidade pressupõe a incidência da norma tributária, sendo o crédito tributário excluído pelo legislador.",
   "a imunidade está no plano de aplicação da norma tributária, sendo equivalente ao estabelecimento de uma alíquota nula."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. Imunidade é limitação constitucional da competência: o ente nem sequer pode instituir o tributo sobre aquela pessoa ou situação. Isenção é concedida por lei do ente competente e, para o CTN, exclui o crédito tributário (art. 175, I). Por isso a isenção pressupõe competência e a imunidade a nega.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-SC · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Relativamente às imunidades tributárias, é INCORRETO afirmar que é vedado",
  "alternativas": [
   "aos entes federados cobrar tributos em relação a fatos geradores ocorridos antes do início da vigência da lei que os houver instituído ou aumentado.",
   "à União instituir imposto sobre a renda dos Estados, do Distrito Federal e dos Municípios.",
   "à União instituir isenções de tributos de competência dos Estados, do Distrito Federal e dos Municípios.",
   "à União cobrar imposto sobre produtos industrializados no mesmo exercício financeiro em que haja sido publicada a lei que o instituiu ou aumentou.",
   "aos entes federados estabelecer limitações ao tráfego de pessoas ou bens, por meio de tributos interestaduais ou intermunicipais, ressalvada a cobrança de pedágio pela utilização de vias conservadas pelo Poder Público."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D (pede a incorreta). O IPI é exceção à anterioridade anual, mas respeita a noventena. Ele pode ser cobrado no mesmo exercício em que a lei foi publicada, desde que passados 90 dias. As demais afirmações estão corretas: irretroatividade (art. 150, III, a), imunidade recíproca (art. 150, VI, a), vedação de isenção heterônoma (art. 151, III) e liberdade de tráfego (art. 150, V).",
  "banca": "MP-RS",
  "fonte": "MP-RS · Promotor de Justiça · 2017"
 },
 {
  "enunciado": "Leia as proposições e, ao final, assinale a opção correta: I. Instituição de educação, beneficiária de imunidade tributária, faz jus a exigir o afastamento do IPI incidente sobre o automóvel que ela vai adquirir e usar exclusivamente em suas atividades. II. Instituição de educação, beneficiária de imunidade tributária, que tem certo imóvel alugado, cuja renda reverte em benefício de suas finalidades, não está sujeita a pagar IPTU sobre este seu bem, dado em locação. III. A imunidade constitucional recíproca abrange os entes integrantes da administração indireta de cada unidade federada.",
  "alternativas": [
   "Apenas as assertivas I e II estão corretas.",
   "Apenas as assertivas II e III estão corretas.",
   "Apenas a assertiva II está correta.",
   "Todas as assertivas são equivocadas.",
   "Apenas a assertiva I está correta."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Só a assertiva II está correta: o imóvel de entidade imune alugado a terceiro continua imune ao IPTU se o aluguel for aplicado nas finalidades da entidade (Súmula Vinculante 52). A I erra porque a imunidade subjetiva protege a entidade como contribuinte de direito, não como contribuinte de fato que suporta o IPI embutido no preço (Tema 342). A III erra porque a imunidade recíproca se estende às autarquias e fundações públicas (e, após a EC 132/2023, à empresa pública prestadora de serviço postal), não a toda a Administração indireta.",
  "banca": "TRF2",
  "fonte": "TRF2 · Juiz Federal · 2017"
 }
]);
  EXAME("tributario-4", [
 {
  "enunciado": "A Constituição do Estado de Alagoas estabelece que os Municípios têm competência para instituir o imposto sobre vendas a varejo de combustíveis líquidos e gasosos, exceto sobre o óleo diesel, determina que esse imposto compete ao Município em que se completa sua venda a varejo e ainda estabelece que o referido imposto não exclui a incidência concomitante do ICMS sobre as mesmas operações. Por sua vez, a Lei Orgânica do Município de Maceió estabelece que compete ao Município instituir o imposto sobre vendas a varejo de combustíveis líquidos ou gasosos, exceto sobre o óleo diesel, quando o negócio se completar no território do Município de Maceió, que sua incidência não exclui a incidência do ICMS sobre a mesma operação e que suas alíquotas não poderão ultrapassar os limites superiores estabelecidos em lei complementar federal. De acordo com a Constituição Federal, os",
  "alternativas": [
   "Municípios têm competência para instituir esse imposto em seus territórios, embora sua incidência esteja suspensa até que seja editada a lei complementar estabelecendo os limites máximos para as alíquotas aplicáveis.",
   "Estados têm competência suplementar para instituir esse imposto em seus territórios, caso os Municípios não o façam, podendo o valor efetivamente pago ser escriturado como crédito do ICMS, no mesmo período de apuração, quando a aquisição for feita por contribuinte desse imposto.",
   "Municípios têm competência para instituir esse imposto em seus territórios, o qual incidirá apenas uma vez sobre combustíveis derivados de petróleo adquiridos em operação interestadual.",
   "Municípios não têm competência para instituir esse imposto em seus territórios.",
   "Municípios têm competência para instituir esse imposto em seus territórios, que incidirá, inclusive, sobre vendas de óleo diesel."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. O imposto municipal sobre vendas a varejo de combustíveis (IVVC) foi extinto pela EC 3/1993. Desde então, os Municípios só têm IPTU, ITBI e ISS (este último, em extinção gradual até 2033 pela reforma tributária). Competência tributária vem da Constituição Federal e não pode ser criada por constituição estadual ou lei orgânica, e só a União tem competência residual.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Estado AB cria imposto sobre o valor das operações internas de circulação de mercadorias que ultrapassar o preço nacional médio do mesmo produto, conforme divulgado pela Administração Tributária local. Considerada a situação hipotética apresentada, e com base na Constituição Federal, assinale a alternativa correta.",
  "alternativas": [
   "O imposto é inconstitucional porque o Estado AB não tem competência residual para instituir tributos.",
   "O imposto é constitucional por ser de competência tributária especial dos Estados para criar tributos com a finalidade de corrigir distorções concorrenciais, tendo como fato gerador e base de cálculo o desequilíbrio e o respectivo valor.",
   "O imposto é constitucional, pois decorre da competência tributária residual do Estado para prevenir distorções concorrenciais, tendo por base de cálculo o valor do desequilíbrio concorrencial.",
   "O imposto é inconstitucional porque, embora o Estado AB possa instituir tributo para corrigir distorções concorrenciais, a base de cálculo do novo tributo é própria do ICMS.",
   "O imposto é inconstitucional porque, embora o Estado AB possa instituir tributo para corrigir distorções concorrenciais, está baseado em pauta fiscal, vedada pela Constituição Federal."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Somente a União pode criar impostos não previstos na Constituição (competência residual, art. 154, I). Estados não têm competência residual nem especial para corrigir desequilíbrios concorrenciais: os critérios especiais de tributação com esse fim são matéria de lei complementar federal (art. 146-A).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 },
 {
  "enunciado": "A respeito da competência legislativa sobre normas gerais em matéria tributária:",
  "alternativas": [
   "Trata-se de competência concorrente da União, Estados, Distrito Federal e Municípios.",
   "Trata-se de competência exclusiva da União.",
   "É afastada pelo exercício da competência plena dos entes tributantes quanto aos seus respectivos tributos.",
   "Pode ser exercida por lei ordinária, desde que comprovada a relevância e urgência da matéria.",
   "Não tem relevância alguma para o imposto de transmissão causa mortis e doação de bens ou direitos."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. Normas gerais em matéria tributária cabem à lei complementar federal (CF, art. 146, III). Os entes só exercem competência plena enquanto houver omissão (art. 24, §§ 3º e 4º), e lei ordinária ou medida provisória não servem. Atualize: a LC 227/2026 trouxe normas gerais do ITCMD, o que mostra que a alternativa E também está errada.",
  "banca": "FCC",
  "fonte": "FCC · TJ-SC · Juiz de Direito · 2017"
 },
 {
  "enunciado": "Em relação aos Princípios Gerais da Tributação, determina a Constituição Federal:",
  "alternativas": [
   "a lei complementar poderá estabelecer critérios especiais de tributação, com o objetivo de prevenir desequilíbrios da concorrência, sem prejuízo da competência de a União, no caso de relevância e urgência, através de ato do executivo, estabelecer normas de igual objetivo.",
   "cabe à lei complementar, dentre outras circunstâncias, estabelecer normas gerais em matéria de legislação tributária, especialmente sobre a definição de tratamento diferenciado e favorecido para as microempresas e para as empresas de pequeno porte, inclusive regimes especiais ou simplificados no caso do imposto de produtos industrializados, sendo vedada a instituição de um regime único de arrecadação.",
   "as contribuições sociais e de intervenção no domínio econômico incidirão também sobre a importação de produtos estrangeiros ou serviços e sobre as receitas decorrentes de exportação.",
   "cabe à lei complementar, dentre outras situações, dispor sobre conflitos de competência, em matéria tributária, entre a União, os Estados, o Distrito Federal e os Municípios e regular as limitações constitucionais ao poder de tributar.",
   "a União, os Estados, o Distrito Federal e os Municípios instituirão, por meio de lei complementar, contribuições para custeio de regime próprio de previdência social, cobradas dos servidores ativos, dos aposentados e dos pensionistas, que não poderão ter alíquotas progressivas."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Cabe à lei complementar dispor sobre conflitos de competência e regular as limitações constitucionais ao poder de tributar (CF, art. 146, I e II). A União pode prevenir desequilíbrios da concorrência por lei ordinária, sem exigência de urgência (art. 146-A); as contribuições sociais e as CIDEs não incidem sobre receitas de exportação (art. 149, § 2º, I); e a contribuição dos regimes próprios é instituída por lei do ente e pode ter alíquotas progressivas (art. 149, § 1º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "O Presidente da República Federativa do Brasil assina tratado internacional de comércio no qual se compromete a isentar os impostos federais, estaduais e municipais incidentes sobre os bens e serviços importados de país estrangeiro. Posteriormente, o referido tratado é ratificado pelo Poder Legislativo federal. Considerando o previsto na Constituição Federal e a jurisprudência do Supremo Tribunal Federal, é correto afirmar que",
  "alternativas": [
   "não há restrição constitucional à previsão de isenção pela União de tributos da competência de estados e municípios, seja em âmbito de negociação internacional, seja em âmbito apenas nacional.",
   "embora se trate de caso de isenção heterônoma, a ratificação pelo Congresso Nacional do tratado tem por fim convalidar a inconstitucionalidade praticada pelo Presidente da República.",
   "não se aplica a vedação à concessão de isenções heterônomas pela União quando esta atua como representante da República Federativa do Brasil.",
   "para que a isenção relativa aos impostos estaduais tenha eficácia, a Constituição exige prévia aprovação pela maioria dos membros do Conselho de Política Fazendária – CONFAZ.",
   "as isenções relativas aos impostos estaduais e municipais na situação são consideradas isenções heterônomas e são vedadas pela Constituição."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Quando celebra tratado, a União age como representante da República Federativa do Brasil, e não como ente federado. Por isso o STF admite que tratado conceda isenção de tributos estaduais e municipais sem violar a vedação de isenção heterônoma do art. 151, III (RE 229.096).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Assinale a alternativa correta em relação à legislação tributária.",
  "alternativas": [
   "A atualização do valor monetário da base de cálculo do tributo somente pode ser estabelecida por lei, uma vez que implica na sua majoração.",
   "As práticas reiteradamente observadas pelas autoridades administrativas não são consideradas como normas complementares em matéria tributária, pois não possuem conteúdo normativo.",
   "A redução de tributo somente pode ser estabelecida por lei, já sua extinção poderá ser veiculada por decreto ou ato normativo expedido pela autoridade administrativa competente.",
   "Os tratados e as convenções internacionais são normas complementares das leis nacionais, não podendo revogar ou modificar a legislação tributária interna.",
   "As decisões dos órgãos singulares ou coletivos de jurisdição administrativa podem ter eficácia normativa, desde que lei lhes atribua tal efeito."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. As decisões de órgãos administrativos de julgamento são normas complementares quando a lei lhes atribui eficácia normativa (CTN, art. 100, II). A simples atualização monetária da base de cálculo não é majoração e dispensa lei (art. 97, § 2º; Súmula 160 do STJ, que proíbe apenas a correção acima do índice oficial). Práticas reiteradas também são normas complementares (art. 100, III); reduzir ou extinguir tributo exige lei (art. 97, I e II); e tratados podem modificar a legislação interna (art. 98).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "A respeito da vigência e aplicação da lei tributária, o Código Tributário Nacional (CTN) dispõe:",
  "alternativas": [
   "O CTN refere-se aos efeitos do fato gerador, determinando que os negócios jurídicos condicionais reputam-se perfeitos e acabados desde o momento da prática de sua celebração, se a condição for suspensiva.",
   "A vigência, no espaço e no tempo, da legislação tributária rege-se somente pelas normas legais constantes no Código Tributário Nacional, Lei 5.112, de 25 de outubro de 1966.",
   "A legislação tributária aplica-se imediatamente somente aos fatos geradores futuros, não havendo possibilidade de ser aplicada aos fatos geradores pendentes.",
   "O CTN considera norma complementar os atos normativos expedidos pelas autoridades administrativas e determina que tais atos devem, sempre, entrar em vigor 30 dias após a data da sua publicação.",
   "A lei aplica-se a ato ou fato pretérito em qualquer caso, quando seja expressamente interpretativa, excluída a aplicação de penalidade à infração dos dispositivos interpretados."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A lei expressamente interpretativa se aplica a fatos passados, mas sem impor penalidade pela infração dos dispositivos interpretados (CTN, art. 106, I). Nas outras: o negócio sob condição suspensiva só se aperfeiçoa com o implemento da condição (art. 117, I); a vigência segue as normas gerais do direito, ressalvado o CTN (art. 101); a lei vale para fatos geradores futuros e pendentes (art. 105); e os atos normativos entram em vigor na publicação, salvo disposição em contrário (art. 103, I).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "De acordo com o Código Tributário Nacional, a lei tributária que deve ser interpretada da maneira mais favorável ao acusado, em caso de dúvida quanto à capitulação legal do fato, e quanto a outras situações previstas, é aquela que",
  "alternativas": [
   "tenha sido declarada parcialmente inconstitucional, sem redução de texto, em controle concentrado de constitucionalidade.",
   "define infrações ou que comina penalidades ao infrator.",
   "tem cunho expressamente interpretativo e que produz efeitos retroativos.",
   "estabelece os efeitos e o alcance da decadência e da prescrição tributárias.",
   "identifica, de modo impreciso, o contribuinte do tributo ou o respectivo responsável."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A interpretação mais favorável ao acusado (in dubio pro contribuinte) vale para a lei que define infrações ou comina penalidades, em caso de dúvida sobre a capitulação, as circunstâncias do fato, a autoria e a penalidade (CTN, art. 112). Não se aplica à definição do tributo em si.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Em relação à vigência, aplicação, interpretação e integração da Legislação Tributária, estabelece o Código Tributário Nacional:",
  "alternativas": [
   "salvo disposição em contrário, entram em vigor na data de sua publicação as decisões dos órgãos singulares ou coletivos de jurisdição administrativa, a que a lei atribua eficácia normativa.",
   "a lei aplica-se a ato ou fato pretérito, em qualquer caso, quando seja expressamente interpretativa, incluída a aplicação de penalidade à infração dos dispositivos interpretados, e, tratando-se de ato não definitivamente julgado, dentre outras situações, quando lhe comine penalidade mais severa que a prevista na lei vigente ao tempo da sua prática.",
   "interpreta-se literalmente a legislação tributária que disponha sobre a suspensão ou exclusão do crédito tributário, outorga de isenção e dispensa do cumprimento de obrigações tributárias acessórias.",
   "a lei tributária pode alterar a definição, o conteúdo e o alcance de institutos, conceitos e formas de direito público e privado, utilizados, expressa ou implicitamente, pela Constituição Federal, pelas Constituições dos Estados, ou pelas Leis Orgânicas do Distrito Federal ou dos Municípios, para definir ou limitar competências tributárias.",
   "na ausência de disposição expressa, a autoridade competente para aplicar a legislação tributária, dentre outros institutos, utilizará da analogia, cujo emprego poderá resultar na exigência de tributo não previsto em lei e ainda na dispensa do pagamento de tributo devido."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Interpreta-se literalmente a legislação sobre suspensão ou exclusão do crédito, outorga de isenção e dispensa de obrigações acessórias (CTN, art. 111). As decisões administrativas com eficácia normativa entram em vigor 30 dias após a publicação (art. 103, II); a lei interpretativa não retroage para punir (art. 106, I); a lei tributária não pode alterar conceitos de direito privado usados pela Constituição para definir competência (art. 110); e a analogia não pode criar tributo (art. 108, § 1º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "Acerca da interpretação e integração da legislação tributária, conforme disciplinadas no Código Tributário Nacional, é correto afirmar que",
  "alternativas": [
   "na ausência de disposição expressa, a autoridade competente para aplicar a legislação tributária utilizará, sucessivamente, na ordem indicada, a analogia, os princípios gerais de direito público, os princípios gerais de direito tributário e a equidade.",
   "os princípios gerais de direito privado utilizam-se para pesquisa da definição, do conteúdo e do alcance de seus institutos, conceitos e formas, e para definição dos respectivos efeitos tributários.",
   "a lei tributária que define infrações, ou lhe comina penalidades, interpreta-se sempre da maneira mais favorável ao acusado.",
   "do emprego da analogia não poderá resultar exigência de tributo não previsto em lei, mas do emprego da equidade poderá resultar dispensa do pagamento de tributo devido.",
   "interpreta-se literalmente a legislação tributária que disponha sobre suspensão ou exclusão do crédito tributário, outorga de isenção ou dispensa do cumprimento de obrigações tributárias acessórias."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. É a regra do art. 111 do CTN: interpretação literal para suspensão, exclusão, isenção e dispensa de obrigação acessória. A ordem de integração do art. 108 é analogia, princípios gerais de direito tributário, princípios gerais de direito público e equidade (A erra a ordem). A interpretação mais benéfica só vale na dúvida (C), e a equidade não dispensa tributo devido (D, art. 108, § 2º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Valinhos-SP · Procurador do Município · 2019"
 }
]);
  EXAME("tributario-5", [
 {
  "enunciado": "Sobre a disciplina do fato gerador trazida pelo Código Tributário Nacional, é correto afirmar que",
  "alternativas": [
   "a autoridade administrativa não poderá desconsiderar atos ou negócios jurídicos praticados com a finalidade de dissimular a ocorrência do fato gerador do tributo ou a natureza dos elementos constitutivos da obrigação tributária, salvo nos casos expressos em lei.",
   "se tratando de situação de fato, salvo disposição de lei em contrário, considera-se ocorrido o fato gerador e existentes os seus efeitos desde o momento em que se verifiquem as circunstâncias materiais necessárias a que produza os efeitos que normalmente lhe são próprios.",
   "fato gerador da obrigação acessória é qualquer situação definida em lei como necessária e suficiente à sua ocorrência.",
   "a definição legal do fato gerador é interpretada considerando-se a validade jurídica dos atos efetivamente praticados pelos contribuintes, responsáveis ou terceiros, bem como da natureza do seu objeto ou dos seus efeitos.",
   "se tratando de atos ou negócios jurídicos sujeitos a condição suspensiva, considera-se ocorrido o fato gerador e existentes os seus efeitos desde o momento da prática do ato ou da celebração do negócio."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. Se o fato gerador é situação de fato, ele ocorre quando se verificam as circunstâncias materiais necessárias (CTN, art. 116, I). Sob condição suspensiva, o fato gerador só ocorre com o implemento da condição (art. 117, I), por isso a E está errada. A autoridade pode desconsiderar atos dissimulados (art. 116, parágrafo único), e a validade jurídica dos atos é irrelevante para interpretar o fato gerador (art. 118).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "Em relação ao fato gerador da obrigação tributária, assinale a alternativa correta.",
  "alternativas": [
   "A definição legal do fato gerador é interpretada levando-se em consideração a validade dos atos jurídicos efetivamente praticados pelos contribuintes, responsáveis ou terceiros.",
   "Os atos e negócios jurídicos praticados sob condição suspensiva ou resolutória não configurarão fato gerador.",
   "Somente autoridade judicial poderá desconsiderar atos ou negócios jurídicos praticados com a finalidade de dissimular a ocorrência do fato gerador do tributo.",
   "A obrigação acessória jamais se converterá em obrigação principal no âmbito tributário.",
   "Salvo disposição de lei em contrário, considera-se ocorrido o fato gerador, em se tratando de situação jurídica, desde o momento em que esteja definitivamente constituída, nos termos de direito aplicável."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Tratando-se de situação jurídica, o fato gerador ocorre quando ela estiver definitivamente constituída (CTN, art. 116, II). A validade dos atos é irrelevante (art. 118, I); negócios condicionais podem gerar tributo (art. 117); a autoridade administrativa pode desconsiderar atos dissimulados; e a obrigação acessória descumprida se converte em principal quanto à multa (art. 113, § 3º).",
  "banca": "MP-RS",
  "fonte": "MP-RS · Promotor de Justiça · 2017"
 },
 {
  "enunciado": "Fulano não possui residência conhecida. Contudo, sabe-se que atua profissionalmente, com habitualidade, prestando serviços no Município X. No curso de fiscalização, a Administração Tributária descobre que Fulano presta os referidos serviços no Município X, valendo-se formalmente do nome de sociedade limitada de sua propriedade, com sede no Município Y, que se encontra a cerca de 800 km de distância do Município X. Com base na situação descrita e nas regras vigentes no país sobre o domicílio tributário, é correto afirmar que",
  "alternativas": [
   "a ausência de residência conhecida do contribuinte permite fixar o seu domicílio em qualquer local da conveniência da Administração Tributária.",
   "como os serviços são prestados por meio de pessoa jurídica, o domicílio tributário será a sede da sociedade, ainda que a eleição da sede possa causar dificuldades à fiscalização.",
   "ainda que se comprove posteriormente a existência de domicílio tributário de eleição do contribuinte, a lei determina que o domicílio para fins tributários será o centro habitual de sua atividade, ou seja, o Município X.",
   "quando não houver domicílio de eleição e nem for possível a aplicação das regras gerais previstas no Código Tributário Nacional para definição do domicílio tributário, considerar-se-á este como o lugar da ocorrência dos atos ou fatos que deram origem à obrigação.",
   "independentemente da sede da sociedade, o domicílio tributário no caso de imposto incidente sobre serviços será sempre o do local do estabelecimento prestador dos serviços."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. A regra é o domicílio de eleição. Na falta de eleição e sem possibilidade de aplicar as regras do art. 127 do CTN, o domicílio é o lugar dos bens ou da ocorrência dos atos ou fatos que deram origem à obrigação (art. 127, § 1º). O Fisco não pode escolher livremente (A) e só recusa o domicílio eleito quando ele dificulta a arrecadação (§ 2º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "O contribuinte João, percebendo que deixou de recolher certo valor ao Fisco, paga espontaneamente o tributo e os juros da mora. Considerando o fato descrito e a jurisprudência relativa ao Código Tributário Nacional (CTN), é correto afirmar:",
  "alternativas": [
   "Caso o pagamento feito seja precedido de início de fiscalização a respeito do fato, o contribuinte João poderá se utilizar dos benefícios da denúncia espontânea.",
   "O contribuinte João poderá se beneficiar da denúncia espontânea, ainda que opte pelo pagamento parcelado do tributo e dos juros de mora.",
   "Caso já tenha declarado o tributo anteriormente e o equívoco diga respeito apenas à falha de recolhimento tempestivo, o contribuinte João não poderá se beneficiar da denúncia espontânea.",
   "Caso a denúncia espontânea se caracterize, o contribuinte João ficará desobrigado ao pagamento de multas punitivas, mas não da multa moratória.",
   "A declaração do tributo devido, com o seu parcelamento e quitação, excluem a incidência somente das multas punitivas, mas não das moratórias."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. O tributo declarado pelo próprio contribuinte e pago fora do prazo não gera denúncia espontânea, porque o crédito já estava constituído pela declaração (Súmula 360 do STJ). A denúncia exige que não tenha começado a fiscalização (art. 138, parágrafo único) e pagamento integral (o parcelamento não basta). Quando cabível, ela afasta todas as multas, inclusive a moratória.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "A empresa Móveis Ltda., empresa de grande porte, em boa saúde financeira e com vários estabelecimentos, vende um de seus estabelecimentos para a empresa Sofás Ltda., em 10/01/2015. A atividade do estabelecimento é mantida, assim como a da empresa Móveis Ltda. No instrumento do trespasse, a empresa Móveis Ltda. se compromete a pagar todos os tributos referentes aos fatos geradores ocorridos até o dia 31/12/2014. Em janeiro de 2018, houve uma fiscalização na qual foi lançado tributo referente a fatos geradores de agosto de 2014 referentes ao estabelecimento em questão. Após o contencioso administrativo, o tributo é inscrito em dívida ativa. A respeito desses fatos, à luz do Código Tributário Nacional,",
  "alternativas": [
   "ambas as empresas poderão ser cobradas em ação de execução fiscal, mas Sofás Ltda. somente subsidiariamente.",
   "somente a empresa Móveis Ltda. poderá ser cobrada em ação de execução fiscal, pois assim se comprometeu no trespasse.",
   "somente a empresa Sofás Ltda. poderá ser cobrada em ação de execução fiscal, pois era a empresa titular do estabelecimento no momento da fiscalização.",
   "somente a empresa Móveis Ltda. poderá ser cobrada em ação de execução fiscal, pois era a titular do estabelecimento no momento da ocorrência do fato gerador.",
   "somente a empresa Sofás Ltda. poderá ser cobrada em ação de execução fiscal, pois houve substituição tributária."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Quem adquire o estabelecimento e continua a mesma atividade responde pelos tributos anteriores. Se o alienante segue em atividade (aqui, empresa com vários estabelecimentos e saudável), o adquirente responde de forma subsidiária (CTN, art. 133, II). O acordo entre as partes não é oponível ao Fisco (art. 123).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Por expressa previsão legal do CTN, entende-se como responsável tributário a pessoa que",
  "alternativas": [
   "figure como sujeito ativo de uma obrigação tributária acessória em razão da solidariedade, substituição tributária ou sucessão.",
   "figure como sujeito ativo de uma obrigação tributária sem que tenha a obrigação de efetuar o pagamento do crédito tributário.",
   "tenha relação pessoal direta com a situação que constitua o respectivo fato gerador e seja obrigada ao pagamento de uma penalidade pecuniária.",
   "esteja obrigada ao pagamento de tributo ou penalidade pecuniária sem ter relação pessoal e direta com a situação que constitua o respectivo fato gerador.",
   "esteja obrigada a prestações que constituam o objeto de uma obrigação acessória."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Responsável é o sujeito passivo que, sem ter relação pessoal e direta com o fato gerador, fica obrigado por disposição expressa de lei (CTN, art. 121, parágrafo único, II). Quem tem relação pessoal e direta é o contribuinte (inciso I). Responsável é devedor, nunca sujeito ativo.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-BA · Juiz de Direito · 2019"
 },
 {
  "enunciado": "De acordo com as disposições constantes do Código Tributário Nacional acerca da responsabilidade por infrações à legislação tributária, é correto afirmar que",
  "alternativas": [
   "a denúncia espontânea pode ser apresentada após o início de qualquer procedimento administrativo ou medida de fiscalização, relacionados com a infração, desde que seja acompanhada pelo pagamento do tributo devido e dos juros de mora.",
   "a responsabilidade por infração à legislação tributária não é excluída pela denúncia espontânea da infração se esta for conceituada por lei como crime ou contravenção.",
   "os pais podem ser responsabilizados por infrações tributárias cometidas por seus filhos menores quando essas infrações forem conceituadas por lei como crimes ou contravenções.",
   "salvo disposição de lei em contrário, a responsabilidade por infrações da legislação tributária depende da intenção do agente ou do responsável e da efetividade, natureza e extensão dos efeitos do ato.",
   "a responsabilidade é pessoal dos diretores, gerentes ou representantes de pessoas jurídicas de direito privado quanto às infrações à legislação tributária praticadas pela empresa, quando decorram direta e exclusivamente de dolo específico contra a empresa."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Diretores, gerentes e representantes respondem pessoalmente pelas infrações que decorram de dolo específico contra a empresa (CTN, art. 137, III, c). A denúncia espontânea precisa vir antes de qualquer fiscalização (art. 138, parágrafo único) e vale também para infrações que sejam crime; a responsabilidade dos pais, quanto a penalidades, limita-se às moratórias (art. 134, parágrafo único); e a responsabilidade por infrações independe da intenção do agente (art. 136).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "Assinale a alternativa correta sobre a sucessão tributária, conforme o Código Tributário Nacional.",
  "alternativas": [
   "É excluída em casos de impostos que tenham por fato gerador a propriedade.",
   "É tipo de sanção por ato ilícito do sucessor.",
   "Não se aplica à pessoa jurídica resultante de fusão, pois esta é nova em relação às sociedades fundidas.",
   "É reponsabilidade que se aplica a fatos geradores ocorridos até a data do ato ou fato de que decorre a sucessão.",
   "É responsabilidade que se aplica exclusivamente aos créditos tributários definitivamente constituídos à data do ato ou fato de que decorre a sucessão."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. A sucessão alcança os créditos relativos a fatos geradores ocorridos até a data do ato de sucessão, ainda que constituídos depois (CTN, art. 129). Não é sanção, aplica-se aos impostos sobre propriedade (art. 130) e alcança a sociedade resultante de fusão (art. 132).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 },
 {
  "enunciado": "Havendo a incorporação de uma pessoa jurídica de direito privado por outra, os tributos e as multas devidos pela pessoa jurídica incorporada até o ato de incorporação são de responsabilidade",
  "alternativas": [
   "da pessoa jurídica que resultar da incorporação, por sucessão.",
   "do alienante, por direito próprio.",
   "dos sócios da sociedade incorporada, por transferência.",
   "da pessoa jurídica incorporada, por direito próprio.",
   "dos sócios da pessoa jurídica que resultar da incorporação, por transferência."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Na fusão, transformação ou incorporação, a pessoa jurídica que resulta da operação ou que incorpora responde, por sucessão, pelos tributos devidos até a data do ato (CTN, art. 132). O STJ inclui as multas nessa sucessão (Súmula 554).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PC-BA · Delegado de Polícia · 2018"
 },
 {
  "enunciado": "São responsáveis pelos créditos tributários relativos a obrigação de terceiros, quando não for possível exigir-lhes o cumprimento da obrigação principal, independentemente de terem agido com excesso de poderes ou em desacordo com a lei, estatuto ou contrato social,",
  "alternativas": [
   "os empregados.",
   "os diretores de pessoa jurídica.",
   "os representantes legais de pessoas jurídicas de direito privado.",
   "os administradores de bens de terceiros.",
   "os mandatários."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Os administradores de bens de terceiros estão no art. 134 do CTN: respondem quando não for possível exigir o tributo do contribuinte, nos atos em que intervierem ou pelas omissões de que forem responsáveis, sem necessidade de excesso de poderes. Diretores, mandatários, empregados e representantes de pessoa jurídica de direito privado estão no art. 135 e só respondem com excesso de poderes ou infração de lei, contrato ou estatuto.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-GO · Delegado de Polícia · 2017"
 },
 {
  "enunciado": "Ricardo, com quinze anos de idade, traficou entorpecentes por três meses, obtendo uma renda de R$ 20.000. Informado pela autoridade competente, um auditor da Receita Federal do Brasil efetuou lançamento contra o menor. Tendo como referência essa situação hipotética, assinale a opção correta.",
  "alternativas": [
   "O tráfico de entorpecente é ato ilícito, sendo responsáveis pelos prejuízos dele decorrentes, nos termos da lei civil, os pais de Ricardo, que deverão recolher o tributo a título de sanção cível.",
   "A capacidade tributária independe da capacidade civil, de modo que é correto o lançamento contra o menor que, no caso, percebeu remuneração que pode ser considerada renda.",
   "O tráfico de entorpecente é atividade que gera proveito econômico, o que justifica torná-lo fato gerador de tributo, não podendo, no entanto, Ricardo, por ser incapaz, sofrer lançamento, devendo a renda percebida ser imputada aos seus pais.",
   "O tráfico de entorpecente, por ser crime, não pode ser objeto de tributação, pois o pagamento de imposto em tal hipótese significaria que o Estado estaria chancelando uma atividade ilícita, sendo, portanto, insubsistente o lançamento.",
   "Ricardo, por ser incapaz, não pode sofrer lançamento, não constituindo renda eventuais ganhos econômicos que ele venha a ter."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A capacidade tributária passiva independe da capacidade civil (CTN, art. 126, I), e a ilicitude da origem da renda não impede a tributação (art. 118, I, princípio do non olet). O menor pode ser sujeito passivo; os pais podem responder com base no art. 134, I, mas isso decorre da lei tributária, não da responsabilidade civil.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PC-GO · Delegado de Polícia · 2017"
 }
]);
  EXAME("tributario-6", [
 {
  "enunciado": "Após a ocorrência do fato gerador, inovação legislativa amplia os poderes de investigação da Administração Tributária. Nessa circunstância, de acordo com o Código Tributário Nacional, é correto afirmar:",
  "alternativas": [
   "a autoridade poderá aplicar amplamente a lei nova, inclusive para alterar o lançamento, até a extinção do crédito tributário.",
   "a autoridade poderá aplicar os novos critérios de apuração exclusivamente em casos de lançamento por homologação.",
   "a lei nova apenas poderá ser aplicada pela autoridade se, e somente se, seus critérios resultarem em benefício para o contribuinte.",
   "a autoridade competente não poderá aplicar a lei nova ao fato gerador pretérito, ocorrido anteriormente à sua vigência.",
   "a lei nova será aplicada pela autoridade competente na apuração do crédito tributário respectivo até a finalização do lançamento."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Lei posterior ao fato gerador que amplia os poderes de investigação ou institui novos critérios de apuração se aplica ao lançamento (CTN, art. 144, § 1º). Ela vale para fatos passados, mas não autoriza alterar lançamento já notificado fora das hipóteses do art. 145, por isso a A erra.",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 },
 {
  "enunciado": "Em relação ao lançamento tributário e suas modalidades é correto afirmar:",
  "alternativas": [
   "O lançamento reporta-se à data do fato gerador da obrigação e rege- se pela lei então vigente, salvo se posteriormente modificada ou revogada.",
   "O lançamento regularmente notificado ao sujeito passivo só pode ser alterado em virtude de impugnação do sujeito passivo, recurso de ofício, iniciativa de ofício da autoridade administrativa em qualquer circunstância, ou, decisão judicial transitada em julgado.",
   "O lançamento é efetuado e revisto de ofício pela autoridade administrativa, dentre outras circunstâncias, quando se comprove ação ou omissão do sujeito passivo, ou de terceiro legalmente obrigado, que dê lugar à aplicação de penalidade pecuniária.",
   "A modificação introduzida, de ofício ou em consequência de decisão administrativa ou judicial, nos critérios jurídicos adotados pela autoridade administrativa no exercício do lançamento somente pode ser efetivada, em relação a um mesmo sujeito passivo, quanto a fato gerador ocorrido anteriormente à sua introdução.",
   "A retificação da declaração por iniciativa do próprio declarante, quando vise a reduzir ou a excluir tributo, é admissível em qualquer circunstância, e os erros contidos na declaração e apuráveis pelo seu exame serão retificados mediante recurso administrativo dirigido a autoridade administrativa a que competir a revisão daquela."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. O lançamento é feito e revisto de ofício quando se comprova ação ou omissão que dê lugar à aplicação de penalidade (CTN, art. 149, VI). O lançamento se rege pela lei vigente na data do fato gerador, ainda que depois modificada (art. 144); o lançamento notificado só se altera nas hipóteses do art. 145; e a mudança de critério jurídico só vale para fatos geradores posteriores à introdução (art. 146).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "Acerca do lançamento tributário, é correto afirmar que",
  "alternativas": [
   "a retificação da declaração por iniciativa do próprio declarante, quando vise a reduzir ou a excluir tributo, só é admissível mediante comprovação do erro em que se funde e antes de notificado o lançamento.",
   "salvo disposição de lei em contrário, quando o valor tributário esteja expresso em moeda estrangeira, no lançamento far-se-á sua conversão em moeda nacional ao câmbio do dia em que este ato for realizado.",
   "é vedado à autoridade administrativa responsável pela revisão da declaração retificar de ofício os erros nela contidos e apuráveis pelo seu exame.",
   "a modificação introduzida, de ofício ou em consequência de decisão administrativa ou judicial, nos critérios jurídicos adotados pela autoridade administrativa no exercício do lançamento, alcança os fatos geradores ocorridos anteriormente à sua introdução, desde que relacionados ao mesmo sujeito passivo.",
   "não se aplica ao lançamento a legislação que, posteriormente à ocorrência do fato gerador da obrigação, tenha ampliado os poderes de investigação das autoridades administrativas, ou outorgado ao crédito maiores garantias ou privilégios, exceto, neste último caso, para o efeito de atribuir responsabilidade tributária a terceiros."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. A retificação pelo próprio declarante que reduza ou exclua tributo exige prova do erro e precisa ocorrer antes da notificação do lançamento (CTN, art. 147, § 1º). A conversão de moeda estrangeira usa o câmbio do dia do fato gerador (art. 143); a autoridade pode corrigir de ofício erros apuráveis na declaração (art. 147, § 2º); e a mudança de critério jurídico não retroage (art. 146).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "O artigo 144 do Código Tributário Nacional dispõe que o lançamento se reporta à data da ocorrência do fato gerador da obrigação, regendo-se pela lei então vigente, ainda que posteriormente modificada ou revogada. O Código Tributário Nacional excepciona essa regra, admitindo a aplicação da legislação tributária que, posteriormente à ocorrência do fato gerador da obrigação,",
  "alternativas": [
   "interprete expressamente ato ou fato pretérito quanto à aplicação de penalidade à infração dos dispositivos interpretados.",
   "institua novos critérios de apuração ou processos de fiscalização, ampliando os poderes de investigação das autoridades administrativas.",
   "outorgue ao crédito maiores garantias ou privilégios para o efeito de atribuir responsabilidade tributária a terceiros.",
   "altere os critérios jurídicos adotados pela autoridade administrativa no exercício do lançamento.",
   "deixe de definir ato definitivamente julgado como infração."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A exceção à regra do art. 144 está no § 1º: aplica-se ao lançamento a lei posterior que institui novos critérios de apuração ou processos de fiscalização, amplia poderes de investigação ou dá ao crédito maiores garantias, salvo, neste último caso, para atribuir responsabilidade a terceiros (por isso a C erra). A mudança de critério jurídico não retroage (art. 146).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PC-BA · Delegado de Polícia · 2018"
 },
 {
  "enunciado": "Em relação à suspensão do crédito tributário, é correto afirmar:",
  "alternativas": [
   "Salvo disposição de lei em contrário, a moratória somente abrange os créditos definitivamente constituídos à data da lei ou do despacho que a conceder, ou cujo lançamento já tenha sido iniciado àquela data por ato regularmente notificado ao sujeito passivo.",
   "A moratória somente pode ser concedida em caráter geral, por despacho da autoridade administrativa, desde que autorizada por lei.",
   "A lei concessiva de moratória não pode circunscrever sua aplicabilidade à determinada região do território da pessoa jurídica de direito público que a expedir, ou a determinada classe ou categoria de sujeitos passivos.",
   "A concessão da moratória em caráter geral ou individual gera direito adquirido e não poderá ser revogado de ofício, mesmo apurando-se que o beneficiado não satisfazia ou deixou de satisfazer as condições ou não cumprira ou deixou de cumprir os requisitos para a concessão do favor.",
   "O parcelamento será concedido na forma e condição estabelecidas em lei específica que disporá sobre as condições de parcelamento dos créditos tributários do devedor na falência, insolvência ou em recuperação judicial, devendo em tais situações excluir a incidência de juros e multas."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Salvo disposição em contrário, a moratória só abrange créditos definitivamente constituídos na data da lei ou do despacho, ou cujo lançamento já tenha sido iniciado por ato notificado (CTN, art. 154). Ela pode ser geral ou individual (art. 152), pode ser restrita a região ou categoria (art. 152, parágrafo único) e, concedida em caráter individual, não gera direito adquirido (art. 155).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "O Código Tributário Nacional elenca as causas que suspendem a exigibilidade do crédito tributário, dentre as quais a",
  "alternativas": [
   "prescrição.",
   "moratória.",
   "remissão.",
   "anistia.",
   "transação."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. Moratória é causa de suspensão da exigibilidade (CTN, art. 151, I). Prescrição, remissão e transação extinguem o crédito (art. 156), e a anistia o exclui (art. 175). Para memorizar as suspensões, use MODERECOPA (moratória, depósito integral, reclamações e recursos, concessão de liminar em mandado de segurança, liminar ou tutela em outras ações, parcelamento).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Valinhos-SP · Procurador do Município · 2019"
 },
 {
  "enunciado": "De acordo com o CTN, o parcelamento é uma modalidade de",
  "alternativas": [
   "suspensão da exigibilidade do crédito tributário.",
   "extinção da obrigação tributária.",
   "compensação de créditos e débitos tributários.",
   "exclusão do crédito tributário.",
   "remissão da obrigação tributária."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. O parcelamento suspende a exigibilidade do crédito (CTN, art. 151, VI). Não extingue nem exclui: se o devedor deixar de pagar, a cobrança é retomada pelo saldo. O STJ também entende que o parcelamento interrompe a prescrição, porque o devedor reconhece a dívida (art. 174, parágrafo único, IV).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · TJ-BA · Juiz de Direito · 2019"
 },
 {
  "enunciado": "A Empresa X possui vultoso montante de débitos tributários de ICMS e necessita saneá-los para dar prosseguimento ao seu pedido de recuperação judicial. Não dispondo do montante integral para a quitação dos valores à vista, a empresa X pretende parcelar o montante devido à Fazenda Estadual. Considerando as disposições do Código Tributário Nacional sobre o parcelamento, é correto afirmar que",
  "alternativas": [
   "em razão da indisponibilidade do interesse público, não há possibilidade de se prever condições especiais de parcelamento para débitos tributários de empresas que estejam em processo de recuperação judicial.",
   "por se tratar de devedor em recuperação judicial, ele poderá se valer de condições especiais de parcelamento dos seus créditos tributários, na forma e condição estabelecida em lei complementar.",
   "o parcelamento para empresas que se encontram em processo de recuperação judicial abrange apenas os débitos inscritos em dívida ativa e deve observar a forma e condição estabelecidas em lei complementar.",
   "salvo disposição de lei em contrário, o parcelamento do crédito tributário do devedor em processo de recuperação judicial exclui a incidência de multas e juros.",
   "a inexistência da lei específica para empresas em recuperação judicial importa na aplicação das leis gerais de parcelamento do ente da Federação ao devedor que se encontre nessa situação, não podendo, nesse caso, ser o prazo de parcelamento inferior ao concedido pela lei federal específica."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Enquanto não houver lei específica de parcelamento para empresas em recuperação judicial, aplicam-se as leis gerais de parcelamento do ente, e o prazo não pode ser inferior ao da lei federal específica (CTN, art. 155-A, §§ 3º e 4º). Basta lei ordinária específica (não complementar), e o parcelamento, salvo disposição em contrário, não exclui juros e multas (§ 1º).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 }
]);
  EXAME("tributario-7", [
 {
  "enunciado": "Por engano, José da Silva pagou duas vezes o IPTU (Imposto sobre Propriedade Predial e Territorial Urbano), uma vez ao Município de Teresina e outra vez ao município vizinho, relativamente ao exercício de 2010, efetuando esses pagamentos em dobro no dia 10 de janeiro de 2010. Um mês após o pagamento, José apresentou a uma das administrações tributárias um pedido de restituição do indébito, demonstrando que houve pagamento em dobro de um mesmo débito e que sua sede fica em Teresina. Entretanto, os julgadores de primeiro e segundo graus decidiram pelo indeferimento do pedido de restituição, em decisão final publicada no dia 05 de janeiro de 2017. Esgotada a fase administrativa, com impossibilidade de novo recurso, José procurou, no dia 20 de dezembro de 2018, um advogado para saber se podia ingressar com ação judicial, com objetivo de receber do município vizinho o que foi pago indevidamente. Com base no Código Tributário Nacional (CTN), o advogado respondeu:",
  "alternativas": [
   "Após cinco anos do pagamento indevido, ou seja, após o dia 10 de janeiro de 2015, houve o decurso do prazo de decadência e, por esse motivo, o contribuinte José perdeu direito à restituição do pagamento indevido e não somente o direito de agir, de ingressar com ação judicial.",
   "Prescreve em dois anos a ação anulatória da decisão administrativa que denegar a restituição e, por esse motivo, José poderá ingressar em juízo com ação de repetição de indébito, no prazo de dois anos, a partir de 05 de janeiro de 2017, data da publicação da decisão citada.",
   "Se o pagamento indevido foi feito em 10 de janeiro de 2010, ocorreu a prescrição do direito de pedir a devolução deste pagamento cinco anos após tal data, ou seja, dia 11 de janeiro de 2015, fato que impossibilita qualquer ação judicial.",
   "Não cabem quaisquer ações judiciais, porque prevalece a decisão técnica da administração, tendo em vista que, com o esgotamento da esfera administrativa, o judiciário não pode julgar essa lide, e, além disso, a Constituição consagra o princípio da separação dos poderes.",
   "Cabe, apenas, ingressar em juízo com ação rescisória a fim de anular todo o processo administrativo, com fundamento nos princípios processuais constitucionais e nas regras do novo Código de Processo Civil."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. O pedido de restituição prescreve em cinco anos contados do pagamento indevido (CTN, art. 168, I). Negado o pedido na via administrativa, a ação anulatória dessa decisão prescreve em dois anos (art. 169). No caso, José pediu a restituição dentro do prazo e pode ir a juízo nos dois anos seguintes à decisão denegatória.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "O Código Tributário Nacional (CTN) dispõe que a denúncia espontânea é causa de exclusão da responsabilidade tributária e I. ocorre quando se referir à infração de lei tributária e for acompanhada, se for o caso, do pagamento do tributo devido e dos juros de mora. II. ocorre, também, quando for acompanhada do depósito da importância arbitrada pela autoridade administrativa, quando o montante do tributo dependa de apuração. III. não pode se referir à infração, mas somente a tributo, e ocorre quando o sujeito passivo antecipa o pagamento do débito tributário sem prévio exame da autoridade administrativa, operando-se pelo ato em que a referida autoridade, tomando conhecimento da denúncia citada, expressamente a homologa. IV. refere-se somente às infrações de natureza dolosa e deve observar as condições prevista no CTN, e, para ser espontânea, deve ser apresentada após o início de qualquer procedimento administrativo ou medida de fiscalização. Está correto o que se afirma APENAS em",
  "alternativas": [
   "III e IV.",
   "II.",
   "II e IV.",
   "I e II.",
   "II, III e IV."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Estão corretas I e II: a denúncia espontânea exige o pagamento do tributo e dos juros de mora ou o depósito do valor arbitrado, quando o montante depende de apuração (CTN, art. 138). Ela não depende de homologação do Fisco e não fica afastada pelo fato de a infração ser dolosa. O que a impede é o início de procedimento de fiscalização relacionado à infração.",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "De conformidade com o Código Tributário Nacional, extinguem o Crédito Tributário:",
  "alternativas": [
   "as reclamações e os recursos, nos termos das leis reguladoras do processo tributário administrativo.",
   "a concessão de medida liminar em mandado de segurança.",
   "a concessão de medida liminar ou de tutela antecipada, em outras espécies de ação judicial.",
   "a anistia.",
   "a remissão."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A remissão (perdão da dívida) extingue o crédito (CTN, art. 156, IV). Reclamações, recursos e liminares suspendem a exigibilidade (art. 151), e a anistia exclui o crédito, junto com a isenção (art. 175).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "Em 20 de janeiro de 2010, a empresa ABC Ltda. pratica o fato gerador do imposto municipal sobre serviços de qualquer natureza e emite a respectiva nota fiscal no valor de R$ 100.000,00, resultando em imposto a pagar de R$ 5.000,00. Em 10 de fevereiro de 2010, data de vencimento do referido imposto, por passar por problemas de caixa, a empresa recolhe apenas R$ 100,00, deixando R$ 4.900,00 sem pagamento. Em 31 de dezembro de 2014, a empresa recebe notificação de início de fiscalização por parte da administração tributária, que culmina com a apresentação, em 10 de fevereiro de 2015, de auto de infração relativo ao valor que deixou de ser pago, acrescido de juros e multa respectivos. A respeito da situação hipotética, é correto afirmar, com base na legislação e jurisprudência, que",
  "alternativas": [
   "o fato de ter emitido a nota fiscal e o de ter pagado parcialmente o débito são irrelevantes para a fixação do termo inicial da decadência do direito da administração tributária de lançar o imposto mediante auto de infração.",
   "caso decida voluntariamente fazer o pagamento do imposto devido após a notificação de início da fiscalização, mas antes da lavratura do auto de infração, a empresa poderá evitar o pagamento de juros e de multa.",
   "a notificação de início da ação fiscal interrompe o prazo decadencial, dando à administração novo quinquênio para finalização da fiscalização e correspondente lavratura do auto de infração.",
   "no caso em questão, operou-se a decadência tributária, pois se trata de lançamento por homologação e o auto de infração foi lavrado mais de cinco anos após a ocorrência do fato gerador.",
   "não chegou a se operar a decadência tributária no caso, pois o termo inicial do prazo decadencial coincide com o prazo final de vencimento do pagamento do imposto e não da ocorrência do fato gerador."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. No lançamento por homologação com pagamento parcial e sem dolo, fraude ou simulação, a decadência conta da data do fato gerador (CTN, art. 150, § 4º). Fato gerador em 20/01/2010 e auto lavrado mais de cinco anos depois: o crédito decaiu. O início da fiscalização não interrompe a decadência e afasta a denúncia espontânea.",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Com base na jurisprudência do Superior Tribunal de Justiça, é correto afirmar que",
  "alternativas": [
   "a notificação do auto de infração faz cessar a contagem da decadência para a constituição do crédito tributário.",
   "o mandado de segurança não constitui ação adequada para a declaração do direito à compensação tributária.",
   "o benefício da denúncia espontânea se aplica aos tributos sujeitos a lançamento por homologação regularmente declarados, mas pagos a destempo.",
   "a decretação da indisponibilidade de bens e direitos, na forma do Código Tributário Nacional, dispensa o exaurimento das diligências na busca por bens penhoráveis.",
   "a compensação de créditos tributários pode ser deferida em ação cautelar ou por medida liminar cautelar ou antecipatória."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. A notificação do auto de infração encerra a contagem da decadência; a prescrição só começa depois de encerrada a fase administrativa e vencido o prazo de pagamento (Súmula 622 do STJ). Mandado de segurança serve para declarar o direito à compensação (Súmula 213); tributo declarado e pago com atraso não gera denúncia espontânea (Súmula 360); a indisponibilidade do art. 185-A exige o esgotamento das diligências (Súmula 560); e a compensação de tributo contestado só ocorre após o trânsito em julgado (CTN, art. 170-A).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Considerando as disposições do Código Tributário Nacional acerca do pagamento, é correto afirmar que",
  "alternativas": [
   "quando a legislação tributária não dispuser a respeito, o pagamento é efetuado no local indicado pelo sujeito ativo.",
   "a existência de consulta formulada pelo devedor, dentro do prazo legal para pagamento, não afasta a incidência de juros de mora e penalidades cabíveis nem a aplicação de quaisquer medidas de garantia previstas na legislação tributária caso o tributo não seja integralmente pago no seu vencimento.",
   "a importância de crédito tributário pode ser consignada judicialmente pelo sujeito passivo na hipótese de recusa de recebimento, ou subordinação deste ao pagamento de outro tributo ou de penalidade, ou ao cumprimento de obrigação acessória.",
   "o pagamento do tributo deve ser realizado em moeda corrente, podendo, nos casos expressamente previstos em lei, ser realizado por meio de cheque ou vale postal.",
   "quando a legislação tributária não fixar o tempo do pagamento, o vencimento do crédito ocorre quinze dias depois da data em que se considera o sujeito passivo notificado do lançamento."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. O sujeito passivo pode consignar judicialmente o valor quando o Fisco recusa o recebimento ou o condiciona ao pagamento de outro tributo, de penalidade ou ao cumprimento de obrigação acessória (CTN, art. 164, I). No silêncio da lei, o pagamento é feito na repartição do domicílio do sujeito passivo (art. 159), a consulta feita no prazo afasta juros e penalidades (art. 161, § 2º), e o prazo supletivo de pagamento é de 30 dias após a notificação (art. 160).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "No que diz respeito à isenção, conforme o Código Tributário Nacional, é correto afirmar:",
  "alternativas": [
   "é causa excludente do crédito tributário, mas não dispensa o cumprimento das obrigações acessórias dependentes da obrigação principal cujo crédito tenha sido excluído.",
   "é causa extintiva do crédito tributário, sendo extensiva às taxas e contribuições que tenham por fato gerador o mesmo fato jurídico relevante do crédito tributário extinto.",
   "é causa excludente do crédito tributário e pode ser livremente suprimida, mesmo quando concedida sob condição onerosa.",
   "é causa extintiva do crédito tributário e depende, em qualquer hipótese, de despacho, genérico ou particular, de autoridade administrativa competente para a verificação.",
   "é causa excludente do crédito tributário e só pode ser concedida em caráter geral, nos termos da lei, pela isonomia tributária, mas deve sofrer, em qualquer caso, restrições temporais por meio de regulamento."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. A isenção exclui o crédito tributário, mas não dispensa as obrigações acessórias (CTN, art. 175, parágrafo único). Ela não é causa de extinção; a isenção onerosa (por prazo certo e sob condição) não pode ser revogada em prejuízo de quem cumpriu os requisitos (art. 178); e pode ser concedida em caráter individual, por despacho (art. 179).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 },
 {
  "enunciado": "Relativamente aos impostos lançados de ofício, tal como ocorre com o IPTU, em diversos Municípios brasileiros, o Código Tributário Nacional estabelece que o direito de a Fazenda Pública constituir o crédito tributário extingue-se após cinco anos, contados",
  "alternativas": [
   "do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado, ou da data da ocorrência do fato gerador, de acordo com a maior ou menor proximidade com o momento da ocorrência do fato gerador, configurando-se, assim, a prescrição tributária.",
   "da data da ocorrência do fato gerador, desde que não tenha ocorrido dolo, fraude ou simulação do sujeito passivo, configurando-se, assim, a decadência tributária.",
   "do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado, ou da data da ocorrência do fato gerador, de acordo com o que for mais favorável, em cada caso, ao sujeito passivo, configurando-se, assim, a decadência tributária.",
   "da data da ocorrência do fato gerador, configurando-se, assim, a prescrição tributária.",
   "do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido efetuado, configurando-se, assim, a decadência tributária."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Nos tributos lançados de ofício, como o IPTU, a decadência segue a regra geral do art. 173, I, do CTN: cinco anos contados do primeiro dia do exercício seguinte àquele em que o lançamento poderia ter sido feito. O prazo contado do fato gerador (art. 150, § 4º) é próprio do lançamento por homologação com pagamento antecipado.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "A respeito do tema decadência e prescrição tributárias, é correto afirmar:",
  "alternativas": [
   "Quando previsto em lei, é possível confessar e parcelar débito tributário. Nesse caso, o contribuinte não mais poderá discutir a ocorrência da decadência, em razão da novação da dívida.",
   "A Constituição Federal impõe que lei complementar trate de normas gerais de direito tributário. Assim, é constitucional lei ordinária que trate especificamente de prazos de decadência e prescrição de forma distinta do Código Tributário Nacional, dilatando estes prazos.",
   "Na hipótese de tributo sujeito a lançamento por homologação, se o contribuinte realizar o depósito judicial com vistas à suspensão da exigibilidade do crédito tributário, não se considera realizada a constituição do crédito tributário por homologação, cabendo ao Fisco realizar o lançamento por homologação, sob pena de ocorrer a decadência.",
   "Nos tributos lançados por homologação, a entrega de declaração pelo contribuinte reconhecendo débito fiscal constitui o crédito tributário, dispensada qualquer outra providência por parte do fisco. Assim, não pago o tributo em seu vencimento, passa a contar o prazo prescricional para a cobrança do débito tributário.",
   "Nos termos do Código Tributário Nacional, diferencia-se a prescrição da decadência, pois com a decadência ocorre a extinção do crédito tributário, já com a prescrição não se extingue o crédito tributário, mas o direito de ação da Fazenda pública."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. A declaração do contribuinte que reconhece o débito constitui o crédito e dispensa qualquer outra providência do Fisco (Súmula 436 do STJ). Vencido o prazo sem pagamento, começa a correr a prescrição. Decadência e prescrição tributárias são matéria de lei complementar (CF, art. 146, III, b), e o CTN trata ambas como causas de extinção do crédito (art. 156, V).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "A respeito das isenções tributárias, é correto afirmar:",
  "alternativas": [
   "Nos termos do Código Tributário Nacional, a isenção é causa de extinção do crédito tributário.",
   "Nos termos da jurisprudência do Supremo Tribunal Federal, lei ordinária posterior não pode revogar isenção concedida por lei complementar.",
   "São inconstitucionais tratados internacionais que prevejam isenção de tributos estaduais, por serem firmados por órgãos da União.",
   "A concessão da isenção por despacho da autoridade administrativa dispensa também do cumprimento das obrigações acessórias.",
   "A isenção, quando condicionada e por prazo certo, não pode ser livremente revogada pelo ente tributante."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A isenção concedida por prazo certo e sob condição onerosa gera direito para quem cumpriu os requisitos e não pode ser livremente revogada (CTN, art. 178; Súmula 544 do STF). A isenção é causa de exclusão do crédito; isenção dada por lei complementar fora das matérias reservadas pode ser revogada por lei ordinária; tratados podem isentar tributos estaduais e municipais; e a isenção não dispensa obrigações acessórias.",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "A exclusão do crédito tributário decorrente de infração à legislação tributária, concedida em caráter geral ou por despacho da autoridade administrativa, é chamada de",
  "alternativas": [
   "isenção.",
   "anistia.",
   "remissão.",
   "moratória.",
   "compensação."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. Anistia é o perdão das infrações cometidas antes da lei que a concede, e exclui o crédito relativo às penalidades (CTN, arts. 175, II, e 180). Pode ser geral ou limitada, e esta pode ser concedida por despacho (art. 182). Não confunda com a remissão, que perdoa a dívida já constituída e extingue o crédito.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · MP-CE · Promotor de Justiça · 2020"
 }
]);
  EXAME("tributario-8", [
 {
  "enunciado": "A respeito das garantias e dos privilégios do crédito tributário previstos no Código Tributário Nacional, assinale a opção correta.",
  "alternativas": [
   "O rol das garantias atribuídas ao crédito tributário, previsto no Código Tributário Nacional, é taxativo, inadmitindo-se novas previsões sobre a matéria.",
   "Uma das garantias atribuídas ao crédito tributário no Código Tributário Nacional é a de que, na falência, o crédito tributário prefere aos créditos extraconcursais.",
   "Não são extraconcursais os créditos tributários decorrentes de fatos geradores ocorridos no curso do processo de falência.",
   "Na nova sistemática da recuperação judicial, os créditos tributários preferem a quaisquer outros, exceto os derivados da legislação trabalhista, de acordo com o art. 83 da Lei n.º 11.101/2005, com redação dada pela Lei n.º 14.112/2020.",
   "O rol das garantias atribuídas ao crédito tributário no Código Tributário Nacional, por ser exemplificativo, possibilitou a criação da averbação pré-executória, nos termos do inciso II do § 3.º do art. 20-B da Lei n.º 10.522/2002."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. O rol de garantias do CTN não é exaustivo: a lei pode prever outras em função da natureza ou das características do tributo (art. 183). Foi com essa base que a Lei 10.522/2002 criou a averbação pré-executória (art. 20-B, § 3º, II). Na falência, o crédito tributário não prefere aos extraconcursais, às restituições nem aos créditos com garantia real até o valor do bem (art. 186, parágrafo único, I).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PGE-PA · Procurador do Estado · 2022"
 },
 {
  "enunciado": "De acordo com as disposições do Código Tributário Nacional, no que se refere às preferências do crédito tributário na falência, assinale a alternativa correta.",
  "alternativas": [
   "O crédito tributário prefere aos créditos com garantia real, no limite do bem gravado.",
   "O crédito tributário prefere aos créditos extraconcursais.",
   "A multa tributária prefere apenas aos créditos subordinados.",
   "São concursais os créditos tributários decorrentes de fatos geradores ocorridos durante o processo de falência.",
   "O crédito tributário e a multa tributária são extraconcursais."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Na falência, a multa tributária só prefere aos créditos subordinados (CTN, art. 186, parágrafo único, III). O crédito tributário anterior à quebra fica abaixo dos extraconcursais, das restituições, dos trabalhistas (até o limite legal), dos acidentários e dos créditos com garantia real até o valor do bem. Os tributos gerados durante o processo falimentar são extraconcursais (art. 188).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São José do Rio Preto-SP · Procurador do Município · 2019"
 },
 {
  "enunciado": "José, profissional liberal, enfrenta três execuções fiscais distintas por dívidas tributárias de Imposto de Renda de Pessoa Física, IPVA devido ao Estado X e ISS devido ao Município Y. Contudo, a parcela de seu patrimônio que pode responder pelas dívidas tributárias não é suficiente para solver todos os débitos. Num concurso entre União, Estado X e Município Y na cobrança judicial de seus créditos tributários, à luz do entendimento dominante do Supremo Tribunal Federal:",
  "alternativas": [
   "o crédito da União tem preferência sobre o crédito do Estado X e este, por sua vez, tem preferência sobre o crédito do Município Y;",
   "o crédito da União tem preferência sobre o crédito dos demais entes federados, mas não há preferência entre o crédito do Estado X e o crédito do Município Y;",
   "o crédito da União não tem preferência sobre o crédito do Estado X e este, por sua vez, não tem preferência sobre o crédito do Município Y;",
   "o crédito da União não tem preferência sobre o crédito do Estado X, mas este tem preferência sobre o crédito do Município Y;",
   "o crédito da União não tem preferência sobre o crédito do Município Y, mas este tem preferência sobre o crédito do Estado X."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. O STF declarou não recepcionada a ordem de preferência entre União, Estados e Municípios do art. 187, parágrafo único, do CTN e do art. 29 da Lei 6.830/1980, por violar o pacto federativo (ADPF 357, 2021), e cancelou a Súmula 563. Hoje não há preferência de um ente sobre outro.",
  "banca": "FGV",
  "fonte": "FGV · TJ-AP · Juiz de Direito · 2022"
 },
 {
  "enunciado": "Sobre garantias, privilégios e preferências do crédito tributário, assinale a alternativa correta.",
  "alternativas": [
   "Presume-se fraudulenta a alienação ou oneração de bens ou rendas, ou seu começo, por sujeito passivo em débito para com a Fazenda Pública, por crédito tributário regularmente inscrito como dívida ativa.",
   "Na hipótese de o devedor tributário, devidamente citado, não pagar no prazo legal, o juiz determinará a indisponibilidade de seus bens e direitos, ainda que haja indicação de bens penhoráveis de propriedade do devedor.",
   "Responde pelo pagamento do crédito tributário a totalidade dos bens e das rendas, de qualquer origem ou natureza, do sujeito passivo, seu espólio ou sua massa falida, exceto os gravados por ônus real ou cláusula de inalienabilidade ou impenhorabilidade.",
   "Exceto na falência, a lei poderá impor limites à preferência dos créditos de natureza trabalhista sobre os créditos tributários e aos créditos decorrentes de indenização por acidente de trabalho.",
   "São pagos preferencialmente a quaisquer créditos habilitados em inventário, os créditos tributários vencidos a cargo do de cujus, não se aplicando a mesma regra aos créditos vincendos do espólio."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Presume-se fraudulenta a alienação ou oneração de bens por devedor com crédito inscrito em dívida ativa (CTN, art. 185), salvo se ele reservar bens suficientes para pagar a dívida. Para o STJ, essa presunção é absoluta e não depende de boa-fé do adquirente (Tema 290). A indisponibilidade do art. 185-A exige o esgotamento das diligências (Súmula 560), e respondem pela dívida até os bens gravados com ônus real ou cláusula de inalienabilidade (art. 184).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RJ · Juiz de Direito · 2019"
 },
 {
  "enunciado": "Acerca da fiscalização feita pela administração tributária, a Constituição Federal e o Código Tributário Nacional (CTN) estabelecem: I. As administrações tributárias são atividades essenciais ao funcionamento do Estado, exercidas por servidores de carreiras específicas e terão recursos prioritários para a realização de suas atividades. II. É vedada a divulgação, por parte da Fazenda Pública ou de seus servidores, de informação obtida em razão do ofício sobre a situação econômica ou financeira do sujeito passivo, sendo permitido prestar informações, tão somente, quando houver determinação, por escrito, da autoridade judicial. III. Somente mediante autorização do Supremo Tribunal Federal, a Fazenda Pública da União poderá permutar informações com Estados estrangeiros no interesse da arrecadação e da fiscalização de tributos. IV. As autoridades administrativas federais poderão requisitar o auxílio da força pública federal, estadual ou municipal, e reciprocamente, quando vítimas de embaraço ou desacato no exercício de suas funções, ou quando necessário à efetivação de medida prevista na legislação tributária, ainda que não se configure fato definido em lei como crime ou contravenção. Está correto o que se afirma APENAS em:",
  "alternativas": [
   "I e IV.",
   "II, III e IV.",
   "I e III.",
   "I, II e IV.",
   "II e III."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Estão corretas I e IV. As administrações tributárias são atividades essenciais ao Estado, exercidas por carreiras específicas e com recursos prioritários (CF, art. 37, XXII), e a autoridade pode requisitar força policial em caso de embaraço ou desacato, mesmo sem crime (CTN, art. 200). Há várias exceções ao sigilo fiscal (art. 198), e a troca de informações com Estados estrangeiros é possível por tratado, acordo ou convênio (art. 199, parágrafo único).",
  "banca": "FCC",
  "fonte": "FCC · Prefeitura de Teresina-PI · Procurador do Município · 2022"
 },
 {
  "enunciado": "Em relação à fiscalização da administração tributária, dispõe o Código Tributário Nacional:",
  "alternativas": [
   "os livros obrigatórios de escrituração comercial e fiscal e os comprovantes dos lançamentos neles efetuados serão conservados por dez anos ou até que ocorra a decadência relativa aos créditos tributários decorrentes das operações a que se refiram.",
   "a autoridade administrativa que proceder ou presidir a quaisquer diligências de fiscalização lavrará os termos necessários para que se documente o início do procedimento, na forma da legislação aplicável, que fixará prazo máximo para a conclusão daquelas.",
   "mediante intimação escrita, são obrigados a prestar à autoridade administrativa todas as informações de que disponham com relação aos bens, negócios, ou atividades de terceiros, dentre outros, tabeliães, advogados, contadores, bancos e seguradoras.",
   "a Fazenda Pública da União poderá permutar informações com Estados estrangeiros no interesse da arrecadação e da fiscalização de tributos, independentemente da realização de tratados, acordos ou convênios.",
   "para os efeitos da legislação tributária, serão aplicadas, a critério da Administração Pública, quaisquer disposições legais excludentes ou limitativas do direito de examinar mercadorias, livros, arquivos, documentos, papéis e efeitos comerciais ou fiscais, dos comerciantes industriais ou produtores, ou da obrigação destes de exibi-los."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. A autoridade que inicia a fiscalização deve lavrar termo que documente o início do procedimento, e a legislação fixará prazo máximo para concluí-lo (CTN, art. 196). Os livros devem ser guardados até a prescrição dos créditos (art. 195, parágrafo único); quem tem dever legal de sigilo profissional, como o advogado, não é obrigado a prestar informações (art. 197, parágrafo único); e não se aplicam ao Fisco normas que limitem o direito de examinar livros e documentos (art. 195).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "Um cidadão protocola pedido administrativo junto à Secretaria da Fazenda do Município X, pleiteando acesso à lista dos 50 maiores devedores do Município, considerando apenas os débitos inscritos em dívida ativa. A autoridade competente da Secretaria da Fazenda, com base na legislação tributária vigente, deve",
  "alternativas": [
   "deferir o pedido, porque não há vedação legal à divulgação de informações relativas às inscrições na Dívida Ativa da Fazenda Pública.",
   "indeferir o pedido, porque a divulgação desses dados somente é permitida quando houver solicitação de autoridade administrativa no interesse da Administração Pública, desde que comprovada a instauração regular de processo administrativo com o objetivo de investigar o sujeito passivo a que se refere a informação, por prática de infração administrativa.",
   "indeferir o pedido, porque essas informações foram obtidas pela Fazenda Pública em razão do ofício sobre a situação econômica ou financeira do sujeito passivo e sobre a natureza e o estado de seus negócios ou atividades.",
   "deferir o pedido, desde que a entrega das informações seja realizada pessoalmente ao solicitante, mediante recibo, que formalize a transferência dos dados solicitados e assegure a preservação do seu sigilo.",
   "indeferir o pedido, porque a divulgação de informações sobre inscrição de débito em dívida ativa da Fazenda Pública somente pode ser realizada ante a requisição de autoridade judiciária no interesse da justiça."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Não é vedada a divulgação de informações sobre inscrições em dívida ativa (CTN, art. 198, § 3º, II). O pedido da lista dos maiores devedores inscritos deve ser deferido. Também podem ser divulgadas informações sobre representações fiscais para fins penais e sobre parcelamento ou moratória (incisos I e III).",
  "banca": "Vunesp",
  "fonte": "Vunesp · TJ-RS · Juiz de Direito · 2018"
 },
 {
  "enunciado": "O Município “X” exige, por meio de lei, a prova de quitação dos tributos municipais por parte das empresas interessadas em assinar contratos de fornecimento de bens ao Município, por meio da apresentação de certidão negativa. Em determinada contratação, a empresa “Y” apresentou certidão na qual constavam três débitos: um ainda não vencido; um em curso de cobrança executiva em foi efetivada a penhora; e outro incluído em parcelamento vigente. A respeito da situação hipotética, é correto afirmar, com base no Código Tributário Nacional (CTN), que",
  "alternativas": [
   "é inconstitucional a exigência de prova de quitação dos tributos municipais como condição para a contratação com o Poder Público, ainda que a exigência esteja prevista em lei.",
   "a certidão apresentada pela empresa não tem capacidade de suprir a prova de quitação dos tributos, uma vez que é exigível o crédito pendente de execução, mesmo diante da garantia da dívida.",
   "a apresentação da certidão com os débitos mencionados na situação deverá surtir os mesmos efeitos da certidão negativa de tributos municipais, uma vez que as situações dos créditos podem ser descritas como casos de exclusão do crédito tributário.",
   "a certidão apresentada pela empresa não tem capacidade de suprir a prova de quitação dos tributos, uma vez que a certidão aponta a existência de crédito vincendo ainda não pago, impugnado ou parcelado.",
   "a apresentação da certidão com os débitos mencionados na situação deverá surtir os mesmos efeitos da certidão negativa de tributos municipais, por expressa determinação do CTN."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Tem os mesmos efeitos da certidão negativa a certidão positiva que aponta créditos não vencidos, em execução com penhora efetivada ou com exigibilidade suspensa (CTN, art. 206). A lei pode exigir prova de quitação para contratar com o poder público (art. 205), e o crédito com exigibilidade suspensa não está excluído, apenas não pode ser cobrado por enquanto.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "Dispõe o Código Tributário Nacional que a lei poderá exigir que a prova da quitação de determinado tributo, quando exigível, seja feita por certidão negativa, expedida à vista de requerimento do interessado, que contenha todas as informações necessárias à identificação de sua pessoa, domicílio fiscal e ramo de negócio ou atividade e indique o período a que se refere o pedido. Nesse sentido, é correto afirmar que",
  "alternativas": [
   "tem efeito de negativa a certidão de que conste a existência de créditos em curso de cobrança executiva em que tenha sido efetivada a penhora.",
   "a certidão negativa expedida com dolo ou fraude, que contenha erro contra a Fazenda Pública, responsabiliza solidariamente o funcionário que a expedir, pelo crédito tributário e juros de mora acrescidos.",
   "ainda que se trate de prática de ato indispensável para evitar a caducidade de direito não será dispensada a prova de quitação de tributos.",
   "a certidão negativa será expedida a requerimento de qualquer interessado, devendo ser fornecida no prazo máximo de 15 dias úteis.",
   "a certidão de que conste a existência de créditos cuja exigibilidade esteja suspensa, não tem os mesmos efeitos de certidão negativa."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Tem efeito de negativa a certidão que registra crédito em execução com penhora efetivada (CTN, art. 206), a chamada certidão positiva com efeitos de negativa. A certidão deve ser expedida em até 10 dias (art. 205, parágrafo único), é dispensada para ato indispensável a evitar a caducidade de direito (art. 207), e quem expede certidão com dolo ou fraude responde pessoalmente (art. 208).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São José do Rio Preto-SP · Procurador do Município · 2019"
 },
 {
  "enunciado": "Em relação à execução fiscal, é correto afirmar:",
  "alternativas": [
   "A inscrição, que se constitui no ato de controle administrativo da legalidade, será feita pelo órgão competente para apurar a liquidez e certeza do crédito e suspenderá a prescrição, para todos os efeitos de direito, por 360 dias, ou até a distribuição da execução fiscal, se esta ocorrer antes de findo aquele prazo.",
   "A Dívida Ativa regularmente inscrita goza da presunção absoluta de certeza e liquidez, não podendo ser ilidida por terceiros interessados.",
   "O despacho do Juiz que deferir a inicial importa em ordem para: arresto se não for paga a dívida, nem garantida a execução, por meio de depósito, fiança ou seguro garantia, dispensada em tal circunstância a avaliação dos bens.",
   "O termo ou auto de penhora conterá, também, a avaliação dos bens penhorados, efetuada por quem o lavrar e, se não houver, na Comarca, avaliador oficial ou este não puder apresentar o laudo de avaliação no prazo de 30 (trinta) dias, será nomeada pessoa ou entidade habilitada a critério do Juiz.",
   "Na execução por carta, os embargos do executado serão oferecidos no Juízo deprecado, que os remeterá ao Juízo deprecante, para instrução e julgamento, e, quando os embargos tiverem por objeto vícios ou irregularidades de atos do próprio Juízo deprecado, caber-lhe-á unicamente o julgamento dessa matéria."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Na execução por carta, os embargos são oferecidos no juízo deprecado e remetidos ao deprecante para julgamento, salvo quando tratarem de vícios dos atos do próprio deprecado (Lei 6.830/1980, art. 20). A suspensão de 180 dias pela inscrição (art. 2º, § 3º) não vale para créditos tributários, cuja prescrição é matéria do CTN, e a presunção de certeza da dívida ativa é relativa (CTN, art. 204).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Santos-SP · Procurador do Município · 2021"
 },
 {
  "enunciado": "A importância de crédito tributário pode ser consignada judicialmente pelo sujeito passivo, no caso de",
  "alternativas": [
   "qualquer situação em que o sujeito passivo julgue mais conveniente o pagamento em juízo, em detrimento do pagamento na forma indicada pela Administração.",
   "conversão em renda de valores previamente depositados para garantia de execução fiscal movida pela Fazenda Pública.",
   "subordinação de recebimento do pagamento pela Administração ao cumprimento de obrigação acessória.",
   "exigência, por mais de uma pessoa jurídica de direito público, de tributos distintos sobre um mesmo fato gerador.",
   "subordinação, mediante lei, ao recebimento do pagamento em rede arrecadadora bancária ao invés do recebimento direto em dinheiro em repartição pública."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. A consignação em pagamento cabe quando o Fisco subordina o recebimento ao cumprimento de obrigação acessória, ao pagamento de outro tributo ou de penalidade, ou a exigências sem fundamento legal, e também quando mais de um ente exige tributo idêntico sobre o mesmo fato (CTN, art. 164).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de São Roque-SP · Advogado · 2020"
 },
 {
  "enunciado": "Em execução fiscal, Antônio, sócio- gerente de empresa contribuinte encerrada de forma irregular, é responsabilizado, nos termos do art. 135, III, do Código Tributário Nacional, por crédito tributário, cujo fato gerador ocorrera quatro anos antes da citação pessoal de Antônio. Como defesa, Antônio aduz, em exceção de pré-executividade, que o inadimplemento do crédito tributário exequendo não decorreu de fato que lhe pudesse ser imputado. Com base na jurisprudência do Superior Tribunal de Justiça, é correto afirmar que a exceção de pré-executividade",
  "alternativas": [
   "é cabível para excluir o sócio, pois a execução fiscal fora ajuizada contra a empresa contribuinte, sendo inviável a responsabilização posterior ao ajuizamento.",
   "não é cabível, pois, em se tratando de matéria de defesa do sócio responsabilizado, pode ser aduzida somente por meio de recurso contra o despacho que o incluiu no polo passivo da execução.",
   "é cabível, pois, em se tratando de responsabilidade do sócio, todos os fundamentos do responsabilizado podem ser apreciados de ofício pelo juiz.",
   "é cabível, desde que o crédito exequendo tenha sido constituído de ofício, circunstância em que a ausência de culpa do responsável pode ser alegada por qualquer meio processual.",
   "não é cabível, pois tem por causa matéria de fato, insuscetível de conhecimento de ofício pelo juiz, demandando prova que não pode ser produzida pelo meio processual utilizado."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A exceção de pré-executividade cabe apenas para matérias que o juiz pode conhecer de ofício e que não exijam dilação probatória (Súmula 393 do STJ). Alegar que o inadimplemento não decorreu de ato do sócio exige prova e deve ser discutido em embargos. A dissolução irregular autoriza o redirecionamento ao sócio-gerente (Súmula 435 do STJ).",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 }
]);
  EXAME("tributario-9", [
 {
  "enunciado": "Em determinado município, uma associação de produtores rurais solicitou que o prefeito editasse lei afastando a incidência do ITR para os munícipes que tivessem idade igual ou superior a sessenta e cinco anos e fossem proprietários de pequenas glebas rurais, assim entendidas as propriedades de dimensão inferior a trezentos hectares. O prefeito, favorável ao pedido, decidiu consultar a procuradoria municipal acerca da viabilidade jurídica dessa norma. Com relação a essa situação hipotética, assinale a opção correta de acordo com as normas constitucionais e a legislação tributária vigente.",
  "alternativas": [
   "O ITR é um imposto da União e, por conseguinte, é vedado atribuir aos municípios, que não detêm competência para legislar sobre essa matéria, a responsabilidade por sua fiscalização.",
   "Cabe ao município a competência legislativa sobre o ITR, podendo ele instituir hipóteses de isenção e de não incidência.",
   "O ITR é um imposto de competência da União, não podendo o município reduzi-lo ou adotar qualquer renúncia fiscal.",
   "A CF prevê a imunidade fiscal para os proprietários de pequenas glebas rurais que tenham idade igual ou superior a sessenta e cinco anos."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. O ITR é imposto da União. O Município pode optar por fiscalizá-lo e cobrá-lo, ficando com toda a arrecadação, mas isso não pode implicar redução do imposto nem qualquer renúncia fiscal (CF, art. 153, § 4º, III). A competência para legislar continua federal, e a imunidade constitucional do ITR protege pequenas glebas de quem não possui outro imóvel, sem relação com a idade (art. 153, § 4º, II).",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · Prefeitura de Belo Horizonte · Procurador do Município · 2017"
 },
 {
  "enunciado": "Segundo o mais recente entendimento do Supremo Tribunal Federal em matéria tributária, é correto afirmar que",
  "alternativas": [
   "é inconstitucional a inclusão do Imposto sobre Operações relativas à Circulação de Mercadorias e sobre Prestações de Serviços de Transporte Interestadual e Intermunicipal e de Comunicação (ICMS) na base de cálculo da contribuição previdenciária sobre a receita bruta.",
   "é inconstitucional a inclusão do ICMS, quando destacado, na base de cálculo do Programa de Integração Social e da Contribuição para o Financiamento da Seguridade Social.",
   "é constitucional que estados e o Distrito Federal instituam o imposto de transmissão causa mortis e doação nas hipóteses referidas no inciso III do § 1.º do art. 155 da Constituição Federal de 1988 (heranças e doações no exterior) sem a intervenção da lei complementar exigida pelo referido dispositivo constitucional.",
   "é inconstitucional que lei estadual ou distrital, com amparo em convênio do Conselho Nacional de Política Fazendária, conceda remissão de créditos de ICMS oriundos de benefícios fiscais anteriormente julgados inconstitucionais.",
   "é constitucional a instituição de alíquotas de ICMS sobre as operações de energia elétrica e os serviços de telecomunicação em patamar superior ao aplicado às operações em geral, não incidindo o princípio da seletividade."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. No Tema 69, o STF decidiu que o ICMS destacado na nota não integra a base de cálculo do PIS e da Cofins, porque não é receita do contribuinte. Para a contribuição previdenciária sobre a receita bruta (CPRB), a conclusão foi a oposta: o ICMS integra a base (Tema 1.048). Atualize: PIS e Cofins deixam de existir em 2027, substituídos pela CBS.",
  "banca": "Cebraspe",
  "fonte": "Cebraspe · PGE-PA · Procurador do Estado · 2022"
 },
 {
  "enunciado": "De acordo com a Constituição Federal, o ICMS incide em operações que destinem",
  "alternativas": [
   "combustíveis líquidos e lubrificantes derivados de petróleo a estabelecimento filial, localizado em outro Estado.",
   "gasolina a estabelecimento de empresa coligada, localizada em outro Estado, sem a finalidade de ser utilizada como combustível em veículos automotores terrestres, em aeronaves ou embarcações.",
   "lubrificantes derivados de petróleo a estabelecimento filial, localizado em outro Estado, salvo disposição de lei complementar em contrário.",
   "ao exterior lubrificante produzido integralmente com óleo de origem vegetal.",
   "óleo de origem vegetal a destinatário localizado em outro Estado, com o fim único e específico de ser utilizado como lubrificante."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. A imunidade do art. 155, § 2º, X, b, alcança operações interestaduais com petróleo, lubrificantes e combustíveis derivados de petróleo e energia elétrica. Óleo vegetal não é derivado de petróleo e, por isso, não está protegido, ainda que usado como lubrificante.",
  "banca": "FCC",
  "fonte": "FCC · TJ-AL · Juiz de Direito · 2019"
 },
 {
  "enunciado": "O imposto sobre transmissão causa mortis e doação, de quaisquer bens ou direitos (ITCD) é da competência dos Estados e do Distrito Federal. De acordo com a Constituição Federal,",
  "alternativas": [
   "em nenhuma hipótese parte de sua arrecadação pertencerá aos Municípios.",
   "na doação de bem imóvel e da riquíssima mobília que nele se encontra, tudo localizado no território nacional, o ITCD incidirá, integral e necessariamente, a favor do Estado em que esse bem imóvel se encontrar localizado.",
   "no caso de permuta de bens imóveis localizados em diferentes Estados da federação, o ITCD incidente sobre a eventual diferença de valores venais entre os dois, ainda que haja torna, será de competência do Estado em que se localizar o imóvel de maior valor venal.",
   "as alíquotas máxima e mínima desse imposto serão fixadas por meio de lei complementar.",
   "a competência para instituição desse imposto será regulada por lei complementar, desde que se trate de transmissão por doação de direito relativo a bem imóvel situado no Brasil, e o donatário do bem seja domiciliado ou residente no exterior."
  ],
  "gabarito": 0,
  "comentario": "Gabarito A. Não há repartição da receita do ITCMD com os Municípios. Na doação de imóvel o imposto é do Estado da situação do bem, mas a mobília (bem móvel) segue a regra do domicílio do doador (art. 155, § 1º, II), por isso a B erra. Permuta de imóveis é onerosa e sujeita ao ITBI. As alíquotas máximas são fixadas pelo Senado. A EC 132/2023 tornou o ITCMD obrigatoriamente progressivo (art. 155, § 1º, VI).",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "O imposto sobre a prestação de serviços de qualquer natureza (ISSQN) é um tributo da competência municipal. De acordo com a Constituição Federal e com a Lei Complementar no 116, de 31 de julho de 2003,",
  "alternativas": [
   "o ISSQN incide sobre a prestação de serviços relativos à organização de festas e recepções (bufês), inclusive sobre a alimentação e as bebidas fornecidas, sempre que o prestador do serviço também for o fornecedor dos alimentos e bebidas.",
   "a base de cálculo do ISSQN, na prestação de serviços de transporte intermunicipal, é o preço do serviço.",
   "o fato gerador do ISSQN, na prestação onerosa de serviço de comunicação, feita por qualquer meio, ocorre no momento da prestação, ainda que o destinatário da comunicação não a receba ou se recuse a recebê-la.",
   "os serviços mencionados na lista anexa à referida Lei Complementar não ficam sujeitos ao ICMS, ainda que sua prestação envolva fornecimento de mercadorias, ressalvadas as exceções expressas na referida lista.",
   "o contribuinte do ISSQN, na prestação de serviços de transporte interestadual, é o prestador do serviço."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. Os serviços da lista anexa à LC 116/2003 ficam sujeitos só ao ISS, ainda que envolvam fornecimento de mercadorias, salvo as exceções expressas na lista (art. 1º, § 2º). No bufê, alimentos e bebidas ficam sujeitos ao ICMS (item 17.11); transporte intermunicipal e interestadual e comunicação são campo do ICMS. Atualize: ISS e ICMS serão substituídos pelo IBS até 2033.",
  "banca": "FCC",
  "fonte": "FCC · TJ-GO · Juiz de Direito · 2021"
 },
 {
  "enunciado": "Empresa Alfa, com estabelecimento único no Município de Diadema, contrata a empresa Beta, com estabelecimento único no Município de São Bernardo do Campo, para a demolição de edifício localizado no Município de São Caetano do Sul. Consideradas as regras sobre o aspecto espacial do Imposto Sobre Serviços de Qualquer Natureza – ISSQN, conforme a Lei Complementar Federal no 116, de 2003, é correto afirmar que o ISSQN será devido",
  "alternativas": [
   "para,o Município de São Caetano do Sul, local da prestação do serviço, se, e somente se, o prestador do serviço lá estiver inscrito.",
   "para o Município de Diadema, local do estabelecimento tomador do serviço, se, e somente se, houver previsão na lei municipal de responsabilização do tomador do serviço.",
   "para o Município de São Caetano do Sul, local da prestação do serviço.",
   "para o Município de Diadema, local do estabelecimento tomador do serviço.",
   "para o Município de São Bernardo do Campo, local do estabelecimento prestador do serviço."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Na demolição, o ISS é devido no local da prestação do serviço, isto é, onde está a obra demolida (LC 116/2003, art. 3º, IV). É uma das exceções à regra geral, que é o local do estabelecimento do prestador.",
  "banca": "Vunesp",
  "fonte": "Vunesp · PGE-SP · Procurador do Estado · 2018"
 },
 {
  "enunciado": "De acordo com o teor de Súmula do STJ, a incidência do IPTU (Imposto sobre a Propriedade Predial e Territorial Urbana) sobre imóvel situado em área considerada pela lei local como urbanizável ou de expansão urbana",
  "alternativas": [
   "condiciona-se ao requisito mínimo da existência de meio-fio, com canalização de águas pluviais, e abastecimento de água mantido pelo Poder Público.",
   "depende da existência de rede de iluminação pública e sistema de esgotos sanitários construídos e mantidos pelo Poder Público.",
   "não está condicionada à existência dos melhoramentos elencados pelo Código Tributário Nacional para fins do referido imposto.",
   "depende da existência de pelo menos dois melhoramentos construídos e mantidos pelo Poder Público, tais como escola primária ou posto de saúde a uma distância máxima de três quilômetros do imóvel considerado.",
   "condiciona-se à existência mínima de abastecimento de água e de sistema de esgotos sanitários, construídos e mantidos pelo Poder Público."
  ],
  "gabarito": 2,
  "comentario": "Gabarito C. Em área considerada pela lei municipal como urbanizável ou de expansão urbana, o IPTU incide mesmo sem os melhoramentos do art. 32, § 1º, do CTN (Súmula 626 do STJ). A exigência de pelo menos dois melhoramentos vale para a zona urbana comum.",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Valinhos-SP · Procurador do Município · 2019"
 },
 {
  "enunciado": "A respeito dos impostos estaduais e municipais, é correto afirmar:",
  "alternativas": [
   "O Imposto de Transmissão Inter Vivos de Bens Imóveis (ITBI) e o Imposto sobre Propriedade Territorial Urbana (IPTU), instituídos pelo município, podem, ambos, ser progressivos com base no valor venal do imóvel, em homenagem ao princípio da capacidade contributiva.",
   "O Estado-Membro pode instituir Imposto sobre Transmissão Causa Mortis e Doação (ITCMD) progressivo, com base no valor da doação ou da sucessão causa morte.",
   "O Imposto sobre Circulação de Mercadorias e Serviços (ICMS) incide sobre a alienação de salvados de sinistro pelas seguradoras, pois tais exercem atividade empresarial.",
   "O Imposto sobre Circulação de Mercadorias e Serviços (ICMS) não incide sobre a importação de veículos do exterior por pessoas físicas que não exercem atividade empresarial, ainda que exista lei estadual com essa previsão.",
   "O Imposto sobre Serviços de Qualquer Natureza (ISS) incide sobre a operação exclusiva de locação de bens móveis."
  ],
  "gabarito": 1,
  "comentario": "Gabarito B. O STF admitiu o ITCMD progressivo (RE 562.045, Tema 21), e a EC 132/2023 passou a exigir a progressividade em razão do valor da transmissão (art. 155, § 1º, VI). O IPTU pode ser progressivo pelo valor desde a EC 29/2000, mas o ITBI não (Súmula 656 do STF). Não incide ICMS sobre salvados vendidos pela seguradora (SV 32), incide ICMS na importação por pessoa física após a EC 33/2001 e não incide ISS sobre locação pura de bens móveis (SV 31).",
  "banca": "FCC",
  "fonte": "FCC · TJ-MS · Juiz de Direito · 2020"
 },
 {
  "enunciado": "Assinale a assertiva que se encontra em consonância com Súmula Vinculante do Supremo Tribunal Federal em matéria tributária.",
  "alternativas": [
   "É inconstitucional a adoção, no cálculo do valor de taxa, de um ou mais elementos da base de cálculo própria de determinado imposto, ainda que não haja integral identidade entre uma base e outra.",
   "É constitucional a incidência do Imposto sobre Serviços de Qualquer Natureza – ISS sobre operações de locação de bens móveis.",
   "O ICMS incide sobre alienação de salvados de sinistro pelas seguradoras.",
   "O serviço de iluminação pública pode ser remunerado mediante taxa.",
   "Norma legal que altera o prazo de recolhimento de obrigação tributária não se sujeita ao princípio da anterioridade."
  ],
  "gabarito": 4,
  "comentario": "Gabarito E. Norma que apenas altera o prazo de recolhimento não se sujeita à anterioridade (Súmula Vinculante 50). As demais contrariam outras súmulas: a taxa pode usar um ou mais elementos da base de impostos, sem identidade total (SV 29); não incide ISS na locação de bens móveis (SV 31); não incide ICMS na venda de salvados (SV 32); e a iluminação pública não pode ser custeada por taxa (SV 41).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Valinhos-SP · Procurador do Município · 2019"
 },
 {
  "enunciado": "O imposto de competência da União que, nas condições previstas constitucionalmente, os Municípios podem optar por fiscalizar e cobrar é o que incide sobre",
  "alternativas": [
   "operações de crédito, câmbio e seguro, ou relativas a títulos ou valores mobiliários.",
   "renda e proventos de qualquer natureza.",
   "produtos industrializados.",
   "propriedade territorial rural.",
   "grandes fortunas."
  ],
  "gabarito": 3,
  "comentario": "Gabarito D. O único imposto federal que o Município pode optar por fiscalizar e cobrar é o ITR, ficando com 100% da arrecadação, desde que não reduza o imposto nem conceda renúncia (CF, arts. 153, § 4º, III, e 158, II).",
  "banca": "Vunesp",
  "fonte": "Vunesp · Prefeitura de Valinhos-SP · Procurador do Município · 2019"
 }
]);
})();
