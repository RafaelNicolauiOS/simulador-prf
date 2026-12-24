/* Agenda das próximas provas, compartilhada por todas as páginas.
 * Ao atualizar: mude os itens E a data em "atualizado" (após 60 dias a tela avisa que pode estar velha).
 * situacao: preparo | previsto | vigente | sem. "prova" é estimativa nossa enquanto não houver edital.
 * A ordem da lista é a da tela: do concurso mais próximo ao mais distante. */
window.AGENDA = {
  atualizado: '2026-12-24',
  itens: [
    { id: 'gcmangra', sigla: 'GCM Angra', cargo: 'Guarda Civil Municipal de Angra dos Reis (RJ)', situacao: 'preparo', rotulo: 'Edital aberto',
      edital: 'Edital nº 01/2026 + Retificações nº 01 e nº 02', prova: '31/01/2027 (tarde, 13h–18h, 5h, Angra dos Reis/RJ)', vagas: '200 imediatas + 250 CR (nível médio + CNH AB)', banca: 'IDIB (múltipla escolha A–E + redação)',
      resumo: 'Inscrições prorrogadas até 05/01/2027 (boleto até 06/01/2027, R$ 133,00). Jornada retificada para 35h/semana. Inicial R$ 3.872,27 + 30% periculosidade. Local de prova sai em 22/01/2027.', falta: 'Pagar boleto até o vencimento (05/01/2027) e focar em Conhecimentos Específicos (50% da nota) + Adm/Const (25%).',
      fontes: [['IDIB', 'https://www.idib.org.br/'], ['Prefeitura de Angra dos Reis', 'https://www.angra.rj.gov.br/']] },
    { id: 'anpd', sigla: 'ANPD', cargo: 'Especialista em Regulação (Dados e Regulação)', situacao: 'preparo', rotulo: 'Edital aberto',
      edital: 'Publicado em 21/12/2026 (Edital nº 1/2026)', prova: '18/04/2027 (tarde, 5h, nas 27 capitais)', vagas: '10 em Dados e Regulação (50 no total + CR até 286)', banca: 'Cebraspe (Certo/Errado + discursiva)',
      resumo: 'Primeiro concurso público da história da ANPD, com remuneração inicial de R$ 17.726,42 e lotação em Brasília/DF. Inscrições de 28/12/2026 a 25/01/2027 (R$ 160,00).', falta: 'Inscrever-se até 25/01/2027 e focar em LGPD, ECA Digital, Economia, Regulação, Estatística e ML/IA.',
      fontes: [['gov.br/anpd, 21/12/2026', 'https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-edital-do-1o-concurso-publico-de-sua-historia-com-50-vagas-para-especialistas']] },
    { id: 'pcmg', sigla: 'PCMG', cargo: 'Investigador de Polícia', situacao: 'preparo', rotulo: 'Em preparação',
      edital: 'Até março de 2027 (planejamento, não oficial)', prova: 'Meados de 2027, se o edital sair até março', vagas: '3.000 anunciadas; divisão por cargo não oficial', banca: 'A definir (FGV organizou o último)',
      resumo: 'O governo anunciou o concurso em outubro de 2026, e a PCMG elabora o estudo técnico que antecede a contratação da banca.', falta: 'Contratar a banca e publicar o edital.',
      fontes: [['Irmãos Polícia, 28/11/2026', 'https://www.irmaospolicia.com.br/blog/pcmg/pcmg-concurso-2026-confirmado-previsao-expectativa'], ['Vale Concursos', 'https://valeconcursos.com.br/concurso-pcmg-2026-3-mil-vagas-2/']] },
    { id: 'prf', sigla: 'PRF', cargo: 'Policial Rodoviário Federal', situacao: 'previsto', rotulo: 'Previsto',
      edital: '2º semestre de 2027 (projeção da FenaPRF)', prova: 'Fim de 2027 ou 2028', vagas: '1.500 iniciais (projeção da FenaPRF)', banca: 'A definir (Cebraspe organizou o último)',
      resumo: 'A ministra da Gestão disse que a PRF deve ter concurso em 2027. A PRF pediu verba para a banca, e uma medida provisória de dezembro de 2026 criou 1.000 cargos.', falta: 'Autorização do governo federal.',
      fontes: [['Gran Cursos, 17/12/2026', 'https://blog.grancursosonline.com.br/concurso-prf/'], ['Nova Concursos, 01/12/2026', 'https://www.novaconcursos.com.br/portal/noticias/concurso-prf-novo-edital-orcamento-2027/'], ['Estratégia, 04/12/2026', 'https://concursos.estrategia.com/portal/concurso-prf/']] },
    { id: 'pf', sigla: 'PF', cargo: 'Agente de Polícia Federal', situacao: 'previsto', rotulo: 'Previsto',
      edital: '2027 (expectativa do diretor-geral)', prova: 'Sem data', vagas: 'Não divulgadas', banca: 'A definir (Cebraspe organizou o último)',
      resumo: 'Em 18/12/2026, o diretor-geral disse esperar um novo concurso em 2027. A PF ainda pretende chamar aprovados do concurso de 2025, o que pode adiar o edital.', falta: 'Autorização do governo federal.',
      fontes: [['Estratégia, 21/12/2026', 'https://concursos.estrategia.com/portal/concurso-pf-2027-diretor-geral-previsao-novo-edital/'], ['Gran Cursos, 21/12/2026', 'https://blog.grancursosonline.com.br/concurso-policia-federal/']] },
    { id: 'prfadm', sigla: 'PRF Adm', cargo: 'Agente Administrativo da PRF', situacao: 'previsto', rotulo: 'Pedido em análise',
      edital: 'Sem data; 2027 é possível', prova: 'Sem data', vagas: '264 solicitadas', banca: 'A definir (Funcab organizou o último, em 2014)',
      resumo: 'O pedido está no Ministério da Gestão. O cronograma inicial previa edital em novembro de 2026, mas a autorização não saiu.', falta: 'Autorização do governo federal.',
      fontes: [['Qconcursos Folha Dirigida, 18/11/2026', 'https://folha.qconcursos.com/n/concurso-prf-administrativo-ministra-fala-sobre-edital-em-2027'], ['Rumo Concursos, conferido em 20/12/2026', 'https://rumoconcursos.com.br/blog/radar/prf-administrativo-2026/']] },
    { id: 'pcerj', sigla: 'PCERJ', cargo: 'Investigador / Oficial Investigador', situacao: 'vigente', rotulo: 'Concurso anterior válido',
      edital: 'Sem previsão para investigador', prova: 'Provavelmente 2028 ou depois', vagas: 'Não divulgadas para investigador', banca: 'A definir (FGV organizou o último)',
      resumo: 'O concurso de investigador de 2021 vale até o fim de 2027. O edital esperado para breve, pela FGV, tem 329 vagas só para perito criminal, perito legista e piloto policial.', falta: 'Anúncio de novo concurso para a carreira de investigação.',
      fontes: [['Gran Cursos, 16/12/2026', 'https://blog.grancursosonline.com.br/concurso-policia-civil-rj/'], ['Estratégia, 03/11/2026', 'https://www.estrategiaconcursos.com.br/blog/concurso-policia-civil-rj/']] },
    { id: 'trt', sigla: 'TRT RJ', cargo: 'Agente da Polícia Judicial (TRT-1)', situacao: 'vigente', rotulo: 'Concurso anterior válido',
      edital: 'Sem previsão', prova: '2028 ou depois; se houver prorrogação, só após 2029', vagas: 'Não divulgadas', banca: 'A definir (FCC organizou o último)',
      resumo: 'O concurso de 2025 foi homologado para o cargo em 19/11/2025. Vale até novembro de 2027 e pode ser prorrogado por mais dois anos.', falta: 'Fim da validade atual ou decisão do tribunal.',
      fontes: [['Qconcursos Folha Dirigida, 19/11/2025', 'https://folha.qconcursos.com/n/concurso-trt-rj-homologacao-policia-judicial-2025']] },
    { id: 'trf', sigla: 'TRF RJ', cargo: 'Agente da Polícia Judicial (TRF-2)', situacao: 'vigente', rotulo: 'Concurso anterior válido',
      edital: 'Por volta do fim de 2028', prova: 'Fim de 2028 ou 2029', vagas: 'Não divulgadas', banca: 'A definir (Instituto AOCP organizou o último)',
      resumo: 'A validade do concurso de 2024 para o cargo foi prorrogada até dezembro de 2028. O tribunal já cita uma nova seleção, sem data, no projeto de orçamento de 2027.', falta: 'Fim da validade atual e abertura do novo concurso.',
      fontes: [['Qconcursos Folha Dirigida, 25/09/2026', 'https://folha.qconcursos.com/n/concurso-trf2-ploa-2027'], ['Estratégia, 07/07/2026', 'https://www.estrategiaconcursos.com.br/blog/concurso-trf-2/']] },
    { id: 'abin', sigla: 'ABIN', cargo: 'Agente de Inteligência', situacao: 'sem', rotulo: 'Sem previsão',
      edital: 'Sem previsão', prova: 'Sem data', vagas: 'Nenhuma pedida para agente', banca: 'A definir (Cebraspe organizou o último, em 2018)',
      resumo: 'O Ministério da Gestão negou o pedido de 301 vagas por falta de verba em 2026. O pedido era só para oficial e oficial técnico, de nível superior: agente não estava incluído.', falta: 'Novo pedido que inclua o cargo e autorização do governo federal.',
      fontes: [['Estratégia, 13/07/2026', 'https://www.estrategiaconcursos.com.br/blog/concurso-abin/']] }
  ]
};
