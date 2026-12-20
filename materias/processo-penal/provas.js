// Processo Penal: Provas
TOPICO("pp-provas", {
  status: "pronto",
  base: "CF, art. 5º, XI, XII e LVI; CPP, arts. 155 a 250; Lei 9.296/1996",
  doutrina: "REIS, Alexandre Cebrian Araújo; GONÇALVES, Victor Eduardo Rios. Direito processual penal esquematizado. Coord. Pedro Lenza. 15. ed. 2026.",
  atualizacao: "Inclui o Tema 977 do STF (acesso a dados de celular, 2025), o HC 208.240 (busca pessoal, 2024) e a nova redação do Tema 1.041 (correspondência, 2023).",
  resumo: `
<p><b>Roteiro:</b> 1. Noções gerais e sistemas de apreciação · 2. Ônus da prova · 3. Provas ilícitas · 4. Cadeia de custódia e perícia · 5. Interrogatório e confissão · 6. Ofendido e testemunhas · 7. Reconhecimento, acareação, documentos e indícios · 8. Busca e apreensão · 9. Dados, correspondência e interceptação.</p>

<h3>1. Noções gerais</h3>
<p>Prova é tudo aquilo que serve para formar a convicção do juiz sobre os fatos. Distingue-se de <b>elemento informativo</b>, que é o dado colhido na investigação, sem contraditório.</p>
<blockquote>Art. 155 do CPP: o juiz forma sua convicção pela livre apreciação da prova produzida em contraditório judicial, não podendo fundamentar a decisão <b>exclusivamente</b> nos elementos informativos da investigação, ressalvadas as provas <b>cautelares, não repetíveis e antecipadas</b>.</blockquote>
<div class="tabela scroll"><table>
<tr><th>Sistema de apreciação</th><th>Como funciona</th><th>Onde aparece</th></tr>
<tr><td>Prova tarifada (legal)</td><td>A lei fixa o valor de cada prova</td><td>Resquício: estado das pessoas se prova como na lei civil (art. 155, parágrafo único); exame de corpo de delito (art. 158)</td></tr>
<tr><td>Íntima convicção</td><td>O julgador decide sem fundamentar</td><td>Jurados no Tribunal do Júri</td></tr>
<tr><td>Livre convencimento motivado (persuasão racional)</td><td>O juiz aprecia livremente, mas fundamenta</td><td>Regra geral (CF, art. 93, IX; CPP, art. 155)</td></tr>
</table></div>
<div class="ex"><b>Exemplo:</b> uma condenação apoiada apenas no depoimento da vítima prestado na delegacia, sem nenhuma confirmação em juízo, viola o art. 155. Já um laudo de exame de local feito logo após o crime (prova não repetível) pode ser usado, porque o contraditório sobre ele é diferido.</div>
<div class="tabela scroll"><table>
<tr><th>Cautelar</th><th>Não repetível</th><th>Antecipada</th></tr>
<tr><td>Risco de perecimento; contraditório diferido (ex.: interceptação telefônica)</td><td>Não pode ser refeita (ex.: perícia em lesão que desaparece)</td><td>Produzida antes do momento próprio, com contraditório real perante o juiz (ex.: oitiva de testemunha muito idosa ou doente, art. 225)</td></tr>
</table></div>

<h3>2. Ônus da prova</h3>
<p>A prova da alegação incumbe a quem a fizer (art. 156). Na prática, a acusação deve provar autoria, materialidade, dolo ou culpa; a defesa que alega uma excludente deve trazer elementos dela, mas a <b>dúvida razoável</b> favorece o réu (art. 386, VI e VII).</p>
<p>O juiz pode determinar diligências para dirimir dúvida sobre ponto relevante (art. 156, II). Essa atuação é <b>supletiva</b>: depois do art. 3º-A e do julgamento das ADIs sobre o pacote anticrime, o juiz não pode substituir a atuação probatória da acusação.</p>

<h3>3. Provas ilícitas</h3>
<blockquote>CF, art. 5º, LVI: são inadmissíveis, no processo, as provas obtidas por meios ilícitos. CPP, art. 157: devem ser desentranhadas as provas ilícitas, assim entendidas as obtidas em violação a normas constitucionais ou legais.</blockquote>
<div class="tabela scroll"><table>
<tr><th>Situação</th><th>Regra</th></tr>
<tr><td>Prova ilícita (por derivação)</td><td>Teoria dos frutos da árvore envenenada: as derivadas também são inadmissíveis (art. 157, §1º)</td></tr>
<tr><td>Ausência de nexo causal</td><td>Se a prova não decorre da ilícita, é válida</td></tr>
<tr><td>Fonte independente</td><td>A prova também foi obtida por outro caminho lícito e autônomo</td></tr>
<tr><td>Descoberta inevitável</td><td>Seguindo os trâmites típicos da investigação, a prova seria alcançada de qualquer forma (o §2º do art. 157 chama isso de "fonte independente")</td></tr>
<tr><td>Prova ilícita em favor do réu</td><td>Admitida pela doutrina e pela jurisprudência, pela proporcionalidade, para evitar a condenação de um inocente</td></tr>
</table></div>
<p>Preclusa a decisão de desentranhamento, a prova ilícita será inutilizada por decisão judicial, facultado às partes acompanhar o incidente (art. 157, §3º).</p>
<div class="alerta"><b>Atenção para a prova:</b> o §5º do art. 157 (o juiz que conhecer prova inadmissível não poderá proferir a sentença) foi incluído pelo pacote anticrime, mas foi <b>declarado inconstitucional</b> pelo STF nas ADIs 6.298, 6.299, 6.300 e 6.305. Afirmar que ele está em vigor é erro.</div>
<div class="ex"><b>Exemplo:</b> a polícia tortura o preso, que revela onde escondeu a arma do crime. A confissão é ilícita e a arma é prova derivada. Se, porém, já havia mandado de busca em curso naquele imóvel, expedido por outros motivos, a arma seria achada de qualquer modo: aplica-se a descoberta inevitável.</div>

<h3>4. Cadeia de custódia e prova pericial</h3>
<p>Cadeia de custódia é o conjunto de procedimentos que documenta a história cronológica do vestígio, desde o reconhecimento até o descarte (arts. 158-A a 158-F, incluídos pela Lei 13.964/2019). Serve para garantir que o objeto analisado é o mesmo que foi recolhido, sem alteração.</p>
<p><b>Etapas (art. 158-B):</b> reconhecimento, isolamento, fixação, coleta, acondicionamento, transporte, recebimento, processamento, armazenamento e descarte.</p>
<div class="dica">Para decorar as dez etapas, pense no caminho físico do vestígio: alguém o <b>reconhece</b>, <b>isola</b> o local, <b>fixa</b> (descreve e fotografa), <b>coleta</b>, <b>acondiciona</b>, <b>transporta</b>, a central <b>recebe</b>, o perito <b>processa</b>, guarda-se (<b>armazenamento</b>) e por fim <b>descarta</b>.</div>
<p>Quanto à quebra da cadeia, prevalece no STJ que ela não gera nulidade automática: a irregularidade deve ser sopesada pelo juiz com os demais elementos para aferir a confiabilidade da prova.</p>
<h4>Exame de corpo de delito</h4>
<ul>
<li>Quando a infração deixar vestígios, é <b>indispensável</b> o exame de corpo de delito, direto ou indireto, não podendo supri-lo a confissão (art. 158).</li>
<li>Se os vestígios desaparecerem, a prova testemunhal pode suprir a falta (art. 167).</li>
<li>Tem prioridade o exame quando o crime envolver violência doméstica e familiar contra a mulher ou violência contra criança, adolescente, idoso ou pessoa com deficiência (art. 158, parágrafo único).</li>
<li>Perícia: feita por <b>um perito oficial</b> com diploma de curso superior; na falta, por <b>duas pessoas idôneas</b> com diploma superior, preferencialmente na área (art. 159 e §1º).</li>
<li>As partes podem formular quesitos e indicar assistente técnico, que atua após a admissão pelo juiz e a conclusão dos exames (art. 159, §§3º e 4º).</li>
<li>O juiz não fica adstrito ao laudo, podendo aceitá-lo ou rejeitá-lo, no todo ou em parte (art. 182).</li>
</ul>

<h3>5. Interrogatório e confissão</h3>
<p>O interrogatório é meio de prova e, sobretudo, <b>meio de defesa</b>. Características:</p>
<ul>
<li>Obrigatória a presença de defensor; o réu tem direito a entrevista reservada com ele antes do ato (art. 185, caput e §5º).</li>
<li>Direito ao silêncio, que não importa confissão nem pode ser interpretado em prejuízo da defesa (art. 186, parágrafo único).</li>
<li>Dividido em duas partes: sobre a pessoa do acusado e sobre os fatos (art. 187).</li>
<li>Ao final, o juiz pergunta às partes se restou algum fato a esclarecer (art. 188).</li>
<li>Videoconferência é <b>excepcional</b> e exige decisão fundamentada (art. 185, §2º): risco à segurança pública (fuga ou organização criminosa), dificuldade de comparecimento por doença, evitar influência sobre testemunha ou vítima, ou grave questão de ordem pública.</li>
<li>No procedimento comum, o interrogatório é o <b>último ato</b> da instrução (art. 400).</li>
</ul>
<div class="alerta"><b>Atenção para a prova:</b> no HC 127.900 (2016), o Plenário do STF decidiu que o interrogatório ao final da instrução (art. 400) se aplica também aos procedimentos regidos por lei especial, como o da Lei de Drogas, o eleitoral e o militar, para as instruções não encerradas até a publicação da ata daquele julgamento.</div>
<h4>Confissão</h4>
<p>Tem valor relativo e deve ser confrontada com as demais provas (art. 197). É <b>divisível e retratável</b>, sem prejuízo do livre convencimento do juiz (art. 200). O silêncio não importa confissão.</p>
<div class="ex"><b>Exemplo:</b> o réu confessa na delegacia e se retrata em juízo. O juiz pode condenar se a confissão extrajudicial estiver corroborada por outras provas produzidas em contraditório; sozinha, ela não basta (art. 155).</div>

<h3>6. Ofendido e testemunhas</h3>
<p>O <b>ofendido</b> não presta compromisso e não comete falso testemunho; se não comparecer sem motivo justo, pode ser conduzido (art. 201, §1º). Deve ser comunicado dos atos relativos ao ingresso e à saída do acusado da prisão, das audiências e da sentença (art. 201, §2º).</p>
<h4>Testemunhas</h4>
<div class="tabela scroll"><table>
<tr><th>Categoria</th><th>Regra</th></tr>
<tr><td>Regra geral</td><td>Toda pessoa pode ser testemunha (art. 202) e presta compromisso de dizer a verdade (art. 203)</td></tr>
<tr><td>Podem recusar-se a depor (art. 206)</td><td>Ascendente, descendente, afim em linha reta, cônjuge (ainda que separado), irmão, pai, mãe ou filho adotivo do acusado, salvo se não for possível obter a prova de outro modo</td></tr>
<tr><td>Proibidas de depor (art. 207)</td><td>Quem deve guardar segredo em razão de função, ministério, ofício ou profissão, salvo se, desobrigadas pela parte interessada, quiserem depor</td></tr>
<tr><td>Sem compromisso, ouvidas como informantes (art. 208)</td><td>Doentes e deficientes mentais, menores de 14 anos e as pessoas do art. 206</td></tr>
</table></div>
<ul>
<li><b>Art. 212:</b> as perguntas são formuladas pelas partes <b>diretamente</b> à testemunha (sistema de inquirição direta, ou <i>cross examination</i>); o juiz pode complementar sobre pontos não esclarecidos.</li>
<li><b>Art. 217:</b> se a presença do réu puder causar humilhação, temor ou constrangimento à testemunha ou ao ofendido, a inquirição é feita por videoconferência ou, não sendo possível, com a retirada do réu, mantido o defensor.</li>
<li><b>Lei 14.245/2021:</b> nas audiências (art. 400-A) e no plenário do júri (art. 474-A), as partes e demais sujeitos devem respeitar a dignidade da vítima, sendo vedadas manifestações sobre circunstâncias alheias aos fatos e o uso de linguagem, informações ou material que ofendam a dignidade da vítima ou de testemunhas.</li>
</ul>
<div class="tabela scroll"><table>
<tr><th>Procedimento</th><th>Número máximo de testemunhas por parte</th></tr>
<tr><td>Comum ordinário</td><td>8 (art. 401)</td></tr>
<tr><td>Comum sumário</td><td>5 (art. 532)</td></tr>
<tr><td>Júri, primeira fase</td><td>8 (art. 406, §2º)</td></tr>
<tr><td>Júri, plenário</td><td>5 (art. 422)</td></tr>
</table></div>
<p>Nesse número não se computam as que não prestam compromisso e as referidas (art. 401, §1º).</p>

<h3>7. Reconhecimento, acareação, documentos e indícios</h3>
<h4>Reconhecimento de pessoas (art. 226)</h4>
<ol>
<li>Quem vai reconhecer descreve antes a pessoa a ser reconhecida.</li>
<li>A pessoa é colocada, se possível, ao lado de outras com qualquer semelhança.</li>
<li>Quem reconhece aponta o suspeito.</li>
<li>Lavra-se auto pormenorizado, subscrito pela autoridade, pelo reconhecedor e por duas testemunhas presenciais.</li>
</ol>
<div class="alerta"><b>Atenção para a prova:</b> o STJ (HC 598.886, 2020) e o STF (RHC 206.846, 2022) firmaram que o art. 226 não é mera recomendação. O procedimento é garantia mínima de quem é suspeito; reconhecimento feito sem essas formalidades, inclusive o fotográfico, não pode, sozinho, fundamentar a condenação, ainda que confirmado em juízo.</div>
<div class="ex"><b>Exemplo:</b> a vítima de roubo recebe no WhatsApp a foto de um único suspeito e diz "é ele". Sem descrição prévia e sem alinhamento com outras pessoas, esse reconhecimento não serve para condenar; a acusação precisa de outras provas independentes.</div>
<p><b>Acareação</b> (art. 229): confronto entre pessoas cujas declarações divergem sobre fatos relevantes. Pode ocorrer entre acusados, testemunhas, ofendidos e entre uns e outros.</p>
<p><b>Documentos:</b> podem ser juntados em qualquer fase do processo (art. 231), salvo exceção legal. No plenário do júri, não se lê nem se exibe documento que não tenha sido juntado com antecedência mínima de <b>3 dias úteis</b>, com ciência à outra parte (art. 479).</p>
<p><b>Indícios</b> (art. 239): circunstância conhecida e provada que, por indução, autoriza concluir pela existência de outra. Podem fundamentar condenação quando várias, coerentes e convergentes.</p>

<h3>8. Busca e apreensão</h3>
<div class="tabela scroll"><table>
<tr><th></th><th>Busca domiciliar</th><th>Busca pessoal</th></tr>
<tr><td>Requisito</td><td>Fundadas razões (art. 240, §1º)</td><td>Fundada suspeita (art. 240, §2º)</td></tr>
<tr><td>Mandado</td><td>Exige ordem judicial, salvo flagrante, desastre ou socorro (CF, art. 5º, XI)</td><td>Dispensado em caso de prisão, fundada suspeita de posse de arma proibida ou objetos que constituam corpo de delito, ou no curso de busca domiciliar (art. 244)</td></tr>
<tr><td>Horário</td><td>Por ordem judicial, só durante o dia; em flagrante, a qualquer hora</td><td>Qualquer hora</td></tr>
</table></div>
<ul>
<li><b>RE 603.616 (Tema 280 do STF):</b> a entrada forçada em domicílio sem mandado só é lícita, mesmo em período noturno, quando amparada em <b>fundadas razões</b>, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito, sob pena de responsabilidade e de nulidade dos atos praticados.</li>
<li><b>STJ, HC 598.051 (2021):</b> o consentimento do morador para o ingresso deve ser voluntário e livre de coação, cabendo ao Estado prová-lo, por registro escrito e, sempre que possível, gravação audiovisual.</li>
<li><b>STF, HC 208.240 (2024):</b> a busca pessoal sem mandado deve se basear em elementos indiciários objetivos; não é lícita quando fundada em raça, sexo, orientação sexual, cor da pele ou aparência física.</li>
<li>A busca em mulher é feita por outra mulher, se não importar retardamento ou prejuízo da diligência (art. 249).</li>
<li>Em escritório de advocacia, exige-se decisão motivada, mandado específico e pormenorizado, e acompanhamento por representante da OAB (Lei 8.906/1994, art. 7º, II e §6º).</li>
</ul>
<div class="ex"><b>Exemplo:</b> policiais recebem denúncia anônima de que há droga em uma casa e entram sem mandado, sem nenhuma diligência prévia. Nada justifica objetivamente o flagrante antes do ingresso: as provas obtidas são ilícitas, ainda que a droga tenha sido encontrada. O que vale são as razões existentes <b>antes</b> da entrada, não o resultado.</div>

<h3>9. Dados, correspondência e interceptação</h3>
<h4>Celular apreendido (Tema 977 do STF, ARE 1.042.075, 2025)</h4>
<ul>
<li>A mera apreensão do aparelho não depende de ordem judicial.</li>
<li>Encontro fortuito de celular: o acesso aos dados para esclarecer a autoria ou identificar o dono não depende de consentimento nem de ordem judicial, justificando-se depois.</li>
<li>Celular apreendido em prisão em flagrante: o acesso aos dados depende de <b>consentimento expresso e livre</b> do titular ou de <b>decisão judicial</b> prévia e fundamentada.</li>
<li>A polícia pode adotar providências para preservar os dados antes da autorização judicial.</li>
<li>As teses têm efeitos prospectivos.</li>
</ul>
<h4>Correspondência (Tema 1.041 do STF, redação de 2023)</h4>
<p>Sem autorização judicial ou fora das hipóteses legais, é ilícita a prova obtida pela abertura de carta, telegrama, pacote ou meio análogo, salvo em estabelecimento penitenciário, havendo fundados indícios de atividade ilícita. Para encomendas postadas nos Correios, a abertura só é lícita com fundados indícios de atividade ilícita, formalizando-se as providências.</p>
<h4>Interceptação telefônica (Lei 9.296/1996)</h4>
<div class="tabela scroll"><table>
<tr><th>Figura</th><th>O que é</th><th>Regime</th></tr>
<tr><td>Interceptação</td><td>Terceiro capta a conversa sem conhecimento de nenhum dos interlocutores</td><td>Exige ordem judicial (Lei 9.296)</td></tr>
<tr><td>Escuta</td><td>Terceiro capta com o conhecimento de um dos interlocutores</td><td>Há divergência doutrinária; parte da doutrina a submete ao regime da Lei 9.296</td></tr>
<tr><td>Gravação clandestina</td><td>Um dos próprios interlocutores grava, sem o outro saber</td><td>Em regra lícita; o STF fixou que é lícita a gravação ambiental feita por um dos interlocutores sem o conhecimento do outro (Tema 237)</td></tr>
</table></div>
<p><b>Não se admite</b> a interceptação quando (art. 2º): não houver indícios razoáveis de autoria ou participação; a prova puder ser feita por outros meios; o fato for punido, no máximo, com <b>detenção</b>.</p>
<ul>
<li>Pode ser requerida pela autoridade policial (na investigação) ou pelo MP (na investigação e na instrução) (art. 3º).</li>
<li>Prazo de <b>15 dias</b>, renovável por igual período, comprovada a indispensabilidade (art. 5º); a jurisprudência admite renovações sucessivas, desde que fundamentadas.</li>
<li>Corre em autos apartados, sob segredo de justiça (art. 8º).</li>
<li>Captação ambiental (art. 8º-A, Lei 13.964/2019): depende de ordem judicial, para crimes com pena máxima superior a 4 anos ou conexos, quando a prova não puder ser feita por outros meios; prazo de 15 dias, renovável. A captação feita por um dos interlocutores sem conhecimento da polícia ou do MP pode ser usada em matéria de defesa, demonstrada a integridade da gravação (§4º).</li>
</ul>
<div class="ex"><b>Exemplo (serendipidade):</b> interceptação autorizada para apurar tráfico revela, por acaso, um homicídio planejado pelo mesmo grupo. O encontro fortuito de provas é admitido pela jurisprudência, ainda que o novo crime seja punido com detenção, desde que a interceptação original tenha sido legítima.</div>
<div class="dica"><b>Prova emprestada:</b> é a prova produzida em um processo e trasladada para outro. É admitida, desde que se assegure o contraditório no processo de destino.</div>
`,
  mapa: {
    t: "Provas",
    c: [
      { t: "Art. 155", c: [{ t: "Livre convencimento motivado" }, { t: "Não só elementos do inquérito" }, { t: "Exceção: cautelares, não repetíveis, antecipadas" }] },
      { t: "Ilícitas (art. 157)", c: [{ t: "Derivadas: frutos da árvore envenenada" }, { t: "Fonte independente; descoberta inevitável" }, { t: "§5º inconstitucional" }] },
      { t: "Cadeia de custódia", c: [{ t: "10 etapas (art. 158-B)" }, { t: "Corpo de delito indispensável (art. 158)" }, { t: "1 perito oficial ou 2 não oficiais" }] },
      { t: "Interrogatório", c: [{ t: "Meio de defesa; silêncio" }, { t: "Último ato (art. 400; HC 127.900)" }, { t: "Videoconferência excepcional" }] },
      { t: "Testemunhas", c: [{ t: "Art. 206 recusa; art. 207 proibição" }, { t: "Art. 212 perguntas diretas" }, { t: "Lei 14.245: dignidade da vítima" }] },
      { t: "Reconhecimento", c: [{ t: "Art. 226 obrigatório" }, { t: "HC 598.886; RHC 206.846" }] },
      { t: "Busca", c: [{ t: "Domiciliar: fundadas razões (Tema 280)" }, { t: "Pessoal: fundada suspeita (HC 208.240)" }] },
      { t: "Dados", c: [{ t: "Celular: Tema 977" }, { t: "Interceptação: 15 + 15 dias; não p/ detenção" }, { t: "Gravação por interlocutor: lícita" }] }
    ]
  }
});
