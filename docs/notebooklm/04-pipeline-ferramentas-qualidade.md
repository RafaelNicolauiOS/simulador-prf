# 04 — Pipeline de Ferramentas CLI e Governança de Qualidade

## Visão Geral da Pasta `tools/`
Embora o simulador no navegador seja zero-build, a **manutenção e validação do banco de dados** é fortemente automatizada via scripts Node.js em `tools/`, executando os arquivos de `data/` dentro de um sandbox `vm.createContext({ window: {} })`.

## Catálogo de Scripts

### 1. `tools/definir-concursos.js`
- Fonte única da verdade para os editais de `pf`, `abin`, `prfadm`, `pcerj`, `trt` e `trf`.
- Define blocos, mínimos, pesos, disciplinas, tópicos programáticos, regras de `reuso`, critérios, estilo de banca e links oficiais.
- Valida automaticamente que a soma das questões dos blocos === `totalQuestoes`.
- Gera `data/concursos/<id>-estrutura.json`.
- **Uso**: `node tools/definir-concursos.js`

### 2. `tools/gerar-pagina-concurso.js`
- Usa `index.html` como template para gerar `<id>.html`.
- Injeta `window.CONCURSO` e `window.ESTRUTURA` inline.
- Descobre automaticamente (via `vm.runInContext`) quais arquivos de outros concursos são necessários para satisfazer `reuso`, e os inclui com `?v=<timestamp>`.
- Ordena carregamento: questões (`0`) → `estudo*` (`1`) → `simulados*` (`2`) → `js/reuso.js`.
- **Uso**: `node tools/gerar-pagina-concurso.js pcmg [pf ...]`

### 3. `tools/gerar-simulados.js`
- Gera 20 simulados fixos (ou `N` customizado) usando PRNG `mulberry32` e rodízio por disciplina/gabarito.
- Emite relatório de cobertura e máximo de repetições por disciplina.
- **Uso**: `node tools/gerar-simulados.js 20` (PRF) ou `node tools/gerar-simulados.js 20 --concurso <id>`.

### 4. `tools/validar.js`
Validador estrutural completo do banco de questões:
- Sintaxe e execução via `vm`.
- Campos obrigatórios (`id`, `disciplina`, `tema`, `gabarito`, `enunciado`, `comentario`).
- Unicidade global de IDs.
- Tamanho mínimo do enunciado (≥ 25 chars).
- Para **múltipla escolha**: 4–5 alternativas únicas e não vazias, gabarito `A–E`, comentário iniciando exatamente com `Gabarito: X`, campo `concurso` obrigatório, e verificação de concentração de gabarito (nenhuma letra > 40% em disciplinas com ≥ 20 questões).
- Para **Certo/Errado**: gabarito `C`/`E`, comentário iniciando com `Correto`/`Errado`, e **equilíbrio estrito 50% C / 50% E por tópico do edital**.
- **Uso**: `node tools/validar.js --todos` ou `node tools/validar.js data/<arquivo>.js`.

### 5. `tools/validar-estudo.js`
- Confere se **todo tópico/tema** presente nas questões possui entrada correspondente em `window.ESTUDO`.
- Verifica campos obrigatórios: `resumo`, `pontos`, `macetes`, `dicas`, `pegadinhas` (cada lista com mínimo de 2 itens).
- Avisa sobre chaves órfãs (sem questões correspondentes).
- **Uso**: `node tools/validar-estudo.js` ou `node tools/validar-estudo.js --concurso <id> "<Disciplina>"`.

### 6. `tools/checar.js`
Auditor de qualidade semântica e estatística para arquivos novos de múltipla escolha:
- **Anti-viés de tamanho**: a alternativa correta não pode ser a mais longa em mais de **30%** das questões, nem a mais curta em mais de **30%**.
- **Anti-duplicidade**: calcula similaridade de **Jaccard** sobre tokens de ≥ 4 caracteres (`enunciado + correta`) contra todo o banco do concurso; bloqueia pares com similaridade **> 0,7**.
- **Uso**: `node tools/checar.js data/<concurso>/<arquivo>.js`.

### 7. `tools/vies.js`
Ferramenta para corrigir o viés clássico de geradores de questões ("a alternativa correta é a mais longa"):
- `medir`: exibe % de vezes em que a correta é a mais longa ou mais curta por disciplina.
- `extrair`: exporta em lotes de 60 questões os casos mais desbalanceados (mantendo ~22% naturalmente como estão).
- `aplicar`: aplica patches no formato `ID|LETRA|complemento` estendendo um distrator plausível.

### 8. `tools/montar.js`
- Converte uma fonte compacta (array posicional) em um arquivo completo `window.QUESTOES` tanto para Certo/Errado quanto para Múltipla Escolha.
- Distribui automaticamente a letra correta entre `A–E` usando a fórmula determinística `(i * 3 + Math.floor(i / 5)) % 5`.

### 9. `tools/gerar-pf-exatas.js`
- Utilitário auxiliar (7 linhas) para geração de questões de exatas da PF.

## Fluxo Recomendado para Adicionar um Novo Concurso ou Disciplina
1. Atualizar/adicionar estrutura em `tools/definir-concursos.js` e rodar o script.
2. Escrever questões seguindo `docs/guia-criacao-questoes-fgv.md` (ou padrão CEBRASPE), preferencialmente via `tools/montar.js`.
3. Rodar `node tools/validar.js` e `node tools/checar.js` até passar com `OK`.
4. Criar material de estudo e rodar `node tools/validar-estudo.js --concurso <id>`.
5. Gerar a página com `node tools/gerar-pagina-concurso.js <id>`.
6. Gerar simulados com `node tools/gerar-simulados.js 20 --concurso <id>`.
7. **Regerar a página novamente** (`gerar-pagina-concurso.js <id>`) para que o novo `simulados.js` seja incluído no HTML.
