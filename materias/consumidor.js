// Direito do Consumidor
// A matéria é criada em fundamentos.js, que mantém a posição e a cor dela no menu. Aqui entram os demais tópicos.
// Cada tópico pronto fica em materias/consumidor/<arquivo>.js e preenche o stub pelo id (window.TOPICO).
(function () {
  const m = (window.MATERIAS || []).find(x => x.id === "consumidor");
  if (!m) return;
  const titulos = ["Relação de consumo", "Princípios e direitos básicos", "Responsabilidade por fato e por vício", "Decadência, prescrição e garantia", "Oferta e publicidade", "Práticas abusivas, cobrança e cadastros", "Proteção contratual", "Superendividamento", "Sanções e defesa em juízo"];
  titulos.forEach((titulo, i) => m.topicos.push({ id: "consumidor-" + (i + 1), titulo, status: "pendente" }));
  m.leis = [
    { nome: "Código de Defesa do Consumidor (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
    { nome: "Decreto 7.962/2013: comércio eletrônico (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm" },
    { nome: "Lei 14.181/2021: superendividamento (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14181.htm" }
  ];
})();
