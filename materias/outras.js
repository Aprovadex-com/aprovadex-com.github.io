// Matérias aguardando material
(function () {
  const M = (window.MATERIAS = window.MATERIAS || []);
  const p = (id, nome, tops) => M.push({ id, nome, topicos: tops.map((t, i) => ({ id: id + "-" + (i + 1), titulo: t, status: "pendente" })) });
  p("portugues", "Língua Portuguesa", ["Interpretação de textos", "Ortografia e acentuação", "Classes de palavras", "Concordância verbal e nominal", "Regência e crase", "Pontuação", "Colocação pronominal", "Sintaxe e período composto"]);
  p("constitucional", "Direito Constitucional", ["Direitos e garantias fundamentais", "Organização do Estado", "Organização dos Poderes", "Controle de constitucionalidade", "Teoria da Constituição, poder constituinte e hermenêutica", "Ordem social, tributação e ordem econômica", "Remédios constitucionais", "Direitos sociais, nacionalidade, direitos políticos e partidos", "Processo legislativo e Tribunais de Contas", "Poder Judiciário, CNJ e súmula vinculante", "Funções essenciais à Justiça", "Defesa do Estado e segurança pública"]);
  p("administrativo", "Direito Administrativo", ["Princípios", "Atos administrativos", "Licitações (Lei 14.133/2021)", "Contratos administrativos", "Improbidade administrativa", "Responsabilidade civil do Estado", "Agentes públicos e regime disciplinar", "Organização administrativa, poderes e bens públicos", "Processo administrativo e controle"]);
  p("civil", "Direito Civil", ["LINDB", "Pessoas", "Negócio jurídico", "Prescrição e decadência", "Obrigações", "Contratos", "Bens, posse e direitos reais", "Responsabilidade civil", "Família", "Sucessões"]);
  p("processo-civil", "Processo Civil", ["Normas fundamentais", "Competência", "Tutelas provisórias", "Procedimento comum", "Recursos"]);
})();
