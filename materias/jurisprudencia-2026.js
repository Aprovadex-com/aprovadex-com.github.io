// Jurisprudência de 2026: julgados do STF e do STJ divulgados nos informativos de fevereiro a junho de 2026.
// Fonte: compilações mensais "Informativos em Dia" do repositório de materiais; as teses estão reescritas com redação própria.
// Cada julgado entra no fim do resumo do tópico correspondente, em uma seção própria, e gera uma questão de Certo ou Errado
// acrescentada ao final das questões do tópico (sem alterar a numeração das existentes).
(function () {
  const J = {
    // ---------- Direito Penal ----------
    "penal-pessoa": [
      ["É constitucional o aumento de pena do art. 141, II, do CP para os crimes contra a honra praticados contra funcionário público em razão de suas funções. Para o STF, a regra protege também a credibilidade da Administração e não ofende a liberdade de expressão.", "STF, ADPF 338, fev. 2026",
       "Segundo o STF, a causa de aumento para os crimes contra a honra de funcionário público, em razão de suas funções, é inconstitucional por violar a liberdade de expressão.", false],
      ["A agravante do art. 61, II, f, do CP (violência contra a mulher) não se aplica à lesão do art. 129, § 13, porque a condição de mulher e a violência de gênero já integram o tipo. O Tema 1.197, que admite a agravante com o § 9º, não vale aqui.", "STJ, REsp 2.247.908, abr. 2026",
       "Na lesão corporal praticada contra a mulher por razões da condição do sexo feminino (art. 129, § 13), incide também a agravante do art. 61, II, f, do CP.", false],
      ["A violência psicológica contra a mulher (art. 147-B do CP) não exige dano psíquico: basta o dano emocional, que pode ser provado por qualquer meio, sem perícia.", "STJ, Corte Especial, Inq 1.802, maio 2026",
       "Para o STJ, a configuração do crime de violência psicológica contra a mulher dispensa prova pericial de dano psíquico.", true]
    ],
    "penal-patrimonio": [
      ["Receber benefício previdenciário sem fraude no preenchimento dos requisitos não é vantagem indevida e não configura o estelionato previdenciário (art. 171, § 3º).", "STJ, AgRg no REsp 2.230.017, dez. 2025",
       "O recebimento de benefício previdenciário cujos requisitos legais foram preenchidos sem fraude configura estelionato previdenciário se o segurado omitir informação irrelevante.", false],
      ["O agente surpreendido ainda dentro do estabelecimento, com os bens na mochila, não chegou a inverter a posse: há tentativa de furto, não consumação.", "STJ, AgRg no AgRg no AREsp 3.063.890, mar. 2026",
       "Para o STJ, o agente surpreendido dentro da loja com as mercadorias escondidas na mochila responde por furto tentado.", true]
    ],
    "penal-iter": [
      ["Quem começa a romper o obstáculo e não consegue subtrair por circunstâncias alheias à sua vontade já iniciou a execução: há tentativa de furto qualificado, e não ato preparatório.", "STJ, AgRg no REsp 2.255.737, abr. 2026",
       "O início do rompimento de obstáculo, sem subtração de bens, é mero ato preparatório e não é punível.", false]
    ],
    "penal-fe-publica": [
      ["A folha de respostas do Exame de Ordem da OAB é documento público para fins penais.", "STJ, AgRg no REsp 1.977.628, Inf. 878",
       "A folha de respostas do Exame de Ordem é documento particular, por ser a OAB entidade sem vínculo com a Administração.", false]
    ],
    "penal-incolumidade": [
      ["A milícia privada (art. 288-A do CP) exige vínculo estável e permanente, que pode ser extraído da narrativa dos fatos, ainda que nem todos os integrantes estejam identificados e que as instâncias ordinárias não usem as palavras \"estabilidade\" e \"permanência\".", "STJ, AgRg no HC 922.420, abr. 2026",
       "A condenação por constituição de milícia privada exige a identificação nominal de todos os integrantes do grupo.", false]
    ],
    "penal-dignidade-sexual": [
      ["Se a vítima retira o consentimento durante o ato e o agente continua mediante força física, há a violência do estupro (art. 213), ainda que a relação tenha começado de forma consentida.", "STJ, maio 2026",
       "Iniciado o ato sexual com consentimento, o dissenso superveniente da vítima não pode caracterizar estupro.", false],
      ["No assédio sexual, a ameaça de prejudicar ou a promessa de favorecer a vítima não são elementares; o intuito sexual pode estar implícito nos atos do agente.", "STJ, Corte Especial, Inq 1.802, Inf. 894",
       "Segundo o STJ, a ameaça de prejuízo ou a promessa de vantagem à vítima não são elementares do crime de assédio sexual.", true]
    ],
    "penal-adm": [
      ["A insignificância não se aplica aos crimes contra a Administração Pública (Súmula 599 do STJ), inclusive na corrupção passiva majorada, ainda que a vantagem seja de pequeno valor.", "STJ, REsp 2.258.036, Inf. 890",
       "Na corrupção passiva, o pequeno valor da vantagem indevida autoriza a aplicação do princípio da insignificância.", false]
    ],
    "penal-dosimetria": [
      ["A orfandade de filhos menores da vítima de homicídio justifica a valoração negativa das consequências do crime na pena-base (Tema 1.394 do STJ).", "STJ, Terceira Seção, REsp 2.195.921, maio 2026",
       "Para o STJ, o fato de a vítima de homicídio deixar filhos menores permite elevar a pena-base pelas consequências do crime.", true],
      ["Roubar motorista de aplicativo, sabendo que ele trabalhava, revela maior reprovabilidade e permite valorar negativamente a culpabilidade.", "STJ, REsp 2.245.209, mar. 2026",
       "O fato de a vítima do roubo ser motorista de aplicativo em serviço é irrelevante para a fixação da pena-base.", false]
    ],
    "penal-concurso-crimes": [
      ["Não há continuidade delitiva entre apropriação indébita previdenciária (art. 168-A) e sonegação de contribuição previdenciária (art. 337-A): são crimes de espécies diferentes (Tema 1.353 do STJ).", "STJ, Terceira Seção, REsp 2.094.362, jun. 2026",
       "É possível reconhecer crime continuado entre apropriação indébita previdenciária e sonegação de contribuição previdenciária, por protegerem o mesmo bem jurídico.", false]
    ],
    "penal-sursis-lc": [
      ["Para o livramento condicional na associação para o tráfico (art. 35 da Lei 11.343/2006), aplica-se a fração especial do art. 44, parágrafo único, da Lei de Drogas (Tema 1.355 do STJ).", "STJ, Terceira Seção, REsp 2.073.971, jun. 2026",
       "O condenado por associação para o tráfico obtém livramento condicional com as frações gerais do art. 83 do CP, e não com a da Lei de Drogas.", false]
    ],
    "penal-punibilidade": [
      ["A redução pela metade do prazo prescricional (art. 115 do CP) aplica-se ao réu que tem mais de 70 anos na data do acórdão que altera substancialmente a sentença condenatória.", "STJ, RHC 219.766, Inf. 876",
       "A redução do prazo prescricional para o maior de 70 anos pode considerar a idade na data do acórdão que modifica substancialmente a sentença.", true]
    ],
    "penal-penas": [
      ["Na mesma execução, é possível aplicar percentuais de progressão diferentes para cada condenação, respeitando a lei mais favorável a cada uma: retroatividade do Pacote Anticrime onde ele beneficia e ultratividade da redação anterior do art. 112 da LEP onde ela beneficia (Tema 1.354 do STJ).", "STJ, Terceira Seção, REsp 2.037.377, jun. 2026",
       "Em execução com várias condenações, deve-se aplicar um único percentual de progressão para todas as penas.", false],
      ["A aprovação no ENEM ou no ENCCEJA durante a pena dá direito à remição, ainda que o preso já tivesse concluído aquele nível de ensino, mas o mesmo fato educacional não pode ser usado duas vezes na mesma execução (Tema 1.357 do STJ).", "STJ, Terceira Seção, REsp 2.072.985, jun. 2026",
       "O preso que concluiu o ensino médio antes da prisão não tem direito à remição pela aprovação no ENEM durante o cumprimento da pena.", false]
    ],
    // ---------- Processo Penal ----------
    "pp-competencia": [
      ["O membro do Ministério Público estadual tem foro no Tribunal de Justiça (CF, art. 96, III) mesmo por crimes sem relação com o cargo.", "STF, Rcl 84.738 AgR, abr. 2026",
       "O foro do promotor de justiça no Tribunal de Justiça se limita aos crimes praticados no exercício do cargo e em razão dele.", false],
      ["O STJ é competente para julgar as autoridades vitalícias do art. 105, I, a, da CF (desembargadores, membros de tribunais de contas) por qualquer crime, ainda que não relacionado à função.", "STJ, Corte Especial, abr. 2026",
       "Para a Corte Especial do STJ, desembargador que pratica crime sem relação com a função é julgado pelo STJ.", true],
      ["A procedência estrangeira dos insumos, por si só, não atrai a Justiça Federal: é preciso demonstrar a internacionalidade da conduta e o interesse da União.", "STJ, RHC 234.894, jun. 2026",
       "Basta a origem estrangeira dos insumos usados no crime para fixar a competência da Justiça Federal.", false]
    ],
    "pp-provas": [
      ["São nulas as provas obtidas, nos crimes sexuais, com violação dos direitos fundamentais da vítima por ação ou omissão dos atores processuais, e a nulidade alcança as provas derivadas.", "STF, ARE 1.541.125, jun. 2026",
       "Segundo o STF, a violação de direitos fundamentais da vítima de crime sexual durante a produção da prova gera nulidade que se estende às provas derivadas.", true],
      ["Relatório policial feito com ferramenta de inteligência artificial generativa não tem confiabilidade mínima para servir de prova no processo penal.", "STJ, HC 1.059.475, abr. 2026",
       "Relatório de investigação produzido com inteligência artificial generativa é prova válida, desde que assinado pelo investigador.", false],
      ["Havendo dúvida razoável sobre a integridade e a autenticidade da prova digital, é necessária perícia. A cópia por espelhamento com código hash garante a integridade, e o policial pode fazer a coleta preliminar de dados do celular durante a busca, sem perito.", "STJ, AgRg no HC 1.014.212 (fev. 2026) e Corte Especial, Inq 1.674 (maio 2026)",
       "A extração preliminar de dados de celular pelo policial durante o cumprimento de mandado de busca exige a presença imediata de perito oficial.", false],
      ["A fuga do suspeito para dentro de casa ao perceber a aproximação policial configura fundadas razões para o ingresso no domicílio, em adequação ao entendimento do STF.", "STJ, AgRg no HC 1.035.519, Inf. 885",
       "Para o STJ, em adequação ao STF, a fuga para o interior do imóvel ao avistar a polícia pode justificar a entrada sem mandado.", true],
      ["A comunicação à polícia, por profissional de saúde, de fatos protegidos pelo sigilo profissional em caso de aborto é prova ilícita e contamina as provas derivadas.", "STJ, HC 1.000.918, Inf. 888",
       "A notícia de aborto levada à polícia pelo médico que atendeu a paciente é prova lícita, por se tratar de crime de ação pública.", false],
      ["A prisão em flagrante ilegal, fora das hipóteses do art. 302 do CPP, contamina os elementos que dela derivam; o consentimento do investigado ou a autorização judicial posterior não rompem esse nexo.", "STJ, AgRg no HC 1.041.047, abr. 2026",
       "A autorização judicial posterior convalida as provas obtidas a partir de prisão em flagrante ilegal.", false]
    ],
    "pp-prisoes": [
      ["Se a autoria depende de dados digitais ainda não periciados, a proporcionalidade recomenda substituir a preventiva por cautelares diversas até a conclusão da perícia.", "STJ, AgRg no HC 1.014.212, fev. 2026",
       "Para o STJ, a pendência de perícia sobre os dados digitais que sustentam a autoria pode recomendar a troca da preventiva por medidas cautelares diversas.", true]
    ],
    "pp-inquerito": [
      ["A instauração de inquérito judicial por autoridade administrativa, como o Corregedor-Geral de Justiça, para apurar crimes viola o sistema acusatório e é nula desde a origem; a persecução cabe ao Ministério Público e à polícia.", "STJ, Inf. 889",
       "O Corregedor-Geral de Justiça pode instaurar inquérito para apurar crimes praticados por particulares no âmbito do Judiciário.", false],
      ["A demora injustificada e prolongada para concluir inquérito de baixa complexidade compromete a legitimidade da persecução e pode afastar a justa causa para a denúncia.", "STJ, AgRg no AREsp 3.164.204, abr. 2026",
       "A duração excessiva e injustificada do inquérito policial é irrelevante para a análise da justa causa.", false]
    ],
    "pp-procedimentos": [
      ["Na fase de pronúncia, o tribunal não pode afastar o dolo e desclassificar o crime doloso contra a vida com base em análise aprofundada das provas, sob pena de usurpar a competência do júri.", "STJ, abr. 2026",
       "Na fase do judicium accusationis, o tribunal pode desclassificar o crime após exame exauriente das provas sobre o elemento subjetivo.", false],
      ["O adiamento do júri pela ausência dos advogados não pode ser punido com multa: a Lei 14.752/2023 retirou a multa do art. 265 do CPP, e eventual falta ética é apurada pela OAB.", "STJ, maio 2026",
       "Após a Lei 14.752/2023, o juiz pode aplicar multa ao advogado que abandona a sessão do júri.", false]
    ],
    "pp-recursos": [
      ["A revisão criminal por prova nova (art. 621, III) exige prova produzida em juízo, sob contraditório, que mostre com segurança a inocência. Nos crimes sexuais, a retratação da vítima não leva, por si só, à absolvição.", "STJ, abr. 2026",
       "A simples retratação da vítima em justificação criminal basta para a procedência da revisão criminal em crime sexual.", false]
    ],
    // ---------- Direito Administrativo ----------
    "administrativo-5": [
      ["Depois da Lei 14.230/2021, o inquérito civil de improbidade pode ser prorrogado uma única vez, por mais 365 dias, em ato fundamentado.", "STJ, REsp 2.181.090, nov. 2025",
       "O inquérito civil para apurar improbidade pode ser prorrogado sucessivamente, enquanto houver diligências pendentes.", false],
      ["Não cabe condenação por dano moral coletivo na ação de improbidade; a reparação extrapatrimonial coletiva deve ser buscada em ação civil pública.", "STJ, abr. 2026",
       "Após a Lei 14.230/2021, a ação de improbidade não é a via para condenar por dano moral coletivo.", true],
      ["Com o rol taxativo do art. 11 dado pela Lei 14.230/2021, a tortura praticada por agente público deixou de poder ser qualificada como improbidade por ofensa aos princípios.", "STJ, REsp 2.232.623, fev. 2026",
       "Mesmo após a Lei 14.230/2021, a tortura praticada por policial continua a configurar improbidade por violação aos princípios.", false],
      ["No enriquecimento ilícito por evolução patrimonial incompatível com a renda, basta demonstrar relação mínima entre o acréscimo patrimonial e a atividade pública.", "STJ, REsp 2.256.539, maio 2026",
       "Para o STJ, a improbidade por evolução patrimonial incompatível dispensa prova do ato funcional específico que gerou a vantagem, bastando relação mínima com a atividade pública.", true]
    ],
    "administrativo-7": [
      ["É ilegal a condenação em PAD baseada em prova penal emprestada declarada ilícita, ainda que a ilicitude só tenha sido reconhecida depois do fim do processo disciplinar.", "STJ, Terceira Seção, AgRg na Rcl 47.632, dez. 2025",
       "Se a ilicitude da prova emprestada foi declarada após o fim do PAD, a punição baseada nela permanece válida.", false],
      ["A remoção por motivo de saúde (Lei 8.112/1990, art. 36, parágrafo único, III, b) é direito subjetivo e ato vinculado, desde que comprovada por junta médica oficial.", "STJ, abr. 2026",
       "A remoção do servidor por motivo de saúde do dependente, comprovada por junta médica oficial, é ato discricionário da Administração.", false],
      ["O adicional de insalubridade é devido desde o início do exercício da atividade insalubre, e não só a partir do laudo.", "STJ, REsp 2.182.926, maio 2026",
       "O adicional de insalubridade é devido apenas a partir da data do laudo pericial.", false],
      ["As vagas reservadas a pessoas negras incidem sobre o total de vagas do cargo, sem fracionamento por especialidade.", "STJ, Primeira Seção, MS 31.562, dez. 2025",
       "A reserva de vagas para candidatos negros deve ser calculada separadamente para cada área de especialização do cargo.", false],
      ["O piso nacional do magistério vale também para professores temporários da educação básica pública.", "STF, ARE 1.487.739, abr. 2026",
       "Segundo o STF, o piso salarial nacional do magistério alcança os professores contratados temporariamente.", true]
    ],
    "administrativo-9": [
      ["Continuidade delitiva e outros institutos penais só se aplicam às infrações administrativas se houver previsão expressa em lei.", "STJ, AREsp 2.642.744, fev. 2026",
       "Na ausência de lei, aplica-se por analogia a continuidade delitiva às infrações administrativas sancionadas pelo mesmo órgão.", false],
      ["A Administração não pode adiar indefinidamente a análise de recurso administrativo; a mora injustificada viola a razoável duração do processo.", "STJ, Primeira Seção, MS 31.431, nov. 2025",
       "A demora indefinida no julgamento de recurso administrativo viola a razoável duração do processo e pode ser corrigida por mandado de segurança.", true]
    ],
    "administrativo-4": [
      ["O art. 156, § 4º, da Lei 14.133/2021 não retroage para ilícitos anteriores a 30/12/2023, data em que o regime anterior foi revogado.", "STJ, REsp 2.211.999, Inf. 878",
       "As regras de sanção da Lei 14.133/2021 retroagem para alcançar ilícitos anteriores à revogação do regime antigo.", false]
    ],
    "administrativo-8": [
      ["É inconstitucional norma de constituição estadual que exige autorização da Assembleia Legislativa para conceder o uso de imóveis do Estado, por violar a separação de Poderes e a reserva de administração.", "STF, ADI 6.891, maio 2026",
       "Constituição estadual pode condicionar toda concessão de uso de bem imóvel estadual à prévia autorização legislativa.", false]
    ],
    "administrativo-6": [
      ["O prejuízo patrimonial individual do comprador de lote em loteamento irregular é de responsabilidade privada, apesar do dever do Município de fiscalizar o parcelamento.", "STJ, AgInt no REsp 1.721.679, mar. 2026",
       "O Município responde objetivamente pelos prejuízos individuais dos adquirentes de lotes em loteamento clandestino.", false]
    ],
    // ---------- Direito Tributário ----------
    "tributario-1": [
      ["Incide contribuição previdenciária patronal sobre o terço constitucional de férias gozadas (Tema 985 do STF), com efeitos a partir da publicação da ata do julgamento de mérito do STF.", "STJ, Primeira Seção, REsp 1.230.957, maio 2026",
       "Incide contribuição previdenciária patronal sobre o terço constitucional de férias gozadas.", true]
    ],
    "tributario-3": [
      ["É inconstitucional cobrar taxa pela emissão de atestado do Corpo de Bombeiros pedido para defesa de direitos ou esclarecimento de situação pessoal (CF, art. 5º, XXXIV, b).", "STF, ADI 7.448, dez. 2025",
       "O Estado pode cobrar taxa pela emissão de atestado dos bombeiros requerido para defesa de direito do cidadão.", false],
      ["Enquanto não houver nova lei complementar, o pedido de CEBAS deve ser examinado à luz do art. 14 do CTN.", "STJ, Primeira Seção, AgInt no MS 27.589, fev. 2026",
       "Na falta de lei complementar específica, os requisitos do art. 14 do CTN orientam a análise do pedido de CEBAS.", true]
    ],
    "tributario-5": [
      ["O art. 116, parágrafo único, do CTN depende de lei ordinária que fixe o procedimento: sem ela, é ilegal desconsiderar atos ou negócios com base apenas nesse dispositivo.", "STJ, maio 2026",
       "Para o STJ, a autoridade fiscal pode desconsiderar negócios jurídicos com base exclusiva no art. 116, parágrafo único, do CTN, sem lei de procedimento.", false]
    ],
    "tributario-6": [
      ["No parcelamento, a multa de mora incide até a data em que o contribuinte começa a pagar.", "STJ, AgInt no REsp 1.857.783, Inf. 878",
       "Em caso de parcelamento, a multa de mora é calculada até a data em que o contribuinte inicia o pagamento.", true]
    ],
    "tributario-7": [
      ["Havendo omissão de rendimentos na declaração do IRPF, a decadência segue o art. 173, I, do CTN.", "STJ, AgInt no REsp 2.198.124, mar. 2026",
       "Na omissão de rendimentos na declaração do IRPF, a decadência se conta da data do fato gerador, nos termos do art. 150, § 4º, do CTN.", false],
      ["Herdeiros ou espólio podem pedir a restituição do imposto de renda que o falecido não recebeu em vida, mesmo sem requerimento administrativo prévio dele.", "STJ, AgInt no AREsp 2.866.825, mar. 2026",
       "O espólio não tem legitimidade para pedir a restituição de IR pago a maior pelo falecido se este não a requereu em vida.", false],
      ["Débitos com vencimento posterior à publicação da Lei 14.740/2023 não entram no Programa de Autorregularização Incentivada, sob pena de anistia de infrações futuras.", "STJ, REsp 2.229.967, abr. 2026",
       "Programa de autorregularização pode alcançar débitos vencidos após a lei que o instituiu, porque a anistia pode abranger infrações futuras.", false],
      ["É inconstitucional prorrogar benefícios fiscais ou reduzir alíquotas de contribuição previdenciária sem estimativa prévia do impacto orçamentário e sem medidas de compensação.", "STF, ADI 7.633, abr. 2026",
       "Para o STF, a prorrogação de benefício fiscal exige estimativa do impacto orçamentário-financeiro.", true]
    ],
    "tributario-8": [
      ["A presunção de fraude do art. 185 do CTN não se aplica à usucapião, que é aquisição originária e não envolve alienação ou oneração.", "STJ, REsp 2.130.801, maio 2026",
       "A usucapião de imóvel de devedor inscrito em dívida ativa presume-se fraudulenta, nos termos do art. 185 do CTN.", false]
    ],
    "tributario-9": [
      ["A LC 194/2022, ao declarar essenciais energia e comunicações, suspendeu a eficácia das leis estaduais que fixavam para elas alíquotas de ICMS acima da geral.", "STF, ADI 7.716, mar. 2026",
       "Após a LC 194/2022, perderam eficácia as alíquotas majoradas de ICMS sobre energia elétrica e comunicações.", true],
      ["Incide IRPF sobre participação nos lucros, bônus, outplacement e compensação por stock options pagos a executivo na rescisão.", "STJ, REsp 1.409.762, Inf. 877",
       "As verbas de outplacement e bônus pagas ao executivo na rescisão têm natureza indenizatória e estão fora do IRPF.", false],
      ["A Lei Kandir bastava para a cobrança do DIFAL do ICMS nas operações interestaduais destinadas a consumidor final contribuinte antes da LC 190/2022 (Tema 1.369 do STJ).", "STJ, Primeira Seção, REsp 2.133.933, jun. 2026",
       "Antes da LC 190/2022, não era possível cobrar o DIFAL do ICMS em operação interestadual destinada a consumidor final contribuinte.", false],
      ["A exportação de produtos não tributados (NT na TIPI) não gera crédito presumido de IPI.", "STJ, REsp 1.726.185, Inf. 892",
       "A exportação de produto com notação NT na tabela do IPI gera crédito presumido do imposto.", false]
    ]
  };
  const todos = (window.MATERIAS || []).flatMap(m => m.topicos);
  for (const [id, lista] of Object.entries(J)) {
    const t = todos.find(x => x.id === id);
    if (!t) continue;
    t.resumo = (t.resumo || "") + `\n<h3>Jurisprudência de 2026 (informativos do STF e do STJ)</h3>\n<ul>\n` +
      lista.map(([tese, ref]) => `<li>${tese} <i>(${ref})</i></li>`).join("\n") + `\n</ul>\n`;
    t.questoes = (t.questoes || []).concat(lista.map(([tese, ref, enunciado, gabarito]) => ({
      tipo: "ce", enunciado, gabarito,
      comentario: (gabarito ? "Certo. " : "Errado. ") + tese + " (" + ref + ")",
      fonte: "Jurisprudência de 2026 · " + ref
    })));
  }
})();
