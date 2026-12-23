# 06 — ANPD 2026: Cargo 1 (Dados e Regulação) — Guia Completo de Matérias

## 1. Ficha Técnica do Concurso
- **Órgão:** ANPD (Agência Nacional de Proteção de Dados) — 1º concurso da história.
- **Edital:** Edital nº 1 – ANPD, de 18/12/2026 (publicado em 21/12/2026).
- **Cargo:** Especialista em Regulação de Proteção de Dados — **Cargo 1: Dados e Regulação**.
- **Requisito:** Diploma de nível superior em **qualquer área** (aceita Tecnólogo em ADS reconhecido pelo MEC).
- **Banca:** **Cebraspe** (Certo ou Errado; **cada erro anula um acerto**).
- **Vagas:** **10 imediatas** + cadastro de reserva (concurso total: 50 imediatas / até 286 aprovados).
- **Remuneração inicial:** **R$ 17.726,42** (40h/semana) · Lotação: **Brasília/DF**.
- **Inscrições:** **28/12/2026 (10h) a 25/01/2027 (18h)** · Taxa: **R$ 160,00**.
- **Prova (Objetiva + Discursiva):** **18/04/2027** (tarde, **5 horas**, nas 27 capitais).
- **Etapas:** (1) Objetiva + Discursiva → (2) Avaliação de Títulos *(MBA conta como especialização se previsto no edital)* → (3) Curso de Formação (120h-aula em Brasília/DF + EAD).

### Notas Mínimas Eliminatórias
| Prova | Itens / Valor | Mínimo Eliminatório |
| :--- | :---: | :---: |
| **P1 — Conhecimentos Básicos** | 50 itens (C/E) | **10,00 pts** |
| **P2 — Conhecimentos Específicos** | 70 itens (C/E) | **21,00 pts** |
| **Conjunto P1 + P2** | **120 itens** | **36,00 pts** |
| **Discursiva** (Redação + Situação-problema, até 20 linhas cada) | 40,00 pts (20 + 20) | **20,00 pts** (global) |

> **Atenção:** a prova objetiva de **Dados e Regulação** repete exatamente a régua de corte da ABIN (`50 + 70 = 120`, mínimos `10 / 21 / 36`).

---

## 2. Diagnóstico Estratégico para o Perfil do Rafael
- **Vantagem competitiva real (já domina na prática):**
  - **Python, automação e análise de dados** (CLIs em Python, pipelines estruturados, 942 casos de paridade).
  - **Machine Learning, IA Generativa e Governança** (certificação CPMAI/PMI, RAG, evals, guardrails, compliance codificado, logs sem dados pessoais).
  - **Bancos de dados / SQL / Arquitetura** (PostgreSQL, Flyway, APIs, Kafka, Clean Architecture).
  - **Cultura regulatória** (Pix Automático entregue dentro do prazo do Banco Central, projeto *Lastro* com 25 controles do Bacen).
- **Foco principal de estudo (onde mora o risco de eliminação):**
  - **Economia** (Microeconomia, falhas de mercado, economia da regulação, mercados de dois lados).
  - **Estatística formal / Inferência** (testes de hipóteses, ANOVA, intervalos de confiança, causalidade vs. correlação, quase-experimentos).
  - **Legislação seca e Direito Administrativo** (LGPD letra da lei, ECA Digital, Marco Civil, AIR / Lei das Agências Reguladoras).
  - **Treino de escrita discursiva no padrão Cebraspe** (textos curtos, diretos, de até **20 linhas**).

---

## 3. Exploração Completa — P1: Conhecimentos Básicos (50 itens)

### 3.1 Língua Portuguesa
- **O que estudar:** Compreensão e interpretação de textos; tipologia e gêneros; ortografia e acentuação; coesão e coerência; emprego de tempos e modos verbais; morfossintaxe (classes, funções sintáticas, período composto); pontuação; concordância verbal e nominal; regência e crase; colocação pronominal; **reescrita de frases** (preservação de sentido e correção gramatical); redação oficial (Manual da Presidência).
- **Como o Cebraspe cobra:** reescrita com troca sutil de conectivo (*embora* × *contudo*, *visto que* × *conquanto*), mudança de pontuação que altera sentido (oração explicativa × restritiva), referente pronominal ambíguo.
- **No seu simulador:** **294 itens** prontos em `PRF` (`index.html`) e `PF` (`pf.html`).

### 3.2 Ética Pública e Responsabilidade Profissional
- **O que estudar:** Ética e moral; ética na função pública; princípios constitucionais da Administração; **Decreto nº 1.171/1994** (Código de Ética Profissional do Servidor Público Civil Federal — deveres, vedações e Comissão de Ética); **Decreto nº 6.029/2007** (Sistema de Gestão da Ética); Lei nº 8.112/1990 (regime disciplinar, deveres, proibições, penalidades); Lei de Improbidade Administrativa (**Lei nº 8.429/1992**, alterada pela Lei 14.230/2021 — exigência de **dolo**); Lei de Conflito de Interesses (**Lei nº 12.813/2013** — essencial em agência reguladora!).
- **Pegadinhas:** trocar pena de censura por advertência; dizer que a Comissão de Ética aplica demissão/suspensão (ela só aplica **censura**); confundir ato culposo em improbidade (não existe mais após 2021).
- **No seu simulador:** **110 itens** prontos em `PRF` (`Ética e Cidadania`).

### 3.3 Noções de Regulação e Agências Reguladoras
- **O que estudar:** Conceito e natureza jurídica das agências reguladoras (autarquias em regime especial); autonomia administrativa, financeira, decisória e técnica; **Lei nº 13.848/2019** (Lei Geral das Agências Reguladoras — gestão, organização, processo decisório, controle social); mandato fixo dos dirigentes, sabatina, quarentena; **Análise de Impacto Regulatório (AIR — Decreto nº 10.411/2020)**; Avaliação de Resultado Regulatório (ARR / *ex-post*); Agenda Regulatória; consulta pública, audiência pública e tomada de subsídios; articulação com órgãos de defesa da concorrência (Cade) e consumidor (Senacon).
- **Pegadinhas:** dizer que dirigente de agência pode ser demitido *ad nutum*; afirmar que a AIR é sempre facultativa ou dispensa consulta social; confundir poder normativo técnico com competência legislativa primária.

### 3.4 Noções de Direito Administrativo
- **O que estudar:** Princípios expressos (LIMPE) e implícitos (razoabilidade, proporcionalidade, segurança jurídica, autotutela); organização administrativa (direta e indireta, desconcentração × descentralização); atos administrativos (requisitos, atributos, espécies, revogação × anulação, convalidação); poderes administrativos (vinculado, discricionário, hierárquico, disciplinar, regulamentar, **poder de polícia**); agentes públicos; processo administrativo federal (**Lei nº 9.784/1999**); controle da Administração; responsabilidade civil do Estado (art. 37, § 6º — objetiva / risco administrativo); Lei de Acesso à Informação (**Lei nº 12.527/2011**); licitações e contratos (**Lei nº 14.133/2021**, noções).
- **Pegadinhas:** revogação de ato vinculado (não cabe); anulação pelo Judiciário com mérito administrativo; responsabilidade subjetiva do Estado por ação comissiva (errado — é objetiva).
- **No seu simulador:** **290 itens** em `PRF` / **250 itens** em `PF`.

### 3.5 Noções de Proteção de Dados Pessoais, ECA Digital e Plataformas Digitais *(Núcleo de Ouro da Prova!)*
- **LGPD (Lei nº 13.709/2018) em profundidade:**
  - Fundamentos (art. 2º), abrangência e exceções (art. 4º — fins particulares não econômicos, jornalístico, artístico, acadêmico, segurança pública/defesa).
  - Definições: dado pessoal, **dado pessoal sensível** (art. 5º, II), dado anonimizado (relatividade da anonimização — art. 12), banco de dados, titular, controlador, operador, **encarregado (DPO)**, agentes de tratamento, uso compartilhado, transferência internacional.
  - Princípios (art. 6º): finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização e prestação de contas (*accountability*).
  - **10 bases legais** (art. 7º) × **8 bases legais de dados sensíveis** (art. 11) — **armadilha clássica:** *legítimo interesse* **não** autoriza tratamento de dado pessoal sensível!
  - Direitos dos titulares (art. 18) e prazos de resposta; revisão de decisões automatizadas (art. 20).
  - Tratamento pelo Poder Público (arts. 23–30); transferência internacional (arts. 33–36); segurança, sigilo, **incidente de segurança** e notificação (arts. 46–49); Relatório de Impacto (**RIPD**).
  - **Sanções administrativas** (art. 52): advertência, multa simples (até 2% do faturamento, limitada a R$ 50 milhões por infração), multa diária, publicização, bloqueio, eliminação, suspensão parcial/total, proibição. **Atenção:** sanções só são aplicáveis após processo administrativo com ampla defesa; diferenciar competência da ANPD.
  - **Competências e estrutura da ANPD** (arts. 55-A e seguintes, transformação em autarquia de natureza especial).
- **ECA Digital e Proteção de Crianças e Adolescentes no Ambiente Digital:**
  - Art. 14 da LGPD (melhor interesse da criança e do adolescente, consentimento específico e em destaque de pelo menos um dos pais/responsável para crianças; exceção de coleta única para contato/proteção).
  - Obrigações das plataformas digitais voltadas à proteção infantojuvenil: verificação etária, configurações mais protetivas por padrão (*privacy by default*), restrição a perfilamento/publicidade comportamental, transparência, mecanismos de denúncia e remoção célere, prevenção de riscos sistêmicos.
- **Marco Civil da Internet (Lei nº 12.965/2014) e obrigações de plataformas:**
  - Princípios (neutralidade de rede, privacidade, liberdade de expressão); guarda de registros de conexão (**1 ano**) × registros de aplicação (**6 meses**); responsabilidade civil de provedores por conteúdo de terceiros (art. 19 e debates atuais de responsabilidade/dever de cuidado); requisição judicial para acesso a dados cadastrais/conteúdo.

---

## 4. Exploração Completa — P2: Conhecimentos Específicos (70 itens)

### 4.1 Estatística, Programação e Análise de Dados
- **Exploração e Descrição:** escalas de medida (nominal, ordinal, intervalar, razão); distribuições de frequências; medidas de posição (média, mediana, moda, quartis/percentis); medidas de dispersão (amplitude, variância, desvio-padrão, coeficiente de variação, IQR); assimetria e curtose; visualização adequada por tipo de dado (boxplot, histograma, dispersão, barras, séries temporais); detecção de *outliers*, dados ausentes (*missing*), vieses amostrais e limitações da fonte.
- **Probabilidade e Inferência:** probabilidade condicional e Teorema de Bayes; variáveis aleatórias discretas (Bernoulli, Binomial, Poisson) e contínuas (Uniforme, Normal, *t*-Student, Qui-quadrado, *F*); Teorema Central do Limite; amostragem probabilística (aleatória simples, estratificada, por conglomerados, sistemática) × não probabilística; estimação pontual e **intervalos de confiança**; **testes de hipóteses** ($H_0$, $H_1$, erro Tipo I = $\alpha$, erro Tipo II = $\beta$, poder do teste = $1-\beta$, **valor-p**, testes *z*, *t*, qui-quadrado, não paramétricos); diferença entre **significância estatística** e **relevância prática**.
- **Relações entre Variáveis e Causalidade:** covariância e correlação (Pearson × Spearman); regressão linear simples e múltipla (OLS, premissas de Gauss-Markov, $R^2$ e $R^2$ ajustado, multicolinearidade, heterocedasticidade, autocorrelação); regressão logística; **ANOVA** (variância entre grupos × dentro de grupos); **causalidade × correlação**; variáveis de confusão (*confounders*), viés de seleção, causalidade reversa; **delineamentos quase-experimentais**: Diferenças em Diferenças (*DiD*), Regressão Descontínua (*RDD*), Pareamento (*Matching* / *Propensity Score*), Variáveis Instrumentais (*IV*).
- **Programação e Manipulação de Dados (Python 3):** estruturas nativas (listas, tuplas, dicionários, conjuntos, *comprehensions*), funções e tratamento de erros; **Pandas / NumPy** (`read_csv`, `loc`/`iloc`, `groupby`, `merge`/`join`, `pivot_table`, tratamento de `NaN`, tipos `datetime`, agregações, normalização); manipulação de JSON/XML/APIs (dados semiestruturados); automação de rotinas analíticas e preparação de bases para modelagem.
- **No seu simulador:** **504 itens** de Estatística + **520 itens** de RLM prontos em `PF` (`pf.html`).

### 4.2 Aprendizado de Máquina e Inteligência Artificial (ML & IA)
- **Aprendizado Supervisionado:** regressão × classificação; algoritmos clássicos (Regressão Linear/Logística, KNN, Árvores de Decisão, Random Forest, Gradient Boosting/XGBoost, SVM, Naive Bayes); engenharia de atributos (*feature engineering*), *encoding* de variáveis categóricas, escalonamento.
- **Aprendizado Não Supervisionado:** clusterização (*K-Means*, hierárquico, DBSCAN), redução de dimensionalidade (PCA), detecção de anomalias e regras de associação.
- **Validação e Métricas:** divisão treino/validação/teste, validação cruzada (*k-fold*, estratificada); viés × variância (*underfitting* × *overfitting*); regularização (L1 Lasso / L2 Ridge); matriz de confusão; **acurácia, precisão, *recall* (sensibilidade), especificidade, F1-score, curva ROC/AUC e PR-AUC** (saber escolher a métrica certa em bases desbalanceadas — tema clássico do Cebraspe!); RMSE, MAE, MAPE, $R^2$.
- **Redes Neurais, PLN e IA Generativa:** perceptron, backpropagation, ativação, dropout; embeddings, tokenização, Transformers e atenção; LLMs, **RAG**, *prompt engineering*, alucinações, *grounding*, *evals*.
- **Ética, Viés e Governança de IA (ponte direta com a ANPD!):** explicabilidade e interpretabilidade (SHAP, LIME), viés algorítmico e equidade (*fairness*), privacidade diferencial, anonimização e reidentificação, auditoria de sistemas automatizados (conexão com art. 20 da LGPD).

### 4.3 Ciência de Dados
- **Bancos de Dados e SQL:** modelagem relacional (MER, normalização 1FN–3FN, chaves primárias e estrangeiras), propriedades **ACID**; SQL (`SELECT`, `JOIN`s, `GROUP BY`/`HAVING`, subconsultas, *CTEs*, *window functions*, índices); bancos NoSQL (documento, chave-valor, colunar, grafo) e quando usar cada um.
- **Arquiteturas e Engenharia de Dados:** OLTP × OLAP; Data Warehouse (modelagem dimensional — esquema estrela e floco de neve, tabelas fato e dimensão); Data Lake e **Data Lakehouse**; ETL × ELT; qualidade de dados (completude, acurácia, consistência, atualidade, unicidade); catálogo e linhagem de dados.
- **Metodologia e Governança:** **CRISP-DM** (entendimento do negócio, entendimento dos dados, preparação, modelagem, avaliação, implantação); conceitos de Big Data (5 Vs); BI e indicadores de desempenho (KPIs); governança de dados (DAMA-DMBOK — papéis, *data steward*, *data owner*, classificação, ciclo de vida e descarte).
- **No seu simulador:** **215 itens** de Informática/Dados/Nuvem em `PRF`/`PF` como base complementar.

### 4.4 Economia
- **Microeconomia:** oferta, demanda e equilíbrio de mercado; elasticidade (preço, cruzada, renda); teoria do consumidor (utilidade, restrição orçamentária, efeito renda e substituição) e teoria da firma (custos fixos, variáveis, marginais, economias de escala e escopo).
- **Estruturas de Mercado:** concorrência perfeita (preço = CMg), monopólio (peso morto, discriminação de preços 1º/2º/3º graus), oligopólio (Cournot, Bertrand, Stackelberg, cartel/teoria dos jogos — equilíbrio de Nash, dilema do prisioneiro) e concorrência monopolística.
- **Falhas de Mercado:** **externalidades** (positivas e negativas; imposto pigouviano × Teorema de Coase), **bens públicos** (não rivalidade e não exclusividade; problema do carona/*free rider*), **assimetria de informação** (**seleção adversa** *ex-ante* e **risco moral** *ex-post*; sinalização e *screening*), poder de mercado e monopólio natural.
- **Economia da Regulação:** justificativas econômicas para regular; captura regulatória (Stigler); teoria do agente-principal; regulação por taxa de retorno × ***price-cap*** (teto de preços) × *yardstick competition*; custos de conformidade (*compliance*) vs. benefícios sociais.
- **Economia Digital *(aposta altíssima para a ANPD)*:** **mercados de dois lados (*two-sided markets*)**; **efeitos de rede** diretos e indiretos; custos de troca (*switching costs*) e *lock-in*; *multi-homing* × *single-homing*; dados como ativo econômico (não rival, retornos crescentes de escala/escopo em modelos de IA); paradoxo da privacidade; concorrência e *gatekeepers* digitais.

### 4.5 Regulação
- **Estado Regulador e Governança:** regulação estatal × autorregulação × corregulação × autorregulação regulada; ciclo regulatório completo (agenda → AIR → consulta/participação → norma → implementação → fiscalização/sanção → ARR/*ex-post*).
- **Instrumentos Regulatórios:** comando e controle × incentivos econômicos × *nudge*/arquitetura de escolha × transparência/divulgação; **regulação responsiva** (pirâmide de Ayres & Braithwaite: persuasão → advertência → multa → suspensão/cassação); **fiscalização baseada em riscos**; **sandbox regulatório**.
- **AIR e ARR (Decreto nº 10.411/2020):** quando é obrigatória e hipóteses de dispensa; etapas (definição do problema, atores, base legal, objetivos, alternativas, análise de custo-benefício, custo-efetividade e multicritério, estratégia de monitoramento); avaliação *ex-post*.
- **Interface Institucional:** proteção de dados × defesa da concorrência (Cade) × consumidor (Senacon) × regulação financeira (Bacen — conexão direta com Open Finance/Pix) × governança de IA.

---

## 5. Prova Discursiva (40 pontos — peso enorme!)
- **Formato:** **2 textos de até 20 linhas cada** (20,00 pts cada = 40,00 pts; mínimo **20,00 pts** na soma).
  1. **Redação** — tema de **Conhecimentos Básicos** (ex.: equilíbrio entre inovação com IA e direitos fundamentais na LGPD; proteção de crianças em plataformas digitais; papel da AIR e transparência na regulação).
  2. **Questão discursiva (situação-problema)** — **Conhecimentos Específicos de Dados e Regulação** (ex.: caso envolvendo algoritmo discriminatório / vazamento de dados / uso de regressão ou *DiD* para avaliar impacto de uma regra / falha de mercado em plataforma digital + medida regulatória proporcional).
- **Técnica Cebraspe em 20 linhas:** **zero enrolação**. Responda **cada item do comando** em parágrafo próprio, direto ao ponto, usando termos técnicos precisos (artigos da LGPD, conceitos de AIR, métricas de ML, falhas de mercado). Nunca ultrapasse 20 linhas e evite rasuras.

---

## 6. Sinergia Direta com o seu Simulador `PRF`
| Bloco ANPD (Dados e Regulação) | Reaproveitável hoje no projeto | Onde treinar |
| :--- | :--- | :--- |
| Língua Portuguesa | **294 itens C/E** | `index.html` / `pf.html` |
| Ética Pública | **110 itens C/E** | `index.html` |
| Direito Administrativo | **290 itens C/E** | `index.html` / `pf.html` |
| Estatística & Inferência | **504 itens C/E** | `pf.html` |
| Raciocínio Lógico (base quantitativa) | **520 itens C/E** | `pf.html` |
| Informática / Dados / Nuvem / IA | **215 itens C/E** | `index.html` / `pf.html` |
| **A criar (núcleo específico ANPD)** | **LGPD + ECA Digital + Marco Civil + Economia + Regulação + ML/Ciência de Dados** | Novo banco `data/anpd/` (opcional) |

---

## 7. Plano de 16 Semanas (23/12/2026 → 18/04/2027)
- **Semanas 1–4 (23/12 a 19/01) — Base & Choque de Lacunas:**
  - *Prioridade alta:* **LGPD** (leitura seca + flashcards), **Economia (Micro + Falhas de Mercado)** e **Regulação (Lei 13.848 + AIR)**.
  - *Manutenção:* Português + Estatística descritiva/probabilidade no simulador `pf.html` (C/E).
  - *Lembrete:* fazer inscrição entre **28/12/2026 e 25/01/2027**.
- **Semanas 5–9 (20/01 a 23/02) — Aprofundamento Técnico:**
  - **ECA Digital + Marco Civil**; **Economia Digital e da Regulação**; **Inferência Estatística, Regressão, ANOVA e Quase-Experimentos (DiD/RDD/IV)**; **ML/Métricas/Governança de IA**; **SQL/Arquitetura de Dados/CRISP-DM**.
  - Iniciar **1 discursiva de 20 linhas por semana**.
- **Semanas 10–13 (24/02 a 23/03) — Resolução Intensiva Cebraspe:**
  - Baterias cronometradas de **120 itens C/E** (foco em estratégia de **quando deixar em branco** para não perder pontos líquidos).
  - **2 discursivas por semana** (1 básica + 1 situação-problema de Dados e Regulação).
- **Semanas 14–16 (24/03 a 17/04) — Reta Final & Revisão de Erros:**
  - Revisão apenas do **Portfólio de Erros**, lei seca (LGPD art. 5º, 6º, 7º, 11, 14, 18, 20, 52 + Lei 13.848 + Dec. 10.411) e fórmulas/conceitos-chave de Estatística, Economia e ML.
  - Descanso ativo na véspera (**17/04/2027**) → **Prova em 18/04/2027**.
