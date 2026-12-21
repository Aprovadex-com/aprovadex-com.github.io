// Direito Tributário
// A matéria e seus tópicos são criados aqui (depois de Penal, Processo Penal e Administrativo, para manter a posição e a cor que já tinha no menu).
// Cada tópico pronto fica em materias/tributario/<arquivo>.js e preenche o stub pelo id (window.TOPICO).
(function () {
  const M = (window.MATERIAS = window.MATERIAS || []);
  let m = M.find(x => x.id === "tributario");
  if (!m) M.push(m = { id: "tributario", nome: "Direito Tributário", sigla: "Tri", topicos: [] });
  const titulos = ["Tributo e espécies tributárias", "Limitações ao poder de tributar: princípios", "Imunidades tributárias", "Competência tributária e legislação tributária", "Obrigação tributária e responsabilidade", "Crédito tributário: lançamento e suspensão", "Extinção e exclusão do crédito tributário", "Garantias, administração tributária e dívida ativa", "Impostos em espécie e repartição de receitas", "Reforma tributária: IBS, CBS, Imposto Seletivo e Código de Defesa do Contribuinte"];
  titulos.forEach((titulo, i) => m.topicos.push({ id: "tributario-" + (i + 1), titulo, status: "pendente" }));
  m.leis = [
    { nome: "Constituição Federal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm" },
    { nome: "Código Tributário Nacional (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l5172compilado.htm" },
    { nome: "LC 214/2025: IBS, CBS e Imposto Seletivo (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm" },
    { nome: "Lei 6.830/1980: execução fiscal (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/l6830.htm" },
    { nome: "LC 87/1996: ICMS (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp87.htm" },
    { nome: "LC 116/2003: ISS (Planalto)", url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm" }
  ];
})();
