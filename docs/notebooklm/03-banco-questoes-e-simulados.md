# 03 — Banco de Questões, Simulados Fixos e Algoritmos de Aprendizagem

## Composição Exata do Banco Global
- **Total de questões únicas nativas**: **7.763**
  - **Certo/Errado (CEBRASPE)**: **4.479** (`57,7%`)
  - **Múltipla Escolha (A–E)**: **3.284** (`42,3%`)
- **Distribuição por origem nativa**:
  - `prf`: 2.715 questões
  - `pf`: 1.604 questões
  - `judicial` (pool compartilhado): 1.290 questões
  - `pcmg`: 1.099 questões
  - `rio` (pool compartilhado): 368 questões
  - `pcerj`: 282 questões
  - `prfadm`: 245 questões
  - `abin`: 160 questões

### Distribuição Detalhada por Disciplina — Principais Bancos

**PRF (`index.html`, 2.715 itens)**
- Legislação de Trânsito: 400
- Direito Constitucional: 299
- Língua Portuguesa: 294
- Direito Administrativo: 290
- Direito Penal: 220
- Informática: 215
- Raciocínio Lógico-Matemático: 190
- Direito Processual Penal: 160
- Legislação Especial: 120
- Ética e Cidadania: 110
- Direitos Humanos: 107
- Geopolítica: 100
- Física: 90
- Língua Inglesa: 60
- Língua Espanhola: 60

**PF (`pf.html`, 2.803 itens disponíveis = 1.604 nativos + 1.199 reusados)**
- Raciocínio Lógico: 520
- Estatística: 504
- Contabilidade Geral: 500
- Língua Portuguesa: 294
- Direito Administrativo: 250
- Informática: 215
- Direito Penal e Processual Penal: 210
- Direito Constitucional: 140
- Legislação Especial: 100
- Direitos Humanos: 70

**PCMG (`pcmg.html`, 1.099 questões nativas)**
- Língua Portuguesa: 150
- Lei Orgânica da PCMG: 106
- Informática Básica: 95
- Direito Penal: 94
- Raciocínio Lógico-Matemático: 90
- Direito Administrativo: 85
- Direito Constitucional: 85
- Direito Processual Penal: 85
- Legislação Penal e Processual Extravagante: 80
- Noções de Medicina Legal: 79
- Noções de Criminologia: 75
- Noções de Direitos Humanos: 75

## Formato dos Dados de Questão
### Certo ou Errado (CEBRASPE)
```js
{
  id: 'INF-001',
  disciplina: 'Informática',
  tema: 'Redes',
  topico: '1.1 Conceitos de Internet', // opcional (itens por edital)
  fonte: 'PF 2025',                    // opcional (itens adaptados de prova)
  ref: 'Item 42',                      // opcional
  gabarito: 'C',                       // 'C' ou 'E'
  enunciado: 'Afirmação...',
  comentario: 'Correto. ...\n• tópico...\nDica de prova: ...'
}
```
### Múltipla Escolha (FGV / FUNCAB / FCC / AOCP)
```js
{
  id: 'MG-PEN-001',
  concurso: 'pcmg',
  disciplina: 'Direito Penal',
  tema: 'Crimes contra o patrimônio',
  topico: '3.9 a 3.12 Crimes contra o patrimônio',
  enunciado: 'Caso curto...',
  alternativas: ['A...', 'B...', 'C...', 'D...', 'E...'],
  gabarito: 'C',
  comentario: 'Gabarito: C.\nPor que C está certa: ...\n• A: errada porque ...\nDica de prova: ...'
}
```

## Algoritmos Principais (`js/app.js` e `tools/gerar-simulados.js`)

### 1. Rodadas sem Repetição (`db.ciclo`)
- Estrutura: `db.ciclo[disciplina] = { rodada: 1, visto: { [id]: 1 } }`.
- Toda questão respondida em Treino, Simulado ou Prova é marcada como vista. Itens deixados em branco **não** são marcados e continuam pendentes.
- Quando `restantes(disciplina) === 0`, `fecharCiclos()` incrementa `rodada`, limpa `visto` e exibe um banner comemorativo.
- O usuário pode filtrar explicitamente por **"pendentes"** (não respondidas na rodada) ou **"erradas"** (última tentativa incorreta: `s.ult === false`).

### 2. Geração Determinística dos 20 Simulados Fixos (`tools/gerar-simulados.js`)
- Usa PRNG determinístico **Mulberry32** com semente derivada de **FNV-1a** sobre o identificador (`disciplina|gabarito` e `S01..S20`).
- Mantém uma **fila em rodízio** por disciplina e gabarito: uma questão só volta a aparecer em outro simulado após todas as questões daquela disciplina terem sido utilizadas.
- Para provas Certo/Errado, cada simulado equilibra exatamente **metade C e metade E** por disciplina (alternando o item ímpar entre simulados pares e ímpares).
- Armazenamento compacto: `i: "ID1:I,ID2:I,ID3:II,..."`, `ing: "..."`, `esp: "..."`.

### 3. Portfólio Automático de Erros (`db.port`)
- Ao finalizar qualquer **Simulado** ou **Prova completa**, toda questão errada ou deixada em branco é separada automaticamente via `separar(q, branco)`:
  - `{ desde, vezes, ult: 'erro'|'branco', tent, acertos, rec, recEm }`.
- Agrupado na interface por **Disciplina → Tópico**, exibindo imediatamente o material de estudo correspondente (`window.ESTUDO[chave]`).
- Uma questão é considerada **recuperada** (`rec = true`) quando o usuário a acerta em uma tentativa posterior (`registrar(q, v)`), registrando `recEm` para plotagem temporal.

### 4. Painel de Evolução (SVG nativo)
- **Taxa de recuperação**: `recuperadas / separadas`.
- **Melhoria geral**: diferença em pontos percentuais (`p.p.`) entre a média das `k` últimas provas e as `k` primeiras (`k = min(3, floor(n/2))`).
- **Gráfico 1**: aproveitamento líquido (`nota / n`) ao longo das provas.
- **Gráfico 2**: curvas acumuladas diárias de questões separadas × recuperadas.
- **Tabela por disciplina**: comparação entre a primeira metade e a segunda metade das provas.
- **Tópicos críticos**: top 8 tópicos com mais pendências abertas no portfólio.

### 5. Comentários em Formato de Aula
`comentarioHtml()` transforma `\n` em parágrafos `<p>`, linhas iniciadas por `• ` em tópicos (`class="item"`), e destaca rótulos pedagógicos em negrito (`Correto.`, `Errado.`, `Dica de prova:`, `Macete:`, `Atenção:`, `Resumo:`, `Passo a passo:`, `Resolução:`).

## Estrutura do Material de Estudo (`window.ESTUDO`)
Existem **464 entradas únicas** em 16 arquivos, cada uma contendo:
- `resumo`: parágrafo conceitual (mín. 80 caracteres na PRF, 40 nos demais).
- `pontos`: lista de regras essenciais e dispositivos legais (mín. 2 itens).
- `macetes`: mnemônicos e atalhos (mín. 2 itens).
- `dicas`: como a banca cobra o tópico (mín. 2 itens).
- `pegadinhas`: armadilhas recorrentes e como evitá-las (mín. 2 itens).
