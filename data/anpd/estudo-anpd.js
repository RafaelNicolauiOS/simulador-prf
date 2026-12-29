/* Material de estudo — ANPD 2026 (Cargo 1: Dados e Regulação) */
window.ESTUDO = window.ESTUDO || {};
Object.assign(window.ESTUDO, {
  'Proteção de Dados e Plataformas|1.1 LGPD: princípios, conceitos e bases legais': {
    resumo: 'A LGPD (Lei nº 13.709/2018) disciplina o tratamento de dados pessoais no Brasil e até fora dele (extraterritorialidade). Baseia-se em 10 princípios, distingue dados comuns de sensíveis e estabelece bases legais sem hierarquia entre si.',
    pontos: [
      'Extraterritorialidade (art. 3º): aplica-se quando a operação é no Brasil, visa ofertar bens/serviços a pessoas no Brasil ou os dados foram coletados no país.',
      'Exceções (art. 4º): fins particulares e NÃO econômicos, jornalístico, artístico, acadêmico, segurança pública/defesa.',
      'Anonimização relativa (art. 12): dado anonimizado sai da LGPD salvo reversibilidade com meios próprios ou esforços razoáveis.',
      '10 bases legais comuns (art. 7º) × 8 bases sensíveis (art. 11) — legítimo interesse NÃO vale para dado sensível.',
      'Consentimento (art. 8º): ônus da prova é do controlador; revogação não retroage (efeito ex nunc).'
    ],
    macetes: [
      'FLANQ-LTSPR: Finalidade, Livre acesso, Adequação, Necessidade, Qualidade, Transparência, Segurança, Prevenção, Não discriminação, Responsabilização.',
      'Sensível não aceita “LI” (Legítimo Interesse) nem “PC” (Proteção ao Crédito).'
    ],
    dicas: [
      'O Cebraspe cobra literalidade dos arts. 3º, 4º, 5º, 6º, 7º, 8º, 11 e 12.',
      'Sempre separe dado anonimizado (fora da LGPD) de pseudonimizado (continua sendo dado pessoal).'
    ],
    pegadinhas: [
      'Omitir a palavra “não” em “fins exclusivamente particulares e não econômicos”.',
      'Afirmar que o consentimento é hierarquicamente superior às outras bases legais.'
    ]
  },
  'Proteção de Dados e Plataformas|1.2 LGPD: direitos dos titulares, agentes e sanções': {
    resumo: 'A LGPD assegura direitos efetivos ao titular (acesso, correção, portabilidade, revisão automatizada), define papéis de controlador, operador e encarregado (DPO) e prevê sanções administrativas gradativas aplicadas pela ANPD após ampla defesa.',
    pontos: [
      'Acesso/confirmação (art. 19): simplificado imediatamente; completo em até 15 dias.',
      'Decisões automatizadas (art. 20): direito à revisão; recusa por segredo comercial pode gerar auditoria da ANPD.',
      'Portabilidade (art. 18, V): exclui dados anonimizados e ressalva segredos comercial e industrial.',
      'Operador (art. 42, § 1º): responde solidariamente se descumprir a lei ou ignorar instruções lícitas do controlador.',
      'Multa simples (art. 52, II): até 2% do faturamento no Brasil, teto de R$ 50 milhões por infração (NÃO se aplica ao Poder Público).'
    ],
    macetes: [
      'Prazo do art. 19: “Simples = Agora; Completo = 15 dias”.',
      'Sanções ao Poder Público: “Tudo, menos multa” (sem multa simples nem diária).'
    ],
    dicas: [
      'Atenção ao RIPD (art. 38): descrição dos dados, metodologia/segurança e medidas de mitigação de risco.',
      'Notificação de incidente (art. 48): exigida apenas quando houver risco ou dano relevante.'
    ],
    pegadinhas: [
      'Trocar o teto da multa de 2% / R$ 50 milhões por percentuais do GDPR (4%).',
      'Dizer que a ANPD pode multar sumariamente sem processo administrativo ou ampla defesa.'
    ]
  },
  'Proteção de Dados e Plataformas|1.3 ECA Digital, proteção infantojuvenil e Marco Civil': {
    resumo: 'O ecossistema de proteção digital integra o art. 14 da LGPD, o Estatuto Digital da Criança e do Adolescente (ECA Digital) e o Marco Civil da Internet (Lei nº 12.965/2014), impondo deveres de minimização, segurança e configurações protetivas às plataformas.',
    pontos: [
      'Art. 14 da LGPD: melhor interesse; criança exige consentimento específico e em destaque de pelo menos um dos pais/responsável.',
      'Exceção (art. 14, § 3º): contato com pais/proteção, uso único, sem armazenamento e sem repasse a terceiros.',
      'Proibição (art. 14, § 4º): jogos/apps não podem exigir dados além dos estritamente necessários.',
      'Marco Civil (arts. 13–15): provedor de conexão guarda conexão por 1 ano (proibido guardar aplicação); provedor de aplicações guarda acesso por 6 meses.',
      'Privacy by default: configurações iniciais mais protetivas por padrão, sem exigir ação ativa do usuário.'
    ],
    macetes: [
      'Marco Civil: “Conexão = 1 ano; Aplicação = 6 meses” (C vem antes → prazo maior).',
      'Coleta infantil excepcional: “1 vez, 0 estoque, 0 repasse”.'
    ],
    dicas: [
      'Neutralidade de rede (art. 9º) admite exceções técnicas e priorização de serviços de emergência.',
      'Verificação etária nunca autoriza reuso secundário de biometria para publicidade.'
    ],
    pegadinhas: [
      'Inverter provedor de conexão × provedor de aplicações na guarda de registros.',
      'Exigir consentimento de AMBOS os pais quando a lei diz “pelo menos um”.'
    ]
  },
  'Proteção de Dados e Plataformas|1.4 LGPD: Poder Público, transferência internacional e ANPD': {
    resumo: 'Abrange o regime do Poder Público (arts. 23–30), transferência internacional (arts. 33–36 e Res. CD/ANPD nº 19/2024), estrutura autárquica da ANPD (Lei nº 14.460/2022) e regulamentos da ANPD sobre pequeno porte (Res. 2/2022), dosimetria (Res. 4/2023) e incidentes (Res. 15/2024).',
    pontos: [
      'Poder Público (arts. 23 e 26): finalidade pública + transparência ativa; regra geral VEDA transferir dados a entidades privadas (salvo exceções legais/descentralização/dados públicos).',
      'Estatais concorrenciais (art. 24): seguem o regime privado (sujeitas a multas); estatais de políticas públicas seguem o regime público.',
      'Transferência internacional (art. 33): adequação, cláusulas-padrão, cláusulas específicas, normas corporativas globais, selos ou hipóteses legais.',
      'ANPD (Lei 14.460/2022): autarquia de natureza especial; Conselho Diretor (5 diretores, mandato 4 anos, decisório) × CNPD (23 membros, consultivo).',
      'Res. 15/2024 (incidentes): prazo geral de 3 dias úteis à ANPD e titulares (dobro para pequeno porte); Res. 2/2022 exclui quem faz tratamento de ALTO RISCO.'
    ],
    macetes: [
      'Conselho Diretor = 5 (Decide); CNPD = 23 (Consulta).',
      'Incidente ANPD (Res. 15/2024): “3 dias úteis regra geral; 6 para pequeno porte”.'
    ],
    dicas: [
      'Na Res. CD/ANPD nº 4/2023 (dosimetria), boas práticas prévias comprovadas funcionam como atenuante.',
      'Art. 16 da LGPD permite conservar dados após o término do tratamento para cumprir obrigação legal ou regulatória.'
    ],
    pegadinhas: [
      'Dizer que a ANPD ainda é órgão da Presidência da República (texto revogado pela Lei 14.460/2022).',
      'Afirmar que pequeno porte com tratamento de ALTO RISCO continua dispensado de indicar encarregado.'
    ]
  },
  'Proteção de Dados e Plataformas|1.5 Governança em privacidade, boas práticas e plataformas digitais': {
    resumo: 'Trata de programas de governança (art. 50), ROPA (art. 37), segurança e Privacy by Design (arts. 46–47), regulação do encarregado (Res. CD/ANPD nº 18/2024), teste de legítimo interesse (art. 10), cookies, dark patterns e raspagem de dados públicos.',
    pontos: [
      'ROPA (art. 37): controlador E operador devem manter registro das operações, especialmente sob legítimo interesse.',
      'Encarregado (Res. 18/2024): pode ser pessoa natural ou jurídica (interna ou externa), sem conflito de interesses e sem responsabilidade pessoal perante a ANPD.',
      'Legítimo interesse (art. 10): exige situação concreta, teste de balanceamento (expectativas do titular), minimização e transparência/opt-out.',
      'Cookies e Dark Patterns: consentimento não se presume por rolagem ou caixas pré-marcadas; rejeitar cookies não essenciais deve ser fácil.',
      'Dados manifestamente públicos (art. 7º, §§ 3º, 4º e 7º): dispensam consentimento inicial, mas continuam protegidos pelos princípios e direitos da LGPD.'
    ],
    macetes: [
      'Teste LIA em 3 passos: Finalidade concreta → Necessidade mínima → Balanceamento + Salvaguardas.',
      'ROPA = Controlador + Operador (os dois registram!).'
    ],
    dicas: [
      'Controladores conjuntos diretamente envolvidos no dano respondem solidariamente (art. 42, § 1º, II).',
      'O dever de segurança da informação subsiste mesmo após o término do tratamento (art. 47).'
    ],
    pegadinhas: [
      'Dizer que dado tornado público pelo titular em rede social sai do escopo da LGPD para qualquer scraping comercial.',
      'Proibir pessoa jurídica externa (DPO as a Service) na função de encarregado.'
    ]
  },
  'Regulação e Agências Reguladoras|2.1 Lei 13.848/2019 e agências reguladoras': {
    resumo: 'A Lei Geral das Agências Reguladoras (Lei nº 13.848/2019) disciplina gestão, autonomia, processo decisório colegiado, transparência, controle social e articulação interinstitucional das autarquias em regime especial.',
    pontos: [
      'Natureza jurídica (art. 3º): autarquia em regime especial, sem subordinação hierárquica, com autonomia funcional, decisória, administrativa e financeira.',
      'Dirigentes: mandato fixo, sabatina do Senado e quarentena de 6 meses após o mandato (com remuneração compensatória).',
      'Consulta pública (art. 9º): prévia à decisão colegiada, prazo mínimo de 45 dias (salvo urgência motivada).',
      'Agenda Regulatória (art. 21): planeja temas prioritários alinhados ao plano estratégico.',
      'Controle externo (art. 14): Congresso Nacional com auxílio do TCU; articulação com Cade (arts. 25–28).'
    ],
    macetes: [
      '3 pilares da independência: “MSQ” — Mandato fixo, Sabatina e Quarentena.',
      'Tomada de subsídios = diagnóstico (antes da minuta); Consulta pública = minuta pronta (45 dias).'
    ],
    dicas: [
      'Colegiado decide de forma pública com atas e gravações — jamais monocraticamente para normas gerais.',
      'Poder normativo é técnico e infralegal: não cria crimes nem sanções fora da lei.'
    ],
    pegadinhas: [
      'Chamar dirigente de agência de cargo “ad nutum” (livre exoneração).',
      'Dizer que autonomia impede controle externo pelo TCU/Congresso.'
    ]
  },
  'Regulação e Agências Reguladoras|2.2 AIR (Decreto 10.411/2020), ARR e instrumentos regulatórios': {
    resumo: 'O Decreto nº 10.411/2020 consolida a Análise de Impacto Regulatório (AIR ex-ante) e a Avaliação de Resultado Regulatório (ARR ex-post). Instrumentos modernos incluem regulação responsiva, fiscalização baseada em riscos e sandbox regulatório.',
    pontos: [
      'AIR (ex-ante): compara alternativas baseadas em evidências, incluindo sempre a alternativa de não ação (status quo).',
      'Dispensa de AIR (art. 4º): urgência, baixo impacto, norma hierarquicamente vinculada, revogação de obsoletas — sempre motivada.',
      'Não vinculante (art. 15): colegiado pode divergir da AIR mediante motivação explícita.',
      'ARR (ex-post): verifica efeitos reais após a vigência (até 3 anos quando a AIR foi dispensada por urgência).',
      'Instrumentos: comando e controle, incentivos econômicos, corregulação, regulação responsiva (pirâmide de Ayres & Braithwaite) e sandbox regulatório.'
    ],
    macetes: [
      'AIR = Antes (ex-ante); ARR = Resultado (ex-post).',
      'Pirâmide responsiva: base educativa/persuasiva → topo sancionatório (suspensão/cassação).'
    ],
    dicas: [
      'O Decreto 10.411 aceita múltiplas metodologias (multicritério, custo-benefício, custo-efetividade, risco).',
      'Fiscalização baseada em riscos = priorizar por probabilidade × magnitude do dano.'
    ],
    pegadinhas: [
      'Afirmar que o relatório de AIR é juridicamente vinculante para o colegiado.',
      'Dizer que a única metodologia aceita na AIR é análise custo-benefício monetizada.'
    ]
  },
  'Economia|3.1 Microeconomia, estruturas e falhas de mercado': {
    resumo: 'A microeconomia fundamenta a intervenção regulatória ao explicar como estruturas de mercado e falhas de mercado (externalidades, bens públicos, assimetria de informação e poder de mercado) afastam o equilíbrio competitivo da eficiência social.',
    pontos: [
      'Externalidade negativa: CMS > CMP → mercado produz acima do ótimo social (ex.: vazamento de dados).',
      'Bens públicos puros: não rivais e não excludentes (sujeitos ao problema do carona / free rider).',
      'Dados digitais: economicamente não rivais (múltiplo uso simultâneo a custo marginal ~0).',
      'Assimetria de informação: seleção adversa (ex-ante, informação oculta) × risco moral (ex-post, ação oculta).',
      'Teorema de Coase: solução privada só funciona com direitos bem definidos e baixos custos de transação.'
    ],
    macetes: [
      'SA = Antes (Seleção Adversa = ex-Ante); RM = Depois (Risco Moral = ex-Post).',
      'Inelástica: P e Receita Total vão na mesma direção; Elástica: em direções opostas.'
    ],
    dicas: [
      'Em monopólio: P > RMg = CMg → menor quantidade, maior preço e peso morto.',
      'Equilíbrio de Nash não garante ótimo de Pareto (ex.: dilema dos prisioneiros).'
    ],
    pegadinhas: [
      'Inverter seleção adversa com risco moral.',
      'Classificar dados digitais como bens puramente rivais.'
    ]
  },
  'Economia|3.2 Economia da regulação e economia digital': {
    resumo: 'A economia da regulação e digital explica plataformas de dois lados, efeitos de rede, lock-in, captura regulatória, assimetria principal-agente e a escolha entre taxa de retorno e teto de preços (price-cap).',
    pontos: [
      'Mercados de dois lados: plataforma conecta grupos distintos com efeitos de rede indiretos/cruzados (preço zero de um lado).',
      'Efeitos de rede diretos (mesmo lado) × indiretos (lados cruzados) podem gerar winner-takes-all.',
      'Custos de troca altos e baixa portabilidade aumentam lock-in e reduzem contestabilidade; multi-homing reduz poder de mercado.',
      'Price-cap (RPI-X): forte incentivo à eficiência de custos; taxa de retorno: tende a sobreinvestimento (Averch-Johnson).',
      'Captura regulatória (Stigler) e paradoxo da privacidade (vieses comportamentais e fadiga de consentimento).'
    ],
    macetes: [
      'Price-cap = “teto incentiva cortar custo”; Taxa de retorno = “repassa custo”.',
      'Multi-homing = usa vários apps ao mesmo tempo (bom para concorrência).'
    ],
    dicas: [
      'No modelo principal-agente, a assimetria informacional sempre favorece o regulado (agente).',
      'Custos fixos de compliance pesam mais em pequenas empresas — base para tratamento diferenciado na LGPD.'
    ],
    pegadinhas: [
      'Dizer que altos custos de troca aumentam a contestabilidade do mercado.',
      'Afirmar que taxa de retorno incentiva mais eficiência de custos do que price-cap.'
    ]
  },
  'Ciência de Dados, ML e IA|4.1 Machine Learning, validação, métricas e governança de IA': {
    resumo: 'Abrange aprendizado supervisionado e não supervisionado, prevenção de overfitting e data leakage, escolha correta de métricas em classes desbalanceadas, RAG/LLMs e governança algorítmica (explicabilidade, fairness e privacidade diferencial).',
    pontos: [
      'Bases desbalanceadas: acurácia engana; priorize precisão, recall, F1-score ou PR-AUC.',
      'Overfitting: erro baixo no treino e alto no teste (alta variância). Underfitting: erro alto em ambos (alto viés).',
      'Regularização: L1 (Lasso) zera coeficientes/seleciona variáveis; L2 (Ridge) apenas encolhe.',
      'Data leakage: fit de scalers/imputadores apenas no treino; séries temporais exigem split temporal (sem embaralhar).',
      'Governança: SHAP/LIME para explicabilidade; remover variável protegida não elimina proxies; privacidade diferencial tem trade-off privacidade × acurácia (ε).'
    ],
    macetes: [
      'L1 = Lasso = “Limpa” coeficientes; L2 = Ridge = “Reduz” suavemente.',
      'Menor ε na privacidade diferencial = Mais ruído, Mais privacidade.'
    ],
    dicas: [
      'K-Means é não supervisionado (clusterização sem rótulos).',
      'RAG reduz alucinações ao injetar contexto externo recuperado antes da geração.'
    ],
    pegadinhas: [
      'Inverter overfitting com underfitting.',
      'Usar k-fold aleatório embaralhado em séries temporais.'
    ]
  },
  'Ciência de Dados, ML e IA|4.2 Ciência de dados, SQL, arquitetura e Python 3': {
    resumo: 'Cobre ciclo CRISP-DM, bancos relacionais (ACID, SQL), arquiteturas analíticas (DW, Data Lake, Lakehouse), modelagem dimensional (star schema), governança de dados e manipulação tabular em Python 3 com Pandas.',
    pontos: [
      'CRISP-DM (6 fases iterativas): entendimento do negócio → dados → preparação → modelagem → avaliação → implantação.',
      'SQL: WHERE filtra linhas antes do GROUP BY; HAVING filtra resultados agregados depois.',
      'ACID: Atomicidade, Consistência, Isolamento e Durabilidade.',
      'DW (schema-on-write, estruturado) × Data Lake (schema-on-read, bruto) × Star Schema (fato = métricas, dimensão = contexto).',
      'Python/Pandas: list (mutável) × tuple (imutável); loc (rótulo) × iloc (posição inteira); dropna só é neutro sob MCAR.'
    ],
    macetes: [
      'iloc → “i” de integer (posição numérica).',
      'WHERE = linhas; HAVING = grupos (agregações).'
    ],
    dicas: [
      'LEFT JOIN preserva todas as linhas da tabela à esquerda preenchendo ausentes com NULL.',
      'Linhagem de dados (lineage) é vital para auditoria e direitos do titular na LGPD.'
    ],
    pegadinhas: [
      'Inverter tabela fato e tabela dimensão no esquema estrela.',
      'Dizer que a letra I de ACID significa “Interoperabilidade”.'
    ]
  }
});
