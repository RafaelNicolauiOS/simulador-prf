#!/usr/bin/env node
/* Estruturas (último concurso de cada órgão) → data/concursos/<id>-estrutura.json. Uso: node tools/definir-concursos.js */
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'data', 'concursos');
const CE = { tipo: 'certo_errado', erroDesconta: true }, MC = { tipo: 'multipla', alternativas: ['A', 'B', 'C', 'D', 'E'], erroDesconta: false };
const d = (nome, questoes, topicos, peso) => ({ nome, questoes, topicos: topicos.split('; '), ...(peso ? { peso } : {}) });
const r = (de, disciplina, para, topicos) => ({ de, disciplina, para, ...(topicos ? { topicos } : {}) });
const aprox = ' A divisão por disciplina dentro dos blocos é aproximada: o edital fixa só o total do bloco.';
const LP = 'Interpretação de textos; Tipos e gêneros textuais; Ortografia; Coesão; Morfossintaxe; Pontuação; Concordância e regência; Crase; Colocação pronominal; Reescrita';
const RL = '1 Estruturas lógicas; 2 Lógica de argumentação; 3 Lógica proposicional, equivalências e De Morgan; 4 Lógica de primeira ordem; 5 Contagem e probabilidade; 6 Conjuntos; 7 Problemas aritméticos, geométricos e matriciais';
const L = [
{ id: 'pf', sigla: 'PF', nome: 'Polícia Federal — Agente', banca: 'Cebraspe', edital: 'Edital nº 1 – PF Policial, de 20/05/2025', anoProva: 2025, formato: CE, totalQuestoes: 120, minimoTotal: 48, duracao: '',
  criterios: 'Mínimos: 6 pontos no Bloco I, 3 no Bloco II, 2 no Bloco III e 48 no total. Cada erro anula um acerto.' + aprox,
  blocos: [
    { nome: 'I', minimo: 6, disciplinas: [d('Língua Portuguesa', 12, LP + '; Redação oficial'), d('Direito Administrativo', 5, 'Organização administrativa; Atos; Agentes públicos; Poderes; Licitação; Controle; Responsabilidade civil; Princípios'), d('Direito Constitucional', 6, 'Direitos e garantias fundamentais; Poder Executivo; Segurança pública; Ordem social'), d('Direito Penal e Processual Penal', 7, 'Aplicação da lei penal; Fato típico e ilicitude; Crimes contra a pessoa, o patrimônio, a fé pública e a Administração; Inquérito policial; Prova; Prisão em flagrante'), d('Direitos Humanos', 6, 'DH na Constituição; Genocídio; Refugiados; Discriminação racial e contra a mulher; Tortura; Desaparecimento forçado; Regras de Mandela; Uso da força'), d('Legislação Especial', 8, 'Segurança privada (Lei 14.967/2024); Produtos químicos (Lei 10.357/2001); Migração; Drogas; Tortura; ECA; Armas; Crimes ambientais; Repercussão interestadual (Lei 10.446/2002); Identificação civil; Convenção sobre o Crime Cibernético'), d('Estatística', 9, 'Estatística descritiva; Probabilidade; Variáveis aleatórias e distribuições; Inferência; Regressão linear; Amostragem'), d('Raciocínio Lógico', 7, RL)] },
    { nome: 'II', minimo: 3, disciplinas: [d('Informática', 36, 'Internet e intranet; Windows e Linux; Office e LibreOffice; Redes, IPv4 e IPv6; Segurança; Nuvem; Teoria geral de sistemas; Sistemas de informação; Banco de dados; Mineração e big data; Python e R; Biometria; Inteligência artificial')] },
    { nome: 'III', minimo: 2, disciplinas: [d('Contabilidade Geral', 24, 'Patrimônio; Fatos contábeis; Contas e plano de contas; Escrituração; Operações diversas; Balancete; Balanço patrimonial; DRE; Lei 6.404/1976 e CPC; NBC TSP Estrutura Conceitual')] }],
  reuso: [r('prf', 'Língua Portuguesa', 'Língua Portuguesa'), r('prf', 'Direito Administrativo', 'Direito Administrativo', '^(?!3\\.3)'), r('prf', 'Direito Constitucional', 'Direito Constitucional', '^(2|3\\.[12]|4\\.[23]|5)'), r('prf', 'Direito Penal', 'Direito Penal e Processual Penal', '^(1 |2|3\\.3|4|6\\.[1256])'), r('prf', 'Direito Processual Penal', 'Direito Penal e Processual Penal', '^(3|4\\.2|6)'), r('prf', 'Direitos Humanos', 'Direitos Humanos', '^1'), r('prf', 'Legislação Especial', 'Legislação Especial', '^(2|6|7|8|9) '), r('prf', 'Informática', 'Informática'), r('prf', 'Raciocínio Lógico-Matemático', 'Raciocínio Lógico', '^(6|8) ')],
  taf: {
    titulo: 'TAF — Polícia Federal (Agente)',
    resumo: 'Caráter eliminatório, com intervalo mínimo de 5 minutos entre os testes (Edital nº 1/2025 — Cebraspe). É obrigatório atingir o índice mínimo em TODOS os quatro testes, sem compensação.',
    regras: [
      'Sem compensação entre provas: reprovar em qualquer um dos 4 testes elimina o candidato.',
      'Atestado médico específico emitido no máximo 15 dias antes da data do TAF.',
      'Barra, impulsão e natação admitem até 2 tentativas (vale a melhor); corrida de 12 min é tentativa única.',
      'Natação exige sunga (masc.) ou maiô de peça única (fem.).'
    ],
    exercicios: [
      { id: 'barra', nome: 'Barra fixa', tipoM: 'Dinâmico (até 2 tent.)', tipoF: 'Suspensão (até 2 tent.)', indiceM: 'Mín. 5 flexões completas', indiceF: 'Mín. 15 segundos', placeholderM: 'Ex.: 5 reps', placeholderF: 'Ex.: 18 s', regras: 'Pegada livre. Masc.: cotovelos estendidos no início e queixo acima da barra, sem balanço/kipping. Fem.: manter sustentação com o queixo acima/na linha da barra.' },
      { id: 'impulsao', nome: 'Impulsão horizontal', tipoM: 'Salto parado (até 2 tent.)', tipoF: 'Salto parado (até 2 tent.)', indiceM: 'Mín. 2,05 metros', indiceF: 'Mín. 1,56 metro', placeholderM: 'Ex.: 2,12 m', placeholderF: 'Ex.: 1,62 m', regras: 'Salto à frente com os dois pés simultaneamente, partindo de posição estática sem pisar na linha.' },
      { id: 'natacao', nome: 'Natação — 50 metros', tipoM: 'Livre (até 2 tent.)', tipoF: 'Livre (até 2 tent.)', indiceM: 'Máx. 56 segundos', indiceF: 'Máx. 64 segundos (1:04)', placeholderM: 'Ex.: 52 s', placeholderF: 'Ex.: 1:00', regras: 'Nado livre com saída da borda. Pode tocar a parede e virar; proibido parar, apoiar na raia ou no fundo.' },
      { id: 'c12', nome: 'Corrida de 12 minutos', tipoM: 'Resistência (tent. única)', tipoF: 'Resistência (tent. única)', indiceM: 'Mín. 2.300 metros', indiceF: 'Mín. 1.800 metros', placeholderM: 'Ex.: 2.400 m', placeholderF: 'Ex.: 1.950 m', regras: 'Pode correr, caminhar ou alternar ritmos, permanecendo sempre dentro da pista demarcada.' }
    ],
    checklist: [
      { id: 'atestado', texto: 'Atestado médico específico emitido há no máximo 15 dias antes do TAF.' },
      { id: 'doc', texto: 'Documento oficial de identidade original com foto.' },
      { id: 'traje', texto: 'Traje obrigatório de natação (sunga masc. / maiô peça única fem.), touca e chinelo.' },
      { id: 'roupa', texto: 'Roupa esportiva e tênis adequados para barra, impulsão e corrida.' },
      { id: 'descanso', texto: 'Planejar aquecimento e hidratação; lembrar dos 5 min de intervalo entre testes.' }
    ]
  },
  fontes: ['https://cdn.cebraspe.org.br/concursos/PF_25/arquivos/Ed_1_PF_25_Abertura.html'] },
{ id: 'abin', sigla: 'ABIN', nome: 'ABIN — Agente de Inteligência', banca: 'Cebraspe', edital: 'Edital nº 1 – ABIN, de 02/01/2018', anoProva: 2018, formato: CE, totalQuestoes: 120, minimoTotal: 36, lingua: true, duracao: '5 horas, incluindo a discursiva',
  criterios: 'Mínimos: 10 pontos em Conhecimentos Básicos, 21 em Específicos e 36 no total. Cada erro anula um acerto. As questões usam a legislação atual (ex.: Lei 13.869/2019 no lugar da Lei 4.898/1965).' + aprox,
  blocos: [
    { nome: 'I', minimo: 10, disciplinas: [d('Língua Portuguesa', 10, LP), d('Atividade de Inteligência', 10, 'Conceitos de inteligência; Política Nacional de Inteligência (Decreto 8.793/2016); Estratégia Nacional; Controle da atividade; Lei 9.883/1999 e Sisbin; Carreiras (Lei 11.776/2008); Lei de Acesso à Informação'), d('Direito Administrativo', 8, 'Princípios; Administração pública; Atos; Poderes; Controle; Agentes públicos; Bens; Responsabilidade civil; Improbidade; Lei anticorrupção'), d('Direito Constitucional', 6, 'Princípios fundamentais; Direitos e garantias; Organização do Estado; Poder Executivo; Poder Legislativo; Defesa do Estado; Ordem social'), d('LINGUA', 8, 'Compreensão de texto; Itens gramaticais'), d('Raciocínio Lógico', 8, RL)] },
    { nome: 'II', minimo: 21, disciplinas: [d('Legislação de Interesse da Inteligência', 30, 'Crimes contra a incolumidade pública; Crimes contra a paz pública; Crimes contra a fé pública; Crimes contra a Administração Pública; Abuso de autoridade; Estatuto do Desarmamento'), d('Ciências Humanas', 40, 'Brasil: território, economia, cidades e campo; Migrações; Cultura; Mundo pós-1945; Guerra Fria e descolonização; Globalização e nova ordem mundial; Oriente Médio; Sociedades contemporâneas')] }],
  reuso: [r('prf', 'Língua Portuguesa', 'Língua Portuguesa', '^[1-6]'), r('prf', 'Direito Administrativo', 'Direito Administrativo', '^(?!3\\.3|5)'), r('prf', 'Direito Constitucional', 'Direito Constitucional', '^(2|3|4\\.[123]|5\\.[34])'), r('prf', 'Língua Inglesa', 'Língua Inglesa'), r('prf', 'Língua Espanhola', 'Língua Espanhola'), r('prf', 'Raciocínio Lógico-Matemático', 'Raciocínio Lógico', '^(6|8) '), r('pf', 'Raciocínio Lógico', 'Raciocínio Lógico'), r('prf', 'Direito Penal', 'Legislação de Interesse da Inteligência', '^6\\.[456]'), r('prf', 'Legislação Especial', 'Legislação de Interesse da Inteligência', '^(8|12) '), r('prf', 'Geopolítica', 'Ciências Humanas'), r('prf', 'Ética e Cidadania', 'Atividade de Inteligência', '^5\\.1')],
  fontes: ['https://cdn.cebraspe.org.br/concursos/abin_17/arquivos/ED_1_2017_ABIN_17_ABT.PDF'] },
{ id: 'prfadm', sigla: 'PRF ADM', nome: 'PRF — Agente Administrativo', banca: 'FUNCAB', edital: 'Edital nº 01/2014-PRF', anoProva: 2014, formato: MC, totalQuestoes: 60, minimoTotal: 27, duracao: '',
  criterios: 'Pesos do edital: Português 2, Ética e Raciocínio Lógico 1, específicas 1,5 (máximo de 90 pontos). Mínimo de 30% (27 pontos). As questões usam a legislação atual (ex.: Lei 14.133/2021 no lugar da Lei 8.666/1993).',
  blocos: [
    { nome: 'Conhecimentos Básicos', disciplinas: [d('Língua Portuguesa', 12, LP + '; Correspondência oficial', 2), d('Ética e Conduta Pública', 6, 'Ética e moral; Ética e cidadania; Ética e função pública; Decreto 1.171/1994 e Decreto 6.029/2007; Regime disciplinar (Lei 8.112/1990); Improbidade administrativa (Lei 8.429/1992)', 1), d('Raciocínio Lógico', 6, RL, 1)] },
    { nome: 'Conhecimentos Específicos', disciplinas: [d('Noções de Direito Constitucional', 6, 'Constituição e princípios; Direitos e garantias; Organização do Estado; Administração pública; Poderes; CNJ; Funções essenciais à justiça', 1.5), d('Noções de Direito Administrativo', 6, 'Atos; Controle; Agentes; Poderes; Princípios e responsabilidade; Serviços públicos; Organização; Lei 8.112/1990; Licitações e contratos; Lei 9.784/1999', 1.5), d('Noções de Administração', 6, 'Evolução da Administração Pública; Gestão pública e privada; Excelência; Gestão de pessoas; Estruturas organizacionais; Liderança e motivação; Recrutamento e seleção; Treinamento', 1.5), d('Noções de Arquivologia', 6, 'Princípios e conceitos; Gestão de documentos e protocolo; Classificação; Arquivamento; Tabela de temporalidade; Preservação e conservação', 1.5), d('Noções de Informática', 6, 'Editores, planilhas e apresentações; Internet e intranet; Correio eletrônico e busca; Segurança da informação', 1.5), d('Legislação Relativa à PRF', 6, 'Art. 144 da CF; Art. 20 do CTB; Decreto 1.655/1995; Estrutura do Ministério da Justiça', 1.5)] }],
  reuso: [r('pcmg', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcmg', 'Raciocínio Lógico-Matemático', 'Raciocínio Lógico'), r('pcmg', 'Direito Constitucional', 'Noções de Direito Constitucional'), r('pcmg', 'Direito Administrativo', 'Noções de Direito Administrativo'), r('pcmg', 'Informática Básica', 'Noções de Informática')],
  fontes: ['https://dhg1h5j42swfq.cloudfront.net/2023/05/04111039/edital-agente-adm-prf.pdf'] },
{ id: 'pcerj', sigla: 'PCERJ', nome: 'PCERJ — Investigador Policial', banca: 'FGV', edital: 'Edital PCERJ nº 2 (concurso de 2021)', anoProva: 2022, formato: MC, totalQuestoes: 100, minimoTotal: 50, duracao: '5 horas',
  criterios: 'Mínimo de 50% em cada módulo: 15 em Português, 30 em Conhecimentos Específicos e 5 em Informática.' + aprox,
  blocos: [
    { nome: 'Língua Portuguesa', minimo: 15, disciplinas: [d('Língua Portuguesa', 30, 'Gênero e interpretação do texto; Semântica; Morfologia; Sintaxe; Coesão; Ortografia e acentuação; Crase; Pontuação; Reescrita e variação linguística')] },
    { nome: 'Conhecimentos Específicos', minimo: 30, disciplinas: [d('Direito Constitucional', 12, 'Direitos e deveres; Direitos sociais, nacionalidade e políticos; Repartição de competências; Administração pública; Poder Executivo; Segurança pública na CF e na Constituição do RJ; Ordem social'), d('Direito Administrativo', 13, 'Organização; Princípios; Poderes; Atos; Agentes; Decreto-Lei 220/1975 e Decreto 2.479/1979; Decreto-Lei 218/1975 e Decreto 3.044/1980; Licitação; Controle; Responsabilidade civil'), d('Direito Penal', 18, 'Parte geral; Penas; Concurso de crimes; Crimes em espécie; Tortura; Drogas; Abuso de autoridade; ECA; Trânsito; Meio ambiente; Consumidor; Lavagem; Armas; Hediondos; Interceptação; Maria da Penha; Racismo; Organização criminosa; Pessoa com deficiência'), d('Direito Processual Penal', 17, 'Inquérito policial; Algemas; Ação penal; Prisões; BNMP; Medidas cautelares; Violência doméstica; Identificação criminal e perfil genético; Busca e apreensão; Prova e cadeia de custódia; Juizados especiais e TCO')] },
    { nome: 'Informática', minimo: 5, disciplinas: [d('Informática Básica', 10, 'Hardware; Arquivos digitais; Windows 10; Editores de texto; Planilhas; Internet e navegadores; Segurança; E-mail; Microsoft Office e LibreOffice')] }],
  reuso: [r('pcmg', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcmg', 'Direito Constitucional', 'Direito Constitucional'), r('pcmg', 'Direito Administrativo', 'Direito Administrativo'), r('pcmg', 'Direito Penal', 'Direito Penal'), r('pcmg', 'Legislação Penal e Processual Extravagante', 'Direito Penal'), r('pcmg', 'Direito Processual Penal', 'Direito Processual Penal'), r('pcmg', 'Informática Básica', 'Informática Básica')],
  taf: {
    titulo: 'TAF — PCERJ (Investigador Policial)',
    resumo: 'Caráter eliminatório (Apto ou Inapto), com apenas uma tentativa oficial por exercício e sem compensação entre testes (Edital PCERJ nº 2/2021 — FGV). Não exige barra fixa nem natação.',
    regras: [
      'Apenas 1 tentativa oficial por exercício — treine margem de segurança acima do índice mínimo.',
      'É necessário atingir o mínimo em TODOS os 4 testes (sem compensação).',
      'Não exige barra fixa nem natação para o cargo de Investigador.'
    ],
    exercicios: [
      { id: 'flexao', nome: 'Flexão de braços no solo (1 min)', tipoM: 'Apoio 4 pontos', tipoF: 'Apoio 6 pontos (joelhos)', indiceM: 'Mín. 30 repetições', indiceF: 'Mín. 20 repetições', placeholderM: 'Ex.: 34 reps', placeholderF: 'Ex.: 24 reps', regras: 'Execução contínua em até 1 minuto. Homens em 4 apoios; mulheres em 6 apoios (joelhos no solo).' },
      { id: 'abdominal', nome: 'Flexão abdominal (1 min)', tipoM: 'Resistência local', tipoF: 'Resistência local', indiceM: 'Mín. 30 repetições', indiceF: 'Mín. 25 repetições', placeholderM: 'Ex.: 35 reps', placeholderF: 'Ex.: 28 reps', regras: 'Executar o maior número de repetições válidas em até 1 minuto.' },
      { id: 'c100', nome: 'Corrida de velocidade — 100 m', tipoM: 'Velocidade', tipoF: 'Velocidade', indiceM: 'Máx. 20 segundos', indiceF: 'Máx. 22 segundos', placeholderM: 'Ex.: 17,5 s', placeholderF: 'Ex.: 19,8 s', regras: 'Percorrer 100 m em pista demarcada dentro do tempo máximo.' },
      { id: 'c12', nome: 'Corrida de resistência — 12 min', tipoM: 'Resistência aeróbica', tipoF: 'Resistência aeróbica', indiceM: 'Mín. 2.400 metros', indiceF: 'Mín. 2.000 metros', placeholderM: 'Ex.: 2.500 m', placeholderF: 'Ex.: 2.100 m', regras: 'Percorrer a distância mínima no tempo limite de 12 minutos.' }
    ],
    checklist: [
      { id: 'atestado', texto: 'Atestado médico específico de aptidão física conforme edital de convocação.' },
      { id: 'doc', texto: 'Documento oficial de identidade original com foto.' },
      { id: 'roupa', texto: 'Roupa esportiva leve e tênis de corrida em bom estado.' },
      { id: 'chegada', texto: 'Chegar com antecedência ao local e horário convocados (sem atrasos).' }
    ]
  },
  fontes: ['https://conhecimento.fgv.br/sites/default/files/concursos/edital_2_investigador_policial.pdf', 'https://conhecimento.fgv.br/concursos/pcrj21/02'] },
{ id: 'trt', sigla: 'TRT RJ', nome: 'TRT-1 (RJ) — Agente da Polícia Judicial', banca: 'FCC', edital: 'TRT da 1ª Região, Edital nº 01/2025, de 12/02/2025', anoProva: 2025, formato: MC, totalQuestoes: 60, minimoTotal: 54, duracao: '4h30, incluída a redação',
  criterios: 'Conhecimentos Gerais têm peso 1 e Específicos, peso 2. Mínimo: média ponderada 6,0 em 10, o que equivale a 54 de 90 pontos. A divisão entre as duas disciplinas dos Específicos é aproximada: o edital fixa só o total de 30. Há também redação e teste de aptidão física.',
  blocos: [
    { nome: 'Conhecimentos Gerais', disciplinas: [d('Língua Portuguesa', 10, LP + '; Redação oficial'), d('Matemática e Raciocínio Lógico', 5, 'Estruturas lógicas; Números inteiros e racionais; Proporcionalidade; Regra de três; Porcentagem; Média, mediana, moda e dispersão; Gráficos e tabelas'), d('Noções de Legislação', 5, 'Política de sustentabilidade do Judiciário (Res. CNJ 400/2021, alterada pela 550/2024); Código de Ética do TRT-1 (RA 11/2022); Regimento Interno do TRT-1; Política contra assédio e discriminação (Res. CSJT 360/2023)'), d('Noções de Direitos Humanos', 5, 'Evolução e fundamentos; Tratados e Constituição; Controle de convencionalidade; DUDH, PIDCP e PIDESC; Sistema interamericano; Grupos vulneráveis; Perspectiva de gênero e equidade; Tribunal Penal Internacional'), d('Noções de Informática', 5, 'Windows 10 e 11; Google Workspace e Microsoft 365; Redes e internet; Navegadores e busca; Arquivos e pastas; Segurança da informação; Autenticação em dois fatores')] },
    { nome: 'Conhecimentos Específicos', disciplinas: [d('Segurança Institucional', 15, 'Segurança de dignitários; Análise de riscos; Contingências; Planejamento de segurança; Equipamentos eletrônicos e CFTV; Primeiros socorros; Direção defensiva e ofensiva; Incêndios (NR-23); Inteligência; Gerenciamento de crises', 2), d('Legislação Aplicada', 15, 'Crimes contra a pessoa, o patrimônio e a Administração; Uso da força (Lei 13.060/2014 e normas da ONU); CTB; Cerimonial (Decreto 70.274/1972); Lei 10.826/2003; LGPD; Lei 9.099/1995; Lei 13.869/2019 e Lei 14.321/2022; Lei 7.716/1989; Pessoa idosa, acessibilidade e prioridade; Lei 5.553/1968; Resoluções CNJ 344/2020, 383/2021, 435/2021 e 467/2022', 2)] }],
  reuso: [r('pcmg', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcerj', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcmg', 'Raciocínio Lógico-Matemático', 'Matemática e Raciocínio Lógico'), r('rio', 'Legislação do TRT-1', 'Noções de Legislação'), r('judicial', 'Noções de Sustentabilidade', 'Noções de Legislação', '^3'), r('pcmg', 'Noções de Direitos Humanos', 'Noções de Direitos Humanos'), r('rio', 'Google Workspace', 'Noções de Informática'), r('pcmg', 'Informática Básica', 'Noções de Informática', '^3\\.[1-7]'), r('judicial', 'Segurança Institucional', 'Segurança Institucional'), r('judicial', 'Legislação da Polícia Judicial', 'Legislação Aplicada'), r('rio', 'Legislação de Segurança', 'Legislação Aplicada'), r('pcmg', 'Direito Penal', 'Legislação Aplicada', '^3\\.7\\.[12] '), r('judicial', 'Direito do Trabalho e Processo do Trabalho', 'Direito do Trabalho e Processo do Trabalho')],
  // Fora da prova deste cargo: só treino avulso (o app separa do edital, da prova completa e dos simulados)
  extras: [{ nome: 'Direito do Trabalho e Processo do Trabalho', nota: 'Não cai para Agente da Polícia Judicial. No edital de 2025 do TRT-1, a matéria é cobrada em outros cargos.' }],
  taf: {
    titulo: 'TAF — TRT-1 RJ (Agente da Polícia Judicial)',
    resumo: 'Caráter eliminatório (Apto ou Inapto), com índices variáveis conforme sexo e faixa etária (Edital nº 01/2025 — FCC). Não exige barra fixa nem natação.',
    regras: [
      'Os índices do abdominal e da corrida de 12 min variam conforme a faixa etária na data da prova.',
      'A banca FCC adota flexão de braços em apoio no solo no lugar da barra fixa.',
      'Confira sempre a tabela exata da sua faixa etária no Anexo do Edital nº 01/2025 do TRT-1.'
    ],
    exercicios: [
      { id: 'flexao', nome: 'Flexão de braços (apoio no solo)', tipoM: 'Apoio estendido', tipoF: 'Apoio com joelhos', indiceM: 'Conforme faixa etária (apoio no solo)', indiceF: 'Conforme faixa etária (apoio c/ joelhos)', placeholderM: 'Ex.: 22 reps', placeholderF: 'Ex.: 16 reps', regras: 'Executar conforme padrão técnico do Anexo do edital da FCC, respeitando sua faixa etária.' },
      { id: 'abdominal', nome: 'Teste abdominal (1 min)', tipoM: 'Por faixa etária', tipoF: 'Por faixa etária', indiceM: '20–29a: 20 · 30–39a: 16 · 40–49a: 13', indiceF: '20–29a: 15 · 30–39a: 12 · 40–49a: 9', placeholderM: 'Ex.: 22 reps', placeholderF: 'Ex.: 16 reps', regras: 'Demais faixas: 18–19a (23 M / 19 F); 50–59a (11 M / 3 F); 60+ (7 M / 2 F).' },
      { id: 'c12', nome: 'Corrida de 12 minutos', tipoM: 'Por faixa etária', tipoF: 'Por faixa etária', indiceM: 'Metragem mínima conforme faixa etária', indiceF: 'Metragem mínima conforme faixa etária', placeholderM: 'Ex.: 2.200 m', placeholderF: 'Ex.: 1.850 m', regras: 'Pode correr ou caminhar durante os 12 minutos dentro da pista demarcada. Confirme a tabela da sua idade no edital.' }
    ],
    checklist: [
      { id: 'atestado', texto: 'Atestado médico específico de aptidão física dentro do prazo do edital.' },
      { id: 'doc', texto: 'Documento oficial de identidade original com foto.' },
      { id: 'tabela', texto: 'Confirmar índices exatos da minha faixa etária no Anexo do Edital nº 01/2025.' },
      { id: 'roupa', texto: 'Roupa esportiva e tênis adequados para execução dos 3 testes.' }
    ]
  },
  fontes: ['https://www.concursosfcc.com.br/concursos/trt1r124/index.html', 'https://www.concursosfcc.com.br/concursos/trt1r124/trt1r124_edital_de_abertura_2025_final.pdf', 'https://www.trt1.jus.br/legislacao'] },
{ id: 'trf', sigla: 'TRF RJ', nome: 'TRF-2 (RJ/ES) — Agente da Polícia Judicial', banca: 'Instituto AOCP', edital: 'TRF da 2ª Região, Edital nº 1/2024, de 11/04/2024', anoProva: 2024, formato: MC, totalQuestoes: 55, minimoTotal: 54, duracao: '5 horas, incluída a redação',
  criterios: 'Conhecimentos Gerais valem 1 ponto por questão e Específicos, 2. Mínimos: metade de cada bloco (10 acertos em Gerais e 18 em Específicos) e 60% do total (54 de 90 pontos). A divisão por disciplina segue a prova aplicada em 2024. Há também redação e teste de aptidão física.',
  blocos: [
    { nome: 'Conhecimentos Gerais', minimo: 10, disciplinas: [d('Língua Portuguesa', 2, LP + '; Redação oficial'), d('Raciocínio Lógico e Matemático', 2, 'Estruturas lógicas; Equivalências e quantificadores; Porcentagem e juros; Razão, proporção e regra de três; Medidas; Médias, tabelas e gráficos'), d('Noções de Direito Administrativo', 2, 'Princípios; Atos; Poderes; Administração direta e indireta; Agentes públicos; Lei 8.112/1990; Lei 8.429/1992; Lei 9.784/1999; Código de Conduta da Justiça Federal (Res. CJF 147/2011)'), d('Noções de Direito Constitucional', 2, 'Princípios fundamentais; Eficácia das normas; Direitos e garantias; Administração Pública; Poder Judiciário, CNJ e CJF; Seguridade social'), d('Noções de Sustentabilidade', 1, 'Art. 225 da CF; Desenvolvimento sustentável; A3P; Res. CNJ 400/2021; Lei 12.187/2009; Lei 12.305/2010'), d('Noções de Gestão Estratégica', 1, 'Res. CNJ 325/2020 e CJF 668/2020; Ferramentas de análise; BSC, indicadores, projetos e competências'), d('Noções de Direitos Humanos e Acessibilidade', 2, 'Teoria geral; DUDH; Agenda 2030; Lei 13.146/2015; Lei 10.098/2000; Lei 10.048/2000'), d('Noções de Direito Penal', 4, 'Infração penal; Tipicidade, ilicitude e culpabilidade; Concurso de pessoas; Crimes contra a pessoa, o patrimônio e a Administração; Racismo; Abuso de autoridade'), d('Noções de Direito Processual Penal', 4, 'Inquérito; Ação penal; Prova; Prisões e flagrante')] },
    { nome: 'Conhecimentos Específicos', minimo: 18, disciplinas: [d('Segurança Institucional', 20, 'Segurança de dignitários; Análise de riscos; Contingências; Planejamento de segurança; Segurança orgânica; CFTV e controle de acesso; Incêndios (NR-23); Primeiros socorros; Inteligência e contrainteligência; Crises e negociação; Direção defensiva e ofensiva', 2), d('Legislação da Polícia Judicial', 15, 'Lei 9.099/1995; Lei 13.869/2019; Lei 7.716/1989; Pessoa idosa; Acessibilidade e prioridade; Lei 5.553/1968; Lei 10.826/2003; Resoluções CNJ 344/2020, 383/2021, 435/2021 e 467/2022; Res. CJF 502/2018', 2)] }],
  reuso: [r('pcmg', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcerj', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcmg', 'Raciocínio Lógico-Matemático', 'Raciocínio Lógico e Matemático'), r('pcmg', 'Direito Administrativo', 'Noções de Direito Administrativo'), r('prfadm', 'Noções de Direito Administrativo', 'Noções de Direito Administrativo', '^(8|10) '), r('judicial', 'Regime Jurídico e Ética', 'Noções de Direito Administrativo', '^[234] '), r('rio', 'Normas da Justiça Federal', 'Noções de Direito Administrativo', '^Código'), r('pcmg', 'Direito Constitucional', 'Noções de Direito Constitucional'), r('judicial', 'Noções de Sustentabilidade', 'Noções de Sustentabilidade'), r('rio', 'Gestão Estratégica', 'Noções de Gestão Estratégica'), r('pcmg', 'Noções de Direitos Humanos', 'Noções de Direitos Humanos e Acessibilidade'), r('pcmg', 'Direito Penal', 'Noções de Direito Penal', '^3\\.([1-5]|7\\.[124])'), r('pcmg', 'Direito Processual Penal', 'Noções de Direito Processual Penal'), r('judicial', 'Segurança Institucional', 'Segurança Institucional'), r('judicial', 'Legislação da Polícia Judicial', 'Legislação da Polícia Judicial'), r('rio', 'Normas da Justiça Federal', 'Legislação da Polícia Judicial', '^Segurança'), r('rio', 'Legislação de Segurança', 'Legislação da Polícia Judicial', '^[24] ')],
  taf: {
    titulo: 'TAF — TRF-2 RJ/ES (Agente da Polícia Judicial)',
    resumo: 'Caráter eliminatório (Apto ou Inapto), composto por 3 testes obrigatórios (Edital nº 1/2024 — Instituto AOCP).',
    regras: [
      'É necessário atingir aptidão em todos os 3 exercícios.',
      'Conferir no edital de convocação a quantidade mínima de repetições/tempo da barra fixa vigente.'
    ],
    exercicios: [
      { id: 'barra', nome: 'Barra fixa', tipoM: 'Dinâmico', tipoF: 'Estático', indiceM: 'Flexão dinâmica na barra fixa', indiceF: 'Sustentação estática na barra', placeholderM: 'Ex.: 5 reps', placeholderF: 'Ex.: 15 s', regras: 'Execução conforme parâmetros técnicos do Edital nº 1/2024 do Instituto AOCP.' },
      { id: 'abdominal', nome: 'Teste abdominal', tipoM: 'Resistência local', tipoF: 'Resistência local', indiceM: 'Mín. 38 repetições', indiceF: 'Mín. 29 repetições', placeholderM: 'Ex.: 40 reps', placeholderF: 'Ex.: 31 reps', regras: 'Executar o número mínimo de repetições válidas dentro do tempo previsto no edital.' },
      { id: 'c12', nome: 'Corrida de 12 minutos', tipoM: 'Resistência aeróbica', tipoF: 'Resistência aeróbica', indiceM: 'Mín. 2.400 metros', indiceF: 'Mín. 2.000 metros', placeholderM: 'Ex.: 2.480 m', placeholderF: 'Ex.: 2.080 m', regras: 'Percorrer a distância mínima dentro do tempo limite de 12 minutos na pista demarcada.' }
    ],
    checklist: [
      { id: 'atestado', texto: 'Atestado médico específico de aptidão física dentro da validade do edital.' },
      { id: 'doc', texto: 'Documento oficial de identidade original com foto.' },
      { id: 'roupa', texto: 'Roupa esportiva e tênis adequados para barra, abdominal e corrida.' },
      { id: 'convocacao', texto: 'Conferir local, horário e índice exato da barra fixa no edital de convocação.' }
    ]
  },
  fontes: ['https://www.trf2.jus.br/trf2/consultas-e-servicos/concurso-de-servidores-2024', 'https://static.trf2.jus.br/nas-internet/documento/transparencia/gestao-de-pessoas/concursos-e-estagios/concurso-2024/edital-de-concurso-publico-n-1-2024.pdf', 'https://arquivos-site.institutoaocp.org.br/publicacoes/20ab98b7-7759-45fa-ad37-6b5a317bcb27.pdf'] },
{ id: 'anpd', sigla: 'ANPD', nome: 'ANPD — Especialista (Dados e Regulação)', banca: 'Cebraspe', edital: 'Edital nº 1 – ANPD, de 18/12/2026', anoProva: 2027, formato: CE, totalQuestoes: 120, minimoTotal: 36, duracao: '5 horas, incluindo a discursiva',
  criterios: 'Mínimos: 10 pontos em Conhecimentos Básicos (P1), 21 em Específicos (P2) e 36 no total. Cada erro anula um acerto. Discursiva: 2 textos de até 20 linhas (40 pts; mín. 20).' + aprox,
  blocos: [
    { nome: 'I', minimo: 10, disciplinas: [d('Língua Portuguesa', 12, LP + '; Redação oficial'), d('Ética Pública', 8, 'Decreto 1.171/1994; Decreto 6.029/2007; Lei 8.112/1990; Improbidade; Conflito de interesses'), d('Direito Administrativo', 8, 'Princípios; Organização; Atos; Poderes; Processo (Lei 9.784/1999); Controle; Responsabilidade; LAI'), d('Regulação e Agências Reguladoras', 8, 'Lei 13.848/2019; Autonomia e mandato; Agenda Regulatória; Consulta pública; AIR (Dec. 10.411/2020); ARR; Regulação responsiva'), d('Proteção de Dados e Plataformas', 14, 'LGPD (Lei 13.709/2018); ECA Digital e proteção infantojuvenil; Marco Civil da Internet (Lei 12.965/2014)')] },
    { nome: 'II', minimo: 21, disciplinas: [d('Estatística', 20, 'Descritiva; Probabilidade; Inferência; Testes de hipóteses; Regressão; ANOVA; Causalidade vs. correlação; DiD, RDD e IV'), d('Ciência de Dados, ML e IA', 20, 'Supervisionado e não supervisionado; Métricas (F1, ROC/PR-AUC); Overfitting; Regularização; RAG/LLMs; Explicabilidade (SHAP/LIME); SQL; CRISP-DM; DW/Lake; Python 3/Pandas'), d('Economia', 16, 'Microeconomia; Estruturas e falhas de mercado; Economia da regulação; Price-cap; Captura; Mercados de dois lados; Efeitos de rede; Multi-homing'), d('Informática e Dados', 14, 'Segurança da informação; Nuvem; Bancos de dados; Mineração e Big Data; Governança de dados')] }],
  reuso: [r('prf', 'Língua Portuguesa', 'Língua Portuguesa'), r('prf', 'Ética e Cidadania', 'Ética Pública'), r('prf', 'Direito Administrativo', 'Direito Administrativo'), r('pf', 'Estatística', 'Estatística'), r('prf', 'Informática', 'Informática e Dados')],
  fontes: ['https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-edital-do-1o-concurso-publico-de-sua-historia-com-50-vagas-para-especialistas'] },
{ id: 'gcmangra', sigla: 'GCM Angra', nome: 'GCM Angra dos Reis — Guarda Civil Municipal', banca: 'IDIB', edital: 'Edital nº 01/2026 (com Retificações nº 01 e nº 02)', anoProva: 2027, formato: MC, totalQuestoes: 60, minimoTotal: 40, naoZerar: true, duracao: '5 horas, incluindo a redação',
  criterios: 'Conhecimentos Gerais têm peso 1 (40 questões = 40 pts) e Específicos têm peso 2 (20 questões = 40 pts), totalizando 80 pts. Mínimos: 50% (40 pts) no total, 1,0 pt em cada disciplina de Gerais e 2,0 pts em Específicos. Erro não desconta. Redação: 20–30 linhas (30 pts; mín. 15).',
  blocos: [
    { nome: 'Conhecimentos Gerais', disciplinas: [d('Língua Portuguesa', 10, LP + '; Redação oficial (Manual PR 2018); Gêneros do serviço', 1), d('Raciocínio Lógico-Matemático', 5, 'Proposições; Conectivos; Tabelas-verdade; De Morgan; Quantificadores; Sequências; Contagem e probabilidade; Razão, regra de três e porcentagem', 1), d('Noções de Direito Administrativo e Constitucional', 20, 'Administração direta/indireta; Princípios; Poderes e poder de polícia; Atos; Agentes e RJU Angra (Lei 412/1995); Responsabilidade; Bens públicos; Improbidade; CF arts. 1º–5º, 18, 29–31, 23, 144, 216 e 225; Setor Nuclear (CNEN, SIPRON, ANSN); Livro Azul; SUSP', 1), d('Noções de Informática', 5, 'Hardware e software; Windows 10/11; Microsoft 365; Internet/intranet e nuvem; Segurança da informação; LGPD (arts. 5º I–II e 6º)', 1)] },
    { nome: 'Conhecimentos Específicos', disciplinas: [d('Conhecimentos Específicos', 20, 'Direitos Humanos (DUDH, Pacto, Bangkok, Tortura, Uso da força/Port. MJSP 855/2025, Racismo, Maria da Penha, Pop. rua); Penal e CPP (arts. 1–29, 121–333, inquérito, cadeia de custódia, busca, flagrante, algemas); Leg. Extravagante (Lei 13.022, Lei Mun. 2.872/2012, Desarmamento, Abuso de autoridade, Lei 13.060, Lei 9.099, CTB/CONTRAN, ECA, Crimes Ambientais)', 2)] }],
  reuso: [r('pcmg', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcerj', 'Língua Portuguesa', 'Língua Portuguesa'), r('pcmg', 'Raciocínio Lógico-Matemático', 'Raciocínio Lógico-Matemático'), r('pcmg', 'Direito Administrativo', 'Noções de Direito Administrativo e Constitucional'), r('pcmg', 'Direito Constitucional', 'Noções de Direito Administrativo e Constitucional'), r('pcmg', 'Informática Básica', 'Noções de Informática'), r('pcmg', 'Noções de Direitos Humanos', 'Conhecimentos Específicos'), r('pcmg', 'Direito Penal', 'Conhecimentos Específicos'), r('pcmg', 'Direito Processual Penal', 'Conhecimentos Específicos'), r('pcmg', 'Legislação Penal e Processual Extravagante', 'Conhecimentos Específicos')],
  taf: {
    titulo: 'TAF — Guarda Civil Municipal de Angra dos Reis',
    resumo: 'Caráter eliminatório, tentativa única em cada exercício, gravado em vídeo e com intervalo mínimo de 5 minutos entre as provas (Edital nº 01/2026, itens 19 e 20).',
    regras: [
      'Não atingir o índice mínimo em qualquer exercício elimina imediatamente e impede fazer os seguintes.',
      'Atestado médico específico (Anexo VI) emitido há no máximo 30 dias, dizendo expressamente "apto" para o TAF.',
      'É vedado usar relógio inteligente, fone de ouvido, monitor cardíaco ou qualquer wearable.',
      'Antropométrico na Inspeção de Saúde: altura mínima de 1,60 m (masculino) e 1,55 m (feminino).'
    ],
    exercicios: [
      { id: 'barra', nome: 'Barra fixa', tipoM: 'Dinâmico', tipoF: 'Estático', indiceM: 'Mín. 6 repetições válidas', indiceF: 'Mín. 30 segundos sustentado', placeholderM: 'Ex.: 6 reps', placeholderF: 'Ex.: 32 s', regras: 'Pegada pronada ou supinada (largura dos ombros). Queixo acima da barra sem apoiar; extensão total dos cotovelos (masc.). Proibido impulso, pedalada, chute ou luva.' },
      { id: 'c50', nome: 'Corrida de 50 metros', tipoM: 'Velocidade', tipoF: 'Velocidade', indiceM: 'Máx. 10 segundos', indiceF: 'Máx. 12 segundos', placeholderM: 'Ex.: 9,6 s', placeholderF: 'Ex.: 11,4 s', regras: 'Largada atrás da linha ao comando "PREPARAR...JÁ!". Cronômetro para quando o tórax cruza a chegada. Queima de largada conta como tentativa.' },
      { id: 'c12', nome: 'Corrida de 12 minutos', tipoM: 'Resistência', tipoF: 'Resistência', indiceM: 'Mín. 2.400 metros', indiceF: 'Mín. 2.200 metros', placeholderM: 'Ex.: 2.450 m', placeholderF: 'Ex.: 2.220 m', regras: 'Pode alternar corrida e caminhada dentro do percurso. Ao soar o apito final, interrompa o deslocamento progressivo (pode caminhar apenas lateralmente).' },
      { id: 'natacao', nome: 'Natação — 25 metros', tipoM: 'Estilo livre', tipoF: 'Estilo livre', indiceM: 'Máx. 2 min', indiceF: 'Máx. 2 min 20 s', placeholderM: 'Ex.: 1:42', placeholderF: 'Ex.: 2:05', regras: 'Largada dentro d\'água junto à borda. Obrigatório sunga/maiô, touca e chinelo. Permite 1 saída em falso (a 2ª desclassifica).' }
    ],
    checklist: [
      { id: 'atestado', texto: 'Atestado médico específico (Anexo VI) emitido há até 30 dias com palavra "apto" (se digital: impresso + certificação/código).' },
      { id: 'doc', texto: 'Documento oficial de identidade original com foto (não serve cópia).' },
      { id: 'roupa', texto: 'Roupa esportiva e calçado adequado para corrida/barra.' },
      { id: 'nat-kit', texto: 'Kit natação: sunga ou maiô, touca e chinelo de dedo.' },
      { id: 'chegada', texto: 'Planejar chegada com antecedência mínima de 30 minutos.' },
      { id: 'sem-eletronicos', texto: 'Ir sem smartwatch, fones, monitor cardíaco ou acessórios proibidos.' },
      { id: 'toxicologico', texto: 'Preparar exames da Inspeção de Saúde (validade 60 dias) e toxicológico (janela mín. 60 dias, cabelos/pelos).' }
    ]
  },
  fontes: ['https://www.idib.org.br/', 'https://www.angra.rj.gov.br/'] }
];
for (const E of L) {
  const s = E.blocos.flatMap(b => b.disciplinas).reduce((a, x) => a + x.questoes, 0);
  if (s !== E.totalQuestoes) throw new Error(E.id + ': soma ' + s + ' ≠ ' + E.totalQuestoes);
  E.estilo = E.formato === CE ? ['Itens para julgar Certo ou Errado; cada erro anula um acerto.', 'Atenção a trocas de conceito, números alterados e palavras absolutas.'] : ['Cinco alternativas, uma correta; erro não desconta.', 'Casos curtos seguidos de comando objetivo; distratores com prazo, autoridade ou conceito trocado.'];
  fs.writeFileSync(path.join(dir, E.id + '-estrutura.json'), JSON.stringify(E, null, 1) + '\n');
  console.log(E.id, s, 'questões');
}
