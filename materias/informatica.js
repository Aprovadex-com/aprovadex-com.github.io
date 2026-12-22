// Noções de Informática
// Matéria criada aqui, com sete tópicos prontos, questões no estilo das bancas e flashcards. Texto próprio do Aprovadex.
(function () {
  const M = (window.MATERIAS = window.MATERIAS || []);
  if (M.some(x => x.id === "informatica")) return;
  const ce = (enunciado, gabarito, dif, comentario) => ({ tipo: "ce", enunciado, gabarito, dif, comentario, fonte: "Questão autoral do Aprovadex · estilo Cebraspe" });
  const me = (enunciado, alternativas, gabarito, dif, comentario) => ({ tipo: "me", enunciado, alternativas, gabarito, dif, comentario, fonte: "Questão autoral do Aprovadex · estilo FGV" });
  const fc = (enunciado, gabarito, comentario, e, x, p) => ({ tipo: "ce", enunciado, gabarito, comentario, explica: { e, x, p }, fonte: "Flashcard Aprovadex" });
  const LGPD = { nome: "Lei 13.709/2018: LGPD (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" };
  const ASS = { nome: "Lei 14.063/2020: assinaturas eletrônicas (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm" };
  const PJE = { nome: "Lei 11.419/2006: processo judicial eletrônico (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11419.htm" };
  const DEC = { nome: "Decreto 8.539/2015: processo administrativo eletrônico federal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/decreto/d8539.htm" };

  const topicos = [
  {
    id: "informatica-1",
    titulo: "Sistemas operacionais e ambiente de trabalho",
    base: "Windows 10 e 11; noções de Linux",
    resumo: `
<p><b>Roteiro da aula.</b> Em provas de nível superior para área jurídica, Informática costuma ter poucas questões, mas elas são de pontos previsíveis. Vamos ver: (1) hardware, software e sistema operacional; (2) a área de trabalho do Windows; (3) os atalhos que mais caem; (4) noções de Linux; e (5) um quadro de revisão.</p>

<h3>1. Hardware, software e sistema operacional</h3>
<p><b>Hardware</b> é a parte física: processador, memória, disco, teclado. <b>Software</b> é a parte lógica: os programas. O <b>sistema operacional</b> é o software básico que gerencia o hardware e serve de ponte entre o usuário, os aplicativos e a máquina. Exemplos: Windows, Linux, macOS, Android.</p>
<ul>
<li><b>Memória RAM:</b> principal, rápida e <b>volátil</b>. Perde o conteúdo quando o computador desliga. É onde ficam os programas em execução.</li>
<li><b>Memória ROM:</b> somente leitura, não volátil. Guarda o firmware de inicialização.</li>
<li><b>Memória cache:</b> pequena e muito rápida, entre o processador e a RAM.</li>
<li><b>Armazenamento secundário:</b> HD, SSD, pendrive. Não volátil. O SSD não tem partes móveis e é mais rápido que o HD.</li>
</ul>
<p>Unidades: 1 byte tem 8 bits. Depois vêm KB, MB, GB e TB, cada um cerca de mil vezes o anterior (exatamente 1.024 na base binária).</p>
<p>Quanto à licença, o <b>software livre</b> garante as liberdades de executar, estudar, modificar e redistribuir. Livre não significa gratuito, e gratuito (freeware) não significa livre.</p>

<h3>2. Ambiente de trabalho do Windows</h3>
<ul>
<li><b>Área de trabalho:</b> a tela inicial, com ícones e atalhos.</li>
<li><b>Barra de tarefas:</b> mostra o botão Iniciar, os programas abertos e fixados e a área de notificação, com relógio, rede e volume.</li>
<li><b>Menu Iniciar:</b> dá acesso a programas, configurações e desligamento.</li>
<li><b>Explorador de Arquivos:</b> gerencia pastas e arquivos.</li>
<li><b>Configurações e Painel de Controle:</b> ajustes do sistema. O Windows vem migrando as opções do Painel de Controle para o aplicativo Configurações.</li>
<li><b>Área de transferência:</b> guarda o que foi copiado ou recortado. A tecla Windows + V abre o histórico da área de transferência.</li>
</ul>

<h3>3. Atalhos do Windows que mais caem</h3>
<ul>
<li><b>Windows + E:</b> abre o Explorador de Arquivos.</li>
<li><b>Windows + D:</b> mostra a área de trabalho.</li>
<li><b>Windows + L:</b> bloqueia a sessão.</li>
<li><b>Windows + R:</b> abre a caixa Executar.</li>
<li><b>Alt + Tab:</b> alterna entre janelas abertas.</li>
<li><b>Ctrl + Shift + Esc:</b> abre o Gerenciador de Tarefas.</li>
<li><b>Alt + F4:</b> fecha a janela ativa.</li>
<li><b>Ctrl + C, Ctrl + X, Ctrl + V e Ctrl + Z:</b> copiar, recortar, colar e desfazer.</li>
</ul>

<h3>4. Noções de Linux</h3>
<p>O Linux é um sistema operacional livre, distribuído em várias <b>distribuições</b> (Ubuntu, Debian, Fedora, Mint). É <b>case sensitive</b>: "Doc.txt" e "doc.txt" são arquivos diferentes. A estrutura de diretórios parte da <b>raiz</b> (/). As pastas dos usuários ficam em /home, e as configurações em /etc. O superusuário é o <b>root</b>.</p>
<p>Comandos básicos: <b>ls</b> (lista), <b>cd</b> (muda de diretório), <b>pwd</b> (mostra o diretório atual), <b>mkdir</b> (cria diretório), <b>cp</b> (copia), <b>mv</b> (move ou renomeia), <b>rm</b> (remove), <b>chmod</b> (altera permissões) e <b>sudo</b> (executa como administrador).</p>

<h3>5. Quadro de revisão</h3>
<ul>
<li>RAM é volátil; ROM, HD e SSD não são.</li>
<li>Software livre não é sinônimo de gratuito.</li>
<li>Windows + E, D, L, R; Alt + Tab; Ctrl + Shift + Esc.</li>
<li>Linux diferencia maiúsculas de minúsculas; raiz é /.</li>
</ul>`,
    mapa: { t: "Sistemas operacionais", c: [
      { t: "Hardware", c: [{ t: "RAM volátil" }, { t: "ROM" }, { t: "HD e SSD" }] },
      { t: "Windows", c: [{ t: "Barra de tarefas" }, { t: "Explorador" }, { t: "Área de transferência" }] },
      { t: "Atalhos", c: [{ t: "Win+E, D, L, R" }, { t: "Alt+Tab" }, { t: "Ctrl+Shift+Esc" }] },
      { t: "Linux", c: [{ t: "Livre" }, { t: "Case sensitive" }, { t: "ls, cd, pwd, rm" }] }
    ] },
    questoes: [
      ce("A memória RAM é volátil, de modo que seu conteúdo é perdido quando o computador é desligado.", true, "fácil", "Certo. Por isso é preciso salvar o trabalho em armazenamento não volátil, como SSD ou HD."),
      ce("Todo software livre é necessariamente gratuito.", false, "média", "Errado. Software livre diz respeito às liberdades de uso, estudo, modificação e distribuição. Pode ser comercializado."),
      ce("No Windows, o atalho formado pela tecla do logotipo do Windows e a letra L bloqueia a sessão do usuário.", true, "fácil", "Certo. Windows + L bloqueia o computador sem encerrar os programas abertos."),
      ce("No Linux, os nomes Relatorio.txt e relatorio.txt identificam o mesmo arquivo, pois o sistema não diferencia letras maiúsculas e minúsculas.", false, "fácil", "Errado. O Linux é case sensitive."),
      me("No Windows, o atalho que abre diretamente o Gerenciador de Tarefas é", ["Ctrl + Alt + Tab.", "Windows + R.", "Ctrl + Shift + Esc.", "Alt + F4.", "Windows + D."], 2, "fácil", "Alternativa C. Windows + R abre a caixa Executar; Alt + F4 fecha a janela; Windows + D mostra a área de trabalho."),
      me("No Linux, o comando que exibe o caminho completo do diretório em que o usuário se encontra é", ["ls", "cd", "pwd", "mkdir", "chmod"], 2, "fácil", "Alternativa C. pwd significa print working directory."),
      fc("Windows + V abre o histórico da área de transferência.", true, "Certo. Recurso disponível no Windows 10 e no Windows 11.",
        "A área de transferência guarda o que foi copiado ou recortado. O histórico permite colar itens copiados antes.",
        "Copie três trechos e use Windows + V para escolher qual colar.",
        "Não confunda com Ctrl + V, que cola apenas o último item."),
      fc("Freeware e software livre são a mesma coisa.", false, "Errado. Freeware é gratuito, mas pode ter código fechado.",
        "Software livre garante liberdades sobre o código; freeware garante apenas o uso sem pagamento.",
        "Um aplicativo gratuito de código fechado é freeware, e não software livre.",
        "A banca adora igualar livre a gratuito.")
    ]
  },
  {
    id: "informatica-2",
    titulo: "Edição de textos, planilhas e apresentações",
    base: "Microsoft Word, Excel e PowerPoint; LibreOffice Writer, Calc e Impress",
    resumo: `
<p><b>Roteiro da aula.</b> As bancas cobram o pacote Microsoft Office e o LibreOffice. Vamos ver: (1) formatos de arquivo; (2) editor de textos; (3) planilhas: fórmulas, referências e funções; (4) erros comuns do Excel; (5) apresentações; e (6) um quadro de revisão.</p>

<h3>1. Formatos de arquivo</h3>
<ul>
<li><b>Microsoft Office:</b> .docx (Word), .xlsx (Excel), .pptx (PowerPoint).</li>
<li><b>LibreOffice (formato aberto ODF):</b> .odt (Writer), .ods (Calc), .odp (Impress).</li>
<li>Os dois pacotes abrem e salvam os formatos um do outro, e ambos exportam para PDF.</li>
</ul>

<h3>2. Editor de textos</h3>
<p>No <b>Word em português</b>, os atalhos seguem palavras em português: <b>Ctrl + N</b> negrito, <b>Ctrl + I</b> itálico, <b>Ctrl + S</b> sublinhado, <b>Ctrl + B</b> salvar, <b>Ctrl + E</b> centralizar, <b>Ctrl + J</b> justificar, <b>Ctrl + L</b> localizar, <b>Ctrl + U</b> substituir e <b>F7</b> verificar ortografia e gramática. <b>Ctrl + Enter</b> insere quebra de página, e <b>F12</b> abre o Salvar como.</p>
<p>No <b>LibreOffice Writer</b>, os atalhos seguem o padrão em inglês: <b>Ctrl + B</b> negrito, <b>Ctrl + I</b> itálico, <b>Ctrl + U</b> sublinhado e <b>Ctrl + S</b> salvar.</p>
<div class="alerta">Ctrl + B é negrito no Writer e salvar no Word em português. Ctrl + S é salvar no Writer e sublinhado no Word em português. É a pegadinha clássica.</div>
<p>Outros recursos cobrados: estilos de título, que permitem gerar o <b>sumário automático</b> (guia Referências); controle de alterações e comentários (guia Revisão); mala direta (guia Correspondências); quebras de seção, para mudar orientação ou numeração em parte do documento.</p>

<h3>3. Planilhas</h3>
<p>A célula é identificada pela coluna e pela linha, como B3. Toda fórmula começa com <b>=</b>. Os dois-pontos indicam intervalo (A1:A10) e o ponto e vírgula separa argumentos (A1;A5).</p>
<ul>
<li><b>Referência relativa</b> (A1): muda quando a fórmula é copiada.</li>
<li><b>Referência absoluta</b> ($A$1): não muda.</li>
<li><b>Referência mista</b> ($A1 ou A$1): trava só a coluna ou só a linha.</li>
</ul>
<p>Exemplo: em C1 está =A1*$B$1. Copiada para C2, vira =A2*$B$1. A referência relativa andou uma linha; a absoluta ficou.</p>
<p>Precedência dos operadores: primeiro parênteses, depois potência (^), depois multiplicação e divisão, por fim soma e subtração. Assim, =2+3*2^2 resulta em 14.</p>
<p>Funções que mais caem: <b>SOMA</b>, <b>MÉDIA</b>, <b>MÁXIMO</b>, <b>MÍNIMO</b>, <b>CONT.NÚM</b> (conta células com números), <b>CONT.VALORES</b> (conta células não vazias), <b>CONT.SE</b> e <b>SOMASE</b> (com critério), <b>SE</b> (teste lógico) e <b>PROCV</b> (procura um valor na primeira coluna de uma tabela e devolve o de outra coluna).</p>
<p>Exemplo: =SE(B2>=7;"Aprovado";"Reprovado").</p>
<p>Para referenciar outra planilha: no Excel, Planilha2!A1; no Calc, $Planilha2.A1.</p>

<h3>4. Mensagens de erro do Excel</h3>
<ul>
<li><b>#DIV/0!</b> divisão por zero.</li>
<li><b>#NOME?</b> nome de função ou intervalo não reconhecido.</li>
<li><b>#REF!</b> referência inválida, geralmente a uma célula excluída.</li>
<li><b>#VALOR!</b> tipo de dado errado na operação, como somar texto.</li>
<li><b>#N/D</b> valor não disponível, comum no PROCV que não encontra o item.</li>
<li><b>####</b> a coluna é estreita demais para exibir o valor.</li>
</ul>

<h3>5. Apresentações</h3>
<p>No PowerPoint, <b>F5</b> inicia a apresentação do primeiro slide, e <b>Shift + F5</b> inicia do slide atual. O <b>slide mestre</b> define o padrão visual de todos os slides. <b>Transição</b> é o efeito entre slides; <b>animação</b> é o efeito aplicado a um objeto dentro do slide. No Impress, F5 também inicia a apresentação.</p>

<h3>6. Quadro de revisão</h3>
<ul>
<li>.docx, .xlsx, .pptx contra .odt, .ods, .odp.</li>
<li>Word em português: Ctrl + N negrito, Ctrl + B salvar. Writer: Ctrl + B negrito, Ctrl + S salvar.</li>
<li>$ trava a referência na cópia.</li>
<li>Potência antes de multiplicação, que vem antes da soma.</li>
<li>F5 do início; Shift + F5 do slide atual.</li>
</ul>`,
    mapa: { t: "Escritório", c: [
      { t: "Formatos", c: [{ t: ".docx .xlsx .pptx" }, { t: ".odt .ods .odp" }] },
      { t: "Texto", c: [{ t: "Word: Ctrl+N negrito" }, { t: "Writer: Ctrl+B negrito" }, { t: "Sumário por estilos" }] },
      { t: "Planilha", c: [{ t: "Relativa, absoluta, mista" }, { t: "SE, PROCV, CONT.SE" }, { t: "Erros #" }] },
      { t: "Apresentação", c: [{ t: "F5 e Shift+F5" }, { t: "Slide mestre" }, { t: "Transição x animação" }] }
    ] },
    questoes: [
      ce("No Microsoft Word em português, o atalho Ctrl + N aplica negrito ao texto selecionado.", true, "fácil", "Certo. No Word em português, Ctrl + N é negrito, e Ctrl + B é salvar."),
      ce("No LibreOffice Writer, o atalho Ctrl + S aplica sublinhado ao texto selecionado.", false, "média", "Errado. No Writer, Ctrl + S salva o documento; o sublinhado é Ctrl + U."),
      ce("No Excel, a fórmula =A1*$B$1, copiada da célula C1 para a célula C2, passa a ser =A2*$B$1.", true, "média", "Certo. A referência relativa A1 se ajusta; a absoluta $B$1 permanece."),
      ce("No Excel, a fórmula =2+3*2^2 retorna o valor 20.", false, "média", "Errado. Primeiro a potência (2^2 = 4), depois a multiplicação (3*4 = 12) e por fim a soma (2+12 = 14)."),
      ce("A mensagem #DIV/0! indica, no Excel, que a fórmula faz referência a uma célula excluída.", false, "fácil", "Errado. #DIV/0! indica divisão por zero. Referência inválida gera #REF!."),
      ce("No PowerPoint, a tecla F5 inicia a apresentação a partir do slide atual.", false, "fácil", "Errado. F5 inicia do primeiro slide; Shift + F5 inicia do slide atual."),
      me("Em uma planilha do Excel, as células A1 a A5 contêm, respectivamente, 10, texto, 5, vazio e 0. A fórmula =CONT.NÚM(A1:A5) retorna", ["2", "3", "4", "5", "15"], 1, "média", "Alternativa B. CONT.NÚM conta as células com números: 10, 5 e 0. Texto e célula vazia não entram."),
      me("O formato nativo do LibreOffice Calc é", [".xlsx", ".ods", ".odt", ".csv", ".odp"], 1, "fácil", "Alternativa B. .odt é do Writer e .odp do Impress."),
      fc("No Excel, $A1 trava a coluna A e deixa a linha variar.", true, "Certo. O cifrão trava o que vem logo depois dele.",
        "$A1 é referência mista: a coluna fica fixa e a linha muda quando a fórmula é copiada para baixo.",
        "Copiar =$A1 de B1 para C2 gera =$A2.",
        "A$1 faz o contrário: trava a linha e deixa a coluna variar."),
      fc("PROCV devolve #N/D quando não encontra o valor procurado.", true, "Certo. #N/D significa valor não disponível.",
        "O PROCV busca na primeira coluna do intervalo. Se não acha, devolve #N/D.",
        "=PROCV(\"123\";A2:C50;3;0) procura o código 123 e devolve o valor da terceira coluna.",
        "Não confunda com #VALOR!, que indica tipo de dado errado.")
    ]
  },
  {
    id: "informatica-3",
    titulo: "Navegadores e correio eletrônico",
    base: "Internet, intranet, protocolos, navegadores e e-mail",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) internet, intranet e extranet; (2) protocolos e endereços; (3) navegadores e seus recursos; (4) correio eletrônico; e (5) um quadro de revisão.</p>

<h3>1. Internet, intranet e extranet</h3>
<p>A <b>internet</b> é a rede mundial de redes, baseada no conjunto de protocolos <b>TCP/IP</b>. A <b>intranet</b> é uma rede privada de uma organização que usa as <b>mesmas tecnologias</b> da internet (navegador, protocolos, páginas), com acesso restrito. A <b>extranet</b> é parte da intranet aberta a parceiros externos, como fornecedores, mediante autenticação.</p>
<div class="alerta">Intranet não precisa estar desconectada da internet, e pode ser acessada de fora por VPN. O que a define é ser privada e usar a tecnologia da internet.</div>

<h3>2. Protocolos e endereços</h3>
<ul>
<li><b>HTTP:</b> transferência de páginas. <b>HTTPS:</b> a versão segura, com criptografia (TLS), indicada pelo cadeado no navegador.</li>
<li><b>DNS:</b> traduz nomes de domínio (www.exemplo.gov.br) em endereços IP.</li>
<li><b>IP:</b> endereço numérico do dispositivo na rede (IPv4 ou IPv6).</li>
<li><b>FTP:</b> transferência de arquivos.</li>
<li><b>URL:</b> endereço completo de um recurso, com protocolo, domínio e caminho.</li>
</ul>

<h3>3. Navegadores</h3>
<p>Exemplos: Google Chrome, Microsoft Edge, Mozilla Firefox e Safari. Recursos cobrados:</p>
<ul>
<li><b>Navegação anônima ou privativa</b> (Chrome: Ctrl + Shift + N; Edge InPrivate: Ctrl + Shift + N; Firefox: Ctrl + Shift + P): ao fechar a janela, o navegador não guarda histórico, cookies e dados de formulário daquela sessão. Não esconde a navegação do provedor, da empresa nem dos sites visitados, e os downloads e favoritos salvos permanecem.</li>
<li><b>Cookies:</b> pequenos arquivos que o site grava no navegador para lembrar preferências, login e carrinho de compras. Não são programas.</li>
<li><b>Cache:</b> cópias locais de páginas e imagens para carregar mais rápido.</li>
<li>Atalhos comuns: <b>Ctrl + T</b> nova aba; <b>Ctrl + Shift + T</b> reabre a última aba fechada; <b>Ctrl + H</b> histórico; <b>Ctrl + J</b> downloads; <b>Ctrl + D</b> favoritar a página; <b>F5</b> atualizar.</li>
</ul>

<h3>4. Correio eletrônico</h3>
<p>O endereço tem o formato usuario@dominio. Protocolos:</p>
<ul>
<li><b>SMTP:</b> envio de mensagens.</li>
<li><b>POP3:</b> recebimento, em regra baixando as mensagens para o computador.</li>
<li><b>IMAP:</b> recebimento com as mensagens mantidas e sincronizadas no servidor, o que permite ver a mesma caixa em vários aparelhos.</li>
</ul>
<p>Campos do envio:</p>
<ul>
<li><b>Para:</b> destinatários principais.</li>
<li><b>Cc</b> (com cópia): os demais destinatários veem quem recebeu a cópia.</li>
<li><b>Cco</b> (com cópia oculta): ninguém vê quem está em Cco.</li>
</ul>
<p>Ao <b>responder</b>, a mensagem volta só ao remetente; em <b>responder a todos</b>, vai ao remetente e a todos em Para e Cc, mas nunca aos ocultos. Ao <b>encaminhar</b>, os anexos seguem junto; ao responder, em regra não seguem.</p>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Intranet: privada, com tecnologia de internet. Extranet: aberta a parceiros.</li>
<li>DNS traduz nomes em IP. HTTPS usa criptografia.</li>
<li>Navegação anônima não salva histórico local, mas não torna o usuário invisível.</li>
<li>SMTP envia; POP3 baixa; IMAP sincroniza.</li>
<li>Cco esconde os destinatários.</li>
</ul>`,
    mapa: { t: "Internet e e-mail", c: [
      { t: "Redes", c: [{ t: "Internet: TCP/IP" }, { t: "Intranet: privada" }, { t: "Extranet: parceiros" }] },
      { t: "Protocolos", c: [{ t: "HTTP e HTTPS" }, { t: "DNS" }, { t: "FTP" }] },
      { t: "Navegador", c: [{ t: "Anônima" }, { t: "Cookies" }, { t: "Ctrl+Shift+T" }] },
      { t: "E-mail", c: [{ t: "SMTP envia" }, { t: "POP3 e IMAP recebem" }, { t: "Cc e Cco" }] }
    ] },
    questoes: [
      ce("A intranet é uma rede privada que utiliza as mesmas tecnologias e protocolos da internet.", true, "fácil", "Certo. O que distingue a intranet é o acesso restrito à organização."),
      ce("A navegação anônima impede que o provedor de internet e os sites visitados identifiquem o acesso do usuário.", false, "média", "Errado. Ela apenas evita que o navegador guarde histórico, cookies e dados daquela sessão no próprio computador."),
      ce("O protocolo SMTP é utilizado para o envio de mensagens de correio eletrônico.", true, "fácil", "Certo. POP3 e IMAP são usados no recebimento."),
      ce("Os destinatários incluídos no campo Cco recebem a mensagem e ficam visíveis para os demais destinatários.", false, "fácil", "Errado. Cco é cópia oculta: os demais não veem quem está nesse campo."),
      ce("O protocolo IMAP permite manter as mensagens no servidor e sincronizá-las entre vários dispositivos.", true, "média", "Certo. É a diferença prática em relação ao POP3, que em regra baixa as mensagens."),
      me("O serviço responsável por converter o nome de domínio digitado no navegador no endereço IP do servidor é o", ["HTTP", "FTP", "DNS", "SMTP", "IMAP"], 2, "fácil", "Alternativa C. DNS significa Domain Name System."),
      me("Em navegadores como Chrome, Edge e Firefox, o atalho que reabre a última aba fechada é", ["Ctrl + T", "Ctrl + Shift + T", "Ctrl + H", "Ctrl + J", "Ctrl + D"], 1, "média", "Alternativa B. Ctrl + T abre nova aba; Ctrl + H, histórico; Ctrl + J, downloads; Ctrl + D, favoritos."),
      fc("Ao clicar em responder a todos, a mensagem vai também aos destinatários que estavam em Cco.", false, "Errado. Os destinatários ocultos não recebem a resposta.",
        "Responder a todos alcança o remetente e quem estava em Para e Cc.",
        "Se o chefe foi copiado em Cco, ele não recebe as respostas dos demais.",
        "Questões dizem que Cco recebe tudo. Não recebe."),
      fc("HTTPS indica que a comunicação com o site é criptografada.", true, "Certo. O S vem de seguro, com uso de TLS.",
        "A criptografia protege os dados em trânsito entre o navegador e o servidor.",
        "O cadeado aparece na barra de endereços ao acessar um site com HTTPS.",
        "HTTPS não garante que o site seja honesto. Golpistas também usam certificados.")
    ]
  },
  {
    id: "informatica-4",
    titulo: "Organização e gerenciamento de arquivos",
    base: "Explorador de Arquivos do Windows; pastas, extensões, atalhos e lixeira",
    resumo: `
<p><b>Roteiro da aula.</b> Vamos ver: (1) arquivos, pastas e extensões; (2) regras de nomes; (3) copiar, mover e criar atalhos; (4) lixeira e exclusão; (5) compactação e nuvem; e (6) um quadro de revisão.</p>

<h3>1. Arquivos, pastas e extensões</h3>
<p>O <b>arquivo</b> guarda dados; a <b>pasta</b> (ou diretório) organiza arquivos em estrutura de árvore. A <b>extensão</b> indica o tipo do arquivo: .pdf, .docx, .jpg, .png, .mp4, .zip, .exe. O Windows pode ocultar as extensões conhecidas, e a opção de exibi-las fica na guia Exibir do Explorador de Arquivos.</p>
<p>O <b>caminho</b> mostra onde o arquivo está, como C:\\Usuários\\Ana\\Documentos\\peticao.docx.</p>

<h3>2. Regras de nomes no Windows</h3>
<p>O nome não pode conter os caracteres <b>\\ / : * ? " &lt; &gt; |</b>. Duas pastas no mesmo local não podem ter o mesmo nome. O Windows não diferencia maiúsculas e minúsculas nos nomes. Para renomear, use <b>F2</b>.</p>

<h3>3. Copiar, mover e criar atalhos</h3>
<ul>
<li>Arrastar com o mouse para outra pasta da <b>mesma unidade</b>: <b>move</b>.</li>
<li>Arrastar para <b>outra unidade</b>, como um pendrive: <b>copia</b>.</li>
<li>Arrastar segurando <b>Ctrl</b>: sempre copia. Segurando <b>Shift</b>: sempre move. Segurando <b>Alt</b>: cria atalho.</li>
<li>O <b>atalho</b> é um arquivo pequeno que aponta para o original. Apagar o atalho não apaga o original; apagar ou mover o original quebra o atalho.</li>
</ul>

<h3>4. Lixeira e exclusão</h3>
<ul>
<li><b>Delete</b> envia o item à lixeira, de onde pode ser restaurado.</li>
<li><b>Shift + Delete</b> exclui sem passar pela lixeira.</li>
<li>Itens apagados de <b>pendrive, cartão de memória e pastas de rede</b>, em regra, não vão para a lixeira.</li>
<li>Se o arquivo for maior do que o espaço reservado para a lixeira, o Windows avisa que ele será excluído permanentemente.</li>
</ul>

<h3>5. Compactação e nuvem</h3>
<p>Compactar (.zip) reduz o tamanho e agrupa vários arquivos em um só. O Windows faz isso nativamente, pela opção Compactar ou Enviar para pasta compactada. Serviços de nuvem como OneDrive e Google Drive guardam arquivos em servidores remotos e sincronizam entre aparelhos. Sincronizar não é o mesmo que fazer backup: se você apaga o arquivo no computador, a exclusão também é sincronizada.</p>

<h3>6. Quadro de revisão</h3>
<ul>
<li>Caracteres proibidos: \\ / : * ? " &lt; &gt; |.</li>
<li>Mesma unidade: move. Outra unidade: copia. Ctrl copia, Shift move, Alt cria atalho.</li>
<li>Shift + Delete exclui sem lixeira. Pendrive não usa a lixeira.</li>
<li>Apagar atalho não apaga o original.</li>
</ul>`,
    mapa: { t: "Arquivos", c: [
      { t: "Nomes", c: [{ t: "Extensão indica tipo" }, { t: "Proibidos \\ / : * ? \" < > |" }, { t: "F2 renomeia" }] },
      { t: "Arrastar", c: [{ t: "Mesma unidade: move" }, { t: "Outra: copia" }, { t: "Ctrl, Shift, Alt" }] },
      { t: "Lixeira", c: [{ t: "Delete" }, { t: "Shift+Delete" }, { t: "Pendrive não usa" }] },
      { t: "Nuvem", c: [{ t: "Sincroniza" }, { t: "Não é backup" }] }
    ] },
    questoes: [
      ce("No Windows, ao arrastar um arquivo de uma pasta para outra localizada na mesma unidade de disco, o arquivo é movido.", true, "fácil", "Certo. Entre unidades diferentes, o padrão é copiar."),
      ce("Arquivos excluídos de um pendrive no Windows são enviados à lixeira e podem ser restaurados por ela.", false, "média", "Errado. Em regra, itens de mídias removíveis são excluídos sem passar pela lixeira."),
      ce("A exclusão do atalho de um arquivo na área de trabalho apaga também o arquivo original.", false, "fácil", "Errado. O atalho apenas aponta para o original."),
      ce("O caractere ponto de interrogação não pode ser usado em nomes de arquivos no Windows.", true, "fácil", "Certo. Estão vedados \\ / : * ? \" < > |."),
      me("No Windows, a combinação de teclas que exclui o arquivo selecionado sem enviá-lo à lixeira é", ["Ctrl + Delete", "Shift + Delete", "Alt + Delete", "Ctrl + Z", "F2"], 1, "fácil", "Alternativa B. F2 renomeia, e Ctrl + Z desfaz."),
      fc("Arrastar um arquivo segurando Ctrl sempre cria uma cópia.", true, "Certo. Ctrl força a cópia, mesmo na mesma unidade.",
        "Shift força mover, e Alt cria atalho.",
        "Arraste o relatório para a pasta ao lado segurando Ctrl e você terá dois arquivos.",
        "Sem tecla, o resultado depende de a unidade ser a mesma ou não."),
      fc("Pasta sincronizada na nuvem substitui o backup.", false, "Errado. A sincronização replica também exclusões e alterações indesejadas.",
        "Backup é cópia de segurança independente, que permite voltar a uma versão anterior.",
        "Um ransomware que criptografa a pasta local pode ter os arquivos criptografados sincronizados na nuvem.",
        "Itens que tratam sincronização e backup como sinônimos estão errados.")
    ]
  },
  {
    id: "informatica-5",
    titulo: "Segurança da informação: backup, códigos maliciosos e phishing",
    base: "Princípios de segurança, tipos de backup, malware e golpes",
    resumo: `
<p><b>Roteiro da aula.</b> É o tema de Informática mais cobrado em concursos. Vamos ver: (1) os princípios da segurança; (2) tipos de backup; (3) códigos maliciosos; (4) golpes; (5) mecanismos de proteção; e (6) um quadro de revisão.</p>

<h3>1. Princípios</h3>
<ul>
<li><b>Confidencialidade:</b> só quem está autorizado acessa a informação.</li>
<li><b>Integridade:</b> a informação não é alterada indevidamente.</li>
<li><b>Disponibilidade:</b> a informação está acessível quando necessária.</li>
<li><b>Autenticidade:</b> garante a identidade de quem produziu ou enviou a informação.</li>
<li><b>Não repúdio (irretratabilidade):</b> o autor não pode negar a autoria.</li>
</ul>
<p>Um ataque que derruba um site por excesso de requisições (DoS ou DDoS) atinge a <b>disponibilidade</b>. A alteração de uma mensagem em trânsito atinge a <b>integridade</b>.</p>

<h3>2. Cópias de segurança (backup)</h3>
<ul>
<li><b>Completo (total):</b> copia todos os arquivos selecionados. É o mais demorado e o mais simples de restaurar.</li>
<li><b>Incremental:</b> copia só o que mudou desde o <b>último backup de qualquer tipo</b>. É rápido para fazer, mas a restauração exige o último completo e <b>todos</b> os incrementais seguintes.</li>
<li><b>Diferencial:</b> copia o que mudou desde o <b>último backup completo</b>. Cresce a cada dia, mas a restauração exige só o último completo e o <b>último</b> diferencial.</li>
</ul>
<p>Boa prática: manter cópias em mais de um local, sendo pelo menos uma fora do ambiente principal, e testar periodicamente a restauração.</p>

<h3>3. Códigos maliciosos (malware)</h3>
<ul>
<li><b>Vírus:</b> insere cópias de si em arquivos e programas e depende da <b>execução</b> do hospedeiro para agir e se propagar.</li>
<li><b>Worm:</b> propaga-se sozinho pela rede, explorando vulnerabilidades, <b>sem precisar de hospedeiro</b> nem de ação do usuário. Consome muitos recursos.</li>
<li><b>Cavalo de troia (trojan):</b> parece um programa útil, mas executa funções maliciosas escondidas. Não se replica sozinho.</li>
<li><b>Ransomware:</b> criptografa os dados e exige resgate, em regra em criptomoeda. O backup atualizado e separado é a melhor defesa.</li>
<li><b>Spyware:</b> monitora e envia informações do usuário. Espécies: <b>keylogger</b> (captura o que é digitado), <b>screenlogger</b> (captura a tela e os cliques) e <b>adware</b> (exibe propaganda).</li>
<li><b>Backdoor:</b> abre uma porta para o invasor voltar depois.</li>
<li><b>Bot:</b> permite controle remoto do computador, que passa a integrar uma rede de máquinas infectadas, a <b>botnet</b>, usada em ataques DDoS e envio de spam.</li>
<li><b>Rootkit:</b> conjunto de técnicas para esconder a presença do invasor e de outros códigos maliciosos.</li>
</ul>

<h3>4. Golpes</h3>
<ul>
<li><b>Phishing:</b> mensagem falsa, que imita banco, tribunal ou empresa, para induzir a vítima a fornecer dados ou clicar em link. Variações: <b>spear phishing</b> (dirigido a pessoa ou órgão específico), <b>smishing</b> (por SMS) e <b>vishing</b> (por voz).</li>
<li><b>Pharming:</b> redireciona a vítima para site falso mesmo quando ela digita o endereço correto, por meio de alteração no DNS.</li>
<li><b>Engenharia social:</b> manipulação da confiança da pessoa para obter informação ou acesso, como o falso técnico que pede a senha por telefone.</li>
<li><b>Spam:</b> mensagens não solicitadas enviadas em massa.</li>
</ul>

<h3>5. Proteção</h3>
<ul>
<li><b>Antivírus (antimalware):</b> detecta e remove códigos maliciosos. Deve estar atualizado.</li>
<li><b>Firewall:</b> filtra o tráfego da rede segundo regras. Não substitui o antivírus.</li>
<li><b>Autenticação em dois fatores:</b> combina algo que o usuário sabe (senha), tem (celular, token) ou é (biometria).</li>
<li><b>Criptografia simétrica:</b> mesma chave para cifrar e decifrar. <b>Assimétrica:</b> par de chaves pública e privada.</li>
<li><b>Assinatura digital:</b> feita com a chave privada do autor, garante <b>autenticidade, integridade e não repúdio</b>. Sozinha, não garante confidencialidade.</li>
<li>Atualizar o sistema e os programas corrige vulnerabilidades exploradas por worms e invasores.</li>
</ul>

<h3>6. Quadro de revisão</h3>
<ul>
<li>CIDA: confidencialidade, integridade, disponibilidade, autenticidade; mais o não repúdio.</li>
<li>Incremental: desde o último backup de qualquer tipo. Diferencial: desde o último completo.</li>
<li>Vírus precisa de hospedeiro; worm se espalha sozinho; trojan se disfarça.</li>
<li>Phishing engana pela mensagem; pharming, pelo DNS.</li>
<li>Assinatura digital não garante sigilo.</li>
</ul>`,
    mapa: { t: "Segurança", c: [
      { t: "Princípios", c: [{ t: "Confidencialidade" }, { t: "Integridade" }, { t: "Disponibilidade" }, { t: "Autenticidade" }] },
      { t: "Backup", c: [{ t: "Completo" }, { t: "Incremental" }, { t: "Diferencial" }] },
      { t: "Malware", c: [{ t: "Vírus" }, { t: "Worm" }, { t: "Trojan" }, { t: "Ransomware" }, { t: "Spyware" }] },
      { t: "Golpes", c: [{ t: "Phishing" }, { t: "Pharming" }, { t: "Engenharia social" }] }
    ] },
    questoes: [
      ce("O backup incremental copia os arquivos alterados desde o último backup completo, independentemente de backups incrementais anteriores.", false, "média", "Errado. Essa é a definição do diferencial. O incremental copia o que mudou desde o último backup de qualquer tipo."),
      ce("Na restauração a partir de backups diferenciais, bastam o último backup completo e o último diferencial.", true, "média", "Certo. Cada diferencial acumula todas as alterações desde o completo."),
      ce("O worm diferencia-se do vírus por propagar-se automaticamente pela rede, sem necessidade de se anexar a outro arquivo.", true, "fácil", "Certo. O vírus depende de hospedeiro e da execução dele."),
      ce("O pharming caracteriza-se pelo envio de mensagens eletrônicas falsas que induzem o usuário a clicar em links fraudulentos.", false, "média", "Errado. Isso é phishing. Pharming redireciona a vítima a site falso por meio de alteração no DNS."),
      ce("A assinatura digital garante a autenticidade, a integridade e o não repúdio, mas não garante, por si só, a confidencialidade do documento.", true, "difícil", "Certo. Para sigilo, é preciso cifrar o conteúdo."),
      ce("O firewall, por filtrar o tráfego da rede, dispensa o uso de programa antivírus.", false, "fácil", "Errado. São mecanismos complementares."),
      me("Um servidor recebeu e-mail com o logotipo do tribunal, pedindo que atualizasse sua senha em link anexo, sob pena de bloqueio da conta. Trata-se de tentativa de", ["pharming.", "phishing.", "DDoS.", "keylogger.", "backdoor."], 1, "fácil", "Alternativa B. A mensagem falsa que imita uma instituição para obter dados é phishing."),
      me("O código malicioso que torna os arquivos inacessíveis por criptografia e exige pagamento para devolvê-los é o", ["spyware.", "adware.", "ransomware.", "rootkit.", "bot."], 2, "fácil", "Alternativa C. A principal defesa é manter backups atualizados e separados do ambiente principal."),
      me("Um ataque de negação de serviço que tira do ar o sistema de agendamento de um órgão compromete principalmente a", ["confidencialidade.", "integridade.", "disponibilidade.", "autenticidade.", "irretratabilidade."], 2, "média", "Alternativa C. O sistema deixa de estar acessível quando necessário."),
      fc("O keylogger é um tipo de spyware que registra o que o usuário digita.", true, "Certo. Captura teclas, inclusive senhas.",
        "Spyware é o gênero; keylogger, screenlogger e adware são espécies.",
        "Um keylogger instalado em computador de lan house pode capturar a senha do banco digitada pelo usuário.",
        "Screenlogger captura a tela e os cliques, e por isso é usado contra teclados virtuais."),
      fc("O cavalo de troia se replica sozinho pela rede.", false, "Errado. Quem se propaga sozinho é o worm.",
        "O trojan depende de o usuário executar o programa aparentemente útil que o contém.",
        "Um falso aplicativo de boletos que instala um programa espião é cavalo de troia.",
        "Não confunda trojan com worm."),
      fc("Na restauração com backups incrementais, é preciso o último completo e todos os incrementais posteriores.", true, "Certo. Cada incremental guarda só a mudança desde o backup anterior.",
        "O incremental é rápido de fazer e mais trabalhoso de restaurar. O diferencial é o contrário.",
        "Completo no domingo e incrementais de segunda a quinta: para restaurar na sexta, usam-se os cinco.",
        "Inverter as definições de incremental e diferencial é a pegadinha mais comum.")
    ]
  },
  {
    id: "informatica-6",
    titulo: "Processo administrativo eletrônico e assinatura eletrônica",
    base: "Lei 14.063/2020; Lei 11.419/2006; Decreto 8.539/2015; MP 2.200-2/2001",
    leis: [ASS, PJE, DEC],
    resumo: `
<p><b>Roteiro da aula.</b> Os órgãos públicos tramitam processos em sistemas eletrônicos, como o SEI. A prova cobra as regras básicas. Vamos ver: (1) o processo administrativo eletrônico; (2) as três espécies de assinatura eletrônica; (3) a ICP-Brasil; (4) a contagem de prazos no processo judicial eletrônico; e (5) um quadro de revisão.</p>

<h3>1. Processo administrativo eletrônico</h3>
<p>No âmbito federal, o Decreto 8.539/2015 trata do uso do meio eletrônico para o processo administrativo. Seus objetivos incluem assegurar eficiência, eficácia e efetividade da ação governamental, promover o uso de meios eletrônicos com segurança, transparência e economicidade, ampliar a sustentabilidade com a redução do uso de papel e facilitar o acesso do cidadão às instâncias administrativas. Os atos são praticados em sistema informatizado, e a autoria, a autenticidade e a integridade dos documentos são garantidas por assinatura eletrônica.</p>
<p>Na prática, o processo eletrônico permite tramitação simultânea, consulta remota, registro automático de data e hora de cada ato e dispensa de autuação física. Estados e o Distrito Federal têm normas próprias sobre seus sistemas.</p>

<h3>2. Espécies de assinatura eletrônica (Lei 14.063/2020)</h3>
<ul>
<li><b>Simples:</b> identifica o signatário ou associa dados a outros dados em formato eletrônico. Exemplo: login e senha em um portal.</li>
<li><b>Avançada:</b> usa certificado não emitido pela ICP-Brasil ou outro meio de comprovação de autoria e integridade aceito pelas partes, vinculada ao signatário de maneira unívoca e com detecção de qualquer modificação posterior.</li>
<li><b>Qualificada:</b> usa <b>certificado digital da ICP-Brasil</b>. É a que tem o maior nível de confiabilidade.</li>
</ul>
<p>Nas interações com o poder público, a lei admite a assinatura simples em situações de menor risco, a avançada em hipóteses intermediárias e reserva a qualificada para os casos de maior exigência. A assinatura qualificada é admitida em qualquer interação eletrônica com ente público.</p>

<h3>3. ICP-Brasil</h3>
<p>A Infraestrutura de Chaves Públicas Brasileira foi instituída pela Medida Provisória 2.200-2/2001 para garantir autenticidade, integridade e validade jurídica de documentos eletrônicos. Documentos assinados com certificado ICP-Brasil presumem-se verdadeiros em relação aos signatários. O certificado digital funciona como uma identidade eletrônica e é emitido por autoridades certificadoras credenciadas.</p>

<h3>4. Prazos no processo judicial eletrônico (Lei 11.419/2006)</h3>
<ul>
<li>Considera-se realizado o ato processual no dia e na hora do <b>envio</b> ao sistema, com protocolo eletrônico (art. 3º).</li>
<li>Petição enviada para atender prazo é tempestiva se transmitida <b>até as 24 horas</b> do último dia (art. 3º, parágrafo único).</li>
<li>No Diário da Justiça eletrônico, considera-se data da publicação o <b>primeiro dia útil seguinte</b> ao da disponibilização, e os prazos começam no primeiro dia útil seguinte à publicação (art. 4º, §§ 3º e 4º).</li>
<li>Na intimação pelo portal, se o intimado não consultar em até <b>10 dias corridos</b> do envio, considera-se intimado ao fim desse prazo (art. 5º, § 3º).</li>
</ul>

<h3>5. Quadro de revisão</h3>
<ul>
<li>Assinatura simples, avançada e qualificada. Só a qualificada usa ICP-Brasil.</li>
<li>ICP-Brasil: MP 2.200-2/2001.</li>
<li>Ato eletrônico vale na data e hora do envio; prazo até as 24 horas do último dia.</li>
<li>DJe: publicação no primeiro dia útil após a disponibilização.</li>
<li>Portal: 10 dias corridos para consultar.</li>
</ul>`,
    mapa: { t: "Processo eletrônico", c: [
      { t: "Assinaturas", c: [{ t: "Simples" }, { t: "Avançada" }, { t: "Qualificada: ICP-Brasil" }] },
      { t: "ICP-Brasil", c: [{ t: "MP 2.200-2/2001" }, { t: "Validade jurídica" }] },
      { t: "Prazos", c: [{ t: "Até 24 h do último dia" }, { t: "DJe: dia útil seguinte" }, { t: "Portal: 10 dias" }] }
    ] },
    questoes: [
      ce("A assinatura eletrônica qualificada é aquela que utiliza certificado digital emitido no âmbito da ICP-Brasil.", true, "fácil", "Certo. Art. 4º, III, da Lei 14.063/2020."),
      ce("A assinatura eletrônica avançada exige, necessariamente, certificado digital da ICP-Brasil.", false, "média", "Errado. A avançada pode usar certificado não emitido pela ICP-Brasil ou outro meio de comprovação aceito."),
      ce("No processo judicial eletrônico, a petição enviada para atender prazo processual é tempestiva se transmitida até as 24 horas do último dia.", true, "fácil", "Certo. Art. 3º, parágrafo único, da Lei 11.419/2006."),
      ce("Publicada a decisão no Diário da Justiça eletrônico, considera-se como data da publicação o próprio dia da disponibilização da informação.", false, "média", "Errado. Considera-se o primeiro dia útil seguinte ao da disponibilização (art. 4º, § 3º, da Lei 11.419/2006)."),
      me("De acordo com a Lei 14.063/2020, a assinatura eletrônica que utiliza certificado digital da ICP-Brasil é a", ["simples.", "avançada.", "qualificada.", "digitalizada.", "biométrica."], 2, "fácil", "Alternativa C. Art. 4º, III."),
      fc("Na intimação eletrônica pelo portal, o intimado tem 10 dias corridos para consultar o teor.", true, "Certo. Art. 5º, § 3º, da Lei 11.419/2006.",
        "Se não consultar nesse prazo, considera-se intimado automaticamente ao término dele.",
        "Intimação enviada no dia 1º e não aberta: considera-se feita ao fim do décimo dia corrido.",
        "São dias corridos, e não úteis."),
      fc("Login e senha em um portal são exemplo de assinatura eletrônica simples.", true, "Certo. A simples identifica o signatário ou associa dados.",
        "É o nível mais básico, admitido nas interações de menor risco com o poder público.",
        "Agendar atendimento em um portal com login e senha.",
        "Não confunda com a qualificada, que exige certificado ICP-Brasil.")
    ]
  },
  {
    id: "informatica-7",
    titulo: "Noções básicas da Lei Geral de Proteção de Dados (Lei 13.709/2018)",
    base: "Lei 13.709/2018, arts. 1º a 18, 23 e 52",
    leis: [LGPD],
    resumo: `
<p><b>Roteiro da aula.</b> A LGPD aparece em quase todos os editais recentes. Vamos ver: (1) objetivo e alcance; (2) conceitos do art. 5º; (3) princípios; (4) bases legais; (5) direitos do titular; (6) tratamento pelo poder público e ANPD; e (7) um quadro de revisão.</p>

<h3>1. Objetivo e alcance</h3>
<p>A LGPD dispõe sobre o tratamento de dados pessoais, inclusive nos meios digitais, por pessoa natural ou jurídica, de direito público ou privado, para proteger a liberdade, a privacidade e o livre desenvolvimento da personalidade (art. 1º). A proteção de dados pessoais também é direito fundamental, previsto no art. 5º, LXXIX, da Constituição, incluído pela EC 115/2022.</p>
<p>A lei <b>não se aplica</b> ao tratamento feito por pessoa natural para fins exclusivamente particulares e não econômicos; para fins exclusivamente jornalísticos, artísticos ou acadêmicos; e para fins exclusivos de segurança pública, defesa nacional, segurança do Estado ou atividades de investigação e repressão de infrações penais (art. 4º).</p>

<h3>2. Conceitos (art. 5º)</h3>
<ul>
<li><b>Dado pessoal:</b> informação relacionada a pessoa natural identificada ou identificável.</li>
<li><b>Dado pessoal sensível:</b> origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico.</li>
<li><b>Dado anonimizado:</b> não permite identificar o titular. Em regra, não é considerado dado pessoal.</li>
<li><b>Titular:</b> pessoa natural a quem se referem os dados.</li>
<li><b>Controlador:</b> quem toma as decisões sobre o tratamento.</li>
<li><b>Operador:</b> quem realiza o tratamento em nome do controlador.</li>
<li><b>Encarregado:</b> canal de comunicação entre controlador, titulares e ANPD.</li>
<li><b>Tratamento:</b> toda operação com dados: coleta, uso, acesso, armazenamento, eliminação, compartilhamento etc.</li>
</ul>
<div class="alerta">A LGPD protege a <b>pessoa natural</b>. Dados de pessoa jurídica, como o CNPJ, não são dados pessoais para a lei.</div>

<h3>3. Princípios (art. 6º)</h3>
<p>Além da boa-fé: finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização e prestação de contas. Pelo princípio da <b>necessidade</b>, o tratamento se limita ao mínimo necessário para a finalidade.</p>

<h3>4. Bases legais (art. 7º)</h3>
<p>O consentimento é <b>uma</b> das hipóteses, e não a única. A lei também autoriza o tratamento, entre outros casos, para cumprimento de obrigação legal ou regulatória, pela administração pública para execução de políticas públicas, para execução de contrato, para exercício regular de direitos em processo, para proteção da vida, para tutela da saúde, por legítimo interesse do controlador e para proteção do crédito. O consentimento deve ser livre, informado e inequívoco, e pode ser revogado a qualquer momento. Para dados de <b>crianças</b>, exige-se consentimento específico de pelo menos um dos pais ou do responsável (art. 14, § 1º).</p>

<h3>5. Direitos do titular (art. 18)</h3>
<p>O titular pode obter do controlador, entre outros: confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos ou desatualizados, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informação sobre compartilhamento e revogação do consentimento.</p>

<h3>6. Poder público, ANPD e sanções</h3>
<p>O poder público trata dados para atender sua finalidade pública e executar suas competências legais (art. 23). A <b>Autoridade Nacional de Proteção de Dados (ANPD)</b> fiscaliza e aplica sanções. Entre elas, a multa simples de até <b>2% do faturamento</b> da empresa no Brasil, limitada a <b>R$ 50 milhões por infração</b> (art. 52, II).</p>

<h3>7. Quadro de revisão</h3>
<ul>
<li>Protege pessoa natural. Dado anonimizado, em regra, fica fora.</li>
<li>Dado sensível: raça, religião, política, sindicato, saúde, vida sexual, genético e biométrico.</li>
<li>Controlador decide; operador executa; encarregado é o canal.</li>
<li>Consentimento é uma entre várias bases legais.</li>
<li>Multa de até 2% do faturamento, limitada a R$ 50 milhões por infração.</li>
</ul>`,
    mapa: { t: "LGPD", c: [
      { t: "Alcance", c: [{ t: "Pessoa natural" }, { t: "Exceções do art. 4º" }] },
      { t: "Agentes", c: [{ t: "Controlador decide" }, { t: "Operador executa" }, { t: "Encarregado: canal" }] },
      { t: "Dados", c: [{ t: "Pessoal" }, { t: "Sensível" }, { t: "Anonimizado" }] },
      { t: "Bases e direitos", c: [{ t: "Consentimento e outras" }, { t: "Art. 18" }, { t: "ANPD e multa" }] }
    ] },
    questoes: [
      ce("De acordo com a LGPD, dado biométrico é classificado como dado pessoal sensível.", true, "fácil", "Certo. Art. 5º, II."),
      ce("O consentimento do titular é a única hipótese que autoriza o tratamento de dados pessoais.", false, "fácil", "Errado. O art. 7º prevê várias bases legais, como cumprimento de obrigação legal e execução de políticas públicas."),
      ce("Operador é a pessoa a quem competem as decisões referentes ao tratamento de dados pessoais.", false, "média", "Errado. Essa é a definição de controlador. O operador realiza o tratamento em nome do controlador."),
      ce("A LGPD não se aplica ao tratamento de dados realizado para fins exclusivos de segurança pública.", true, "média", "Certo. Art. 4º, III, a."),
      ce("O número de inscrição de uma empresa no CNPJ é dado pessoal protegido pela LGPD.", false, "média", "Errado. A lei protege dados de pessoa natural."),
      me("Segundo a LGPD, o canal de comunicação entre o controlador, os titulares dos dados e a ANPD é o", ["operador.", "encarregado.", "controlador.", "titular.", "agente de tratamento conjunto."], 1, "fácil", "Alternativa B. Art. 5º, VIII."),
      me("A multa simples prevista na LGPD pode chegar a", ["1% do faturamento, sem limite.", "2% do faturamento, limitada a R$ 50 milhões por infração.", "5% do faturamento, limitada a R$ 100 milhões.", "R$ 10 milhões por infração.", "10% do faturamento anual."], 1, "média", "Alternativa B. Art. 52, II."),
      fc("Pelo princípio da necessidade, o tratamento deve limitar-se ao mínimo necessário para a finalidade.", true, "Certo. Art. 6º, III.",
        "Coletar dados além do que a finalidade exige viola a LGPD, ainda que haja consentimento.",
        "Um cadastro para retirada de senha de atendimento não precisa pedir religião ou renda.",
        "Não confunda necessidade com adequação, que é a compatibilidade com a finalidade informada."),
      fc("O tratamento de dados de crianças exige consentimento específico de ao menos um dos pais ou do responsável.", true, "Certo. Art. 14, § 1º.",
        "O tratamento deve ser feito no melhor interesse da criança.",
        "Um aplicativo escolar precisa do consentimento destacado de um dos pais para coletar dados do aluno.",
        "A lei fala em um dos pais, e não em ambos.")
    ]
  }
  ];

  M.push({ id: "informatica", nome: "Noções de Informática", sigla: "Inf", leis: [LGPD, ASS, PJE],
    topicos: topicos.map(t => Object.assign({ status: "pronto" }, t)) });
})();
