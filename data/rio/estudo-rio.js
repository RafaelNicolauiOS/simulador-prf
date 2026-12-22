window.ESTUDO = window.ESTUDO || {};
(function () {
  const e = (resumo, pontos, macetes, dicas, pegadinhas) => ({ resumo, pontos, macetes, dicas, pegadinhas });
  const bloco = (disc, itens) => Object.entries(itens).forEach(([t, v]) => { window.ESTUDO[disc + '|' + t] = v; });

  bloco('Legislação do TRT-1', {
    '1 Código de Ética dos Servidores do TRT-1 (RA 11/2022)': e('Define princípios, direitos, deveres e vedações dos servidores do TRT-1. Quem apura é o Subcomitê de Ética; quem instaura o processo e decide é a Presidência.',
      ['Subcomitê: 3 titulares e suplentes, efetivos e estáveis, 1 indicado pelo Ouvidor; mandato de 2 anos, com recondução', 'Defesa prévia em 5 dias e razões finais em 5 dias', 'Apuração em até 30 dias, prorrogáveis por igual período', 'Recurso em 30 dias; registro da censura ética cancelado após 3 anos sem nova violação'],
      ['5 + 5 para se defender; 30 + 30 para apurar', 'Parentesco: a vedação de chefia vai até o 3º grau, inclusive'],
      ['Separe o que é direito (art. 5º), dever (art. 6º) e vedação (art. 7º)', 'Brinde sem valor comercial não é presente'],
      ['A antiga Comissão de Ética virou Subcomitê em 2023', 'O Código alcança até quem presta serviço sem receber do Tribunal']),
    '2 Regimento Interno do TRT-1': e('Organiza o Tribunal: composição, órgãos, direção e polícia interna. Muda por emendas regimentais; confira sempre a versão consolidada no site do TRT-1.',
      ['54 desembargadores; Órgão Especial com 16 membros', 'SEDIC com 11 desembargadores; Presidente e Vice são membros natos', 'Direção: Presidente, Vice, Corregedor e Vice-Corregedor; mandato de 2 anos, voto secreto', 'Polícia do Tribunal: atribuição do Presidente (arts. 80 e 81)'],
      ['54 no total, 16 no Especial, 11 na SEDIC', 'Empate na direção: novo escrutínio; persistindo, vence o mais antigo'],
      ['Comece pelos arts. 5º a 9º, 14, 15, 21, 80 e 81', 'O edital de 2025 cobrou o texto até a Emenda 45; o site já traz emendas de 2025 e 2026'],
      ['Voto por procuração ou correspondência não é aceito', 'Parentes até o 3º grau não podem estar na mesma Turma nem na mesma Seção Especializada']),
    '3 Prevenção ao assédio e à discriminação (Res. CSJT 360/2023)': e('Política da Justiça do Trabalho de 1º e 2º graus contra violência, assédio e discriminação. Protege também estagiários, aprendizes, terceirizados e voluntários.',
      ['Vale para condutas presenciais e telemáticas', 'Ocorrência única ou repetida, com ou sem intenção', 'Notícia pode vir da vítima ou de quem souber do fato', 'Comitês com magistrados, servidores e terceirizados, em cada grau'],
      ['Acolher não é punir: são caminhos separados', 'Organizacional = o método de gestão é que assedia'],
      ['Leia os conceitos do art. 2º com calma', 'Observe que a vontade do noticiante é respeitada no encaminhamento'],
      ['O anonimato é vedado, mas o sigilo é garantido', 'O Comitê não substitui sindicância nem PAD'])
  });

  bloco('Gestão Estratégica', {
    '1 Estratégia do Poder Judiciário e da Justiça Federal (Res. CNJ 325/2020 e CJF 668/2020)': e('A Estratégia Nacional vale de 2021 a 2026 e orienta os planos de todos os tribunais. A Justiça Federal tem plano próprio, alinhado a ela.',
      ['Componentes: missão, visão, valores, macrodesafios e indicadores', 'Planos dos tribunais com horizonte de 6 anos', 'RAE ao menos a cada quatro meses', 'Justiça Federal: 12 macrodesafios nacionais e 2 específicos'],
      ['Meta 1 = julgar mais do que entra; Meta 2 = julgar o mais antigo', 'Missão da JF: acessível, rápida e efetiva'],
      ['Decore os dois macrodesafios específicos: segurança institucional e benefícios previdenciários', 'O ciclo termina em 2026: confira se o próximo edital cita norma nova'],
      ['Meta 1 evita estoque novo; Meta 2 reduz o passivo', 'RAE é quadrimestral, não semestral']),
    '2 Planejamento e ferramentas de análise': e('O planejamento tem três níveis: estratégico, tático e operacional. As ferramentas ajudam a diagnosticar, priorizar e agir.',
      ['Estratégico: longo prazo e toda a organização', 'SWOT: forças e fraquezas são internas; oportunidades e ameaças, externas', 'PDCA: planejar, executar, verificar e agir', 'GUT: gravidade, urgência e tendência'],
      ['Interno eu controlo, externo eu enfrento', '5W2H: os dois H são como e quanto custa'],
      ['Pergunte primeiro se o fator está dentro ou fora do órgão', 'Ishikawa busca causas; Pareto ordena por peso'],
      ['Falta de treinamento é fraqueza, não ameaça', 'Check é comparar com a meta; Act é corrigir']),
    '3 BSC, indicadores, projetos e competências': e('O BSC traduz a estratégia em objetivos ligados por causa e efeito. Indicadores medem o resultado, projetos entregam mudanças e competências sustentam a equipe.',
      ['BSC: financeira, clientes, processos internos, aprendizado e crescimento', 'Eficiência: recursos; eficácia: meta; efetividade: impacto', 'Projeto é temporário e único; termo de abertura o autoriza', 'CHA: conhecimentos, habilidades e atitudes'],
      ['Eficiência = fazer bem; eficácia = chegar lá; efetividade = mudar a realidade', 'EAP divide o trabalho; cronograma divide o tempo'],
      ['No BSC público, a sociedade costuma ocupar o topo do mapa', 'Procure no enunciado se fala em custo, meta ou impacto'],
      ['Rotina não é projeto', 'Gap é a diferença entre o que se precisa e o que se tem'])
  });

  bloco('Normas da Justiça Federal', {
    'Código de Conduta da Justiça Federal (Res. CJF 147/2011)': e('Fixa a conduta esperada de servidores e gestores do CJF e da Justiça Federal. É curto: vale ler inteiro.',
      ['Princípios: integridade, lisura, transparência, respeito e moralidade', 'Integra os contratos de estágio e de prestação de serviços', 'Presentes de partes, advogados e fornecedores são vedados', 'Imprensa: só porta-vozes autorizados'],
      ['Erro eventual recebe orientação; desídia ou má-fé recebe rigor', 'Vedação de presente vale também para a família'],
      ['Leia os arts. 4º, 9º, 14 e 16', 'Brinde de cortesia em data comemorativa é aceito'],
      ['Alcança quem ainda pretende ser fornecedor', 'O termo de compromisso é para todos, não só para chefes']),
    'Segurança Institucional da Justiça Federal (Res. CJF 502/2018)': e('Política de segurança da Justiça Federal. Na prova de 2024 do TRF-2, três questões trataram desta norma.',
      ['Três eixos: inteligência, segurança e transporte', 'Sistema coordenado pelo Presidente do CJF (redação de 2019)', 'Áreas livres, restritas e sigilosas', 'GES formado por inspetores e agentes da Polícia Judicial'],
      ['Arma de fogo: só com risco efetivo e iminente à vida', 'Depósito de armas e sala de inteligência = área sigilosa'],
      ['Estude a versão com as alterações de 2019, 2020 e 2021', 'Memorize a composição e a coordenação das comissões'],
      ['A segurança da informação foi retirada da norma em 2020', 'Revista pessoal é exceção: mesmo gênero e local reservado'])
  });

  bloco('Legislação de Segurança', {
    '1 Uso da força (Lei 13.060/2014 e princípios da ONU)': e('A força é o último recurso e deve ser proporcional. A Lei 13.060 dá prioridade aos instrumentos de menor potencial ofensivo.',
      ['Princípios: legalidade, necessidade, razoabilidade e proporcionalidade', 'Não se atira em pessoa desarmada em fuga sem risco', 'Não se atira em veículo que fura bloqueio sem risco', 'Ferido: socorro imediato e aviso à família'],
      ['Sem risco à vida, sem disparo', 'Menor potencial ofensivo não é potencial zero'],
      ['Compare a lei com os princípios de Havana (1990)', 'Procure no enunciado se havia risco a alguém'],
      ['Mirar nos pneus ou nas pernas não torna o disparo legítimo', 'Ordem superior não justifica tortura']),
    '2 Armas de fogo (Lei 10.826/2003 e Res. CNJ 467/2022)': e('O Estatuto do Desarmamento separa posse de porte. A Resolução CNJ 467, alterada pela 566/2024, regula o porte da Polícia Judicial.',
      ['Posse irregular (art. 12): em casa ou no trabalho próprio', 'Porte ilegal (art. 14): fora desses locais', 'Armas institucionais pertencem ao tribunal', 'Testes técnico e psicológico a cada 5 anos'],
      ['Posse fica parada; porte passeia', 'Extravio: tribunal comunica a PF em 24 horas'],
      ['Leia a Resolução 467 já com a redação de 2024', 'Compare as penas dos arts. 12, 13, 14 e 16'],
      ['Registro não autoriza porte', 'Uso restrito é registrado no Comando do Exército']),
    '3 Cerimonial público e precedência (Decreto 70.274/1972)': e('Define quem preside solenidades oficiais e a ordem das autoridades. Consta do edital do TRT-1.',
      ['O Presidente da República preside sempre que comparece', 'Na ausência dele, preside o Vice-Presidente presente', 'No Estado, preside o Governador, com exceções', 'No Município, preside o Prefeito'],
      ['Estrangeiro, União, depois Estado e Município', 'Inativo vem logo após o ativo da mesma categoria'],
      ['Decore as exceções do art. 6º: Legislativo, Judiciário e militares', 'O representante do Presidente fica à direita de quem preside'],
      ['Em jantares e almoços não há representação', 'Governador não preside solenidade do Judiciário']),
    '4 Documentos de identificação e violência institucional': e('A Lei 5.553 proíbe reter documento de identificação. A Lei 14.321 criou o crime de violência institucional na Lei de Abuso de Autoridade.',
      ['Entrada em prédio: anotar e devolver na hora', 'Outros atos: devolver em até 5 dias', 'Retenção é contravenção penal', 'Violência institucional: art. 15-A da Lei 13.869/2019'],
      ['Portaria: anota e devolve', 'Permitir a intimidação: mais 2/3; intimidar: em dobro'],
      ['Ligue a regra à rotina da recepção do tribunal', 'A testemunha protegida é a de crime violento'],
      ['A regra vale para cópia autenticada também', 'Depois do prazo, só ordem judicial permite reter']),
    '5 Código de Trânsito Brasileiro': e('O edital do TRT-1 cobra os Capítulos I a XX do CTB. O foco é circulação, habilitação, infrações e crimes.',
      ['Vias urbanas: 80, 60, 40 e 30 km/h', 'Velocidade mínima: metade da máxima', 'Cruzamento sem sinal: preferência de quem vem pela direita', 'Categoria B: até 3.500 kg e 8 lugares, fora o motorista'],
      ['Rápida 80, arterial 60, coletora 40, local 30', 'Rotatória: quem já está nela tem a vez'],
      ['Diferencie infração administrativa de crime', 'Pratique também as questões de trânsito da PRF'],
      ['Prioridade da viatura exige urgência, sirene e luz ligadas', 'Recusar o etilômetro é infração, não crime por si só']),
    '6 LGPD e segurança da informação': e('Trata da proteção de dados pessoais, dos graus de sigilo e do cuidado do agente com a informação.',
      ['Dado sensível: saúde, religião, biometria e outros', 'Controlador decide; operador executa', 'Sigilo: ultrassecreto 25 anos, secreto 15, reservado 5', 'Atributos: confidencialidade, integridade e disponibilidade'],
      ['25, 15 e 5: do mais grave ao mais leve', 'Leu sem poder: confidencialidade; mudou: integridade'],
      ['Desconfie de quem pede senha por telefone', 'Leia os arts. 4º, 5º e 6º da LGPD'],
      ['"Confidencial" não é mais grau de sigilo na LAI', 'A LGPD não rege tratamento só para segurança pública'])
  });

  bloco('Google Workspace', {
    'Google Workspace: Drive, Agenda, Tarefas, Meet, Gmail e Documentos': e('O edital do TRT-1 cita o Google Workspace de forma expressa. Vale abrir cada aplicativo e testar os recursos.',
      ['Drive: Leitor vê, Comentador sugere, Editor altera', 'Acesso Restrito: só as pessoas adicionadas', 'Documentos: histórico de versões e edição simultânea', 'Gmail: uma mensagem pode ter vários marcadores'],
      ['Arquivar tira da entrada; excluir manda para a lixeira', 'Tarefas é lista; Agenda é compromisso'],
      ['Teste o compartilhamento com uma segunda conta', 'Compare com os equivalentes do Microsoft 365'],
      ['Marcador não é pasta', 'Link compartilhado não abre arquivo Restrito para quem não foi adicionado'])
  });
})();
