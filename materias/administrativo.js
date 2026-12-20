// Direito Administrativo
// Os tópicos são criados em materias/outras.js; cada tópico pronto fica em materias/administrativo/<arquivo>.js e preenche o stub pelo id (window.TOPICO).
(function () {
  const m = (window.MATERIAS || []).find(x => x.id === "administrativo");
  if (!m) return;
  m.leis = [
    { nome: "Constituição Federal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" },
    { nome: "Lei 14.133/2021 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm" },
    { nome: "Lei 8.429/1992 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8429.htm" },
    { nome: "Lei 9.784/1999 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l9784.htm" },
    { nome: "Lei 8.112/1990 (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm" }
  ];
})();
