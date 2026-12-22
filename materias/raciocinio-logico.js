// Raciocínio Lógico e Matemática
// Teoria em texto próprio do Aprovadex. As questões de bancas reproduzem provas oficiais (art. 8º, IV, da Lei 9.610/1998), com comentários próprios.
(function () {
  const M = (window.MATERIAS = window.MATERIAS || []);
  if (M.some(x => x.id === "raciocinio-logico")) return;
  const banca = (fonte, enunciado, alternativas, gabarito, dif, comentario) => ({ tipo: "me", enunciado, alternativas, gabarito: "ABCDE".indexOf(gabarito), dif, comentario, fonte });
  const ce = (enunciado, gabarito, dif, comentario) => ({ tipo: "ce", enunciado, gabarito, dif, comentario, fonte: "Questão autoral do Aprovadex · estilo Cebraspe" });
  const fc = (enunciado, gabarito, comentario, e, x, p) => ({ tipo: "ce", enunciado, gabarito, comentario, explica: { e, x, p }, fonte: "Flashcard Aprovadex" });
  const TJSP18 = "VUNESP · TJ-SP · Escrevente Técnico Judiciário · 2018";
  const TJSP19 = "VUNESP · TJ-SP · Administrador Judiciário · 2019";
  const TJAM = "FGV · TJ-AM · Técnico Judiciário";
  const MINC = "FGV · Ministério da Cultura · Agente Administrativo";

  const topicos = [
  {
    id: "raciocinio-logico-1",
    titulo: "Proposições, conectivos e tabela-verdade",
    base: "Lógica proposicional",
    resumo: `
<p><b>Roteiro da aula.</b> Lógica de proposições é a parte mais cobrada de Raciocínio Lógico em concursos jurídicos. Vamos ver: (1) o que é proposição; (2) os conectivos; (3) a tabela-verdade de cada um; (4) tautologia, contradição e contingência; e (5) um quadro de revisão.</p>

<h3>1. Proposição</h3>
<p>Proposição é uma frase declarativa que pode ser julgada como <b>verdadeira ou falsa</b>, nunca as duas coisas ao mesmo tempo. "O réu foi absolvido" é proposição. Não são proposições as perguntas ("Quem venceu?"), as ordens ("Feche a porta"), as exclamações ("Que dia!") e as sentenças abertas, com variável indeterminada ("x + 2 = 5" ou "Ele é juiz"), porque não dá para atribuir um valor lógico a elas sem saber quem é x ou quem é "ele".</p>
<p>Proposição <b>simples</b> traz uma única ideia; proposição <b>composta</b> junta duas ou mais simples por meio de conectivos. As simples são representadas por letras minúsculas: p, q, r.</p>

<h3>2. Conectivos</h3>
<ul>
<li><b>Negação (~p):</b> "não p". Inverte o valor lógico.</li>
<li><b>Conjunção (p ∧ q):</b> "p e q". Também aparece como "mas", "porém", "embora".</li>
<li><b>Disjunção inclusiva (p ∨ q):</b> "p ou q".</li>
<li><b>Disjunção exclusiva (p ⊻ q):</b> "ou p, ou q", em que só um pode ocorrer.</li>
<li><b>Condicional (p → q):</b> "se p, então q". p é o antecedente (condição suficiente); q é o consequente (condição necessária).</li>
<li><b>Bicondicional (p ↔ q):</b> "p se, e somente se, q".</li>
</ul>

<h3>3. Quando cada conectivo é falso</h3>
<p>Em vez de decorar tabelas inteiras, guarde quando cada um é <b>falso</b>:</p>
<ul>
<li><b>e:</b> falso se pelo menos uma parte for falsa. Só é verdadeiro com as duas verdadeiras.</li>
<li><b>ou:</b> falso só quando as duas forem falsas.</li>
<li><b>ou... ou:</b> falso quando as duas tiverem o mesmo valor.</li>
<li><b>se... então:</b> falso só no caso <b>V → F</b> (a famosa "Vera Fischer"). Se o antecedente for falso, a condicional é sempre verdadeira.</li>
<li><b>se e somente se:</b> falso quando as partes tiverem valores diferentes.</li>
</ul>
<p>Número de linhas da tabela-verdade: <b>2<sup>n</sup></b>, em que n é o número de proposições simples distintas. Com 3 proposições, são 8 linhas.</p>
<div class="alerta">Pegadinha clássica: "Se chover, levo guarda-chuva" não diz nada sobre o que acontece quando não chove. Se não choveu e levei o guarda-chuva, a frase continua verdadeira.</div>

<h3>4. Tautologia, contradição e contingência</h3>
<ul>
<li><b>Tautologia:</b> proposição composta sempre verdadeira, como p ∨ ~p.</li>
<li><b>Contradição:</b> sempre falsa, como p ∧ ~p.</li>
<li><b>Contingência:</b> às vezes verdadeira, às vezes falsa.</li>
</ul>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Pergunta, ordem, exclamação e sentença aberta não são proposições.</li>
<li>E: só V com tudo V. Ou: só F com tudo F.</li>
<li>Se... então: só F em V → F.</li>
<li>Se e somente se: V quando os valores são iguais.</li>
<li>Linhas da tabela: 2<sup>n</sup>.</li>
</ul>`,
    mapa: { t: "Conectivos", c: [
      { t: "Proposição", c: [{ t: "Declarativa" }, { t: "V ou F" }, { t: "Sentença aberta não é" }] },
      { t: "E / Ou", c: [{ t: "E: V só com tudo V" }, { t: "Ou: F só com tudo F" }] },
      { t: "Condicional", c: [{ t: "F só em V → F" }, { t: "Antecedente suficiente" }, { t: "Consequente necessário" }] },
      { t: "Tabela", c: [{ t: "2ⁿ linhas" }, { t: "Tautologia" }, { t: "Contradição" }] }
    ] },
    questoes: [
      banca(TJSP18, "Considere falsa a afirmação “Se hoje estudo, então amanhã não trabalho.” Nesse caso, é necessariamente verdade que", ["Hoje não estudo e amanhã trabalho.", "Amanhã não trabalho.", "Se amanhã trabalho, então hoje não estudo.", "Hoje não estudo ou amanhã não trabalho.", "Hoje estudo e amanhã trabalho."], "E", "fácil", "A condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso. Logo, \"hoje estudo\" é verdadeiro e \"amanhã não trabalho\" é falso, isto é, amanhã trabalho. Alternativa E."),
      banca(TJSP18, "Considere falsa a afirmação “Hélio é bombeiro e Cláudia é comissária de bordo” e verdadeira a afirmação “Se Hélio é bombeiro, então Cláudia é comissária de bordo”. Nessas condições, é necessariamente verdade que", ["Hélio é bombeiro.", "Cláudia não é comissária de bordo.", "Hélio não é bombeiro.", "Cláudia é comissária de bordo.", "Hélio é bombeiro ou Cláudia não é comissária de bordo."], "C", "média", "Teste a hipótese de Hélio ser bombeiro: pela condicional verdadeira, Cláudia seria comissária, e a conjunção ficaria verdadeira, o que contraria o enunciado. Então Hélio não é bombeiro. Sobre Cláudia, nada se pode afirmar. Alternativa C."),
      banca(TJSP18, "Se Maria é bonita, então Carlos é rico. Se Ana é feliz, então José é um herói. Sabe-se que Maria é bonita e Ana não é feliz. Logo, pode-se afirmar corretamente que", ["Carlos é rico ou José é um herói.", "Carlos não é rico.", "José não é um herói.", "José não é um herói e Carlos é rico.", "José é um herói."], "A", "fácil", "Maria é bonita, então Carlos é rico. Sobre José nada se conclui, porque o antecedente \"Ana é feliz\" é falso. Como Carlos é rico, a disjunção da alternativa A é verdadeira, seja qual for a situação de José."),
      ce("A frase “Feche a porta do gabinete.” é uma proposição simples.", false, "fácil", "Errado. Ordens não podem ser julgadas como verdadeiras ou falsas."),
      ce("A tabela-verdade de uma proposição composta formada por quatro proposições simples distintas tem 16 linhas.", true, "fácil", "Certo. 2⁴ = 16."),
      ce("A proposição “Se o processo foi arquivado, então não houve recurso” é falsa quando o processo não foi arquivado e houve recurso.", false, "média", "Errado. Com antecedente falso, a condicional é verdadeira. Ela só é falsa quando o processo foi arquivado e houve recurso."),
      ce("A proposição p ∨ ~p é uma tautologia.", true, "fácil", "Certo. Em qualquer linha, uma das duas partes é verdadeira."),
      fc("A condicional p → q é falsa somente quando p é verdadeira e q é falsa.", true, "Certo. É o único caso de falsidade.",
        "O antecedente verdadeiro com consequente falso quebra a promessa da frase.",
        "\"Se passar, viajo\": só é mentira se passou e não viajou.",
        "Antecedente falso deixa a condicional verdadeira."),
      fc("Na disjunção inclusiva “p ou q”, basta uma parte verdadeira para a proposição ser verdadeira.", true, "Certo. Só é falsa com as duas falsas.",
        "Na exclusiva \"ou p, ou q\", as duas verdadeiras tornam a frase falsa.",
        "\"Estudo ou trabalho\" é verdadeira para quem faz as duas coisas.",
        "Não confunda a inclusiva com a exclusiva.")
    ]
  },
  {
    id: "raciocinio-logico-2",
    titulo: "Negação, equivalências lógicas e quantificadores",
    base: "Leis de De Morgan, contrapositiva e quantificadores",
    resumo: `
<p><b>Roteiro da aula.</b> As bancas adoram pedir a negação ou uma frase equivalente. Vamos ver: (1) negação dos conectivos; (2) equivalências que mais caem; (3) quantificadores; e (4) um quadro de revisão.</p>

<h3>1. Negação dos conectivos</h3>
<ul>
<li><b>~(p ∧ q) = ~p ∨ ~q.</b> Nega as duas partes e troca "e" por "ou".</li>
<li><b>~(p ∨ q) = ~p ∧ ~q.</b> Nega as duas partes e troca "ou" por "e".</li>
<li><b>~(p → q) = p ∧ ~q.</b> Mantém a primeira, <b>e</b>, nega a segunda (regra do "MANé": Mantém, E, Nega).</li>
<li><b>~(p ↔ q) = p ⊻ q.</b> A negação do "se e somente se" é o "ou... ou".</li>
</ul>
<p>As duas primeiras são as <b>leis de De Morgan</b>.</p>
<div class="alerta">A negação de uma condicional nunca é outra condicional. Se a alternativa começa com "Se...", descarte para negação.</div>

<h3>2. Equivalências</h3>
<ul>
<li><b>Contrapositiva:</b> p → q equivale a <b>~q → ~p</b>. Inverte e nega. "Se é juiz, então é bacharel" equivale a "Se não é bacharel, então não é juiz".</li>
<li><b>Condicional em disjunção:</b> p → q equivale a <b>~p ∨ q</b>. Nega a primeira, troca por "ou" e mantém a segunda (regra do "NeyMar": Nega, Mantém).</li>
<li>p ↔ q equivale a (p → q) ∧ (q → p).</li>
</ul>
<div class="alerta">p → q <b>não</b> equivale a q → p (recíproca) nem a ~p → ~q (inversa). São os erros mais explorados.</div>

<h3>3. Quantificadores</h3>
<ul>
<li>A negação de <b>"Todo A é B"</b> é <b>"Algum A não é B"</b> (ou "pelo menos um A não é B", "nem todo A é B"). Não é "Nenhum A é B".</li>
<li>A negação de <b>"Algum A é B"</b> é <b>"Nenhum A é B"</b>.</li>
<li>A negação de <b>"Nenhum A é B"</b> é <b>"Algum A é B"</b>.</li>
</ul>

<h3>4. Quadro de revisão</h3>
<ul>
<li>De Morgan: nega tudo e troca e/ou.</li>
<li>Negação de "se p, então q": "p e não q".</li>
<li>Equivalentes de "se p, então q": "se não q, então não p" e "não p ou q".</li>
<li>Negação de "todo": "algum... não".</li>
</ul>`,
    mapa: { t: "Negações", c: [
      { t: "De Morgan", c: [{ t: "~(p ∧ q) = ~p ∨ ~q" }, { t: "~(p ∨ q) = ~p ∧ ~q" }] },
      { t: "Condicional", c: [{ t: "Negação: p ∧ ~q" }, { t: "Contrapositiva" }, { t: "~p ∨ q" }] },
      { t: "Quantificadores", c: [{ t: "Todo → algum não" }, { t: "Algum → nenhum" }] }
    ] },
    questoes: [
      banca(TJSP18, "Uma negação lógica para a afirmação “Se Patrícia não é engenheira, então Maurício é empresário” está contida na alternativa:", ["Patrícia é engenheira e Maurício não é empresário.", "Patrícia é engenheira ou Maurício não é empresário.", "Patrícia não é engenheira e Maurício não é empresário.", "Se Maurício não é empresário, então Patrícia é engenheira.", "Se Patrícia é engenheira, então Maurício não é empresário."], "C", "fácil", "Negação da condicional: mantém o antecedente, usa \"e\" e nega o consequente. Mantém \"Patrícia não é engenheira\" e nega \"Maurício é empresário\". Alternativa C."),
      banca(TJSP19, "Considere a seguinte afirmação: Se Ana e Maria foram classificadas para a segunda fase do concurso, então elas têm chance de aprovação. Assinale a alternativa que contém uma negação lógica para essa afirmação.", ["Se Ana e Maria não foram classificadas para a segunda fase do concurso, então elas não têm chance de aprovação.", "Ana ou Maria não têm chance de aprovação e não foram classificadas para a segunda fase do concurso.", "Se Ana ou Maria não têm chance de aprovação, então elas não foram classificadas para a segunda fase do concurso.", "Ana e Maria foram classificadas para a segunda fase do concurso, mas elas não têm chance de aprovação.", "Se Ana ou se Maria, mas não ambas, não foi classificada para o concurso, então ela não tem chance de aprovação."], "D", "média", "Mesma regra: mantém o antecedente inteiro, liga com \"e\" (aqui, \"mas\") e nega o consequente. Alternativa D. A alternativa C é a contrapositiva, que é equivalente, e não negação."),
      banca(TJSP18, "“Carlos tem apenas 3 irmãs, e essas 3 irmãs cursam o ensino superior.” Supondo verdadeira a afirmação apresentada, é correto afirmar que", ["Carlos cursa o ensino superior.", "Carlos não cursa o ensino superior.", "se Ana cursa o ensino superior, então ela é irmã de Carlos.", "se Rute não cursa o ensino superior, então ela não é irmã de Carlos.", "se Bia não é irmã de Carlos, então ela não cursa o ensino superior."], "D", "média", "Da frase decorre \"se é irmã de Carlos, então cursa o ensino superior\". A contrapositiva é \"se não cursa, então não é irmã\". Alternativa D. As alternativas C e E trazem a recíproca e a inversa, que não são equivalentes."),
      banca(TJAM, "Se não é verdade que “Todos assistentes judiciários de determinado fórum são formados em advocacia”, então é necessariamente verdade que", ["nenhum assistente judiciário desse fórum é formado em advocacia.", "todos assistentes judiciários desse fórum não são formados em advocacia.", "ninguém formado em advocacia é assistente judiciário desse fórum.", "alguém formado em advocacia é assistente judiciário desse fórum.", "algum assistente judiciário desse fórum não é formado em advocacia."], "E", "fácil", "A negação de \"todo A é B\" é \"algum A não é B\". Alternativa E."),
      ce("A negação de “O servidor é pontual e dedicado” é “O servidor não é pontual ou não é dedicado”.", true, "fácil", "Certo. Lei de De Morgan."),
      ce("A proposição “Se o candidato estudou, então foi aprovado” é equivalente a “Se o candidato foi aprovado, então estudou”.", false, "média", "Errado. Essa é a recíproca. A equivalente é \"Se não foi aprovado, então não estudou\"."),
      ce("A proposição “Se chove, a audiência é adiada” equivale a “Não chove ou a audiência é adiada”.", true, "média", "Certo. p → q equivale a ~p ∨ q."),
      fc("A negação de “Todo réu é culpado” é “Nenhum réu é culpado”.", false, "Errado. A negação é \"Algum réu não é culpado\".",
        "Para desmentir um \"todo\", basta um contraexemplo.",
        "Se um único réu for inocente, \"todo réu é culpado\" já é falsa.",
        "\"Nenhum\" é o contrário, e não a negação."),
      fc("A contrapositiva de p → q é ~q → ~p, e as duas são equivalentes.", true, "Certo. Inverte e nega.",
        "É a equivalência mais cobrada da condicional.",
        "\"Se é advogado, tem OAB\" equivale a \"Se não tem OAB, não é advogado\".",
        "Só inverter (recíproca) ou só negar (inversa) não gera equivalência.")
    ]
  },
  {
    id: "raciocinio-logico-3",
    titulo: "Argumentação e problemas de lógica",
    base: "Validade de argumentos, dedução e associação de informações",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) o que é argumento válido; (2) como deduzir a partir de premissas; (3) silogismos com "todo", "algum" e "nenhum"; (4) problemas de associação e de verdades e mentiras; e (5) um quadro de revisão.</p>

<h3>1. Argumento válido</h3>
<p>Argumento é um conjunto de premissas que leva a uma conclusão. Ele é <b>válido</b> quando, sendo todas as premissas verdadeiras, a conclusão é obrigatoriamente verdadeira. A validade depende da <b>forma</b>, e não do conteúdo: um argumento pode ser válido com premissas falsas.</p>
<p>Formas válidas que mais aparecem:</p>
<ul>
<li><b>Modus ponens:</b> p → q; p; logo q.</li>
<li><b>Modus tollens:</b> p → q; ~q; logo ~p.</li>
<li><b>Silogismo hipotético:</b> p → q; q → r; logo p → r.</li>
<li><b>Silogismo disjuntivo:</b> p ∨ q; ~p; logo q.</li>
</ul>
<div class="alerta">Formas inválidas: afirmar o consequente (p → q; q; logo p) e negar o antecedente (p → q; ~p; logo ~q).</div>

<h3>2. Método prático de dedução</h3>
<p>Comece pela premissa que é uma <b>proposição simples</b> ou uma conjunção, porque ela já entrega valores lógicos certos. Depois, propague esses valores pelas condicionais e disjunções, uma a uma.</p>

<h3>3. Silogismos categóricos</h3>
<p>Com "todo", "algum" e "nenhum", desenhe <b>diagramas</b>. "Todo A é B": o círculo A dentro de B. "Nenhum A é B": círculos separados. "Algum A é B": círculos com interseção. Só é conclusão necessária o que vale em <b>todos</b> os desenhos possíveis.</p>

<h3>4. Associação e verdades e mentiras</h3>
<p>Nos problemas de associação (quem nasceu em que ano, quem exerce qual profissão), monte uma tabela e marque as informações negativas primeiro. Nos problemas de verdades e mentiras, teste hipóteses: suponha que alguém diz a verdade e veja se surge contradição.</p>
<p>Princípio da casa dos pombos: se há mais objetos do que gavetas, pelo menos uma gaveta recebe mais de um objeto. Com 17 processos em 5 dias, algum dia teve pelo menos 4.</p>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Válido: premissas verdadeiras garantem conclusão verdadeira.</li>
<li>Modus ponens e modus tollens são válidos.</li>
<li>Afirmar o consequente e negar o antecedente são falácias.</li>
<li>Comece a dedução pela proposição simples.</li>
</ul>`,
    mapa: { t: "Argumentação", c: [
      { t: "Válidas", c: [{ t: "Modus ponens" }, { t: "Modus tollens" }, { t: "Silogismo disjuntivo" }] },
      { t: "Falácias", c: [{ t: "Afirmar o consequente" }, { t: "Negar o antecedente" }] },
      { t: "Métodos", c: [{ t: "Começar pela simples" }, { t: "Diagramas" }, { t: "Tabela de associação" }] }
    ] },
    questoes: [
      banca(TJSP19, "O irmão de Mário é administrador judiciário, mas o primo dele não. Sendo assim, é correto deduzir que", ["Henrique é administrador judiciário e, portanto, não é primo de Mário.", "Se Ronaldo não é primo de Mário, então ele não é administrador judiciário.", "Se Gilmar não é administrador judiciário, então ele é primo de Mário.", "Se Sérgio é administrador judiciário, então ele é irmão de Mário.", "Mário não é irmão de Cláudio e, portanto, Cláudio não é administrador judiciário."], "A", "média", "Do enunciado decorre \"se é primo de Mário, não é administrador\". Pela contrapositiva, quem é administrador não é primo de Mário. Alternativa A. As demais tiram conclusões que as premissas não garantem."),
      banca(TJSP19, "Considere verdadeiras as seguintes informações: I. Se Neusa é juíza, então Débora é advogada. II. Se Edmilson é administrador judiciário, então Clarice é delegada. III. Débora é advogada se, e somente se, Mauro for desembargador. IV. Todo administrador judiciário é formado em Administração. Sabendo-se que Mauro não é desembargador e que Edmilson não é formado em Administração, é correto afirmar que", ["Clarice é delegada.", "Neusa é juíza.", "Clarice é delegada ou Neusa não é juíza.", "Neusa não é juíza se, e somente se, Clarice não for delegada.", "Neusa não é juíza e Clarice não é delegada."], "C", "difícil", "Mauro não é desembargador, então Débora não é advogada (III). Por modus tollens em I, Neusa não é juíza. Edmilson não é administrador (IV), mas isso nada diz sobre Clarice. Como \"Neusa não é juíza\" é verdadeira, a disjunção da alternativa C é verdadeira."),
      banca(TJAM, "Considere como verdadeiras as sentenças a seguir. I. Se André não é americano, então Bruno é francês. II. Se André é americano então Carlos não é inglês. III. Se Bruno não é francês então Carlos é inglês. Logo, tem-se obrigatoriamente que", ["Bruno é francês.", "André é americano.", "Bruno não é francês.", "Carlos é inglês.", "André não é americano."], "A", "difícil", "Se André não é americano, Bruno é francês (I). Se André é americano, Carlos não é inglês (II), e pela contrapositiva de III, Bruno é francês. Nos dois casos, Bruno é francês. Alternativa A."),
      banca(TJAM, "Considere como verdadeiras as sentenças a seguir. I. Alguns matemáticos são professores. II. Nenhum físico é matemático. Então, é necessariamente verdade que", ["algum professor é físico.", "nenhum professor é físico.", "algum físico é professor.", "algum professor não é físico.", "nenhum físico é professor."], "D", "média", "Os matemáticos que são professores não podem ser físicos, porque nenhum físico é matemático. Logo, há professores que não são físicos. Alternativa D."),
      banca(TJSP18, "Quatro amigos, Paulo, João, Fábio e Caio, nasceram em anos distintos, a saber 1970, 1977, 1981 ou 1990, não necessariamente nessa ordem. Cada um exerce, também não necessariamente nessa ordem, uma das profissões entre arquiteto, fotógrafo, engenheiro e advogado. Sabe-se que Paulo não nasceu em 1970, que o arquiteto nasceu antes de Caio e antes do fotógrafo João, que Fábio nasceu antes do advogado, que o advogado não nasceu em 1977 e que o engenheiro, que não é Caio, nasceu em 1981. Sendo assim, é correto afirmar que", ["Fábio é advogado.", "Paulo nasceu antes de Caio.", "Caio é arquiteto.", "João nasceu antes de Fábio.", "o engenheiro nasceu antes do fotógrafo."], "B", "difícil", "João é fotógrafo. Arquiteto e engenheiro ficam entre Paulo e Fábio, então Caio é advogado. Caio nasceu depois do arquiteto e não em 1977 nem em 1981, logo em 1990. O arquiteto nasceu antes de João, então arquiteto em 1970 e João em 1977. Como Paulo não nasceu em 1970, Fábio é o arquiteto e Paulo, engenheiro de 1981. Paulo nasceu antes de Caio. Alternativa B."),
      banca(TJAM, "Em um determinado fórum, dezessete processos foram analisados em uma semana, de 2ª feira a 6ª feira. Assim, é necessariamente verdade que", ["em algum dia da semana foram analisados quatro ou mais processos.", "em cada dia da semana foi analisado pelo menos um processo.", "em cada dia da semana foram analisados pelo menos dois processos.", "em nenhum dia da semana foram analisados mais de dez processos.", "em algum dia da semana não foi analisado processo algum."], "A", "média", "Casa dos pombos: se cada dia tivesse no máximo 3 processos, seriam no máximo 15. Como foram 17, algum dia teve 4 ou mais. Alternativa A."),
      ce("O argumento “Se o réu confessou, foi condenado. O réu foi condenado. Logo, confessou.” é válido.", false, "média", "Errado. É a falácia de afirmar o consequente: ele pode ter sido condenado por outras provas."),
      ce("O argumento “Se houve citação, o prazo começou. O prazo não começou. Logo, não houve citação.” é válido.", true, "média", "Certo. É modus tollens."),
      fc("Um argumento pode ser válido mesmo que suas premissas sejam falsas.", true, "Certo. Validade é questão de forma.",
        "O argumento é válido se premissas verdadeiras obrigariam a conclusão verdadeira.",
        "\"Todo gato voa. Tom é gato. Logo, Tom voa.\" é válido, embora falso.",
        "Não confunda validade com verdade das premissas."),
      fc("Negar o antecedente de uma condicional permite negar o consequente.", false, "Errado. É falácia.",
        "p → q e ~p não autorizam concluir ~q.",
        "\"Se estudar, passa\" e \"não estudou\": ainda assim pode ter passado.",
        "Só o modus tollens (nega o consequente) é válido.")
    ]
  },
  {
    id: "raciocinio-logico-4",
    titulo: "Conjuntos e diagramas",
    base: "Operações com conjuntos e problemas com diagramas de Venn",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) noções e operações; (2) o princípio da inclusão e exclusão; (3) o método de resolver problemas com diagramas; e (4) um quadro de revisão.</p>

<h3>1. Noções e operações</h3>
<ul>
<li><b>União (A ∪ B):</b> elementos de A, de B ou de ambos.</li>
<li><b>Interseção (A ∩ B):</b> elementos comuns a A e B.</li>
<li><b>Diferença (A − B):</b> elementos de A que não estão em B.</li>
<li><b>Complementar:</b> o que falta a um conjunto para completar o universo.</li>
<li>Um conjunto com n elementos tem <b>2<sup>n</sup> subconjuntos</b>, incluindo o vazio e ele próprio.</li>
</ul>
<p>Conjuntos numéricos: naturais (ℕ) ⊂ inteiros (ℤ) ⊂ racionais (ℚ) ⊂ reais (ℝ). Racional é o número que pode ser escrito como fração de inteiros, inclusive as dízimas periódicas. Irracionais, como √2 e π, têm expansão decimal infinita e não periódica.</p>

<h3>2. Inclusão e exclusão</h3>
<p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Para três conjuntos: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).</p>

<h3>3. Método dos diagramas</h3>
<p>Preencha o diagrama <b>de dentro para fora</b>: primeiro a região comum a todos, depois as interseções de dois, por fim as regiões "somente". Cuidado com as palavras "apenas" e "somente": elas indicam uma região exclusiva, sem as interseções.</p>
<div class="alerta">"40 gostam de café" inclui quem gosta de café e de chá. "40 gostam apenas de café" exclui esses.</div>

<h3>4. Quadro de revisão</h3>
<ul>
<li>União soma e desconta a interseção.</li>
<li>Diagrama: do centro para fora.</li>
<li>"Apenas" indica região exclusiva.</li>
<li>Subconjuntos: 2<sup>n</sup>.</li>
</ul>`,
    mapa: { t: "Conjuntos", c: [
      { t: "Operações", c: [{ t: "União" }, { t: "Interseção" }, { t: "Diferença" }] },
      { t: "Contagem", c: [{ t: "Inclusão e exclusão" }, { t: "2ⁿ subconjuntos" }] },
      { t: "Diagramas", c: [{ t: "De dentro para fora" }, { t: "Atenção ao apenas" }] }
    ] },
    questoes: [
      banca(TJSP18, "Em um grupo de 100 esportistas que praticam apenas os esportes A, B ou C, sabe-se que apenas 12 deles praticam os três esportes. Em se tratando dos esportistas que praticam somente dois desses esportes, sabe-se que o número dos que praticam os esportes A e B é 2 unidades menor que o número dos que praticam os esportes A e C, e o número dos esportistas que praticam B e C excede em 2 unidades o número de esportistas que praticam os esportes A e C. Sabe-se, ainda, que exatamente 26, 14 e 12 esportistas praticam, respectivamente, apenas os esportes A, B e C. Dessa forma, o número total de esportistas que praticam o esporte A é", ["54.", "60.", "58.", "56.", "62."], "B", "média", "Chame de x os que praticam somente A e B. Então somente A e C são x + 2, e somente B e C são x + 4. Somando todas as regiões: 26 + 14 + 12 + 12 + x + (x + 2) + (x + 4) = 100, logo 3x = 30 e x = 10. Praticam A: 26 + 12 + 10 + 12 = 60. Alternativa B."),
      banca("Cebraspe · INSS · Técnico do Seguro Social", "Em uma turma de 100 alunos, 63 sabem escrever apenas com a mão direita, 5 não sabem escrever, 25% dos restantes sabem escrever tanto com a mão direita quanto com a esquerda, e os demais alunos sabem escrever apenas com a mão esquerda. Dessa turma, a porcentagem de alunos que sabe escrever com apenas uma das duas mãos é de", ["86%.", "87%.", "88%.", "89%.", "90%."], "B", "média", "Restantes: 100 − 63 − 5 = 32. Destes, 25% (8) usam as duas mãos e 24 usam apenas a esquerda. Com apenas uma das mãos: 63 + 24 = 87. Alternativa B."),
      ce("Um conjunto com 5 elementos possui 32 subconjuntos.", true, "fácil", "Certo. 2⁵ = 32, contados o vazio e o próprio conjunto."),
      ce("Se 30 servidores falam inglês, 20 falam espanhol e 8 falam os dois idiomas, então 50 servidores falam pelo menos um desses idiomas.", false, "fácil", "Errado. 30 + 20 − 8 = 42."),
      ce("O número 0,333... é irracional, porque tem infinitas casas decimais.", false, "fácil", "Errado. É dízima periódica, igual a 1/3, portanto racional."),
      fc("Em diagramas de Venn, começa-se pela região comum a todos os conjuntos.", true, "Certo. Depois vêm as interseções de dois e, por fim, as regiões exclusivas.",
        "Começar por fora faz contar duas vezes quem está nas interseções.",
        "Se 12 fazem os três esportes, esse número entra primeiro no centro.",
        "Leia com atenção \"apenas\" e \"somente\".")
    ]
  },
  {
    id: "raciocinio-logico-5",
    titulo: "Razão, proporção, regra de três e porcentagem",
    base: "Frações, grandezas proporcionais e cálculos percentuais",
    resumo: `
<p><b>Roteiro da aula.</b> Este é o assunto de Matemática que mais aparece em provas de nível médio e superior. Vamos ver: (1) frações e razão; (2) grandezas proporcionais; (3) regra de três simples e composta; (4) porcentagem e aumentos sucessivos; e (5) um quadro de revisão.</p>

<h3>1. Frações e razão</h3>
<p>Razão entre a e b é a/b. Se a razão entre homens e mulheres é 2/3, para cada 2 homens há 3 mulheres, e os homens são 2/5 do total. Esse truque de somar as partes resolve muitas questões.</p>
<p>Para somar frações, use o mesmo denominador (MMC). Para multiplicar, multiplique numeradores e denominadores. Para dividir, multiplique pela inversa da segunda.</p>

<h3>2. Grandezas proporcionais</h3>
<ul>
<li><b>Diretamente proporcionais:</b> uma aumenta e a outra aumenta na mesma razão. A divisão entre elas é constante.</li>
<li><b>Inversamente proporcionais:</b> uma aumenta e a outra diminui. O produto entre elas é constante.</li>
</ul>

<h3>3. Regra de três</h3>
<p>Na <b>simples</b>, monte a proporção e multiplique cruzado se as grandezas forem diretas; se forem inversas, inverta uma das razões antes.</p>
<p>Na <b>composta</b>, isole a grandeza procurada e compare cada uma das outras com ela, perguntando: "se esta aumenta, a procurada aumenta ou diminui?". Um atalho útil é pensar em "homem-hora": o trabalho total é o produto de trabalhadores, horas por dia e dias.</p>
<p>Exemplo: 5 homens, 8 horas por dia, 6 dias fazem um galpão (240 homens-hora). Com 4 homens a 6 horas por dia: 240 ÷ 24 = 10 dias.</p>

<h3>4. Porcentagem</h3>
<ul>
<li>x% = x/100. Aumentar 15% é multiplicar por <b>1,15</b>. Descontar 10% é multiplicar por <b>0,90</b>.</li>
<li>Aumentos e descontos sucessivos se <b>multiplicam</b>, não se somam. Aumento de 15% seguido de desconto de 10%: 1,15 × 0,90 = 1,035, ou seja, alta de 3,5%.</li>
<li>Aumento de 20% seguido de desconto de 20% não volta ao preço original: 1,2 × 0,8 = 0,96 (queda de 4%).</li>
<li>Lucro sobre a venda e lucro sobre o custo são coisas diferentes. Leia qual é a base.</li>
</ul>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Razão 2/3: as partes são 2/5 e 3/5 do total.</li>
<li>Diretas: divisão constante. Inversas: produto constante.</li>
<li>Percentuais sucessivos se multiplicam.</li>
<li>Confira sempre a base do percentual.</li>
</ul>`,
    mapa: { t: "Proporção", c: [
      { t: "Razão", c: [{ t: "Somar as partes" }, { t: "Frações" }] },
      { t: "Grandezas", c: [{ t: "Diretas: a/b constante" }, { t: "Inversas: a·b constante" }] },
      { t: "Regra de três", c: [{ t: "Simples" }, { t: "Composta" }, { t: "Homem-hora" }] },
      { t: "Porcentagem", c: [{ t: "Fator 1 ± i" }, { t: "Sucessivos multiplicam" }] }
    ] },
    questoes: [
      banca(TJSP19, "Sobre o preço P de venda de determinado produto, aplicou-se um aumento de 15% e, sobre o novo preço de venda do produto, aplicou-se, dias depois, um desconto de 10%. Após essas duas mudanças, comparado ao preço P, o preço final de venda do produto aumentou", ["3,5%", "4,5%", "4,0%", "5,0%", "3,0%"], "A", "fácil", "Multiplique os fatores: 1,15 × 0,90 = 1,035. O preço subiu 3,5%. Alternativa A."),
      banca("FCC · TRT-11 · Analista Judiciário · 2017", "Em 2015 as vendas de uma empresa foram 60% superiores as de 2014. Em 2016 as vendas foram 40% inferiores as de 2015. A expectativa para 2017 é de que as vendas sejam 10% inferiores as de 2014. Se for confirmada essa expectativa, de 2016 para 2017 as vendas da empresa vão", ["diminuir em 6,25%.", "aumentar em 4%.", "diminuir em 4%.", "diminuir em 4,75%", "diminuir em 5,5%."], "A", "média", "Com 2014 = 100: 2015 = 160, 2016 = 96 e 2017 = 90. De 96 para 90, a queda é 6/96 = 6,25%. Alternativa A."),
      banca(TJSP18, "Um investidor adquiriu um terreno por R$ 74.000,00. Algum tempo depois, o terreno foi vendido, e o lucro obtido pelo investidor foi igual a 20% do valor da venda. Se esse investidor conceitua lucro como sendo a diferença entre os valores de venda e de compra, então o lucro obtido por ele nessa negociação foi de", ["R$ 16.600,00.", "R$ 17.760,00.", "R$ 18.500,00.", "R$ 15.870,00.", "R$ 14.400,00."], "C", "média", "O lucro é 20% da venda, então o custo é 80% da venda: 0,8V = 74.000, V = 92.500. Lucro: 18.500. Alternativa C. Quem calcula 20% de 74.000 erra, porque a base é a venda."),
      banca(TJSP19, "Em um concurso somente para os cargos A e B, a razão entre o número de candidatos inscritos para o cargo A e o número de candidatos inscritos para o cargo B era 2/3. No dia do concurso, 40 candidatos inscritos para o cargo A e 120 candidatos inscritos para o cargo B não compareceram, e a razão entre o número de candidatos que fizeram a prova para o cargo A e o número de candidatos que fizeram a prova para o cargo B foi 3/4. Dessa forma, a diferença entre o número de candidatos que fizeram a prova para o cargo B e o número de candidatos que fizeram a prova para o cargo A foi", ["140.", "130.", "150.", "120.", "160."], "D", "média", "Inscritos: A = 2k e B = 3k. Então (2k − 40)/(3k − 120) = 3/4, o que dá 8k − 160 = 9k − 360 e k = 200. Fizeram a prova 360 em A e 480 em B. Diferença: 120. Alternativa D."),
      banca(TJSP19, "Em relação ao total de administradores judiciários em determinado estado, no ano de 2018, três décimos estão prestes a se aposentar. Dos demais, sabe-se que 5% foram contratados em concursos públicos realizados na década de 2000, e um quinto do restante foi contratado em concursos públicos realizados nos últimos 5 anos. Do total de administradores judiciários no ano de 2018 nesse estado, os que foram contratados em concursos públicos dos últimos 5 anos correspondem", ["de 1% a menos de 5%.", "de 9% a menos de 13%.", "de 5% a menos de 9%.", "de 13% a menos de 17%.", "a menos de 1%."], "D", "difícil", "Sobram 70% após os que vão se aposentar. Tirando 5% deles, ficam 0,7 × 0,95 = 66,5% do total. Um quinto disso é 13,3%. Alternativa D."),
      banca(TJSP19, "Duas máquinas idênticas e com a mesma capacidade de produção reciclam, trabalhando juntas e ao mesmo tempo, certo volume V de um mesmo material, em 5 horas e 10 minutos. Uma nova máquina, com tecnologia mais avançada, foi adquirida e colocada para fazer a reciclagem do referido material, juntamente com as outras duas máquinas. Sabendo-se que a nova máquina tem a capacidade de reciclagem 10% maior que as outras duas máquinas, é esperado que as três máquinas, trabalhando juntas e ao mesmo tempo, reciclem o dobro do volume V do material em questão em, no mínimo,", ["5 horas e 30 minutos.", "5 horas e 57 minutos.", "6 horas e 23 minutos.", "7 horas e 07 minutos.", "6 horas e 40 minutos."], "E", "difícil", "Em capacidade, as duas máquinas valem 2 e a nova, 1,1: juntas, 3,1. O dobro do trabalho pede 2 × 2 × 310 minutos = 1.240 \"minutos-máquina\". Dividindo por 3,1, dá 400 minutos, ou 6 horas e 40 minutos. Alternativa E."),
      banca("FCC · TRT-11 · Analista Judiciário · 2017", "A altura máxima, em metros, que um guindaste é capaz de içar uma carga é inversamente proporcional ao peso dessa carga, em toneladas. Sabe-se que esse guindaste iça uma carga de 2,4 toneladas a uma altura máxima de 8,5 metros. Sendo assim, se a altura máxima que o guindaste consegue içar uma carga é de 12 metros, o peso máximo da carga, que pode ser içada a essa altura, é igual a 1 tonelada e", ["500 kg", "800 kg", "600 kg", "900 kg", "700 kg"], "E", "média", "Grandezas inversas: o produto é constante. 2,4 × 8,5 = 20,4 = P × 12, logo P = 1,7 t, isto é, 1 tonelada e 700 kg. Alternativa E."),
      banca(MINC, "Trabalhando 8 horas por dia, 5 homens constroem um galpão em 6 dias. Em quantos dias 4 homens, trabalhando 6 horas por dia, construiriam o mesmo galpão?", ["8.", "9.", "10.", "12.", "15."], "C", "fácil", "O galpão exige 5 × 8 × 6 = 240 homens-hora. Com 4 homens a 6 horas por dia (24 por dia), são 10 dias. Alternativa C."),
      ce("Um desconto de 20% seguido de um aumento de 20% faz o preço voltar ao valor original.", false, "fácil", "Errado. 0,8 × 1,2 = 0,96: o preço fica 4% menor."),
      fc("Aumentos e descontos percentuais sucessivos se multiplicam.", true, "Certo. Use os fatores 1 + i e 1 − i.",
        "Somar os percentuais ignora que o segundo incide sobre um valor já alterado.",
        "Dois aumentos de 10%: 1,1 × 1,1 = 1,21, ou seja, 21%.",
        "A banca coloca a soma simples entre as alternativas."),
      fc("Em grandezas inversamente proporcionais, o produto entre elas é constante.", true, "Certo. Nas diretamente proporcionais, a divisão é que é constante.",
        "Velocidade e tempo para o mesmo percurso são inversas.",
        "60 km/h em 2 h equivale a 120 km/h em 1 h.",
        "Pergunte sempre: se uma aumenta, a outra aumenta ou diminui?")
    ]
  },
  {
    id: "raciocinio-logico-6",
    titulo: "Sequências, progressões e calendário",
    base: "Padrões numéricos, PA, PG e problemas com datas",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) como achar o padrão de uma sequência; (2) progressão aritmética; (3) progressão geométrica; (4) problemas de calendário e ciclos; e (5) um quadro de revisão.</p>

<h3>1. Padrões</h3>
<p>Calcule a diferença entre termos vizinhos. Se ela não for constante, procure: diferenças que crescem (segunda diferença), multiplicações, alternância de duas sequências intercaladas ou blocos que se repetem. A sequência 1, 2, 3, 6, 7, 8, 21, 22, 23... anda em blocos de três, e cada bloco começa na soma do bloco anterior.</p>

<h3>2. Progressão aritmética (PA)</h3>
<p>Cada termo é o anterior <b>mais</b> uma razão r.</p>
<ul>
<li>Termo geral: a<sub>n</sub> = a<sub>1</sub> + (n − 1)·r.</li>
<li>Soma dos n primeiros termos: S<sub>n</sub> = (a<sub>1</sub> + a<sub>n</sub>)·n ÷ 2.</li>
</ul>
<p>Exemplo: a soma de 1 a 100 é (1 + 100) × 100 ÷ 2 = 5.050.</p>

<h3>3. Progressão geométrica (PG)</h3>
<p>Cada termo é o anterior <b>vezes</b> uma razão q.</p>
<ul>
<li>Termo geral: a<sub>n</sub> = a<sub>1</sub>·q<sup>n − 1</sup>.</li>
<li>Soma finita: S<sub>n</sub> = a<sub>1</sub>·(q<sup>n</sup> − 1) ÷ (q − 1).</li>
<li>Soma infinita, se −1 &lt; q &lt; 1: S = a<sub>1</sub> ÷ (1 − q).</li>
</ul>

<h3>4. Calendário e ciclos</h3>
<p>Para saber em que dia da semana cai uma data, conte os dias e divida por 7: o <b>resto</b> indica quantos dias andar. O mesmo vale para qualquer ciclo: tarefa a cada 5 dias, revezamento de 4 pessoas. Ano comum tem 365 dias (52 semanas e 1 dia); bissexto, 366.</p>
<div class="alerta">Cuidado com a contagem inclusiva: de 3 a 8 de fevereiro há 5 dias de intervalo, mas 6 dias no calendário.</div>

<h3>5. Quadro de revisão</h3>
<ul>
<li>PA soma razão; PG multiplica razão.</li>
<li>a<sub>n</sub> = a<sub>1</sub> + (n − 1)r e a<sub>n</sub> = a<sub>1</sub>q<sup>n − 1</sup>.</li>
<li>Ciclos: use o resto da divisão.</li>
</ul>`,
    mapa: { t: "Sequências", c: [
      { t: "Padrão", c: [{ t: "Diferenças" }, { t: "Blocos" }, { t: "Intercaladas" }] },
      { t: "PA", c: [{ t: "a₁ + (n − 1)r" }, { t: "Soma (a₁ + aₙ)n/2" }] },
      { t: "PG", c: [{ t: "a₁·qⁿ⁻¹" }, { t: "Soma infinita" }] },
      { t: "Ciclos", c: [{ t: "Resto da divisão" }, { t: "Dias da semana" }] }
    ] },
    questoes: [
      banca(TJSP18, "Na sequência numérica 1, 2, 3, 6, 7, 8, 21, 22, 23, 66, 67, 68, …, os termos se sucedem segundo um padrão. Mantido o padrão, o décimo quarto termo é o número", ["202.", "282.", "229.", "308.", "255."], "A", "média", "Os termos vêm em blocos de três consecutivos, e cada bloco começa na soma do anterior: 1 + 2 + 3 = 6, 6 + 7 + 8 = 21, 21 + 22 + 23 = 66. O próximo bloco começa em 66 + 67 + 68 = 201. O 13º termo é 201 e o 14º, 202. Alternativa A."),
      banca(TJSP19, "A cada 5 dias, independentemente de ser dia de semana, final de semana, ou feriado, determinada tarefa é realizada por uma equipe da polícia civil de determinado estado. Considere que a realização dessa tarefa tenha que ocorrer no dia 03 de fevereiro de 2019. Sabendo que o mês de fevereiro de 2019 tem 28 dias, que os meses de março e maio de 2019 têm 31 dias, cada um, e que o mês de abril de 2019 tem 30 dias, o primeiro dia do mês de junho de 2019 em que essa tarefa também deverá ser realizada será o dia", ["2.", "4.", "5.", "6.", "3."], "E", "média", "De 3 de fevereiro a 31 de maio são 25 + 31 + 30 + 31 = 117 dias. Como 117 = 5 × 23 + 2, a última tarefa de maio foi no dia 29, e a próxima cai em 3 de junho. Alternativa E."),
      ce("Em uma PA de primeiro termo 5 e razão 3, o décimo termo é 32.", true, "fácil", "Certo. a₁₀ = 5 + 9 × 3 = 32."),
      ce("A soma dos números naturais de 1 a 50 é 2.500.", false, "média", "Errado. (1 + 50) × 50 ÷ 2 = 1.275."),
      ce("Em uma PG de primeiro termo 3 e razão 2, o quinto termo é 48.", true, "fácil", "Certo. 3 × 2⁴ = 48."),
      ce("Se 1º de janeiro de um ano não bissexto caiu numa segunda-feira, 1º de janeiro do ano seguinte cairá numa terça-feira.", true, "média", "Certo. 365 = 52 × 7 + 1: o dia da semana anda uma posição."),
      fc("Problemas de ciclo se resolvem pelo resto da divisão.", true, "Certo. O quociente conta as voltas completas; o resto diz onde se para.",
        "Divida o total de dias pelo tamanho do ciclo.",
        "100 dias depois de uma segunda: 100 = 14 × 7 + 2, então quarta-feira.",
        "Atenção para não contar o dia de partida."),
      fc("Na PA, cada termo é o anterior multiplicado pela razão.", false, "Errado. Isso é PG. Na PA, soma-se a razão.",
        "PA cresce em linha reta; PG cresce em proporção.",
        "2, 5, 8, 11 é PA de razão 3; 2, 6, 18, 54 é PG de razão 3.",
        "Teste a diferença e a divisão entre termos vizinhos.")
    ]
  },
  {
    id: "raciocinio-logico-7",
    titulo: "Análise combinatória e probabilidade",
    base: "Princípio fundamental da contagem, arranjos, combinações e probabilidade",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) o princípio fundamental da contagem; (2) permutação, arranjo e combinação; (3) probabilidade; (4) eventos complementares, independentes e união; e (5) um quadro de revisão.</p>

<h3>1. Princípio fundamental da contagem</h3>
<p>Se uma decisão tem m possibilidades e outra, independente, tem n, as duas juntas têm <b>m × n</b>. Quase toda questão de contagem se resolve desenhando os "tracinhos" de cada etapa e multiplicando. Comece pela etapa que tem restrição.</p>

<h3>2. Permutação, arranjo e combinação</h3>
<ul>
<li><b>Permutação:</b> organizar todos os n elementos. P<sub>n</sub> = n!. Com repetições, divide-se pelo fatorial de cada repetição: ANA tem 3!/2! = 3 anagramas.</li>
<li><b>Arranjo:</b> escolher p de n em que a <b>ordem importa</b> (pódio, senha, presidente e vice). A(n, p) = n!/(n − p)!.</li>
<li><b>Combinação:</b> escolher p de n em que a <b>ordem não importa</b> (comissão, grupo, salada). C(n, p) = n!/[p!(n − p)!].</li>
</ul>
<div class="alerta">Teste da ordem: troque dois escolhidos de lugar. Se o resultado muda, é arranjo; se não muda, é combinação.</div>

<h3>3. Probabilidade</h3>
<p>P(A) = casos favoráveis ÷ casos possíveis, quando todos os resultados são igualmente prováveis. Fica sempre entre 0 e 1.</p>
<p><b>Condicional:</b> se já se sabe que algo ocorreu, o espaço amostral encolhe. Sabendo que o dado deu par, a chance de ser 4 é 1/3.</p>

<h3>4. Regras</h3>
<ul>
<li><b>Complementar:</b> P(não A) = 1 − P(A). Útil em "pelo menos um": calcule a chance de nenhum e subtraia de 1.</li>
<li><b>Independentes:</b> P(A e B) = P(A) × P(B).</li>
<li><b>União:</b> P(A ou B) = P(A) + P(B) − P(A e B). Se forem mutuamente exclusivos, o último termo é zero.</li>
</ul>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Etapas sucessivas: multiplique.</li>
<li>Ordem importa: arranjo. Não importa: combinação.</li>
<li>"Pelo menos um": 1 − P(nenhum).</li>
<li>Independentes: multiplique as probabilidades.</li>
</ul>`,
    mapa: { t: "Contagem", c: [
      { t: "PFC", c: [{ t: "Multiplicar etapas" }, { t: "Restrição primeiro" }] },
      { t: "Agrupamentos", c: [{ t: "Permutação n!" }, { t: "Arranjo: ordem importa" }, { t: "Combinação: não importa" }] },
      { t: "Probabilidade", c: [{ t: "Favoráveis/possíveis" }, { t: "Complementar" }, { t: "União e independência" }] }
    ] },
    questoes: [
      banca(TJAM, "Ana deseja formar uma senha de cinco caracteres usando as três letras de seu nome e os dois algarismos da dezena do ano de seu nascimento, 1994. Ela decidiu que manterá a ordem das letras de seu nome, ANA, bem como a ordem dos dois algarismos, 94, mas não manterá, necessariamente, as três letras juntas e os dois algarismos juntos. Além disso, decidiu que a senha começará por uma letra. Assim, por exemplo, AN94A é uma possível senha para Ana. Assinale a alternativa que indica a quantidade de escolhas que Ana tem para a sua senha, de acordo com os critérios que ela estabeleceu.", ["6", "7", "8", "9", "10"], "A", "média", "Como as ordens internas estão fixas, basta escolher as posições dos dois algarismos. A primeira posição é letra, então os algarismos ficam em 2 das 4 posições restantes: C(4, 2) = 6. Alternativa A."),
      banca("Cebraspe · MPU · Analista", "Em um jogo de cartas, Paulo, iniciando com R$ 48,00, fez quatro apostas consecutivas. Em cada uma, ele arriscou ganhar ou perder a metade do que possuía no momento da aposta. Tendo perdido a metade das apostas, é correto afirmar que Paulo", ["não ganhou nem perdeu dinheiro.", "ganhou ou perdeu dinheiro, dependendo da ordem em que sucederam suas vitórias e derrotas.", "ganhou o dobro do que apostou inicialmente.", "ganhou exatamente R$ 27,00.", "perdeu exatamente R$ 21,00."], "E", "difícil", "Ganhar multiplica por 1,5 e perder, por 0,5. Em qualquer ordem: 48 × 1,5 × 1,5 × 0,5 × 0,5 = 27. Paulo perdeu 21 reais. Alternativa E."),
      banca("FGV · SEFAZ-RJ · Fiscal de Rendas", "Se A e B são eventos independentes com probabilidades P[A] = 0,4 e P[B] = 0,5 então P[A ∪ B] é igual a:", ["0,2.", "0,4.", "0,5.", "0,7.", "0,9."], "D", "fácil", "P(A e B) = 0,4 × 0,5 = 0,2. P(A ou B) = 0,4 + 0,5 − 0,2 = 0,7. Alternativa D."),
      ce("Para formar uma comissão de 3 servidores escolhidos entre 6, há 120 possibilidades.", false, "média", "Errado. Em comissão a ordem não importa: C(6, 3) = 20. O valor 120 é o arranjo."),
      ce("Com 4 camisas e 3 calças, uma pessoa pode montar 12 combinações diferentes de roupa.", true, "fácil", "Certo. 4 × 3 = 12."),
      ce("Lançando-se uma moeda honesta três vezes, a probabilidade de sair pelo menos uma cara é de 7/8.", true, "média", "Certo. P(nenhuma cara) = (1/2)³ = 1/8; logo 1 − 1/8 = 7/8."),
      ce("O número de anagramas da palavra PROVA é 120.", true, "fácil", "Certo. 5 letras distintas: 5! = 120."),
      fc("Em uma escolha de presidente e vice, a ordem importa e usa-se arranjo.", true, "Certo. Trocar os dois muda o resultado.",
        "Cargos diferentes tornam a ordem relevante.",
        "Entre 10 candidatos: 10 × 9 = 90 chapas.",
        "Comissões sem cargos usam combinação."),
      fc("“Pelo menos um” se resolve com o evento complementar.", true, "Certo. Calcule a chance de nenhum e subtraia de 1.",
        "É muito mais rápido do que somar todos os casos favoráveis.",
        "Três tentativas com 1/3 de chance cada: 1 − (2/3)³ = 19/27.",
        "Use quando a pergunta tiver \"pelo menos\" ou \"no mínimo um\".")
    ]
  },
  {
    id: "raciocinio-logico-8",
    titulo: "Juros simples e compostos",
    base: "Matemática financeira básica",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) juros simples; (2) juros compostos; (3) taxas equivalentes; (4) taxa real e taxa aparente; e (5) um quadro de revisão.</p>

<h3>1. Juros simples</h3>
<p>Os juros incidem sempre sobre o capital inicial. J = C·i·t e M = C·(1 + i·t). O montante cresce em linha reta, como uma PA. A taxa e o tempo devem estar na <b>mesma unidade</b>.</p>
<p>Exemplo: R$ 1.000 a 2% ao mês por 5 meses rendem 1.000 × 0,02 × 5 = R$ 100.</p>

<h3>2. Juros compostos</h3>
<p>Os juros de cada período entram no capital e passam a render juros ("juros sobre juros"). M = C·(1 + i)<sup>t</sup>. O montante cresce como uma PG.</p>
<p>Exemplo: R$ 1.000 a 10% ao mês por 2 meses: 1.000 × 1,1² = R$ 1.210.</p>
<div class="alerta">Para um único período, simples e compostos dão o mesmo resultado. A partir do segundo, o composto rende mais. Em prazo menor que um período, o simples rende mais.</div>

<h3>3. Taxas equivalentes</h3>
<ul>
<li>No regime simples, as taxas são <b>proporcionais</b>: 10% ao mês equivale a 30% ao trimestre.</li>
<li>No regime composto, usa-se potência: (1 + i<sub>mensal</sub>)<sup>3</sup> = 1 + i<sub>trimestral</sub>. 10% ao mês equivale a 33,1% ao trimestre.</li>
<li><b>Taxa nominal</b> (por exemplo, 12% ao ano capitalizados mensalmente) não é a efetiva: corresponde a 1% ao mês, que dá cerca de 12,68% ao ano.</li>
</ul>

<h3>4. Taxa real e aparente</h3>
<p>(1 + aparente) = (1 + real) × (1 + inflação). Com juro real de 20% e inflação de 10%, a taxa aparente é 1,2 × 1,1 − 1 = 32%, e não 30%.</p>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Simples: J = Cit. Compostos: M = C(1 + i)<sup>t</sup>.</li>
<li>Equivalência simples: proporcional. Composta: potência.</li>
<li>Taxa aparente: multiplica os fatores.</li>
</ul>`,
    mapa: { t: "Juros", c: [
      { t: "Simples", c: [{ t: "J = Cit" }, { t: "Linear" }, { t: "Taxas proporcionais" }] },
      { t: "Compostos", c: [{ t: "M = C(1 + i)ᵗ" }, { t: "Exponencial" }, { t: "Equivalência por potência" }] },
      { t: "Inflação", c: [{ t: "(1 + a) = (1 + r)(1 + inf)" }] }
    ] },
    questoes: [
      banca(MINC, "Juros simples de 10% ao mês equivalem a juros trimestrais de:", ["30%.", "31%.", "32,5%.", "33%.", "33,1%."], "A", "fácil", "No regime simples, as taxas são proporcionais: 3 × 10% = 30%. Alternativa A."),
      banca(MINC, "Juros compostos de 10% ao mês equivalem a juros trimestrais de:", ["30%.", "31%.", "32,5%.", "33%.", "33,1%."], "E", "fácil", "1,1³ = 1,331, ou seja, 33,1% ao trimestre. Alternativa E."),
      banca("FGV · SEFAZ-RJ · Fiscal de Rendas", "No regime de juros compostos, a taxa de juros semestral equivalente à taxa de 125% ao ano é igual a:", ["45%.", "50%.", "61,25%.", "62,25%.", "275%."], "B", "média", "(1 + i)² = 2,25, logo 1 + i = 1,5 e i = 50% ao semestre. Alternativa B."),
      banca("FGV · SEFAZ-RJ · Fiscal de Rendas", "Um empréstimo foi feito à taxa de juros real de 20%. Sabendo-se que a inflação foi de 10% no período, a taxa de juros aparente é:", ["12%.", "22%.", "28%.", "30%.", "32%."], "E", "média", "1,2 × 1,1 = 1,32: taxa aparente de 32%. Somar 20% e 10% leva à alternativa errada de 30%. Alternativa E."),
      ce("Um capital de R$ 2.000,00 aplicado a juros simples de 3% ao mês durante 4 meses rende R$ 240,00 de juros.", true, "fácil", "Certo. 2.000 × 0,03 × 4 = 240."),
      ce("Para prazos superiores a um período, os juros compostos produzem montante maior que os juros simples, à mesma taxa.", true, "média", "Certo. No composto, os juros passam a render juros."),
      ce("A taxa nominal de 12% ao ano com capitalização mensal corresponde a uma taxa efetiva anual de exatamente 12%.", false, "difícil", "Errado. Corresponde a 1% ao mês, que, composto, dá cerca de 12,68% ao ano."),
      fc("Juros simples crescem como PA; juros compostos crescem como PG.", true, "Certo. Um soma sempre o mesmo valor; o outro multiplica pelo mesmo fator.",
        "No simples, o juro de cada mês é igual. No composto, cresce mês a mês.",
        "R$ 100 a 10%: simples dá 110, 120, 130; composto dá 110, 121, 133,10.",
        "Use essa ligação para lembrar das fórmulas."),
      fc("Taxa aparente é a soma da taxa real com a inflação.", false, "Errado. Os fatores se multiplicam.",
        "(1 + aparente) = (1 + real) × (1 + inflação).",
        "Real de 5% e inflação de 4%: 1,05 × 1,04 = 1,092, ou 9,2%.",
        "A soma é só uma aproximação para taxas pequenas.")
    ]
  },
  {
    id: "raciocinio-logico-9",
    titulo: "Estatística básica",
    base: "Médias, mediana, moda e medidas de dispersão",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) média aritmética simples e ponderada; (2) outras médias; (3) mediana e moda; (4) dispersão; e (5) um quadro de revisão.</p>

<h3>1. Média aritmética</h3>
<p>Simples: soma dos valores dividida pela quantidade. Ponderada: cada valor multiplicado pelo seu peso, dividido pela soma dos pesos.</p>
<p>Truque útil: <b>soma = média × quantidade</b>. Se a média de 5 pessoas é 40 anos, a soma das idades é 200. Daqui a 3 anos, a soma será 215, se o grupo for o mesmo.</p>
<p>Propriedades: somar uma constante a todos os valores soma essa constante à média; multiplicar todos por uma constante multiplica a média.</p>

<h3>2. Outras médias</h3>
<ul>
<li><b>Geométrica:</b> raiz n-ésima do produto. De 1, 2 e 32: ∛64 = 4.</li>
<li><b>Harmônica:</b> inverso da média dos inversos. Aparece em velocidade média de ida e volta.</li>
</ul>

<h3>3. Mediana e moda</h3>
<ul>
<li><b>Mediana:</b> o valor central, com os dados <b>em ordem</b>. Com número par de dados, é a média dos dois centrais. É pouco afetada por valores extremos.</li>
<li><b>Moda:</b> o valor que mais se repete. Pode não existir ou haver mais de uma.</li>
</ul>

<h3>4. Dispersão</h3>
<ul>
<li><b>Amplitude:</b> maior valor menos o menor.</li>
<li><b>Variância:</b> média dos quadrados dos desvios em relação à média.</li>
<li><b>Desvio padrão:</b> raiz quadrada da variância, na mesma unidade dos dados.</li>
</ul>
<div class="alerta">Somar uma constante a todos os valores <b>não altera</b> a variância nem o desvio padrão. Multiplicar por k multiplica o desvio padrão por k e a variância por k².</div>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Soma = média × quantidade.</li>
<li>Mediana exige dados ordenados.</li>
<li>Somar constante: muda a média, não muda a dispersão.</li>
<li>Desvio padrão é a raiz da variância.</li>
</ul>`,
    mapa: { t: "Estatística", c: [
      { t: "Médias", c: [{ t: "Simples e ponderada" }, { t: "Geométrica" }, { t: "Soma = média × n" }] },
      { t: "Posição", c: [{ t: "Mediana: centro" }, { t: "Moda: mais frequente" }] },
      { t: "Dispersão", c: [{ t: "Amplitude" }, { t: "Variância" }, { t: "Desvio padrão" }] }
    ] },
    questoes: [
      banca(MINC, "Um aluno faz 3 provas com pesos 2, 3 e 5, nessa ordem. Suas notas, na primeira e segunda provas foram 3 e 7, respectivamente. Para ter média maior que ou igual a 6, sua nota na terceira prova deverá ser igual a ou maior que:", ["6,0.", "6,5.", "6,6.", "7,5.", "8,0."], "C", "fácil", "(3 × 2 + 7 × 3 + 5x) ÷ 10 ≥ 6, então 27 + 5x ≥ 60 e x ≥ 6,6. Alternativa C."),
      banca(MINC, "Quanto vale a média geométrica dos números 1, 2 e 32?", ["2.", "4.", "6.", "8.", "35/3."], "B", "fácil", "1 × 2 × 32 = 64, e a raiz cúbica de 64 é 4. Alternativa B."),
      banca("FGV · TJ-PI · Analista Judiciário", "O conselho diretor de uma empresa teve os mesmos 5 membros desde o ano 2012. Na última reunião deste ano de 2015 o membro mais velho, que tinha 58 anos, foi substituído por um mais jovem, mas a média de idade dos membros do conselho ficou igual à média das idades na mesma época de 2012. Na reunião de 2015, a idade do novo membro do conselho era de:", ["40 anos;", "41 anos;", "42 anos;", "43 anos;", "44 anos."], "D", "média", "Em três anos, a soma das idades dos 5 membros cresceu 15. Para a média voltar ao valor de 2012, a troca precisa tirar 15 da soma: 58 − 15 = 43. Alternativa D."),
      ce("A mediana do conjunto 7, 2, 9, 4, 5 é 9.", false, "fácil", "Errado. Ordenando: 2, 4, 5, 7, 9. A mediana é 5."),
      ce("Se a todos os salários de uma empresa for somado um abono de R$ 200,00, o desvio padrão dos salários não se altera.", true, "média", "Certo. Somar constante desloca os dados, mas não muda a dispersão."),
      ce("A moda do conjunto 3, 5, 5, 6, 8, 8, 8, 10 é 8.", true, "fácil", "Certo. O 8 aparece três vezes."),
      fc("Multiplicar todos os dados por 2 multiplica a variância por 4.", true, "Certo. A variância é multiplicada pelo quadrado da constante.",
        "O desvio padrão, que é a raiz, fica multiplicado por 2.",
        "Desvio padrão 3 vira 6; variância 9 vira 36.",
        "Somar constante não muda nenhum dos dois."),
      fc("A mediana é mais afetada por valores extremos que a média.", false, "Errado. É o contrário.",
        "A média puxa para o valor extremo; a mediana olha só para o centro.",
        "Salários 1, 1, 1, 1 e 100 mil: média 20,8 mil, mediana 1 mil.",
        "Por isso a mediana é preferida em dados de renda.")
    ]
  }
  ];

  M.push({ id: "raciocinio-logico", nome: "Raciocínio Lógico e Matemática", sigla: "RLM", leis: [],
    topicos: topicos.map(t => Object.assign({ status: "pronto" }, t)) });
})();
