// Questões autorais de Direito do Consumidor e de Sucessões, elaboradas a partir da legislação e da jurisprudência.
// São acrescentadas ao final de cada tópico, sem alterar a numeração das questões já existentes.
(function () {
  const FONTE = "Questão autoral do Aprovadex";
  function AUTORAL(topico, questoes) {
    const alvo = (window.MATERIAS || []).flatMap(m => m.topicos).find(t => t.id === topico);
    if (!alvo) return;
    alvo.questoes = (alvo.questoes || []).concat(questoes.map(q => Object.assign({ tipo: "ce", fonte: FONTE }, q)));
  }
  const ce = (enunciado, gabarito, comentario) => ({ enunciado, gabarito, comentario });

  AUTORAL("consumidor-1", [
    ce("Consumidor é toda pessoa física ou jurídica que adquire ou utiliza produto ou serviço como destinatário final.", true, "Certo. Art. 2º, caput, do CDC."),
    ce("O Código de Defesa do Consumidor aplica-se aos contratos de plano de saúde, inclusive aos administrados por entidades de autogestão.", false, "Errado. A Súmula 608 do STJ exclui os planos administrados por entidades de autogestão."),
    ce("A pessoa que não comprou o produto, mas foi vítima do acidente de consumo, equipara-se a consumidor.", true, "Certo. Art. 17 do CDC. É a figura do bystander."),
    ce("Ente sem personalidade jurídica não pode ser considerado fornecedor.", false, "Errado. O art. 3º do CDC inclui expressamente os entes despersonalizados.")
  ]);
  AUTORAL("consumidor-2", [
    ce("A inversão do ônus da prova prevista no art. 6º, VIII, do CDC exige a presença cumulativa de verossimilhança da alegação e hipossuficiência do consumidor.", false, "Errado. Os requisitos são alternativos: a lei usa a conjunção \"ou\"."),
    ce("Para a revisão de cláusula que se tornou excessivamente onerosa, o CDC exige fato superveniente, mas não exige que ele seja imprevisível.", true, "Certo. Art. 6º, V, do CDC. A imprevisibilidade é exigida pelo art. 478 do Código Civil."),
    ce("O ônus da prova da veracidade e correção da informação publicitária cabe a quem a patrocina.", true, "Certo. Art. 38 do CDC. A inversão decorre da própria lei."),
    ce("O recall realizado pelo fabricante afasta a sua responsabilidade pelos acidentes causados pelo defeito.", false, "Errado. O art. 10, § 1º, do CDC impõe o dever de comunicar o risco, mas não exclui a obrigação de reparar os danos.")
  ]);
  AUTORAL("consumidor-3", [
    ce("A responsabilidade pessoal dos profissionais liberais será apurada mediante a verificação de culpa.", true, "Certo. Art. 14, § 4º, do CDC."),
    ce("Não sanado o vício do produto no prazo de trinta dias, cabe ao fornecedor escolher entre a substituição, a restituição do valor e o abatimento do preço.", false, "Errado. A escolha é do consumidor (art. 18, § 1º, do CDC)."),
    ce("As partes podem convencionar a redução ou a ampliação do prazo para sanar o vício do produto, que não poderá ser inferior a sete nem superior a cento e oitenta dias.", true, "Certo. Art. 18, § 2º, do CDC. Nos contratos de adesão, a cláusula deve ser convencionada em separado."),
    ce("O fabricante só não responde pelo fato do produto se provar que não agiu com culpa.", false, "Errado. A responsabilidade independe de culpa (art. 12). As excludentes do § 3º são não ter colocado o produto no mercado, a inexistência do defeito e a culpa exclusiva do consumidor ou de terceiro.")
  ]);
  AUTORAL("consumidor-4", [
    ce("O direito de reclamar por vício aparente em produto durável caduca em noventa dias, contados da entrega efetiva.", true, "Certo. Art. 26, II e § 1º, do CDC."),
    ce("Prescreve em cinco anos a pretensão à reparação pelos danos causados por fato do produto ou do serviço, contados do conhecimento do dano e de sua autoria.", true, "Certo. Art. 27 do CDC."),
    ce("Tratando-se de vício oculto, o prazo decadencial inicia-se na data da compra.", false, "Errado. Inicia-se no momento em que ficar evidenciado o defeito (art. 26, § 3º, do CDC)."),
    ce("A garantia contratual substitui a garantia legal durante o seu prazo de vigência.", false, "Errado. A garantia contratual é complementar à legal e será conferida mediante termo escrito (art. 50 do CDC).")
  ]);
  AUTORAL("consumidor-5", [
    ce("Se o fornecedor recusar cumprimento à oferta, o consumidor poderá, à sua livre escolha, exigir o cumprimento forçado, aceitar produto ou serviço equivalente ou rescindir o contrato.", true, "Certo. Art. 35 do CDC. Na rescisão, há restituição atualizada e perdas e danos."),
    ce("A publicidade que se aproveita da deficiência de julgamento e experiência da criança é classificada pelo CDC como enganosa.", false, "Errado. É publicidade abusiva (art. 37, § 2º)."),
    ce("A publicidade pode ser enganosa por omissão, quando deixar de informar sobre dado essencial do produto ou serviço.", true, "Certo. Art. 37, § 3º, do CDC."),
    ce("O fornecedor responde apenas subsidiariamente pelos atos de seus representantes autônomos.", false, "Errado. A responsabilidade é solidária (art. 34 do CDC).")
  ]);
  AUTORAL("consumidor-6", [
    ce("Segundo o STJ, a repetição em dobro prevista no CDC exige prova da má-fé do fornecedor.", false, "Errado. A Corte Especial decidiu que basta a cobrança consubstanciar conduta contrária à boa-fé objetiva, com modulação para cobranças posteriores a 30/3/2021 nos contratos que não envolvem serviço público."),
    ce("Cabe ao credor providenciar a exclusão do registro da dívida em nome do devedor no cadastro de inadimplentes no prazo de cinco dias úteis, a partir do integral e efetivo pagamento do débito.", true, "Certo. Súmula 548 do STJ."),
    ce("O produto entregue ao consumidor sem solicitação prévia equipara-se a amostra grátis, sem obrigação de pagamento.", true, "Certo. Art. 39, parágrafo único, do CDC."),
    ce("Salvo estipulação em contrário, o orçamento terá validade de trinta dias, contados de seu recebimento pelo consumidor.", false, "Errado. O prazo é de dez dias (art. 40, § 1º, do CDC).")
  ]);
  AUTORAL("consumidor-7", [
    ce("A nulidade de uma cláusula contratual abusiva invalida, em regra, todo o contrato de consumo.", false, "Errado. O contrato se conserva, exceto quando a ausência da cláusula, apesar dos esforços de integração, causar ônus excessivo a qualquer das partes (art. 51, § 2º, do CDC)."),
    ce("As multas de mora decorrentes do inadimplemento de obrigações no fornecimento de crédito ao consumidor não poderão ser superiores a dois por cento do valor da prestação.", true, "Certo. Art. 52, § 1º, do CDC."),
    ce("Nos contratos bancários, é vedado ao julgador conhecer, de ofício, da abusividade das cláusulas.", true, "Certo. Súmula 381 do STJ."),
    ce("A inserção de cláusula no formulário descaracteriza o contrato de adesão.", false, "Errado. A inserção de cláusula no formulário não desfigura a natureza de adesão (art. 54, § 1º, do CDC).")
  ]);
  AUTORAL("consumidor-8", [
    ce("A pessoa jurídica de pequeno porte pode requerer a repactuação de dívidas por superendividamento prevista no CDC.", false, "Errado. O regime protege o consumidor pessoa natural, de boa-fé (art. 54-A, § 1º, do CDC)."),
    ce("Excluem-se do processo de repactuação as dívidas provenientes de contratos de crédito com garantia real, de financiamentos imobiliários e de crédito rural.", true, "Certo. Art. 104-A, § 1º, do CDC."),
    ce("O plano de pagamento proposto pelo consumidor na audiência conciliatória poderá ter prazo máximo de cinco anos.", true, "Certo. Art. 104-A, caput, do CDC, preservado o mínimo existencial."),
    ce("O pedido de repactuação de dívidas importa declaração de insolvência civil do consumidor.", false, "Errado. O pedido não importa declaração de insolvência civil e pode ser repetido após dois anos da liquidação das obrigações do plano (art. 104-A, § 5º, do CDC).")
  ]);
  AUTORAL("consumidor-9", [
    ce("Os interesses difusos são transindividuais, de natureza indivisível, e têm como titulares pessoas indeterminadas e ligadas por circunstâncias de fato.", true, "Certo. Art. 81, parágrafo único, I, do CDC."),
    ce("Os interesses individuais homogêneos têm por titular grupo de pessoas ligadas por uma relação jurídica base.", false, "Errado. Essa é a definição dos interesses coletivos em sentido estrito. Os individuais homogêneos são os decorrentes de origem comum (art. 81, parágrafo único, III, do CDC)."),
    ce("A ação de responsabilidade civil do fornecedor pode ser proposta no domicílio do autor.", true, "Certo. Art. 101, I, do CDC."),
    ce("O requisito de constituição da associação há pelo menos um ano não pode ser dispensado pelo juiz.", false, "Errado. O juiz pode dispensá-lo quando houver manifesto interesse social, evidenciado pela dimensão ou característica do dano ou pela relevância do bem jurídico (art. 82, § 1º, do CDC).")
  ]);
  AUTORAL("civil-10", [
    ce("Aberta a sucessão, a herança transmite-se, desde logo, aos herdeiros legítimos e testamentários.", true, "Certo. Art. 1.784 do CC. É o princípio da saisine."),
    ce("Os descendentes do herdeiro que renunciou à herança sucedem por representação.", false, "Errado. Ninguém pode suceder representando herdeiro renunciante. Se ele for o único legítimo de sua classe, ou se todos os outros dela renunciarem, os filhos podem suceder por direito próprio e por cabeça (art. 1.811 do CC)."),
    ce("São herdeiros necessários os descendentes, os ascendentes, o cônjuge e os colaterais até o quarto grau.", false, "Errado. Os colaterais não são herdeiros necessários (arts. 1.845 e 1.850 do CC)."),
    ce("Segundo o STF, é inconstitucional a distinção de regimes sucessórios entre cônjuges e companheiros prevista no art. 1.790 do Código Civil.", true, "Certo. Tema 809 da repercussão geral. Aplica-se a ambos o regime do art. 1.829 do CC."),
    ce("O testamento pode ser feito por pessoa com dezesseis anos completos, sem necessidade de assistência.", true, "Certo. Art. 1.860, parágrafo único, do CC. Por ser ato personalíssimo, o testamento dispensa a assistência.")
  ]);
})();
