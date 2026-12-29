// Matemática e Lógica (PC-TO): aulas e questões da apostila do Aprovadex para o concurso PC-TO. Texto próprio.
(window.MATERIAS = window.MATERIAS || []).push({
 "id": "pcto-matematica",
 "nome": "Matemática e Lógica (PC-TO)",
 "sigla": "Mat",
 "topicos": [
  {
   "id": "pcto-matematica-1",
   "titulo": "Conjuntos numéricos: inteiros, racionais e reais",
   "base": "Edital PC-TO, item 1 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>Todo número da prova pertence a algum destes conjuntos, um dentro do outro:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Conjunto</th>\n<th>Quem está nele</th>\n<th>Exemplos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ℕ naturais</td>\n<td>números de contar</td>\n<td>0, 1, 2, 3</td>\n</tr>\n<tr>\n<td>ℤ inteiros</td>\n<td>naturais e seus opostos</td>\n<td>−3, −1, 0, 5</td>\n</tr>\n<tr>\n<td>ℚ racionais</td>\n<td>tudo o que pode ser escrito como fração de inteiros, com denominador diferente de zero</td>\n<td>1/2, −4, 0,75, 0,333...</td>\n</tr>\n<tr>\n<td>𝕀 irracionais</td>\n<td>decimais infinitos e <b>não</b> periódicos</td>\n<td>√2, π</td>\n</tr>\n<tr>\n<td>ℝ reais</td>\n<td>racionais e irracionais juntos</td>\n<td>todos os anteriores</td>\n</tr>\n</tbody></table></div>\n<p>Vale a cadeia ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Um número real é racional ou irracional, nunca os dois.</p>\n<blockquote>\n<h4>Cuidado: Raiz nem sempre é irracional</h4>\n<p>√9 = 3 é inteiro. Já √2, √3 e √5 são irracionais. No mundo dos reais, √−4 não existe, porque nenhum número real ao quadrado dá negativo.</p>\n</blockquote>\n<h3>Operações que derrubam candidatos</h3>\n<ul>\n<li><b>Sinais na multiplicação e na divisão:</b> sinais iguais dão positivo; sinais diferentes dão negativo.</li>\n<li><b>Potência de base negativa:</b> (−3)² = 9, mas −3² = −9. O parêntese muda tudo.</li>\n<li><b>Expoente negativo:</b> inverte a base. 2⁻³ = 1/2³ = 1/8.</li>\n<li><b>Expoente fracionário:</b> é raiz. 8^(1/3) = ∛8 = 2.</li>\n<li><b>Ordem das operações:</b> parênteses; potências e raízes; multiplicação e divisão, da esquerda para a direita; soma e subtração.</li>\n</ul>\n<h3>Frações e dízimas</h3>\n<p>Para somar frações, use o mesmo denominador: 2/3 + 1/4 = 8/12 + 3/12 = 11/12. Para dividir, multiplique pelo inverso da segunda: 2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.</p>\n<p>A <b>dízima periódica</b> é racional, porque sempre vem de uma fração (a fração geratriz):</p>\n<ul>\n<li>Período logo após a vírgula: um 9 para cada algarismo do período. 0,777... = 7/9 e 0,2727... = 27/99 = 3/11.</li>\n<li>Com parte que não se repete: junte a parte não periódica com o período e subtraia a parte não periódica. No denominador, um 9 por algarismo do período e um 0 por algarismo não periódico. 0,1666... = (16 − 1)/90 = 15/90 = 1/6.</li>\n</ul>\n<h3>Divisibilidade, MMC e MDC</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Divisível por</th>\n<th>Regra</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2</td>\n<td>termina em algarismo par</td>\n</tr>\n<tr>\n<td>3</td>\n<td>a soma dos algarismos é múltipla de 3</td>\n</tr>\n<tr>\n<td>4</td>\n<td>os dois últimos algarismos formam múltiplo de 4</td>\n</tr>\n<tr>\n<td>5</td>\n<td>termina em 0 ou 5</td>\n</tr>\n<tr>\n<td>9</td>\n<td>a soma dos algarismos é múltipla de 9</td>\n</tr>\n<tr>\n<td>10</td>\n<td>termina em 0</td>\n</tr>\n</tbody></table></div>\n<p>Número <b>primo</b> tem exatamente dois divisores positivos: 1 e ele mesmo. O 1 não é primo; o 2 é o único primo par.</p>\n<p>Decomponha em fatores primos. Para 12 = 2² × 3 e 18 = 2 × 3²:</p>\n<ul>\n<li><b>MMC</b>: todos os fatores, com o maior expoente: 2² × 3² = 36.</li>\n<li><b>MDC</b>: só os fatores comuns, com o menor expoente: 2 × 3 = 6.</li>\n</ul>\n<blockquote>\n<h4>Dica: Como saber qual usar</h4>\n<p>Se a história fala de eventos que se repetem e pergunta quando vão <b>coincidir de novo</b>, é MMC. Se fala em <b>dividir em partes iguais, do maior tamanho ou no maior número possível</b>, sem sobra, é MDC.</p>\n</blockquote>\n<h3>Resto da divisão e ciclos</h3>\n<p>Dividendo = divisor × quociente + resto, com o resto menor que o divisor. Dias da semana se repetem de 7 em 7: divida o total de dias por 7 e conte só o resto.</p>\n<h3>Intervalos e módulo</h3>\n<p>Colchete inclui a ponta e parêntese exclui. [2, 5) reúne os reais de 2, incluído, até 5, excluído. O <b>módulo</b> é a distância até o zero: |−7| = 7 e |7| = 7.</p>",
   "mapa": {
    "t": "Conjuntos numéricos: inteiros, racionais e reais",
    "c": [
     {
      "t": "Operações que derrubam candidatos"
     },
     {
      "t": "Frações e dízimas"
     },
     {
      "t": "Divisibilidade, MMC e MDC"
     },
     {
      "t": "Resto da divisão e ciclos"
     },
     {
      "t": "Intervalos e módulo"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Três viaturas passam pela mesma praça em intervalos regulares de 12, 18 e 30 minutos. Se as três passaram juntas às 8 h, a próxima passagem simultânea ocorrerá às",
     "alternativas": [
      "9 h.",
      "9 h 30 min.",
      "10 h.",
      "11 h.",
      "14 h."
     ],
     "gabarito": 3,
     "comentario": "12 = 2² × 3, 18 = 2 × 3² e 30 = 2 × 3 × 5. O MMC é 2² × 3² × 5 = 180 minutos, ou seja, 3 horas. 8 h + 3 h = 11 h. A opção A vem do erro de somar os intervalos (60 minutos).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um almoxarifado policial recebeu 126 lanternas, 84 rádios e 210 baterias, que serão distribuídos integralmente entre equipes, de forma que todas recebam quantidades idênticas de cada item. Formando-se o maior número possível de equipes, o total de itens que cada uma receberá é igual a",
     "alternativas": [
      "6.",
      "10.",
      "14.",
      "21.",
      "42."
     ],
     "gabarito": 1,
     "comentario": "O MDC de 126, 84 e 210 é 42, o número de equipes. Cada uma recebe 126/42 = 3 lanternas, 84/42 = 2 rádios e 210/42 = 5 baterias: 3 + 2 + 5 = 10 itens. A opção E é o número de equipes, e não o que foi perguntado.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A fração irredutível equivalente à dízima periódica 0,4666... é",
     "alternativas": [
      "23/50.",
      "7/15.",
      "46/99.",
      "14/33.",
      "4/9."
     ],
     "gabarito": 1,
     "comentario": "O período é 6 e a parte não periódica é 4. Então 0,4666... = (46 − 4)/90 = 42/90. Dividindo por 6 em cima e embaixo, 7/15.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A respeito dos números reais, assinale a opção correta.",
     "alternativas": [
      "A soma de dois números irracionais é sempre irracional.",
      "O produto de um número racional não nulo por um número irracional é sempre irracional.",
      "O quociente de dois números inteiros não nulos é sempre inteiro.",
      "Todo número real pode ser escrito como fração de números inteiros.",
      "O número 0,999... é menor que 1."
     ],
     "gabarito": 1,
     "comentario": "A é falsa: √2 + (−√2) = 0. C é falsa: 1 ÷ 2 = 0,5. D é falsa: √2 é real e não é fração de inteiros. E é falsa: 0,999... = 9/9 = 1. B é verdadeira: se o produto fosse racional, bastaria dividi-lo pelo racional para concluir que o irracional é racional, o que é impossível.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma investigação começou em uma terça-feira e o relatório foi entregue exatamente 100 dias depois. O relatório foi entregue em",
     "alternativas": [
      "um domingo.",
      "uma segunda-feira.",
      "uma terça-feira.",
      "uma quarta-feira.",
      "uma quinta-feira."
     ],
     "gabarito": 4,
     "comentario": "100 = 7 × 14 + 2. Passadas 14 semanas completas, é terça-feira de novo; mais 2 dias, quinta-feira.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considere x = 7/9, y = 0,78 e z = √0,6. A ordem crescente correta desses números é",
     "alternativas": [
      "z < x < y.",
      "x < y < z.",
      "x < z < y.",
      "y < x < z.",
      "z < y < x."
     ],
     "gabarito": 0,
     "comentario": "x = 0,7777... e y = 0,78, logo x < y. Para comparar com z, eleve ao quadrado: x² ≈ 0,6049, que é maior que 0,6 = z². Portanto z < x < y.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-2",
   "titulo": "Sistema legal de medidas",
   "base": "Edital PC-TO, item 2 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>No Brasil, as unidades legais seguem o <b>Sistema Internacional de Unidades (SI)</b>, e o Inmetro publica o Quadro Geral de Unidades de Medida. A prova cobra conversão, e o erro típico está em converter área e volume como se fossem comprimento.</p>\n<h3>Unidades de base</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Grandeza</th>\n<th>Unidade</th>\n<th>Símbolo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>comprimento</td>\n<td>metro</td>\n<td>m</td>\n</tr>\n<tr>\n<td>massa</td>\n<td>quilograma</td>\n<td>kg</td>\n</tr>\n<tr>\n<td>tempo</td>\n<td>segundo</td>\n<td>s</td>\n</tr>\n<tr>\n<td>corrente elétrica</td>\n<td>ampere</td>\n<td>A</td>\n</tr>\n<tr>\n<td>temperatura termodinâmica</td>\n<td>kelvin</td>\n<td>K</td>\n</tr>\n<tr>\n<td>quantidade de matéria</td>\n<td>mol</td>\n<td>mol</td>\n</tr>\n<tr>\n<td>intensidade luminosa</td>\n<td>candela</td>\n<td>cd</td>\n</tr>\n</tbody></table></div>\n<p>Litro (L ou l), tonelada (t), hectare (ha), minuto (min), hora (h) e dia (d) não são do SI, mas seu uso é aceito com ele.</p>\n<h3>Prefixos</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>giga (G)</th>\n<th>mega (M)</th>\n<th>quilo (k)</th>\n<th>hecto (h)</th>\n<th>deca (da)</th>\n<th>deci (d)</th>\n<th>centi (c)</th>\n<th>mili (m)</th>\n<th>micro (µ)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10⁹</td>\n<td>10⁶</td>\n<td>10³</td>\n<td>10²</td>\n<td>10</td>\n<td>10⁻¹</td>\n<td>10⁻²</td>\n<td>10⁻³</td>\n<td>10⁻⁶</td>\n</tr>\n</tbody></table></div>\n<h3>Conversões</h3>\n<ul>\n<li><b>Comprimento, massa e capacidade:</b> cada degrau (k, h, da, unidade, d, c, m) vale 10. Assim, 2,5 km = 2.500 m e 0,035 kg = 35 g.</li>\n<li><b>Área:</b> cada degrau vale 10² = 100. 1 m² = 10.000 cm² e 1 km² = 1.000.000 m².</li>\n<li><b>Volume:</b> cada degrau vale 10³ = 1.000. 1 m³ = 1.000 dm³ = 1.000.000 cm³.</li>\n</ul>\n<blockquote>\n<h4>Conceito: Relações para saber de cor</h4>\n<p>1 dm³ = 1 L • 1 m³ = 1.000 L • 1 cm³ = 1 mL • 1 t = 1.000 kg • 1 ha = 10.000 m² • 1 km² = 100 ha • 1 h = 3.600 s • 1 dia = 1.440 min</p>\n</blockquote>\n<p><b>Velocidade.</b> Para ir de m/s a km/h, multiplique por 3,6; para voltar, divida por 3,6. Assim, 20 m/s = 72 km/h.</p>\n<p><b>Tempo não é decimal.</b> 1,5 h é 1 h 30 min, e não 1 h 50 min. Para passar a parte decimal da hora a minutos, multiplique por 60: 0,4 h = 24 min. Ao subtrair horários, &quot;empreste&quot; 60, e não 100.</p>\n<p><b>Alqueire</b> não é unidade legal, e seu tamanho muda de uma região para outra. Se aparecer, o enunciado precisa dizer quanto vale.</p>\n<h3>Escrita correta</h3>\n<p>Os símbolos não têm plural nem ponto de abreviatura e respeitam maiúsculas e minúsculas: 5 kg (não &quot;5 kgs&quot;), 30 km (não &quot;30 Km&quot;), 10 h (não &quot;10 hs&quot;), 20 m (não &quot;20 mts&quot;). Os nomes por extenso têm inicial minúscula e plural: 5 quilogramas, 3 amperes.</p>",
   "mapa": {
    "t": "Sistema legal de medidas",
    "c": [
     {
      "t": "Unidades de base"
     },
     {
      "t": "Prefixos"
     },
     {
      "t": "Conversões"
     },
     {
      "t": "Escrita correta"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Uma área rural retangular, alvo de investigação de crime ambiental, mede 1,2 km por 850 m. A área desse terreno, em hectares, é igual a",
     "alternativas": [
      "102.",
      "1.020.",
      "10.200.",
      "102.000.",
      "1.020.000."
     ],
     "gabarito": 0,
     "comentario": "1,2 km = 1.200 m. Área: 1.200 × 850 = 1.020.000 m². Como 1 ha = 10.000 m², são 102 ha.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um reservatório em forma de paralelepípedo tem 2 m de comprimento, 1,5 m de largura e 80 cm de altura e está com três quartos de sua capacidade ocupados por água. O volume de água nele contido é de",
     "alternativas": [
      "18 L.",
      "180 L.",
      "240 L.",
      "600 L.",
      "1.800 L."
     ],
     "gabarito": 4,
     "comentario": "Volume total: 2 × 1,5 × 0,8 = 2,4 m³ = 2.400 L. Três quartos disso são 1.800 L.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O depoimento de uma testemunha foi gravado das 8 h 47 min 35 s às 11 h 12 min 10 s do mesmo dia. A duração da gravação foi de",
     "alternativas": [
      "2 h 24 min 35 s.",
      "2 h 25 min 25 s.",
      "2 h 34 min 35 s.",
      "2 h 35 min 25 s.",
      "3 h 24 min 35 s."
     ],
     "gabarito": 0,
     "comentario": "Escreva 11 h 12 min 10 s como 10 h 71 min 70 s, emprestando 1 h e 1 min. Subtraindo: 70 − 35 = 35 s; 71 − 47 = 24 min; 10 − 8 = 2 h.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A perícia recebeu 0,035 kg de determinada substância e a dividiu em porções de 250 mg para análise. O número de porções obtidas foi",
     "alternativas": [
      "140.",
      "350.",
      "875.",
      "1.400.",
      "8.750."
     ],
     "gabarito": 0,
     "comentario": "0,035 kg = 35 g = 35.000 mg. Dividindo por 250 mg, obtêm-se 140 porções.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Durante uma perseguição, uma viatura manteve a velocidade constante de 25 m/s por 12 minutos. A distância percorrida nesse intervalo foi de",
     "alternativas": [
      "3 km.",
      "5 km.",
      "15 km.",
      "18 km.",
      "30 km."
     ],
     "gabarito": 3,
     "comentario": "25 m/s × 3,6 = 90 km/h. Doze minutos são 12/60 = 0,2 h, e 90 × 0,2 = 18 km. De outra forma: 25 × 720 s = 18.000 m.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção em que as unidades de medida estão grafadas corretamente em um relatório policial.",
     "alternativas": [
      "O veículo percorreu 30 Km em 25 min",
      "O veículo percorreu 30 km em 25 min",
      "O veículo percorreu 30 kms em 25 mins",
      "O veículo percorreu 30 KM em 25 m",
      "O veículo percorreu 30 km. em 25 min"
     ],
     "gabarito": 1,
     "comentario": "Quilômetro é km, com \"k\" e \"m\" minúsculos, sem plural e sem ponto. Minuto é min; \"m\" é metro. Em E, há um ponto indevido depois de km.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-3",
   "titulo": "Razões, proporções, divisão proporcional, regra de três e porcentagem",
   "base": "Edital PC-TO, item 3 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p><b>Razão</b> é a comparação por divisão. Se há 12 investigadores e 4 escrivães, a razão entre eles é 12/4 = 3, ou 3 para 1. <b>Proporção</b> é a igualdade entre duas razões, e nela o produto dos meios é igual ao produto dos extremos: se a/b = c/d, então a × d = b × c.</p>\n<p><b>Escala</b> é a razão entre a medida no desenho e a medida real, na mesma unidade. Na escala 1:50.000, 1 cm no mapa vale 50.000 cm = 500 m.</p>\n<h3>Divisão proporcional</h3>\n<p><b>Direta.</b> Some os pesos, divida o total pela soma e multiplique por cada peso.</p>\n<blockquote>\n<h4>Exemplo: Dividir 900 em partes diretamente proporcionais a 2, 3 e 4</h4>\n<p>Soma dos pesos: 9. Valor de cada peso: 900 ÷ 9 = 100. Partes: 200, 300 e 400.</p>\n</blockquote>\n<p><b>Inversa.</b> Troque cada peso pelo seu inverso, iguale os denominadores e siga como na direta.</p>\n<blockquote>\n<h4>Exemplo: Dividir 390 em partes inversamente proporcionais a 2, 3 e 4</h4>\n<p>Inversos: 1/2, 1/3 e 1/4. Com denominador 12: 6/12, 4/12 e 3/12. Então divida em partes diretas a 6, 4 e 3 (soma 13): 390 ÷ 13 = 30. Partes: 180, 120 e 90. Quem tem o menor número fica com a maior parte.</p>\n</blockquote>\n<h3>Regra de três simples e composta</h3>\n<p>Duas grandezas são <b>diretamente</b> proporcionais quando, dobrando uma, a outra dobra. São <b>inversamente</b> proporcionais quando, dobrando uma, a outra cai à metade.</p>\n<p>Para a composta, o método mais seguro é o do trabalho:</p>\n<blockquote>\n<h4>Conceito: Fórmula do trabalho</h4>\n<p>(pessoas × horas por dia × dias × eficiência)/(serviço feito) é igual nas duas situações. O que produz fica em cima; o que foi produzido, embaixo.</p>\n</blockquote>\n<blockquote>\n<h4>Exemplo: Regra de três composta</h4>\n<p>8 agentes, trabalhando 6 h por dia, analisam 120 processos em 10 dias. Em quantos dias 12 agentes, a 5 h por dia, analisam 150 processos?</p>\n<p>(8 × 6 × 10)/120 = (12 × 5 × d)/150. O lado esquerdo vale 4. Então 60d = 600 e d = 10 dias.</p>\n</blockquote>\n<h3>Porcentagem</h3>\n<p>p% é a fração p/100. Trabalhe com <b>fator de multiplicação</b>:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Situação</th>\n<th>Fator</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>aumento de 15%</td>\n<td>1,15</td>\n</tr>\n<tr>\n<td>desconto de 15%</td>\n<td>0,85</td>\n</tr>\n<tr>\n<td>aumento de 100% (dobrar)</td>\n<td>2</td>\n</tr>\n</tbody></table></div>\n<ul>\n<li><b>Variações sucessivas:</b> multiplique os fatores, nunca some as porcentagens. Dois aumentos de 10%: 1,1 × 1,1 = 1,21, ou 21%.</li>\n<li><b>Achar o valor antes da mudança:</b> divida pelo fator. Se um preço passou a R$ 230 depois de subir 15%, era 230 ÷ 1,15 = R$ 200.</li>\n<li><b>Variação percentual:</b> (valor final − valor inicial)/(valor inicial) × 100%. O denominador é sempre o valor <b>inicial</b>.</li>\n</ul>\n<blockquote>\n<h4>Como a banca cobra: Ponto percentual não é porcentagem</h4>\n<p>Se a taxa de elucidação passa de 40% para 50%, ela subiu <b>10 pontos percentuais</b>, mas o aumento relativo foi de 10/40 = <b>25%</b>. A banca costuma explorar essa troca.</p>\n</blockquote>",
   "mapa": {
    "t": "Razões, proporções, divisão proporcional, regra de três e porcentagem",
    "c": [
     {
      "t": "Divisão proporcional"
     },
     {
      "t": "Regra de três simples e composta"
     },
     {
      "t": "Porcentagem"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "A quantia de R$ 1.800 será dividida entre três equipes em partes diretamente proporcionais a 4, 5 e 9. A diferença entre a maior e a menor parte é de",
     "alternativas": [
      "R$ 100.",
      "R$ 200.",
      "R$ 300.",
      "R$ 400.",
      "R$ 500."
     ],
     "gabarito": 4,
     "comentario": "A soma dos pesos é 18, e cada peso vale R$ 100. As partes são 400, 500 e 900. Diferença: 900 − 400 = 500.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma delegacia distribuiu 620 procedimentos entre três escrivães, em partes inversamente proporcionais às respectivas quantidades de tarefas acumuladas: 2, 3 e 5. O escrivão que recebeu menos procedimentos ficou com",
     "alternativas": [
      "62.",
      "120.",
      "124.",
      "200.",
      "300."
     ],
     "gabarito": 1,
     "comentario": "Inversos de 2, 3 e 5, com denominador 30: 15, 10 e 6, cuja soma é 31. Cada parte vale 620 ÷ 31 = 20. As cotas são 300, 200 e 120. A opção C vem de dividir direto por 2 + 3 + 5.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma delegacia, 30 agentes trabalhando 6 horas por dia durante 40 dias reduziram de 90 para 70 o número de casos a investigar. Não surgirão casos novos e a produtividade por agente e por hora é constante. Se, a partir daí, 50 agentes trabalharem 8 horas por dia, os casos restantes serão zerados em",
     "alternativas": [
      "menos de 45 dias.",
      "mais de 45 e menos de 50 dias.",
      "mais de 50 e menos de 55 dias.",
      "mais de 55 e menos de 60 dias.",
      "mais de 60 dias."
     ],
     "gabarito": 4,
     "comentario": "Foram resolvidos 20 casos e restam 70. (30 × 6 × 40)/20 = 360 horas de trabalho por caso. Então (50 × 8 × d)/70 = 360, d = 25.200 ÷ 400 = 63 dias. A armadilha é usar 90 ou 70 no lugar dos 20 casos já resolvidos.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 39 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Dos 90 casos que uma delegacia tinha para investigar, restaram 70 depois de 40 dias. O percentual de casos remanescentes em relação ao total inicial é",
     "alternativas": [
      "inferior a 30%.",
      "superior a 30% e inferior a 55%.",
      "superior a 55% e inferior a 70%.",
      "superior a 70% e inferior a 80%.",
      "superior a 80%."
     ],
     "gabarito": 3,
     "comentario": "70/90 = 7/9 ≈ 77,8%. Em faixas como essas, basta estimar: 10% de 90 é 9, então 70% são 63 e 80% são 72. Como 70 está entre 63 e 72, a resposta é D.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 41 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O preço de um equipamento subiu 20% e, no mês seguinte, foi reduzido em 20%. Em relação ao preço original, o preço final é",
     "alternativas": [
      "igual.",
      "4% maior.",
      "4% menor.",
      "2% menor.",
      "40% maior."
     ],
     "gabarito": 2,
     "comentario": "1,20 × 0,80 = 0,96. O preço final é 96% do original, ou seja, 4% menor. Os 20% de desconto incidem sobre um valor já maior.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Após um desconto de 15%, um colete foi comprado por R$ 2.210. O preço do colete sem o desconto era de",
     "alternativas": [
      "R$ 1.878,50.",
      "R$ 2.541,50.",
      "R$ 2.550.",
      "R$ 2.600.",
      "R$ 2.762,50."
     ],
     "gabarito": 3,
     "comentario": "O valor pago é 85% do preço: P × 0,85 = 2.210, logo P = 2.600. A opção B vem do erro de aplicar 15% sobre R$ 2.210.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um município, o número de furtos caiu de 250 para 190 em um ano, e a taxa de elucidação passou de 40% para 50%. Com base nesses dados, assinale a opção correta.",
     "alternativas": [
      "Os furtos caíram 60%.",
      "Os furtos caíram cerca de 31,6%.",
      "A taxa de elucidação aumentou 10%.",
      "A taxa de elucidação aumentou 10 pontos percentuais, o que corresponde a um aumento relativo de 25%.",
      "O número de furtos elucidados aumentou."
     ],
     "gabarito": 3,
     "comentario": "Queda dos furtos: 60/250 = 24%, o que elimina A e B (B dividiu pelo valor final). A taxa subiu 10 pontos percentuais, e 10/40 = 25% em termos relativos, o que elimina C e confirma D. Furtos elucidados: 40% de 250 = 100, no início; 50% de 190 = 95, no fim. Diminuíram, o que elimina E.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um mapa na escala 1:50.000, a distância em linha reta entre duas delegacias é de 7 cm. A distância real é de",
     "alternativas": [
      "3,5 km.",
      "7 km.",
      "14 km.",
      "35 km.",
      "350 km."
     ],
     "gabarito": 0,
     "comentario": "7 × 50.000 = 350.000 cm = 3.500 m = 3,5 km.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-4",
   "titulo": "Equações e inequações de 1º e de 2º graus",
   "base": "Edital PC-TO, item 4 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<h3>Equação de 1º grau</h3>\n<p>ax + b = 0, com a ≠ 0. Isole o x fazendo a mesma operação dos dois lados. Se houver frações, multiplique tudo pelo MMC dos denominadores.</p>\n<blockquote>\n<h4>Exemplo: Com frações</h4>\n<p>x/3 + x/4 = 14. Multiplicando por 12: 4x + 3x = 168, então 7x = 168 e x = 24.</p>\n</blockquote>\n<p><b>Tradução do português para a conta</b> (é aqui que a questão é ganha):</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Texto</th>\n<th>Conta</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>o dobro de um número, menos 5</td>\n<td>2x − 5</td>\n</tr>\n<tr>\n<td>um terço do total</td>\n<td>x/3</td>\n</tr>\n<tr>\n<td>A tem 6 anos a mais que B</td>\n<td>A = B + 6</td>\n</tr>\n<tr>\n<td>daqui a 4 anos</td>\n<td>some 4 à idade de <b>cada pessoa</b></td>\n</tr>\n<tr>\n<td>números consecutivos</td>\n<td>x, x + 1, x + 2</td>\n</tr>\n</tbody></table></div>\n<h3>Equação de 2º grau</h3>\n<p>ax² + bx + c = 0, com a ≠ 0. O discriminante é Δ = b² − 4ac, e as raízes são x = (−b ± √Δ)/2a.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Δ</th>\n<th>Raízes reais</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Δ &gt; 0</td>\n<td>duas diferentes</td>\n</tr>\n<tr>\n<td>Δ = 0</td>\n<td>duas iguais (uma só solução)</td>\n</tr>\n<tr>\n<td>Δ &lt; 0</td>\n<td>nenhuma</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Conceito: Soma e produto</h4>\n<p>Soma das raízes = −b/a. Produto = c/a. Em x² − 7x + 10 = 0, procure dois números que somam 7 e multiplicam 10: 2 e 5.</p>\n</blockquote>\n<p><b>Incompletas:</b> se c = 0, coloque x em evidência (x² − 5x = 0 dá x = 0 ou x = 5). Se b = 0, isole x² (x² − 9 = 0 dá x = 3 ou x = −3). Não esqueça a raiz zero nem a negativa.</p>\n<h3>Inequação de 1º grau</h3>\n<p>Resolve-se como a equação, com uma regra a mais: <b>ao multiplicar ou dividir por número negativo, o sinal da desigualdade se inverte.</b> De −2x &lt; 6 vem x &gt; −3.</p>\n<h3>Inequação de 2º grau</h3>\n<ol>\n<li>Ache as raízes de ax² + bx + c = 0.</li>\n<li>Observe o sinal de a. Com a &gt; 0, a parábola abre para cima: a expressão é <b>negativa entre as raízes</b> e positiva fora delas. Com a &lt; 0, é o contrário.</li>\n<li>Escolha o trecho pedido. Com ≤ ou ≥, as raízes entram na resposta.</li>\n</ol>\n<p>(Figura na apostila em PDF: parábola com a &gt; 0: positiva antes da menor raiz, negativa entre as raízes e positiva depois da maior raiz)</p>\n<p>Se Δ &lt; 0, não há raízes, e a expressão tem sempre o sinal de a. Por exemplo, x² + 1 &gt; 0 vale para qualquer x real.</p>",
   "mapa": {
    "t": "Equações e inequações de 1º e de 2º graus",
    "c": [
     {
      "t": "Equação de 1º grau"
     },
     {
      "t": "Equação de 2º grau"
     },
     {
      "t": "Inequação de 1º grau"
     },
     {
      "t": "Inequação de 2º grau"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Pedro entrou na polícia 6 anos antes de Paulo. Daqui a 1 ano, o tempo de serviço de Pedro será o dobro do de Paulo. Atualmente, o tempo de serviço de Paulo é de",
     "alternativas": [
      "2 anos.",
      "3 anos.",
      "4 anos.",
      "5 anos.",
      "6 anos."
     ],
     "gabarito": 3,
     "comentario": "Se Paulo tem x anos de serviço, Pedro tem x + 6. Daqui a 1 ano: x + 7 = 2(x + 1), então x = 5. Conferindo: hoje 5 e 11; em um ano, 6 e 12. Quem ignora o \"daqui a 1 ano\" resolve x + 6 = 2x e marca E.",
     "fonte": "Cebraspe, PM-TO 2020, caderno 573, questão 60 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um pátio retangular de veículos apreendidos tem área de 84 m² e comprimento 5 m maior que a largura. O perímetro desse pátio é de",
     "alternativas": [
      "17 m.",
      "19 m.",
      "24 m.",
      "33 m.",
      "38 m."
     ],
     "gabarito": 4,
     "comentario": "x(x + 5) = 84, ou x² + 5x − 84 = 0. Δ = 25 + 336 = 361 e √361 = 19, logo x = (−5 + 19)/2 = 7. A raiz negativa não serve para medida. Lados 7 e 12, perímetro 2 × 19 = 38 m.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A locadora X cobra R$ 90 fixos mais R$ 0,60 por quilômetro; a locadora Y cobra R$ 150 fixos mais R$ 0,40 por quilômetro. A locadora Y será a opção mais barata sempre que a distância percorrida for",
     "alternativas": [
      "menor que 150 km.",
      "menor que 300 km.",
      "maior que 150 km.",
      "maior que 240 km.",
      "maior que 300 km."
     ],
     "gabarito": 4,
     "comentario": "Y mais barata: 150 + 0,40k < 90 + 0,60k. Então 60 < 0,20k, e k > 300 km.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A quantidade de números inteiros que satisfazem a inequação x² − 7x + 10 ≤ 0 é igual a",
     "alternativas": [
      "2.",
      "3.",
      "4.",
      "5.",
      "7."
     ],
     "gabarito": 2,
     "comentario": "As raízes são 2 e 5. Como a > 0, a expressão é negativa entre elas, e o sinal ≤ inclui as pontas: 2, 3, 4 e 5. São 4 inteiros. Quem esquece as pontas marca A.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Para que a equação x² − 6x + k = 0 tenha duas raízes reais iguais, o valor de k deve ser",
     "alternativas": [
      "0.",
      "3.",
      "6.",
      "9.",
      "36."
     ],
     "gabarito": 3,
     "comentario": "Δ = 36 − 4k = 0, portanto k = 9. De fato, x² − 6x + 9 = (x − 3)².",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Sejam r e s as raízes da equação x² − 5x + 3 = 0. O valor de r² + s² é",
     "alternativas": [
      "19.",
      "22.",
      "25.",
      "28.",
      "31."
     ],
     "gabarito": 0,
     "comentario": "Soma = 5 e produto = 3. Como (r + s)² = r² + 2rs + s², temos r² + s² = 25 − 6 = 19. Nem é preciso calcular as raízes.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-5",
   "titulo": "Sistemas lineares",
   "base": "Edital PC-TO, item 5 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>Um sistema linear reúne equações de 1º grau que precisam valer ao mesmo tempo.</p>\n<h3>Métodos</h3>\n<ul>\n<li><b>Adição:</b> multiplique uma equação para que, na soma, uma incógnita desapareça.</li>\n<li><b>Substituição:</b> isole uma incógnita em uma equação e troque na outra.</li>\n<li><b>Escalonamento</b> (três ou mais incógnitas): elimine x da segunda e da terceira equação, depois y da terceira, e resolva de baixo para cima.</li>\n</ul>\n<blockquote>\n<h4>Exemplo: Adição</h4>\n<p>x + y = 10 e 3x − y = 14. Somando: 4x = 24, x = 6 e y = 4.</p>\n</blockquote>\n<h3>Classificação</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Sistema</th>\n<th>Soluções</th>\n<th>Retas (2 incógnitas)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>possível e determinado (SPD)</td>\n<td>uma só</td>\n<td>concorrentes</td>\n</tr>\n<tr>\n<td>possível e indeterminado (SPI)</td>\n<td>infinitas</td>\n<td>coincidentes</td>\n</tr>\n<tr>\n<td>impossível (SI)</td>\n<td>nenhuma</td>\n<td>paralelas distintas</td>\n</tr>\n</tbody></table></div>\n<p>No sistema a₁x + b₁y = c₁ e a₂x + b₂y = c₂, com os coeficientes da segunda equação diferentes de zero, compare as razões:</p>\n<ul>\n<li>a₁/a₂ ≠ b₁/b₂: uma solução.</li>\n<li>a₁/a₂ = b₁/b₂ = c₁/c₂: infinitas soluções.</li>\n<li>a₁/a₂ = b₁/b₂ ≠ c₁/c₂: nenhuma solução.</li>\n</ul>\n<h3>Regra de Cramer</h3>\n<p>Com D = a₁b₂ − a₂b₁, o determinante dos coeficientes, se D ≠ 0 há solução única, com x = (c₁b₂ − c₂b₁)/D e y = (a₁c₂ − a₂c₁)/D.</p>\n<blockquote>\n<h4>Cuidado: D = 0 não quer dizer &quot;impossível&quot;</h4>\n<p>D = 0 só garante que a solução <b>não é única</b>. O sistema pode ser impossível ou ter infinitas soluções; é preciso olhar os termos independentes.</p>\n</blockquote>\n<blockquote>\n<h4>Dica: Atalho para problemas de rodas e pernas</h4>\n<p>Suponha que todos sejam do tipo menor. Com 10 veículos entre carros e motos e 28 rodas: se todos fossem motos, haveria 20 rodas. Sobram 8, e cada carro acrescenta 2, logo são 4 carros.</p>\n</blockquote>",
   "mapa": {
    "t": "Sistemas lineares",
    "c": [
     {
      "t": "Métodos"
     },
     {
      "t": "Classificação"
     },
     {
      "t": "Regra de Cramer"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "No pátio de uma delegacia há 23 veículos, entre carros e motocicletas, que somam 74 rodas. O número de carros é igual a",
     "alternativas": [
      "9.",
      "12.",
      "14.",
      "16.",
      "18."
     ],
     "gabarito": 2,
     "comentario": "c + m = 23 e 4c + 2m = 74. Pelo atalho: 23 × 2 = 46 rodas; faltam 28; 28 ÷ 2 = 14 carros (e 9 motos). A opção A é o número de motos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um rádio, uma lanterna e um colete custam, juntos, R$ 1.000. O colete custa o dobro do rádio, e o rádio custa R$ 200 a mais que a lanterna. O colete custa",
     "alternativas": [
      "R$ 200.",
      "R$ 300.",
      "R$ 400.",
      "R$ 500.",
      "R$ 600."
     ],
     "gabarito": 4,
     "comentario": "Rádio r, lanterna r − 200, colete 2r. Somando: 4r − 200 = 1.000, então r = 300. Colete: 2 × 300 = R$ 600.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O sistema formado pelas equações x + 2y = 5 e 3x + ky = 15 terá infinitas soluções se k for igual a",
     "alternativas": [
      "2.",
      "3.",
      "5.",
      "6.",
      "10."
     ],
     "gabarito": 3,
     "comentario": "As razões devem ser iguais: 1/3 = 2/k = 5/15. Então k = 6, e a segunda equação é a primeira multiplicada por 3.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A respeito do sistema formado por x + 2y = 4 e 2x + 4y = 9, assinale a opção correta.",
     "alternativas": [
      "Tem uma única solução, x = 4 e y = 0.",
      "Tem exatamente duas soluções.",
      "Tem infinitas soluções.",
      "Não tem solução.",
      "Tem uma única solução, x = 0,5 e y = 2."
     ],
     "gabarito": 3,
     "comentario": "O dobro da primeira equação é 2x + 4y = 8, o que contradiz a segunda, 2x + 4y = 9. As retas são paralelas. Aliás, um sistema linear nunca tem exatamente duas soluções: é nenhuma, uma ou infinitas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma operação, foram aplicadas 40 multas, algumas de R$ 130 e as demais de R$ 195, no total de R$ 6.240. O número de multas de R$ 130 foi",
     "alternativas": [
      "24.",
      "26.",
      "28.",
      "30.",
      "32."
     ],
     "gabarito": 0,
     "comentario": "130a + 195(40 − a) = 6.240. Então 7.800 − 65a = 6.240, 65a = 1.560 e a = 24.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-6",
   "titulo": "Funções e gráficos",
   "base": "Edital PC-TO, item 6 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>Uma <b>função</b> associa a cada elemento do <b>domínio</b> um único elemento do contradomínio. No gráfico, qualquer reta vertical corta a curva no máximo uma vez.</p>\n<p><b>Domínio.</b> Duas proibições resolvem quase tudo: denominador não pode ser zero, e raiz quadrada não aceita número negativo.</p>\n<h3>Função afim (1º grau): f(x) = ax + b</h3>\n<p>O gráfico é uma reta. O <b>a</b> é a taxa de variação, quanto f muda quando x aumenta 1: (f(x₂) − f(x₁))/(x₂ − x₁). Com a &gt; 0, ela é crescente; com a &lt; 0, decrescente. O <b>b</b> é o valor em x = 0, onde a reta corta o eixo y. O zero da função é x = −b/a.</p>\n<blockquote>\n<h4>Exemplo: Achar a lei a partir de dois pontos</h4>\n<p>f(1) = 7 e f(4) = 16. Taxa: (16 − 7)/(4 − 1) = 3. Então f(x) = 3x + b. De f(1) = 7 vem b = 4. Resposta: f(x) = 3x + 4.</p>\n</blockquote>\n<h3>Função quadrática (2º grau): f(x) = ax² + bx + c</h3>\n<p>O gráfico é uma parábola, com concavidade para cima se a &gt; 0 (tem <b>mínimo</b>) e para baixo se a &lt; 0 (tem <b>máximo</b>). O extremo fica no vértice:</p>\n<blockquote>\n<h4>Conceito: Vértice</h4>\n<p>x do vértice = (−b)/2a (também é a média das raízes)</p>\n<p>y do vértice = (−Δ)/4a (ou calcule f no x do vértice)</p>\n</blockquote>\n<p>(Figura na apostila em PDF: três gráficos lado a lado: reta crescente, parábola com vértice marcado no ponto de máximo e curva exponencial crescente)</p>\n<p>Atenção ao que se pede: &quot;em que instante&quot; é o x do vértice; &quot;qual o valor máximo&quot; é o y.</p>\n<h3>Função exponencial: f(x) = a × b^x</h3>\n<p>Descreve o que é <b>multiplicado</b> por um fator fixo a cada período. É crescente se b &gt; 1 e decrescente se 0 &lt; b &lt; 1, com a &gt; 0. Exemplo: 100 unidades que triplicam a cada 2 horas são f(t) = 100 × 3^(t/2), com t em horas.</p>\n<p>Para resolver equações, iguale as bases: 2^x = 32 = 2⁵, então x = 5.</p>\n<h3>Logaritmo</h3>\n<p>log_b a = x significa b^x = a (com a &gt; 0, b &gt; 0 e b ≠ 1). Lê-se: &quot;a que expoente elevo b para chegar a a?&quot;. Propriedades: o log do produto é a soma dos logs; o log do quociente é a diferença; o expoente desce multiplicando.</p>\n<h3>Função composta e inversa</h3>\n<p>g(f(x)) aplica primeiro f, a de dentro, e depois g. Para achar a <b>inversa</b>, troque x por y e isole y. De y = 2x + 6: x = 2y + 6, então y = (x − 6)/2.</p>\n<h3>Leitura de gráficos</h3>\n<p>Antes de calcular, leia título, eixos, unidade e onde o eixo vertical começa. Diferencie <b>aumento absoluto</b> (subtração) de <b>aumento percentual</b> (divida pelo valor inicial).</p>",
   "mapa": {
    "t": "Funções e gráficos",
    "c": [
     {
      "t": "Função afim (1º grau): f(x) = ax + b"
     },
     {
      "t": "Função quadrática (2º grau): f(x) = ax² + bx + c"
     },
     {
      "t": "Função exponencial: f(x) = a × b^x"
     },
     {
      "t": "Logaritmo"
     },
     {
      "t": "Função composta e inversa"
     },
     {
      "t": "Leitura de gráficos"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "O valor cobrado por um serviço de guincho é uma função afim da distância percorrida. Por 2 km, cobram-se R$ 11; por 5 km, R$ 23. Por 10 km, o valor cobrado será de",
     "alternativas": [
      "R$ 40.",
      "R$ 43.",
      "R$ 46.",
      "R$ 50.",
      "R$ 55."
     ],
     "gabarito": 1,
     "comentario": "Taxa: (23 − 11)/(5 − 2) = 4 reais por quilômetro. Valor fixo: 11 − 4 × 2 = 3. f(10) = 4 × 10 + 3 = 43. Quem dobra o valor de 5 km marca C, mas função afim com parcela fixa não é proporcional.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O número de chamadas recebidas por uma central t horas após o início de um evento é estimado por N(t) = −2t² + 24t + 10, para 0 ≤ t ≤ 12. O número máximo de chamadas estimado é",
     "alternativas": [
      "6.",
      "72.",
      "82.",
      "106.",
      "154."
     ],
     "gabarito": 2,
     "comentario": "x do vértice: −24/(2 × (−2)) = 6 horas. N(6) = −72 + 144 + 10 = 82. A opção A é o instante, e não o número de chamadas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma mensagem falsa foi vista por 500 pessoas, e esse número dobra a cada 3 horas. Mantido o ritmo, após 12 horas a mensagem terá sido vista por",
     "alternativas": [
      "2.000 pessoas.",
      "4.000 pessoas.",
      "6.000 pessoas.",
      "8.000 pessoas.",
      "16.000 pessoas."
     ],
     "gabarito": 3,
     "comentario": "Em 12 horas há 4 períodos de 3 horas: 500 × 2⁴ = 500 × 16 = 8.000.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O domínio, nos números reais, da função f(x) = (√(x − 3))/(x − 7) é o conjunto dos valores de x tais que",
     "alternativas": [
      "x ≥ 3.",
      "x > 3.",
      "x ≠ 7.",
      "x ≥ 3 e x ≠ 7.",
      "x > 7."
     ],
     "gabarito": 3,
     "comentario": "A raiz exige x − 3 ≥ 0, isto é, x ≥ 3. O denominador exige x ≠ 7. As duas condições valem juntas. O 3 entra, porque √0 = 0 está no numerador.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O gráfico a seguir mostra o número de ocorrências registradas em uma delegacia no primeiro semestre: 40 em janeiro, 55 em fevereiro, 50 em março, 70 em abril, 60 em maio e 45 em junho.\n(Figura na apostila em PDF: gráfico de linha com as ocorrências: jan 40, fev 55, mar 50, abr 70, mai 60, jun 45)\nO maior aumento percentual de um mês para o mês seguinte ocorreu de",
     "alternativas": [
      "janeiro para fevereiro.",
      "fevereiro para março.",
      "março para abril.",
      "abril para maio.",
      "maio para junho."
     ],
     "gabarito": 2,
     "comentario": "Só houve aumento em dois momentos. Janeiro para fevereiro: 15/40 = 37,5%. Março para abril: 20/50 = 40%. Os demais foram quedas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe",
     "enunciadoHtml": "<p>O gráfico a seguir mostra o número de ocorrências registradas em uma delegacia no primeiro semestre: 40 em janeiro, 55 em fevereiro, 50 em março, 70 em abril, 60 em maio e 45 em junho.</p>\n<p>(Figura na apostila em PDF: gráfico de linha com as ocorrências: jan 40, fev 55, mar 50, abr 70, mai 60, jun 45)</p>\n<p>O maior aumento percentual de um mês para o mês seguinte ocorreu de</p>"
    },
    {
     "tipo": "me",
     "enunciado": "O valor da expressão log₂ 32 + log₁₀ 0,01 é",
     "alternativas": [
      "3.",
      "5.",
      "7.",
      "14.",
      "16."
     ],
     "gabarito": 0,
     "comentario": "2⁵ = 32, logo log₂ 32 = 5. E 0,01 = 10⁻², logo log₁₀ 0,01 = −2. Soma: 5 − 2 = 3. Quem ignora o sinal marca C.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Se f(x) = 2x − 1 e g(x) = x², então g(f(3)) é igual a",
     "alternativas": [
      "9.",
      "15.",
      "17.",
      "25.",
      "35."
     ],
     "gabarito": 3,
     "comentario": "f(3) = 5 e g(5) = 25. A opção C é f(g(3)) = 2 × 9 − 1 = 17: a ordem importa.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-7",
   "titulo": "Princípios de contagem",
   "base": "Edital PC-TO, item 7 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<h3>Princípio multiplicativo e aditivo</h3>\n<p>Se uma tarefa tem etapas sucessivas, <b>multiplique</b> as possibilidades de cada etapa (&quot;e&quot;). Se há casos separados, que não acontecem juntos, <b>some</b> (&quot;ou&quot;).</p>\n<blockquote>\n<h4>Dica: Comece pela restrição</h4>\n<p>Preencha primeiro a posição mais limitada. Quantos números pares de 3 algarismos distintos há com 1, 2, 3, 4 e 5? O último precisa ser 2 ou 4: 2 opções. Sobram 4 para o primeiro e 3 para o do meio: 2 × 4 × 3 = 24.</p>\n</blockquote>\n<h3>Fatorial</h3>\n<p>n! = n × (n − 1) × ... × 2 × 1, com 0! = 1. Simplifique antes de multiplicar: 10!/8! = 10 × 9 = 90.</p>\n<h3>Qual ferramenta usar</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Pergunta</th>\n<th>Ferramenta</th>\n<th>Fórmula</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Uso todos os elementos e só mudo a ordem?</td>\n<td>permutação simples</td>\n<td>n!</td>\n</tr>\n<tr>\n<td>Há elementos repetidos?</td>\n<td>permutação com repetição</td>\n<td>n!/(a! × b! × ...)</td>\n</tr>\n<tr>\n<td>Estão em roda, e só importa a posição relativa?</td>\n<td>permutação circular</td>\n<td>(n − 1)!</td>\n</tr>\n<tr>\n<td>Escolho alguns, e a <b>ordem importa</b>?</td>\n<td>arranjo</td>\n<td>n!/((n − p)!)</td>\n</tr>\n<tr>\n<td>Escolho alguns, e a <b>ordem não importa</b>?</td>\n<td>combinação</td>\n<td>C(n, p) = n!/(p!(n − p)!)</td>\n</tr>\n</tbody></table></div>\n<p><b>Teste da troca:</b> troque dois escolhidos de lugar. Se o resultado muda (presidente e vice, senha, pódio), é arranjo. Se continua o mesmo (comissão, dupla, equipe), é combinação.</p>\n<blockquote>\n<h4>Exemplo: Combinação rápida</h4>\n<p>C(8, 3): três fatores decrescentes a partir do 8, sobre 3!. (8 × 7 × 6)/(3 × 2 × 1) = 56. E lembre que C(8, 3) = C(8, 5).</p>\n</blockquote>\n<h3>Técnicas que mais aparecem</h3>\n<ul>\n<li><b>&quot;Pelo menos um&quot;:</b> total menos os casos com nenhum.</li>\n<li><b>Elementos juntos:</b> amarre-os em um bloco, permute os blocos e multiplique pela ordem interna.</li>\n<li><b>Elementos separados:</b> total menos os casos em que estão juntos.</li>\n</ul>",
   "mapa": {
    "t": "Princípios de contagem",
    "c": [
     {
      "t": "Princípio multiplicativo e aditivo"
     },
     {
      "t": "Fatorial"
     },
     {
      "t": "Qual ferramenta usar"
     },
     {
      "t": "Técnicas que mais aparecem"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Um sistema exige senhas formadas por duas letras distintas, dentre as 26 do alfabeto, seguidas de três algarismos quaisquer. O número de senhas possíveis é",
     "alternativas": [
      "468.000.",
      "486.720.",
      "650.000.",
      "676.000.",
      "1.000.000."
     ],
     "gabarito": 2,
     "comentario": "26 × 25 × 10 × 10 × 10 = 650.000. As letras não se repetem, mas os algarismos podem se repetir. A opção D aceita letras repetidas; a A proíbe repetir algarismos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Dos 30 agentes de um distrito policial, 16 têm menos de 2 anos de serviço e os demais têm mais de 2 anos. Para uma diligência, serão escolhidos 1 agente com mais de 2 anos e 2 agentes com menos de 2 anos de serviço. O número de grupos diferentes que podem ser formados é",
     "alternativas": [
      "menor que 100.",
      "maior que 100 e menor que 400.",
      "maior que 400 e menor que 1.000.",
      "maior que 1.000 e menor que 2.000.",
      "maior que 2.000."
     ],
     "gabarito": 3,
     "comentario": "Há 14 agentes com mais de 2 anos. 14 × C(16, 2) = 14 × 120 = 1.680. Se você usar 16 × 15 sem dividir por 2, chega a 3.360 e cai na opção E.",
     "fonte": "Cebraspe, PM-TO 2020, caderno 573, questão 59 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma equipe deve visitar 8 endereços em um dia, e dois deles, por serem vizinhos, têm de ser visitados um logo após o outro, em qualquer ordem. O número de roteiros possíveis é",
     "alternativas": [
      "2 × 6!.",
      "7!.",
      "2 × 7!.",
      "8!.",
      "2 × 8!."
     ],
     "gabarito": 2,
     "comentario": "Os dois vizinhos formam um bloco. Permutam-se 7 elementos (o bloco e os outros 6), 7!, e o bloco tem 2 ordens internas: 2 × 7! = 10.080.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O número de anagramas da palavra POLICIA, escrita sem acento, é",
     "alternativas": [
      "2.520.",
      "5.040.",
      "7.560.",
      "10.080.",
      "40.320."
     ],
     "gabarito": 0,
     "comentario": "São 7 letras, com o I repetido 2 vezes: 7!/2! = 5.040/2 = 2.520.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De um grupo de 6 investigadores e 4 escrivães, será formada uma comissão de 4 pessoas com pelo menos um escrivão. O número de comissões possíveis é",
     "alternativas": [
      "80.",
      "180.",
      "195.",
      "209.",
      "210."
     ],
     "gabarito": 2,
     "comentario": "Total: C(10, 4) = 210. Sem escrivão: C(6, 4) = 15. Com pelo menos um: 210 − 15 = 195.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Seis delegados vão se sentar em torno de uma mesa circular com seis lugares. Considerando-se iguais as disposições que diferem apenas por rotação, o número de maneiras diferentes de acomodá-los é",
     "alternativas": [
      "120.",
      "240.",
      "360.",
      "600.",
      "720."
     ],
     "gabarito": 0,
     "comentario": "Permutação circular: (6 − 1)! = 5! = 120.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-8",
   "titulo": "Progressões aritméticas e geométricas",
   "base": "Edital PC-TO, item 8 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<h3>Progressão aritmética (PA)</h3>\n<p>Cada termo é o anterior <b>mais</b> uma constante, a razão r.</p>\n<ul>\n<li>Termo geral: aₙ = a₁ + (n − 1) × r</li>\n<li>Soma dos n primeiros: Sₙ = ((a₁ + aₙ) × n)/2</li>\n<li>Três termos seguidos: o do meio é a <b>média aritmética</b> dos outros dois.</li>\n</ul>\n<blockquote>\n<h4>Cuidado: O número de termos</h4>\n<p>De 15 a 60, de 5 em 5, há (60 − 15)/5 <b>+ 1</b> = 10 termos. Esquecer o &quot;+ 1&quot; é o erro mais comum.</p>\n</blockquote>\n<h3>Progressão geométrica (PG)</h3>\n<p>Cada termo é o anterior <b>vezes</b> uma constante, a razão q.</p>\n<ul>\n<li>Termo geral: aₙ = a₁ × qⁿ⁻¹</li>\n<li>Soma dos n primeiros (q ≠ 1): Sₙ = (a₁ × (qⁿ − 1))/(q − 1)</li>\n<li>Soma dos infinitos termos, só quando −1 &lt; q &lt; 1: S = a₁/(1 − q)</li>\n<li>Três termos seguidos: o quadrado do termo do meio é igual ao produto dos outros dois.</li>\n</ul>\n<blockquote>\n<h4>Dica: PA ou PG?</h4>\n<p>&quot;Aumenta 5 por mês&quot; é PA (soma). &quot;Aumenta 5% por mês&quot; é PG de razão 1,05 (multiplicação). Juros simples formam PA; juros compostos formam PG.</p>\n</blockquote>",
   "mapa": {
    "t": "Progressões aritméticas e geométricas",
    "c": [
     {
      "t": "Progressão aritmética (PA)"
     },
     {
      "t": "Progressão geométrica (PG)"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "O vigésimo termo da progressão aritmética (12, 17, 22, ...) é",
     "alternativas": [
      "100.",
      "102.",
      "107.",
      "112.",
      "117."
     ],
     "gabarito": 2,
     "comentario": "a₂₀ = 12 + 19 × 5 = 107. Usar 20 no lugar de 19 leva à opção D.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um candidato em preparação para o teste de corrida correu 2.000 m na primeira semana e aumentou a distância em 250 m a cada semana. Correndo uma vez por semana, ao final de 12 semanas ele terá corrido, no total,",
     "alternativas": [
      "24.750 m.",
      "27.000 m.",
      "36.500 m.",
      "38.000 m.",
      "40.500 m."
     ],
     "gabarito": 4,
     "comentario": "a₁₂ = 2.000 + 11 × 250 = 4.750. Soma: (2.000 + 4.750) × 12/2 = 40.500 m.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma progressão geométrica, o primeiro termo é 3 e a razão é 2. O oitavo termo é",
     "alternativas": [
      "24.",
      "128.",
      "192.",
      "256.",
      "384."
     ],
     "gabarito": 4,
     "comentario": "a₈ = 3 × 2⁷ = 3 × 128 = 384.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma pessoa enviou uma mensagem a 3 contatos; cada um deles a repassou a outros 3, e assim por diante, sem que ninguém recebesse a mensagem mais de uma vez. Contando a pessoa inicial como primeira etapa (1, 3, 9, ...), o total de pessoas que tiveram a mensagem até a sexta etapa, inclusive, é",
     "alternativas": [
      "121.",
      "243.",
      "363.",
      "364.",
      "1.093."
     ],
     "gabarito": 3,
     "comentario": "Soma de PG com a₁ = 1, q = 3 e n = 6: (3⁶ − 1)/(3 − 1) = 728/2 = 364. A opção B é só a sexta etapa, e a C esquece a pessoa inicial.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A soma dos infinitos termos da progressão geométrica (8, 4, 2, 1, ...) é",
     "alternativas": [
      "15.",
      "15,5.",
      "16.",
      "24.",
      "infinita."
     ],
     "gabarito": 2,
     "comentario": "q = 1/2, que está entre −1 e 1. S = 8/(1 − 1/2) = 16.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Os números x + 1, 3x e 4x + 3 formam, nessa ordem, uma progressão aritmética. A razão dessa progressão é",
     "alternativas": [
      "4.",
      "5.",
      "7.",
      "12.",
      "19."
     ],
     "gabarito": 2,
     "comentario": "O dobro do termo do meio é a soma dos outros: 6x = 5x + 4, logo x = 4. A sequência é 5, 12, 19, de razão 7. A opção A é o valor de x.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-9",
   "titulo": "Compreensão de estruturas lógicas",
   "base": "Edital PC-TO, item 9 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<h3>O que é proposição</h3>\n<p><b>Proposição</b> é a frase declarativa, com sentido completo, que pode ser julgada verdadeira (V) ou falsa (F), e só um dos dois.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Não é proposição</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>pergunta</td>\n<td>O suspeito fugiu?</td>\n</tr>\n<tr>\n<td>ordem ou pedido</td>\n<td>Entregue a arma.</td>\n</tr>\n<tr>\n<td>exclamação</td>\n<td>Que operação difícil!</td>\n</tr>\n<tr>\n<td>sentença aberta (tem variável sem valor)</td>\n<td>x + 3 = 10; Ele é policial.</td>\n</tr>\n<tr>\n<td>paradoxo</td>\n<td>Esta frase é falsa.</td>\n</tr>\n</tbody></table></div>\n<p>&quot;Palmas é a capital do Tocantins&quot; é proposição verdadeira. &quot;2 + 2 = 5&quot; também é proposição, só que falsa.</p>\n<blockquote>\n<h4>Conceito: Três princípios da lógica clássica</h4>\n<p><b>Identidade:</b> toda proposição é igual a si mesma. <b>Não contradição:</b> nenhuma proposição é V e F ao mesmo tempo. <b>Terceiro excluído:</b> ou é V, ou é F; não há terceira opção.</p>\n</blockquote>\n<h3>Problemas de verdade e mentira</h3>\n<ol>\n<li>Escreva cada declaração em símbolos curtos.</li>\n<li>Procure duas declarações que se <b>contradizem</b>: uma é V e a outra é F, obrigatoriamente.</li>\n<li>Se não houver, suponha um culpado de cada vez e conte quantas declarações ficam verdadeiras. A hipótese que respeitar o enunciado é a resposta.</li>\n</ol>\n<blockquote>\n<h4>Exemplo: Só uma pessoa diz a verdade</h4>\n<p>Um dos três quebrou o rádio. <b>R:</b> &quot;Fui eu&quot;. <b>S:</b> &quot;Não fui eu&quot;. <b>T:</b> &quot;Não foi R&quot;. R e T se contradizem, então a única verdade é de um dos dois, e S mente. Se é falso que &quot;não fui eu&quot;, foi S.</p>\n</blockquote>\n<h3>Problemas de associação</h3>\n<p>Monte uma tabela com pessoas nas linhas e características nas colunas. Marque primeiro as certezas; cada &quot;sim&quot; preenche com &quot;não&quot; o resto da linha e da coluna daquele grupo. Depois releia as pistas, porque uma pista inútil no começo resolve o fim.</p>\n<h3>Sequências</h3>\n<p>Teste nesta ordem: diferença entre os termos; razão entre eles; diferença das diferenças; quadrados e cubos; soma dos dois anteriores; duas sequências intercaladas. Para figuras ou letras que se repetem, ache o tamanho do ciclo e use o <b>resto</b> da divisão. Resto zero corresponde ao último elemento do ciclo.</p>",
   "mapa": {
    "t": "Compreensão de estruturas lógicas",
    "c": [
     {
      "t": "O que é proposição"
     },
     {
      "t": "Problemas de verdade e mentira"
     },
     {
      "t": "Problemas de associação"
     },
     {
      "t": "Sequências"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Entre os suspeitos Arnaldo, Bernardo, Cláudio, Diógenes e Ernesto, há exatamente dois culpados. Arnaldo diz que nem Ernesto nem Bernardo são culpados. Bernardo diz que nem Arnaldo nem Cláudio são culpados. Cláudio diz que nem Bernardo nem Diógenes são culpados. Se apenas a declaração de Bernardo é falsa, os culpados são",
     "alternativas": [
      "Arnaldo e Bernardo.",
      "Arnaldo e Cláudio.",
      "Arnaldo e Ernesto.",
      "Cláudio e Bernardo.",
      "Cláudio e Diógenes."
     ],
     "gabarito": 1,
     "comentario": "A declaração de Arnaldo é verdadeira: Ernesto e Bernardo são inocentes. A de Cláudio também: Bernardo e Diógenes são inocentes. Sobram Arnaldo e Cláudio, o que confirma que Bernardo mentiu.",
     "fonte": "Cebraspe, PM-TO 2020, caderno 573, questão 56 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta uma proposição lógica.",
     "alternativas": [
      "Quem comunicou o crime à autoridade?",
      "Preserve o local até a chegada da perícia.",
      "O inquérito policial tem mais de mil páginas.",
      "Ele foi ouvido na presença do advogado.",
      "Que depoimento contraditório!"
     ],
     "gabarito": 2,
     "comentario": "A é pergunta, B é ordem e E é exclamação. D é sentença aberta, porque não se sabe quem é \"ele\". C declara algo que pode ser julgado V ou F, ainda que a gente não saiba qual é o caso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Bruna, Carla e Diego trabalham, cada um, em uma cidade diferente (Palmas, Gurupi e Araguaína) e ocupam cargos diferentes (delegado, escrivão e investigador). Sabe-se que: quem trabalha em Gurupi ocupa o cargo de escrivão; Carla ocupa o cargo de delegado; Diego não trabalha em Gurupi; Carla não trabalha em Araguaína. É correto concluir que",
     "alternativas": [
      "Bruna trabalha em Palmas.",
      "Diego ocupa o cargo de escrivão.",
      "Diego é investigador e trabalha em Araguaína.",
      "Carla trabalha em Gurupi.",
      "Bruna ocupa o cargo de investigador."
     ],
     "gabarito": 2,
     "comentario": "Quem está em Gurupi ocupa o cargo de escrivão; não é Carla (delegado) nem Diego (pista 3), portanto é Bruna. Carla não está em Gurupi nem em Araguaína: está em Palmas. Resta a Diego ser investigador em Araguaína.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um furto foi cometido por exatamente um dos três suspeitos. Ouvidos, eles declararam: Raul: \"Foi Sílvio\"; Sílvio: \"Não fui eu\"; Túlio: \"Não fui eu\". Sabendo-se que apenas uma das declarações é verdadeira, conclui-se que",
     "alternativas": [
      "Raul é o culpado.",
      "Sílvio é o culpado.",
      "Túlio é o culpado.",
      "Raul disse a verdade.",
      "Túlio disse a verdade."
     ],
     "gabarito": 2,
     "comentario": "Raul e Sílvio se contradizem, então a única declaração verdadeira é de um deles. Logo Túlio mentiu ao dizer \"não fui eu\", e o culpado é Túlio. Conferindo: Raul mente, Sílvio diz a verdade e Túlio mente.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na sequência 2, 6, 12, 20, 30, ..., mantido o padrão, o décimo termo é",
     "alternativas": [
      "110.",
      "121.",
      "132.",
      "144.",
      "156."
     ],
     "gabarito": 0,
     "comentario": "As diferenças são 4, 6, 8, 10, ... O termo de posição n é n × (n + 1): 1 × 2, 2 × 3, 3 × 4. O décimo é 10 × 11 = 110.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-10",
   "titulo": "Lógica de argumentação: analogias, inferências, deduções e conclusões",
   "base": "Edital PC-TO, item 10 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p><b>Argumento</b> é um conjunto de proposições em que as <b>premissas</b> pretendem sustentar uma <b>conclusão</b>. <b>Inferência</b> é o passo que leva das premissas à conclusão.</p>\n<h3>Validade não é verdade</h3>\n<blockquote>\n<h4>Conceito: Argumento válido</h4>\n<p>É aquele em que, <b>se</b> todas as premissas forem verdadeiras, a conclusão é <b>obrigatoriamente</b> verdadeira. A validade está na forma. Proposição é verdadeira ou falsa; argumento é válido ou inválido.</p>\n</blockquote>\n<p>Um argumento válido pode ter premissa falsa e conclusão falsa: &quot;Todo peixe voa. O tubarão é peixe. Logo, o tubarão voa.&quot; A forma está perfeita; a primeira premissa é que é falsa. A única combinação impossível em argumento válido é premissas todas verdadeiras com conclusão falsa.</p>\n<h3>Tipos de raciocínio</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Como funciona</th>\n<th>A conclusão é</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>dedução</td>\n<td>do geral para o particular</td>\n<td>necessária</td>\n</tr>\n<tr>\n<td>indução</td>\n<td>de casos particulares para uma regra geral</td>\n<td>provável</td>\n</tr>\n<tr>\n<td>analogia</td>\n<td>de semelhanças conhecidas para outra semelhança</td>\n<td>provável</td>\n</tr>\n<tr>\n<td>abdução</td>\n<td>do fato para a melhor explicação</td>\n<td>hipótese plausível</td>\n</tr>\n</tbody></table></div>\n<p>O investigador que olha a janela quebrada e levanta a hipótese de arrombamento faz abdução.</p>\n<h3>Formas válidas</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Nome</th>\n<th>Premissas</th>\n<th>Conclusão</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>modus ponens</td>\n<td>P → Q; P</td>\n<td>Q</td>\n</tr>\n<tr>\n<td>modus tollens</td>\n<td>P → Q; ¬Q</td>\n<td>¬P</td>\n</tr>\n<tr>\n<td>silogismo hipotético</td>\n<td>P → Q; Q → R</td>\n<td>P → R</td>\n</tr>\n<tr>\n<td>silogismo disjuntivo</td>\n<td>P ∨ Q; ¬P</td>\n<td>Q</td>\n</tr>\n<tr>\n<td>dilema construtivo</td>\n<td>P → R; Q → S; P ∨ Q</td>\n<td>R ∨ S</td>\n</tr>\n</tbody></table></div>\n<h3>Falácias que imitam formas válidas</h3>\n<ul>\n<li><b>Afirmar o consequente:</b> P → Q; Q; logo P. &quot;Se choveu, a rua molhou. A rua está molhada. Logo choveu.&quot; Pode ter sido um caminhão-pipa.</li>\n<li><b>Negar o antecedente:</b> P → Q; ¬P; logo ¬Q. &quot;Se choveu, a rua molhou. Não choveu. Logo a rua não molhou.&quot;</li>\n</ul>\n<h3>Método para testar qualquer argumento</h3>\n<ol>\n<li>Suponha todas as premissas <b>verdadeiras</b>.</li>\n<li>Comece pela premissa mais simples: proposição isolada, depois conjunção.</li>\n<li>Vá deduzindo o valor das outras. Na condicional verdadeira, V antes exige V depois, e F depois exige F antes.</li>\n<li>Se a conclusão sair necessariamente V, o argumento é válido.</li>\n</ol>\n<p>Outro caminho: suponha a conclusão <b>falsa</b> e tente manter todas as premissas verdadeiras. Se conseguir, é inválido. Se bater em contradição, é válido.</p>",
   "mapa": {
    "t": "Lógica de argumentação: analogias, inferências, deduções e conclusões",
    "c": [
     {
      "t": "Validade não é verdade"
     },
     {
      "t": "Tipos de raciocínio"
     },
     {
      "t": "Formas válidas"
     },
     {
      "t": "Falácias que imitam formas válidas"
     },
     {
      "t": "Método para testar qualquer argumento"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Acusado de roubar um celular, Pablo argumentou: \"O celular que eu tenho vale muito mais que o valor do que dizem que roubei. Se ele vale muito mais, não preciso roubar. Se não preciso roubar, não cometi esse crime. Logo, não cometi esse crime.\" Do ponto de vista lógico, esse argumento é",
     "alternativas": [
      "inválido, porque a conclusão favorece quem argumenta.",
      "inválido, porque a segunda premissa pode ser falsa.",
      "válido, e por isso está provado que Pablo é inocente.",
      "válido, mas a validade, por si só, não prova a inocência de Pablo.",
      "válido apenas se Pablo for de fato inocente."
     ],
     "gabarito": 3,
     "comentario": "Com P, P → Q e Q → R, a conclusão R é obrigatória: são dois modus ponens seguidos. A forma é válida. Só que a verdade da conclusão depende da verdade das premissas, e nada garante que quem não precisa roubar não roube. A opção B confunde validade com verdade.",
     "fonte": "situação da questão 45 de Agente de Polícia, PC-PE, edital de 2023 (Cebraspe); alternativas do Aprovadex"
    },
    {
     "tipo": "me",
     "enunciado": "Considere as premissas: \"Se o alarme disparou, então a porta foi forçada\" e \"A porta não foi forçada\". Uma conclusão válida é",
     "alternativas": [
      "O alarme disparou.",
      "O alarme não disparou.",
      "O alarme disparou, mas a porta não foi forçada.",
      "A porta foi forçada ou o alarme disparou.",
      "A porta foi forçada, embora o alarme não tenha disparado."
     ],
     "gabarito": 1,
     "comentario": "Modus tollens: nega-se o consequente e conclui-se a negação do antecedente. C contraria a primeira premissa, e E contraria a segunda. D é falsa porque as duas partes são falsas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um investigador observou que, nos últimos seis furtos a residências de um bairro, os autores entraram pelos fundos, e concluiu que todos os furtos a residências naquele bairro são cometidos com entrada pelos fundos. Esse raciocínio é",
     "alternativas": [
      "dedutivo, e a conclusão é necessária.",
      "dedutivo, e a conclusão é apenas provável.",
      "analógico, e a conclusão é necessária.",
      "indutivo, e a conclusão é necessária.",
      "indutivo, e a conclusão é apenas provável."
     ],
     "gabarito": 4,
     "comentario": "Partiu de casos particulares para uma regra geral: indução. Por mais casos que reúna, a conclusão é provável, e o próximo furto pode contrariá-la.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Sabe-se que: se a viatura chegou, o suspeito foi abordado; se o suspeito foi abordado, ele não fugiu; o suspeito fugiu. Logo, é correto concluir que",
     "alternativas": [
      "a viatura chegou e o suspeito foi abordado.",
      "a viatura chegou, mas o suspeito não foi abordado.",
      "a viatura não chegou, mas o suspeito foi abordado.",
      "a viatura não chegou e o suspeito não foi abordado.",
      "nada se pode afirmar sobre a chegada da viatura."
     ],
     "gabarito": 3,
     "comentario": "Comece pela premissa simples: o suspeito fugiu. Então \"não fugiu\" é falso, e \"foi abordado\" tem de ser falso. Com isso, \"a viatura chegou\" também é falso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta um argumento inválido.",
     "alternativas": [
      "Se é flagrante, há prisão. É flagrante. Logo, há prisão.",
      "Se é flagrante, há prisão. Não há prisão. Logo, não é flagrante.",
      "Se é flagrante, há prisão. Há prisão. Logo, é flagrante.",
      "O autor é Caio ou Davi. Não é Caio. Logo, é Davi.",
      "Se há denúncia, há apuração. Se há apuração, há relatório. Logo, se há denúncia, há relatório."
     ],
     "gabarito": 2,
     "comentario": "C afirma o consequente: pode haver prisão por outro motivo, como mandado judicial. A é modus ponens, B é modus tollens, D é silogismo disjuntivo e E é silogismo hipotético.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considere as premissas: \"Marcos é culpado ou Nair é culpada\", \"Se Marcos é culpado, o cofre foi aberto com senha\" e \"O cofre não foi aberto com senha\". É correto concluir que",
     "alternativas": [
      "Marcos é culpado.",
      "Nair é culpada.",
      "Nem Marcos nem Nair são culpados.",
      "Marcos e Nair são culpados.",
      "Marcos é culpado e Nair é inocente."
     ],
     "gabarito": 1,
     "comentario": "Modus tollens com a segunda e a terceira premissas: Marcos não é culpado. Silogismo disjuntivo com a primeira: Nair é culpada.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-11",
   "titulo": "Lógica sentencial (ou proposicional)",
   "base": "Edital PC-TO, item 11 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>É o tópico com mais subitens no edital de Matemática e o que mais rende treino repetido. Domine as cinco tabelas e as três equivalências e você resolve quase tudo.</p>\n<h3>Proposições simples e compostas</h3>\n<p>A proposição <b>simples</b> tem uma única ideia. A <b>composta</b> liga simples por conectivos:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Nome</th>\n<th>Símbolo</th>\n<th>Lê-se</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>negação</td>\n<td>¬P ou ~P</td>\n<td>não P</td>\n</tr>\n<tr>\n<td>conjunção</td>\n<td>P ∧ Q</td>\n<td>P e Q</td>\n</tr>\n<tr>\n<td>disjunção inclusiva</td>\n<td>P ∨ Q</td>\n<td>P ou Q</td>\n</tr>\n<tr>\n<td>disjunção exclusiva</td>\n<td>P ⊻ Q</td>\n<td>ou P, ou Q</td>\n</tr>\n<tr>\n<td>condicional</td>\n<td>P → Q</td>\n<td>se P, então Q</td>\n</tr>\n<tr>\n<td>bicondicional</td>\n<td>P ↔ Q</td>\n<td>P se, e somente se, Q</td>\n</tr>\n</tbody></table></div>\n<p>&quot;Mas&quot;, &quot;porém&quot; e &quot;embora&quot; valem como <b>e</b>. &quot;Nem P nem Q&quot; é ¬P ∧ ¬Q.</p>\n<blockquote>\n<h4>Cuidado: Sujeito composto nem sempre é proposição composta</h4>\n<p>&quot;Lia e Beto são casados um com o outro&quot; é proposição <b>simples</b>: uma única relação entre dois. Já &quot;Lia e Beto são policiais&quot; costuma ser lida como composta: Lia é policial <b>e</b> Beto é policial. A banca explora essa diferença.</p>\n</blockquote>\n<h3>Tabelas-verdade</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>P</th>\n<th>Q</th>\n<th>P ∧ Q</th>\n<th>P ∨ Q</th>\n<th>P ⊻ Q</th>\n<th>P → Q</th>\n<th>P ↔ Q</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>V</td>\n<td>V</td>\n<td>V</td>\n<td>V</td>\n<td>F</td>\n<td>V</td>\n<td>V</td>\n</tr>\n<tr>\n<td>V</td>\n<td>F</td>\n<td>F</td>\n<td>V</td>\n<td>V</td>\n<td><b>F</b></td>\n<td>F</td>\n</tr>\n<tr>\n<td>F</td>\n<td>V</td>\n<td>F</td>\n<td>V</td>\n<td>V</td>\n<td>V</td>\n<td>F</td>\n</tr>\n<tr>\n<td>F</td>\n<td>F</td>\n<td>F</td>\n<td>F</td>\n<td>F</td>\n<td>V</td>\n<td>V</td>\n</tr>\n</tbody></table></div>\n<ul>\n<li><b>E</b> só é V com tudo V.</li>\n<li><b>OU</b> só é F com tudo F.</li>\n<li><b>SE... ENTÃO</b> só é F no caso V → F.</li>\n<li><b>SE, E SOMENTE SE</b> é V quando os dois lados têm o mesmo valor.</li>\n</ul>\n<p><b>Número de linhas</b> = 2ⁿ, em que n é a quantidade de proposições simples <b>diferentes</b>. Repetição e negação não contam de novo: em (P → Q) ∧ ¬P, n = 2, e são 4 linhas.</p>\n<ul>\n<li><b>Tautologia:</b> só dá V (P ∨ ¬P). <b>Contradição:</b> só dá F (P ∧ ¬P). <b>Contingência:</b> mistura V e F.</li>\n</ul>\n<p><b>Ordem dos conectivos</b>, sem parênteses: negação; &quot;e&quot; e &quot;ou&quot;; condicional; bicondicional.</p>\n<h3>As muitas caras da condicional</h3>\n<p>Todas estas frases significam P → Q:</p>\n<ul>\n<li>Se P, Q. • Q, se P. • Quando P, Q. • Todo P é Q.</li>\n<li>P <b>somente se</b> Q.</li>\n<li>P é condição <b>suficiente</b> para Q.</li>\n<li>Q é condição <b>necessária</b> para P.</li>\n</ul>\n<blockquote>\n<h4>Dica: Suficiente e necessária</h4>\n<p>Quem vem <b>antes</b> da seta é <b>S</b>uficiente; quem vem <b>depois</b> é <b>N</b>ecessária. Pense na placa S → N.</p>\n</blockquote>\n<p>&quot;Como P, Q&quot; e &quot;Q, já que P&quot; são tratadas pela banca, em geral, como condicional P → Q.</p>\n<h3>Equivalências que resolvem a prova</h3>\n<blockquote>\n<h4>Conceito: P → Q equivale a</h4>\n<p><b>Contrapositiva:</b> ¬Q → ¬P (inverte e nega os dois)</p>\n<p><b>Troca por &quot;ou&quot;:</b> ¬P ∨ Q (nega a primeira <b>ou</b> mantém a segunda)</p>\n</blockquote>\n<p>Não são equivalentes a P → Q: a <b>recíproca</b> (Q → P) e a <b>contrária</b> (¬P → ¬Q). A banca quase sempre oferece as duas.</p>\n<p>A bicondicional P ↔ Q equivale a (P → Q) ∧ (Q → P).</p>\n<h3>Leis de De Morgan e outras negações</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Proposição</th>\n<th>Negação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>P ∧ Q</td>\n<td>¬P ∨ ¬Q</td>\n</tr>\n<tr>\n<td>P ∨ Q</td>\n<td>¬P ∧ ¬Q</td>\n</tr>\n<tr>\n<td>P → Q</td>\n<td>P ∧ ¬Q</td>\n</tr>\n<tr>\n<td>P ↔ Q</td>\n<td>P ⊻ Q</td>\n</tr>\n<tr>\n<td>¬P</td>\n<td>P</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Como a banca cobra: A negação da condicional não tem &quot;se&quot;</h4>\n<p>A negação de &quot;Se roubou, então fugiu&quot; é &quot;Roubou <b>e não</b> fugiu&quot;. Mantém a primeira, troca por &quot;e&quot;, nega a segunda. Qualquer opção que comece com &quot;se&quot; está errada: ela seria outra condicional.</p>\n</blockquote>\n<p>Negar é dizer apenas que é falso, sem trocar por um oposto. A negação de &quot;vale muito mais&quot; é &quot;<b>não</b> vale muito mais&quot;, e não &quot;vale menos&quot;. A negação de &quot;é maior que 5&quot; é &quot;é menor <b>ou igual</b> a 5&quot;.</p>\n<h3>Diagramas lógicos</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Frase</th>\n<th>Desenho</th>\n<th>O que se pode concluir</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Todo A é B</td>\n<td>A dentro de B</td>\n<td>se é A, é B; se não é B, não é A</td>\n</tr>\n<tr>\n<td>Nenhum A é B</td>\n<td>círculos separados</td>\n<td>nenhum B é A</td>\n</tr>\n<tr>\n<td>Algum A é B</td>\n<td>círculos que se cruzam</td>\n<td>algum B é A</td>\n</tr>\n<tr>\n<td>Algum A não é B</td>\n<td>parte de A fora de B</td>\n<td>nada sobre B que não é A</td>\n</tr>\n</tbody></table></div>\n<p>(Figura na apostila em PDF: três diagramas: círculo A dentro de B (todo A é B); círculos separados (nenhum A é B); círculos com interseção marcada (algum A é B))</p>\n<p>&quot;Todo A é B&quot; <b>não</b> autoriza &quot;Todo B é A&quot;. E, de &quot;algum A é B&quot;, não se conclui que algum A não é B.</p>\n<p>Para testar uma conclusão, desenhe <b>todas</b> as posições possíveis. Se em alguma delas a conclusão falha, ela não vale.</p>",
   "mapa": {
    "t": "Lógica sentencial (ou proposicional)",
    "c": [
     {
      "t": "Proposições simples e compostas"
     },
     {
      "t": "Tabelas-verdade"
     },
     {
      "t": "As muitas caras da condicional"
     },
     {
      "t": "Equivalências que resolvem a prova"
     },
     {
      "t": "Leis de De Morgan e outras negações"
     },
     {
      "t": "Diagramas lógicos"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "A quantidade de linhas da tabela-verdade da proposição \"Se este celular vale muito mais que o valor de que me acusam, então não preciso tentar roubá-lo\" é igual a",
     "alternativas": [
      "2.",
      "4.",
      "8.",
      "16.",
      "32."
     ],
     "gabarito": 1,
     "comentario": "São duas proposições simples: \"o celular vale muito mais...\" e \"preciso tentar roubá-lo\". A negação não cria proposição nova. 2² = 4 linhas.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 42 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A negação da proposição \"Meu celular vale muito mais que o objeto que me acusam de roubar\" está corretamente expressa em",
     "alternativas": [
      "Meu celular vale muito mais que o objeto que não me acusam de roubar.",
      "Meu celular vale muito menos que o objeto que me acusam de roubar.",
      "Meu celular não vale muito mais que o objeto que me acusam de roubar.",
      "Meu celular vale pouco mais que o objeto que me acusam de roubar.",
      "O objeto que me acusam de roubar não vale muito mais que meu celular."
     ],
     "gabarito": 2,
     "comentario": "Negar é cobrir todos os casos em que a frase é falsa: valer pouco mais, o mesmo ou menos. Só \"não vale muito mais\" faz isso. B e D são casos particulares, A mexe no trecho errado e E troca os objetos de lugar.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 43 (enunciado e alternativas reescritos)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A proposição \"Se não preciso roubá-lo, então não cometi esse crime\" é logicamente equivalente a",
     "alternativas": [
      "Preciso roubá-lo ou não cometi esse crime.",
      "Se preciso roubá-lo, então cometi esse crime.",
      "Preciso roubá-lo, mas não cometi esse crime.",
      "Se não cometi esse crime, então não preciso roubá-lo.",
      "Não preciso roubá-lo e cometi esse crime."
     ],
     "gabarito": 0,
     "comentario": "¬P → ¬Q equivale a P ∨ ¬Q: nega a primeira, põe \"ou\" e mantém a segunda. B é a contrária, D é a recíproca, e E é a negação da condicional.",
     "fonte": "Cebraspe, PC-PE, edital de 2023, Agente de Polícia, questão 44 (enunciado reescrito)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A negação de \"O suspeito fugiu e a vítima foi socorrida\" é",
     "alternativas": [
      "O suspeito não fugiu e a vítima não foi socorrida.",
      "O suspeito não fugiu ou a vítima não foi socorrida.",
      "O suspeito fugiu ou a vítima foi socorrida.",
      "O suspeito não fugiu ou a vítima foi socorrida.",
      "Se o suspeito fugiu, então a vítima foi socorrida."
     ],
     "gabarito": 1,
     "comentario": "De Morgan: nega as duas partes e troca \"e\" por \"ou\". A opção A é a pegadinha clássica, que nega tudo mas esquece de trocar o conectivo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A negação de \"Se houve denúncia, então o delegado instaurou inquérito\" é",
     "alternativas": [
      "Se não houve denúncia, então o delegado não instaurou inquérito.",
      "Se o delegado não instaurou inquérito, então não houve denúncia.",
      "Houve denúncia e o delegado não instaurou inquérito.",
      "Não houve denúncia ou o delegado instaurou inquérito.",
      "Não houve denúncia e o delegado não instaurou inquérito."
     ],
     "gabarito": 2,
     "comentario": "A negação de P → Q é P ∧ ¬Q. B (contrapositiva) e D (troca por \"ou\") são equivalentes à frase original, justamente o contrário do que se pede.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A afirmação \"Ter sido aprovado no teste físico é condição necessária para ser convocado para o curso de formação\" equivale a",
     "alternativas": [
      "Se foi aprovado no teste físico, então foi convocado para o curso de formação.",
      "Se foi convocado para o curso de formação, então foi aprovado no teste físico.",
      "Se não foi convocado para o curso de formação, então não foi aprovado no teste físico.",
      "Foi aprovado no teste físico e foi convocado para o curso de formação.",
      "Foi aprovado no teste físico se, e somente se, foi convocado para o curso de formação."
     ],
     "gabarito": 1,
     "comentario": "A condição necessária fica depois da seta: convocado → aprovado. Quem não foi aprovado não é convocado, mas ser aprovado não garante a convocação.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na tabela-verdade completa da proposição P → (Q ∨ R), em que P, Q e R são proposições simples distintas, o número de linhas em que a proposição é verdadeira é",
     "alternativas": [
      "1.",
      "4.",
      "5.",
      "6.",
      "7."
     ],
     "gabarito": 4,
     "comentario": "São 2³ = 8 linhas. A condicional só é F quando P é V e Q ∨ R é F, isto é, P = V, Q = F e R = F: uma única linha. 8 − 1 = 7. A PC-PB 2021 (Cebraspe, questão 11) cobrou a última coluna dessa mesma proposição.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta uma tautologia.",
     "alternativas": [
      "P ∧ ¬P",
      "P → ¬P",
      "(P ∧ Q) → P",
      "P → (P ∧ Q)",
      "(P ∨ Q) → Q"
     ],
     "gabarito": 2,
     "comentario": "Em C, se P ∧ Q é V, então P é V, e nunca ocorre V → F. A é contradição. B é falsa quando P é V. D falha com P = V e Q = F. E falha com P = V e Q = F.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considere verdadeiras as afirmações: \"Todo investigador é policial\" e \"Algum policial é advogado\". É correto concluir que",
     "alternativas": [
      "algum investigador é advogado.",
      "nenhum investigador é advogado.",
      "todo policial é investigador.",
      "quem não é policial não é investigador.",
      "todo advogado é policial."
     ],
     "gabarito": 3,
     "comentario": "D é a contrapositiva da primeira afirmação. A e B são possíveis, mas não obrigatórias: o policial advogado pode ou não ser investigador. C é a recíproca. E vai além de \"algum\".",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-12",
   "titulo": "Lógica de primeira ordem",
   "base": "Edital PC-TO, item 12 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>A lógica proposicional trata a frase como um bloco. A de <b>primeira ordem</b> (ou de predicados) abre o bloco e olha <b>de quem</b> se fala e <b>o que</b> se diz.</p>\n<ul>\n<li><b>Domínio</b> (universo): conjunto de quem se fala. Exemplo: todos os servidores da delegacia.</li>\n<li><b>Predicado:</b> propriedade ou relação. P(x): &quot;x é policial&quot;; C(x, y): &quot;x conhece y&quot;.</li>\n<li><b>Constante:</b> elemento determinado. P(a): &quot;Lia é policial&quot;, se a representa Lia.</li>\n<li><b>Variável:</b> x, y. P(x) sozinho é <b>sentença aberta</b>: não é V nem F.</li>\n</ul>\n<h3>Quantificadores</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Símbolo</th>\n<th>Nome</th>\n<th>Lê-se</th>\n<th>É falso quando</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>∀x P(x)</td>\n<td>universal</td>\n<td>para todo x, P(x)</td>\n<td>existe <b>um</b> contraexemplo</td>\n</tr>\n<tr>\n<td>∃x P(x)</td>\n<td>existencial</td>\n<td>existe pelo menos um x com P(x)</td>\n<td><b>nenhum</b> x tem P</td>\n</tr>\n</tbody></table></div>\n<p>Colocar quantificador na sentença aberta a transforma em proposição.</p>\n<h3>Traduções essenciais</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Português</th>\n<th>Símbolos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Todo A é B</td>\n<td>∀x (A(x) → B(x))</td>\n</tr>\n<tr>\n<td>Algum A é B</td>\n<td>∃x (A(x) ∧ B(x))</td>\n</tr>\n<tr>\n<td>Nenhum A é B</td>\n<td>∀x (A(x) → ¬B(x)), ou ¬∃x (A(x) ∧ B(x))</td>\n</tr>\n<tr>\n<td>Algum A não é B</td>\n<td>∃x (A(x) ∧ ¬B(x))</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<h4>Cuidado: &quot;Todo&quot; usa seta; &quot;algum&quot; usa &quot;e&quot;</h4>\n<p>∀x (A(x) ∧ B(x)) diria que todos no domínio são A e B ao mesmo tempo, o que é bem mais forte que &quot;todo A é B&quot;.</p>\n</blockquote>\n<h3>Negação</h3>\n<p>Troque o quantificador e negue o que vem depois:</p>\n<ul>\n<li>¬∀x P(x) equivale a ∃x ¬P(x)</li>\n<li>¬∃x P(x) equivale a ∀x ¬P(x)</li>\n</ul>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Frase</th>\n<th>Negação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Todo A é B</td>\n<td><b>Algum</b> A <b>não</b> é B</td>\n</tr>\n<tr>\n<td>Algum A é B</td>\n<td><b>Nenhum</b> A é B</td>\n</tr>\n<tr>\n<td>Nenhum A é B</td>\n<td><b>Algum</b> A é B</td>\n</tr>\n<tr>\n<td>Algum A não é B</td>\n<td><b>Todo</b> A é B</td>\n</tr>\n</tbody></table></div>\n<p>A negação de &quot;todo&quot; <b>não é</b> &quot;nenhum&quot;.</p>\n<h3>Dois quantificadores: a ordem importa</h3>\n<p>Com C(x, y) = &quot;x conhece y&quot;:</p>\n<ul>\n<li>∀x ∃y C(x, y): cada pessoa conhece alguém, e pode ser alguém diferente para cada uma.</li>\n<li>∃y ∀x C(x, y): existe uma mesma pessoa que é conhecida por todos.</li>\n</ul>\n<p>A segunda implica a primeira, mas não o contrário. Quantificadores iguais podem trocar de ordem: ∀x ∀y é o mesmo que ∀y ∀x.</p>",
   "mapa": {
    "t": "Lógica de primeira ordem",
    "c": [
     {
      "t": "Quantificadores"
     },
     {
      "t": "Traduções essenciais"
     },
     {
      "t": "Negação"
     },
     {
      "t": "Dois quantificadores: a ordem importa"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "A negação de \"Todos os celulares apreendidos foram periciados\" é",
     "alternativas": [
      "Nenhum celular apreendido foi periciado.",
      "Todos os celulares apreendidos deixaram de ser periciados.",
      "Pelo menos um celular apreendido não foi periciado.",
      "Alguns celulares apreendidos foram periciados.",
      "Apenas um celular apreendido não foi periciado."
     ],
     "gabarito": 2,
     "comentario": "Basta um contraexemplo para derrubar o \"todos\". A e B dizem a mesma coisa e exageram. E restringe a exatamente um, quando poderiam ser vários.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considere, no domínio das pessoas, I(x): \"x é investigador\" e T(x): \"x passou pelo teste físico\". A frase \"Todo investigador passou pelo teste físico\" é representada por",
     "alternativas": [
      "∀x (I(x) ∧ T(x)).",
      "∀x (I(x) → T(x)).",
      "∃x (I(x) → T(x)).",
      "∃x (I(x) ∧ T(x)).",
      "∀x (T(x) → I(x))."
     ],
     "gabarito": 1,
     "comentario": "\"Todo A é B\" é ∀x (A(x) → B(x)). A diria que todas as pessoas são investigadores e passaram no teste. D é \"algum investigador passou\". E inverte a seta.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No conjunto {1, 2, 3, 4, 5}, assinale a opção que apresenta uma proposição verdadeira.",
     "alternativas": [
      "∀x (x + 2 < 7)",
      "∃x (x² = 10)",
      "∀x (x é ímpar)",
      "∃x (2x = 8)",
      "¬∃x (x > 4)"
     ],
     "gabarito": 3,
     "comentario": "D vale com x = 4. A falha com x = 5, pois 7 não é menor que 7. Em B, nenhum quadrado dá 10. C falha com x = 2. E é falsa, porque 5 > 4.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Seja D(x, y): \"o policial x já trabalhou na delegacia y\". A proposição ∃y ∀x D(x, y) afirma que",
     "alternativas": [
      "todo policial já trabalhou em alguma delegacia.",
      "há um policial que já trabalhou em todas as delegacias.",
      "há uma delegacia em que todos os policiais já trabalharam.",
      "todo policial já trabalhou em todas as delegacias.",
      "toda delegacia já teve algum policial trabalhando nela."
     ],
     "gabarito": 2,
     "comentario": "Leia na ordem: existe uma delegacia y tal que, para todo policial x, x já trabalhou em y. A é ∀x ∃y D(x, y), a mesma expressão com a ordem trocada.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A negação da proposição ∀x (P(x) → Q(x)) é",
     "alternativas": [
      "∀x (P(x) → ¬Q(x)).",
      "∀x (P(x) ∧ ¬Q(x)).",
      "∃x (P(x) → ¬Q(x)).",
      "∃x (P(x) ∧ ¬Q(x)).",
      "∃x (¬P(x) ∧ Q(x))."
     ],
     "gabarito": 3,
     "comentario": "Troca-se ∀ por ∃ e nega-se a condicional, cuja negação é P ∧ ¬Q. Em português: a negação de \"todo P é Q\" é \"algum P não é Q\".",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-13",
   "titulo": "Princípios de contagem e probabilidade",
   "base": "Edital PC-TO, item 13 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>A contagem está no tópico 7. Aqui ela serve para calcular probabilidades. A apostila de Estatística aprofunda probabilidade condicional, independência e o teorema de Bayes.</p>\n<p><b>Espaço amostral</b> é o conjunto de todos os resultados possíveis. <b>Evento</b> é o conjunto dos resultados que interessam. Se todos os resultados têm a mesma chance:</p>\n<blockquote>\n<h4>Conceito: Probabilidade</h4>\n<p>P(A) = (casos favoráveis)/(casos possíveis), sempre entre 0 e 1.</p>\n</blockquote>\n<h3>Regras</h3>\n<ul>\n<li><b>Complementar:</b> P(não A) = 1 − P(A).</li>\n<li><b>União (&quot;ou&quot;):</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Se os eventos não podem ocorrer juntos (<b>mutuamente exclusivos</b>), a interseção é zero.</li>\n<li><b>Interseção (&quot;e&quot;) com independência:</b> P(A ∩ B) = P(A) × P(B).</li>\n<li><b>Interseção sem independência:</b> multiplique pela probabilidade do segundo <b>já sabendo</b> que o primeiro ocorreu. É o caso da retirada sem reposição.</li>\n</ul>\n<blockquote>\n<h4>Exemplo: Com e sem reposição</h4>\n<p>Gaveta com 5 chaves, 2 delas corretas. Retirar duas corretas <b>com</b> reposição: 2/5 × 2/5 = 4/25. <b>Sem</b> reposição: 2/5 × 1/4 = 1/10.</p>\n</blockquote>\n<h3>Contagem no lugar da multiplicação</h3>\n<p>Quando se retira um grupo de uma vez, use combinações nos favoráveis e nos possíveis. No mesmo exemplo: (C(2, 2))/(C(5, 2)) = 1/10.</p>\n<h3>Pelo menos um</h3>\n<blockquote>\n<h4>Dica: Vá pelo contrário</h4>\n<p>P(pelo menos um) = 1 − P(nenhum). Quase sempre é o caminho mais curto.</p>\n</blockquote>\n<h3>Repetições independentes (binomial)</h3>\n<p>Em n tentativas independentes, cada uma com probabilidade p de sucesso, a probabilidade de exatamente k sucessos é C(n, k) × p^k × (1 − p)^(n − k). O C(n, k) conta em que posições os sucessos aparecem, e esquecê-lo é o erro típico.</p>",
   "mapa": {
    "t": "Princípios de contagem e probabilidade",
    "c": [
     {
      "t": "Regras"
     },
     {
      "t": "Contagem no lugar da multiplicação"
     },
     {
      "t": "Pelo menos um"
     },
     {
      "t": "Repetições independentes (binomial)"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Entre cinco suspeitos, exatamente dois são culpados. Escolhendo-se três deles ao acaso, a probabilidade de os dois culpados estarem entre os escolhidos é",
     "alternativas": [
      "1/10.",
      "3/10.",
      "2/15.",
      "13/20.",
      "11/15."
     ],
     "gabarito": 1,
     "comentario": "Possíveis: C(5, 3) = 10. Favoráveis: os dois culpados e mais um dos três inocentes, C(3, 1) = 3. Probabilidade: 3/10.",
     "fonte": "Cebraspe, PM-TO 2020, caderno 573, questão 57 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um shopping de João Pessoa, 240 pessoas foram entrevistadas: 75 homens e 83 mulheres residentes em João Pessoa; 20 homens e 30 mulheres residentes em outras cidades da Paraíba; 15 homens e 17 mulheres residentes em outros estados. Sorteada ao acaso a ficha de uma dessas pessoas, a probabilidade de ser de uma mulher residente na Paraíba é",
     "alternativas": [
      "menor que 0,35.",
      "maior que 0,36 e menor que 0,42.",
      "maior que 0,56.",
      "maior que 0,43 e menor que 0,49.",
      "maior que 0,50 e menor que 0,55."
     ],
     "gabarito": 3,
     "comentario": "João Pessoa fica na Paraíba, então são 83 + 30 = 113 mulheres. 113/240 ≈ 0,47. Quem esquece as mulheres da capital ou divide só pelo total de mulheres erra.",
     "fonte": "Cebraspe, PC-PB 2021, questão 10 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De um lote de 10 munições, 3 estão com defeito. Retirando-se 2 ao acaso, sem reposição, a probabilidade de pelo menos uma estar com defeito é",
     "alternativas": [
      "1/15.",
      "3/10.",
      "7/15.",
      "8/15.",
      "3/5."
     ],
     "gabarito": 3,
     "comentario": "Nenhuma com defeito: 7/10 × 6/9 = 42/90 = 7/15. Pelo menos uma: 1 − 7/15 = 8/15. A opção C é a probabilidade de nenhuma.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Três alarmes funcionam de forma independente, cada um com probabilidade 0,8 de disparar durante uma invasão. A probabilidade de exatamente dois deles dispararem é",
     "alternativas": [
      "0,128.",
      "0,384.",
      "0,512.",
      "0,640.",
      "0,896."
     ],
     "gabarito": 1,
     "comentario": "C(3, 2) × 0,8² × 0,2 = 3 × 0,64 × 0,2 = 0,384. A opção A esquece as 3 posições possíveis. A opção E é \"pelo menos dois\".",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma pessoa que não sabe a resposta de duas questões de múltipla escolha, com cinco opções cada e uma só correta, marca ambas ao acaso e de forma independente. A probabilidade de acertar pelo menos uma é",
     "alternativas": [
      "4%.",
      "20%.",
      "32%.",
      "36%.",
      "40%."
     ],
     "gabarito": 3,
     "comentario": "Errar as duas: 4/5 × 4/5 = 16/25 = 64%. Acertar pelo menos uma: 36%. Como esta prova não desconta por erro, vale sempre marcar alguma opção.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-14",
   "titulo": "Operações com conjuntos",
   "base": "Edital PC-TO, item 14 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<h3>Símbolos</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Símbolo</th>\n<th>Significado</th>\n<th>Uso</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>∈, ∉</td>\n<td>pertence, não pertence</td>\n<td>elemento com conjunto: 2 ∈ {1, 2}</td>\n</tr>\n<tr>\n<td>⊂, ⊄</td>\n<td>está contido, não está contido</td>\n<td>conjunto com conjunto: {2} ⊂ {1, 2}</td>\n</tr>\n<tr>\n<td>∅</td>\n<td>conjunto vazio</td>\n<td>está contido em todo conjunto</td>\n</tr>\n</tbody></table></div>\n<p>Um conjunto com n elementos tem 2ⁿ <b>subconjuntos</b>, contando o vazio e ele próprio.</p>\n<h3>Operações</h3>\n<p>Com A = {1, 2, 3, 4} e B = {3, 4, 5}:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Operação</th>\n<th>Leitura</th>\n<th>Resultado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A ∪ B</td>\n<td>em A <b>ou</b> em B</td>\n<td>{1, 2, 3, 4, 5}</td>\n</tr>\n<tr>\n<td>A ∩ B</td>\n<td>em A <b>e</b> em B</td>\n<td>{3, 4}</td>\n</tr>\n<tr>\n<td>A − B</td>\n<td>em A e <b>não</b> em B</td>\n<td>{1, 2}</td>\n</tr>\n<tr>\n<td>B − A</td>\n<td>em B e não em A</td>\n<td>{5}</td>\n</tr>\n<tr>\n<td>complementar de A</td>\n<td>no universo e fora de A</td>\n<td>depende do universo</td>\n</tr>\n</tbody></table></div>\n<p>De Morgan vale aqui também: o complementar da união é a interseção dos complementares, e o da interseção é a união dos complementares.</p>\n<h3>Contagem com dois conjuntos</h3>\n<blockquote>\n<h4>Conceito: Inclusão e exclusão</h4>\n<p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</p>\n</blockquote>\n<p>(Figura na apostila em PDF: dois círculos A e B que se cruzam: só A, os dois, só B; fora deles, nenhum)</p>\n<p>Preencha o diagrama <b>de dentro para fora</b>: primeiro a interseção, depois o &quot;só A&quot; e o &quot;só B&quot; (por subtração), por fim quem está fora de tudo.</p>\n<h3>Com três conjuntos</h3>\n<p>n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C).</p>\n<blockquote>\n<h4>Cuidado: &quot;40 falam inglês&quot; não é &quot;40 falam só inglês&quot;</h4>\n<p>O total de um conjunto inclui quem também está nos outros. Só use &quot;apenas&quot; quando o texto disser &quot;apenas&quot;, &quot;só&quot; ou &quot;somente&quot;.</p>\n</blockquote>\n<h3>Mínimo e máximo da interseção</h3>\n<p>Em um grupo de N pessoas:</p>\n<ul>\n<li><b>Máximo</b> de A ∩ B: o menor dos dois conjuntos.</li>\n<li><b>Mínimo</b> de A ∩ B: n(A) + n(B) − N, se der positivo; caso contrário, zero.</li>\n</ul>\n<p>Para &quot;nem A nem B&quot;: é N − n(A ∪ B). O máximo ocorre quando a união é a menor possível (um conjunto dentro do outro).</p>\n<blockquote>\n<h4>Como a banca cobra: Uma questão anulada que ensina</h4>\n<p>Na prova de Agente da PC-PE (edital de 2023), a questão 40 dava 90 casos, 78 com roubo e 63 com assassinato, e pedia o menor número de casos sem roubo nem assassinato. Foi anulada porque nenhuma opção correspondia ao pedido. Faça a conta: a união pode chegar a 90, então o mínimo é 0; o máximo é 90 − 78 = 12.</p>\n</blockquote>",
   "mapa": {
    "t": "Operações com conjuntos",
    "c": [
     {
      "t": "Símbolos"
     },
     {
      "t": "Operações"
     },
     {
      "t": "Contagem com dois conjuntos"
     },
     {
      "t": "Com três conjuntos"
     },
     {
      "t": "Mínimo e máximo da interseção"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Em uma investigação, 90 pessoas foram consideradas suspeitas; 20 delas foram liberadas por terem álibi e as demais ficaram detidas. Cada pessoa detida figura em pelo menos uma de duas listas: a de quem deixou impressões digitais no local, com 41 nomes, e a de quem tinha motivo para o crime, com 35 nomes. O número de pessoas que figuram somente na segunda lista é",
     "alternativas": [
      "35.",
      "33.",
      "31.",
      "27.",
      "29."
     ],
     "gabarito": 4,
     "comentario": "São 70 pessoas detidas, todas em alguma lista. Quem não está na primeira está só na segunda: 70 − 41 = 29. Pela interseção: 41 + 35 − 70 = 6 e 35 − 6 = 29.",
     "fonte": "Cebraspe, PC-PB 2021, questão 9 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De 90 casos em investigação, 78 envolvem roubo e 63 envolvem lesão corporal. O menor número possível de casos que envolvem as duas infrações é",
     "alternativas": [
      "0.",
      "12.",
      "27.",
      "51.",
      "63."
     ],
     "gabarito": 3,
     "comentario": "78 + 63 = 141, e só há 90 casos. O excesso, 141 − 90 = 51, tem de estar nos dois grupos. A opção E é o maior número possível.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De 100 policiais, 50 fizeram o curso A, 40 o curso B e 35 o curso C; 15 fizeram A e B, 12 fizeram A e C, 10 fizeram B e C, e 5 fizeram os três. O número de policiais que não fizeram nenhum dos três cursos é",
     "alternativas": [
      "2.",
      "5.",
      "7.",
      "12.",
      "17."
     ],
     "gabarito": 2,
     "comentario": "União: 50 + 40 + 35 − 15 − 12 − 10 + 5 = 93. Nenhum: 100 − 93 = 7. Esquecer de somar de volta os 5 leva à opção D.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De uma equipe de 5 peritos, pode-se enviar a uma cena de crime qualquer grupo com pelo menos 2 pessoas. O número de grupos possíveis é",
     "alternativas": [
      "10.",
      "20.",
      "25.",
      "26.",
      "31."
     ],
     "gabarito": 3,
     "comentario": "Todos os subconjuntos: 2⁵ = 32. Retire o vazio (1) e os de uma só pessoa (5): 26.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Sejam A = {1, 2, 3, 4, 5, 6} e B = {2, 4, 6, 8, 10}. O conjunto (A − B) ∪ (B − A) é",
     "alternativas": [
      "{1, 3, 5}.",
      "{2, 4, 6}.",
      "{8, 10}.",
      "{1, 3, 5, 8, 10}.",
      "{1, 2, 3, 4, 5, 6, 8, 10}."
     ],
     "gabarito": 3,
     "comentario": "A − B = {1, 3, 5} e B − A = {8, 10}. A união reúne quem está em exatamente um dos conjuntos. B é a interseção, e E é a união de A e B.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-15",
   "titulo": "Raciocínio lógico: problemas aritméticos, geométricos e matriciais",
   "base": "Edital PC-TO, item 15 de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>Este tópico mistura os anteriores com geometria e matrizes. O segredo é montar o problema antes de calcular.</p>\n<h3>Roteiro</h3>\n<ol>\n<li>Sublinhe a pergunta. Muitas opções erradas são resultados intermediários.</li>\n<li>Dê letra ao desconhecido ou faça um desenho.</li>\n<li>Se as alternativas forem números, <b>teste-as</b> no enunciado, começando pela do meio.</li>\n<li>Confira a unidade e se a resposta faz sentido.</li>\n</ol>\n<h3>Geometria plana</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Figura</th>\n<th>Área</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>retângulo</td>\n<td>base × altura</td>\n</tr>\n<tr>\n<td>quadrado</td>\n<td>lado²</td>\n</tr>\n<tr>\n<td>triângulo</td>\n<td>(base × altura)/2</td>\n</tr>\n<tr>\n<td>triângulo equilátero</td>\n<td>(lado² × √3)/4</td>\n</tr>\n<tr>\n<td>trapézio</td>\n<td>((base maior + base menor) × altura)/2</td>\n</tr>\n<tr>\n<td>losango</td>\n<td>(diagonal maior × diagonal menor)/2</td>\n</tr>\n<tr>\n<td>círculo</td>\n<td>π × raio²</td>\n</tr>\n</tbody></table></div>\n<p>O comprimento da circunferência é 2 × π × raio.</p>\n<ul>\n<li><b>Ângulos:</b> no triângulo, somam 180°. Em um polígono convexo de n lados, (n − 2) × 180°.</li>\n<li><b>Pitágoras:</b> no triângulo retângulo, hipotenusa² = cateto² + cateto². Decore os trios 3-4-5, 5-12-13 e 8-15-17, e seus múltiplos, como 6-8-10.</li>\n<li><b>Semelhança:</b> em triângulos com os mesmos ângulos, os lados são proporcionais. Se o comprimento é multiplicado por k, a área é multiplicada por k² e o volume por k³.</li>\n</ul>\n<h3>Geometria espacial</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Sólido</th>\n<th>Volume</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>paralelepípedo</td>\n<td>comprimento × largura × altura</td>\n</tr>\n<tr>\n<td>cubo</td>\n<td>aresta³</td>\n</tr>\n<tr>\n<td>prisma e cilindro</td>\n<td>área da base × altura</td>\n</tr>\n<tr>\n<td>pirâmide e cone</td>\n<td>(área da base × altura)/3</td>\n</tr>\n<tr>\n<td>esfera</td>\n<td>(4 × π × raio³)/3</td>\n</tr>\n</tbody></table></div>\n<h3>Matrizes</h3>\n<p>Matriz m × n tem m <b>linhas</b> e n <b>colunas</b>. O elemento a_ij está na linha i e na coluna j. Quando a matriz vem por uma lei, como a_ij = i + 2j, substitua linha e coluna.</p>\n<ul>\n<li><b>Soma:</b> só entre matrizes de mesmo tamanho, posição com posição.</li>\n<li><b>Multiplicação por número:</b> multiplica todos os elementos.</li>\n<li><b>Transposta:</b> linhas viram colunas.</li>\n<li><b>Produto A × B:</b> só existe se o número de <b>colunas de A</b> for igual ao de <b>linhas de B</b>. (m × <b>n</b>) por (<b>n</b> × p) resulta em m × p. Cada elemento é a linha de A vezes a coluna de B, somando os produtos.</li>\n<li>Em geral, A × B ≠ B × A. A <b>identidade</b> tem 1 na diagonal principal e 0 no resto, e não altera a matriz multiplicada.</li>\n</ul>\n<blockquote>\n<h4>Exemplo: Produto linha por coluna</h4>\n<p>Linha (2 3) vezes coluna (4 5): 2 × 4 + 3 × 5 = 23.</p>\n</blockquote>\n<h3>Determinantes</h3>\n<ul>\n<li><b>2 × 2:</b> produto da diagonal principal menos o da secundária. Com linhas (a b) e (c d): ad − bc.</li>\n<li><b>3 × 3 (Sarrus):</b> repita as duas primeiras colunas à direita; some os três produtos das diagonais que descem e subtraia os três das que sobem.</li>\n<li>O determinante é <b>zero</b> se houver linha ou coluna nula, duas linhas (ou colunas) iguais ou proporcionais. Trocar duas linhas de lugar troca o sinal.</li>\n<li>A matriz só tem <b>inversa</b> se o determinante for diferente de zero.</li>\n<li>Multiplicar por k uma matriz de ordem n multiplica o determinante por kⁿ.</li>\n</ul>",
   "mapa": {
    "t": "Raciocínio lógico: problemas aritméticos, geométricos e matriciais",
    "c": [
     {
      "t": "Roteiro"
     },
     {
      "t": "Geometria plana"
     },
     {
      "t": "Geometria espacial"
     },
     {
      "t": "Matrizes"
     },
     {
      "t": "Determinantes"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Uma escada de 13 m está apoiada no topo de um muro vertical, com a base a 5 m do pé do muro, em terreno plano. A altura do muro é de",
     "alternativas": [
      "8 m.",
      "9 m.",
      "10 m.",
      "11 m.",
      "12 m."
     ],
     "gabarito": 4,
     "comentario": "A escada é a hipotenusa: 13² = 5² + h², h² = 169 − 25 = 144 e h = 12 m. É o trio 5-12-13.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A polícia isolou a região entre duas circunferências de mesmo centro, com raios de 20 m e 30 m. A área dessa região é de",
     "alternativas": [
      "10π m².",
      "100π m².",
      "500π m².",
      "900π m².",
      "1.300π m²."
     ],
     "gabarito": 2,
     "comentario": "Área do círculo maior menos a do menor: 900π − 400π = 500π m². Quem subtrai primeiro os raios, (30 − 20)², marca B.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No mesmo instante, uma pessoa de 1,80 m projeta sombra de 1,20 m e um prédio projeta sombra de 14 m, em terreno plano. A altura do prédio é de",
     "alternativas": [
      "9,3 m.",
      "14,6 m.",
      "16,8 m.",
      "18 m.",
      "21 m."
     ],
     "gabarito": 4,
     "comentario": "Os triângulos são semelhantes: 1,80/1,20 = h/14. Então h = 1,5 × 14 = 21 m.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um tanque cilíndrico tem 1 m de raio e 2 m de altura. Usando-se π = 3,14, a capacidade do tanque é de",
     "alternativas": [
      "6.280 L.",
      "12.560 L.",
      "31.400 L.",
      "62.800 L.",
      "628.000 L."
     ],
     "gabarito": 0,
     "comentario": "Volume: 3,14 × 1² × 2 = 6,28 m³ = 6.280 L.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Quatro equipes, A, B, C e D, fazem plantão de um dia cada, sempre nessa ordem e sem interrupção. Se a equipe A fez o plantão do 1º dia, o plantão do 90º dia caberá à equipe",
     "alternativas": [
      "A.",
      "B.",
      "C.",
      "D.",
      "A ou D, a depender do mês."
     ],
     "gabarito": 1,
     "comentario": "O ciclo tem 4 dias. 90 = 4 × 22 + 2, resto 2, que corresponde à segunda equipe, B.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Dos 30 agentes de um distrito policial, 6 têm mais de 5 anos de serviço, 12 têm entre 2 e 10 anos e 16 têm menos de 2 anos. A quantidade de agentes com mais de 10 anos de serviço é",
     "alternativas": [
      "2.",
      "4.",
      "6.",
      "8.",
      "10."
     ],
     "gabarito": 0,
     "comentario": "As faixas \"menos de 2\", \"entre 2 e 10\" e \"mais de 10\" cobrem todos sem se sobrepor: 30 − 16 − 12 = 2. O dado \"mais de 5 anos\" se sobrepõe às outras faixas e não é necessário.",
     "fonte": "Cebraspe, PM-TO 2020, caderno 573, questão 58 (enunciado reescrito; gabarito calculado pelo Aprovadex)",
     "banca": "Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A matriz Q, com linhas (2 3) e (1 4), indica quantas pistolas e quantos coletes, nessa ordem, foram pedidos pelas unidades 1 e 2. A matriz P, com linhas (5 0) e (2 6), indica, na primeira linha, os pontos de prioridade da pistola em dois critérios e, na segunda linha, os do colete nos mesmos critérios. O elemento da segunda linha e segunda coluna de Q × P é",
     "alternativas": [
      "13.",
      "16.",
      "18.",
      "24.",
      "27."
     ],
     "gabarito": 3,
     "comentario": "Segunda linha de Q, (1 4), pela segunda coluna de P, (0 6): 1 × 0 + 4 × 6 = 24. A matriz completa tem linhas (16 18) e (13 24).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O determinante da matriz de linhas (1 2 0), (3 1 4) e (2 0 1) é igual a",
     "alternativas": [
      "−21.",
      "−5.",
      "5.",
      "11.",
      "21."
     ],
     "gabarito": 3,
     "comentario": "Sarrus. Diagonais que descem: 1 × 1 × 1 + 2 × 4 × 2 + 0 × 3 × 0 = 1 + 16 + 0 = 17. Diagonais que sobem: 0 × 1 × 2 + 1 × 4 × 0 + 2 × 3 × 1 = 0 + 0 + 6 = 6. Determinante: 17 − 6 = 11.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma matriz quadrada de ordem 3, cada elemento é dado por a_ij = 2i − j. A soma dos elementos da diagonal principal é",
     "alternativas": [
      "6.",
      "9.",
      "12.",
      "15.",
      "18."
     ],
     "gabarito": 0,
     "comentario": "Na diagonal, i = j, e a_ij = 2i − i = i. Soma: 1 + 2 + 3 = 6.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-matematica-simulado",
   "titulo": "Simulado de Matemática e Raciocínio Lógico",
   "base": "Edital PC-TO, todos os itens de Matemática e Raciocínio Lógico",
   "status": "pronto",
   "resumo": "<p>São 10 questões que misturam os assuntos da matéria. Faça depois de estudar todos os tópicos, sem consulta, e revise a teoria do que errar.</p>",
   "mapa": {
    "t": "Simulado",
    "c": [
     {
      "t": "Conjuntos numéricos: inteiros, racionais e reais"
     },
     {
      "t": "Sistema legal de medidas"
     },
     {
      "t": "Razões, proporções, divisão proporcional, regra de três e porcentagem"
     },
     {
      "t": "Equações e inequações de 1º e de 2º graus"
     },
     {
      "t": "Sistemas lineares"
     },
     {
      "t": "Funções e gráficos"
     },
     {
      "t": "Princípios de contagem"
     },
     {
      "t": "Progressões aritméticas e geométricas"
     },
     {
      "t": "Compreensão de estruturas lógicas"
     },
     {
      "t": "Lógica de argumentação: analogias, inferências, deduções e conclusões"
     },
     {
      "t": "Lógica sentencial (ou proposicional)"
     },
     {
      "t": "Lógica de primeira ordem"
     },
     {
      "t": "Princípios de contagem e probabilidade"
     },
     {
      "t": "Operações com conjuntos"
     },
     {
      "t": "Raciocínio lógico: problemas aritméticos, geométricos e matriciais"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Se 6 peritos analisam 90 laudos em 5 dias, trabalhando 8 horas por dia, então 4 peritos, com a mesma produtividade e trabalhando 6 horas por dia, analisarão 54 laudos em",
     "alternativas": [
      "2 dias.",
      "3 dias.",
      "4 dias.",
      "5 dias.",
      "6 dias."
     ],
     "gabarito": 4,
     "comentario": "(6 × 8 × 5)/90 = (4 × 6 × d)/54. O lado esquerdo é 240/90 = 8/3. Então 24d = 54 × 8/3 = 144 e d = 6.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A proposição \"Se o réu confessou, então a pena foi reduzida\" é equivalente a",
     "alternativas": [
      "Se o réu não confessou, então a pena não foi reduzida.",
      "Se a pena foi reduzida, então o réu confessou.",
      "Se a pena não foi reduzida, então o réu não confessou.",
      "O réu confessou e a pena não foi reduzida.",
      "O réu confessou ou a pena foi reduzida."
     ],
     "gabarito": 2,
     "comentario": "Contrapositiva: inverte e nega. A é a contrária, B é a recíproca, D é a negação, e E deveria começar com \"não confessou\".",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A negação de \"Nenhum preso fugiu ou a porta estava trancada\" é",
     "alternativas": [
      "Algum preso fugiu e a porta não estava trancada.",
      "Algum preso fugiu ou a porta não estava trancada.",
      "Todos os presos fugiram e a porta não estava trancada.",
      "Nenhum preso fugiu e a porta estava trancada.",
      "Se algum preso fugiu, a porta estava trancada."
     ],
     "gabarito": 0,
     "comentario": "De Morgan troca \"ou\" por \"e\" e nega as partes. A negação de \"nenhum preso fugiu\" é \"algum preso fugiu\", e não \"todos fugiram\". A opção E equivale à frase original.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um grupo tem 5 investigadores e 3 escrivães. O número de equipes formadas por 2 investigadores e 1 escrivão é",
     "alternativas": [
      "13.",
      "15.",
      "30.",
      "56.",
      "60."
     ],
     "gabarito": 2,
     "comentario": "C(5, 2) × C(3, 1) = 10 × 3 = 30. A ordem não importa. Usar 5 × 4 leva a 60.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A receita de um evento, em reais, é R(x) = x × (80 − 2x), em que x é o preço do ingresso. O preço que torna a receita máxima é",
     "alternativas": [
      "R$ 10.",
      "R$ 20.",
      "R$ 40.",
      "R$ 80.",
      "R$ 800."
     ],
     "gabarito": 1,
     "comentario": "As raízes são 0 e 40, e o vértice fica no meio: 20. A receita máxima, R$ 800, está na opção E e não é o que se pede.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um terreno retangular com 60 m de comprimento teve sua área aumentada em 50% depois que apenas a largura cresceu 10 m. A área original do terreno era de",
     "alternativas": [
      "1.200 m².",
      "1.500 m².",
      "1.800 m².",
      "2.400 m².",
      "3.000 m²."
     ],
     "gabarito": 0,
     "comentario": "Com o comprimento fixo, a largura também cresceu 50%. Se 10 m são 50% dela, a largura era 20 m. Área: 60 × 20 = 1.200 m².",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma PA, o terceiro termo é 14 e o oitavo termo é 34. O primeiro termo é",
     "alternativas": [
      "2.",
      "4.",
      "6.",
      "8.",
      "10."
     ],
     "gabarito": 2,
     "comentario": "Do 3º ao 8º há 5 passos: (34 − 14)/5 = 4. Primeiro termo: 14 − 2 × 4 = 6. A opção B é a razão.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Dos 60 servidores de um órgão, 38 falam inglês, 25 falam espanhol e 9 não falam nenhum dos dois idiomas. O número de servidores que falam apenas um desses idiomas é",
     "alternativas": [
      "9.",
      "12.",
      "26.",
      "38.",
      "39."
     ],
     "gabarito": 4,
     "comentario": "Falam pelo menos um: 51. Falam os dois: 38 + 25 − 51 = 12. Apenas um: 51 − 12 = 39.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um cofre tem senha de três algarismos distintos. Uma pessoa sabe que o primeiro é 7 e que o último é par, mas não lembra os demais. Escolhendo ao acaso uma senha compatível com o que sabe, a probabilidade de acertar é",
     "alternativas": [
      "1/50.",
      "1/45.",
      "1/40.",
      "1/36.",
      "1/8."
     ],
     "gabarito": 2,
     "comentario": "Último algarismo: 0, 2, 4, 6 ou 8, 5 opções (o 7 é ímpar e não atrapalha). O do meio: 10 menos os 2 já usados, 8 opções. São 40 senhas e a chance é 1/40.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Três caixas, uma azul, uma verde e uma preta, guardam, cada uma, um único objeto: uma arma, um celular ou um documento. Sabe-se que a arma não está na azul; o celular está na verde ou na preta; e o documento não está na preta. É correto afirmar que",
     "alternativas": [
      "a arma está na verde.",
      "o celular está na preta.",
      "o documento está na azul.",
      "o documento está na verde.",
      "a arma está na preta."
     ],
     "gabarito": 2,
     "comentario": "Na azul não está a arma nem o celular; só pode ser o documento. A arma e o celular dividem a verde e a preta, sem que se saiba qual fica em qual, e por isso A, B e E não podem ser afirmadas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  }
 ]
});
