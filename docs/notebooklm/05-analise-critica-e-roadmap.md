# 05 — Análise Crítica, Riscos Técnicos e Roadmap de Evolução

## Pontos Fortes do Projeto
1. **Valor prático excepcional**: combina banco massivo (7.763 questões únicas originais/adaptadas), simulados fixos comparáveis, portfólio automático de erros com teoria integrada e painel de evolução real — superando muitos aplicativos pagos de cursinhos.
2. **Qualidade rigorosa de conteúdo**: validação automatizada (`validar.js`, `validar-estudo.js`, `checar.js`, `vies.js`) com equilíbrio C/E, distribuição A–E, proteção contra viés de tamanho e detecção de quase-duplicatas por Jaccard.
3. **Arquitetura extremamente simples e resiliente**: zero dependências de runtime, zero build, zero custo de hospedagem e tempo de resposta instantâneo no navegador.
4. **Reaproveitamento limpo (`js/reuso.js`)**: evita manter cópias duplicadas de Português, Direito, Informática e RLM entre concursos da mesma banca/formato, preservando o isolamento de progresso via IDs prefixados e chaves separadas no `localStorage`.
5. **Acessibilidade e ergonomia de estudo**: atalhos de teclado completos, folha de respostas clicável, comentários didáticos em formato de aula e gráficos SVG com `<title>` e `aria-label`.

## Riscos Técnicos e Limitações Atuais

### 1. Persistência exclusivamente em `localStorage` (Risco Alto)
- Todo o progresso (`db.q`, `db.hist`, `db.ciclo`, `db.sims`, `db.port`) vive apenas no navegador do dispositivo atual.
- Limpar dados do navegador, trocar de computador/celular ou usar aba anônima apaga meses de histórico e portfólio.
- **Mitigação recomendada**: adicionar botões **Exportar backup (JSON)** e **Importar backup (JSON)** no rodapé/painel de estatísticas (esforço mínimo, impacto enorme).

### 2. Carregamento de todos os scripts em cada página (Performance)
- Páginas com muito reaproveitamento (`trt.html`, `trf.html`, `pf.html`) carregam dezenas de `<script>` síncronos que totalizam megabytes de texto JavaScript parsed no carregamento inicial.
- **Mitigação recomendada**: manter o modelo estático, mas adicionar um passo opcional de concatenação/minificação por concurso ou `defer`, ou compressão HTTP (gzip/brotli) no servidor de deploy.

### 3. `index.html` funciona ao mesmo tempo como página PRF e template
- `gerar-pagina-concurso.js` usa `replace()` em strings literais de `index.html` (ex.: `'120 itens em 3 blocos, como na PRF'`). Se alguém alterar esse texto em `index.html`, o gerador pode deixar de substituir silenciosamente.
- **Mitigação recomendada**: usar marcadores explícitos de comentário HTML (ex.: `<!-- DATA_SCRIPTS -->`) ou um arquivo `template.html` dedicado.

### 4. Ausência de `gerar-pagina-concurso.js` para `pcmg` dentro de `definir-concursos.js`
- `pcmg-estrutura.json` é mantido separadamente em `data/concursos/` (não está na lista `L` de `definir-concursos.js`), o que exige atenção ao atualizar estruturas em lote.

### 5. Desequilíbrio no reaproveitamento de `trt` e `trf`
- `trt.html` (1.909 questões) e `trf.html` (1.642 questões) têm **0 questões nativas** próprias (100% vindas de `pcmg`, `pcerj`, `prfadm`, `judicial` e `rio`). Embora tecnicamente eficiente, a calibração fina de estilo de banca (FCC e Instituto AOCP vs. FGV) pode ser refinada com baterias específicas.

### 6. Detalhes de segurança e robustez em `js/app.js`
- O app faz bom uso de `esc()` para escapar strings antes de injetar no DOM, **porém** em `renderEdital()` a linha `E.estilo.map(x => '<li>' + esc(x) + '</li>')` está segura, enquanto `js/agenda.js` assume URLs confiáveis — convém garantir validação de protocolo `https://` ao renderizar links externos.
- O arquivo `js/app.js` (965 linhas) concentra 7 views, persistência, renderização SVG, teclado e identidade. Ainda é muito legível, mas pode ser modularizado em 3–4 arquivos (`store.js`, `quiz.js`, `views.js`, `charts.js`) se continuar crescendo.

### 7. Falta de testes automatizados de UI / Smoke Tests
- Os scripts em `tools/` validam muito bem os **dados**, mas não há testes automatizados verificando fluxos do navegador (iniciar simulado → responder → finalizar → abrir portfólio → recuperar questão → conferir gráfico).

### 8. Atualização manual de legislação e agenda
- `js/agenda.js` possui alerta automático após 60 dias (`dias > 60`), mas ainda depende de atualização manual.
- Questões de direito exigem revisão periódica frente a alterações legislativas (2026+).

## Roadmap Sugerido (Priorizado)
1. **Curto prazo (Alto impacto / Baixo esforço)**:
   - Exportar/Importar progresso em JSON (backup multi-dispositivo).
   - Busca textual de questões por palavra-chave ou ID (útil para revisar um artigo específico de lei).
   - Modo **Estudo livre por tópico** (ler o material de estudo `window.ESTUDO` mesmo antes de errar a questão em simulado).
   - Tema escuro (`prefers-color-scheme: dark` / toggle manual).
2. **Médio prazo**:
   - **PWA (Service Worker + Manifest)** para estudar 100% offline no celular.
   - **Revisão espaçada (SM-2 / Leitner)** integrada ao portfólio de erros (agendar revisão de 1, 3, 7, 15, 30 dias).
   - Marcador de "questão com dúvida / revisar depois" durante o simulado.
   - Smoke test automatizado com Playwright/Puppeteer cobrindo os 8 HTMLs (zero erros no console).
3. **Longo prazo**:
   - Sincronização opcional em nuvem (ex.: arquivo JSON via Google Drive / Supabase / Firebase) mantendo modo local-first.
   - Questões específicas nativas para calibrar estilo FCC (`TRT-1`) e Instituto AOCP (`TRF-2`).
   - Cronograma adaptativo de estudos baseado nos tópicos críticos do painel de evolução e na data estimada da prova em `js/agenda.js`.

## Prompts Úteis para Explorar este Projeto no NotebookLM
- *"Explique a arquitetura zero-build do Simulador PRF e como o reaproveitamento de questões (`reuso.js`) evita duplicação sem misturar o progresso."*
- *"Compare a estrutura de prova, banca, pontuação e cobertura de questões entre PRF, PF, PCMG, TRT-1 e TRF-2."*
- *"Como funcionam os algoritmos de rodadas sem repetição, geração determinística de simulados e portfólio de erros?"*
- *"Monte um checklist completo para adicionar um novo concurso ao projeto usando os scripts de `tools/`."*
- *"Quais são os 3 principais riscos técnicos do projeto hoje e como mitigá-los sem quebrar a simplicidade zero-build?"*
