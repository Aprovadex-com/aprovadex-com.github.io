// Estatística (PC-TO): aulas e questões da apostila do Aprovadex para o concurso PC-TO. Texto próprio.
(window.MATERIAS = window.MATERIAS || []).push({
 "id": "pcto-estatistica",
 "nome": "Estatística (PC-TO)",
 "sigla": "Est",
 "topicos": [
  {
   "id": "pcto-estatistica-1",
   "titulo": "Estatística descritiva e análise exploratória de dados",
   "base": "Edital PC-TO, item 1 de Estatística",
   "status": "pronto",
   "resumo": "<h3>1.1 Dados, tabelas, gráficos e diagramas</h3>\n<p>A <b>Estatística descritiva</b> organiza, resume e apresenta dados. A <b>análise exploratória</b> usa esses resumos para achar padrões e valores estranhos antes de qualquer conclusão. Já a <b>inferência</b> usa uma amostra para falar da população.</p>\n<ul>\n<li><b>População:</b> todos os elementos de interesse. <b>Amostra:</b> a parte observada.</li>\n<li><b>Parâmetro</b> é medida da população (média μ, desvio padrão σ). <b>Estatística</b> é medida da amostra (média x̄, desvio padrão s).</li>\n</ul>\n<h4>Tipos de variável</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Subtipo</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>qualitativa</td>\n<td>nominal (sem ordem)</td>\n<td>tipo de crime, cidade</td>\n</tr>\n<tr>\n<td>qualitativa</td>\n<td>ordinal (com ordem)</td>\n<td>escolaridade, classe na carreira</td>\n</tr>\n<tr>\n<td>quantitativa</td>\n<td>discreta (contagem)</td>\n<td>número de ocorrências</td>\n</tr>\n<tr>\n<td>quantitativa</td>\n<td>contínua (medição)</td>\n<td>altura, tempo de resposta</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Cuidado: Número nem sempre é variável quantitativa</h4>\n<p>CPF, CEP e número da viatura são rótulos: variáveis qualitativas nominais. Teste: faz sentido tirar a média?</p>\n</blockquote>\n<h4>Tabela de frequências</h4>\n<p>Número de ocorrências por dia em 20 dias:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Ocorrências</th>\n<th>Frequência absoluta</th>\n<th>Frequência relativa</th>\n<th>Absoluta acumulada</th>\n<th>Relativa acumulada</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>0</td>\n<td>3</td>\n<td>15%</td>\n<td>3</td>\n<td>15%</td>\n</tr>\n<tr>\n<td>1</td>\n<td>7</td>\n<td>35%</td>\n<td>10</td>\n<td>50%</td>\n</tr>\n<tr>\n<td>2</td>\n<td>6</td>\n<td>30%</td>\n<td>16</td>\n<td>80%</td>\n</tr>\n<tr>\n<td>3</td>\n<td>4</td>\n<td>20%</td>\n<td>20</td>\n<td>100%</td>\n</tr>\n</tbody></table></div>\n<p>A frequência relativa é a absoluta dividida pelo total. A acumulada responde &quot;em quantos dias houve <b>até</b> 2 ocorrências?&quot;: 16.</p>\n<p><b>Dados em classes.</b> Em 10 ⊢ 20, o 10 entra e o 20 não. A <b>amplitude da classe</b> é 10 e o <b>ponto médio</b> é 15.</p>\n<h4>Gráficos e diagramas</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Gráfico</th>\n<th>Para que serve</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>colunas ou barras</td>\n<td>comparar categorias</td>\n</tr>\n<tr>\n<td>setores (pizza)</td>\n<td>partes de um todo; ângulo = proporção × 360°</td>\n</tr>\n<tr>\n<td>linhas</td>\n<td>evolução no tempo</td>\n</tr>\n<tr>\n<td>histograma</td>\n<td>distribuição de variável contínua em classes; as colunas são <b>encostadas</b></td>\n</tr>\n<tr>\n<td>polígono de frequências</td>\n<td>liga os pontos médios do histograma</td>\n</tr>\n<tr>\n<td>ogiva</td>\n<td>frequências <b>acumuladas</b></td>\n</tr>\n<tr>\n<td>dispersão</td>\n<td>relação entre duas variáveis quantitativas</td>\n</tr>\n<tr>\n<td>ramo e folhas</td>\n<td>mostra a distribuição <b>sem perder os dados originais</b></td>\n</tr>\n<tr>\n<td>boxplot (caixa)</td>\n<td>mediana, quartis e valores discrepantes</td>\n</tr>\n</tbody></table></div>\n<p>(Figura na apostila em PDF: à esquerda, histograma com colunas encostadas; à direita, gráfico de colunas separadas para categorias)</p>\n<p>No histograma, quem representa a frequência é a <b>área</b> da coluna. Com classes de mesma largura, basta comparar as alturas; com larguras diferentes, a altura é a densidade: frequência dividida pela largura.</p>\n<p><b>Ramo e folhas.</b> Em &quot;3 | 1 4 4 8&quot;, o ramo é a dezena e as folhas são as unidades: 31, 34, 34 e 38.</p>\n<h4>Boxplot</h4>\n<p>A caixa vai do primeiro quartil (Q1) ao terceiro (Q3), e o traço interno é a <b>mediana</b>. A caixa contém os 50% centrais dos dados.</p>\n<p>(Figura na apostila em PDF: boxplot com Q1 = 20, mediana = 26, Q3 = 40, limite superior em 70 e um ponto discrepante acima dele)</p>\n<blockquote>\n<h4>Conceito: Regra do valor discrepante (outlier)</h4>\n<p>Intervalo interquartil: IQ = Q3 − Q1. É discrepante quem fica abaixo de Q1 − 1,5 × IQ ou acima de Q3 + 1,5 × IQ.</p>\n</blockquote>\n<p>O boxplot comum <b>não mostra a média nem o número de observações</b>. A banca gosta de afirmar o contrário.</p>\n<h3>1.2 Medidas de posição</h3>\n<h4>Média</h4>\n<blockquote>\n<h4>Conceito: Média aritmética</h4>\n<p>x̄ = (soma dos valores)/(quantidade de valores). Portanto, <b>soma = média × quantidade</b>, a relação que mais resolve questões.</p>\n</blockquote>\n<ul>\n<li><b>Média ponderada:</b> some cada valor multiplicado pelo peso e divida pela soma dos <b>pesos</b>. Em tabela de frequências, a frequência é o peso; em classes, use o ponto médio.</li>\n<li>A soma dos desvios em relação à média é sempre <b>zero</b>.</li>\n<li>Somar uma constante a todos os dados soma a mesma constante à média. Multiplicar todos por uma constante multiplica a média.</li>\n<li>A média é puxada por valores extremos.</li>\n</ul>\n<blockquote>\n<h4>Exemplo: Média de dois grupos</h4>\n<p>12 policiais com média de 30 anos e 8 com média de 40 anos. Soma total: 360 + 320 = 680. Média geral: 680/20 = 34, e não 35.</p>\n</blockquote>\n<h4>Mediana</h4>\n<p>É o valor central com os dados <b>em ordem</b>. Com quantidade ímpar, é o da posição (n + 1)/2. Com quantidade par, é a média dos dois centrais. É <b>resistente</b> a valores extremos: se o maior salário dobrar, a mediana não muda.</p>\n<h4>Moda</h4>\n<p>É o valor mais frequente. Pode não existir (amodal) ou haver mais de uma (bimodal, multimodal). É a única que serve para variável qualitativa nominal.</p>\n<h4>Quartis, decis e percentis</h4>\n<p>Dividem os dados <b>ordenados</b> em 4, 10 e 100 partes. Q2 = D5 = P50 = mediana. Um P90 de 45 minutos significa que cerca de 90% dos valores são de até 45 minutos.</p>\n<p>Para achar os quartis à mão, uma regra comum é tomar a mediana da metade inferior (Q1) e a da metade superior (Q3). Existem outras convenções, que dão resultados um pouco diferentes em amostras pequenas; siga a do enunciado.</p>\n<h4>Mediana em dados agrupados em classes</h4>\n<blockquote>\n<h4>Conceito: Interpolação</h4>\n<p>Mediana = limite inferior + (n/2 − frequência acumulada anterior)/(frequência da classe) × largura da classe</p>\n</blockquote>\n<blockquote>\n<h4>Exemplo: Interpolando</h4>\n<p>Classes 0 ⊢ 10 (8 dados), 10 ⊢ 20 (12 dados) e 20 ⊢ 30 (10 dados), n = 30. A posição é 15, que cai na segunda classe. Mediana = 10 + (15 − 8)/12 × 10 ≈ 15,8.</p>\n</blockquote>\n<h3>1.3 Medidas de dispersão</h3>\n<p>Dizem o quanto os dados se espalham. Duas delegacias podem ter a mesma média de ocorrências, uma regular e outra imprevisível.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Medida</th>\n<th>Como calcular</th>\n<th>Unidade</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>amplitude</td>\n<td>maior − menor</td>\n<td>a dos dados</td>\n</tr>\n<tr>\n<td>intervalo interquartil</td>\n<td>Q3 − Q1</td>\n<td>a dos dados</td>\n</tr>\n<tr>\n<td>desvio médio</td>\n<td>média das distâncias <b>em módulo</b> até a média</td>\n<td>a dos dados</td>\n</tr>\n<tr>\n<td>variância</td>\n<td>média dos <b>quadrados</b> dos desvios</td>\n<td>a dos dados <b>ao quadrado</b></td>\n</tr>\n<tr>\n<td>desvio padrão</td>\n<td>raiz quadrada da variância</td>\n<td>a dos dados</td>\n</tr>\n<tr>\n<td>coeficiente de variação</td>\n<td>desvio padrão ÷ média</td>\n<td><b>sem unidade</b> (em %)</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Cuidado: Divide por n ou por n − 1?</h4>\n<p>Variância <b>populacional</b> (σ²): divida por n. Variância <b>amostral</b> (s²): divida por n − 1. Procure as palavras &quot;população&quot; e &quot;amostra&quot; no enunciado.</p>\n</blockquote>\n<blockquote>\n<h4>Exemplo: Passo a passo</h4>\n<p>Dados: 2, 4, 6, 8. Média 5. Desvios: −3, −1, 1, 3. Quadrados: 9, 1, 1, 9, soma 20. Variância populacional: 20/4 = 5. Variância amostral: 20/3 ≈ 6,67.</p>\n</blockquote>\n<p><b>Atalho:</b> variância populacional = média dos quadrados − quadrado da média. No exemplo: (4 + 16 + 36 + 64)/4 − 25 = 30 − 25 = 5.</p>\n<h4>Propriedades</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Transformação nos dados</th>\n<th>Média</th>\n<th>Variância</th>\n<th>Desvio padrão</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>somar k</td>\n<td>soma k</td>\n<td><b>não muda</b></td>\n<td><b>não muda</b></td>\n</tr>\n<tr>\n<td>multiplicar por k</td>\n<td>multiplica por k</td>\n<td>multiplica por <b>k²</b></td>\n<td>multiplica por k, em valor absoluto</td>\n</tr>\n</tbody></table></div>\n<ul>\n<li>Desvio padrão nunca é negativo. É <b>zero</b> somente se todos os dados forem iguais.</li>\n<li>Para comparar a variabilidade de grandezas ou médias diferentes, use o <b>coeficiente de variação</b>: o menor indica dados mais homogêneos, em termos relativos.</li>\n</ul>\n<h3>1.4 Assimetria e curtose</h3>\n<h4>Assimetria</h4>\n<p>Mostra para que lado a distribuição se alonga. Quem dá o nome é a <b>cauda</b> (o lado mais comprido), e não o lado em que os dados se concentram.</p>\n<p>(Figura na apostila em PDF: três curvas: assimétrica à direita (positiva), com moda &lt; mediana &lt; média; simétrica, com as três iguais; assimétrica à esquerda (negativa), com média &lt; mediana &lt; moda)</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Forma</th>\n<th>Ordem típica (unimodal)</th>\n<th>Coeficiente</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>assimétrica à direita (positiva)</td>\n<td>moda &lt; mediana &lt; média</td>\n<td>&gt; 0</td>\n</tr>\n<tr>\n<td>simétrica</td>\n<td>média = mediana = moda</td>\n<td>0</td>\n</tr>\n<tr>\n<td>assimétrica à esquerda (negativa)</td>\n<td>média &lt; mediana &lt; moda</td>\n<td>&lt; 0</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Dica: A média corre atrás da cauda</h4>\n<p>A média é puxada pelos valores extremos. Se ela está à direita da mediana, a cauda está à direita. Renda é o exemplo clássico: poucos ganham muito, e a assimetria é positiva.</p>\n</blockquote>\n<p><b>Coeficientes de Pearson:</b> primeiro = (média − moda)/(desvio padrão); segundo = (3 × (média − mediana))/(desvio padrão).</p>\n<p><b>Coeficiente quartílico (de Bowley):</b> (Q3 + Q1 − 2 × mediana)/(Q3 − Q1). No boxplot, a mediana mais perto de Q1 indica assimetria positiva.</p>\n<blockquote>\n<h4>Cuidado: Simetria e igualdade das medidas</h4>\n<p>Em distribuição simétrica, a média e a mediana coincidem. O contrário não vale sempre: há distribuições assimétricas com média igual à mediana.</p>\n</blockquote>\n<h4>Curtose</h4>\n<p>Indica o achatamento da curva ou, mais precisamente, o peso das caudas, em comparação com a distribuição normal.</p>\n<p>(Figura na apostila em PDF: três curvas de mesmo centro: leptocúrtica, mais alta e afilada; mesocúrtica, a normal; platicúrtica, mais achatada)</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Nome</th>\n<th>Forma</th>\n<th>Coeficiente de momentos</th>\n<th>Excesso (coeficiente − 3)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>leptocúrtica</td>\n<td>mais afilada, caudas pesadas</td>\n<td>&gt; 3</td>\n<td>&gt; 0</td>\n</tr>\n<tr>\n<td>mesocúrtica</td>\n<td>igual à normal</td>\n<td>3</td>\n<td>0</td>\n</tr>\n<tr>\n<td>platicúrtica</td>\n<td>mais achatada, caudas leves</td>\n<td>&lt; 3</td>\n<td>&lt; 0</td>\n</tr>\n</tbody></table></div>\n<p>Existe também o <b>coeficiente percentílico</b>: (Q3 − Q1)/(2 × (P90 − P10)), em que a normal vale cerca de 0,263. Nele a leitura <b>se inverte</b>: abaixo de 0,263 é leptocúrtica; acima, platicúrtica.</p>\n<p>Para lembrar: <b>plati</b> vem de &quot;plano&quot;. E curtose não mede dispersão: duas distribuições podem ter o mesmo desvio padrão e curtoses diferentes.</p>",
   "mapa": {
    "t": "Estatística descritiva e análise exploratória de dados",
    "c": [
     {
      "t": "Dados, tabelas, gráficos e diagramas"
     },
     {
      "t": "Medidas de posição"
     },
     {
      "t": "Medidas de dispersão"
     },
     {
      "t": "Assimetria e curtose"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Em um cadastro de presos, constam o número da cela, a escolaridade, o número de condenações e a altura de cada pessoa. Essas variáveis classificam-se, respectivamente, como",
     "alternativas": [
      "quantitativa discreta, qualitativa nominal, quantitativa discreta e quantitativa contínua.",
      "qualitativa nominal, qualitativa ordinal, quantitativa discreta e quantitativa contínua.",
      "qualitativa ordinal, qualitativa nominal, quantitativa contínua e quantitativa contínua.",
      "quantitativa discreta, qualitativa ordinal, quantitativa contínua e quantitativa discreta.",
      "qualitativa nominal, qualitativa nominal, quantitativa discreta e quantitativa discreta."
     ],
     "gabarito": 1,
     "comentario": "O número da cela é um rótulo. A escolaridade tem ordem natural. Condenações se contam. Altura se mede.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um gráfico de setores que representa 480 ocorrências, os furtos ocupam um setor de 135°. O número de furtos é",
     "alternativas": [
      "135.",
      "160.",
      "180.",
      "192.",
      "240."
     ],
     "gabarito": 2,
     "comentario": "135/360 = 3/8. Três oitavos de 480 são 180.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em 50 dias, o número diário de prisões em flagrante foi: 0 em 12 dias; 1 em 18 dias; 2 em 13 dias; e 3 ou mais em 7 dias. O percentual de dias com, no máximo, 1 prisão foi de",
     "alternativas": [
      "24%.",
      "36%.",
      "40%.",
      "60%.",
      "86%."
     ],
     "gabarito": 3,
     "comentario": "\"No máximo 1\" reúne os dias com 0 e com 1: 12 + 18 = 30 dias. 30/50 = 60%. A opção B considera apenas os dias com exatamente 1.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um boxplot do tempo de atendimento de chamadas, o primeiro quartil é 12 min, a mediana é 15 min e o terceiro quartil é 20 min. Pela regra de 1,5 intervalo interquartil, é discrepante um tempo de",
     "alternativas": [
      "5 min.",
      "20 min.",
      "28 min.",
      "32 min.",
      "34 min."
     ],
     "gabarito": 4,
     "comentario": "IQ = 20 − 12 = 8 e 1,5 × 8 = 12. Limites: 12 − 12 = 0 e 20 + 12 = 32. Só 34 ultrapassa 32. O valor 32 está exatamente no limite e não é discrepante.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Acerca das representações gráficas de dados, assinale a opção correta.",
     "alternativas": [
      "O histograma é o gráfico adequado para comparar categorias sem ordem, como tipos de crime.",
      "O diagrama de ramo e folhas permite recuperar os valores originais dos dados.",
      "O boxplot informa a média e o tamanho da amostra.",
      "A ogiva representa frequências simples, não acumuladas.",
      "O gráfico de setores é o mais indicado para mostrar a evolução de uma variável ao longo do tempo."
     ],
     "gabarito": 1,
     "comentario": "A descreve o gráfico de colunas. O boxplot (C) mostra mediana e quartis. A ogiva (D) é de frequências acumuladas. Para evolução no tempo (E), usa-se linha.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O número de furtos registrados em nove dias foi 5, 7, 3, 0, 2, 1, 7, 8 e 3. A diferença D = média − mediana é igual a",
     "alternativas": [
      "−2.",
      "−1.",
      "0.",
      "1.",
      "2."
     ],
     "gabarito": 3,
     "comentario": "Soma 36 e média 36/9 = 4. Em ordem: 0, 1, 2, 3, 3, 5, 7, 7, 8, mediana 3. D = 4 − 3 = 1. Sem ordenar, o quinto valor seria 2, um erro clássico.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 54, depois anulada por problema de redação (enunciado reescrito e corrigido)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A média de idade de 9 investigadores é 34 anos. Com a chegada de mais um investigador, a média passou a 35 anos. A idade desse investigador é",
     "alternativas": [
      "35 anos.",
      "36 anos.",
      "40 anos.",
      "44 anos.",
      "45 anos."
     ],
     "gabarito": 3,
     "comentario": "Soma antes: 9 × 34 = 306. Soma depois: 10 × 35 = 350. Diferença: 44 anos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Os salários de cinco funcionários de uma empresa investigada são R$ 2 mil, R$ 2 mil, R$ 3 mil, R$ 4 mil e R$ 9 mil. Se o maior salário passar a R$ 19 mil, então",
     "alternativas": [
      "a média e a mediana não se alterarão.",
      "a média aumentará R$ 2 mil e a mediana não se alterará.",
      "a média aumentará R$ 10 mil e a mediana não se alterará.",
      "a média e a mediana aumentarão R$ 2 mil.",
      "a moda aumentará."
     ],
     "gabarito": 1,
     "comentario": "A média vai de 20/5 = 4 para 30/5 = 6. A mediana continua 3 e a moda continua 2.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um concurso, a nota final é a média ponderada da prova objetiva, com peso 3, e da discursiva, com peso 2. Quem obteve 70 na objetiva precisa, para alcançar nota final 74, de nota na discursiva igual a",
     "alternativas": [
      "76.",
      "78.",
      "80.",
      "82.",
      "84."
     ],
     "gabarito": 2,
     "comentario": "(3 × 70 + 2d)/5 = 74. Então 210 + 2d = 370 e d = 80.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O tempo de resposta de 40 chamadas foi distribuído assim: 0 ⊢ 10 min, 10 chamadas; 10 ⊢ 20 min, 16 chamadas; 20 ⊢ 30 min, 14 chamadas. Por interpolação linear, a mediana do tempo de resposta é de",
     "alternativas": [
      "15,00 min.",
      "16,25 min.",
      "17,50 min.",
      "18,75 min.",
      "20,00 min."
     ],
     "gabarito": 1,
     "comentario": "Posição 40/2 = 20, na segunda classe, com 10 acumuladas antes. Mediana = 10 + (20 − 10)/16 × 10 = 10 + 6,25 = 16,25 min.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Entre 2017 e 2021, a taxa anual de determinado crime em Pernambuco teve máximo de 57 por 100 mil habitantes, em 2017, e mínimo de 34 por 100 mil, em 2021. A diferença entre esses dois valores, igual a 23, é a medida de dispersão denominada",
     "alternativas": [
      "desvio padrão.",
      "variância.",
      "curtose.",
      "intervalo interquartil.",
      "amplitude amostral."
     ],
     "gabarito": 4,
     "comentario": "Maior menos menor é a amplitude. O intervalo interquartil usa Q3 e Q1, e a curtose nem sequer é medida de dispersão.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 55 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O número de prisões em cinco operações, consideradas como uma população, foi 3, 5, 5, 7 e 10. A variância populacional desses dados é",
     "alternativas": [
      "2,4.",
      "5,2.",
      "5,6.",
      "7,0.",
      "28,0."
     ],
     "gabarito": 2,
     "comentario": "Média: 30/5 = 6. Quadrados dos desvios: 9 + 1 + 1 + 1 + 16 = 28. Variância: 28/5 = 5,6. Se fosse amostra, seria 28/4 = 7, a opção D.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A remuneração dos servidores de um órgão tem média de R$ 6.000 e desvio padrão de R$ 900. Se todos receberem reajuste de 10% e, em seguida, um abono fixo de R$ 200, a nova média e o novo desvio padrão serão, respectivamente,",
     "alternativas": [
      "R$ 6.600 e R$ 990.",
      "R$ 6.800 e R$ 900.",
      "R$ 6.800 e R$ 990.",
      "R$ 6.800 e R$ 1.190.",
      "R$ 6.600 e R$ 1.190."
     ],
     "gabarito": 2,
     "comentario": "Média: 6.000 × 1,1 + 200 = 6.800. Desvio padrão: 900 × 1,1 = 990; a soma do abono não o altera.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na delegacia X, a média é de 50 ocorrências por dia, com desvio padrão de 5. Na delegacia Y, a média é de 20 ocorrências por dia, com desvio padrão de 4. É correto afirmar que",
     "alternativas": [
      "X tem maior variabilidade absoluta e maior variabilidade relativa.",
      "X tem maior variabilidade absoluta, e Y tem maior variabilidade relativa.",
      "Y tem maior variabilidade absoluta e maior variabilidade relativa.",
      "Y tem maior variabilidade absoluta, e X tem maior variabilidade relativa.",
      "as duas têm a mesma variabilidade relativa."
     ],
     "gabarito": 1,
     "comentario": "Absoluta: 5 > 4, X. Relativa: X tem coeficiente de variação 5/50 = 10%, e Y tem 4/20 = 20%.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A respeito das medidas de dispersão, assinale a opção correta.",
     "alternativas": [
      "O desvio padrão pode ser negativo quando há muitos valores abaixo da média.",
      "A variância tem a mesma unidade de medida dos dados.",
      "Se todos os valores de um conjunto forem multiplicados por 3, a variância será multiplicada por 9.",
      "Somar 10 a todos os valores aumenta o desvio padrão em 10.",
      "A soma dos desvios em relação à média mede a dispersão dos dados."
     ],
     "gabarito": 2,
     "comentario": "A variância é multiplicada por 3² = 9. A é falsa: raiz quadrada não é negativa. B: a unidade fica ao quadrado. D: somar constante não altera a dispersão. E: essa soma é sempre zero, por isso se elevam os desvios ao quadrado.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma distribuição unimodal do tempo de conclusão de inquéritos, a moda é 30 dias, a mediana é 38 dias e a média é 47 dias. Essa distribuição é",
     "alternativas": [
      "simétrica.",
      "assimétrica à direita, com assimetria positiva.",
      "assimétrica à esquerda, com assimetria negativa.",
      "assimétrica à direita, com assimetria negativa.",
      "platicúrtica, necessariamente."
     ],
     "gabarito": 1,
     "comentario": "Moda < mediana < média: a média foi puxada por inquéritos muito demorados, a cauda está à direita. Nada se pode dizer da curtose com esses dados.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma distribuição tem média 52, mediana 50 e desvio padrão 8. O segundo coeficiente de assimetria de Pearson é igual a",
     "alternativas": [
      "−0,75.",
      "0,25.",
      "0,50.",
      "0,75.",
      "1,50."
     ],
     "gabarito": 3,
     "comentario": "3 × (52 − 50)/8 = 6/8 = 0,75, assimetria positiva. Esquecer o fator 3 leva à opção B.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O coeficiente de curtose de um conjunto de dados, calculado pelos momentos, é igual a 4,2. Em comparação com a distribuição normal, cujo coeficiente é 3, essa distribuição é",
     "alternativas": [
      "mesocúrtica.",
      "platicúrtica, com caudas mais leves.",
      "platicúrtica, com caudas mais pesadas.",
      "leptocúrtica, com caudas mais leves.",
      "leptocúrtica, com caudas mais pesadas."
     ],
     "gabarito": 4,
     "comentario": "4,2 > 3, portanto leptocúrtica: mais afilada, com caudas pesadas. O excesso de curtose é 1,2.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um conjunto de dados, Q1 = 10, mediana = 14 e Q3 = 26. O coeficiente quartílico de assimetria é igual a",
     "alternativas": [
      "−0,5.",
      "0,0.",
      "0,25.",
      "0,5.",
      "0,8."
     ],
     "gabarito": 3,
     "comentario": "(26 + 10 − 28)/(26 − 10) = 8/16 = 0,5. A mediana está mais perto de Q1, o que confirma a assimetria positiva.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-estatistica-2",
   "titulo": "Probabilidade",
   "base": "Edital PC-TO, item 2 de Estatística",
   "status": "pronto",
   "resumo": "<h3>2.1 Definições básicas e axiomas</h3>\n<ul>\n<li><b>Experimento aleatório:</b> o resultado não pode ser previsto com certeza.</li>\n<li><b>Espaço amostral (Ω ou S):</b> conjunto de todos os resultados possíveis.</li>\n<li><b>Evento:</b> subconjunto do espaço amostral. Ω é o evento <b>certo</b> e ∅ é o <b>impossível</b>.</li>\n</ul>\n<p>Três maneiras de atribuir probabilidade: <b>clássica</b> (favoráveis/possíveis, com resultados igualmente prováveis), <b>frequentista</b> (proporção observada em muitas repetições) e <b>subjetiva</b> (grau de crença).</p>\n<blockquote>\n<h4>Conceito: Axiomas de Kolmogorov</h4>\n<ol>\n<li><p>P(A) ≥ 0 para todo evento A.</p>\n</li>\n<li><p>P(Ω) = 1.</p>\n</li>\n<li><p>Se A e B são <b>mutuamente exclusivos</b> (A ∩ B = ∅), P(A ∪ B) = P(A) + P(B). O mesmo vale para uma sequência de eventos exclusivos dois a dois.</p>\n</li>\n</ol>\n</blockquote>\n<p>Dos axiomas saem as propriedades: P(∅) = 0; P(não A) = 1 − P(A); se A ⊂ B, então P(A) ≤ P(B); e, para quaisquer eventos:</p>\n<blockquote>\n<h4>Conceito: Regra da adição</h4>\n<p>P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</p>\n</blockquote>\n<blockquote>\n<h4>Cuidado: Axioma ou propriedade?</h4>\n<p>P(A) ≤ 1 e P(∅) = 0 são verdadeiras, mas são <b>consequências</b>, e não axiomas.</p>\n</blockquote>\n<h3>2.2 Probabilidade condicional</h3>\n<p>P(A | B) lê-se &quot;probabilidade de A <b>dado que</b> B ocorreu&quot;. O espaço amostral encolhe para B:</p>\n<blockquote>\n<h4>Conceito: Condicional</h4>\n<p>P(A | B) = (P(A ∩ B))/P(B), com P(B) &gt; 0. Daí a <b>regra do produto</b>: P(A ∩ B) = P(B) × P(A | B).</p>\n</blockquote>\n<p>Em tabela, &quot;dado que&quot; manda você olhar só uma linha ou só uma coluna:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Reincidente</th>\n<th>Primário</th>\n<th>Total</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Homens</td>\n<td>60</td>\n<td>90</td>\n<td>150</td>\n</tr>\n<tr>\n<td>Mulheres</td>\n<td>10</td>\n<td>40</td>\n<td>50</td>\n</tr>\n<tr>\n<td>Total</td>\n<td>70</td>\n<td>130</td>\n<td>200</td>\n</tr>\n</tbody></table></div>\n<ul>\n<li>P(reincidente) = 70/200 = 35%.</li>\n<li>P(reincidente <b>e</b> mulher) = 10/200 = 5%.</li>\n<li>P(reincidente <b>dado</b> mulher) = 10/50 = 20%.</li>\n<li>P(mulher <b>dado</b> reincidente) = 10/70 ≈ 14,3%.</li>\n</ul>\n<p>P(A | B) e P(B | A) são coisas diferentes. Trocar uma pela outra é a pegadinha preferida.</p>\n<h3>Independência</h3>\n<p>A e B são <b>independentes</b> quando a ocorrência de um não altera a probabilidade do outro:</p>\n<blockquote>\n<h4>Conceito: Teste da independência</h4>\n<p>P(A ∩ B) = P(A) × P(B). É o mesmo que P(A | B) = P(A), quando P(B) &gt; 0.</p>\n</blockquote>\n<p>Se A e B são independentes, também são independentes A e &quot;não B&quot;, &quot;não A&quot; e B, e &quot;não A&quot; e &quot;não B&quot;.</p>\n<blockquote>\n<h4>Como a banca cobra: Exclusivos não são independentes</h4>\n<p>Se A e B são mutuamente exclusivos e ambos têm probabilidade positiva, eles são <b>dependentes</b>: a ocorrência de um torna o outro impossível. A banca troca esses dois conceitos com frequência.</p>\n</blockquote>\n<p>Para três ou mais eventos, a independência exige que a regra do produto valha para <b>todos</b> os grupos, de dois em dois, de três em três etc.</p>\n<h3>Probabilidade total e Bayes</h3>\n<p>Quando um resultado pode vir de vários caminhos, some os caminhos. Para saber de que caminho ele veio, divida:</p>\n<p>P(causa | resultado) = (probabilidade do caminho dessa causa)/(soma de todos os caminhos)</p>\n<blockquote>\n<h4>Exemplo: Teste para entorpecente</h4>\n<p>10% das amostras contêm a droga. O teste acusa 90% das que contêm e, por engano, 5% das que não contêm. O teste deu positivo; qual a chance de haver droga?</p>\n<p>Imagine 1.000 amostras. Com droga: 100, das quais 90 dão positivo. Sem droga: 900, das quais 45 dão positivo. Total de positivos: 135. Resposta: 90/135 = 2/3 ≈ 66,7%, bem menos que os 90% que a intuição sugere.</p>\n</blockquote>\n<p>Imaginar 1.000 casos transforma Bayes em uma tabela, e dispensa decorar a fórmula.</p>",
   "mapa": {
    "t": "Probabilidade",
    "c": [
     {
      "t": "Definições básicas e axiomas"
     },
     {
      "t": "Probabilidade condicional"
     },
     {
      "t": "Independência"
     },
     {
      "t": "Probabilidade total e Bayes"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Quatro eventos coletivamente independentes têm probabilidades 0,4, 0,3, 0,2 e 0,1. A probabilidade de os quatro ocorrerem simultaneamente é igual a",
     "alternativas": [
      "0.",
      "0,0024.",
      "0,0128.",
      "0,0256.",
      "0,25."
     ],
     "gabarito": 1,
     "comentario": "Com independência, multiplica-se: 0,4 × 0,3 × 0,2 × 0,1 = 0,0024. A soma das quatro é 1, o que tenta o candidato a pensar em eventos exclusivos, cuja interseção teria probabilidade 0.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 57 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Sejam A e B eventos com P(A) = 0,5, P(B) = 0,4 e P(A ∪ B) = 0,7. É correto afirmar que A e B são",
     "alternativas": [
      "mutuamente exclusivos e independentes.",
      "mutuamente exclusivos e dependentes.",
      "independentes, mas não mutuamente exclusivos.",
      "dependentes, mas não mutuamente exclusivos.",
      "complementares."
     ],
     "gabarito": 2,
     "comentario": "P(A ∩ B) = 0,5 + 0,4 − 0,7 = 0,2, que não é zero: não são exclusivos. E 0,5 × 0,4 = 0,2, igual à interseção: são independentes.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De 200 pessoas presas, 150 são homens, dos quais 60 são reincidentes; das 50 mulheres, 10 são reincidentes. Selecionada ao acaso uma pessoa reincidente, a probabilidade de ser mulher é",
     "alternativas": [
      "1/20.",
      "1/7.",
      "1/6.",
      "1/5.",
      "1/4."
     ],
     "gabarito": 1,
     "comentario": "\"Reincidente\" já é certo, então o total é 70. Mulheres entre os reincidentes: 10/70 = 1/7. A opção D é a condicional invertida (10/50), e A é a interseção (10/200).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação aos axiomas e às propriedades da probabilidade, assinale a opção correta.",
     "alternativas": [
      "Se dois eventos com probabilidades positivas são mutuamente exclusivos, então são independentes.",
      "Para quaisquer eventos A e B, P(A ∪ B) = P(A) + P(B).",
      "Se A está contido em B, então P(A) é maior ou igual a P(B).",
      "Se A e B são independentes, então A e o complementar de B também são independentes.",
      "A probabilidade condicional P(A | B) é sempre igual a P(B | A)."
     ],
     "gabarito": 3,
     "comentario": "A: exclusivos com probabilidade positiva são dependentes. B: só vale se a interseção tiver probabilidade zero. C: é o contrário, P(A) ≤ P(B). E: só coincidem em casos particulares, como quando P(A) = P(B).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma cidade, 60% das ocorrências são registradas pela internet e 40%, presencialmente. São incompletos 20% dos registros pela internet e 5% dos presenciais. Escolhido ao acaso um registro incompleto, a probabilidade de ter sido feito pela internet é",
     "alternativas": [
      "6/7.",
      "3/5.",
      "4/5.",
      "7/50.",
      "3/25."
     ],
     "gabarito": 0,
     "comentario": "Em 1.000 registros: internet 600, com 120 incompletos; presencial 400, com 20 incompletos. Total de incompletos: 140. Resposta: 120/140 = 6/7. A opção D é a probabilidade de um registro ser incompleto (140/1.000).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Dois investigadores tentam, de forma independente, localizar um foragido, com probabilidades de sucesso de 0,6 e 0,5. A probabilidade de o foragido ser localizado por pelo menos um deles é",
     "alternativas": [
      "0,30.",
      "0,50.",
      "0,55.",
      "0,80.",
      "1,10."
     ],
     "gabarito": 3,
     "comentario": "Nenhum localiza: 0,4 × 0,5 = 0,2. Pelo menos um: 0,8. A opção E soma as probabilidades e passa de 1, o que é impossível.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-estatistica-3",
   "titulo": "Técnicas de amostragem",
   "base": "Edital PC-TO, item 3 de Estatística",
   "status": "pronto",
   "resumo": "<p><b>Censo</b> examina toda a população. <b>Amostragem</b> examina uma parte, para gastar menos tempo e dinheiro. Na amostragem <b>probabilística</b>, todo elemento tem probabilidade conhecida e diferente de zero de ser escolhido, e por isso é possível medir o erro. Na <b>não probabilística</b> (por conveniência, por julgamento, por cotas, bola de neve), não.</p>\n<h3>3.1 As quatro técnicas do edital</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Técnica</th>\n<th>Como se faz</th>\n<th>Palavras que a denunciam</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>aleatória simples</b></td>\n<td>sorteia-se direto da lista completa; todas as amostras de tamanho n têm a mesma chance</td>\n<td>sorteio, lista única</td>\n</tr>\n<tr>\n<td><b>estratificada</b></td>\n<td>divide-se em grupos <b>homogêneos por dentro</b> e sorteia-se <b>em todos</b> eles</td>\n<td>por sexo, faixa etária, região; &quot;em cada grupo&quot;</td>\n</tr>\n<tr>\n<td><b>sistemática</b></td>\n<td>sorteia-se o início e depois se pega um a cada k</td>\n<td>&quot;a cada 10&quot;, fila, linha de produção</td>\n</tr>\n<tr>\n<td><b>por conglomerados</b></td>\n<td>sorteiam-se <b>grupos inteiros</b> e observam-se os elementos deles</td>\n<td>quarteirões, celas, escolas; &quot;todos os do grupo&quot;</td>\n</tr>\n</tbody></table></div>\n<p>(Figura na apostila em PDF: comparação: na estratificada, retiram-se alguns elementos de todos os grupos; por conglomerados, sorteiam-se alguns grupos e observam-se todos os seus elementos)</p>\n<blockquote>\n<h4>Dica: Estratificada ou conglomerados?</h4>\n<p>Estratificada: <b>alguns de todos</b> os grupos. Conglomerados: <b>todos de alguns</b> grupos. O estrato deve ser homogêneo por dentro e diferente dos demais. O conglomerado ideal é o contrário: heterogêneo por dentro, uma miniatura da população.</p>\n</blockquote>\n<p><b>Conglomerados em dois estágios:</b> sorteiam-se os grupos e, dentro deles, sorteiam-se elementos.</p>\n<p><b>Sistemática.</b> O intervalo é k = N/n. Com N = 1.000 e n = 50, k = 20. Sorteia-se um início entre 1 e 20; se sair 7, entram 7, 27, 47 e assim por diante. O risco é a lista ter um ciclo que coincida com k.</p>\n<h3>Alocação na amostra estratificada</h3>\n<ul>\n<li><b>Uniforme:</b> o mesmo número em cada estrato.</li>\n<li><b>Proporcional:</b> conforme o tamanho do estrato: n × (tamanho do estrato)/(tamanho da população).</li>\n<li><b>Ótima de Neyman:</b> conforme o produto <b>tamanho × desvio padrão</b> do estrato. Estrato grande e variável recebe mais.</li>\n</ul>\n<blockquote>\n<h4>Exemplo: Proporcional</h4>\n<p>População de 1.000: 500 da capital, 300 do interior e 200 da zona rural. Em amostra de 80: 40, 24 e 16.</p>\n</blockquote>\n<h3>3.2 Tamanho amostral</h3>\n<p>O <b>erro padrão da média</b> é σ/√n. A <b>margem de erro</b> é E = z × σ/√n. Isolando n:</p>\n<blockquote>\n<h4>Conceito: Fórmulas do tamanho da amostra</h4>\n<p><b>Para estimar média:</b> n = ( (z × σ)/E )²</p>\n<p><b>Para estimar proporção:</b> n = (z² × p × (1 − p))/E²</p>\n<p>Se p é desconhecido, use p = 0,5, que dá o maior n possível. Arredonde sempre <b>para cima</b>.</p>\n</blockquote>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Confiança</th>\n<th>z</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>90%</td>\n<td>1,645 (≈ 1,64)</td>\n</tr>\n<tr>\n<td>95%</td>\n<td>1,96</td>\n</tr>\n<tr>\n<td>99%</td>\n<td>2,576 (≈ 2,58)</td>\n</tr>\n</tbody></table></div>\n<p><b>População finita.</b> Quando a amostra seria uma parte considerável da população, corrija para baixo: n = n₀/(1 + (n₀ − 1)/N), em que n₀ é o tamanho calculado sem correção e N é o da população.</p>\n<blockquote>\n<h4>Exemplo: Proporção com 95% e margem de 5 pontos percentuais</h4>\n<p>n₀ = 1,96² × 0,5 × 0,5 / 0,05² = 3,8416 × 0,25 / 0,0025 = 384,16, então 385. Se a população tiver só 1.000 pessoas: 384,16 / (1 + 383,16/1.000) ≈ 277,7, então 278.</p>\n</blockquote>\n<h3>O que faz n mudar</h3>\n<ul>\n<li><b>Metade do erro exige o quádruplo da amostra</b>, porque o erro está ao quadrado. Um terço do erro exige nove vezes.</li>\n<li>Mais confiança (z maior) exige amostra maior.</li>\n<li>Mais variabilidade (σ maior) exige amostra maior.</li>\n<li>Para populações muito grandes, o tamanho da população quase não influencia.</li>\n</ul>",
   "mapa": {
    "t": "Técnicas de amostragem",
    "c": [
     {
      "t": "As quatro técnicas do edital"
     },
     {
      "t": "Alocação na amostra estratificada"
     },
     {
      "t": "Tamanho amostral"
     },
     {
      "t": "O que faz n mudar"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Uma penitenciária tem 2 mil detentos distribuídos em 100 celas. Para uma pesquisa, foram sorteadas 10 celas e entrevistados todos os 193 detentos que nelas estavam. A técnica empregada foi a amostragem",
     "alternativas": [
      "aleatória simples.",
      "estratificada com alocação uniforme.",
      "estratificada com alocação proporcional.",
      "sistemática.",
      "por conglomerados."
     ],
     "gabarito": 4,
     "comentario": "Sorteou-se a cela, o grupo, e não o detento, e todos os do grupo foram ouvidos: conglomerados. Seria estratificada se houvesse detentos sorteados em todas as 100 celas.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 58 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma população de 600 mil pessoas foi dividida em cinco estratos, com tamanhos de 50 mil (I), 80 mil (II), 120 mil (III), 160 mil (IV) e 190 mil (V). Os desvios padrão da variável de interesse são, respectivamente, 5, 4, 3, 2 e 1. Pela alocação ótima de Neyman, o estrato que deve receber o maior número de unidades amostrais é o",
     "alternativas": [
      "I.",
      "II.",
      "III.",
      "IV.",
      "V."
     ],
     "gabarito": 2,
     "comentario": "Tamanho × desvio padrão, em milhares: 250, 320, 360, 320 e 190. O maior é o do estrato III. Nem o maior estrato (V) nem o mais variável (I) ganha sozinho: conta o produto.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 59 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em amostragem aleatória simples com reposição, deseja-se que o erro padrão da média amostral seja igual a 4% do desvio padrão populacional. O tamanho da amostra deve ser igual a",
     "alternativas": [
      "625.",
      "400.",
      "256.",
      "25.",
      "4."
     ],
     "gabarito": 0,
     "comentario": "σ/√n = 0,04σ. O σ se cancela: √n = 1/0,04 = 25 e n = 625. A opção D é √n, e não n.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 60 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um órgão tem 240 delegados, 360 escrivães e 1.200 investigadores. Em uma amostra estratificada de 150 servidores, com alocação proporcional, o número de escrivães deve ser",
     "alternativas": [
      "20.",
      "30.",
      "36.",
      "50.",
      "100."
     ],
     "gabarito": 1,
     "comentario": "Total: 1.800. Escrivães: 360/1.800 = 1/5. Um quinto de 150 é 30. A opção D é a alocação uniforme (150/3).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma pesquisa com 400 entrevistados tem margem de erro de 5 pontos percentuais. Mantidos o nível de confiança e a proporção estimada, e desprezada a correção para população finita, para que a margem de erro caia para 2,5 pontos percentuais o número de entrevistados deve ser",
     "alternativas": [
      "200.",
      "566.",
      "800.",
      "1.200.",
      "1.600."
     ],
     "gabarito": 4,
     "comentario": "Metade do erro exige 2² = 4 vezes a amostra: 4 × 400 = 1.600.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Deseja-se estimar a média do tempo de resposta a chamadas com 95% de confiança (z = 1,96) e margem de erro de 2 minutos. Sabendo-se que o desvio padrão populacional é de 10 minutos, o menor tamanho de amostra que atende a essas condições é",
     "alternativas": [
      "10.",
      "49.",
      "96.",
      "97.",
      "385."
     ],
     "gabarito": 3,
     "comentario": "n = (1,96 × 10/2)² = 9,8² = 96,04. Com 96 a margem ainda passa um pouco de 2, então se arredonda para cima: 97.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De uma lista de 3.000 boletins numerados em sequência, será retirada uma amostra sistemática de 120 boletins. Se o primeiro sorteado foi o de número 14, o quinto boletim da amostra será o de número",
     "alternativas": [
      "70.",
      "89.",
      "114.",
      "139.",
      "494."
     ],
     "gabarito": 2,
     "comentario": "k = 3.000/120 = 25. O quinto é 14 + 4 × 25 = 114. Somar 5 vezes o intervalo leva à opção D.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-estatistica-simulado",
   "titulo": "Simulado de Estatística",
   "base": "Edital PC-TO, todos os itens de Estatística",
   "status": "pronto",
   "resumo": "<p>São 5 questões que misturam os assuntos da matéria. Faça depois de estudar todos os tópicos, sem consulta, e revise a teoria do que errar.</p>",
   "mapa": {
    "t": "Simulado",
    "c": [
     {
      "t": "Estatística descritiva e análise exploratória de dados"
     },
     {
      "t": "Probabilidade"
     },
     {
      "t": "Técnicas de amostragem"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Os tempos, em minutos, de seis atendimentos foram 8, 12, 12, 15, 19 e 24. A respeito desses dados, assinale a opção correta.",
     "alternativas": [
      "A média é menor que a mediana.",
      "A mediana é igual a 12.",
      "A moda é igual à mediana.",
      "A amplitude é igual a 24.",
      "A média é igual a 15 e a mediana, a 13,5."
     ],
     "gabarito": 4,
     "comentario": "Soma 90 e média 15. Mediana: (12 + 15)/2 = 13,5. Moda 12. Amplitude: 24 − 8 = 16.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma variável X tem variância igual a 9. A variância e o desvio padrão de Y = 5 − 2X são, respectivamente,",
     "alternativas": [
      "−18 e 6.",
      "18 e 6.",
      "23 e 11.",
      "36 e 6.",
      "41 e 6."
     ],
     "gabarito": 3,
     "comentario": "Somar 5 não altera a dispersão. Multiplicar por −2 multiplica a variância por 4: 36. O desvio padrão é √36 = 6.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Sejam A e B eventos independentes, com P(A) = 0,3 e P(A ∪ B) = 0,65. A probabilidade de B é igual a",
     "alternativas": [
      "0,195.",
      "0,35.",
      "0,40.",
      "0,45.",
      "0,50."
     ],
     "gabarito": 4,
     "comentario": "0,65 = 0,3 + p − 0,3p. Então 0,35 = 0,7p e p = 0,5. A opção B supõe eventos mutuamente exclusivos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Para estudar a satisfação dos moradores de um estado, um instituto separou a população por mesorregião e, em cada uma delas, sorteou moradores em número proporcional à população local. Trata-se de amostragem",
     "alternativas": [
      "aleatória simples.",
      "sistemática.",
      "estratificada com alocação proporcional.",
      "por conglomerados em um estágio.",
      "por cotas, não probabilística."
     ],
     "gabarito": 2,
     "comentario": "Houve sorteio em todas as regiões, em número proporcional. Por conglomerados, só algumas regiões seriam sorteadas. Não é por cotas, porque houve sorteio.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma distribuição de renda com longa cauda à direita, é correto afirmar que, tipicamente,",
     "alternativas": [
      "a média é maior que a mediana, e o coeficiente de assimetria é positivo.",
      "a média é menor que a mediana, e o coeficiente de assimetria é positivo.",
      "a média é maior que a mediana, e o coeficiente de assimetria é negativo.",
      "a média é igual à mediana, e o coeficiente de assimetria é zero.",
      "a moda é maior que a média, e a distribuição é platicúrtica."
     ],
     "gabarito": 0,
     "comentario": "Cauda à direita significa assimetria positiva, com a média puxada pelos valores altos: moda < mediana < média.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  }
 ]
});
