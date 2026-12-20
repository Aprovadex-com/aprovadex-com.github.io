// Direito Penal
// Cada tópico pronto fica em materias/penal/<arquivo>.js e preenche o stub pelo id (window.TOPICO).
window.TOPICO = window.TOPICO || function (id, dados) {
  for (const m of (window.MATERIAS || [])) {
    const t = (m.topicos || []).find(x => x.id === id);
    if (t) { Object.assign(t, dados); return; }
  }
};
(window.MATERIAS = window.MATERIAS || []).push({
  id: "penal",
  nome: "Direito Penal",
  leis: [
    { nome: "Código Penal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm" },
    { nome: "Constituição Federal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" }
  ],
  topicos: [
    { id: "penal-principios", titulo: "Princípios do Direito Penal", status: "pendente" },
    { id: "penal-aplicacao", titulo: "Lei penal: fontes, interpretação, tempo, espaço e pessoas", status: "pendente" },
    { id: "penal-fato-tipico", titulo: "Crime e fato típico", status: "pendente" },
    { id: "penal-dolo-culpa", titulo: "Dolo, culpa e preterdolo", status: "pendente" },
    { id: "penal-erro-tipo", titulo: "Erro de tipo e descriminantes putativas", status: "pendente" },
    { id: "penal-iter", titulo: "Iter criminis, tentativa, desistência e crime impossível", status: "pendente" },
    { id: "penal-ilicitude", titulo: "Ilicitude e excludentes", status: "pendente" },
    { id: "penal-culpabilidade", titulo: "Culpabilidade, imputabilidade e erro de proibição", status: "pendente" },
    { id: "penal-concurso-pessoas", titulo: "Concurso de pessoas", status: "pendente" },
    { id: "penal-penas", titulo: "Penas privativas de liberdade e regimes", status: "pendente" },
    { id: "penal-dosimetria", titulo: "Aplicação da pena (dosimetria)", status: "pendente" },
    { id: "penal-prd-multa", titulo: "Penas restritivas de direitos e multa", status: "pendente" },
    { id: "penal-concurso-crimes", titulo: "Concurso de crimes", status: "pendente" },
    { id: "penal-sursis-lc", titulo: "Sursis e livramento condicional", status: "pendente" },
    { id: "penal-efeitos-ms", titulo: "Efeitos da condenação, reabilitação e medidas de segurança", status: "pendente" },
    { id: "penal-acao", titulo: "Ação penal", status: "pendente" },
    { id: "penal-punibilidade", titulo: "Extinção da punibilidade e prescrição", status: "pendente" },
    { id: "penal-pessoa", titulo: "Crimes contra a pessoa", status: "pendente" },
    { id: "penal-patrimonio", titulo: "Crimes contra o patrimônio", status: "pendente" },
    { id: "penal-dignidade-sexual", titulo: "Crimes contra a dignidade sexual", status: "pendente" },
    { id: "penal-familia", titulo: "Crimes contra a família", status: "pendente" },
    { id: "penal-incolumidade", titulo: "Crimes contra a incolumidade pública e a paz pública", status: "pendente" },
    { id: "penal-fe-publica", titulo: "Crimes contra a fé pública", status: "pendente" },
    { id: "penal-adm", titulo: "Crimes contra a administração pública", status: "pendente" },
    { id: "penal-outros", titulo: "Propriedade imaterial, organização do trabalho, sentimento religioso e Estado Democrático de Direito", status: "pendente" }
  ]
});
