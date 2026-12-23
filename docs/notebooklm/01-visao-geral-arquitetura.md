# 01 — Visão Geral e Arquitetura do Projeto Simulador PRF & Multi-Concursos

## O que é o projeto
O **Simulador PRF — Certo ou Errado** (expandido para uma plataforma **Multi-Concursos**) é uma aplicação web estática (HTML, CSS e JavaScript puros, **zero-build**) voltada ao treinamento intensivo para concursos públicos brasileiros policiais e do Poder Judiciário.

Ele suporta dois formatos de prova:
- **Certo ou Errado (estilo CEBRASPE)**: cada erro anula um acerto (`nota = acertos - erros`), deixando em branco = 0.
- **Múltipla Escolha (A–E)**: 5 alternativas, uma correta, com suporte a **pesos por disciplina**, mínimos por bloco/total e opção `naoZerar` (`erroDesconta: false`).

## Princípios Arquiteturais
1. **Zero-build e execução instantânea**: não exige Node.js, bundler ou backend em tempo de execução. Pode ser servido localmente com `python3 -m http.server 8000` ou hospedado em qualquer servidor estático.
2. **Dados como scripts JavaScript globais**: em vez de `fetch()` em arquivos JSON (que falhariam em `file://` ou exigiriam servidor com MIME/CORS), cada arquivo em `data/` anexa dados em variáveis globais no objeto `window`:
   - `window.CONCURSO`: configuração da página atual (id, sigla, store no localStorage, formato, regras de `reuso`, ordem de disciplinas, blocos de prova, textos).
   - `window.ESTRUTURA`: metadados oficiais do edital/última prova (`data/concursos/<id>-estrutura.json`) renderizados na aba **Edital**.
   - `window.QUESTOES`: array concatenado de questões inéditas ou adaptadas.
   - `window.ESTUDO`: dicionário de material de estudo indexado por `"<Disciplina>|<Tópico>"` ou `"<Disciplina>|tema:<Tema>"`.
   - `window.SIMULADOS`: lista compacta dos 20 simulados fixos gerados para o concurso.
   - `window.AGENDA`: calendário compartilhado com previsão dos próximos concursos (`js/agenda.js`).
3. **Configuração declarativa + geração estática**: `tools/definir-concursos.js` centraliza a definição dos editais e gera `data/concursos/<id>-estrutura.json`. `tools/gerar-pagina-concurso.js` usa `index.html` como modelo para produzir páginas HTML independentes (`pf.html`, `abin.html`, `prfadm.html`, `pcmg.html`, `pcerj.html`, `trt.html`, `trf.html`).
4. **Isolamento total de progresso por concurso**: cada concurso possui sua própria chave no `localStorage` (`<id>-simulador-v1`, ex.: `prf-simulador-v1`, `pcmg-simulador-v1`), garantindo que histórico, simulados concluídos, rodadas e portfólio de erros nunca se misturem entre concursos diferentes.
5. **Reaproveitamento inteligente (`js/reuso.js`)**: concursos do mesmo formato compartilham questões e material de estudo por regras declarativas `{ de, disciplina, para, topicos? (regex) }`, evitando duplicação de arquivos no repositório.

## Estrutura de Diretórios
```
PRF/
├── index.html          # Página modelo e simulador da PRF (Policial)
├── pf.html             # Simulador PF (Agente)
├── abin.html           # Simulador ABIN (Agente de Inteligência)
├── prfadm.html         # Simulador PRF Administrativo
├── pcmg.html           # Simulador PCMG (Investigador)
├── pcerj.html          # Simulador PCERJ (Investigador)
├── trt.html            # Simulador TRT-1 RJ (Polícia Judicial)
├── trf.html            # Simulador TRF-2 RJ/ES (Polícia Judicial)
├── relacao.html        # Análise: Edital PRF × Incidência em provas CEBRASPE recentes
├── css/
│   └── style.css       # Folha de estilos única (410 linhas)
├── js/
│   ├── app.js          # Motor principal da SPA (965 linhas)
│   ├── agenda.js       # Dados e fontes da agenda de provas (41 linhas)
│   └── reuso.js        # Engine de reaproveitamento de questões/estudo (20 linhas)
├── data/               # 5,4 MB · 111 arquivos de questões, 16 de estudo, 8 de simulados
│   ├── concursos/      # Estruturas JSON geradas por definir-concursos.js
│   ├── *.js            # Banco principal da PRF + reforços + estudo-* + simulados.js
│   ├── pf/             # Banco próprio PF
│   ├── abin/           # Banco próprio ABIN
│   ├── prfadm/         # Banco próprio PRF Adm
│   ├── pcmg/           # Banco próprio PCMG
│   ├── pcerj/          # Banco próprio PCERJ
│   ├── judicial/       # Pool compartilhado (Segurança Institucional, Sustentabilidade, Trabalho)
│   ├── rio/            # Pool compartilhado RJ (TRT-1, TRF-2, Google Workspace, CJF)
│   ├── trt/            # Simulados fixos TRT-1
│   └── trf/            # Simulados fixos TRF-2
├── docs/
│   ├── analise-pcmg-investigador.md
│   └── guia-criacao-questoes-fgv.md
└── tools/              # Scripts Node.js de geração, auditoria e validação
```

## Métricas Globais do Repositório (Dez/2026)
- **Linhas de código (app + HTML + CSS + tools)**: ~4.450 linhas.
- **Tamanho total de `data/`**: 5,4 MB.
- **Questões únicas nativas**: **7.763** (`4.479` Certo/Errado + `3.284` Múltipla Escolha).
- **Arquivos de questões**: 111.
- **Entradas únicas de material de estudo (`window.ESTUDO`)**: **464** em 16 arquivos.
- **Simulados fixos gerados**: **160** (20 simulados × 8 concursos).
- **Concursos suportados**: 8.
- **Status de validação (`node tools/validar.js --todos`)**: `OK` (261 tópicos equilibrados de edital).

## Fluxo de Inicialização (`js/app.js`)
Ao abrir qualquer página `<concurso>.html`:
1. O script inline define `window.CONCURSO` e `window.ESTRUTURA`.
2. São carregados os scripts de `data/` necessários (próprios + origens referenciadas em `reuso`), com query string `?v=<timestamp>` para cache-busting.
3. `js/reuso.js` executa imediatamente, clonando questões elegíveis com ID prefixado (`<CONCURSO>_<ID>`) e espelhando entradas de `window.ESTUDO`.
4. `js/app.js` inicializa o estado a partir do `localStorage`, fecha rodadas concluídas (`fecharCiclos()`), monta filtros (`montarDisciplinas()`), renderiza estatísticas (`montarStats()`) e aplica o modo de treino (`aplicarModo()`).

## Funcionalidades da Interface (Views da SPA)
O `js/app.js` gerencia 7 views no mesmo HTML, alternadas via atributo `hidden`:
1. **Início (`home`)**: filtros por disciplina, origem (`Todas`, `Provas recentes`, `Inéditas`), tópico do edital e assunto (chips), além de seleção de modo (`Treino`, `Simulado`, `Prova completa`).
2. **Sessão (`quiz`)**: cronômetro (modos Simulado/Prova), folha de respostas (`mapa`), atalhos de teclado (`C`/`E` ou `A–E`, `←`, `→`/`Enter`), opção de deixar em branco e feedback imediato em formato de aula no modo Treino.
3. **Resultado (`result`)**: nota líquida ou por pesos, veredito de aprovação segundo os mínimos do edital, barras por tema/disciplina, revisão comentada completa e botão **"Refazer erradas"**.
4. **Portfólio de Erros (`portfolio`)**: questões erradas ou em branco de simulados/provas, agrupadas por disciplina → tópico, com material de estudo embutido (`resumo`, `pontos`, `macetes`, `dicas`, `pegadinhas`) e controle de recuperação.
5. **Painel de Evolução (`evolucao`)**: gráficos SVG nativos gerados via string template (sem bibliotecas externas) — aproveitamento por prova, curva acumulada `separadas × recuperadas`, tabela de variação por disciplina e lista dos 8 tópicos críticos.
6. **Edital (`edital`)**: renderização dinâmica de `window.ESTRUTURA` com contagem real de questões no simulador vs. quantidade na prova, critérios e fontes oficiais.
7. **Agenda (`agenda`)**: previsão dos próximos concursos com data de atualização e alerta automático caso ultrapasse 60 dias sem revisão.
