// Informática (PC-TO): aulas e questões da apostila do Aprovadex para o concurso PC-TO. Texto próprio.
(window.MATERIAS = window.MATERIAS || []).push({
 "id": "pcto-informatica",
 "nome": "Informática (PC-TO)",
 "sigla": "Inf",
 "topicos": [
  {
   "id": "pcto-informatica-1",
   "titulo": "Sistema operacional Windows (versões 10 e 11)",
   "base": "Edital PC-TO, item 1 de Informática",
   "status": "pronto",
   "resumo": "<p>O sistema operacional é o programa que administra o hardware (processador, memória, discos, impressora) e oferece uma base para os demais programas funcionarem. O Windows é um sistema operacional <b>proprietário</b>, <b>multitarefa</b> (executa vários programas ao mesmo tempo) e <b>multiusuário</b> (mantém contas separadas no mesmo computador).</p>\n<blockquote>\n<p><b>Mudou.</b> O suporte normal ao Windows 10 terminou em 14 de outubro de 2025. O computador continua funcionando, mas só recebe correções de segurança se estiver no programa ESU (atualizações de segurança estendidas). Para uso pessoal, a Microsoft prorrogou o ESU até 12 de outubro de 2027. O ESU não traz recursos novos.</p>\n</blockquote>\n<h3>1.1 Área de trabalho, janelas, menus e barra de tarefas</h3>\n<p>A <b>área de trabalho</b> (desktop) é a tela inicial, onde ficam ícones, atalhos e a barra de tarefas. Ela também é uma pasta: tudo o que se salva nela fica na pasta &quot;Área de Trabalho&quot; do usuário.</p>\n<p>A <b>barra de tarefas</b> reúne o botão Iniciar, a pesquisa, os programas fixados e abertos, a área de notificação e o relógio. No Windows 11, os ícones vêm centralizados por padrão, e é possível alinhá-los à esquerda nas configurações.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Elemento</th>\n<th>Windows 10</th>\n<th>Windows 11</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Menu Iniciar</td>\n<td>À esquerda, com blocos dinâmicos</td>\n<td>Centralizado, com aplicativos fixados e itens recomendados</td>\n</tr>\n<tr>\n<td>Notificações</td>\n<td>Central de Ações reúne avisos e botões rápidos</td>\n<td>Notificações e Configurações Rápidas ficam em painéis separados</td>\n</tr>\n<tr>\n<td>Organização de janelas</td>\n<td>Encaixe nas bordas e cantos</td>\n<td>Encaixe e layouts prontos (Snap)</td>\n</tr>\n<tr>\n<td>Menu do botão direito</td>\n<td>Lista completa</td>\n<td>Lista reduzida, com &quot;Mostrar mais opções&quot;</td>\n</tr>\n</tbody></table></div>\n<p><b>Janelas.</b> Minimizar tira a janela da tela, mas o programa <b>continua em execução</b>. Maximizar ocupa a tela. Restaurar volta ao tamanho anterior. Fechar encerra a janela. Arrastar a janela para a lateral a encaixa em metade da tela.</p>\n<p><b>Áreas de trabalho virtuais</b> são ambientes separados para agrupar janelas. Não são contas de usuário: os arquivos e os programas instalados são os mesmos.</p>\n<p><b>Atalho</b> é um arquivo pequeno (.lnk) que aponta para outro item. Excluir o atalho não exclui o programa ou o arquivo original. Se o original for apagado, o atalho deixa de funcionar.</p>\n<h4>Atalhos de teclado que mais importam</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Teclas</th>\n<th>Ação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Win + E</td>\n<td>Abre o Explorador de Arquivos</td>\n</tr>\n<tr>\n<td>Win + D</td>\n<td>Mostra a área de trabalho; de novo, restaura as janelas</td>\n</tr>\n<tr>\n<td>Win + M</td>\n<td>Minimiza todas as janelas</td>\n</tr>\n<tr>\n<td>Win + L</td>\n<td>Bloqueia o computador</td>\n</tr>\n<tr>\n<td>Win + I</td>\n<td>Abre as Configurações</td>\n</tr>\n<tr>\n<td>Win + R</td>\n<td>Abre a caixa Executar</td>\n</tr>\n<tr>\n<td>Win + S</td>\n<td>Abre a pesquisa</td>\n</tr>\n<tr>\n<td>Win + V</td>\n<td>Abre o histórico da área de transferência</td>\n</tr>\n<tr>\n<td>Win + X</td>\n<td>Abre o menu de ferramentas avançadas</td>\n</tr>\n<tr>\n<td>Win + P</td>\n<td>Escolhe o modo de projeção em outra tela</td>\n</tr>\n<tr>\n<td>Win + Shift + S</td>\n<td>Captura parte da tela</td>\n</tr>\n<tr>\n<td>Win + Tab</td>\n<td>Abre a Visão de Tarefas</td>\n</tr>\n<tr>\n<td>Win + Ctrl + D</td>\n<td>Cria uma área de trabalho virtual</td>\n</tr>\n<tr>\n<td>Win + setas</td>\n<td>Encaixa, maximiza ou minimiza a janela</td>\n</tr>\n<tr>\n<td>Win + Z (Windows 11)</td>\n<td>Mostra os layouts de encaixe</td>\n</tr>\n<tr>\n<td>Alt + Tab</td>\n<td>Alterna entre janelas abertas</td>\n</tr>\n<tr>\n<td>Alt + F4</td>\n<td>Fecha a janela ativa</td>\n</tr>\n<tr>\n<td>Ctrl + Shift + Esc</td>\n<td>Abre o Gerenciador de Tarefas diretamente</td>\n</tr>\n<tr>\n<td>Ctrl + Alt + Del</td>\n<td>Abre tela com bloquear, sair e Gerenciador de Tarefas</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> A alternativa troca Win + D (mostrar a área de trabalho) por Win + E (Explorador), ou diz que Win + L &quot;encerra a sessão&quot;. Win + L apenas bloqueia: os programas continuam abertos.</p>\n</blockquote>\n<h3>1.2 Pastas e arquivos</h3>\n<p><b>Arquivo</b> é um conjunto de dados com nome e, normalmente, extensão. <b>Pasta</b> (diretório) organiza arquivos e outras pastas. O <b>caminho</b> mostra a localização, como <code>C:\\Casos\\2027\\relatorio.docx</code>. A <b>extensão</b> indica o tipo: .docx, .xlsx, .pdf, .jpg, .exe, .zip.</p>\n<p>O Windows pode ocultar as extensões conhecidas. Um arquivo chamado <code>foto.jpg.exe</code> pode aparecer como <code>foto.jpg</code> e ser um programa. Por isso, exibir as extensões (Explorador, menu Visualizar/Exibir) é medida de segurança. Mudar a extensão pelo nome <b>não converte</b> o conteúdo.</p>\n<p><b>Nomes.</b> Não podem conter <code>\\ / : * ? &quot; &lt; &gt; |</code>. Em geral, o Windows não diferencia maiúsculas de minúsculas: na mesma pasta não cabem <code>Laudo.pdf</code> e <code>laudo.pdf</code>.</p>\n<h4>Copiar, mover, renomear e excluir</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Ação</th>\n<th>Como fazer</th>\n<th>Resultado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Copiar</td>\n<td>Ctrl + C e Ctrl + V</td>\n<td>O original permanece</td>\n</tr>\n<tr>\n<td>Mover</td>\n<td>Ctrl + X e Ctrl + V</td>\n<td>O original sai da origem quando se cola</td>\n</tr>\n<tr>\n<td>Desfazer</td>\n<td>Ctrl + Z</td>\n<td>Reverte a última operação possível</td>\n</tr>\n<tr>\n<td>Renomear</td>\n<td>F2</td>\n<td>Edita o nome</td>\n</tr>\n<tr>\n<td>Nova pasta</td>\n<td>Ctrl + Shift + N</td>\n<td>Cria pasta no local aberto</td>\n</tr>\n<tr>\n<td>Propriedades</td>\n<td>Alt + Enter</td>\n<td>Mostra tamanho, datas, atributos e segurança</td>\n</tr>\n<tr>\n<td>Excluir</td>\n<td>Del</td>\n<td>Envia para a Lixeira</td>\n</tr>\n<tr>\n<td>Excluir direto</td>\n<td>Shift + Del</td>\n<td>Não passa pela Lixeira</td>\n</tr>\n</tbody></table></div>\n<p><b>Arrastar com o mouse</b> depende da unidade:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Situação</th>\n<th>Efeito padrão</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Mesma unidade (C: para C:)</td>\n<td><b>Move</b></td>\n</tr>\n<tr>\n<td>Unidades diferentes (C: para E:)</td>\n<td><b>Copia</b></td>\n</tr>\n<tr>\n<td>Com Ctrl pressionado</td>\n<td>Copia</td>\n</tr>\n<tr>\n<td>Com Shift pressionado</td>\n<td>Move</td>\n</tr>\n<tr>\n<td>Com Alt pressionado</td>\n<td>Cria atalho</td>\n</tr>\n</tbody></table></div>\n<p><b>Seleção.</b> Shift + clique seleciona um intervalo contínuo; Ctrl + clique seleciona itens alternados; Ctrl + A seleciona tudo no Explorador.</p>\n<p><b>Lixeira.</b> Guarda itens excluídos de discos internos e permite restaurá-los ao local de origem. Em regra, não recebe arquivos excluídos de pen drive ou de pasta de rede: nesses casos, a exclusão é direta. Mesmo após esvaziar a Lixeira, os dados podem ser recuperáveis por perícia enquanto não forem sobrescritos ou descartados pelo próprio disco, o que é comum em SSD.</p>\n<p><b>Localização.</b> A pesquisa do Explorador aceita curingas: <code>*</code> substitui vários caracteres e <code>?</code> substitui um. <code>rel*.pdf</code> encontra <code>relatorio.pdf</code> e <code>rel01.pdf</code>; <code>rel0?.pdf</code> encontra <code>rel01.pdf</code>, mas não <code>rel010.pdf</code>.</p>\n<p><b>Compactação.</b> O formato .zip é aberto pelo próprio Windows. Compactar junta arquivos e reduz espaço <b>sem perda de dados</b>. Fotos .jpg e vídeos .mp4 já são comprimidos, por isso quase não diminuem. O Windows 11 atualizado também trabalha com formatos como .7z e .tar e extrai .rar. Compactar não é o mesmo que criptografar.</p>\n<h4>Permissões de arquivos e pastas</h4>\n<p>Em discos com sistema de arquivos <b>NTFS</b>, cada item pode ter permissões por usuário ou grupo (Propriedades, guia Segurança).</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Permissão</th>\n<th>O que permite</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Leitura</td>\n<td>Ver o conteúdo e os atributos</td>\n</tr>\n<tr>\n<td>Leitura e execução</td>\n<td>Ler e executar programas</td>\n</tr>\n<tr>\n<td>Listar conteúdo da pasta</td>\n<td>Ver os nomes dos itens (só pastas)</td>\n</tr>\n<tr>\n<td>Gravação</td>\n<td>Criar e alterar, sem necessariamente poder excluir</td>\n</tr>\n<tr>\n<td>Modificar</td>\n<td>Ler, gravar e excluir</td>\n</tr>\n<tr>\n<td>Controle total</td>\n<td>Tudo, inclusive mudar permissões e assumir a propriedade</td>\n</tr>\n</tbody></table></div>\n<p>Regras que resolvem questões:</p>\n<ol>\n<li>As permissões de vários grupos <b>se somam</b>.</li>\n<li>No mesmo nível, <b>negar prevalece sobre permitir</b>.</li>\n<li>A permissão <b>explícita</b> (definida no próprio item) prevalece sobre a <b>herdada</b> da pasta superior.</li>\n<li>No acesso pela rede, vale a combinação <b>mais restritiva</b> entre a permissão de compartilhamento e a do NTFS.</li>\n<li>FAT32 e exFAT, comuns em pen drives, não têm essas permissões. O FAT32 ainda limita cada arquivo a pouco menos de 4 GB.</li>\n</ol>\n<p>Os atributos &quot;somente leitura&quot; e &quot;oculto&quot; não são proteção de sigilo: qualquer usuário com acesso pode desmarcá-los ou exibir itens ocultos.</p>\n<h3>1.3 Configurações básicas</h3>\n<p><b>Tela</b> (Configurações &gt; Sistema &gt; Tela): resolução, escala, orientação, luz noturna e uso de vários monitores. Com dois monitores, &quot;Duplicar&quot; mostra a mesma imagem e &quot;Estender&quot; aumenta a área de trabalho.</p>\n<p><b>Impressão</b> (Configurações &gt; Bluetooth e dispositivos &gt; Impressoras e scanners, no 11; Configurações &gt; Dispositivos, no 10): instalar impressora, definir a padrão e abrir a <b>fila</b>, onde se pausam ou cancelam documentos. O Windows pode gerenciar a impressora padrão automaticamente, usando a última utilizada no local.</p>\n<h4>Contas de usuário</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Características</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Administrador</td>\n<td>Instala programas para todos, altera configurações do sistema e outras contas</td>\n</tr>\n<tr>\n<td>Usuário padrão</td>\n<td>Usa programas e muda as próprias preferências; precisa de senha de administrador para mudanças amplas</td>\n</tr>\n<tr>\n<td>Conta Microsoft</td>\n<td>Login por e-mail; sincroniza configurações e OneDrive</td>\n</tr>\n<tr>\n<td>Conta local</td>\n<td>Existe apenas naquele computador</td>\n</tr>\n</tbody></table></div>\n<p>O tipo de privilégio (administrador ou padrão) é independente de a conta ser Microsoft ou local. O <b>Controle de Conta de Usuário (UAC)</b> pede confirmação antes de mudanças que exigem privilégio. O <b>Windows Hello</b> permite entrar com PIN, rosto ou digital. O PIN fica vinculado ao dispositivo, enquanto a senha da conta Microsoft serve em qualquer lugar.</p>\n<p><b>Rede.</b> No perfil <b>público</b>, o computador fica oculto para outros da rede; é o indicado para aeroportos e cafés. No perfil <b>privado</b>, permite-se a descoberta e o compartilhamento em rede confiável. O nome confunde: &quot;público&quot; aqui é o perfil mais protegido.</p>\n<p><b>Atualizações</b> (Windows Update). As <b>de qualidade</b> trazem correções e segurança, com lançamento mensal regular. As <b>de recursos</b> trazem novidades e costumam ser anuais. É possível pausar por um tempo limitado e definir o horário ativo, para evitar reinício durante o trabalho.</p>\n<p><b>Ferramentas de proteção.</b> Segurança do Windows (antivírus Defender), Firewall do Windows e criptografia de disco (<b>BitLocker</b> ou criptografia do dispositivo).</p>\n<blockquote>\n<p><b>Na investigação.</b> Um computador ligado e desbloqueado pode ter o disco criptografado com BitLocker. Se for desligado, o conteúdo pode ficar inacessível sem a chave de recuperação. Essa é uma das razões para não desligar equipamento apreendido por impulso (tópico 7).</p>\n</blockquote>",
   "mapa": {
    "t": "Sistema operacional Windows (versões 10 e 11)",
    "c": [
     {
      "t": "Área de trabalho, janelas, menus e barra de tarefas"
     },
     {
      "t": "Pastas e arquivos"
     },
     {
      "t": "Configurações básicas"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "No Windows 11, uma investigadora precisa se afastar da mesa por alguns minutos, sem encerrar os programas abertos, mas impedindo o uso do computador por outra pessoa. O atalho de teclado adequado é",
     "alternativas": [
      "Win + D.",
      "Win + L.",
      "Alt + F4.",
      "Win + E.",
      "Win + M."
     ],
     "gabarito": 1,
     "comentario": "Win + L bloqueia a sessão e mantém os programas em execução. Win + D mostra a área de trabalho, Win + E abre o Explorador, Alt + F4 fecha a janela ativa e Win + M minimiza tudo, sem proteger o acesso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No Explorador de Arquivos do Windows, com a configuração padrão, um usuário arrasta com o mouse, sem pressionar tecla, um arquivo da pasta C:\\Casos para a pasta C:\\Arquivo e, em seguida, outro arquivo de C:\\Casos para o pen drive E:. As operações realizadas são, respectivamente,",
     "alternativas": [
      "mover e mover.",
      "criar atalho e copiar.",
      "mover e copiar.",
      "copiar e mover.",
      "copiar e copiar."
     ],
     "gabarito": 2,
     "comentario": "Na mesma unidade, arrastar move. Entre unidades diferentes, arrastar copia. Ctrl força a cópia e Shift força a movimentação.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma pasta localizada em disco NTFS, um usuário pertence a dois grupos. No mesmo nível de definição, o grupo 1 tem permissão explícita de leitura, e o grupo 2 tem negação explícita de leitura. Nesse caso, o usuário",
     "alternativas": [
      "não poderá ler a pasta, salvo se a renomear.",
      "poderá ler a pasta, desde que ela não esteja oculta.",
      "poderá ler a pasta, pois vale o primeiro grupo.",
      "poderá ler a pasta, pois as permissões se somam.",
      "não poderá ler a pasta, pois a negação prevalece."
     ],
     "gabarito": 4,
     "comentario": "As permissões dos grupos se somam, mas, no mesmo nível, a negação prevalece sobre a permissão. O atributo oculto não interfere no direito de leitura.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Acerca de atalhos no Windows, assinale a opção correta.",
     "alternativas": [
      "A exclusão do arquivo de destino mantém o atalho funcional.",
      "O atalho só pode ser criado na área de trabalho.",
      "O atalho contém uma cópia integral do arquivo de destino.",
      "A exclusão do atalho não remove o arquivo de destino.",
      "A cópia do atalho para um pen drive leva junto o arquivo de destino."
     ],
     "gabarito": 3,
     "comentario": "O atalho é um pequeno arquivo que aponta para outro item. Apagá-lo não afeta o destino; apagar o destino deixa o atalho sem função. Copiar só o atalho não leva o conteúdo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma pasta contém os arquivos laudo1.pdf, laudo12.pdf, laudo2.docx e laudoA.pdf. Uma pesquisa por laudo?.pdf nessa pasta retornará",
     "alternativas": [
      "laudo1.pdf e laudoA.pdf.",
      "somente laudo1.pdf.",
      "laudo1.pdf e laudo2.docx.",
      "laudo1.pdf, laudo12.pdf e laudoA.pdf.",
      "todos os quatro arquivos."
     ],
     "gabarito": 0,
     "comentario": "O sinal de interrogação substitui um único caractere, seja número ou letra. O arquivo laudo12.pdf tem dois caracteres no lugar do curinga, e laudo2.docx tem outra extensão.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Ao conectar um notebook funcional ao Wi-Fi de um aeroporto, o usuário deve escolher, no Windows, o perfil de rede que torna o computador menos visível aos demais dispositivos. Trata-se do perfil",
     "alternativas": [
      "compartilhado.",
      "público.",
      "de administrador.",
      "de domínio.",
      "privado."
     ],
     "gabarito": 1,
     "comentario": "O perfil público é o mais restritivo e serve para redes não confiáveis. O perfil privado permite a descoberta do computador e o compartilhamento em redes confiáveis.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um arquivo foi selecionado em um disco interno, e o usuário pressionou Shift + Del, confirmando a operação. Nessa situação, o arquivo",
     "alternativas": [
      "foi excluído sem passar pela Lixeira.",
      "foi enviado à Lixeira e pode ser restaurado.",
      "foi movido para a área de transferência.",
      "teve o conteúdo necessariamente sobrescrito no disco.",
      "ficou oculto na pasta de origem."
     ],
     "gabarito": 0,
     "comentario": "Shift + Del exclui sem usar a Lixeira. Isso não significa que os dados foram sobrescritos: a recuperação por ferramenta própria ainda pode ser possível, conforme o tipo de disco.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação às contas de usuário e à autenticação no Windows, assinale a opção correta.",
     "alternativas": [
      "Toda conta Microsoft tem privilégio de administrador.",
      "O usuário padrão pode instalar programas para todos sem autorização.",
      "A conta local exige endereço de e-mail da Microsoft.",
      "O Controle de Conta de Usuário substitui o antivírus.",
      "O PIN do Windows Hello é vinculado ao dispositivo em que foi criado."
     ],
     "gabarito": 4,
     "comentario": "O PIN vale para aquele dispositivo. O privilégio de administrador independe de a conta ser local ou Microsoft, e o UAC apenas pede autorização para mudanças que exigem privilégio.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-2",
   "titulo": "Microsoft 365",
   "base": "Edital PC-TO, item 2 de Informática",
   "status": "pronto",
   "resumo": "<p>O Microsoft 365 é o serviço por assinatura que reúne Word, Excel, PowerPoint, Outlook, OneDrive, Teams e outros. Os aplicativos existem em três formas: instalados no computador, na web (navegador) e no celular. A versão web tem menos recursos.</p>\n<p>Com o arquivo no OneDrive ou SharePoint, funcionam o <b>Salvamento Automático</b>, a <b>coautoria</b> (várias pessoas editando ao mesmo tempo) e o <b>histórico de versões</b>. O Copilot é o assistente de inteligência artificial integrado, disponível conforme o plano.</p>\n<p><b>Atalhos comuns na versão em português do Brasil.</b> Atenção, porque são diferentes dos atalhos em inglês:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Teclas</th>\n<th>Word</th>\n<th>Excel</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Ctrl + N</td>\n<td>Negrito</td>\n<td>Negrito</td>\n</tr>\n<tr>\n<td>Ctrl + I</td>\n<td>Itálico</td>\n<td>Itálico</td>\n</tr>\n<tr>\n<td>Ctrl + S</td>\n<td>Sublinhado</td>\n<td>Sublinhado</td>\n</tr>\n<tr>\n<td>Ctrl + B</td>\n<td>Salvar</td>\n<td>Salvar</td>\n</tr>\n<tr>\n<td>Ctrl + O</td>\n<td>Novo</td>\n<td>Novo</td>\n</tr>\n<tr>\n<td>Ctrl + A</td>\n<td>Abrir</td>\n<td>Abrir</td>\n</tr>\n<tr>\n<td>Ctrl + T</td>\n<td>Selecionar tudo</td>\n<td>Selecionar tudo</td>\n</tr>\n<tr>\n<td>Ctrl + L</td>\n<td>Localizar</td>\n<td>Localizar</td>\n</tr>\n<tr>\n<td>Ctrl + U</td>\n<td>Substituir</td>\n<td>Substituir</td>\n</tr>\n<tr>\n<td>Ctrl + P</td>\n<td>Imprimir</td>\n<td>Imprimir</td>\n</tr>\n<tr>\n<td>F12</td>\n<td>Salvar como</td>\n<td>Salvar como</td>\n</tr>\n<tr>\n<td>F7</td>\n<td>Ortografia</td>\n<td>Ortografia</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> A alternativa afirma que Ctrl + S salva o documento no Word em português. Não: Ctrl + S sublinha e Ctrl + B salva. Em muitos outros programas, Ctrl + S salva, e daí vem a confusão.</p>\n</blockquote>\n<h3>2.1 Word</h3>\n<p><b>Área de trabalho.</b> A Faixa de Opções organiza comandos em guias, e cada guia tem grupos. A Barra de Acesso Rápido guarda botões escolhidos pelo usuário. A barra de status mostra página, número de palavras, idioma e zoom.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Guia</th>\n<th>O que procurar nela</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Arquivo</td>\n<td>Salvar, exportar, imprimir, informações, opções</td>\n</tr>\n<tr>\n<td>Página Inicial</td>\n<td>Fonte, parágrafo, estilos, localizar e substituir</td>\n</tr>\n<tr>\n<td>Inserir</td>\n<td>Tabela, imagem, link, cabeçalho, rodapé, número de página, quebra de página</td>\n</tr>\n<tr>\n<td>Design</td>\n<td>Temas, marca-d&#39;água, cor e borda da página</td>\n</tr>\n<tr>\n<td>Layout</td>\n<td>Margens, orientação, tamanho, colunas, quebras, recuo e espaçamento</td>\n</tr>\n<tr>\n<td>Referências</td>\n<td>Sumário, notas de rodapé, citações, legendas, índice</td>\n</tr>\n<tr>\n<td>Correspondências</td>\n<td>Mala direta, envelopes, etiquetas</td>\n</tr>\n<tr>\n<td>Revisão</td>\n<td>Ortografia, comentários, controlar alterações, comparar, restringir edição</td>\n</tr>\n<tr>\n<td>Exibir</td>\n<td>Modos de exibição, régua, zoom, janelas, macros</td>\n</tr>\n</tbody></table></div>\n<p><b>Selecionar com o mouse.</b> Dois cliques selecionam a palavra; três cliques, o parágrafo; Ctrl + clique, a frase. Na margem esquerda, um clique seleciona a linha, dois o parágrafo e três o documento.</p>\n<p><b>Margens, recuo e tabulação.</b> São coisas diferentes:</p>\n<ul>\n<li><b>Margem</b> é a distância entre o texto e a borda do papel. Vale para a página ou seção.</li>\n<li><b>Recuo</b> desloca o <b>parágrafo</b> em relação à margem. Pode ser à esquerda, à direita, da <b>primeira linha</b> ou <b>deslocado</b> (todas as linhas, menos a primeira).</li>\n<li><b>Tabulação</b> marca posições na linha, alcançadas com a tecla Tab. Pode ser esquerda, centralizada, direita, decimal (alinha pela vírgula) ou barra (desenha linha vertical).</li>\n</ul>\n<p><b>Espaçamento.</b> Entre linhas (simples, 1,5, duplo, exatamente) e antes ou depois do parágrafo. Teclar Enter várias vezes para afastar parágrafos é má prática.</p>\n<p><b>Alinhamento.</b> Ctrl + Q à esquerda, Ctrl + E centralizado, Ctrl + G à direita, Ctrl + J justificado.</p>\n<h4>Enter e quebras</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Comando</th>\n<th>Efeito</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Enter</td>\n<td>Novo parágrafo</td>\n</tr>\n<tr>\n<td>Shift + Enter</td>\n<td>Nova linha no mesmo parágrafo</td>\n</tr>\n<tr>\n<td>Ctrl + Enter</td>\n<td>Quebra de página</td>\n</tr>\n<tr>\n<td>Quebra de seção (Layout &gt; Quebras)</td>\n<td>Permite formatação de página diferente em cada parte</td>\n</tr>\n</tbody></table></div>\n<p>A <b>quebra de seção</b> é a chave de muitas questões. Para ter uma página em paisagem no meio de um documento em retrato, numeração que recomeça ou cabeçalhos diferentes, é preciso criar seções. Pode ser próxima página, contínua, página par ou página ímpar.</p>\n<p><b>Cabeçalho e rodapé.</b> As opções são: primeira página diferente, páginas pares e ímpares diferentes e <b>Vincular ao Anterior</b>. Enquanto o vínculo estiver ativo, mudar o cabeçalho de uma seção muda o da anterior também.</p>\n<p><b>Listas e colunas.</b> Listas podem ter marcadores, números ou vários níveis. Colunas (Layout) distribuem o texto como em jornal; a quebra de coluna força a passagem para a seguinte.</p>\n<p><b>Tabelas.</b> É possível mesclar e dividir células, classificar, converter texto em tabela e o inverso, repetir a linha de cabeçalho em cada página e usar fórmulas simples, como <code>=SUM(ABOVE)</code>. O resultado não se atualiza sozinho: é preciso atualizar o campo com F9.</p>\n<p><b>Estilos e modelos.</b> Estilo é um conjunto de formatações com nome, como Título 1. Alterar o estilo muda <b>todos</b> os trechos que o usam. O <b>sumário automático</b> depende dos estilos de título e precisa ser atualizado após mudanças. <b>Modelo</b> (.dotx, ou .dotm com macros) serve de base para documentos novos: ao abri-lo, cria-se um documento sem alterar o modelo.</p>\n<p><b>Pincel de Formatação.</b> Copia a formatação, não o texto. Um clique aplica uma vez; dois cliques mantêm o pincel ativo até Esc.</p>\n<p><b>Revisão.</b> &quot;Controlar Alterações&quot; registra inclusões, exclusões e mudanças de formato, para aceitar ou rejeitar. Comentário não altera o texto. &quot;Comparar&quot; mostra diferenças entre duas versões.</p>\n<p><b>Extensões e PDF.</b> .docx é o padrão; .docm contém macros. Para PDF: Arquivo &gt; Exportar, ou Salvar como. O Word também abre PDF e o converte em documento editável, com possível perda de layout.</p>\n<blockquote>\n<p><b>Na investigação.</b> Antes de divulgar um documento, verifique autor, comentários e alterações controladas: Arquivo &gt; Informações &gt; Verificar se há Problemas &gt; Inspecionar Documento. Um relatório pode revelar em metadados o que o texto omitiu.</p>\n</blockquote>\n<h3>2.2 Excel</h3>\n<p><b>Estrutura.</b> O arquivo é a <b>pasta de trabalho</b> (.xlsx), composta de <b>planilhas</b> (abas). Cada planilha tem 1.048.576 linhas e 16.384 colunas (até XFD). A <b>célula</b> é o cruzamento, como B3. A <b>barra de fórmulas</b> mostra o conteúdo real da célula, e a célula mostra o resultado.</p>\n<h4>Deslocar e selecionar</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Teclas</th>\n<th>Ação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Enter / Tab</td>\n<td>Confirma e vai para baixo / para a direita</td>\n</tr>\n<tr>\n<td>Ctrl + seta</td>\n<td>Vai até a borda do bloco de dados</td>\n</tr>\n<tr>\n<td>Ctrl + Home</td>\n<td>Vai para A1</td>\n</tr>\n<tr>\n<td>Ctrl + End</td>\n<td>Vai para a última célula usada</td>\n</tr>\n<tr>\n<td>Ctrl + Espaço</td>\n<td>Seleciona a coluna</td>\n</tr>\n<tr>\n<td>Shift + Espaço</td>\n<td>Seleciona a linha</td>\n</tr>\n<tr>\n<td>Ctrl + clique</td>\n<td>Seleciona células não vizinhas</td>\n</tr>\n<tr>\n<td>F2</td>\n<td>Edita a célula</td>\n</tr>\n<tr>\n<td>Alt + Enter</td>\n<td>Quebra linha dentro da célula</td>\n</tr>\n<tr>\n<td>Ctrl + ;</td>\n<td>Insere a data atual fixa</td>\n</tr>\n<tr>\n<td>Ctrl + 1</td>\n<td>Formata células</td>\n</tr>\n<tr>\n<td>Ctrl + Shift + L</td>\n<td>Liga ou desliga o filtro</td>\n</tr>\n</tbody></table></div>\n<p><b>Tipos de dado.</b> Número e data alinham-se à direita; texto, à esquerda. Data é um <b>número de série</b>: 1 corresponde a 1/1/1900. Por isso <code>=B1-A1</code> entre datas resulta em dias. Para guardar CPF ou telefone com zero à esquerda, use formato Texto ou comece com apóstrofo.</p>\n<p><b>Fórmulas</b> começam com <code>=</code>. A ordem de cálculo é: parênteses, porcentagem, potência (^), multiplicação e divisão, soma e subtração, concatenação (&amp;) e comparação (=, &gt;, &lt;, &gt;=, &lt;=, &lt;&gt;). Assim, <code>=2+3*2^2</code> resulta em 14.</p>\n<p>Em referências, <code>:</code> indica intervalo e <code>;</code> separa itens. <code>=SOMA(A1:A5)</code> soma cinco células; <code>=SOMA(A1;A5)</code> soma duas. Para outra planilha usa-se <code>Plan2!B4</code>.</p>\n<h4>Referência relativa, absoluta e mista</h4>\n<p>O cifrão trava o que vem logo depois dele. A tecla F4 alterna as formas.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Forma</th>\n<th>Tipo</th>\n<th>Ao copiar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A1</td>\n<td>Relativa</td>\n<td>Linha e coluna mudam</td>\n</tr>\n<tr>\n<td>$A$1</td>\n<td>Absoluta</td>\n<td>Nada muda</td>\n</tr>\n<tr>\n<td>$A1</td>\n<td>Mista</td>\n<td>Coluna travada, linha muda</td>\n</tr>\n<tr>\n<td>A$1</td>\n<td>Mista</td>\n<td>Linha travada, coluna muda</td>\n</tr>\n</tbody></table></div>\n<p><b>Exemplo.</b> Em C2 há <code>=A2*$F$1+B$1</code>. Copiada para D4 (uma coluna à direita, duas linhas abaixo), torna-se <code>=B4*$F$1+C$1</code>. Faça sempre em duas etapas: quantas colunas andou, quantas linhas andou, e aplique só ao que não tem cifrão.</p>\n<p><b>Copiar e recortar são diferentes</b>: ao <b>mover</b> (recortar) a fórmula, as referências não mudam.</p>\n<h4>Funções principais</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Função</th>\n<th>O que faz</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>SOMA, MULT</td>\n<td>Soma e multiplica</td>\n</tr>\n<tr>\n<td>ARRED(n; casas)</td>\n<td>Arredonda</td>\n</tr>\n<tr>\n<td>MOD(n; divisor)</td>\n<td>Resto da divisão</td>\n</tr>\n<tr>\n<td>MÉDIA, MED</td>\n<td>Média aritmética e mediana</td>\n</tr>\n<tr>\n<td>MODO.ÚNICO</td>\n<td>Valor mais frequente</td>\n</tr>\n<tr>\n<td>MÁXIMO, MÍNIMO</td>\n<td>Maior e menor</td>\n</tr>\n<tr>\n<td>MAIOR(int; k), MENOR(int; k)</td>\n<td>k-ésimo maior ou menor</td>\n</tr>\n<tr>\n<td>CONT.NÚM</td>\n<td>Conta células com números</td>\n</tr>\n<tr>\n<td>CONT.VALORES</td>\n<td>Conta células não vazias</td>\n</tr>\n<tr>\n<td>CONTAR.VAZIO</td>\n<td>Conta células vazias</td>\n</tr>\n<tr>\n<td>CONT.SE(int; critério)</td>\n<td>Conta o que atende a um critério</td>\n</tr>\n<tr>\n<td>CONT.SES</td>\n<td>Conta com vários critérios simultâneos</td>\n</tr>\n<tr>\n<td>SOMASE(int; critério; int_soma)</td>\n<td>Soma com um critério</td>\n</tr>\n<tr>\n<td>SOMASES(int_soma; int1; crit1; ...)</td>\n<td>Soma com vários critérios</td>\n</tr>\n<tr>\n<td>HOJE(), AGORA()</td>\n<td>Data atual; data e hora atuais</td>\n</tr>\n<tr>\n<td>DIA, MÊS, ANO</td>\n<td>Partes da data</td>\n</tr>\n<tr>\n<td>DIATRABALHOTOTAL</td>\n<td>Dias úteis entre datas</td>\n</tr>\n<tr>\n<td>SE(teste; se_verdadeiro; se_falso)</td>\n<td>Decide entre dois resultados</td>\n</tr>\n<tr>\n<td>E, OU, NÃO</td>\n<td>Combinam testes lógicos</td>\n</tr>\n<tr>\n<td>SEERRO(valor; alternativa)</td>\n<td>Troca erro por outro valor</td>\n</tr>\n<tr>\n<td>ESQUERDA, DIREITA, EXT.TEXTO</td>\n<td>Extraem partes de texto</td>\n</tr>\n<tr>\n<td>CONCAT, UNIRTEXTO, &amp;</td>\n<td>Juntam textos</td>\n</tr>\n<tr>\n<td>NÚM.CARACT</td>\n<td>Conta caracteres</td>\n</tr>\n<tr>\n<td>ARRUMAR</td>\n<td>Remove espaços excedentes</td>\n</tr>\n<tr>\n<td>MAIÚSCULA, MINÚSCULA, PRI.MAIÚSCULA</td>\n<td>Mudam a caixa</td>\n</tr>\n</tbody></table></div>\n<p>Observe a <b>ordem invertida</b>: em SOMASE, o intervalo da soma vem por último; em SOMASES, vem primeiro. MÉDIA ignora células vazias, mas considera as que contêm zero.</p>\n<h4>Funções de procura</h4>\n<p><code>=PROCV(valor; tabela; nº_coluna; FALSO)</code> procura na <b>primeira coluna</b> da tabela e devolve o conteúdo da coluna indicada, sempre à direita. O último argumento <code>FALSO</code> exige correspondência exata. <b>Omitido, vale VERDADEIRO</b>, que faz correspondência aproximada e exige a primeira coluna em ordem crescente. PROCH faz o mesmo na horizontal.</p>\n<p><code>=PROCX(valor; onde_procurar; o_que_retornar; se_não_encontrar)</code> é mais nova: procura para qualquer lado e usa correspondência <b>exata por padrão</b>. ÍNDICE com CORRESP também permite buscar à esquerda.</p>\n<p><b>Exemplo.</b> Em A2:C100 estão placa, modelo e proprietário. <code>=PROCV(&quot;ABC1D23&quot;;A2:C100;3;FALSO)</code> devolve o proprietário. Para achar a placa a partir do proprietário, PROCV não serve, porque a placa está à esquerda; use PROCX.</p>\n<h4>Erros</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Erro</th>\n<th>Causa comum</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>#DIV/0!</td>\n<td>Divisão por zero ou célula vazia</td>\n</tr>\n<tr>\n<td>#N/D</td>\n<td>Valor procurado não encontrado</td>\n</tr>\n<tr>\n<td>#NOME?</td>\n<td>Nome de função errado ou texto sem aspas</td>\n</tr>\n<tr>\n<td>#REF!</td>\n<td>Referência a célula que foi excluída</td>\n</tr>\n<tr>\n<td>#VALOR!</td>\n<td>Tipo de dado inadequado, como somar texto com +</td>\n</tr>\n<tr>\n<td>#NÚM!</td>\n<td>Número inválido para o cálculo</td>\n</tr>\n<tr>\n<td>#NULO!</td>\n<td>Interseção inexistente entre intervalos</td>\n</tr>\n<tr>\n<td>#####</td>\n<td>Coluna estreita ou data negativa; não é erro de cálculo</td>\n</tr>\n</tbody></table></div>\n<h4>Recursos de dados</h4>\n<ul>\n<li><b>Classificar</b> muda a ordem das linhas, por um ou mais níveis. Selecionar só uma coluna e classificá-la sozinha desmonta os registros.</li>\n<li><b>Filtrar</b> apenas oculta as linhas que não atendem ao critério. Nada é apagado.</li>\n<li><b>Validação de dados</b> limita o que pode ser digitado, como uma lista suspensa. Por si só, não corrige o que já estava na célula.</li>\n<li><b>Formatação condicional</b> muda a aparência conforme o valor, sem alterar o conteúdo.</li>\n<li><b>Congelar painéis</b> (Exibir) mantém títulos visíveis ao rolar.</li>\n<li><b>Remover duplicadas</b> exclui linhas repetidas. Faça cópia antes.</li>\n<li><b>Texto para Colunas</b> divide um texto em várias colunas por separador.</li>\n<li><b>Tabela dinâmica</b> resume grandes volumes, com campos em Filtros, Colunas, Linhas e Valores. Não altera a base. Em regra, precisa ser atualizada quando os dados mudam (Atualizar); versões recentes oferecem atualização automática.</li>\n<li><b>Importação</b> (Dados &gt; Obter Dados) traz CSV, texto, web, PDF e bancos de dados. No CSV, os campos são separados por vírgula ou ponto e vírgula, e não há formatação nem fórmulas.</li>\n</ul>\n<p><b>Gráficos.</b> Colunas e barras comparam categorias; linhas mostram evolução no tempo; pizza mostra partes de um todo com uma série; dispersão mostra a relação entre duas variáveis numéricas. O gráfico permanece ligado aos dados e muda com eles.</p>\n<blockquote>\n<p><b>Na investigação.</b> Uma planilha com extrato telefônico ou bancário se analisa com filtro, CONT.SES e tabela dinâmica: quantas chamadas por número, em que horários, qual o total por favorecido. Trabalhe sempre numa cópia, nunca no arquivo original recebido.</p>\n</blockquote>\n<h3>2.3 PowerPoint</h3>\n<p>Uma <b>apresentação</b> (.pptx) é formada por <b>slides</b>. O arquivo .ppsx abre diretamente em exibição; .potx é modelo.</p>\n<p><b>Criação e edição.</b> Ctrl + M cria slide. O <b>layout</b> define a posição dos espaços reservados. O <b>tema</b> define cores, fontes e efeitos. O <b>Slide Mestre</b> (Exibir) controla a aparência de todos os slides ligados a ele: para pôr um brasão em todos, insira-o no mestre, uma única vez. <b>Seções</b> agrupam slides.</p>\n<p><b>Transição e animação.</b> A <b>transição</b> ocorre na passagem <b>entre slides</b>. A <b>animação</b> se aplica a <b>objetos dentro do slide</b> (texto, imagem, gráfico) e pode ser de entrada, ênfase, saída ou trajetória. A troca desses conceitos é a pegadinha clássica.</p>\n<h4>Modos de exibição</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Modo</th>\n<th>Uso</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Normal</td>\n<td>Edição de cada slide</td>\n</tr>\n<tr>\n<td>Estrutura de Tópicos</td>\n<td>Ver e editar o texto em tópicos</td>\n</tr>\n<tr>\n<td>Classificação de Slides</td>\n<td>Miniaturas; reordenar slides</td>\n</tr>\n<tr>\n<td>Anotações</td>\n<td>Slide com as notas do orador</td>\n</tr>\n<tr>\n<td>Leitura</td>\n<td>Ver a apresentação em janela</td>\n</tr>\n<tr>\n<td>Apresentação de Slides</td>\n<td>Tela cheia: F5 do início, Shift + F5 do slide atual</td>\n</tr>\n<tr>\n<td>Apresentador</td>\n<td>O orador vê notas, tempo e próximo slide; o público vê só o slide</td>\n</tr>\n</tbody></table></div>\n<p>Slide <b>oculto</b> continua no arquivo, mas é pulado na apresentação.</p>\n<p><b>Integração com Word e Excel.</b> Ao colar um intervalo ou gráfico do Excel, há três resultados possíveis:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Forma</th>\n<th>Atualiza com o original?</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Vinculado</td>\n<td>Sim, enquanto o arquivo de origem estiver acessível</td>\n</tr>\n<tr>\n<td>Incorporado</td>\n<td>Não; leva cópia editável dos dados para a apresentação</td>\n</tr>\n<tr>\n<td>Imagem</td>\n<td>Não; vira figura</td>\n</tr>\n</tbody></table></div>\n<p>Incorporar pode levar <b>toda a pasta de trabalho</b>, inclusive planilhas com dados sigilosos. Se o destinatário só precisa ver, cole como imagem. Do Word, é possível importar uma estrutura de tópicos: os textos em Título 1 viram títulos de slides, e os em Título 2 viram tópicos.</p>\n<p><b>Exportar.</b> PDF, vídeo, imagens e folhetos no Word.</p>",
   "mapa": {
    "t": "Microsoft 365",
    "c": [
     {
      "t": "Word"
     },
     {
      "t": "Excel"
     },
     {
      "t": "PowerPoint"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "No Word, um relatório em orientação retrato precisa de uma única página em paisagem, no meio do documento, para exibir uma tabela larga. Para isso, deve-se",
     "alternativas": [
      "alterar o alinhamento da tabela para justificado.",
      "inserir quebras de página antes e depois da tabela e mudar a orientação do documento.",
      "selecionar a tabela e aplicar a ela recuo deslocado.",
      "inserir quebras de seção antes e depois da página e mudar a orientação daquela seção.",
      "criar duas colunas na página da tabela."
     ],
     "gabarito": 3,
     "comentario": "A orientação é uma propriedade da seção. A quebra de página simples não cria seção; sem ela, a mudança de orientação alcança todo o documento.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No Word, em sua versão em português do Brasil para Windows, as combinações Ctrl + B, Ctrl + N e Ctrl + S servem, respectivamente, para",
     "alternativas": [
      "aplicar negrito, criar novo documento e salvar.",
      "aplicar negrito, aplicar itálico e salvar.",
      "salvar, aplicar negrito e aplicar sublinhado.",
      "localizar, aplicar negrito e salvar.",
      "salvar, criar novo documento e aplicar sublinhado."
     ],
     "gabarito": 2,
     "comentario": "Na versão em português, Ctrl + B salva, Ctrl + N aplica negrito e Ctrl + S sublinha. A opção que cita negrito, novo e salvar corresponde aos atalhos em inglês.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um documento do Word tem sumário automático e títulos com o estilo Título 1. O autor alterou o texto de um título e acrescentou cinco páginas. Para que o sumário reflita as mudanças, é necessário",
     "alternativas": [
      "salvar o documento como modelo.",
      "atualizar o sumário.",
      "trocar o estilo Título 1 pelo estilo Normal.",
      "refazer manualmente os números de página.",
      "converter o sumário em tabela."
     ],
     "gabarito": 1,
     "comentario": "O sumário automático é um campo construído com base nos estilos de título e deve ser atualizado após alterações. Trocar o título para Normal o retiraria do sumário.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No Word, o efeito de deslocar todas as linhas de um parágrafo, exceto a primeira, é obtido com o recuo",
     "alternativas": [
      "deslocado.",
      "da primeira linha.",
      "decimal.",
      "espelhado.",
      "à direita."
     ],
     "gabarito": 0,
     "comentario": "No recuo deslocado, a primeira linha fica na posição original e as demais avançam. É comum em referências bibliográficas. Decimal é tipo de tabulação, não de recuo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma planilha do Excel, a célula D2 contém a fórmula =B2*$C$1+B$1. Se essa célula for copiada e colada em E5, a fórmula resultante será",
     "alternativas": [
      "=C5*$C$4+C$4",
      "=C5*$D$1+C$4",
      "=B5*$C$1+B$1",
      "=C5*$C$1+C$1",
      "=C2*$C$1+C$1"
     ],
     "gabarito": 3,
     "comentario": "Houve avanço de uma coluna e três linhas. B2 passa a C5, $C$1 não muda, e em B$1 só a coluna muda, o que resulta em C$1.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe",
     "enunciadoHtml": "<p>Em uma planilha do Excel, a célula D2 contém a fórmula =B2*$C$1+B$1. Se essa célula for copiada e colada em E5, a fórmula resultante será</p>"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma planilha do Excel, as células A1, A2, A3 e A4 contêm, respectivamente, 10, 0, 20 e nenhum conteúdo. O resultado de =MÉDIA(A1:A4) é",
     "alternativas": [
      "15",
      "30",
      "#DIV/0!",
      "7,5",
      "10"
     ],
     "gabarito": 4,
     "comentario": "A função ignora células vazias, mas considera o zero. São três valores: (10 + 0 + 20) / 3 = 10.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma planilha do Excel tem, no intervalo A2:C200, matrícula, nome e lotação, nessa ordem. Para obter a lotação da matrícula informada em F1, com correspondência exata, a fórmula correta é",
     "alternativas": [
      "=PROCV(F1;A2:C200;3;VERDADEIRO)",
      "=PROCV(F1;A2:C200;C;FALSO)",
      "=PROCV(F1;A2:C200;3;FALSO)",
      "=PROCV(A2:C200;F1;3;FALSO)",
      "=PROCH(F1;A2:C200;3;FALSO)"
     ],
     "gabarito": 2,
     "comentario": "Procura-se F1 na primeira coluna do intervalo e retorna-se a terceira. FALSO exige correspondência exata. PROCH pesquisa na primeira linha, na horizontal.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma planilha do Excel registra, em A2:A500, a natureza da ocorrência e, em B2:B500, o município. A fórmula que conta as ocorrências de natureza Furto registradas em Palmas é",
     "alternativas": [
      "=CONT.VALORES(A2:A500;\"Furto\";B2:B500;\"Palmas\")",
      "=CONT.SE(A2:B500;\"Furto\";\"Palmas\")",
      "=CONT.SE(A2:A500;\"Furto\";B2:B500;\"Palmas\")",
      "=CONT.SES(A2:A500;\"Furto\";B2:B500;\"Palmas\")",
      "=SOMASES(A2:A500;\"Furto\";B2:B500;\"Palmas\")"
     ],
     "gabarito": 3,
     "comentario": "CONT.SES conta linhas que atendem a vários critérios ao mesmo tempo. CONT.SE aceita só um critério, e SOMASES soma valores numéricos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No Excel, ao aplicar filtro a uma tabela e selecionar apenas os registros de determinado município, o usuário",
     "alternativas": [
      "cria uma nova planilha com os registros selecionados.",
      "oculta temporariamente as linhas que não atendem ao critério.",
      "reordena as linhas em ordem alfabética.",
      "impede a digitação de outros municípios na coluna.",
      "exclui de modo definitivo as linhas que não atendem ao critério."
     ],
     "gabarito": 1,
     "comentario": "O filtro só oculta linhas, que voltam quando ele é retirado. Reordenar é classificar, e restringir a digitação é validação de dados.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma planilha do Excel, a exclusão de uma coluna fez que diversas fórmulas passassem a apresentar um erro que indica referência a célula não mais existente. Esse erro é",
     "alternativas": [
      "#REF!",
      "#NULO!",
      "#N/D",
      "#VALOR!",
      "#NOME?"
     ],
     "gabarito": 0,
     "comentario": "#REF! indica referência inválida, como a de célula excluída. #N/D é valor não encontrado, #NOME? é nome não reconhecido e #VALOR! é tipo de dado inadequado.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No PowerPoint, para inserir o brasão da instituição na mesma posição em todos os slides, com uma só edição, o recurso apropriado é",
     "alternativas": [
      "o painel de animação.",
      "o modo de exibição Anotações.",
      "a Classificação de Slides.",
      "a transição de slides.",
      "o Slide Mestre."
     ],
     "gabarito": 4,
     "comentario": "O Slide Mestre controla elementos e formatação comuns aos slides ligados a ele. A transição trata da passagem entre slides, e a animação, do movimento de objetos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um gráfico do Excel foi colado em um slide do PowerPoint com a opção de vínculo aos dados de origem. Nessa situação,",
     "alternativas": [
      "as alterações na planilha de origem são bloqueadas.",
      "o gráfico foi convertido em imagem estática.",
      "as alterações na planilha de origem podem ser refletidas no slide, se o arquivo estiver acessível.",
      "toda a planilha de origem passou a ser parte da apresentação.",
      "a planilha de origem pode ser apagada, pois a atualização do gráfico passa a depender somente da apresentação."
     ],
     "gabarito": 2,
     "comentario": "O objeto vinculado depende do arquivo de origem e pode ser atualizado a partir dele. O objeto incorporado leva os dados para a apresentação, e a imagem não se atualiza.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-3",
   "titulo": "Redes de computadores e Internet",
   "base": "Edital PC-TO, item 3 de Informática",
   "status": "pronto",
   "resumo": "<h3>3.1 Conceitos básicos</h3>\n<p><b>Rede</b> é o conjunto de dispositivos ligados para trocar dados e compartilhar recursos.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Sigla</th>\n<th>Alcance</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>PAN</td>\n<td>Pessoal, poucos metros (Bluetooth)</td>\n</tr>\n<tr>\n<td>LAN</td>\n<td>Local: uma casa, uma delegacia</td>\n</tr>\n<tr>\n<td>WLAN</td>\n<td>LAN sem fio (Wi-Fi)</td>\n</tr>\n<tr>\n<td>MAN</td>\n<td>Metropolitana: uma cidade</td>\n</tr>\n<tr>\n<td>WAN</td>\n<td>Longa distância: estados e países</td>\n</tr>\n</tbody></table></div>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Equipamento</th>\n<th>Função</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Switch</td>\n<td>Liga dispositivos da mesma rede e envia os dados à porta certa, pelo endereço MAC</td>\n</tr>\n<tr>\n<td>Roteador</td>\n<td>Liga <b>redes diferentes</b> e escolhe o caminho, pelo endereço IP</td>\n</tr>\n<tr>\n<td>Ponto de acesso</td>\n<td>Oferece Wi-Fi</td>\n</tr>\n<tr>\n<td>Modem / ONU</td>\n<td>Adapta o sinal da operadora</td>\n</tr>\n<tr>\n<td>Firewall</td>\n<td>Filtra o tráfego conforme regras</td>\n</tr>\n</tbody></table></div>\n<p>O <b>endereço MAC</b> identifica a placa de rede na rede local. Ele não costuma chegar ao site visitado: quem aparece na internet é o endereço IP. Celulares atuais usam MAC aleatório por rede Wi-Fi.</p>\n<p><b>Protocolo</b> é o conjunto de regras da comunicação. A internet usa o conjunto <b>TCP/IP</b>, com comutação de pacotes: a mensagem é dividida, e os pacotes podem seguir caminhos diferentes.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Camada TCP/IP</th>\n<th>Exemplos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Aplicação</td>\n<td>HTTP, HTTPS, DNS, SMTP, IMAP</td>\n</tr>\n<tr>\n<td>Transporte</td>\n<td>TCP, UDP</td>\n</tr>\n<tr>\n<td>Internet</td>\n<td>IP, ICMP</td>\n</tr>\n<tr>\n<td>Acesso à rede</td>\n<td>Ethernet, Wi-Fi</td>\n</tr>\n</tbody></table></div>\n<p><b>TCP</b> estabelece conexão, confirma o recebimento e reordena os pacotes: páginas, e-mail, arquivos. <b>UDP</b> não confirma nem garante a ordem, mas é mais leve: chamadas, jogos, consultas DNS.</p>\n<h4>Internet, intranet e extranet</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Rede</th>\n<th>Quem usa</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Internet</td>\n<td>Pública, mundial</td>\n</tr>\n<tr>\n<td>Intranet</td>\n<td>Rede <b>privada</b> da organização, com as <b>mesmas tecnologias</b> da internet (navegador, HTTP, TCP/IP)</td>\n</tr>\n<tr>\n<td>Extranet</td>\n<td>Parte da intranet aberta a pessoas de fora autorizadas, como fornecedores</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> &quot;A intranet usa protocolos próprios, incompatíveis com os da internet&quot; ou &quot;a intranet só funciona dentro do prédio&quot;. Ambas erradas. O que a define é o acesso restrito, não a tecnologia nem o local. Pode ser acessada de fora, por exemplo, por VPN.</p>\n</blockquote>\n<p><b>Endereço de uma página (URL).</b> Em <code>https://www.exemplo.com.br/consulta/index.html?id=10</code>:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Parte</th>\n<th>O que é</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>https</td>\n<td>Protocolo</td>\n</tr>\n<tr>\n<td><a target=\"_blank\" rel=\"noopener\" href=\"http://www.exemplo.com.br\">www.exemplo.com.br</a></td>\n<td>Nome do servidor (host)</td>\n</tr>\n<tr>\n<td>exemplo.com.br</td>\n<td><b>Domínio</b> registrado</td>\n</tr>\n<tr>\n<td>/consulta/index.html</td>\n<td>Caminho e arquivo</td>\n</tr>\n<tr>\n<td>?id=10</td>\n<td>Parâmetro</td>\n</tr>\n</tbody></table></div>\n<p>Leia o domínio da <b>direita para a esquerda</b>, a partir da primeira barra. Em <code>banco.com.br.seguro-login.net/acesso</code>, o domínio é <code>seguro-login.net</code>, e não o do banco.</p>\n<p><b>Navegadores.</b> Chrome, Edge, Firefox, Safari. Conceitos que caem:</p>\n<ul>\n<li><b>Cache</b>: cópias locais de páginas e imagens, para carregar mais rápido.</li>\n<li><b>Cookies</b>: pequenos dados gravados pelo site, usados para manter login e preferências e também para rastreamento.</li>\n<li><b>Histórico</b>: endereços visitados.</li>\n<li><b>Extensões</b>: programas que ampliam o navegador. Podem ler o conteúdo das páginas, por isso exigem cuidado.</li>\n<li><b>Navegação anônima ou privativa</b>: ao fechar todas as janelas anônimas, o navegador descarta histórico, cookies e dados de formulário daquela sessão. <b>Não oculta o IP</b> nem impede que o provedor, a empresa ou o site registre o acesso. Os downloads e favoritos permanecem.</li>\n</ul>\n<p><b>Computação em nuvem</b> é o fornecimento de recursos de informática pela rede, sob demanda. Suas cinco características clássicas são: autosserviço sob demanda, acesso amplo pela rede, agrupamento de recursos, elasticidade rápida e serviço medido.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Modelo</th>\n<th>O cliente recebe</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>IaaS</td>\n<td>Infraestrutura: máquinas virtuais, rede, disco</td>\n<td>Servidor virtual alugado</td>\n</tr>\n<tr>\n<td>PaaS</td>\n<td>Plataforma para criar e publicar aplicações</td>\n<td>Ambiente de hospedagem de sistemas</td>\n</tr>\n<tr>\n<td>SaaS</td>\n<td>Programa pronto, pelo navegador</td>\n<td>Webmail, Microsoft 365 na web</td>\n</tr>\n</tbody></table></div>\n<p>Quanto à implantação: <b>pública</b> (vários clientes na infraestrutura do provedor), <b>privada</b> (uma só organização), <b>comunitária</b> (organizações com interesses comuns) e <b>híbrida</b> (combinação). &quot;Pública&quot; não quer dizer gratuita nem aberta a todos.</p>\n<p><b>Redes sociais.</b> São aplicações de internet para criar perfis e compartilhar conteúdo. Distinga o <b>nome de exibição</b>, que se muda livremente, o <b>nome de usuário</b> (@) e o <b>identificador interno (ID)</b>, normalmente permanente. Para preservar ou requisitar dados, registre a URL completa e, se possível, o ID.</p>\n<h4>Surface web, deep web e dark web</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Camada</th>\n<th>O que é</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Surface web</td>\n<td>Conteúdo indexado por buscadores</td>\n<td>Portal de notícias</td>\n</tr>\n<tr>\n<td>Deep web</td>\n<td>Conteúdo <b>não indexado</b>, geralmente lícito</td>\n<td>E-mail, internet banking, intranet</td>\n</tr>\n<tr>\n<td>Dark web</td>\n<td>Pequena parte da deep web, que exige programa específico</td>\n<td>Sites .onion, pela rede Tor</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> &quot;Deep web e dark web são sinônimos&quot; ou &quot;acessar a deep web é crime&quot;. Sua caixa de e-mail está na deep web. Usar o Tor também não é crime; o crime está na conduta praticada.</p>\n</blockquote>\n<h3>3.2 Correio eletrônico</h3>\n<p>O endereço tem a forma <code>usuario@dominio</code>. O webmail é acessado pelo navegador; o cliente de e-mail (Outlook, Thunderbird) é um programa instalado.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Campo</th>\n<th>Quem vê</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Para</td>\n<td>Todos</td>\n</tr>\n<tr>\n<td>Cc (com cópia)</td>\n<td>Todos</td>\n</tr>\n<tr>\n<td>Cco (com cópia oculta)</td>\n<td>Os destinatários em Para e Cc <b>não veem</b> quem está em Cco</td>\n</tr>\n</tbody></table></div>\n<p><b>Responder</b> envia só ao remetente. <b>Responder a todos</b> inclui os que estavam em Para e Cc. <b>Encaminhar</b> envia a mensagem a outra pessoa, com os anexos. Ao responder, os anexos originais normalmente não seguem.</p>\n<p><b>Pastas</b>: Caixa de entrada, Enviados, Rascunhos, Lixeira, Spam. <b>Recursos</b>: assinatura de texto, regras e filtros, resposta automática, confirmação de leitura (o destinatário pode recusar), marcadores e pesquisa.</p>\n<p><b>Boas práticas</b>: assunto claro; Cco para listas de pessoas que não se conhecem; conferir o destinatário antes de enviar; usar conta institucional para assunto de serviço; não abrir anexo inesperado; não clicar em link sem ver o destino; enviar arquivo grande por link com permissão restrita. Um nome de remetente conhecido <b>não prova</b> a origem, pois o campo De pode ser forjado (tópico 4.5).</p>\n<h3>3.3 Busca na internet</h3>\n<p>O buscador percorre páginas (rastreamento), organiza o conteúdo (indexação) e apresenta resultados por relevância. Ele não pesquisa toda a internet, só o que indexou. Resultado marcado como &quot;Patrocinado&quot; é anúncio, e criminosos já usaram anúncios para levar a páginas falsas.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Recurso</th>\n<th>Efeito</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>&quot;expressão exata&quot;</td>\n<td>Busca as palavras naquela ordem</td>\n</tr>\n<tr>\n<td>-palavra</td>\n<td>Exclui resultados com a palavra</td>\n</tr>\n<tr>\n<td>site:to.gov.br</td>\n<td>Limita ao domínio</td>\n</tr>\n<tr>\n<td>filetype:pdf</td>\n<td>Limita ao tipo de arquivo</td>\n</tr>\n</tbody></table></div>\n<p>Não pode haver espaço entre o operador e o termo: <code>site: to.gov.br</code> não funciona como filtro. Os demais operadores estão no tópico 9.</p>\n<h3>3.4 Segurança de acesso e proteção de dados</h3>\n<p><b>Identificação</b> é dizer quem é (usuário). <b>Autenticação</b> é provar (senha, digital). <b>Autorização</b> é definir o que se pode fazer. <b>Registro</b> (auditoria) é guardar o que foi feito.</p>\n<ul>\n<li><b>Senha forte</b>: longa e única para cada serviço. O tamanho protege mais que trocar letras por símbolos. Gerenciador de senhas ajuda a não repetir.</li>\n<li><b>Menor privilégio</b>: cada pessoa recebe só o acesso necessário ao trabalho.</li>\n<li><b>Atualização</b>: corrige vulnerabilidades conhecidas.</li>\n<li><b>Bloqueio de tela</b> ao se afastar.</li>\n<li><b>Wi-Fi público</b>: evitar operações sensíveis; preferir a rede do celular. Em casa, usar WPA2 ou WPA3; WEP é inseguro.</li>\n</ul>\n<p><b>Firewall e antivírus são diferentes.</b> O <b>antivírus</b> procura e remove programas maliciosos. O <b>firewall</b> permite ou bloqueia conexões conforme regras de endereço, porta e aplicação. Um não substitui o outro, e o firewall não impede que a vítima entregue a senha a um golpista.</p>\n<p>O firewall de <b>filtro de pacotes</b> avalia cada pacote isoladamente. O de <b>inspeção com estado</b> (stateful) guarda uma tabela das conexões em andamento e aceita a resposta que corresponde a um pedido feito de dentro. <b>IDS</b> detecta e avisa; <b>IPS</b> detecta e bloqueia. <b>DMZ</b> é uma rede intermediária para servidores expostos à internet, separada da rede interna.</p>\n<h3>3.5 Backup e armazenamento em nuvem</h3>\n<p><b>Backup</b> é cópia de segurança para <b>restaurar</b> dados em caso de perda.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>O que copia</th>\n<th>Para restaurar</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Completo</td>\n<td>Tudo</td>\n<td>Só ele</td>\n</tr>\n<tr>\n<td>Incremental</td>\n<td>O que mudou desde o <b>último backup de qualquer tipo</b></td>\n<td>O completo e <b>todos</b> os incrementais, em ordem</td>\n</tr>\n<tr>\n<td>Diferencial</td>\n<td>O que mudou desde o <b>último completo</b></td>\n<td>O completo e <b>o último</b> diferencial</td>\n</tr>\n</tbody></table></div>\n<p><b>Exemplo.</b> Completo no domingo; perda na quinta de manhã.</p>\n<ul>\n<li>Com incrementais diários: domingo + segunda + terça + quarta.</li>\n<li>Com diferenciais diários: domingo + quarta.</li>\n</ul>\n<p>O incremental é mais rápido de fazer e ocupa menos espaço. O diferencial cresce a cada dia, mas é mais simples de restaurar.</p>\n<p><b>Regra 3-2-1</b>: três cópias dos dados, em dois tipos de mídia, com uma fora do local. Contra ransomware, uma cópia deve ficar desconectada ou imutável. Backup que nunca foi testado não é garantia.</p>\n<p><b>Sincronizar não é fazer backup.</b> Em OneDrive, Google Drive ou Dropbox, a exclusão ou a alteração feita em um dispositivo se propaga aos outros. A lixeira da nuvem e o histórico de versões ajudam, mas têm limite de prazo. <b>Arquivos sob demanda</b>: o item aparece no Explorador, mas o conteúdo só está na nuvem até ser aberto.</p>\n<p><b>Compartilhamento.</b> Pode ser para pessoas específicas ou para qualquer pessoa com o link, com permissão de ver ou editar. Dado sigiloso exige pessoas específicas, permissão mínima e revisão periódica.</p>\n<blockquote>\n<p><b>Na investigação.</b> Um arquivo que aparece no computador pode estar só na nuvem. A ordem judicial deve abranger os dados armazenados remotamente, e a preservação junto ao provedor deve ser pedida logo.</p>\n</blockquote>",
   "mapa": {
    "t": "Redes de computadores e Internet",
    "c": [
     {
      "t": "Conceitos básicos"
     },
     {
      "t": "Correio eletrônico"
     },
     {
      "t": "Busca na internet"
     },
     {
      "t": "Segurança de acesso e proteção de dados"
     },
     {
      "t": "Backup e armazenamento em nuvem"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "A respeito de Internet e intranet, assinale a opção correta.",
     "alternativas": [
      "A intranet dispensa medidas de segurança, por ser rede privada.",
      "A intranet utiliza as mesmas tecnologias da Internet, com acesso restrito a usuários autorizados.",
      "A intranet utiliza protocolos próprios, incompatíveis com o TCP/IP.",
      "A intranet passa a ser denominada deep web quando exige senha dos funcionários.",
      "A intranet só pode ser acessada por computadores instalados no mesmo edifício em que está o servidor da organização."
     ],
     "gabarito": 1,
     "comentario": "O que caracteriza a intranet é o acesso restrito, e não a tecnologia. Ela pode ser acessada de fora por VPN e precisa de proteção, inclusive contra ameaças internas.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma servidora usou a janela anônima do navegador para acessar um site e, ao terminar, fechou todas as janelas anônimas. É correto afirmar que",
     "alternativas": [
      "o histórico dessa sessão não permanece no navegador, mas o site pode ter registrado o endereço IP.",
      "os arquivos baixados na sessão foram apagados automaticamente.",
      "o provedor de Internet ficou impedido de registrar a conexão, porque a janela anônima cifra todo o tráfego.",
      "o endereço IP foi ocultado do site durante a navegação.",
      "a rede do órgão não tinha como registrar o acesso."
     ],
     "gabarito": 0,
     "comentario": "A navegação anônima descarta histórico, cookies e dados de formulário no dispositivo. Ela não muda o IP nem impede registros no site, no provedor ou na rede do órgão. Os downloads permanecem.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um órgão contratou serviço de correio eletrônico acessado pelo navegador, no qual o fornecedor administra servidores, sistema operacional e aplicação. O modelo de computação em nuvem é o",
     "alternativas": [
      "VPN.",
      "IaaS.",
      "DHCP.",
      "PaaS.",
      "SaaS."
     ],
     "gabarito": 4,
     "comentario": "No software como serviço, o cliente usa o programa pronto. Na IaaS, recebe infraestrutura; na PaaS, plataforma para desenvolver e publicar aplicações. DHCP e VPN não são modelos de nuvem.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Com relação às camadas da web, assinale a opção correta.",
     "alternativas": [
      "A dark web é indexada pelos buscadores convencionais.",
      "A surface web só pode ser acessada pela rede Tor.",
      "A deep web é formada apenas por conteúdo ilícito, acessível somente com programa específico.",
      "Uma caixa de correio eletrônico protegida por senha é exemplo de conteúdo da deep web.",
      "O uso da rede Tor é crime no Brasil."
     ],
     "gabarito": 3,
     "comentario": "Deep web é o conteúdo não indexado, em geral lícito, como e-mail e sistemas internos. A dark web é uma pequena parte dela, que exige programa específico. O uso do Tor não é crime por si só.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um e-mail foi enviado para Lia no campo Para, Bruno no campo Cc e Carla no campo Cco. Ao receberem a mensagem,",
     "alternativas": [
      "Bruno só recebe a mensagem se Lia a encaminhar.",
      "Lia vê Carla entre os destinatários, mas Bruno não vê.",
      "Lia e Bruno não veem que Carla também a recebeu.",
      "Carla não consegue ver que Lia é destinatária.",
      "Carla recebe a mensagem sem os anexos."
     ],
     "gabarito": 2,
     "comentario": "O campo Cco oculta seus destinatários dos demais. Quem está em Cco recebe a mensagem completa e vê os campos Para e Cc.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um setor faz backup completo aos domingos e backup diferencial de segunda-feira a sábado, sempre à noite. O disco falhou na quinta-feira pela manhã. Para restaurar os dados, são necessários",
     "alternativas": [
      "somente o completo de domingo.",
      "o completo de domingo e os diferenciais de segunda, terça e quarta-feira.",
      "os diferenciais de segunda, terça e quarta-feira.",
      "o backup completo de domingo e o diferencial de quarta-feira.",
      "somente o diferencial de quarta-feira."
     ],
     "gabarito": 3,
     "comentario": "O diferencial guarda tudo o que mudou desde o último completo, por isso basta o mais recente. Se fossem incrementais, seriam necessários todos, de segunda a quarta-feira.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um usuário mantém seus documentos apenas em pasta sincronizada com serviço de nuvem e considera desnecessário o backup. Essa conclusão é",
     "alternativas": [
      "equivocada, porque exclusões e alterações indevidas podem ser replicadas aos demais dispositivos.",
      "correta, porque os serviços de nuvem guardam todas as versões dos arquivos por prazo ilimitado e sem custo.",
      "equivocada, porque a sincronização só funciona com arquivos de texto.",
      "correta, porque a sincronização é um backup incremental.",
      "correta, porque a sincronização impede a exclusão de arquivos."
     ],
     "gabarito": 0,
     "comentario": "Sincronizar é manter cópias iguais: o erro também se copia. Lixeira e histórico de versões ajudam, mas têm limites de prazo e não substituem uma cópia independente.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação a firewall e antivírus, assinale a opção correta.",
     "alternativas": [
      "O antivírus dispensa o uso de firewall em redes corporativas.",
      "O firewall impede que o usuário informe sua senha a um site falso.",
      "O firewall remove vírus de arquivos já gravados no disco.",
      "O firewall com inspeção de estado avalia cada pacote de forma isolada, sem considerar a conexão a que ele pertence.",
      "O firewall controla o tráfego de rede com base em regras, e o antivírus busca identificar códigos maliciosos."
     ],
     "gabarito": 4,
     "comentario": "São proteções complementares. A inspeção com estado, ao contrário do que diz uma das opções, acompanha as conexões em andamento. Nenhuma das duas ferramentas impede que a vítima seja enganada.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No endereço https://www.bancoexemplo.com.br.acesso-cliente.net/login, o domínio registrado que efetivamente controla a página é",
     "alternativas": [
      "bancoexemplo.com.br",
      "www.bancoexemplo.com.br",
      "acesso-cliente.net",
      "com.br",
      "login"
     ],
     "gabarito": 2,
     "comentario": "O nome do servidor termina na primeira barra e é lido da direita para a esquerda. O domínio é acesso-cliente.net; o restante é subdomínio, usado para enganar.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-4",
   "titulo": "Redes e Internet aplicadas à investigação",
   "base": "Edital PC-TO, item 4 de Informática",
   "status": "pronto",
   "resumo": "<p>A pergunta central deste tópico é: <b>como sair de um registro técnico e chegar a uma pessoa?</b> O caminho comum tem quatro passos:</p>\n<ol>\n<li>A aplicação (rede social, banco, e-mail) informa o <b>IP, a data, a hora e a porta lógica</b> de um acesso.</li>\n<li>Descobre-se qual <b>provedor de conexão</b> administra aquele IP.</li>\n<li>O provedor informa a qual <b>assinante</b> o IP estava atribuído naquele instante.</li>\n<li>A investigação de campo mostra <b>quem</b> usava o equipamento.</li>\n</ol>\n<p>IP identifica uma conexão, não uma pessoa. O titular da internet pode não ser o autor: há Wi-Fi compartilhado, equipamento invadido, VPN.</p>\n<h3>4.1 Endereços IP, portas, NAT e CGNAT</h3>\n<h4>IPv4</h4>\n<p>Tem <b>32 bits</b>, escritos em quatro números de 0 a 255, como <code>200.10.20.30</code>. São cerca de 4,3 bilhões de combinações, quantidade insuficiente para o mundo atual. <code>200.10.256.3</code> é inválido, porque 256 passa do limite.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Faixa</th>\n<th>Uso</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>10.0.0.0 a 10.255.255.255</td>\n<td>Privada</td>\n</tr>\n<tr>\n<td>172.16.0.0 a 172.31.255.255</td>\n<td>Privada</td>\n</tr>\n<tr>\n<td>192.168.0.0 a 192.168.255.255</td>\n<td>Privada</td>\n</tr>\n<tr>\n<td>100.64.0.0 a 100.127.255.255</td>\n<td>Compartilhada, para CGNAT da operadora</td>\n</tr>\n<tr>\n<td>127.0.0.0 a 127.255.255.255</td>\n<td>Loopback, o próprio computador</td>\n</tr>\n<tr>\n<td>169.254.0.0 a 169.254.255.255</td>\n<td>Autoatribuído quando não há resposta do DHCP</td>\n</tr>\n</tbody></table></div>\n<p><b>IP privado não circula na internet.</b> O mesmo <code>192.168.0.10</code> existe em milhões de casas. Pedir a um provedor a identificação de <code>192.168.0.10</code> é inútil.</p>\n<p><b>IP público</b> é o visível na internet. Pode ser <b>fixo</b> (estático) ou <b>dinâmico</b>, isto é, trocado de tempos em tempos. Por isso, sem data e hora, o IP pouco diz. O <b>DHCP</b> é o serviço que distribui endereços automaticamente.</p>\n<h4>IPv6</h4>\n<p>Tem <b>128 bits</b>, em oito grupos de quatro dígitos hexadecimais (0 a 9 e a até f), separados por dois-pontos:</p>\n<p><code>2001:0db8:0000:0000:0000:ff00:0042:8329</code></p>\n<p>Regras para abreviar:</p>\n<ol>\n<li>Retirar zeros à esquerda de cada grupo: <code>0042</code> vira <code>42</code>.</li>\n<li>Trocar <b>uma única</b> sequência de grupos zerados por <code>::</code>.</li>\n</ol>\n<p>Resultado: <code>2001:db8::ff00:42:8329</code>. Um endereço com <code>::</code> duas vezes é inválido, porque não se saberia quantos grupos há em cada lugar.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Endereço</th>\n<th>Tipo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2000::/3 (começa com 2 ou 3)</td>\n<td>Global, usado na internet</td>\n</tr>\n<tr>\n<td>fe80::/10</td>\n<td>Link-local, só no enlace local</td>\n</tr>\n<tr>\n<td>fc00::/7 (fc ou fd)</td>\n<td>Local único, uso interno</td>\n</tr>\n<tr>\n<td>::1</td>\n<td>Loopback</td>\n</tr>\n</tbody></table></div>\n<p>Um dispositivo pode formar seu próprio endereço por <b>autoconfiguração (SLAAC)</b>, combinando o prefixo anunciado pelo roteador com um identificador próprio, que pode ser temporário por privacidade. O IPv6 tem endereços em abundância e, em regra, <b>dispensa o NAT</b>. Para identificar o assinante, o que importa é principalmente o <b>prefixo</b> entregue pelo provedor. IPv4 e IPv6 convivem (<b>pilha dupla</b>), e não são diretamente compatíveis entre si.</p>\n<h4>Portas lógicas</h4>\n<p>Se o IP é o endereço do prédio, a <b>porta</b> é o número do apartamento: indica qual programa ou conexão deve receber os dados. É um número de <b>16 bits, de 0 a 65535</b>. Não é entrada física.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Porta</th>\n<th>Serviço</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>22</td>\n<td>SSH, acesso remoto seguro</td>\n</tr>\n<tr>\n<td>25</td>\n<td>SMTP entre servidores</td>\n</tr>\n<tr>\n<td>53</td>\n<td>DNS</td>\n</tr>\n<tr>\n<td>80</td>\n<td>HTTP</td>\n</tr>\n<tr>\n<td>110 / 995</td>\n<td>POP3 / POP3 com criptografia</td>\n</tr>\n<tr>\n<td>143 / 993</td>\n<td>IMAP / IMAP com criptografia</td>\n</tr>\n<tr>\n<td>443</td>\n<td>HTTPS</td>\n</tr>\n<tr>\n<td>465 e 587</td>\n<td>Envio de e-mail pelo cliente</td>\n</tr>\n<tr>\n<td>3389</td>\n<td>Área de Trabalho Remota do Windows</td>\n</tr>\n</tbody></table></div>\n<p>Toda conexão tem <b>porta de origem</b> e <b>porta de destino</b>. Quem acessa um site usa destino 443, igual para todos, e uma porta de origem alta e temporária, como 51234. <b>A que identifica o usuário no CGNAT é a de origem.</b></p>\n<h4>NAT e CGNAT</h4>\n<p><b>NAT</b> traduz endereços. Na sua casa, celular, TV e notebook têm IPs privados, e o roteador os faz sair com um só IP público, distinguindo as conexões pela porta.</p>\n<p><b>CGNAT</b> é o NAT na rede da <b>operadora</b>: um mesmo IPv4 público atende <b>muitos assinantes ao mesmo tempo</b>. É uma resposta à falta de endereços IPv4, muito usada em redes móveis.</p>\n<p><b>Exemplo.</b> Às 14:03:22 (UTC), a operadora tem:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Assinante</th>\n<th>IP interno</th>\n<th>IP público</th>\n<th>Porta de origem</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A</td>\n<td>100.64.3.10</td>\n<td>203.0.113.7</td>\n<td>40112</td>\n</tr>\n<tr>\n<td>B</td>\n<td>100.64.8.21</td>\n<td>203.0.113.7</td>\n<td>51877</td>\n</tr>\n<tr>\n<td>C</td>\n<td>100.64.9.5</td>\n<td>203.0.113.7</td>\n<td>60340</td>\n</tr>\n</tbody></table></div>\n<p>Se o banco informar &quot;IP 203.0.113.7, às 14:03:22 UTC, porta 51877&quot;, chega-se ao assinante B. Sem a porta, há pelo menos três candidatos. Alguns sistemas reservam um bloco de portas para cada cliente, mas a porta continua sendo a chave.</p>\n<p><b>Um pedido bem feito informa</b>: IP, data, hora com segundos, fuso horário e <b>porta lógica de origem</b>.</p>\n<blockquote>\n<p><b>Mudou.</b> O Decreto nº 12.975/2026 incluiu o art. 15-A no Decreto nº 8.771/2016. O dever de guardar registros de IP passou a abranger expressamente a <b>porta lógica de origem</b>, sempre que necessária para identificar o terminal. O dever existe <b>sem prévia requisição</b> e recai sobre <b>cada provedor</b>, de conexão e de aplicação. O fornecimento, porém, continua a depender de ordem judicial, pelos arts. 10 e 22 do Marco Civil.</p>\n</blockquote>\n<blockquote>\n<p><b>Cai assim.</b> &quot;Com o IP e a data identifica-se o usuário com segurança, ainda que haja CGNAT.&quot; Errado: falta a porta de origem, além da hora exata. Outra: &quot;a porta relevante é a 443&quot;. Essa é a de destino.</p>\n</blockquote>\n<h3>4.2 DNS, HTTP, HTTPS, SMTP e IMAP</h3>\n<p><b>DNS</b> traduz nomes em endereços IP, como uma agenda de contatos da internet.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Registro DNS</th>\n<th>Para que serve</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>A</td>\n<td>Nome para IPv4</td>\n</tr>\n<tr>\n<td>AAAA</td>\n<td>Nome para IPv6</td>\n</tr>\n<tr>\n<td>MX</td>\n<td>Servidor que <b>recebe</b> e-mail do domínio</td>\n</tr>\n<tr>\n<td>CNAME</td>\n<td>Apelido que aponta para outro nome</td>\n</tr>\n<tr>\n<td>NS</td>\n<td>Servidores DNS do domínio</td>\n</tr>\n<tr>\n<td>TXT</td>\n<td>Textos, entre eles SPF, DKIM e DMARC</td>\n</tr>\n<tr>\n<td>PTR</td>\n<td>IP para nome (reverso)</td>\n</tr>\n</tbody></table></div>\n<p>Para saber quem registrou um domínio ou administra um IP, usa-se a consulta <b>WHOIS/RDAP</b>. No Brasil, o Registro.br cuida dos domínios .br. Atrás de um serviço de distribuição de conteúdo (CDN), o IP encontrado pode ser o do intermediário, e não o do servidor real.</p>\n<p><b>HTTP</b> transfere páginas <b>sem criptografia</b> (porta 80). <b>HTTPS</b> é o HTTP protegido por <b>TLS</b> (porta 443). Ele oferece:</p>\n<ul>\n<li>confidencialidade do conteúdo em trânsito;</li>\n<li>integridade;</li>\n<li>autenticação do <b>domínio</b>, por certificado digital.</li>\n</ul>\n<blockquote>\n<p><b>Cai assim.</b> &quot;O cadeado garante que o site é honesto.&quot; Não. Garante conexão cifrada com o domínio indicado. Um site de golpe também pode ter HTTPS. Quem observa a rede não vê o conteúdo, mas pode ver o IP de destino e, muitas vezes, o nome do domínio.</p>\n</blockquote>\n<p>Códigos de resposta HTTP: 200 (sucesso), 301 (movido), 403 (proibido), 404 (não encontrado), 500 (erro do servidor).</p>\n<h4>E-mail</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Protocolo</th>\n<th>Função</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>SMTP</b></td>\n<td><b>Envia</b> a mensagem do cliente ao servidor e entre servidores</td>\n</tr>\n<tr>\n<td><b>IMAP</b></td>\n<td>Acessa a caixa <b>no servidor</b> e sincroniza vários dispositivos</td>\n</tr>\n<tr>\n<td><b>POP3</b></td>\n<td>Baixa as mensagens para o dispositivo; na forma clássica, retira do servidor</td>\n</tr>\n</tbody></table></div>\n<p>Memorize: SMTP é <b>saída</b>. Uma mensagem com anexo enviada pelo celular sai por SMTP; a leitura no notebook é feita por IMAP. Com IMAP, apagar em um dispositivo reflete nos demais.</p>\n<h3>4.3 VPN, proxy e rede Tor</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Recurso</th>\n<th>Como funciona</th>\n<th>O que o site vê</th>\n<th>Quem pode ter registros</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>VPN</b></td>\n<td>Túnel <b>criptografado</b> até um servidor; abrange, em regra, todo o tráfego</td>\n<td>IP do servidor VPN</td>\n<td>O provedor da VPN, se guardar</td>\n</tr>\n<tr>\n<td><b>Proxy</b></td>\n<td>Intermediário que repassa pedidos, geralmente de um programa; pode não cifrar</td>\n<td>IP do proxy</td>\n<td>O operador do proxy</td>\n</tr>\n<tr>\n<td><b>Tor</b></td>\n<td>Passa por <b>três retransmissores</b>, com criptografia em camadas</td>\n<td>IP do <b>nó de saída</b></td>\n<td>Nenhum nó conhece sozinho origem e destino</td>\n</tr>\n</tbody></table></div>\n<p><b>VPN.</b> Tem uso legítimo corriqueiro: ligar o servidor em trabalho remoto à rede do órgão. O provedor de internet do usuário vê que há conexão com a VPN, mas não o conteúdo. VPN <b>não garante anonimato absoluto</b>: o prestador conhece o IP de origem e pode ter dados de pagamento.</p>\n<p><b>Proxy.</b> Empresas o usam para filtrar e registrar navegação. O <b>proxy reverso</b> fica do lado do servidor, distribuindo e protegendo os acessos.</p>\n<p><b>Tor.</b> O nó de entrada conhece o IP do usuário, mas não o destino. O nó de saída conhece o destino, mas não o usuário. O trecho entre o nó de saída e um site comum só é cifrado se houver HTTPS. Endereços <b>.onion</b> são serviços internos da rede, e para eles não há nó de saída.</p>\n<blockquote>\n<p><b>Na investigação.</b> Quando o IP leva a uma VPN ou ao Tor, a linha não acaba. Procuram-se outros acessos da mesma conta sem a proteção, e-mail e telefone de recuperação, forma de pagamento, padrão de horários e identificadores do aparelho. O operador de um nó de saída não é, só por isso, autor do fato.</p>\n</blockquote>\n<h3>4.4 Registros de conexão e de acesso a aplicações</h3>\n<p>O Marco Civil da Internet (art. 5º) distingue:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Registro de conexão</th>\n<th>Registro de acesso a aplicações</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Conteúdo</td>\n<td>Data e hora de <b>início e término</b>, duração e IP usado</td>\n<td>Data e hora de <b>uso</b> de uma aplicação, a partir de um IP</td>\n</tr>\n<tr>\n<td>Quem guarda</td>\n<td>Provedor de conexão (administrador de sistema autônomo)</td>\n<td>Provedor de aplicações com fins econômicos</td>\n</tr>\n<tr>\n<td>Prazo</td>\n<td><b>1 ano</b> (art. 13)</td>\n<td><b>6 meses</b> (art. 15)</td>\n</tr>\n<tr>\n<td>Entrega</td>\n<td>Ordem judicial</td>\n<td>Ordem judicial</td>\n</tr>\n</tbody></table></div>\n<p>O provedor de <b>conexão</b> é proibido de guardar os registros de acesso a aplicações (art. 14). Assim, não se pede à operadora de internet a lista de sites visitados.</p>\n<p><b>Pedido cautelar.</b> A autoridade policial, a administrativa ou o Ministério Público pode requerer que os registros sejam guardados por mais tempo. Isso <b>preserva</b>, mas não entrega. No caso dos registros de conexão, há 60 dias para pedir a autorização judicial, sob pena de o requerimento perder a eficácia; a mesma regra vale para os de aplicação (art. 15, § 2º).</p>\n<h4>Data, hora e UTC</h4>\n<p><b>UTC</b> é a referência mundial de hora. Os horários do Brasil:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Fuso</th>\n<th>Onde</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>UTC−2</td>\n<td>Fernando de Noronha e ilhas oceânicas</td>\n</tr>\n<tr>\n<td><b>UTC−3</b></td>\n<td>Brasília, Tocantins e a maior parte do país</td>\n</tr>\n<tr>\n<td>UTC−4</td>\n<td>Amazonas (maior parte), Mato Grosso, Mato Grosso do Sul, Rondônia, Roraima</td>\n</tr>\n<tr>\n<td>UTC−5</td>\n<td>Acre e parte oeste do Amazonas</td>\n</tr>\n</tbody></table></div>\n<p>Não há horário de verão no Brasil desde 2019, mas registros antigos podem ter sido feitos com ele: no verão, Brasília ficava em UTC−2. O Tocantins não adotou todos os períodos; confira a regra vigente na data do fato.</p>\n<p><b>Conversão.</b> Para passar de UTC à hora de Palmas, <b>subtraia 3 horas</b>. Para o inverso, some 3.</p>\n<ul>\n<li><code>2027-03-10T14:20:00Z</code> corresponde a 11h20 do dia 10. O <b>Z</b> indica UTC.</li>\n<li><code>2027-03-10T01:30:00Z</code> corresponde a <b>22h30 do dia 9</b>. A data muda.</li>\n<li><code>2027-03-10T01:30:00-03:00</code> já é hora local; em UTC, são 4h30 do dia 10.</li>\n</ul>\n<p><b>Hora Unix</b> (epoch) é a contagem de segundos desde 1º/1/1970, 0h UTC, como <code>1804642200</code>, que equivale ao mesmo 10/3/2027, 01:30:00 UTC. É comum em bancos de dados de aplicativos.</p>\n<blockquote>\n<p><b>Na investigação.</b> Um erro de fuso aponta para outro assinante. No pedido, repita o registro original e indique o fuso: &quot;10/3/2027, 01:30:00 UTC, equivalente a 9/3/2027, 22:30:00, horário de Brasília (UTC−3)&quot;.</p>\n</blockquote>\n<h3>4.5 Cabeçalho de e-mail</h3>\n<p>O cabeçalho completo mostra por onde a mensagem passou. Nos programas, aparece como &quot;Mostrar original&quot;, &quot;Ver cabeçalhos&quot; ou &quot;Propriedades&quot;. A <b>captura de tela não basta</b>: preserve a mensagem em .eml ou .msg.</p>\n<p>Exemplo fictício:</p>\n<pre><code>Return-Path: &lt;envio@promo-exemplo.net&gt;\nReceived: from mx.destino.example (10.0.0.5)\n  by caixa.destino.example; Tue, 9 Mar 2027 22:31:09 -0300\nReceived: from srv7.promo-exemplo.net (198.51.100.24)\n  by mx.destino.example; Wed, 10 Mar 2027 01:31:05 +0000\nReceived: from notebook (203.0.113.77)\n  by srv7.promo-exemplo.net; Wed, 10 Mar 2027 01:31:02 +0000\nAuthentication-Results: mx.destino.example;\n  spf=pass smtp.mailfrom=promo-exemplo.net;\n  dkim=none; dmarc=fail header.from=banco.example\nFrom: &quot;Banco Exemplo&quot; &lt;atendimento@banco.example&gt;\nReply-To: suporte@promo-exemplo.net\nTo: maria@destino.example\nSubject: Sua conta sera bloqueada\nDate: Wed, 10 Mar 2027 01:31:00 +0000\nMessage-ID: &lt;a1b2c3@promo-exemplo.net&gt;\n</code></pre>\n<h4>Como ler</h4>\n<ol>\n<li>Leia as linhas <b>Received de baixo para cima</b>. A mais baixa é a mais próxima da origem; cada servidor acrescenta a sua no topo.</li>\n<li>As linhas gravadas pelo <b>seu</b> servidor são confiáveis. As inferiores podem ter sido forjadas pelo remetente.</li>\n<li>Converta os horários ao mesmo fuso. No exemplo, 22:31:09 −0300 e 01:31:05 +0000 diferem só quatro segundos.</li>\n<li>Compare <b>From</b>, <b>Return-Path</b> e <b>Reply-To</b>. Aqui, o remetente exibido é o banco, mas a resposta vai para outro domínio.</li>\n<li>Veja o resultado de SPF, DKIM e DMARC.</li>\n</ol>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Campo</th>\n<th>Significado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>From</td>\n<td>Remetente <b>exibido</b>; pode ser forjado</td>\n</tr>\n<tr>\n<td>Reply-To</td>\n<td>Para onde vai a resposta</td>\n</tr>\n<tr>\n<td>Return-Path</td>\n<td>Endereço que recebe avisos de erro de entrega</td>\n</tr>\n<tr>\n<td>Received</td>\n<td>Cada servidor por onde passou</td>\n</tr>\n<tr>\n<td>Message-ID</td>\n<td>Identificador da mensagem</td>\n</tr>\n<tr>\n<td>Date</td>\n<td>Data informada pelo remetente</td>\n</tr>\n</tbody></table></div>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Mecanismo</th>\n<th>O que verifica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>SPF</b></td>\n<td>Se o servidor que enviou está autorizado pelo domínio do envelope</td>\n</tr>\n<tr>\n<td><b>DKIM</b></td>\n<td>Assinatura digital do domínio sobre partes da mensagem</td>\n</tr>\n<tr>\n<td><b>DMARC</b></td>\n<td>Se SPF ou DKIM passou <b>e corresponde ao domínio do From</b>, e o que fazer se falhar</td>\n</tr>\n</tbody></table></div>\n<p>No exemplo, <code>spf=pass</code> só mostra que <code>promo-exemplo.net</code> autorizou o servidor. O DMARC falhou porque o domínio não é o do banco. Passar nos três testes também não prova que a mensagem é honesta: pode vir de conta legítima invadida ou de domínio parecido.</p>\n<p>Nos grandes webmails, o cabeçalho costuma mostrar o IP do <b>provedor</b>, e não o do remetente. Para obter o IP de acesso do usuário, é preciso ordem judicial dirigida ao provedor.</p>",
   "mapa": {
    "t": "Redes e Internet aplicadas à investigação",
    "c": [
     {
      "t": "Endereços IP, portas, NAT e CGNAT"
     },
     {
      "t": "DNS, HTTP, HTTPS, SMTP e IMAP"
     },
     {
      "t": "VPN, proxy e rede Tor"
     },
     {
      "t": "Registros de conexão e de acesso a aplicações"
     },
     {
      "t": "Cabeçalho de e-mail"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Uma instituição financeira informou que determinado acesso fraudulento partiu do IP público 203.0.113.50, em 5/2/2027, às 18:22:41 UTC. O provedor respondeu que, naquele momento, o endereço era compartilhado por diversos clientes por meio de CGNAT. O dado adicional que permite individualizar o assinante é",
     "alternativas": [
      "o endereço MAC do servidor do banco.",
      "a porta lógica de origem.",
      "a máscara de sub-rede do cliente.",
      "a porta lógica de destino.",
      "o nome do navegador utilizado."
     ],
     "gabarito": 1,
     "comentario": "No CGNAT, vários assinantes usam o mesmo IP público ao mesmo tempo e são diferenciados pela porta de origem. A de destino costuma ser 443 para todos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta um endereço IPv4 de uso privado, que não circula diretamente na Internet.",
     "alternativas": [
      "8.8.4.4",
      "172.40.5.9",
      "172.20.5.9",
      "200.10.20.30",
      "192.169.1.1"
     ],
     "gabarito": 2,
     "comentario": "A faixa privada vai de 172.16.0.0 a 172.31.255.255, e 172.20.5.9 está dentro dela. O endereço 172.40.5.9 está fora, e 192.169.1.1 não pertence à faixa 192.168.0.0 a 192.168.255.255.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A forma abreviada correta do endereço IPv6 2001:0db8:0000:0000:00a1:0000:0000:0001 é",
     "alternativas": [
      "2001:db8::a1:0:0:1",
      "2001:db8::a1:1",
      "2001:db8::a1::1",
      "2001:db8:a1::1",
      "2001:db8:0:a1::1"
     ],
     "gabarito": 0,
     "comentario": "Retiram-se os zeros à esquerda e troca-se uma única sequência de grupos zerados por ::. O uso de :: duas vezes é inválido, e as demais opções representam endereços diferentes.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação ao IPv6, assinale a opção correta.",
     "alternativas": [
      "O endereço ::1 identifica o roteador do provedor.",
      "Endereços iniciados por fe80 são de enlace local e não são roteados na Internet.",
      "O IPv6 depende de NAT para que a rede doméstica acesse a Internet.",
      "O IPv6 tem 64 bits e é escrito em números decimais, separados por pontos, como no IPv4.",
      "O dispositivo não pode gerar o próprio endereço IPv6."
     ],
     "gabarito": 1,
     "comentario": "A faixa fe80::/10 é de link-local. O IPv6 tem 128 bits em hexadecimal, dispensa NAT em regra e permite autoconfiguração (SLAAC). O endereço ::1 é o loopback, o próprio dispositivo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um registro de acesso traz o instante 2027-03-02T02:15:00Z. Na hora oficial de Palmas, em UTC−3, o acesso ocorreu em",
     "alternativas": [
      "2/3/2027, às 2h15.",
      "2/3/2027, às 23h15.",
      "1º/3/2027, às 22h15.",
      "2/3/2027, às 5h15.",
      "1º/3/2027, às 23h15."
     ],
     "gabarito": 4,
     "comentario": "A letra Z indica UTC. Subtraem-se três horas: 2h15 menos 3 horas resulta em 23h15 do dia anterior.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O serviço que permite descobrir o endereço IP associado a um nome de domínio é o",
     "alternativas": [
      "SMTP.",
      "NAT.",
      "DHCP.",
      "DNS.",
      "IMAP."
     ],
     "gabarito": 3,
     "comentario": "O DNS traduz nomes em endereços IP. O DHCP distribui endereços aos dispositivos da rede, SMTP e IMAP são de e-mail, e o NAT traduz endereços IP.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma investigadora redigiu mensagem com anexo no celular e a enviou. Depois, abriu a mesma caixa postal no computador e viu a mensagem em Enviados. Os protocolos tipicamente usados para o envio e para a sincronização da caixa são, respectivamente,",
     "alternativas": [
      "SMTP e IMAP.",
      "POP3 e SMTP.",
      "SMTP e DHCP.",
      "IMAP e SMTP.",
      "HTTP e DNS."
     ],
     "gabarito": 0,
     "comentario": "SMTP envia, inclusive anexos. IMAP mantém a caixa no servidor e a sincroniza entre dispositivos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O navegador exibiu a indicação de conexão segura ao abrir uma página por HTTPS. Essa informação permite concluir que",
     "alternativas": [
      "o provedor de Internet desconhece o IP de destino.",
      "a comunicação com o domínio indicado está cifrada em trânsito.",
      "a empresa responsável pelo site foi fiscalizada e é idônea.",
      "o computador do usuário está livre de código malicioso.",
      "o conteúdo publicado na página é verdadeiro."
     ],
     "gabarito": 1,
     "comentario": "O HTTPS protege o tráfego e autentica o domínio. Site fraudulento também pode ter certificado. O provedor continua a ver o IP de destino.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um investigado acessou um site comum, sem HTTPS, pela rede Tor. Quanto a esse acesso, assinale a opção correta.",
     "alternativas": [
      "O nó de saída conhece o IP do investigado, mas não o conteúdo.",
      "O provedor de conexão registra o conteúdo da página acessada.",
      "O site registra os endereços IP dos três retransmissores.",
      "O nó de entrada conhece o IP do investigado e o site acessado.",
      "O site registra o IP do nó de saída, e não o do investigado."
     ],
     "gabarito": 4,
     "comentario": "O nó de entrada conhece o usuário, mas não o destino; o de saída conhece o destino, mas não o usuário. Sem HTTPS, o nó de saída pode ver o conteúdo. O site só enxerga o nó de saída.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Quanto ao uso de VPN, assinale a opção correta.",
     "alternativas": [
      "O provedor de Internet do usuário lê o conteúdo que circula no túnel.",
      "O uso de VPN por particular é proibido pelo Marco Civil da Internet.",
      "O prestador do serviço de VPN pode conhecer o IP de origem do usuário.",
      "O site visitado registra o IP residencial do usuário da VPN.",
      "O uso de VPN torna o usuário absolutamente anônimo."
     ],
     "gabarito": 2,
     "comentario": "O prestador da VPN recebe a conexão do usuário e pode ter seu IP e dados de pagamento. O site vê o IP do servidor da VPN. Não há proibição legal geral de uso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um provedor de conexão guarda, sobre determinado cliente, data e hora de início e término da conexão, duração e IP utilizado. À luz do Marco Civil da Internet, esses dados são",
     "alternativas": [
      "dados cadastrais, sem prazo legal de guarda.",
      "registros de conexão, a serem guardados por seis meses.",
      "registros de acesso a aplicações, a serem guardados por seis meses.",
      "registros de conexão, a serem guardados por um ano.",
      "registros de acesso a aplicações, a serem guardados por um ano."
     ],
     "gabarito": 3,
     "comentario": "O conceito está no art. 5º, VI, e o prazo de um ano, no art. 13. Os seis meses são dos registros de acesso a aplicações (art. 15).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na leitura do cabeçalho completo de uma mensagem eletrônica, para reconstruir o percurso desde a origem, o analista deve",
     "alternativas": [
      "desprezar os fusos horários, pois os servidores usam sempre a hora local do leitor.",
      "ler as linhas Received de baixo para cima e dar mais crédito às gravadas pelo servidor do destinatário.",
      "ler as linhas Received de cima para baixo, pois a primeira foi inserida pelo remetente.",
      "considerar o campo From como prova do servidor de origem.",
      "considerar somente o campo Subject e a data informada pelo remetente."
     ],
     "gabarito": 1,
     "comentario": "Cada servidor acrescenta sua linha no topo; assim, a mais baixa é a mais antiga. As linhas inferiores podem ser forjadas, e o campo From também.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma mensagem exibia no campo From o domínio de um banco. O cabeçalho mostrou spf=pass para outro domínio, dkim=none e dmarc=fail. É correto concluir que",
     "alternativas": [
      "a mensagem não foi entregue, porque houve falha no DMARC.",
      "a mensagem partiu do servidor do banco, porque a aprovação no SPF confirma o endereço exibido no campo From.",
      "o servidor estava autorizado por outro domínio, sem correspondência com o do remetente exibido.",
      "o remetente assinou digitalmente a mensagem com certificado ICP-Brasil.",
      "o conteúdo foi cifrado de ponta a ponta."
     ],
     "gabarito": 2,
     "comentario": "O SPF avalia o domínio do envelope. O DMARC exige que SPF ou DKIM passe e corresponda ao domínio do From, o que não ocorreu. A falha não impede necessariamente a entrega.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-5",
   "titulo": "Segurança da informação",
   "base": "Edital PC-TO, item 5 de Informática",
   "status": "pronto",
   "resumo": "<h3>5.1 Princípios básicos</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Princípio</th>\n<th>Garante que</th>\n<th>Violação típica</th>\n<th>Proteção típica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Confidencialidade</b></td>\n<td>Só pessoas autorizadas <b>acessam</b></td>\n<td>Vazamento, espionagem</td>\n<td>Criptografia, controle de acesso</td>\n</tr>\n<tr>\n<td><b>Integridade</b></td>\n<td>A informação <b>não foi alterada</b> indevidamente</td>\n<td>Adulteração de laudo</td>\n<td>Hash, assinatura digital</td>\n</tr>\n<tr>\n<td><b>Disponibilidade</b></td>\n<td>Está <b>acessível quando necessária</b></td>\n<td>Ataque de negação de serviço, pane</td>\n<td>Backup, redundância</td>\n</tr>\n<tr>\n<td><b>Autenticidade</b></td>\n<td>A <b>origem ou autoria</b> é verdadeira</td>\n<td>E-mail forjado</td>\n<td>Assinatura e certificado digital</td>\n</tr>\n</tbody></table></div>\n<p>A sigla <b>CIDA</b> ajuda a lembrar. Dela decorre o <b>não repúdio</b> (irretratabilidade): o autor não consegue negar de modo convincente que praticou o ato, como ao assinar digitalmente.</p>\n<p>Um mesmo ataque pode atingir vários princípios. O ransomware que cifra afeta a <b>disponibilidade</b>; se também copia e ameaça publicar, atinge a <b>confidencialidade</b>.</p>\n<p><b>Ameaça</b> é a causa potencial de dano. <b>Vulnerabilidade</b> é a fraqueza. <b>Risco</b> é a possibilidade de a ameaça explorar a vulnerabilidade e o impacto disso. <b>Incidente</b> é o evento que comprometeu a segurança.</p>\n<h3>5.2 Autenticação multifator, certificado e assinatura digital</h3>\n<h4>Fatores</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Fator</th>\n<th>Exemplos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Algo que se <b>sabe</b></td>\n<td>Senha, PIN, resposta secreta</td>\n</tr>\n<tr>\n<td>Algo que se <b>tem</b></td>\n<td>Celular, token, cartão, chave de segurança</td>\n</tr>\n<tr>\n<td>Algo que se <b>é</b></td>\n<td>Digital, rosto, íris</td>\n</tr>\n</tbody></table></div>\n<p><b>Multifator exige fatores de categorias diferentes.</b> Senha e PIN são dois itens do mesmo fator. Senha e código do aplicativo são dois fatores.</p>\n<p>Do mais frágil ao mais forte: código por SMS (vulnerável a SIM swap), código em aplicativo autenticador, chave de segurança física e <b>chaves de acesso (passkeys)</b>. A passkey usa um par de chaves e fica vinculada ao site verdadeiro, por isso resiste a phishing. O código informado pela vítima a um golpista permite a invasão mesmo com dois fatores ativos.</p>\n<h4>Certificado digital</h4>\n<p>É um documento eletrônico que <b>vincula uma chave pública a uma pessoa, empresa ou site</b>, assinado por uma <b>Autoridade Certificadora (AC)</b>. Contém titular, chave pública, validade, emissor e número de série. <b>Não contém a chave privada</b> do titular como informação pública.</p>\n<p>Na <b>ICP-Brasil</b>, criada pela MP nº 2.200-2/2001:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Entidade</th>\n<th>Papel</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Comitê Gestor</td>\n<td>Define as políticas</td>\n</tr>\n<tr>\n<td>AC Raiz (ITI)</td>\n<td>Topo da cadeia; credencia e certifica as demais ACs</td>\n</tr>\n<tr>\n<td>Autoridade Certificadora</td>\n<td><b>Emite</b>, renova e revoga certificados</td>\n</tr>\n<tr>\n<td>Autoridade de Registro</td>\n<td><b>Identifica</b> o solicitante e encaminha o pedido</td>\n</tr>\n</tbody></table></div>\n<p>O certificado <b>A1</b> fica em arquivo no computador; o <b>A3</b> fica em dispositivo criptográfico (token, cartão) ou na nuvem. Certificado vencido ou revogado perde a confiança para novos usos.</p>\n<h4>Assinatura digital</h4>\n<p>Como funciona:</p>\n<ol>\n<li>Calcula-se o <b>hash</b> do documento.</li>\n<li>O signatário cifra esse hash com a <b>sua chave privada</b>.</li>\n<li>Quem recebe confere com a <b>chave pública do signatário</b> e recalcula o hash.</li>\n<li>Se os valores coincidem, o documento é íntegro e veio do titular.</li>\n</ol>\n<p>Ela garante <b>integridade, autenticidade e não repúdio</b>. <b>Não garante confidencialidade</b>: o documento assinado continua legível.</p>\n<p>A imagem de uma assinatura escaneada <b>não é</b> assinatura digital. A Lei nº 14.063/2020 prevê três espécies de assinatura eletrônica:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Espécie</th>\n<th>Característica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Simples</td>\n<td>Identifica o signatário e associa dados a ele</td>\n</tr>\n<tr>\n<td>Avançada</td>\n<td>Usa certificado fora da ICP-Brasil ou outro meio de comprovação; detecta alteração posterior</td>\n</tr>\n<tr>\n<td>Qualificada</td>\n<td>Usa certificado <b>ICP-Brasil</b>; nível mais elevado de confiabilidade</td>\n</tr>\n</tbody></table></div>\n<h3>5.3 Criptografia e hash</h3>\n<p><b>Criptografia</b> transforma dados legíveis em cifrados, recuperáveis com a chave.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Simétrica</th>\n<th>Assimétrica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Chaves</td>\n<td><b>Uma só</b>, para cifrar e decifrar</td>\n<td><b>Par</b>: pública e privada</td>\n</tr>\n<tr>\n<td>Velocidade</td>\n<td>Rápida; boa para muito volume</td>\n<td>Lenta; boa para pouca informação</td>\n</tr>\n<tr>\n<td>Dificuldade</td>\n<td>Combinar a chave com segurança</td>\n<td>Confiar que a chave pública é da pessoa certa</td>\n</tr>\n<tr>\n<td>Exemplos</td>\n<td>AES, ChaCha20, DES e 3DES (antigos)</td>\n<td>RSA, curvas elípticas</td>\n</tr>\n</tbody></table></div>\n<p><b>Quem usa qual chave.</b> É a questão mais frequente:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Objetivo</th>\n<th>Chave usada</th>\n<th>Quem abre ou confere</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Sigilo</b> de Lia para Bruno</td>\n<td><b>Pública de Bruno</b></td>\n<td>Bruno, com a <b>privada de Bruno</b></td>\n</tr>\n<tr>\n<td><b>Assinatura</b> de Lia</td>\n<td><b>Privada de Lia</b></td>\n<td>Qualquer um, com a <b>pública de Lia</b></td>\n</tr>\n</tbody></table></div>\n<p>Para as duas coisas, Lia assina com a sua privada e cifra com a pública de Bruno. A chave privada <b>nunca</b> é enviada a ninguém.</p>\n<p>O HTTPS combina os métodos: usa criptografia assimétrica para autenticar e acertar uma chave, e simétrica para o tráfego.</p>\n<p><b>Criptografia de ponta a ponta</b>: só os aparelhos de quem conversa têm as chaves; o servidor intermediário não lê o conteúdo. Já a criptografia <b>em trânsito</b> protege o caminho até o servidor, que pode ler.</p>\n<h4>Função de hash</h4>\n<p>Transforma qualquer dado em um código de <b>tamanho fixo</b>, o resumo.</p>\n<ul>\n<li><b>Mesma entrada, mesmo resultado</b>, em qualquer computador.</li>\n<li>Mudança mínima na entrada produz resultado muito diferente.</li>\n<li>É de <b>mão única</b>: não se recupera o original a partir do resumo. <b>Hash não é criptografia</b> e não tem chave para decifrar.</li>\n<li><b>Colisão</b> é haver duas entradas com o mesmo resumo. Um bom algoritmo torna inviável encontrá-la.</li>\n</ul>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Algoritmo</th>\n<th>Tamanho</th>\n<th>Situação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>MD5</td>\n<td>128 bits (32 dígitos hexadecimais)</td>\n<td>Inseguro contra colisão intencional</td>\n</tr>\n<tr>\n<td>SHA-1</td>\n<td>160 bits (40 dígitos)</td>\n<td>Inseguro contra colisão intencional</td>\n</tr>\n<tr>\n<td><b>SHA-256</b></td>\n<td>256 bits (64 dígitos)</td>\n<td>Recomendado</td>\n</tr>\n<tr>\n<td>SHA-512</td>\n<td>512 bits (128 dígitos)</td>\n<td>Recomendado</td>\n</tr>\n</tbody></table></div>\n<p>O tamanho do resumo não depende do arquivo: um texto de uma linha e um vídeo de 4 GB têm SHA-256 de 64 dígitos. <b>Renomear</b> o arquivo não altera o hash, porque o nome não faz parte do conteúdo. Abrir e <b>salvar de novo</b> pode alterar.</p>\n<p>Senhas devem ser guardadas em hash com <b>sal</b> (valor aleatório) e função lenta. O sal impede que senhas iguais gerem resumos iguais.</p>\n<h3>5.4 Códigos maliciosos</h3>\n<p><b>Malware</b> é o gênero; os demais são espécies. A classificação olha para <b>como se espalha</b> e <b>o que faz</b>, e um mesmo programa pode reunir várias funções.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Característica que resolve a questão</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Vírus</b></td>\n<td><b>Precisa de hospedeiro</b> (arquivo ou programa) e de <b>execução</b>; insere cópias de si</td>\n</tr>\n<tr>\n<td><b>Worm</b></td>\n<td><b>Propaga-se sozinho</b> pela rede, explorando falhas; não precisa de hospedeiro</td>\n</tr>\n<tr>\n<td><b>Trojan</b> (cavalo de Troia)</td>\n<td>Parece útil, mas esconde função maliciosa; <b>não se replica</b></td>\n</tr>\n<tr>\n<td><b>Spyware</b></td>\n<td>Espiona e envia informações</td>\n</tr>\n<tr>\n<td><b>Keylogger</b></td>\n<td>Registra o que é <b>digitado</b></td>\n</tr>\n<tr>\n<td><b>Screenlogger</b></td>\n<td>Registra a tela, sobretudo ao clicar</td>\n</tr>\n<tr>\n<td><b>Ransomware</b></td>\n<td><b>Bloqueia ou cifra</b> dados e exige resgate</td>\n</tr>\n<tr>\n<td><b>Bot</b> e <b>botnet</b></td>\n<td>Máquina controlada a distância; botnet é a <b>rede</b> delas</td>\n</tr>\n<tr>\n<td><b>Backdoor</b></td>\n<td>Abre acesso para retorno do invasor</td>\n</tr>\n<tr>\n<td><b>RAT</b></td>\n<td>Controle remoto completo do dispositivo</td>\n</tr>\n<tr>\n<td><b>Rootkit</b></td>\n<td><b>Esconde</b> a presença do invasor</td>\n</tr>\n<tr>\n<td><b>Adware</b></td>\n<td>Exibe anúncios</td>\n</tr>\n<tr>\n<td><b>Infostealer</b></td>\n<td>Rouba senhas, cookies e carteiras</td>\n</tr>\n</tbody></table></div>\n<h4>Pares que confundem</h4>\n<ul>\n<li><b>Vírus e worm</b>: o vírus depende de execução do arquivo hospedeiro; o worm explora falhas e se copia pela rede.</li>\n<li><b>Trojan e vírus</b>: o trojan entra porque a vítima o instala, e não se multiplica.</li>\n<li><b>Keylogger e spyware</b>: keylogger é uma espécie de spyware.</li>\n<li><b>Ransomware que se espalha sozinho</b>: combina característica de worm com efeito de ransomware. O efeito (resgate) define o ransomware.</li>\n</ul>\n<p><b>Botnet</b> serve para enviar spam, distribuir malware e realizar <b>DDoS</b>, a negação de serviço distribuída, que sobrecarrega o alvo com acessos de muitas origens. O DDoS atinge a <b>disponibilidade</b>; não é, em si, invasão nem furto de dados. O dono da máquina infectada normalmente é vítima, não autor.</p>\n<p><b>Ransomware: o que fazer.</b> Isolar da rede as máquinas atingidas, preservar registros e a mensagem de resgate, comunicar, não apagar o ambiente antes da coleta e restaurar por backup limpo. Pagar não garante a recuperação.</p>\n<p><b>Como se entra</b>: anexo, link, programa pirata, falha não corrigida, senha fraca em acesso remoto, pen drive, anúncio malicioso, aplicativo fora da loja oficial.</p>\n<blockquote>\n<p><b>Cai assim.</b> &quot;O worm precisa que o usuário execute o arquivo infectado&quot;, &quot;o trojan se replica pela rede&quot;, &quot;o antivírus atualizado impede qualquer infecção&quot;. Desconfie de &quot;qualquer&quot;, &quot;sempre&quot;, &quot;garante&quot; e &quot;impossível&quot;.</p>\n</blockquote>",
   "mapa": {
    "t": "Segurança da informação",
    "c": [
     {
      "t": "Princípios básicos"
     },
     {
      "t": "Autenticação multifator, certificado e assinatura digital"
     },
     {
      "t": "Criptografia e hash"
     },
     {
      "t": "Códigos maliciosos"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Um ataque sobrecarregou o portal de registro de ocorrências com milhões de acessos simultâneos, deixando-o fora do ar por horas, sem acesso indevido a dados. O princípio da segurança da informação diretamente violado foi",
     "alternativas": [
      "a confidencialidade.",
      "a integridade.",
      "a irretratabilidade.",
      "a disponibilidade.",
      "a autenticidade."
     ],
     "gabarito": 3,
     "comentario": "O sistema deixou de estar acessível quando necessário. Não houve leitura nem alteração indevida. Trata-se de negação de serviço distribuída (DDoS).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que representa autenticação multifator.",
     "alternativas": [
      "Senha e impressão digital.",
      "PIN e senha.",
      "Dois códigos gerados pelo mesmo token.",
      "Senha e resposta à pergunta secreta.",
      "Rosto e impressão digital."
     ],
     "gabarito": 0,
     "comentario": "São necessários fatores de categorias diferentes. Senha é algo que se sabe, e impressão digital é algo que se é. As demais opções repetem a mesma categoria.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Bruno deseja enviar a Lia um arquivo que só ela consiga ler, usando criptografia assimétrica. Para cifrar o arquivo, Bruno deve usar",
     "alternativas": [
      "a chave privada de Lia.",
      "o hash da chave privada de Lia.",
      "a chave pública de Bruno.",
      "a chave privada de Bruno.",
      "a chave pública de Lia."
     ],
     "gabarito": 4,
     "comentario": "Para obter sigilo, cifra-se com a chave pública do destinatário, que decifra com a própria chave privada. Usar a privada do remetente serve para assinar.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um delegado assinou digitalmente um documento e o enviou por e-mail, sem adotar outra medida de proteção. A assinatura digital, nesse caso,",
     "alternativas": [
      "impede tecnicamente qualquer alteração posterior no arquivo.",
      "garante a confidencialidade, pois o documento foi cifrado com a chave pública do delegado.",
      "permite verificar a integridade e a autoria, mas não oculta o conteúdo.",
      "equivale à imagem digitalizada da assinatura manuscrita.",
      "é conferida com a chave privada do delegado."
     ],
     "gabarito": 2,
     "comentario": "A assinatura é feita com a chave privada e conferida com a pública. Ela não impede a alteração, mas permite detectá-la, e não oferece sigilo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação às funções de hash, assinale a opção correta.",
     "alternativas": [
      "A mudança do nome do arquivo altera o resumo do seu conteúdo.",
      "O SHA-256 gera resumo de mesmo tamanho para arquivos de tamanhos diferentes.",
      "O resumo permite reconstruir o arquivo original, com a chave adequada.",
      "O MD5 é preferível ao SHA-256 por ser imune a colisões.",
      "Alteração mínima no conteúdo produz resumo quase idêntico."
     ],
     "gabarito": 1,
     "comentario": "O resumo tem tamanho fixo, é de mão única e muda muito com qualquer alteração de conteúdo. O nome não integra o conteúdo. O MD5 é vulnerável a colisões intencionais.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em uma infraestrutura de chaves públicas, a entidade que emite e revoga certificados digitais e a que identifica presencial ou remotamente o solicitante são, respectivamente,",
     "alternativas": [
      "o Comitê Gestor e a Autoridade Certificadora Raiz.",
      "a Autoridade de Registro e a Autoridade Certificadora.",
      "a Autoridade Certificadora Raiz e o titular do certificado.",
      "a Autoridade de Registro e o Comitê Gestor.",
      "a Autoridade Certificadora e a Autoridade de Registro."
     ],
     "gabarito": 4,
     "comentario": "A AC emite, renova e revoga certificados. A AR faz a identificação do solicitante e encaminha o pedido. A AC Raiz credencia as demais ACs.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um código malicioso aproveitou falha não corrigida no sistema operacional e se copiou para dezenas de computadores da rede, sem ação dos usuários e sem inserir cópias em outros programas. Essa forma de propagação caracteriza",
     "alternativas": [
      "um vírus.",
      "um cavalo de Troia.",
      "um keylogger.",
      "um worm.",
      "um adware."
     ],
     "gabarito": 3,
     "comentario": "O worm se propaga sozinho pela rede. O vírus depende de hospedeiro e de execução, e o cavalo de Troia não se replica.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um aplicativo de lanterna, instalado pelo próprio usuário, funcionava normalmente, mas também enviava a terceiros as senhas armazenadas no aparelho. Não havia mecanismo de replicação. Quanto à forma de entrada no dispositivo, trata-se de",
     "alternativas": [
      "cavalo de Troia.",
      "worm.",
      "botnet.",
      "vírus.",
      "ransomware."
     ],
     "gabarito": 0,
     "comentario": "O programa parece útil, mas esconde função maliciosa e não se replica. A função de roubar informações é de spyware, mas a pergunta foi sobre a forma de entrada.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma empresa teve arquivos cifrados e recebeu mensagem exigindo pagamento, sob a ameaça adicional de divulgação de cópias obtidas antes da cifragem. A ação atingiu",
     "alternativas": [
      "apenas a disponibilidade das informações.",
      "apenas a autenticidade das informações.",
      "apenas a confidencialidade das informações.",
      "a disponibilidade e a confidencialidade das informações.",
      "a irretratabilidade e a autenticidade das informações."
     ],
     "gabarito": 3,
     "comentario": "A cifragem impede o acesso, e a cópia não autorizada quebra o sigilo. É o ransomware de dupla extorsão.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Acerca da criptografia simétrica e assimétrica, assinale a opção correta.",
     "alternativas": [
      "A assimétrica torna desnecessário proteger a chave privada.",
      "A simétrica exige um par de chaves, uma pública e uma privada.",
      "A simétrica usa a mesma chave para cifrar e decifrar e é mais rápida para grandes volumes.",
      "O HTTPS usa apenas criptografia assimétrica em todo o tráfego, por ser mais rápida que a simétrica.",
      "O RSA é exemplo de algoritmo simétrico, e o AES, de assimétrico."
     ],
     "gabarito": 2,
     "comentario": "AES é simétrico e RSA é assimétrico. O HTTPS combina os dois: a assimétrica ajuda na autenticação e no acerto da chave, e a simétrica protege o tráfego.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-6",
   "titulo": "Crimes cibernéticos e fraudes eletrônicas",
   "base": "Edital PC-TO, item 6 de Informática",
   "status": "pronto",
   "resumo": "<p><b>Crime cibernético próprio</b> tem o sistema ou o dado como alvo, como a invasão de dispositivo. <b>Impróprio</b> usa a tecnologia como meio de crime comum, como o estelionato ou a ameaça por mensagem.</p>\n<h3>6.1 Engenharia social e phishing</h3>\n<p><b>Engenharia social</b> é a manipulação de <b>pessoas</b> para que entreguem informações ou façam algo. Explora urgência, medo, autoridade, curiosidade, ganância e confiança. Pode acontecer sem nenhuma tecnologia.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Golpe</th>\n<th>Característica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Phishing</b></td>\n<td>Mensagem falsa em massa para capturar dados ou instalar malware</td>\n</tr>\n<tr>\n<td><b>Spear phishing</b></td>\n<td>Dirigido a uma <b>pessoa ou grupo específico</b>, com dados reais</td>\n</tr>\n<tr>\n<td><b>Whaling</b></td>\n<td>Spear phishing contra <b>alta direção</b></td>\n</tr>\n<tr>\n<td><b>Smishing</b></td>\n<td>Por <b>SMS</b> ou mensagem de texto</td>\n</tr>\n<tr>\n<td><b>Vishing</b></td>\n<td>Por <b>voz</b>, em ligação</td>\n</tr>\n<tr>\n<td><b>Quishing</b></td>\n<td>Por <b>QR code</b></td>\n</tr>\n<tr>\n<td><b>Pharming</b></td>\n<td>Desvia o acesso ao site verdadeiro para um falso, por alteração de <b>DNS</b> ou do computador; a vítima pode digitar o endereço certo</td>\n</tr>\n<tr>\n<td><b>BEC</b></td>\n<td>Comprometimento de e-mail corporativo, com ordem falsa de pagamento</td>\n</tr>\n<tr>\n<td><b>Pretexting</b></td>\n<td>História inventada para obter dados</td>\n</tr>\n<tr>\n<td><b>Baiting</b></td>\n<td>Isca, como pen drive &quot;esquecido&quot;</td>\n</tr>\n<tr>\n<td><b>Tailgating</b></td>\n<td>Entrar em área restrita atrás de alguém autorizado</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> A alternativa descreve alguém que digitou o endereço correto do banco e caiu em página falsa. É <b>pharming</b>, não phishing comum, porque não houve link enganoso: o desvio ocorreu na resolução do nome.</p>\n</blockquote>\n<p><b>Sinais de alerta</b>: urgência, ameaça de bloqueio, pedido de senha ou código, domínio parecido (<code>bancoo.com.br</code>, <code>banc0.com.br</code>), link encurtado, anexo inesperado, mudança de conta de pagamento. Boa ortografia não prova que a mensagem é verdadeira, sobretudo depois da IA generativa. A defesa principal é <b>confirmar por outro canal já conhecido</b>.</p>\n<h3>6.2 Invasão, SIM swap e fraudes em pagamentos</h3>\n<h4>Tomada de contas</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Situação</th>\n<th>O que ocorreu</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Sequestro do WhatsApp por código</b></td>\n<td>A vítima informa o código de verificação e o golpista registra a conta em outro aparelho. O <b>chip não é afetado</b></td>\n</tr>\n<tr>\n<td><b>SIM swap</b></td>\n<td>O número é transferido para um <b>chip do criminoso</b>, por engano ou corrupção na operadora. A vítima <b>perde o sinal</b></td>\n</tr>\n<tr>\n<td><b>Perfil falso</b></td>\n<td>O golpista usa foto e nome da vítima com <b>outro número</b>. Nenhuma conta foi invadida</td>\n</tr>\n<tr>\n<td><b>Dispositivo conectado</b></td>\n<td>Alguém com acesso ao celular lê o QR code e espelha a conta</td>\n</tr>\n<tr>\n<td><b>Vazamento e reutilização de senha</b></td>\n<td>Senha de um site é testada em outros (credential stuffing)</td>\n</tr>\n</tbody></table></div>\n<p>No <b>SIM swap</b>, o criminoso passa a receber ligações e SMS, inclusive códigos de recuperação de contas. A proteção é usar aplicativo autenticador ou chave de acesso em vez de SMS e ativar a confirmação em duas etapas com PIN no WhatsApp. Diante da perda repentina de sinal, deve-se contatar a operadora e os bancos. O nome &quot;clonagem&quot; é popular: em regra, não há dois chips iguais funcionando, mas a transferência da linha.</p>\n<h4>Meios de pagamento</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Fraude</th>\n<th>Como age</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Falsa central</td>\n<td>Ligação de &quot;segurança do banco&quot; convence a vítima a transferir ou a instalar aplicativo</td>\n</tr>\n<tr>\n<td>Acesso remoto (&quot;mão fantasma&quot;)</td>\n<td>Aplicativo controla o celular da vítima</td>\n</tr>\n<tr>\n<td>Boleto falso</td>\n<td>Código de barras alterado; confira o <b>beneficiário</b> antes de pagar</td>\n</tr>\n<tr>\n<td>Pix com QR code trocado</td>\n<td>Valor vai para outra conta</td>\n</tr>\n<tr>\n<td>Falso Pix por engano</td>\n<td>Pede devolução para outra chave e depois contesta o original</td>\n</tr>\n<tr>\n<td>Comprovante falso</td>\n<td>Imagem forjada ou agendamento cancelado depois</td>\n</tr>\n<tr>\n<td>Cartão</td>\n<td>Captura de dados em maquininha adulterada, site falso ou aproximação indevida</td>\n</tr>\n<tr>\n<td>Conta laranja</td>\n<td>Conta de terceiro usada para receber e dispersar o dinheiro</td>\n</tr>\n</tbody></table></div>\n<p><b>Pix.</b> É o pagamento instantâneo do Banco Central, disponível todos os dias, a qualquer hora. A chave (CPF/CNPJ, e-mail, celular ou aleatória) é um apelido da conta. Cada transação tem um <b>identificador único</b> (EndToEndId), essencial para a investigação.</p>\n<p><b>Mecanismo Especial de Devolução (MED).</b> Serve para <b>fraude, golpe, crime</b> ou falha operacional da instituição. Não serve para arrependimento, desacordo comercial ou erro de digitação de quem pagou.</p>\n<blockquote>\n<p><b>Mudou.</b> Desde fevereiro de 2026, o MED permite rastrear o dinheiro pelas <b>contas seguintes</b>, e não só na primeira que o recebeu. A vítima tem até <b>80 dias</b> da transação para pedir. Desde 1º de setembro de 2026, quem sofreu devolução indevida tem 80 dias para contestá-la; antes eram 30. A análise de fraude pelas instituições é feita em até 7 dias. A devolução depende de haver saldo: pode ser parcial ou não ocorrer.</p>\n</blockquote>\n<p><b>Providências imediatas</b>: contestar no aplicativo do banco (MED), registrar ocorrência, guardar comprovante com identificador, conversas, números e links, e não apagar nada do aparelho.</p>\n<h4>Enquadramento penal</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Conduta</th>\n<th>Tipo</th>\n<th>Pena atual</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Invadir dispositivo de uso alheio para obter, adulterar ou destruir dados sem autorização, ou instalar vulnerabilidade para vantagem ilícita</td>\n<td>CP, art. 154-A, caput</td>\n<td>Reclusão, 1 a 4 anos, e multa</td>\n</tr>\n<tr>\n<td>Invasão com obtenção de comunicações privadas, segredos ou informações sigilosas, ou controle remoto</td>\n<td>Art. 154-A, § 3º</td>\n<td>Reclusão, 2 a 5 anos, e multa</td>\n</tr>\n<tr>\n<td>Furto mediante fraude por dispositivo eletrônico</td>\n<td>Art. 155, § 4º-B</td>\n<td>Reclusão, 4 a 10 anos, e multa</td>\n</tr>\n<tr>\n<td>Fraude eletrônica</td>\n<td>Art. 171, § 2º-A</td>\n<td>Reclusão, 4 a 8 anos, e multa</td>\n</tr>\n<tr>\n<td>Ceder conta para trânsito de dinheiro de crime (conta laranja)</td>\n<td>Art. 171, § 2º, VII</td>\n<td>Reclusão, 1 a 5 anos, e multa</td>\n</tr>\n<tr>\n<td>Fraude com ativos virtuais</td>\n<td>Art. 171-A</td>\n<td>Reclusão, 4 a 8 anos, e multa</td>\n</tr>\n<tr>\n<td>Interromper serviço telemático ou de informação de utilidade pública</td>\n<td>Art. 266, § 1º</td>\n<td>Reclusão, 2 a 4 anos, e multa</td>\n</tr>\n<tr>\n<td>Falsificar cartão de crédito ou débito</td>\n<td>Art. 298, parágrafo único</td>\n<td>Reclusão, 1 a 5 anos, e multa</td>\n</tr>\n</tbody></table></div>\n<p><b>Furto ou estelionato?</b> Pergunte: <b>quem tirou o valor do patrimônio da vítima?</b></p>\n<ul>\n<li><b>Furto mediante fraude</b>: a fraude serve para reduzir a vigilância, e o <b>agente subtrai</b>. Exemplo: malware captura a senha e o criminoso faz a transferência.</li>\n<li><b>Estelionato (fraude eletrônica)</b>: a vítima, enganada, <b>entrega</b> a vantagem. Exemplo: ela mesma faz o Pix para o falso parente.</li>\n</ul>\n<blockquote>\n<p><b>Mudou.</b> A Lei nº 15.397, de 30/4/2026, alterou penas e criou a figura da conta laranja. Também revogou o § 5º do art. 171, que exigia representação no estelionato como regra. Sem essa exigência, vale a regra geral da ação penal pública incondicionada. Na invasão de dispositivo, a <b>representação continua exigida</b>, salvo crime contra a administração pública ou concessionária de serviço público (art. 154-B).</p>\n</blockquote>\n<h3>6.3 Conteúdo sintético (deepfake)</h3>\n<p><b>Deepfake</b> é imagem, vídeo ou áudio criado ou alterado por inteligência artificial para parecer real. Entre as formas estão a troca de rosto, a sincronia labial, a <b>clonagem de voz</b> e a criação de pessoa inexistente. Já a edição simples, como cortar ou desacelerar um vídeo verdadeiro para enganar, é chamada de <i>cheapfake</i>: engana sem IA.</p>\n<p><b>Indícios em vídeo e imagem</b>: boca fora de sincronia, piscar anormal, bordas do rosto borradas, dentes e mãos estranhos, luz e sombras incoerentes, reflexos diferentes nos olhos, textos deformados no fundo. <b>Em áudio</b>: entonação uniforme, ausência de respiração, ruído de fundo que muda de repente.</p>\n<p><b>Limites.</b> Nenhum indício é conclusivo, e a ausência deles não prova autenticidade, porque a técnica melhora. Detectores automáticos têm falsos positivos e negativos. Compressão por aplicativo de mensagem também cria defeitos em vídeos verdadeiros.</p>\n<h4>Verificação básica</h4>\n<ol>\n<li>Guardar o arquivo original, com o hash, e a origem.</li>\n<li>Localizar a primeira publicação e outras versões.</li>\n<li>Conferir contexto: data, lugar, clima, agenda da pessoa.</li>\n<li>Verificar metadados e credenciais de conteúdo, se houver.</li>\n<li>Confirmar com a pessoa por canal conhecido.</li>\n<li>Encaminhar à perícia quando a autenticidade for relevante.</li>\n</ol>\n<h4>Leis que mencionam a tecnologia</h4>\n<ul>\n<li><b>Violência psicológica contra a mulher</b> (CP, art. 147-B, parágrafo único): pena aumentada de metade se houver uso de inteligência artificial ou de outro recurso que altere imagem ou som da vítima.</li>\n<li><b>ECA, art. 241-C</b>, com redação da Lei nº 15.487/2026: simular a participação de criança ou adolescente em conteúdo de violência sexual, inclusive com IA. Reclusão, 3 a 5 anos, e multa.</li>\n<li>Conforme o caso, também podem incidir fraude eletrônica, crimes contra a honra e o art. 218-C do CP.</li>\n</ul>\n<p>Criar um deepfake <b>não é, por si só, crime autônomo</b> na legislação considerada nesta apostila. O enquadramento depende da finalidade e do resultado.</p>",
   "mapa": {
    "t": "Crimes cibernéticos e fraudes eletrônicas",
    "c": [
     {
      "t": "Engenharia social e phishing"
     },
     {
      "t": "Invasão, SIM swap e fraudes em pagamentos"
     },
     {
      "t": "Conteúdo sintético (deepfake)"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "A vítima digitou corretamente o endereço do seu banco, mas, em razão de alteração maliciosa na resolução de nomes do roteador, foi levada a uma página idêntica e falsa. A técnica empregada foi",
     "alternativas": [
      "o pharming.",
      "o vishing.",
      "o whaling.",
      "o tailgating.",
      "o smishing."
     ],
     "gabarito": 0,
     "comentario": "No pharming, o desvio ocorre na resolução do nome (DNS) ou no computador, sem depender de link enganoso. Smishing usa mensagem de texto, vishing usa voz, e whaling mira a alta direção.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um criminoso pesquisou a rotina de um servidor do setor financeiro e lhe enviou e-mail personalizado, com nomes de colegas e número de processo reais, para obter sua senha. A conduta é classificada, de modo mais específico, como",
     "alternativas": [
      "negação de serviço.",
      "baiting.",
      "quishing.",
      "pharming.",
      "spear phishing."
     ],
     "gabarito": 4,
     "comentario": "O ataque é dirigido a pessoa determinada e usa informações verdadeiras para ganhar credibilidade. Quishing usa QR code, e baiting usa isca.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Subitamente, o celular da vítima ficou sem sinal da operadora. Em seguida, contas protegidas por código enviado por SMS foram acessadas por terceiros. O quadro é típico de",
     "alternativas": [
      "keylogger.",
      "SIM swap.",
      "pharming.",
      "ataque de força bruta ao IMEI.",
      "perfil falso em aplicativo de mensagens."
     ],
     "gabarito": 1,
     "comentario": "A linha foi transferida para chip em poder do criminoso, que passou a receber os SMS. Na criação de perfil falso, a vítima não perde o sinal.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um golpista usou a foto e o nome de Marta em conta de aplicativo de mensagens registrada com outro número e pediu dinheiro à mãe dela, que fez a transferência. Quanto à conta de Marta, é correto afirmar que",
     "alternativas": [
      "ela foi registrada em outro aparelho com o código de verificação.",
      "ela foi invadida por meio de SIM swap.",
      "ela foi espelhada em dispositivo conectado.",
      "ela não foi invadida, pois houve criação de perfil falso.",
      "ela foi cifrada por ransomware."
     ],
     "gabarito": 3,
     "comentario": "O golpista só copiou nome e foto, com outro número. A conta original não foi tocada. A mãe foi induzida a erro e entregou o dinheiro, o que se ajusta à fraude eletrônica.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um programa malicioso capturou a senha bancária da vítima, e o criminoso, sem qualquer participação dela, transferiu os valores da conta. De acordo com o Código Penal, a conduta patrimonial se amolda a",
     "alternativas": [
      "apropriação indébita.",
      "furto qualificado mediante fraude por meio de dispositivo eletrônico ou informático.",
      "roubo impróprio.",
      "estelionato simples, por falta de violência.",
      "estelionato na modalidade de fraude eletrônica, porque houve uso de meio informático."
     ],
     "gabarito": 1,
     "comentario": "O agente subtraiu o valor, e a fraude serviu para afastar a vigilância (art. 155, § 4º-B). No estelionato, a própria vítima, enganada, entrega a vantagem.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "João cedeu, mediante pagamento, sua conta bancária para que nela transitassem recursos provenientes de atividade criminosa. De acordo com o Código Penal em vigor em dezembro de 2026, a cessão de conta laranja",
     "alternativas": [
      "é conduta atípica quando o cedente não participa do crime anterior.",
      "só configura crime se a cessão for gratuita.",
      "está prevista entre as condutas equiparadas ao estelionato.",
      "é punida apenas como infração administrativa.",
      "é modalidade de invasão de dispositivo informático."
     ],
     "gabarito": 2,
     "comentario": "A Lei nº 15.397/2026 incluiu o inciso VII no § 2º do art. 171. A cessão pode ser gratuita ou onerosa.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação ao Mecanismo Especial de Devolução do Pix, assinale a opção correta, considerando as regras vigentes em dezembro de 2026.",
     "alternativas": [
      "Garante a devolução integral em sete dias, ainda que não haja saldo nas contas que receberam o valor.",
      "Deve ser pedido em até sete dias da transação.",
      "Destina-se a casos de arrependimento de compra.",
      "Depende de prévia sentença condenatória.",
      "Pode alcançar contas para as quais o valor foi transferido após o primeiro recebimento."
     ],
     "gabarito": 4,
     "comentario": "Desde fevereiro de 2026, o rastreamento abrange contas seguintes. O pedido pode ser feito em até 80 dias da transação, para fraude ou falha operacional, e a devolução depende de saldo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Acerca da identificação de deepfakes, assinale a opção correta.",
     "alternativas": [
      "A ausência de falhas visíveis não comprova que o vídeo seja autêntico.",
      "Os detectores automáticos dispensam a perícia, por não apresentarem erro.",
      "A clonagem de voz não é considerada conteúdo sintético.",
      "A presença de defeito de compressão comprova o uso de inteligência artificial.",
      "Todo vídeo editado é deepfake, ainda que apenas cortado."
     ],
     "gabarito": 0,
     "comentario": "Os indícios não são conclusivos em nenhum dos sentidos. A compressão também gera defeitos em vídeo real, e a simples edição de vídeo verdadeiro não depende de IA.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-7",
   "titulo": "Preservação de evidências digitais",
   "base": "Edital PC-TO, item 7 de Informática",
   "status": "pronto",
   "resumo": "<h3>7.1 Evidência digital e metadados</h3>\n<p><b>Evidência digital</b> é a informação com valor probatório armazenada ou transmitida em formato digital. Pode estar em celular, computador, câmera, roteador, veículo, nuvem ou registro de provedor.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Característica</th>\n<th>Consequência prática</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Frágil e alterável</b></td>\n<td>Ligar, abrir ou conectar já pode modificar dados</td>\n</tr>\n<tr>\n<td><b>Volátil</b>, em parte</td>\n<td>O que está na memória RAM some ao desligar</td>\n</tr>\n<tr>\n<td><b>Copiável com exatidão</b></td>\n<td>A cópia bit a bit pode ser examinada no lugar do original</td>\n</tr>\n<tr>\n<td><b>Remota</b></td>\n<td>Pode ser apagada a distância</td>\n</tr>\n<tr>\n<td><b>Nem sempre visível</b></td>\n<td>Há dados excluídos, ocultos ou cifrados</td>\n</tr>\n</tbody></table></div>\n<p><b>Metadados</b> são <b>dados sobre dados</b>.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Exemplos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>De sistema</td>\n<td>Nome, tamanho, datas de criação, modificação e acesso</td>\n</tr>\n<tr>\n<td>De documento</td>\n<td>Autor, programa, última pessoa que salvou</td>\n</tr>\n<tr>\n<td>De imagem (<b>EXIF</b>)</td>\n<td>Data, modelo da câmera, abertura, <b>coordenadas GPS</b></td>\n</tr>\n<tr>\n<td>De comunicação</td>\n<td>Quem, com quem, quando, duração, IP, sem o conteúdo</td>\n</tr>\n</tbody></table></div>\n<p>Cuidados na interpretação:</p>\n<ul>\n<li>Metadados <b>podem ser alterados</b> e dependem do relógio do aparelho.</li>\n<li><b>Copiar</b> um arquivo pode gerar nova data de criação no destino, mantendo a de modificação. Por isso é possível ver &quot;criado&quot; depois de &quot;modificado&quot;.</li>\n<li>Redes sociais e aplicativos de mensagem costumam <b>remover ou reduzir</b> o EXIF. A ausência de EXIF, portanto, não indica fraude.</li>\n<li>Enviar a foto como documento tende a preservar mais dados que enviar como foto.</li>\n</ul>\n<h3>7.2 Identificar, isolar e preservar dispositivos</h3>\n<p>A norma <b>ABNT NBR ISO/IEC 27037</b> organiza o tratamento inicial em quatro processos, e o STJ já a usou como parâmetro técnico:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Processo</th>\n<th>O que é</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Identificação</b></td>\n<td>Procurar, reconhecer e documentar as fontes possíveis</td>\n</tr>\n<tr>\n<td><b>Coleta</b></td>\n<td>Recolher o dispositivo físico</td>\n</tr>\n<tr>\n<td><b>Aquisição</b></td>\n<td>Fazer a cópia dos dados</td>\n</tr>\n<tr>\n<td><b>Preservação</b></td>\n<td>Proteger a integridade durante todo o percurso</td>\n</tr>\n</tbody></table></div>\n<h4>Primeiros passos no local</h4>\n<ol>\n<li><b>Segurança</b> das pessoas e controle do ambiente.</li>\n<li><b>Afastar</b> as pessoas dos aparelhos e não aceitar &quot;ajuda&quot; do suspeito para mexer neles.</li>\n<li><b>Fotografar</b> a posição, as telas, os cabos e as ligações, antes de tocar.</li>\n<li><b>Anotar</b> estado (ligado, bloqueado), data e hora exibidas e a hora real.</li>\n<li><b>Isolar</b> da rede.</li>\n<li><b>Decidir</b> sobre manter ligado, conforme o caso.</li>\n<li><b>Identificar, embalar, lacrar e registrar</b> cada item separadamente.</li>\n<li>Recolher também carregadores, cabos, chips, cartões, tokens e anotações com senhas ou palavras de recuperação, nos limites da ordem.</li>\n</ol>\n<h4>Ligado ou desligado?</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Situação</th>\n<th>Conduta inicial recomendada</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Desligado</b></td>\n<td><b>Não ligar.</b> O início do sistema altera arquivos</td>\n</tr>\n<tr>\n<td><b>Celular ligado</b></td>\n<td>Manter ligado e carregado, <b>isolar da rede</b> e encaminhar rapidamente. Desligar pode exigir a senha para novo acesso e dificultar a extração</td>\n</tr>\n<tr>\n<td><b>Computador ligado</b></td>\n<td>Não desligar por impulso. Avaliar memória RAM, criptografia e conexões; acionar o perito</td>\n</tr>\n<tr>\n<td><b>Destruição em curso</b> (dados sendo apagados)</td>\n<td>Interromper o quanto antes; pode justificar cortar a energia</td>\n</tr>\n</tbody></table></div>\n<p><b>Isolamento do celular</b>: modo avião, desativação de Wi-Fi e Bluetooth ou embalagem que bloqueia sinais (<b>bolsa de Faraday</b>). O objetivo é impedir <b>apagamento remoto</b> e entrada de dados novos. Em bolsa bloqueadora, o aparelho gasta mais bateria procurando sinal, daí a necessidade de alimentação. Colocar em modo avião exige interação, que deve ser registrada.</p>\n<p><b>Volatilidade.</b> Coleta-se primeiro o que se perde mais rápido: memória RAM, conexões e processos; depois, discos; por fim, backups e mídias de arquivo.</p>\n<p><b>O que não fazer</b>: navegar pelas conversas, tirar prints percorrendo o aparelho, abrir arquivos no original, conectar o disco sem proteção, tentar senhas repetidamente, instalar programas.</p>\n<p><b>Cópia forense.</b> A <b>imagem</b> bit a bit reproduz toda a mídia, inclusive áreas livres onde pode haver restos de arquivos apagados. Copiar e colar só leva os arquivos visíveis. Usa-se <b>bloqueador de escrita</b> para o original não ser modificado. O exame é feito na <b>cópia</b>. Em celulares modernos, a criptografia pode impedir a cópia completa, e se faz a extração possível, documentando seus limites.</p>\n<h4>Apreender não é acessar</h4>\n<blockquote>\n<p><b>Mudou.</b> No <b>Tema 977</b> (ARE 1.042.075, tese de 25/6/2025), o STF decidiu, em síntese:</p>\n<ul>\n<li>A <b>mera apreensão</b> do celular, pelo art. 6º do CPP ou em flagrante, <b>não depende</b> de ordem judicial.</li>\n<li>O <b>acesso aos dados</b> do aparelho assim apreendido depende de <b>consentimento expresso e livre do titular</b> ou de <b>decisão judicial prévia</b>.</li>\n<li>No <b>encontro fortuito</b> (aparelho esquecido no local do crime, por exemplo), o acesso para esclarecer a autoria do fato ou quem é o dono <b>não depende</b> de consentimento nem de decisão prévia, mas deve ser <b>justificado depois</b>.</li>\n<li>A polícia pode adotar providências para <b>preservar dados e metadados</b> antes da autorização, com justificativa posterior.</li>\n</ul>\n</blockquote>\n<h3>7.3 Integridade e cadeia de custódia</h3>\n<p><b>Uso do hash.</b> Calcula-se o resumo no momento da aquisição, registra-se no documento e recalcula-se depois. Valores iguais demonstram que o conteúdo <b>não mudou desde o primeiro cálculo</b>.</p>\n<blockquote>\n<p><b>Cai assim.</b> &quot;O hash prova que o conteúdo é verdadeiro&quot; ou &quot;prova quem é o autor&quot;. Não prova. Também não mostra o que aconteceu <b>antes</b> do primeiro cálculo. E o hash <b>não substitui</b> a cadeia de custódia: um trata da integridade dos dados; a outra documenta quem teve a posse, quando e para quê.</p>\n</blockquote>\n<p>Se um único bit mudar, o hash da imagem inteira será diferente. Por isso é útil calcular também o hash de cada arquivo extraído.</p>\n<p><b>Cadeia de custódia</b> (CPP, arts. 158-A a 158-F) é o conjunto de procedimentos para <b>manter e documentar a história cronológica do vestígio</b>, do reconhecimento ao descarte. Vestígio é todo objeto ou material bruto, visível ou latente, relacionado à infração. Isso alcança o vestígio digital.</p>\n<p>As dez etapas do art. 158-B:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Etapa</th>\n<th>Ideia central</th>\n<th>No celular apreendido</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1. Reconhecimento</td>\n<td>Distinguir o elemento de interesse</td>\n<td>Notar o aparelho sobre a mesa</td>\n</tr>\n<tr>\n<td>2. Isolamento</td>\n<td>Evitar alteração</td>\n<td>Afastar pessoas, cortar a rede</td>\n</tr>\n<tr>\n<td>3. Fixação</td>\n<td>Descrever como foi encontrado</td>\n<td>Fotos, tela, posição, IMEI</td>\n</tr>\n<tr>\n<td>4. Coleta</td>\n<td>Recolher</td>\n<td>Apreender</td>\n</tr>\n<tr>\n<td>5. Acondicionamento</td>\n<td>Embalar individualmente, com data, hora e nome</td>\n<td>Embalagem própria e lacre</td>\n</tr>\n<tr>\n<td>6. Transporte</td>\n<td>Levar, preservando características e posse</td>\n<td>Levar à perícia</td>\n</tr>\n<tr>\n<td>7. Recebimento</td>\n<td>Transferência formal da posse</td>\n<td>Protocolo e assinatura</td>\n</tr>\n<tr>\n<td>8. Processamento</td>\n<td>Exame pericial</td>\n<td>Extração e laudo</td>\n</tr>\n<tr>\n<td>9. Armazenamento</td>\n<td>Guardar</td>\n<td>Central de custódia</td>\n</tr>\n<tr>\n<td>10. Descarte</td>\n<td>Liberar o vestígio, com autorização judicial quando pertinente</td>\n<td>Devolução ou destruição</td>\n</tr>\n</tbody></table></div>\n<p>Detalhes que caem:</p>\n<ul>\n<li>O início se dá com a <b>preservação do local</b> ou com procedimentos em que se detecte o vestígio.</li>\n<li>O agente que <b>reconhece</b> o elemento fica <b>responsável por sua preservação</b>.</li>\n<li>A coleta é feita <b>preferencialmente</b> por perito oficial, e não exclusivamente.</li>\n<li>Recipientes têm <b>lacre com numeração individualizada</b>. O lacre rompido é guardado <b>dentro do novo recipiente</b>.</li>\n<li>O recipiente é aberto pelo perito que fará a análise e, <b>motivadamente</b>, por pessoa autorizada.</li>\n</ul>\n<p><b>Jurisprudência.</b> A 5ª Turma do STJ considerou inadmissível prova obtida por consulta direta a celular, sem extração adequada, registro do procedimento ou hash (AgRg no HC 828.054/RN, 2024). A Corte Especial, por outro lado, exigiu a comprovação da <b>efetiva quebra</b> da cadeia de custódia para afastar prints de WhatsApp (Inq 1.658/DF, 2025). Assim, a falha não gera nulidade automática em qualquer caso, mas a falta de meios para verificar a confiabilidade pode tornar a prova imprestável.</p>",
   "mapa": {
    "t": "Preservação de evidências digitais",
    "c": [
     {
      "t": "Evidência digital e metadados"
     },
     {
      "t": "Identificar, isolar e preservar dispositivos"
     },
     {
      "t": "Integridade e cadeia de custódia"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Em cumprimento de mandado, a equipe encontrou um computador desligado, de interesse para a investigação. A conduta inicial adequada é",
     "alternativas": [
      "ligar o equipamento para verificar se contém arquivos relevantes.",
      "retirar o disco e conectá-lo ao notebook da equipe, para triagem dos arquivos e exclusão dos que não interessem.",
      "não ligar o equipamento, documentar seu estado e providenciar a apreensão com acondicionamento e lacre.",
      "ligar o equipamento e copiar os documentos para um pen drive.",
      "solicitar ao investigado que ligue o equipamento e mostre os arquivos."
     ],
     "gabarito": 2,
     "comentario": "O simples início do sistema altera arquivos e registros. Documenta-se, acondiciona-se e encaminha-se à perícia, que trabalhará com bloqueio de escrita e cópia.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Durante busca autorizada, foi apreendido um celular ligado. A razão principal para isolá-lo das redes de comunicação é",
     "alternativas": [
      "aumentar a duração da bateria.",
      "evitar o apagamento remoto e a alteração dos dados.",
      "impedir que o aparelho registre as próprias coordenadas em fotos.",
      "permitir a leitura das conversas sem ordem judicial.",
      "tornar desnecessário o registro da apreensão."
     ],
     "gabarito": 1,
     "comentario": "O isolamento protege contra comandos remotos e entrada de novos dados. Em bolsa bloqueadora, o consumo de bateria tende a aumentar. O isolamento não autoriza o acesso ao conteúdo.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "O hash SHA-256 de uma imagem forense, calculado no momento da aquisição, coincidiu com o calculado seis meses depois. Esse resultado permite concluir que",
     "alternativas": [
      "os dados da imagem não foram alterados entre os dois cálculos.",
      "as informações contidas nos arquivos são verdadeiras.",
      "o proprietário do aparelho é autor dos arquivos.",
      "a documentação da cadeia de custódia do aparelho é dispensável.",
      "os dados não foram alterados antes da aquisição."
     ],
     "gabarito": 0,
     "comentario": "O hash demonstra integridade a partir do primeiro cálculo. Nada diz sobre o período anterior, a autoria ou a veracidade, e não substitui a documentação da posse.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Com relação aos metadados EXIF, assinale a opção correta.",
     "alternativas": [
      "Estão presentes em todos os arquivos de imagem.",
      "São gravados de forma imutável pela câmera e fazem prova absoluta do local e da data da foto.",
      "Correspondem ao texto visível na fotografia.",
      "Sua ausência comprova que a imagem foi adulterada.",
      "Podem ser suprimidos quando a foto é enviada por rede social ou aplicativo de mensagens."
     ],
     "gabarito": 4,
     "comentario": "Muitos serviços removem ou reduzem metadados. Eles também podem ser alterados e dependem da configuração do aparelho, de modo que exigem confirmação.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De acordo com a tese fixada pelo STF no Tema 977, no caso de celular apreendido durante prisão em flagrante, o acesso aos dados do aparelho",
     "alternativas": [
      "é proibido em qualquer hipótese.",
      "é livre, pois a apreensão independe de ordem judicial.",
      "é livre, se o aparelho estiver sem senha.",
      "depende de consentimento do titular ou de decisão judicial prévia.",
      "depende apenas de autorização do delegado que preside o inquérito policial."
     ],
     "gabarito": 3,
     "comentario": "Apreensão e acesso são distintos. A apreensão não exige ordem judicial, mas o acesso ao conteúdo, nesse caso, exige consentimento expresso e livre ou decisão judicial prévia.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Após um furto, o autor fugiu e deixou cair o próprio celular no local. Segundo a tese do STF no Tema 977, o acesso aos dados para esclarecer a autoria",
     "alternativas": [
      "não depende de decisão judicial prévia, mas a medida deve ser justificada posteriormente.",
      "depende de consentimento da vítima do furto.",
      "não depende de decisão judicial nem de justificativa, pois o aparelho perdido é considerado coisa abandonada.",
      "depende sempre de decisão judicial prévia.",
      "só é permitido depois de proposta a ação penal."
     ],
     "gabarito": 0,
     "comentario": "Trata-se de encontro fortuito, hipótese em que o STF dispensou o consentimento e a decisão prévia, com o dever de justificar depois a adoção da medida.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De acordo com o Código de Processo Penal, na cadeia de custódia, a descrição detalhada do vestígio conforme se encontra no local, que pode ser ilustrada por fotografias, filmagens ou croqui, corresponde à etapa de",
     "alternativas": [
      "reconhecimento.",
      "acondicionamento.",
      "fixação.",
      "processamento.",
      "isolamento."
     ],
     "gabarito": 2,
     "comentario": "É o conceito do art. 158-B, III. Isolamento evita a alteração do estado das coisas, reconhecimento distingue o elemento de interesse, e processamento é o exame pericial.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Ao abrir um recipiente lacrado que continha um celular, o perito rompeu o lacre. Conforme o Código de Processo Penal, o lacre rompido deve ser",
     "alternativas": [
      "reutilizado, se a numeração estiver legível.",
      "entregue ao advogado do investigado.",
      "descartado após a colocação do novo lacre.",
      "devolvido ao agente que o havia colocado.",
      "acondicionado no interior do novo recipiente."
     ],
     "gabarito": 4,
     "comentario": "É a regra do art. 158-D, § 5º. Além disso, registram-se na ficha o responsável, a data, o local, a finalidade e os dados do novo lacre.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-8",
   "titulo": "Dispositivos móveis",
   "base": "Edital PC-TO, item 8 de Informática",
   "status": "pronto",
   "resumo": "<h3>8.1 IMEI, SIM, eSIM e ERB</h3>\n<p>A distinção mais cobrada é: o que identifica o <b>aparelho</b>, o que identifica a <b>linha</b> e o que identifica o <b>chip</b>.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Identificador</th>\n<th>Identifica</th>\n<th>Detalhe</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>IMEI</b></td>\n<td>O <b>aparelho</b></td>\n<td><b>15 dígitos</b>; aparelho de dois chips tem, em regra, dois</td>\n</tr>\n<tr>\n<td><b>IMSI</b></td>\n<td>O <b>assinante</b> na rede</td>\n<td>Gravado no SIM ou perfil eSIM; até 15 dígitos</td>\n</tr>\n<tr>\n<td><b>ICCID</b></td>\n<td>O <b>chip</b> (ou perfil)</td>\n<td>Número de série do SIM, geralmente impresso</td>\n</tr>\n<tr>\n<td><b>MSISDN</b></td>\n<td>O <b>número de telefone</b></td>\n<td>Com código do país e DDD</td>\n</tr>\n</tbody></table></div>\n<p>Consequências:</p>\n<ul>\n<li><b>Trocar o chip</b> muda IMSI, ICCID e, em regra, o número. O <b>IMEI permanece</b>.</li>\n<li><b>Trocar de aparelho</b> com o mesmo chip mantém número e IMSI. O <b>IMEI muda</b>.</li>\n<li>Cruzar os registros da operadora permite descobrir <b>quais linhas</b> passaram por um aparelho e <b>quais aparelhos</b> usaram uma linha.</li>\n</ul>\n<p><b>IMEI.</b> Os 8 primeiros dígitos (TAC) indicam o modelo; os 6 seguintes são o número de série; o último é verificador. Para ver, digite <code>*#06#</code>, ou consulte as configurações, a caixa e a nota fiscal. <b>O IMEI não dá localização por si só</b> e não é um rastreador: ele aparece nos registros das operadoras quando o aparelho usa a rede. Pode ser adulterado, e por isso IMEI repetido em lugares distantes ao mesmo tempo sugere clonagem.</p>\n<p><b>Bloquear o IMEI</b> impede o uso nas redes móveis nacionais, mas não apaga dados nem impede, sozinho, o Wi-Fi. <b>Bloquear a linha</b> impede o uso do número, mas o aparelho aceita outro chip. São pedidos diferentes, e a vítima deve considerar ambos.</p>\n<blockquote>\n<p><b>Mudou.</b> O programa <b>Celular Seguro</b> passou a ter base nacional de aparelhos com restrição, integrada às polícias dos estados. No <b>modo recuperação</b>, o aparelho não é bloqueado de imediato: se uma nova linha for habilitada nele, o sistema identifica o uso e inicia a recuperação. A consulta pública pelo IMEI informa apenas se há ou não restrição.</p>\n</blockquote>\n<p><b>SIM</b> é o cartão que guarda a identidade do assinante e as chaves para se autenticar na rede. Pouco conteúdo do usuário fica nele: conversas e fotos estão no aparelho ou na nuvem.</p>\n<p><b>eSIM</b> é um chip <b>embutido</b> no aparelho, no qual se instalam <b>perfis</b> por download, muitas vezes com QR code. Pode armazenar vários perfis. O eSIM <b>não elimina</b> o número, o IMSI ou o IMEI. <b>Na apreensão</b>, não há cartão a retirar; por isso, retirar o chip físico não garante o isolamento do aparelho.</p>\n<h4>Estação Rádio Base (ERB)</h4>\n<p>ERB é a <b>antena da operadora</b> e seus equipamentos, que ligam o celular à rede. A área atendida é a <b>célula</b>. Muitas antenas dividem a cobertura em <b>setores</b>, comumente três de cerca de 120 graus, identificados pelo <b>azimute</b> (direção).</p>\n<p>O registro da operadora informa que determinada linha usou <b>determinada antena e setor em certo horário</b>. Isso indica uma <b>região</b>, não um endereço.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Fator</th>\n<th>Efeito</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Zona urbana</td>\n<td>Células menores, área mais precisa</td>\n</tr>\n<tr>\n<td>Zona rural</td>\n<td>Células de vários quilômetros</td>\n</tr>\n<tr>\n<td>Relevo, prédios e lotação</td>\n<td>O celular <b>nem sempre</b> usa a antena mais próxima</td>\n</tr>\n<tr>\n<td>Deslocamento</td>\n<td>O aparelho passa de uma antena a outra (<i>handover</i>)</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> &quot;O registro de ERB comprova que o investigado estava no imóvel.&quot; Errado. Mostra que o <b>aparelho com aquela linha</b> estava na área de cobertura. Faltam a posição exata e a prova de quem o portava. Corrobora-se com câmeras, testemunhas, Wi-Fi e movimentação bancária.</p>\n</blockquote>\n<p><b>Usos na investigação</b>: verificar álibi, traçar deslocamento, achar aparelhos comuns a vários locais de crime e identificar encontros de linhas.</p>\n<p><b>Tráfico de pessoas</b> (CPP, art. 13-B). Para prevenir e reprimir esses crimes, o Ministério Público ou o delegado pode requisitar, <b>mediante autorização judicial</b>, sinais que permitam localizar vítima ou suspeito de delito em curso. &quot;Sinal&quot; é o posicionamento da estação de cobertura, a setorização e a intensidade de radiofrequência. O fornecimento vai até 30 dias, renovável uma vez por igual período; além disso, é preciso ordem judicial. Se o juiz não se manifestar em <b>12 horas</b>, a autoridade requisita diretamente, com imediata comunicação ao juiz. O sinal não permite acesso ao <b>conteúdo</b> da comunicação.</p>\n<h3>8.2 Geolocalização, mensagens e nuvem</h3>\n<h4>Fontes de localização</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Fonte</th>\n<th>Precisão habitual</th>\n<th>Observação</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>GPS e outros satélites</td>\n<td>Metros, a céu aberto</td>\n<td>O aparelho <b>recebe</b> sinais e calcula a posição; ruim em ambiente fechado</td>\n</tr>\n<tr>\n<td>Wi-Fi</td>\n<td>Dezenas de metros</td>\n<td>Compara redes próximas com uma base; ajuda em ambiente fechado</td>\n</tr>\n<tr>\n<td>Bluetooth</td>\n<td>Poucos metros</td>\n<td>Indica proximidade</td>\n</tr>\n<tr>\n<td>ERB</td>\n<td>Centenas de metros a quilômetros</td>\n<td>Registro da operadora</td>\n</tr>\n<tr>\n<td>Endereço IP</td>\n<td>Cidade ou região, com erros</td>\n<td>Não serve para achar uma casa</td>\n</tr>\n</tbody></table></div>\n<p>O <b>GPS funciona sem internet</b>, pois só recebe o sinal dos satélites. O mapa e o envio da posição é que podem precisar de conexão. A localização pode ficar em histórico de mapas, fotos, aplicativos de transporte, relógios e contas na nuvem. Dado de localização tem <b>margem de erro</b> e deve ser lido com ela.</p>\n<p><b>Pedido por área.</b> A ordem que busca todos os aparelhos presentes em um local e horário, sem suspeito definido, é chamada de cerca geográfica (<i>geofence</i>). Os limites dessas buscas reversas estão em debate no STF (<b>Tema 1.148</b>), que ainda não tinha tese fixada na data considerada nesta apostila.</p>\n<h4>Aplicativos de mensagens</h4>\n<p>Na <b>criptografia de ponta a ponta</b>, o provedor transmite a mensagem, mas não tem a chave para lê-la. Consequências:</p>\n<ul>\n<li>O provedor pode fornecer dados cadastrais, registros de acesso e outros metadados, mas normalmente <b>não o conteúdo</b>.</li>\n<li>O conteúdo costuma ser obtido no <b>aparelho</b> (de uma das pontas), em <b>dispositivo conectado</b> ou em <b>backup</b>.</li>\n<li>A criptografia não protege contra quem está com o aparelho desbloqueado, nem contra malware.</li>\n</ul>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Aplicativo</th>\n<th>Característica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>WhatsApp</td>\n<td>Ponta a ponta por padrão; até quatro dispositivos conectados além do principal</td>\n</tr>\n<tr>\n<td>Signal</td>\n<td>Ponta a ponta por padrão; guarda pouquíssimos metadados</td>\n</tr>\n<tr>\n<td>Telegram</td>\n<td>Conversas comuns ficam na <b>nuvem</b> do serviço; ponta a ponta só no <b>chat secreto</b></td>\n</tr>\n</tbody></table></div>\n<p>Mensagens temporárias desaparecem após o prazo, o que torna a preservação urgente. Mensagem apagada pode deixar vestígio em notificação, backup ou no aparelho do outro participante. Identifique o interlocutor pelo <b>número ou ID</b>, e não pelo nome salvo na agenda.</p>\n<h4>Cópias de segurança em nuvem</h4>\n<p>Android costuma usar a conta Google; iPhone, o iCloud. O backup do WhatsApp fica nessa conta, e a proteção de ponta a ponta do <b>backup</b> é <b>opção que o usuário precisa ativar</b>. Sem ela, a conversa é cifrada no transporte, mas a cópia na nuvem não tem a mesma proteção. O WhatsApp permite proteger o backup com senha, chave de 64 dígitos ou chave de acesso.</p>\n<p>O backup pode conter dados <b>já apagados</b> do aparelho, ou não conter os mais recentes. O aparelho apreendido e a conta na nuvem são <b>fontes distintas</b>, e a ordem judicial deve indicar ambas.</p>\n<blockquote>\n<p><b>Na investigação.</b> Senha trocada pelo suspeito, sessão ativa em outro aparelho e apagamento remoto são riscos imediatos. Isole o aparelho e peça logo a <b>preservação</b> dos dados aos provedores, com e-mail, telefone ou ID da conta e o período de interesse.</p>\n</blockquote>",
   "mapa": {
    "t": "Dispositivos móveis",
    "c": [
     {
      "t": "IMEI, SIM, eSIM e ERB"
     },
     {
      "t": "Geolocalização, mensagens e nuvem"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Um suspeito retirou o chip de seu celular e inseriu outro, de operadora diferente, no mesmo aparelho e na mesma posição. Nos registros das redes, permanecerá igual",
     "alternativas": [
      "o ICCID.",
      "o IMEI.",
      "o IMSI.",
      "o número telefônico da linha.",
      "a operadora da linha."
     ],
     "gabarito": 1,
     "comentario": "O IMEI identifica o aparelho. IMSI e ICCID estão ligados ao assinante e ao chip, e mudam com a troca.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Relatório da operadora mostra que a linha do investigado usou determinado setor de uma Estação Rádio Base às 21h40. Esse registro, isoladamente,",
     "alternativas": [
      "informa as coordenadas exatas do aparelho.",
      "comprova que o investigado estava no imóvel mais próximo da antena.",
      "demonstra o conteúdo da ligação realizada.",
      "indica que o aparelho com a linha estava na área de cobertura do setor.",
      "comprova que o investigado portava o aparelho."
     ],
     "gabarito": 3,
     "comentario": "A ERB indica região, e não ponto exato, e o registro é da linha no aparelho, não da pessoa. A posse e o local preciso exigem outros elementos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "A respeito do eSIM, assinale a opção correta.",
     "alternativas": [
      "É um cartão removível de tamanho menor que o nano-SIM.",
      "É um aplicativo que substitui o IMEI do aparelho.",
      "É um chip embutido, no qual podem ser instalados perfis de operadoras.",
      "É mecanismo que impede a transferência fraudulenta da linha.",
      "É recurso que dispensa a identificação do assinante e do aparelho na rede da operadora."
     ],
     "gabarito": 2,
     "comentario": "O perfil é instalado por download, e continua a existir identificação do assinante. A linha em eSIM também pode ser alvo de transferência fraudulenta.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação ao GPS de um celular, assinale a opção correta.",
     "alternativas": [
      "O receptor depende de chip ativo e de sinal da operadora para calcular a posição do aparelho.",
      "O aparelho envia sua posição aos satélites, que a repassam à polícia.",
      "A precisão é maior em ambientes fechados.",
      "O receptor calcula a posição com sinais de satélites, mesmo sem conexão à Internet.",
      "A posição calculada não apresenta margem de erro."
     ],
     "gabarito": 3,
     "comentario": "O aparelho só recebe os sinais e faz o cálculo. A Internet pode ser necessária para carregar o mapa ou transmitir a posição. Em ambientes fechados, a precisão cai.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um provedor de aplicativo com criptografia de ponta a ponta recebeu ordem judicial para fornecer mensagens já trocadas e informou não ter meios técnicos de lê-las. Considerando essa arquitetura, é correto afirmar que",
     "alternativas": [
      "o conteúdo pode ser buscado, com autorização, no aparelho de um dos interlocutores ou em backup.",
      "a criptografia impede a leitura no aparelho desbloqueado.",
      "os metadados de acesso também são necessariamente inexistentes.",
      "o provedor tem as chaves privadas de todos os usuários e descumpriu a ordem ao alegar impossibilidade técnica.",
      "o provedor de conexão pode decifrar as mensagens."
     ],
     "gabarito": 0,
     "comentario": "As chaves ficam nas pontas. O conteúdo pode estar no aparelho, em dispositivo conectado ou em backup, e o provedor pode ter dados cadastrais e registros de acesso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Quanto às cópias de segurança de aplicativos de mensagens em nuvem, assinale a opção correta.",
     "alternativas": [
      "Desaparecem quando o aparelho é apreendido.",
      "Podem conter mensagens que já não estão no aparelho.",
      "São sempre idênticas ao conteúdo atual do aparelho.",
      "São acessíveis à polícia sem ordem judicial, por estarem na nuvem.",
      "Têm, por padrão obrigatório, a mesma proteção de ponta a ponta das conversas do WhatsApp."
     ],
     "gabarito": 1,
     "comentario": "O backup retrata um momento anterior e pode guardar o que foi apagado depois. No WhatsApp, a proteção de ponta a ponta do backup é opção a ser ativada. O acesso segue a exigência de ordem judicial.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considerando a composição do IMEI, assinale a opção correta.",
     "alternativas": [
      "Tem 32 dígitos hexadecimais e identifica o chip.",
      "Tem 11 dígitos e identifica o titular da linha.",
      "É atribuído pela operadora ao aparelho a cada troca de linha ou de plano contratado.",
      "Informa, em tempo real, as coordenadas do aparelho.",
      "Tem 15 dígitos e identifica o aparelho, sendo o último dígito verificador."
     ],
     "gabarito": 4,
     "comentario": "São 8 dígitos do modelo (TAC), 6 de série e 1 verificador. O IMEI não é rastreador: aparece nos registros das redes que o aparelho utiliza.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-9",
   "titulo": "Investigação em fontes abertas (OSINT)",
   "base": "Edital PC-TO, item 9 de Informática",
   "status": "pronto",
   "resumo": "<p><b>OSINT</b> (inteligência de fontes abertas) é a coleta e a análise de informação <b>disponível publicamente</b> para responder a uma pergunta. Fontes: sites, redes sociais, diários oficiais, portais de transparência, registros de empresas, processos públicos, mapas e imagens.</p>\n<p>Informação aberta não é sinônimo de verdadeira nem de livre para qualquer uso. <b>Dado solto não é inteligência</b>: precisa ser verificado, contextualizado e relacionado.</p>\n<p><b>Ciclo</b>: definir a pergunta, planejar as fontes, coletar, preservar, verificar, analisar e relatar.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Coleta passiva</th>\n<th>Coleta ativa</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Observa sem interagir com o alvo</td>\n<td>Interage: pede amizade, envia mensagem, acessa sistema</td>\n</tr>\n<tr>\n<td>Menor risco de alertar</td>\n<td>Pode alertar e exigir base legal própria</td>\n</tr>\n</tbody></table></div>\n<h4>Limites</h4>\n<ul>\n<li>Conteúdo de perfil <b>público</b> é fonte aberta. Usar senha de terceiro, explorar falha ou burlar restrição não é OSINT.</li>\n<li>A <b>infiltração policial virtual</b> depende de <b>autorização judicial</b> e segue regras próprias: ECA, arts. 190-A a 190-E (até 90 dias, renováveis, com total máximo de 720), e Lei nº 12.850/2013, arts. 10-A a 10-D (até 6 meses, renováveis, com total máximo de 720 dias).</li>\n<li>Coletar só o necessário e registrar a finalidade.</li>\n<li>Não usar perfil pessoal do policial nem a rede de casa.</li>\n</ul>\n<h3>9.1 Técnicas</h3>\n<h4>Operadores de busca</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Operador</th>\n<th>Efeito</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>&quot; &quot;</td>\n<td>Expressão exata</td>\n<td>&quot;João da Silva Exemplo&quot;</td>\n</tr>\n<tr>\n<td>-</td>\n<td>Exclui</td>\n<td>jaguar -carro</td>\n</tr>\n<tr>\n<td>OR</td>\n<td>Um ou outro termo (em maiúsculas)</td>\n<td>Palmas OR Araguaína</td>\n</tr>\n<tr>\n<td>site:</td>\n<td>Só naquele domínio</td>\n<td>site:to.gov.br</td>\n</tr>\n<tr>\n<td>filetype:</td>\n<td>Só o tipo de arquivo</td>\n<td>filetype:pdf</td>\n</tr>\n<tr>\n<td>intitle:</td>\n<td>Palavra no título da página</td>\n<td>intitle:edital</td>\n</tr>\n<tr>\n<td>inurl:</td>\n<td>Palavra no endereço</td>\n<td>inurl:licitacao</td>\n</tr>\n<tr>\n<td>before: / after:</td>\n<td>Antes ou depois da data</td>\n<td>after:2026-01-01</td>\n</tr>\n<tr>\n<td>*</td>\n<td>Curinga para palavras</td>\n<td>&quot;empresa * de Palmas&quot;</td>\n</tr>\n</tbody></table></div>\n<p><b>Combinação.</b> <code>&quot;Empresa Exemplo&quot; site:to.gov.br filetype:pdf after:2025-01-01</code> procura PDFs do governo do Tocantins, com a expressão exata, datados pelo buscador a partir de 2025.</p>\n<p>Observações: não se deixa espaço depois dos dois-pontos; a data é a <b>estimada pelo buscador</b> e pode errar; resultados variam conforme pessoa, local e momento.</p>\n<blockquote>\n<p><b>Mudou.</b> O operador <code>cache:</code> do Google, que mostrava a cópia guardada da página, foi <b>descontinuado em 2024</b>. Para versões antigas, usa-se um arquivo da web, como a Wayback Machine (Internet Archive).</p>\n</blockquote>\n<h4>Redes sociais</h4>\n<ol>\n<li>Parta de um dado estável: nome de usuário, e-mail, telefone, foto.</li>\n<li>Procure o mesmo nome de usuário em outras redes. Coincidência é <b>pista</b>, não prova.</li>\n<li>Observe conexões, marcações, comentários, horários, lugares e fundo das fotos.</li>\n<li>Registre a URL do perfil e o ID. O nome de usuário pode mudar.</li>\n<li>Procure confirmação em fonte independente.</li>\n</ol>\n<p><b>Homônimos e perfis falsos</b> são os erros mais comuns. Não atribua identidade só por nome e foto. Cuidado com o <b>viés de confirmação</b>, que é buscar apenas o que reforça a hipótese inicial.</p>\n<h4>Verificação de imagens</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Técnica</th>\n<th>O que revela</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Busca reversa</b> (Google Lens, TinEye, Yandex)</td>\n<td>Outras publicações da imagem, talvez mais antigas</td>\n</tr>\n<tr>\n<td>Metadados EXIF</td>\n<td>Data, aparelho, local, quando existentes</td>\n</tr>\n<tr>\n<td>Geolocalização visual</td>\n<td>Placas, fachadas, relevo e postes comparados com mapas e satélite</td>\n</tr>\n<tr>\n<td>Cronolocalização</td>\n<td>Sombras, clima, obras, eventos</td>\n</tr>\n<tr>\n<td>Análise de detalhes</td>\n<td>Montagem, inconsistências, sinais de IA</td>\n</tr>\n</tbody></table></div>\n<p>A busca reversa mostra que uma foto apresentada como atual <b>já circulava antes</b>. Não achar resultado não prova que a imagem é inédita ou verdadeira. Para vídeo, extraia quadros e pesquise cada um. Um caso típico é a <b>foto verdadeira em contexto falso</b>.</p>\n<h4>Preservação de conteúdo publicado</h4>\n<p>Conteúdo na internet some a qualquer momento. <b>Preserve antes de analisar</b> e antes de qualquer contato com o autor.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>O que registrar</th>\n<th>Por quê</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>URL completa da publicação e do perfil</td>\n<td>Permite localizar e requisitar</td>\n</tr>\n<tr>\n<td>Data, hora e fuso da captura</td>\n<td>Situa no tempo</td>\n</tr>\n<tr>\n<td>Captura da tela inteira, com contexto</td>\n<td>Mostra autor, data e comentários</td>\n</tr>\n<tr>\n<td>Arquivo original de vídeo ou imagem</td>\n<td>Melhor qualidade e metadados</td>\n</tr>\n<tr>\n<td>Página salva ou gravação da navegação</td>\n<td>Demonstra o caminho</td>\n</tr>\n<tr>\n<td><b>Hash</b> dos arquivos</td>\n<td>Permite conferir integridade</td>\n</tr>\n<tr>\n<td>Quem coletou e como</td>\n<td>Cadeia de custódia</td>\n</tr>\n</tbody></table></div>\n<p>O <b>print isolado é frágil</b>, porque é fácil de forjar e não traz dados técnicos. Pode ser reforçado por:</p>\n<ul>\n<li><b>ata notarial</b> (CPC, art. 384), em que o tabelião atesta o que constatou;</li>\n<li>cópia em arquivo público da web;</li>\n<li>ferramenta de coleta com hash e carimbo de tempo;</li>\n<li><b>pedido de preservação</b> ao provedor, seguido de ordem judicial.</li>\n</ul>\n<p>A ata notarial atesta a <b>existência do conteúdo naquele momento</b>, e não que ele seja verdadeiro ou quem é o autor real.</p>\n<p>Atenção: enviar o link a um serviço público de arquivamento <b>expõe</b> a pesquisa e o conteúdo. Não faça isso com material sigiloso, íntimo ou que envolva criança ou adolescente.</p>\n<blockquote>\n<p><b>Na investigação.</b> A Convenção de Budapeste (art. 32) permite acessar dados <b>disponíveis ao público</b> sem autorização do outro país, onde quer que estejam. Para dados não públicos em outro Estado, o mesmo artigo exige o consentimento legítimo e voluntário de quem tem autoridade para revelá-los; fora disso, usa-se a cooperação ou outra via legal.</p>\n</blockquote>",
   "mapa": {
    "t": "Investigação em fontes abertas (OSINT)",
    "c": [
     {
      "t": "Técnicas"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Para localizar, em um buscador, arquivos PDF publicados em páginas do governo do Tocantins que contenham a expressão exata pregão eletrônico, a pesquisa adequada é",
     "alternativas": [
      "pregão OR eletrônico site:to.gov.br intitle:pdf",
      "\"pregão eletrônico\" -site:to.gov.br filetype:pdf",
      "\"pregão eletrônico\" site:to.gov.br filetype:pdf",
      "pregão eletrônico site: to.gov.br filetype: pdf",
      "\"pregão eletrônico\" inurl:pdf -filetype:to.gov.br"
     ],
     "gabarito": 2,
     "comentario": "As aspas exigem a expressão exata, site: limita o domínio e filetype: limita o tipo. Não se usa espaço após os dois-pontos, e o sinal de menos excluiria o domínio.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma foto divulgada como registro de tumulto recente em Palmas foi submetida à busca reversa, que encontrou a mesma imagem publicada quatro anos antes, em outro país. Conclui-se que",
     "alternativas": [
      "o autor da publicação recente é o autor da foto.",
      "a imagem teve os metadados falsificados.",
      "a busca reversa é inconclusiva, por não informar a data do tumulto.",
      "a imagem foi necessariamente criada por inteligência artificial.",
      "a imagem foi apresentada fora de contexto, ainda que possa ser autêntica."
     ],
     "gabarito": 4,
     "comentario": "A existência de publicação anterior afasta a alegação de que o registro é recente. A foto pode ser verdadeira, mas o contexto atribuído a ela é falso.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Ao encontrar publicação ameaçadora em perfil público, o investigador deve preservá-la de modo a facilitar posterior requisição ao provedor. O conjunto mais adequado de informações é",
     "alternativas": [
      "nome de exibição do perfil, descrição da foto principal e quantidade de seguidores no momento da consulta.",
      "captura recortada do texto da ameaça, sem outros dados.",
      "comentário na publicação que avise o autor sobre a investigação.",
      "URL da publicação e do perfil, data, hora e fuso da captura, imagem completa e hash dos arquivos.",
      "encaminhamento do link a colegas, por aplicativo de mensagens."
     ],
     "gabarito": 3,
     "comentario": "URL e identificadores permitem localizar o conteúdo e a conta. O nome de exibição pode mudar. Avisar o autor aumenta o risco de exclusão.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação à ata notarial que descreve uma página da Internet, assinale a opção correta.",
     "alternativas": [
      "Atesta o que o tabelião constatou na página naquele momento.",
      "Comprova que o conteúdo da página é verdadeiro.",
      "Substitui a ordem judicial para obter registros de acesso.",
      "Identifica, por si, o autor real da publicação.",
      "Impede que o provedor remova o conteúdo."
     ],
     "gabarito": 0,
     "comentario": "A ata documenta a existência e o modo de existir do fato (CPC, art. 384). Veracidade e autoria dependem de outros elementos.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que descreve atividade compatível com a coleta em fontes abertas, sem necessidade de autorização judicial específica.",
     "alternativas": [
      "Uso de senha encontrada em vazamento para entrar no e-mail do alvo.",
      "Consulta a publicações de perfil público e a diário oficial.",
      "Exploração de falha em site para baixar a base de clientes.",
      "Infiltração virtual em grupo fechado, com identidade fictícia, para obter provas.",
      "Interceptação das mensagens privadas trocadas pelo alvo."
     ],
     "gabarito": 1,
     "comentario": "Fonte aberta é a acessível ao público. O uso de senha alheia e a exploração de falha violam controle de acesso, e a infiltração e a interceptação têm regime legal próprio.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "No que se refere à análise de redes sociais em fontes abertas, a existência do mesmo nome de usuário em duas plataformas",
     "alternativas": [
      "demonstra que uma das contas é falsa.",
      "indica que as contas usam o mesmo endereço IP.",
      "é indício a ser corroborado por outros elementos.",
      "comprova que as duas contas são da mesma pessoa.",
      "permite acesso às mensagens privadas das duas contas."
     ],
     "gabarito": 2,
     "comentario": "Nomes de usuário podem coincidir ou ser imitados. A atribuição exige confirmação, como fotos, contatos, conteúdo e dados obtidos legalmente dos provedores.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-10",
   "titulo": "Dados e inteligência artificial",
   "base": "Edital PC-TO, item 10 de Informática",
   "status": "pronto",
   "resumo": "<h3>10.1 Dados estruturados e não estruturados</h3>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Característica</th>\n<th>Exemplos</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Estruturado</b></td>\n<td>Formato fixo, em linhas e colunas</td>\n<td>Tabela de ocorrências, extrato em planilha</td>\n</tr>\n<tr>\n<td><b>Semiestruturado</b></td>\n<td>Tem marcações, sem tabela rígida</td>\n<td>JSON, XML, cabeçalho de e-mail</td>\n</tr>\n<tr>\n<td><b>Não estruturado</b></td>\n<td>Sem modelo definido</td>\n<td>Texto livre, foto, áudio, vídeo</td>\n</tr>\n</tbody></table></div>\n<p>Um mesmo item pode reunir tipos: o e-mail tem cabeçalho semiestruturado e corpo não estruturado. O boletim de ocorrência tem campos fixos (data, natureza) e narrativa livre. Estar em formato digital <b>não</b> torna o dado estruturado: um PDF escaneado é não estruturado.</p>\n<p><b>Dado, informação e conhecimento.</b> &quot;63 9...&quot; é dado; &quot;este número ligou 40 vezes para a vítima&quot; é informação; &quot;o padrão indica perseguição, a confirmar&quot; é conhecimento.</p>\n<p><b>Big data</b> costuma ser descrito por volume, velocidade, variedade, veracidade e valor.</p>\n<h3>10.2 Bancos de dados, cruzamento e vínculos</h3>\n<p><b>Banco de dados</b> é a coleção organizada de dados relacionados. O <b>SGBD</b> (sistema gerenciador) é o programa que o administra: PostgreSQL, MySQL, Oracle, SQL Server. São coisas distintas.</p>\n<p>No modelo <b>relacional</b>, os dados ficam em tabelas:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Termo</th>\n<th>Significado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Tabela (relação)</td>\n<td>Conjunto de registros do mesmo tipo</td>\n</tr>\n<tr>\n<td>Linha (registro, tupla)</td>\n<td>Uma ocorrência: uma pessoa, um veículo</td>\n</tr>\n<tr>\n<td>Coluna (campo, atributo)</td>\n<td>Uma característica: nome, placa</td>\n</tr>\n<tr>\n<td><b>Chave primária</b></td>\n<td>Identifica <b>cada linha de modo único</b>; não se repete nem fica vazia</td>\n</tr>\n<tr>\n<td><b>Chave estrangeira</b></td>\n<td>Campo que <b>aponta para a chave primária</b> de outra tabela</td>\n</tr>\n<tr>\n<td>Índice</td>\n<td>Estrutura que acelera a busca</td>\n</tr>\n</tbody></table></div>\n<h4>Exemplo</h4>\n<p>PESSOA</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>id_pessoa</th>\n<th>nome</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>Carlos</td>\n</tr>\n<tr>\n<td>2</td>\n<td>Marta</td>\n</tr>\n</tbody></table></div>\n<p>VEICULO</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>placa</th>\n<th>modelo</th>\n<th>id_pessoa</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>AAA1A11</td>\n<td>Sedã</td>\n<td>2</td>\n</tr>\n<tr>\n<td>BBB2B22</td>\n<td>Moto</td>\n<td>2</td>\n</tr>\n</tbody></table></div>\n<p><code>id_pessoa</code> é chave primária em PESSOA e estrangeira em VEICULO. Marta tem dois veículos: é um relacionamento de <b>um para muitos</b>. O nome não serve como chave, porque há homônimos.</p>\n<p><b>SQL</b> é a linguagem de consulta. Reconheça os comandos básicos:</p>\n<pre><code>SELECT nome, placa\nFROM pessoa\nJOIN veiculo ON veiculo.id_pessoa = pessoa.id_pessoa\nWHERE modelo = &#39;Moto&#39;;\n</code></pre>\n<p>SELECT escolhe as colunas; FROM, a tabela; JOIN junta tabelas pela chave; WHERE filtra as linhas; ORDER BY ordena; GROUP BY agrupa; COUNT conta. INSERT inclui, UPDATE altera e DELETE exclui registros. O resultado do exemplo é Marta, BBB2B22.</p>\n<p><b>NoSQL</b> reúne bancos de modelos não tabulares, como documentos, chave-valor e <b>grafos</b>. Os de grafos são úteis para vínculos.</p>\n<h4>Cruzamento de informações</h4>\n<p>É a comparação de bases para achar coincidências, como linhas telefônicas presentes em três locais de crime.</p>\n<ol>\n<li><b>Padronizar</b>: datas no mesmo fuso, telefones no mesmo formato, nomes sem variação de acento.</li>\n<li><b>Limpar</b>: tirar duplicidades e corrigir erros.</li>\n<li><b>Escolher um identificador confiável</b>: CPF, placa, IMEI. Nome é fraco.</li>\n<li><b>Comparar</b>.</li>\n<li><b>Validar</b> as coincidências na fonte original.</li>\n</ol>\n<p>Erros possíveis: <b>falso positivo</b> (apontar ligação que não existe, como homônimo) e <b>falso negativo</b> (deixar de achar por erro de grafia). Dados ruins produzem conclusões ruins, por mais avançado que seja o programa.</p>\n<h4>Análise de vínculos</h4>\n<p>Representa a investigação como <b>grafo</b>:</p>\n<ul>\n<li><b>Nós</b> (entidades): pessoas, telefones, contas, veículos, endereços.</li>\n<li><b>Arestas</b> (vínculos): ligou, transferiu, é sócio, mora.</li>\n</ul>\n<p>A aresta pode ter <b>direção</b> (A transferiu para B) e <b>peso</b> (quantidade ou valor).</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Medida</th>\n<th>Mostra</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Grau</td>\n<td>Quantos vínculos diretos o nó tem</td>\n</tr>\n<tr>\n<td>Intermediação</td>\n<td>Quem faz <b>ponte</b> entre grupos</td>\n</tr>\n<tr>\n<td>Comunidade</td>\n<td>Conjunto de nós muito ligados entre si</td>\n</tr>\n</tbody></table></div>\n<blockquote>\n<p><b>Cai assim.</b> &quot;O nó com mais ligações é o líder.&quot; Não necessariamente. Pode ser um telefone de entregas. O líder pode ter poucos contatos, por meio de um intermediário. <b>Vínculo não é culpa</b> e <b>correlação não é causa</b>: a análise gera hipótese a ser confirmada.</p>\n</blockquote>\n<h3>10.3 Inteligência artificial generativa</h3>\n<p><b>Inteligência artificial</b> é o campo amplo. <b>Aprendizado de máquina</b> é a parte em que o sistema aprende padrões a partir de dados. <b>Aprendizado profundo</b> usa redes neurais com muitas camadas. <b>IA generativa</b> cria conteúdo novo (texto, imagem, áudio, código) a partir dos padrões aprendidos.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Aprendizado</th>\n<th>Como</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Supervisionado</td>\n<td>Com exemplos rotulados</td>\n<td>Classificar spam</td>\n</tr>\n<tr>\n<td>Não supervisionado</td>\n<td>Sem rótulos, busca grupos</td>\n<td>Agrupar ocorrências parecidas</td>\n</tr>\n<tr>\n<td>Por reforço</td>\n<td>Tentativa, com recompensa e punição</td>\n<td>Jogos, robótica</td>\n</tr>\n</tbody></table></div>\n<p><b>Sobreajuste</b> (<i>overfitting</i>) ocorre quando o modelo vai muito bem nos dados de treino e mal em dados novos, porque decorou em vez de generalizar. <b>Subajuste</b> é ir mal nos dois.</p>\n<h4>Conceitos de IA generativa</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Termo</th>\n<th>Significado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>LLM</td>\n<td>Grande modelo de linguagem; gera texto prevendo sequências prováveis</td>\n</tr>\n<tr>\n<td>Token</td>\n<td>Pedaço de texto que o modelo processa</td>\n</tr>\n<tr>\n<td>Prompt</td>\n<td>Instrução dada pelo usuário</td>\n</tr>\n<tr>\n<td><b>Alucinação</b></td>\n<td>Resposta <b>falsa, com aparência de certeza</b></td>\n</tr>\n<tr>\n<td>Viés</td>\n<td>Distorção vinda dos dados ou do projeto</td>\n</tr>\n<tr>\n<td>RAG</td>\n<td>Técnica que busca documentos e os fornece ao modelo para apoiar a resposta</td>\n</tr>\n<tr>\n<td>Injeção de prompt</td>\n<td>Instrução maliciosa escondida em conteúdo que a IA lê</td>\n</tr>\n</tbody></table></div>\n<p>O modelo <b>não consulta necessariamente a internet</b> nem &quot;sabe&quot; se a resposta é verdadeira. A mesma pergunta pode gerar respostas diferentes.</p>\n<h4>Aplicações</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Rotina administrativa</th>\n<th>Rotina investigativa</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Rascunho de ofício, resumo, tradução, planilha</td>\n<td>Transcrição de áudio, resumo de grande volume, busca de padrões, organização de cronologia</td>\n</tr>\n</tbody></table></div>\n<h4>Limitações e riscos</h4>\n<ul>\n<li><b>Erro convincente</b>: citação de lei, julgado ou fato inexistente. Sempre conferir na fonte.</li>\n<li><b>Sigilo</b>: o texto digitado em ferramenta pública <b>sai do controle do órgão</b> e pode ser armazenado ou usado conforme os termos do serviço. Não inserir dado de inquérito, dado pessoal, imagem de vítima ou informação protegida.</li>\n<li><b>Viés e discriminação</b>, com atenção ao reconhecimento facial, em que coincidência é indício e não identificação definitiva.</li>\n<li><b>Falta de explicação</b>: é difícil demonstrar como o resultado surgiu.</li>\n<li><b>Contaminação da prova</b>: usar IA para &quot;melhorar&quot; imagem pode <b>criar</b> detalhes que não existiam, como dígitos de uma placa.</li>\n<li><b>Dependência</b> e perda do senso crítico.</li>\n</ul>\n<p><b>Uso responsável</b>: ferramenta autorizada pelo órgão, mínimo de dados, anonimização quando possível, conferência humana, registro do uso e preservação do original. Trocar o nome por &quot;Fulano&quot; pode não bastar, se os demais fatos permitirem identificar a pessoa.</p>\n<p><b>Normas.</b> A <b>Portaria MJSP nº 961/2025</b> disciplina tecnologias e IA em investigação criminal e inteligência. Aplica-se aos órgãos federais que indica e aos estaduais quando usarem recursos dos fundos nacionais de segurança pública ou penitenciário. Entre outros pontos, prevê proporcionalidade, registro de acessos, decisão judicial para dados sigilosos e <b>revisão humana</b> quando houver risco a direitos fundamentais. A identificação biométrica a distância, em tempo real, em espaço público é vedada, salvo exceções previstas. O <b>PL nº 2.338/2023</b>, marco legal da IA, ainda tramitava na Câmara dos Deputados em dezembro de 2026. Portanto, não é lei.</p>",
   "mapa": {
    "t": "Dados e inteligência artificial",
    "c": [
     {
      "t": "Dados estruturados e não estruturados"
     },
     {
      "t": "Bancos de dados, cruzamento e vínculos"
     },
     {
      "t": "Inteligência artificial generativa"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta, respectivamente, exemplos de dado estruturado, semiestruturado e não estruturado.",
     "alternativas": [
      "Fotografia; arquivo XML; tabela de veículos.",
      "Tabela de veículos; arquivo JSON; gravação de áudio.",
      "Tabela de veículos; fotografia; arquivo XML.",
      "Gravação de áudio; tabela de veículos; arquivo JSON.",
      "Arquivo JSON; fotografia; tabela de veículos."
     ],
     "gabarito": 1,
     "comentario": "A tabela tem formato fixo; JSON e XML têm marcações flexíveis; áudio e fotografia não seguem modelo de dados predefinido.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um banco relacional, a tabela OCORRENCIA contém o campo id_unidade, que aponta para o identificador único da tabela UNIDADE. Na tabela OCORRENCIA, esse campo é",
     "alternativas": [
      "chave estrangeira.",
      "metadado EXIF.",
      "registro duplicado.",
      "chave primária.",
      "índice de texto."
     ],
     "gabarito": 0,
     "comentario": "A chave estrangeira referencia a chave primária de outra tabela. O valor pode se repetir em OCORRENCIA, pois várias ocorrências podem ser da mesma unidade.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considere o comando SELECT nome FROM pessoa WHERE cidade = 'Gurupi' ORDER BY nome. Sua execução",
     "alternativas": [
      "altera a cidade das pessoas para Gurupi.",
      "exclui as pessoas que não são de Gurupi.",
      "conta quantas pessoas são de Gurupi.",
      "lista todas as colunas das pessoas de Gurupi.",
      "lista os nomes das pessoas de Gurupi em ordem alfabética."
     ],
     "gabarito": 4,
     "comentario": "SELECT consulta sem alterar dados, WHERE filtra e ORDER BY ordena. A alteração seria feita com UPDATE, a exclusão com DELETE e a contagem com COUNT.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Ao cruzar duas bases somente pelo nome completo, um analista apontou como a mesma pessoa dois indivíduos homônimos. Nesse caso, ocorreu",
     "alternativas": [
      "falso negativo, evitável com a exclusão de registros.",
      "sobreajuste, evitável com o aumento da base.",
      "alucinação, evitável com nova consulta.",
      "falso positivo, evitável com identificador mais confiável.",
      "violação de chave primária, evitável com a ordenação da base."
     ],
     "gabarito": 3,
     "comentario": "Houve ligação indevida entre registros de pessoas diferentes. CPF, data de nascimento e filiação reduzem o erro. Alucinação e sobreajuste são conceitos de IA.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em um grafo de vínculos, um telefone apresentou o maior número de conexões entre todos os analisados. A partir somente desse dado, é correto",
     "alternativas": [
      "formular hipótese de relevância do nó, a ser verificada.",
      "concluir que o usuário participou do crime.",
      "descartar os nós com poucas conexões.",
      "concluir que o usuário é o líder do grupo.",
      "afirmar que todas as conexões têm natureza criminosa."
     ],
     "gabarito": 0,
     "comentario": "O grau elevado indica muitos contatos, o que pode ter explicação lícita, como a de um serviço de entregas. Vínculo não é prova de participação.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um investigador pediu a uma ferramenta de IA generativa jurisprudência sobre cadeia de custódia e recebeu, em texto seguro e bem escrito, o número de um julgado que não existe. O fenômeno é conhecido como",
     "alternativas": [
      "criptografia.",
      "subajuste.",
      "alucinação.",
      "anonimização.",
      "phishing."
     ],
     "gabarito": 2,
     "comentario": "Alucinação é a geração de conteúdo falso com aparência de verdade. A conferência na fonte oficial é indispensável.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que indica prática adequada no uso de IA generativa em unidade policial.",
     "alternativas": [
      "Apresentar como prova original a imagem com detalhes recriados por IA.",
      "Retirar somente os nomes e considerar o texto anonimizado em qualquer caso.",
      "Confiar no reconhecimento facial automático como identificação definitiva.",
      "Inserir a íntegra do inquérito sigiloso em ferramenta pública, para obter resumo.",
      "Usar ferramenta autorizada, com o mínimo de dados, e conferir o resultado."
     ],
     "gabarito": 4,
     "comentario": "O sigilo e a verificação humana orientam o uso. Retirar nomes pode não impedir a identificação, e a imagem recriada pode conter detalhes inexistentes.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um modelo de aprendizado de máquina acertou 99% dos casos usados no treinamento, mas apenas 58% em casos novos do mesmo tipo. O comportamento descrito é típico de",
     "alternativas": [
      "aprendizado por reforço.",
      "sobreajuste.",
      "subajuste.",
      "injeção de prompt.",
      "normalização de dados."
     ],
     "gabarito": 1,
     "comentario": "O modelo se adaptou demais aos dados de treino e não generalizou. No subajuste, o desempenho é ruim também no treinamento.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-11",
   "titulo": "Noções básicas de criptoativos",
   "base": "Edital PC-TO, item 11 de Informática",
   "status": "pronto",
   "resumo": "<h3>11.1 Conceitos introdutórios</h3>\n<p><b>Criptoativo</b> é um ativo digital protegido por criptografia e registrado, em geral, em rede distribuída. A Lei nº 14.478/2022 usa o termo <b>ativo virtual</b>: representação digital de valor que pode ser negociada ou transferida por meios eletrônicos e usada para pagamento ou investimento.</p>\n<p>A lei <b>exclui</b> desse conceito: moeda nacional e moedas estrangeiras; moeda eletrônica da Lei nº 12.865/2013; instrumentos que dão acesso a produtos ou serviços ou a benefícios deles, como <b>pontos de fidelidade</b>; e representações de ativos regulados por outra norma, como valores mobiliários. Criptoativo <b>não é moeda de curso legal</b> no Brasil. Também não se confunde com o Pix, que transfere reais.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Tipo</th>\n<th>Ideia</th>\n<th>Exemplo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Bitcoin</td>\n<td>O primeiro; emissão limitada a 21 milhões</td>\n<td>BTC</td>\n</tr>\n<tr>\n<td>Plataforma de contratos</td>\n<td>Executa programas (contratos inteligentes)</td>\n<td>Ether, na rede Ethereum</td>\n</tr>\n<tr>\n<td><b>Stablecoin</b></td>\n<td>Busca manter valor estável, ligado a outro ativo</td>\n<td>USDT, USDC</td>\n</tr>\n<tr>\n<td>NFT</td>\n<td>Token único, não fungível</td>\n<td>Registro de item digital</td>\n</tr>\n<tr>\n<td>Moeda de privacidade</td>\n<td>Oculta valores e partes</td>\n<td>Monero</td>\n</tr>\n</tbody></table></div>\n<h4>Blockchain</h4>\n<p>É um <b>registro distribuído</b> de transações, organizado em <b>blocos ligados em sequência</b> por hash. Cada bloco contém o hash do anterior. Alterar um bloco antigo mudaria os seguintes e seria percebido pelos participantes.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Característica</th>\n<th>Significado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Descentralização</td>\n<td>Muitos computadores (<b>nós</b>) guardam cópias</td>\n</tr>\n<tr>\n<td>Imutabilidade prática</td>\n<td>Alterar o passado é muito difícil</td>\n</tr>\n<tr>\n<td>Transparência</td>\n<td>Nas redes públicas, qualquer um consulta as transações</td>\n</tr>\n<tr>\n<td>Consenso</td>\n<td>Regra para decidir quais blocos valem</td>\n</tr>\n</tbody></table></div>\n<p><b>Consenso.</b> Na <b>prova de trabalho</b> (Bitcoin), mineradores competem com poder computacional. Na <b>prova de participação</b> (Ethereum), validadores deixam moedas em garantia.</p>\n<p>Nem toda blockchain é pública: há redes privadas, com participantes autorizados. Transação confirmada, em regra, <b>não pode ser cancelada</b>: não existe estorno como o do cartão.</p>\n<h4>Chaves, endereços e carteiras</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Elemento</th>\n<th>Função</th>\n<th>Pode divulgar?</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Chave privada</b></td>\n<td><b>Autoriza</b> gastos, pela assinatura</td>\n<td><b>Nunca</b></td>\n</tr>\n<tr>\n<td><b>Chave pública</b></td>\n<td>Deriva da privada; confere a assinatura</td>\n<td>Sim</td>\n</tr>\n<tr>\n<td><b>Endereço</b></td>\n<td>Deriva, em geral, da pública; recebe valores</td>\n<td>Sim</td>\n</tr>\n<tr>\n<td><b>Frase de recuperação</b> (seed)</td>\n<td>12 ou 24 palavras que <b>recriam todas as chaves</b> da carteira</td>\n<td><b>Nunca</b></td>\n</tr>\n</tbody></table></div>\n<p>A <b>carteira (wallet) não guarda moedas</b>. Guarda as <b>chaves</b>. As moedas são registros na blockchain. Quem tem a chave privada ou a frase controla os ativos, ainda que o aparelho esteja apreendido.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Classificação</th>\n<th>Tipo</th>\n<th>Característica</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Conexão</td>\n<td><b>Quente</b> (hot)</td>\n<td>Ligada à internet; prática e mais exposta</td>\n</tr>\n<tr>\n<td></td>\n<td><b>Fria</b> (cold)</td>\n<td>Fora da internet: dispositivo próprio ou papel</td>\n</tr>\n<tr>\n<td>Controle</td>\n<td><b>Custodial</b></td>\n<td>A <b>corretora</b> guarda as chaves</td>\n</tr>\n<tr>\n<td></td>\n<td><b>Autocustódia</b></td>\n<td>O <b>próprio usuário</b> guarda as chaves</td>\n</tr>\n</tbody></table></div>\n<h4>Como ler uma transação de Bitcoin</h4>\n<p>O Bitcoin funciona com <b>saídas não gastas (UTXO)</b>, parecidas com cédulas: usa-se a &quot;nota&quot; inteira e recebe-se <b>troco</b>.</p>\n<p><b>Exemplo.</b> Uma carteira tem uma saída de 1,00 BTC e paga 0,30 BTC, com taxa de 0,001:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Saída</th>\n<th>Valor</th>\n<th>Destino</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>0,300</td>\n<td>Recebedor</td>\n</tr>\n<tr>\n<td>2</td>\n<td>0,699</td>\n<td><b>Troco</b>, em geral para <b>novo endereço do próprio pagador</b></td>\n</tr>\n<tr>\n<td>Taxa</td>\n<td>0,001</td>\n<td>Minerador</td>\n</tr>\n</tbody></table></div>\n<p>O troco é erro frequente de interpretação: não são dois recebedores. A taxa não aparece como saída; é a diferença entre entradas e saídas. O Ethereum usa modelo de <b>contas com saldo</b>, sem troco.</p>\n<h4>Rastreabilidade</h4>\n<p>As redes públicas oferecem <b>pseudonimato</b>, não anonimato. O endereço não mostra o nome, mas todo o histórico é visível em <b>exploradores de blocos</b>. Quando um endereço é ligado a uma pessoa, o passado dele pode ser reconstruído.</p>\n<p>O que se consulta: endereço, saldo, <b>identificador da transação (TXID ou hash)</b>, data e hora, valores, taxa e confirmações.</p>\n<h4>Passos básicos</h4>\n<ol>\n<li>Obter da vítima o <b>endereço de destino</b>, o <b>TXID</b>, a <b>rede</b>, a moeda e o horário. Print sem o TXID ajuda pouco.</li>\n<li>Seguir as transações no explorador da rede certa.</li>\n<li>Identificar quando o valor chega a uma <b>corretora</b>.</li>\n<li>Pedir à corretora, com urgência, a preservação e, pela via legal, os dados e o bloqueio.</li>\n<li>Corroborar a identidade com outros elementos.</li>\n</ol>\n<p><b>Agrupamento</b> é a técnica que atribui vários endereços ao mesmo controlador, por exemplo por serem usados juntos como entradas. É inferência, com margem de erro.</p>\n<p><b>Obstáculos</b>: misturadores (<i>mixers</i>), troca entre redes (<i>bridges</i>), moedas de privacidade, muitas transferências pequenas, negociação direta entre pessoas e corretoras sem controles.</p>\n<blockquote>\n<p><b>Cai assim.</b> &quot;As transações em Bitcoin são anônimas e não rastreáveis&quot; ou &quot;o explorador informa nome e CPF do titular&quot;. As duas são falsas. O registro é público, mas a identidade vem de outra fonte, em geral a corretora.</p>\n</blockquote>\n<h4>Papel das corretoras (exchanges)</h4>\n<p>A <b>exchange</b> intermedeia compra, venda, troca e, muitas vezes, custódia. É a ponte entre criptoativos e dinheiro comum, por isso é um ponto-chave da investigação.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Pode fornecer, pela via legal</th>\n<th>Pode fazer, com ordem</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Cadastro e documentos do cliente</td>\n<td>Bloquear saldo sob sua custódia</td>\n</tr>\n<tr>\n<td>Histórico de operações e endereços</td>\n<td>Transferir ativos conforme a determinação</td>\n</tr>\n<tr>\n<td>IP, data, hora e dispositivo de acesso</td>\n<td>Preservar registros</td>\n</tr>\n<tr>\n<td>Contas bancárias e chaves Pix vinculadas</td>\n<td></td>\n</tr>\n</tbody></table></div>\n<p>A corretora <b>não consegue</b> bloquear moedas em <b>autocustódia</b> nem reverter transação já confirmada na rede. Nesse caso, é preciso obter as chaves. Emissores de certas stablecoins centralizadas podem congelar valores em endereços, o que é uma exceção útil.</p>\n<h4>Marco legal</h4>\n<ul>\n<li>A <b>Lei nº 14.478/2022</b> exige autorização prévia para as prestadoras de serviços de ativos virtuais. O Decreto nº 11.563/2023 atribuiu a regulação ao <b>Banco Central</b>, sem afastar a competência da CVM sobre valores mobiliários.</li>\n<li>As prestadoras estão sujeitas às obrigações da <b>Lei de Lavagem</b> (Lei nº 9.613/1998, art. 9º): identificar clientes, manter registros e comunicar operações suspeitas ao <b>Coaf</b>.</li>\n<li>Na lavagem, a pena aumenta de <b>1/3 a 2/3</b> se o crime for cometido por meio de ativo virtual (art. 1º, § 4º).</li>\n<li><b>CP, art. 171-A</b>: fraude com ativos virtuais, valores mobiliários ou ativos financeiros. Reclusão de 4 a 8 anos, e multa.</li>\n</ul>\n<blockquote>\n<p><b>Mudou.</b> As <b>Resoluções BCB nº 519, 520 e 521</b>, de novembro de 2025, regulamentaram as prestadoras, em vigor desde 2 de fevereiro de 2026. Elas tratam da autorização, do funcionamento e das operações de câmbio. As modalidades são <b>intermediária</b>, <b>custodiante</b> e <b>corretora</b>, e esta reúne as duas atividades. É obrigatório separar os ativos dos clientes dos da empresa. A autocustódia não foi proibida.</p>\n</blockquote>\n<blockquote>\n<p><b>Na busca e apreensão.</b> Procure dispositivos parecidos com pen drive (carteiras físicas), folhas ou placas de metal com 12 ou 24 palavras, aplicativos de carteira e QR codes. Fotografar a frase por imprudência ou deixá-la exposta permite que outro mova os valores. Apreender o dispositivo <b>não basta</b>: quem tiver cópia da frase pode transferir tudo. Por isso, com autorização judicial, a transferência para carteira controlada pelo Estado deve ser rápida e documentada.</p>\n</blockquote>",
   "mapa": {
    "t": "Noções básicas de criptoativos",
    "c": [
     {
      "t": "Conceitos introdutórios"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Em relação às carteiras de criptoativos, assinale a opção correta.",
     "alternativas": [
      "São sempre administradas por corretoras autorizadas, que guardam as chaves dos clientes.",
      "Contêm o CPF do titular, visível no explorador de blocos.",
      "Só existem em dispositivos físicos semelhantes a pen drives.",
      "Armazenam as chaves, enquanto os registros dos ativos ficam na blockchain.",
      "Armazenam as moedas em arquivo que se transfere por e-mail."
     ],
     "gabarito": 3,
     "comentario": "A carteira guarda chaves e permite assinar transações. Pode ser aplicativo, dispositivo ou papel, em autocustódia ou sob custódia de corretora.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Durante busca, foi apreendida uma carteira física de criptoativos, mas não se verificou se havia cópia da frase de recuperação em poder de terceiros. O risco imediato é",
     "alternativas": [
      "a divulgação automática da chave privada no explorador de blocos.",
      "a transferência dos ativos por quem conheça a frase, mesmo sem o dispositivo.",
      "a alteração dos registros antigos da blockchain pelo dispositivo apreendido.",
      "a perda automática dos ativos após o desligamento do dispositivo.",
      "a conversão obrigatória dos ativos em reais pela corretora."
     ],
     "gabarito": 1,
     "comentario": "A frase recria todas as chaves em outro dispositivo. Por isso, a transferência autorizada para carteira controlada pelo Estado deve ser rápida.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Uma transação de Bitcoin tem como entrada uma saída não gasta de 2 BTC, paga 0,5 BTC a um vendedor e tem taxa de 0,001 BTC. Os 1,499 BTC restantes aparecem em outra saída. A interpretação mais provável é a de que esse valor",
     "alternativas": [
      "foi destruído pela rede.",
      "ficou retido na corretora emissora do Bitcoin.",
      "foi pago a um segundo vendedor.",
      "retornou como troco a endereço controlado pelo pagador.",
      "foi destinado ao minerador, como taxa."
     ],
     "gabarito": 3,
     "comentario": "No modelo UTXO, a entrada é gasta por inteiro e a diferença volta em saída de troco, com frequência em endereço novo. O Bitcoin não tem corretora emissora.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Quanto à rastreabilidade em blockchains públicas, como a do Bitcoin, assinale a opção correta.",
     "alternativas": [
      "O explorador de blocos informa o nome e o endereço residencial do titular de cada carteira.",
      "As transações são anônimas e não deixam histórico.",
      "As transações são consultáveis, mas a identidade do titular depende de outras fontes.",
      "As transações podem ser vistas somente com ordem judicial.",
      "O conhecimento do endereço permite movimentar os valores."
     ],
     "gabarito": 2,
     "comentario": "Há pseudonimato: endereços e valores são públicos, mas não a identidade, que costuma ser obtida na corretora. Para movimentar valores, é necessária a chave privada.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Valores de fraude foram convertidos em Bitcoin e enviados a uma carteira de autocustódia do investigado. Nesse estágio, a corretora usada na compra",
     "alternativas": [
      "pode fornecer registros da operação, mas não bloquear os ativos já retirados.",
      "não tem dados úteis à investigação.",
      "pode cancelar a transação confirmada na blockchain, desde que receba ordem judicial.",
      "pode informar a chave privada da carteira de autocustódia.",
      "pode bloquear a carteira de autocustódia à distância."
     ],
     "gabarito": 0,
     "comentario": "A corretora conhece o cadastro, a operação e o endereço de destino. Fora da sua custódia, não tem as chaves nem poder de bloqueio.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De acordo com a Lei nº 14.478/2022, considera-se ativo virtual",
     "alternativas": [
      "o saldo em reais transferido por Pix.",
      "a moeda eletrônica prevista na Lei nº 12.865/2013.",
      "o ponto de programa de fidelidade concedido por empresa aérea ou de cartão de crédito e resgatável por produtos ou serviços.",
      "a moeda estrangeira mantida em conta digital.",
      "a representação digital de valor negociável por meio eletrônico, usada para pagamento ou investimento."
     ],
     "gabarito": 4,
     "comentario": "É a definição do art. 3º, que exclui expressamente moeda nacional e estrangeira, moeda eletrônica e instrumentos de acesso a produtos ou benefícios, como pontos de fidelidade.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na blockchain, o encadeamento dos blocos, que dificulta a alteração de registros antigos, decorre do fato de que cada bloco contém",
     "alternativas": [
      "o hash do bloco anterior.",
      "a assinatura do Banco Central.",
      "o CPF dos participantes.",
      "a senha da carteira do usuário.",
      "a chave privada do minerador."
     ],
     "gabarito": 0,
     "comentario": "Alterar um bloco mudaria o seu hash e quebraria a ligação com os seguintes, o que seria percebido e rejeitado pela rede.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  },
  {
   "id": "pcto-informatica-12",
   "titulo": "Legislação aplicada à tecnologia e à investigação digital",
   "base": "Edital PC-TO, item 12 de Informática",
   "status": "pronto",
   "resumo": "<p>Este capítulo organiza o que mais importa. Ele não substitui a leitura da lei seca.</p>\n<h3>12.1 Marco Civil da Internet (Lei nº 12.965/2014 e Decreto nº 8.771/2016)</h3>\n<p><b>Fundamento, princípios e objetivos.</b> O fundamento expresso no caput do art. 2º é o <b>respeito à liberdade de expressão</b>. Entre os princípios (art. 3º) estão proteção da privacidade, proteção dos dados pessoais, <b>neutralidade de rede</b>, estabilidade e segurança, responsabilização conforme a atividade e natureza participativa.</p>\n<h4>Direitos do usuário (art. 7º)</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Direito</th>\n<th>Exceção</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Sigilo do <b>fluxo</b> das comunicações</td>\n<td>Ordem judicial, na forma da lei</td>\n</tr>\n<tr>\n<td>Sigilo das comunicações privadas <b>armazenadas</b></td>\n<td>Ordem judicial</td>\n</tr>\n<tr>\n<td>Não suspensão da conexão</td>\n<td>Débito diretamente decorrente do uso</td>\n</tr>\n<tr>\n<td>Não fornecimento de dados a terceiros</td>\n<td>Consentimento livre, expresso e informado, ou hipóteses legais</td>\n</tr>\n</tbody></table></div>\n<p><b>Neutralidade de rede (art. 9º).</b> Pacotes devem ser tratados de forma isonômica, sem distinção por conteúdo, origem, destino, serviço, terminal ou aplicação. A discriminação só pode decorrer de <b>requisitos técnicos indispensáveis</b> ou da <b>priorização de serviços de emergência</b>. O decreto veda priorizar pacotes por arranjo comercial.</p>\n<h4>Quem fornece o quê, e com qual autorização</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Dado</th>\n<th>Exige ordem judicial?</th>\n<th>Base</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>Dados cadastrais</b>: qualificação pessoal, filiação e endereço</td>\n<td><b>Não</b>, para autoridade com competência legal</td>\n<td>Art. 10, § 3º</td>\n</tr>\n<tr>\n<td><b>Registros de conexão</b></td>\n<td><b>Sim</b></td>\n<td>Arts. 10, § 1º, e 13, § 5º</td>\n</tr>\n<tr>\n<td><b>Registros de acesso a aplicações</b></td>\n<td><b>Sim</b></td>\n<td>Arts. 10, § 1º, e 15, § 3º</td>\n</tr>\n<tr>\n<td><b>Conteúdo</b> de comunicações privadas</td>\n<td><b>Sim</b></td>\n<td>Art. 10, § 2º</td>\n</tr>\n<tr>\n<td><b>Preservação</b> (guardar por mais tempo)</td>\n<td><b>Não</b> para pedir; <b>sim</b> para receber</td>\n<td>Arts. 13, § 2º, e 15, § 2º</td>\n</tr>\n</tbody></table></div>\n<p>No Decreto nº 8.771/2016 (art. 11), qualificação pessoal é <b>nome, prenome, estado civil e profissão</b>. IP, senha e lista de contatos não são dados cadastrais ali definidos. A autoridade indica o fundamento legal e a motivação. São proibidos pedidos coletivos genéricos ou inespecíficos. Se o provedor não coleta dados cadastrais, informa isso e fica desobrigado.</p>\n<p>Outras leis reforçam o acesso direto a cadastro: Lei nº 12.850/2013 (art. 15), Lei nº 9.613/1998 (art. 17-B) e CPP, art. 13-A, este para crimes determinados, como sequestro, redução a condição análoga à de escravo, tráfico de pessoas e extorsão com restrição da liberdade, com resposta em <b>24 horas</b>.</p>\n<h4>Guarda de registros</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th></th>\n<th>Conexão (art. 13)</th>\n<th>Aplicação (art. 15)</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Prazo</td>\n<td><b>1 ano</b></td>\n<td><b>6 meses</b></td>\n</tr>\n<tr>\n<td>Quem</td>\n<td>Administrador de sistema autônomo</td>\n<td>Provedor pessoa jurídica, com atividade organizada, profissional e fins econômicos</td>\n</tr>\n<tr>\n<td>Terceirização da guarda</td>\n<td><b>Proibida</b> (art. 13, § 1º)</td>\n<td>Sem vedação idêntica</td>\n</tr>\n<tr>\n<td>Pedido de guarda maior</td>\n<td>Autoridade policial, administrativa ou MP</td>\n<td>Os mesmos</td>\n</tr>\n<tr>\n<td>Prazo para pedir a ordem</td>\n<td>60 dias</td>\n<td>60 dias</td>\n</tr>\n</tbody></table></div>\n<p>O provedor de conexão <b>não pode</b> guardar registros de acesso a aplicações (art. 14). A ordem judicial pode obrigar, por tempo certo, provedor de aplicação sem fins econômicos a guardar registros de fatos específicos (art. 15, § 1º).</p>\n<p><b>Requisitos do pedido ao juiz (art. 22)</b>, sob pena de inadmissibilidade:</p>\n<ol>\n<li><b>fundados indícios</b> da ocorrência do ilícito;</li>\n<li><b>justificativa motivada</b> da utilidade dos registros;</li>\n<li><b>período</b> ao qual se referem.</li>\n</ol>\n<p>A lei não exige, nesse artigo, a identificação prévia do suspeito nem que se trate de crime: serve para processo cível ou penal.</p>\n<blockquote>\n<p><b>Mudou.</b> Desde o Decreto nº 12.975/2026, a guarda abrange a <b>porta lógica de origem</b>, quando necessária à identificação inequívoca (Decreto nº 8.771, art. 15-A).</p>\n</blockquote>\n<h4>Aplicação da lei brasileira (art. 11)</h4>\n<p>Aplica-se quando <b>pelo menos um</b> ato de coleta, armazenamento, guarda ou tratamento ocorre no Brasil, ainda que a empresa seja estrangeira, se oferta serviço ao público brasileiro ou tem integrante do grupo econômico estabelecido aqui. Na <b>ADC 51</b> (2023), o STF admitiu a requisição <b>direta</b> de dados a provedores com sede ou representação no Brasil, sem a obrigação de usar antes a cooperação internacional.</p>\n<h4>Responsabilidade por conteúdo de terceiros</h4>\n<p>O provedor de <b>conexão não responde</b> civilmente por conteúdo de terceiros (art. 18). Para o provedor de <b>aplicações</b>, o texto do art. 19 exige ordem judicial específica descumprida. O art. 21 trata da divulgação não autorizada de nudez ou atos sexuais privados, em que basta a <b>notificação</b> da pessoa retratada ou de seu representante.</p>\n<blockquote>\n<p><b>Mudou.</b> O STF declarou o art. 19 <b>parcialmente inconstitucional</b> (Temas 987 e 533). O julgamento foi em junho de 2025, e a tese definitiva, após embargos, em <b>17/6/2026</b>. Em síntese:</p>\n</blockquote>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Situação</th>\n<th>Regra</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Crime ou ato ilícito em geral</td>\n<td>Responde se, <b>notificado extrajudicialmente</b>, não remover, salvo dúvida razoável</td>\n</tr>\n<tr>\n<td><b>Crimes contra a honra</b></td>\n<td>Continua a exigir <b>ordem judicial</b>, sem impedir a remoção por notificação</td>\n</tr>\n<tr>\n<td>Anúncio pago ou rede artificial de distribuição</td>\n<td><b>Presunção relativa</b> de responsabilidade, sem necessidade de notificação</td>\n</tr>\n<tr>\n<td>Conteúdos gravíssimos listados, como terrorismo e exploração sexual de crianças</td>\n<td>Dever de cuidado: responde por <b>falha sistêmica</b></td>\n</tr>\n<tr>\n<td>E-mail, mensagens privadas e reuniões fechadas</td>\n<td>Mantém-se o art. 19</td>\n</tr>\n</tbody></table></div>\n<p>O <b>texto</b> do art. 19 não foi alterado. Leia o enunciado: &quot;de acordo com a lei&quot; pode pedir a redação literal; &quot;conforme o STF&quot; pede a tese.</p>\n<p><b>Sanções (art. 12)</b>, para infração aos arts. 10 e 11: advertência; multa de até <b>10% do faturamento do grupo econômico no Brasil</b> no último exercício; suspensão temporária; proibição das atividades.</p>\n<h3>12.2 LGPD (Lei nº 13.709/2018)</h3>\n<h4>Conceitos (art. 5º)</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Conceito</th>\n<th>Significado</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Dado pessoal</td>\n<td>Informação de pessoa <b>natural</b> identificada ou <b>identificável</b></td>\n</tr>\n<tr>\n<td>Dado sensível</td>\n<td>Origem racial ou étnica, convicção religiosa, opinião política, filiação sindical ou a organização religiosa, filosófica ou política, saúde, vida sexual, dado <b>genético ou biométrico</b></td>\n</tr>\n<tr>\n<td>Dado anonimizado</td>\n<td>Titular não pode ser identificado por meios técnicos razoáveis; em regra, sai da lei</td>\n</tr>\n<tr>\n<td>Titular</td>\n<td>A pessoa natural a quem os dados se referem</td>\n</tr>\n<tr>\n<td><b>Controlador</b></td>\n<td>Toma as <b>decisões</b> sobre o tratamento</td>\n</tr>\n<tr>\n<td><b>Operador</b></td>\n<td>Trata os dados <b>em nome</b> do controlador</td>\n</tr>\n<tr>\n<td>Encarregado</td>\n<td>Canal entre controlador, titulares e ANPD</td>\n</tr>\n<tr>\n<td>Tratamento</td>\n<td><b>Toda</b> operação: coleta, acesso, armazenamento, eliminação</td>\n</tr>\n</tbody></table></div>\n<p>CPF, renda e endereço são dados pessoais, mas <b>não são sensíveis</b>. Dados de pessoa jurídica não são dados pessoais. <b>Agentes de tratamento</b> são só controlador e operador; o encarregado não é.</p>\n<p><b>Princípios (art. 6º)</b>: finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas. <b>Necessidade</b> é o mínimo indispensável; <b>adequação</b> é a compatibilidade com a finalidade informada.</p>\n<p><b>Bases legais (art. 7º).</b> O consentimento é <b>uma</b> entre dez hipóteses. Outras: obrigação legal, políticas públicas, estudos, contrato, exercício de direitos em processo, proteção da vida, tutela da saúde, legítimo interesse e proteção do crédito. Para dado sensível, vale o art. 11, que <b>não</b> inclui legítimo interesse nem proteção do crédito.</p>\n<h4>Segurança pública e investigação penal</h4>\n<p>A LGPD <b>não se aplica</b> ao tratamento feito para fins <b>exclusivos</b> de (art. 4º, III):</p>\n<ul>\n<li>segurança pública;</li>\n<li>defesa nacional;</li>\n<li>segurança do Estado;</li>\n<li><b>atividades de investigação e repressão de infrações penais</b>.</li>\n</ul>\n<p>Isso não é um vazio de proteção:</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Regra (art. 4º)</th>\n<th>Conteúdo</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>§ 1º</td>\n<td>Será regido por <b>legislação específica</b>, com medidas <b>proporcionais e estritamente necessárias</b> ao interesse público, observados o devido processo legal, os <b>princípios gerais</b> e os direitos do titular</td>\n</tr>\n<tr>\n<td>§ 2º</td>\n<td>Vedado o tratamento por <b>pessoa de direito privado</b>, exceto em procedimento <b>sob tutela de pessoa jurídica de direito público</b>, com informe à autoridade nacional</td>\n</tr>\n<tr>\n<td>§ 3º</td>\n<td>A autoridade nacional emite opiniões técnicas e solicita relatórios de impacto</td>\n</tr>\n<tr>\n<td>§ 4º</td>\n<td>A <b>totalidade</b> do banco de dados não pode ser tratada por pessoa privada, salvo se tiver <b>capital integralmente público</b></td>\n</tr>\n</tbody></table></div>\n<p>A palavra &quot;exclusivos&quot; é decisiva: o cadastro de servidores ou o contrato de limpeza de uma delegacia <b>segue a LGPD</b>. No Poder Público em geral, o tratamento atende à finalidade e ao interesse públicos (art. 23).</p>\n<blockquote>\n<p><b>Mudou.</b> A Lei nº 15.352/2026 consolidou a ANPD como <b>Agência</b> Nacional de Proteção de Dados, autarquia de natureza especial vinculada ao Ministério da Justiça e Segurança Pública. Material antigo fala em &quot;Autoridade&quot; e em vínculo com a Presidência.</p>\n</blockquote>\n<h3>12.3 Lei nº 12.737/2012 (delitos informáticos)</h3>\n<p>Conhecida como Lei Carolina Dieckmann, <b>alterou o Código Penal</b>: incluiu os arts. 154-A e 154-B, ampliou o art. 266 e equiparou o cartão a documento particular (art. 298). A redação atual do art. 154-A vem da Lei nº 14.155/2021.</p>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Ponto</th>\n<th>Redação original (2012)</th>\n<th>Redação atual</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Violação de mecanismo de segurança</td>\n<td><b>Exigida</b></td>\n<td><b>Não é mais exigida</b></td>\n</tr>\n<tr>\n<td>Dispositivo</td>\n<td>&quot;alheio&quot;</td>\n<td>&quot;de uso alheio&quot;</td>\n</tr>\n<tr>\n<td>Autorização</td>\n<td>Do <b>titular</b> do dispositivo</td>\n<td>Do <b>usuário</b> do dispositivo</td>\n</tr>\n<tr>\n<td>Pena do caput</td>\n<td>Detenção, 3 meses a 1 ano, e multa</td>\n<td><b>Reclusão, 1 a 4 anos</b>, e multa</td>\n</tr>\n<tr>\n<td>Prejuízo econômico (§ 2º)</td>\n<td>Aumento de 1/6 a 1/3</td>\n<td>Aumento de <b>1/3 a 2/3</b></td>\n</tr>\n<tr>\n<td>Forma qualificada (§ 3º)</td>\n<td>Reclusão, 6 meses a 2 anos, e multa</td>\n<td><b>Reclusão, 2 a 5 anos</b>, e multa</td>\n</tr>\n</tbody></table></div>\n<h4>Estrutura do art. 154-A</h4>\n<ul>\n<li>O dispositivo pode estar <b>conectado ou não</b> à rede.</li>\n<li>Há <b>dolo com fim especial</b>: obter, adulterar ou destruir dados, ou instalar vulnerabilidade para obter vantagem ilícita. A obtenção efetiva <b>não é necessária</b> para consumar.</li>\n<li><b>§ 1º</b>: mesma pena para quem produz, oferece, distribui, vende ou difunde dispositivo ou programa com o intuito de permitir a prática.</li>\n<li><b>§ 3º</b>: obtenção de comunicações privadas, segredos comerciais ou industriais, informações sigilosas, ou <b>controle remoto</b> não autorizado.</li>\n<li><b>§ 4º</b>: na hipótese do § 3º, aumento de 1/3 a 2/3 se houver divulgação, comercialização ou transmissão a terceiro.</li>\n<li><b>§ 5º</b>: aumento de 1/3 à metade se praticado contra certas autoridades, como Presidente da República, governadores, prefeitos e Presidente do STF.</li>\n</ul>\n<p><b>Ação penal (art. 154-B)</b>: pública <b>condicionada à representação</b>, salvo se cometido contra a administração pública direta ou indireta ou empresa concessionária de serviço público.</p>\n<h3>12.4 Convenção de Budapeste (Decreto nº 11.491/2023)</h3>\n<p>É o tratado do Conselho da Europa sobre <b>crime cibernético</b>, de 2001. O Brasil <b>aderiu</b> depois, e o decreto o promulgou em abril de 2023. Tem três frentes: <b>crimes</b>, <b>medidas processuais</b> e <b>cooperação internacional</b>.</p>\n<blockquote>\n<p><b>Cai assim.</b> A Convenção <b>não cria crimes diretamente</b> no Brasil nem fixa penas: obriga os Estados a adotar leis. E suas medidas processuais valem além dos crimes que ela lista: alcançam outros crimes cometidos por <b>sistema de computador</b> e a coleta de <b>provas eletrônicas</b> de qualquer crime (art. 14).</p>\n</blockquote>\n<p><b>Definições (art. 1º).</b> <i>Dados de tráfego</i> são os que indicam origem, destino, caminho, hora, data, extensão, duração ou tipo de serviço da comunicação. <b>Não são o conteúdo.</b> <i>Provedor de serviços</i> abrange entidades <b>públicas ou privadas</b>.</p>\n<h4>Crimes que os Estados devem tipificar</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Artigos</th>\n<th>Grupo</th>\n<th>Condutas</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2 a 6</td>\n<td>Contra confidencialidade, integridade e disponibilidade</td>\n<td>Acesso ilegal, interceptação ilícita, violação de dados, interferência em sistema, uso indevido de aparelhagem</td>\n</tr>\n<tr>\n<td>7 e 8</td>\n<td>Informáticos</td>\n<td>Falsificação e fraude informáticas</td>\n</tr>\n<tr>\n<td>9</td>\n<td>Conteúdo</td>\n<td>Pornografia infantil</td>\n</tr>\n<tr>\n<td>10</td>\n<td>Direitos autorais e correlatos</td>\n<td>Violação intencional, em escala comercial</td>\n</tr>\n</tbody></table></div>\n<p>A Convenção também prevê tentativa, auxílio e instigação (art. 11) e responsabilidade da pessoa jurídica (art. 12), que pode ser civil, criminal ou administrativa.</p>\n<h4>Medidas processuais</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Artigo</th>\n<th>Medida</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>16</td>\n<td><b>Preservação expedita</b> de dados armazenados, por até <b>90 dias</b>, com possibilidade de renovação</td>\n</tr>\n<tr>\n<td>17</td>\n<td>Preservação e <b>revelação parcial</b> de dados de tráfego, para identificar provedores e caminho</td>\n</tr>\n<tr>\n<td>18</td>\n<td>Ordem de exibição</td>\n</tr>\n<tr>\n<td>19</td>\n<td>Busca e apreensão de dados armazenados</td>\n</tr>\n<tr>\n<td>20</td>\n<td>Coleta de dados de <b>tráfego</b> em tempo real</td>\n</tr>\n<tr>\n<td>21</td>\n<td>Interceptação de <b>conteúdo</b>, para crimes graves definidos na lei interna</td>\n</tr>\n</tbody></table></div>\n<p>Tudo sujeito a garantias, direitos humanos e <b>proporcionalidade</b> (art. 15).</p>\n<h4>Cooperação</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Artigo</th>\n<th>Regra</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>25</td>\n<td>Assistência mútua ampla; em urgência, por meio rápido, como e-mail</td>\n</tr>\n<tr>\n<td>26</td>\n<td><b>Informação espontânea</b>, sem pedido anterior</td>\n</tr>\n<tr>\n<td>29</td>\n<td>Conservação de dados em outro país, por prazo <b>não inferior a 60 dias</b>; em regra, <b>sem exigir dupla tipicidade</b></td>\n</tr>\n<tr>\n<td>32</td>\n<td>Acesso a dados <b>públicos</b> sem autorização, ou a dados em outro Estado com <b>consentimento</b> de quem pode revelá-los</td>\n</tr>\n<tr>\n<td>35</td>\n<td><b>Rede 24 por 7</b>: ponto de contato permanente</td>\n</tr>\n</tbody></table></div>\n<h4>Os três prazos que se confundem</h4>\n<div class=\"scroll\"><table>\n<thead>\n<tr>\n<th>Prazo</th>\n<th>Regra</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><b>90 dias</b></td>\n<td>Convenção, art. 16: máximo da ordem interna de preservação, renovável se a lei permitir</td>\n</tr>\n<tr>\n<td><b>60 dias</b></td>\n<td>Convenção, art. 29: <b>mínimo</b> da conservação a pedido de outro país</td>\n</tr>\n<tr>\n<td><b>60 dias</b></td>\n<td>Marco Civil, art. 13, § 3º: prazo da autoridade para ingressar com o pedido judicial</td>\n</tr>\n</tbody></table></div>",
   "mapa": {
    "t": "Legislação aplicada à tecnologia e à investigação digital",
    "c": [
     {
      "t": "Marco Civil da Internet (Lei nº 12.965/2014 e Decreto nº 8.771/2016)"
     },
     {
      "t": "LGPD (Lei nº 13.709/2018)"
     },
     {
      "t": "Lei nº 12.737/2012 (delitos informáticos)"
     },
     {
      "t": "Convenção de Budapeste (Decreto nº 11.491/2023)"
     }
    ]
   },
   "questoes": [
    {
     "tipo": "me",
     "enunciado": "Um delegado, com competência legal e indicação do fundamento e da motivação, solicitou a provedor de aplicações a qualificação pessoal, a filiação e o endereço de usuário determinado. À luz do Marco Civil da Internet, o fornecimento desses dados",
     "alternativas": [
      "depende de ordem judicial, como o fornecimento dos registros de acesso.",
      "depende de prévia condenação do usuário.",
      "depende de consentimento do usuário.",
      "é vedado aos provedores de aplicações.",
      "independe de ordem judicial, por se tratar de dados cadastrais."
     ],
     "gabarito": 4,
     "comentario": "O art. 10, § 3º, ressalva o acesso a dados cadastrais pelas autoridades com competência legal. Registros de conexão e de acesso e conteúdo exigem ordem judicial.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Autoridade policial requereu a um provedor de conexão que guardasse registros por prazo superior ao legal. Conforme o Marco Civil da Internet, a autoridade",
     "alternativas": [
      "terá 90 dias, contados do requerimento, para receber os registros sem ordem judicial.",
      "só poderá fazer o requerimento por meio do Ministério Público.",
      "terá 60 dias, contados do requerimento, para pedir a autorização judicial de acesso.",
      "poderá acessar os registros de imediato, em razão da urgência.",
      "deverá obter ordem judicial antes de requerer a guarda."
     ],
     "gabarito": 2,
     "comentario": "O pedido cautelar de guarda dispensa ordem (art. 13, § 2º), mas perde eficácia se o pedido judicial não for apresentado em 60 dias (art. 13, §§ 3º e 4º). A entrega sempre depende do juiz.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De acordo com o Marco Civil da Internet, o provedor de conexão, no exercício dessa atividade,",
     "alternativas": [
      "deve guardar os registros de acesso a aplicações por seis meses.",
      "não pode guardar os registros de acesso a aplicações de Internet.",
      "pode monitorar o conteúdo dos pacotes para fins comerciais.",
      "responde civilmente por danos de conteúdo gerado por terceiros.",
      "pode transferir a terceiros a responsabilidade pela guarda dos registros de conexão."
     ],
     "gabarito": 1,
     "comentario": "A vedação está no art. 14. A guarda dos registros de conexão não pode ser transferida (art. 13, § 1º), o provedor de conexão não responde por conteúdo de terceiros (art. 18), e o monitoramento do conteúdo é vedado (art. 9º, § 3º).",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Conforme o Marco Civil da Internet, o requerimento judicial de registros de conexão deve conter, sob pena de inadmissibilidade, fundados indícios do ilícito, justificativa motivada da utilidade dos registros e",
     "alternativas": [
      "o nome completo do suspeito.",
      "a cópia da denúncia recebida.",
      "a comprovação de que se trata de crime hediondo.",
      "o período ao qual se referem.",
      "a concordância do provedor."
     ],
     "gabarito": 3,
     "comentario": "São os requisitos do art. 22, parágrafo único. A lei não exige suspeito identificado nem ação penal em curso; o pedido pode servir a processo cível ou penal.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Segundo o Decreto nº 8.771/2016, com as alterações de 2026, a guarda da porta lógica de origem associada ao endereço IP",
     "alternativas": [
      "é devida quando necessária à identificação inequívoca do terminal, independentemente de prévia requisição.",
      "autoriza a entrega direta do dado à polícia, sem ordem judicial.",
      "é devida somente depois de requisição da autoridade policial, que deverá indicar o número do inquérito e o período.",
      "é facultativa, ainda que haja compartilhamento de endereço IP.",
      "cabe somente aos provedores de conexão."
     ],
     "gabarito": 0,
     "comentario": "É o conteúdo do art. 15-A. O dever recai sobre cada provedor, de conexão e de aplicações, e o fornecimento observa os arts. 10 e 22 do Marco Civil.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "De acordo com a tese definitiva do STF sobre o art. 19 do Marco Civil da Internet, a responsabilização civil do provedor de aplicações por conteúdo de terceiros que configure crime contra a honra",
     "alternativas": [
      "foi afastada em qualquer hipótese.",
      "depende só de notificação extrajudicial não atendida.",
      "continua a depender do descumprimento de ordem judicial.",
      "ocorre automaticamente com a publicação.",
      "é presumida, ainda que não haja impulsionamento pago."
     ],
     "gabarito": 2,
     "comentario": "Nos crimes contra a honra, manteve-se o regime do art. 19, sem impedir a remoção voluntária após notificação. A presunção relativa é própria de anúncios pagos e redes artificiais de distribuição.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Um órgão público contratou empresa para hospedar seus sistemas. O órgão decide a finalidade e os elementos essenciais do tratamento de dados pessoais, e a empresa o executa conforme as instruções recebidas. Nos termos da LGPD, órgão e empresa são, respectivamente,",
     "alternativas": [
      "titular e controladora.",
      "controlador e encarregada.",
      "operador e controladora.",
      "controlador e operadora.",
      "encarregado e operadora."
     ],
     "gabarito": 3,
     "comentario": "O controlador toma as decisões, e o operador trata os dados em nome dele. O encarregado é o canal de comunicação, e titular é a pessoa natural a quem os dados se referem.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Quanto ao tratamento de dados pessoais para fins exclusivos de investigação e repressão de infrações penais, a LGPD",
     "alternativas": [
      "não se aplica e autoriza o tratamento sem limites legais.",
      "permite o tratamento livre por empresas privadas de segurança.",
      "aplica-se integralmente, com exigência de consentimento do investigado para cada operação de tratamento realizada.",
      "aplica-se somente se os dados forem sensíveis.",
      "não se aplica diretamente, mas exige que a legislação específica observe os princípios gerais de proteção."
     ],
     "gabarito": 4,
     "comentario": "O art. 4º, III, d, exclui a hipótese, e o § 1º impõe legislação específica, com proporcionalidade, devido processo, princípios gerais e direitos do titular. O § 2º restringe o tratamento por entes privados.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Assinale a opção que apresenta somente dados pessoais sensíveis, nos termos da LGPD.",
     "alternativas": [
      "Renda mensal e filiação sindical.",
      "Convicção religiosa e impressão digital vinculada a pessoa natural.",
      "Número de telefone e origem étnica.",
      "CPF e endereço residencial.",
      "Data de nascimento e estado de saúde."
     ],
     "gabarito": 1,
     "comentario": "São sensíveis os dados do art. 5º, II, entre eles convicção religiosa, dado biométrico, filiação sindical, saúde e origem étnica. CPF, endereço, renda, data de nascimento e telefone não estão nesse rol.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Considerando a redação vigente do art. 154-A do Código Penal, a invasão de dispositivo informático",
     "alternativas": [
      "só se consuma com a efetiva obtenção dos dados.",
      "exige que o dispositivo esteja conectado à rede.",
      "é, em regra, de ação penal pública incondicionada.",
      "pode ocorrer sem violação de mecanismo de segurança.",
      "é punida com detenção de três meses a um ano."
     ],
     "gabarito": 3,
     "comentario": "A Lei nº 14.155/2021 retirou a exigência de violação de mecanismo de segurança e elevou a pena para reclusão de 1 a 4 anos. O dispositivo pode estar desconectado, e a ação depende, em regra, de representação.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Agente invadiu o computador de uso de terceiro e obteve o conteúdo de comunicações eletrônicas privadas. De acordo com o Código Penal vigente, a pena prevista é de",
     "alternativas": [
      "reclusão, de dois a cinco anos, e multa.",
      "reclusão, de seis meses a dois anos, e multa.",
      "detenção, de três meses a um ano, e multa.",
      "reclusão, de quatro a oito anos, e multa.",
      "reclusão, de um a quatro anos, e multa."
     ],
     "gabarito": 0,
     "comentario": "É a forma qualificada do art. 154-A, § 3º. A pena de um a quatro anos é a do caput, e a de quatro a oito anos é a da fraude eletrônica.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Em relação à Convenção sobre o Crime Cibernético (Convenção de Budapeste), assinale a opção correta.",
     "alternativas": [
      "O acesso a dados públicos em outro país depende de autorização desse país.",
      "Suas normas criam crimes e fixam penas, aplicáveis diretamente pelos juízes brasileiros desde a promulgação.",
      "Os pedidos urgentes de cooperação não podem ser feitos por meio eletrônico.",
      "Suas medidas se limitam aos crimes contra direitos autorais.",
      "Seus instrumentos processuais podem ser usados na coleta de provas eletrônicas de outros crimes."
     ],
     "gabarito": 4,
     "comentario": "O art. 14 estende os poderes processuais a outros crimes cometidos por sistema de computador e às provas eletrônicas em geral. O art. 32 dispensa autorização para dados abertos, e o art. 25 admite meios rápidos, como e-mail.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    },
    {
     "tipo": "me",
     "enunciado": "Na Convenção de Budapeste, os dados que indicam origem, destino, caminho, hora, data, extensão, duração ou tipo de serviço de uma comunicação são denominados dados",
     "alternativas": [
      "sensíveis.",
      "anonimizados.",
      "de tráfego.",
      "cadastrais.",
      "de conteúdo."
     ],
     "gabarito": 2,
     "comentario": "É a definição do art. 1º, d. O conteúdo é objeto de regra própria, a interceptação do art. 21, restrita a crimes graves definidos na lei interna.",
     "fonte": "Questão autoral do Aprovadex · estilo Cebraspe"
    }
   ]
  }
 ]
});
