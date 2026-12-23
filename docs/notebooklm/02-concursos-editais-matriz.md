# 02 — Concursos, Editais, Regras de Prova e Matriz de Reaproveitamento

## Panorama dos 8 Concursos Suportados

| Concurso | Página | Banca | Formato | Erro desconta? | Questões na Prova | Mín. Total | Questões no Simulador (Nativas + Reusadas) | Disciplinas |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **PRF Policial** | `index.html` | Cebraspe | Certo/Errado | Sim | 120 (55+30+35) | 50 | **2.715** (2.715 nat. + 0 reu.) | 15 |
| **PF Agente** | `pf.html` | Cebraspe | Certo/Errado | Sim | 120 (60+36+24) | 48 | **2.803** (1.604 nat. + 1.199 reu.) | 10 |
| **ABIN Agente** | `abin.html` | Cebraspe | Certo/Errado | Sim | 120 (50+70) | 36 | **1.548** (160 nat. + 1.388 reu.) | 9 |
| **PRF Administrativo** | `prfadm.html` | FUNCAB | Múltipla (A–E) | Não | 60 (24+36) | 27 pts* | **750** (245 nat. + 505 reu.) | 9 |
| **PCMG Investigador** | `pcmg.html` | FGV | Múltipla (A–E) | Não | —** | —** | **1.099** (1.099 nat. + 0 reu.) | 12 |
| **PCERJ Investigador** | `pcerj.html` | FGV | Múltipla (A–E) | Não | 100 (30+60+10) | 50 | **956** (282 nat. + 674 reu.) | 6 |
| **TRT-1 RJ (Pol. Jud.)** | `trt.html` | FCC | Múltipla (A–E) | Não | 60 (30+30) | 54 pts* | **1.909** (0 nat. + 1.909 reu.) | 8 (1 extra) |
| **TRF-2 RJ/ES (Pol. Jud.)** | `trf.html` | Instituto AOCP | Múltipla (A–E) | Não | 55 (20+35) | 54 pts* | **1.642** (0 nat. + 1.642 reu.) | 11 |

*\*Com pesos por disciplina (máx. 90 pontos).*
*\*\*PCMG utiliza estrutura baseada em `data/concursos/pcmg-estrutura.json` e análise detalhada em `docs/analise-pcmg-investigador.md`.*

## Regras de Pontuação e Mínimos por Bloco
- **PRF (`index.html`, Edital nº 1/2021)**: 3 blocos — Bloco I (55 itens, mín. 15), Bloco II (Trânsito, 30 itens, mín. 10), Bloco III (Direitos + Leg. Especial, 35 itens, mín. 10). Mínimo total: 50 pontos. Língua estrangeira à escolha (Inglês ou Espanhol, 8 itens).
- **PF (`pf.html`, Edital nº 1/2025)**: Bloco I (60 itens, mín. 6), Bloco II (Informática, 36 itens, mín. 3), Bloco III (Contabilidade Geral, 24 itens, mín. 2). Mínimo total: 48 pontos.
- **ABIN (`abin.html`, Edital nº 1/2018)**: Bloco I (Básicos, 50 itens, mín. 10), Bloco II (Específicos, 70 itens, mín. 21). Mínimo total: 36 pontos. Inclui Língua Inglesa ou Espanhola (8 itens). Atualizado para legislação vigente (ex.: Lei 13.869/2019).
- **PRF Adm (`prfadm.html`, Edital nº 01/2014)**: Pesos: Português 2, Ética e RLM 1, Específicas 1,5 (máx. 90 pontos, mín. 30% = 27 pontos). Atualizado para Lei 14.133/2021.
- **PCERJ (`pcerj.html`, Edital nº 2/2021)**: 3 módulos com mínimo de 50% cada — Português 30 (mín. 15), Específicos 60 (mín. 30), Informática 10 (mín. 5).
- **TRT-1 RJ (`trt.html`, Edital nº 01/2025)**: Conhecimentos Gerais peso 1 (30 questões), Específicos peso 2 (30 questões). Média ponderada mínima 6,0 (54 de 90 pontos). Matéria **extra** fora do edital: *Direito do Trabalho e Processo do Trabalho* (518 questões disponíveis só para treino avulso).
- **TRF-2 RJ/ES (`trf.html`, Edital nº 1/2024)**: Gerais peso 1 (20 questões, mín. 10 acertos), Específicos peso 2 (35 questões, mín. 18 acertos). Mínimo total 60% = 54 de 90 pontos.

## Matriz de Reaproveitamento (`js/reuso.js`)
O reaproveitamento respeita rigorosamente o **formato** da banca (Certo/Errado só reutiliza de Certo/Errado; Múltipla Escolha só reutiliza de Múltipla Escolha):

- **Pool Certo/Errado**:
  - `pf` ← reutiliza 1.199 questões de `prf` (Português, Administrativo, Constitucional, Penal, Processo Penal, Direitos Humanos, Legislação Especial, Informática, RLM — com filtros regex por tópico).
  - `abin` ← reutiliza 1.388 questões de `prf` e `pf` (Português, Administrativo, Constitucional, Inglês, Espanhol, RLM, Penal, Legislação Especial, Geopolítica → Ciências Humanas, Ética → Atividade de Inteligência).
- **Pool Múltipla Escolha**:
  - `prfadm` ← reutiliza 505 questões de `pcmg` (Português, RLM, Constitucional, Administrativo, Informática Básica).
  - `pcerj` ← reutiliza 674 questões de `pcmg` (Português, Constitucional, Administrativo, Penal + Extravagante, Processo Penal, Informática Básica).
  - `trt` ← reutiliza 1.909 questões de `pcmg`, `pcerj`, `judicial` e `rio` (incluindo Direito do Trabalho como extra).
  - `trf` ← reutiliza 1.642 questões de `pcmg`, `pcerj`, `prfadm`, `judicial` e `rio`.

### Pools Compartilhados Especiais (sem página própria)
- **`data/judicial/`** (`1.290` questões nativas): Segurança Institucional, Noções de Sustentabilidade, Regime Jurídico e Ética, Legislação da Polícia Judicial e Direito do Trabalho e Processo do Trabalho.
- **`data/rio/`** (`368` questões nativas): Legislação do TRT-1, Google Workspace, Legislação de Segurança, Normas da Justiça Federal (CJF) e Gestão Estratégica.

## Como funciona o mecanismo de `reuso.js`
1. Lê `window.CONCURSO.reuso = [{ de, disciplina, para, topicos? }]`.
2. Percorre `window.QUESTOES` procurando itens cujo `(q.concurso || 'prf') === r.de`, `q.disciplina === r.disciplina` e, se existir `r.topicos`, cujo `q.topico` casa com a regex.
3. Clona o objeto, redefine `id` como `<CONCURSO_UPPER>_<ID_ORIGINAL>`, `concurso = C.id`, e `disciplina = r.para`.
4. Copia automaticamente o material de estudo `window.ESTUDO` para a nova chave `<disciplina_destino>|<sufixo>`, caso ainda não exista.

## Agenda das Próximas Provas (`js/agenda.js`, atualizada em 22/12/2026)
1. **PCMG** — *Em preparação*: edital até março/2027 (planejamento), prova meados de 2027, 3.000 vagas anunciadas.
2. **PRF** — *Previsto*: 2º sem/2027 (projeção FenaPRF), 1.500 vagas iniciais projetadas.
3. **PF** — *Previsto*: 2027 (expectativa do diretor-geral), sem data/vagas definidas.
4. **PRF Adm** — *Pedido em análise*: 264 vagas solicitadas no MGI.
5. **PCERJ** — *Concurso anterior válido*: validade até fim de 2027 para investigador.
6. **TRT-1 RJ** — *Concurso anterior válido*: homologado em 19/11/2025, válido até nov/2027 (prorrogável por +2 anos).
7. **TRF-2 RJ/ES** — *Concurso anterior válido*: prorrogado até dez/2028.
8. **ABIN** — *Sem previsão*: pedido anterior negado por verba e não incluía o cargo de agente.
