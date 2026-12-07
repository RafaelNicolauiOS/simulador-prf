# Guia para os agentes de criação de questões (PCMG e PMERJ — banca FGV)

Leia este guia inteiro antes de escrever. Leia também a análise do seu concurso:
- PCMG Investigador: `docs/analise-pcmg-investigador.md` e `data/concursos/pcmg-estrutura.json`
- PMERJ Soldado: `docs/analise-pmerj.md` e `data/concursos/pmerj-estrutura.json`

## 1. Formato da questão (múltipla escolha, 5 alternativas A–E, uma correta)

Cada questão é um objeto JavaScript:

```js
{ id: 'MG-PEN-001', concurso: 'pcmg', disciplina: 'Direito Penal',
  tema: 'Crimes contra o patrimônio',            // rótulo curto (vira filtro "Assuntos")
  topico: '3.9 a 3.12 Crimes contra o patrimônio', // grupo de tópicos do edital (ver seção 3)
  enunciado: 'Caso curto... Nesse cenário, considerando as disposições do Código Penal, é correto afirmar que',
  alternativas: ['texto A', 'texto B', 'texto C', 'texto D', 'texto E'],
  gabarito: 'C',
  comentario: 'Gabarito: C.\nPor que C está certa: ...\n• A: errada porque ...\n• B: errada porque ...\n• D: errada porque ...\n• E: errada porque ...\nDica de prova: ...' }
```

Regras obrigatórias:
- `concurso`: `'pcmg'` ou `'pmerj'`. `disciplina`: o nome EXATO da disciplina no JSON de estrutura.
- `alternativas`: exatamente 5 textos, sem a letra na frente, sem repetição. Todas plausíveis e de tamanho parecido (a correta não pode ser sempre a mais longa).
- `gabarito`: letra de 'A' a 'E'. **Distribua os gabaritos de forma equilibrada** (cada letra entre 15% e 25% em cada disciplina) e sem padrão previsível.
- `comentario`: começa EXATAMENTE com `Gabarito: X.` (X = letra). Depois, em linhas separadas por `\n`: por que a correta está certa e, para cada alternativa errada, uma linha iniciada por `• ` dizendo por que está errada; termine com `Dica de prova: ...`. Cite o dispositivo legal quando houver.
- Strings em aspas simples: escape apóstrofos (`\'`) ou use aspas tipográficas “ ” ‘ ’.
- IDs únicos com o prefixo indicado na sua tarefa, numerados em sequência (001, 002, ...).

## 2. Estilo FGV (seguir a análise do concurso)
- Matérias jurídicas: quase sempre **caso curto** com personagens (João, Maria, Lucas, Tício, Mévio...) e lugares (cidades mineiras reais para a PCMG; Município/Estado Alfa, comunidade Beta para a PMERJ), frequentemente com o policial em serviço. Fechamento típico: "Nesse cenário, considerando as disposições de ..., é correto afirmar que".
- Variar os comandos: "assinale a afirmativa correta", "assinale a afirmativa incorreta" (use com moderação e destaque *incorreta*), itens I/II/III ("está correto o que se afirma em"), sequência V/F, associação de colunas, "à exceção de uma, todas as alternativas...".
- Distratores típicos da FGV: crime vizinho, prazo/autoridade trocados, "pode" × "deve", exceção inventada, palavras absolutas (sempre, exclusivamente, automaticamente).
- Português: questões avulsas com frases curtas (cartazes, aforismos, trechos de notícia escritos por você). Foco em semântica, coesão, tipologia, reescrita e norma-padrão.
- Matemática/RLM: problemas curtos do cotidiano policial, contas feitas à mão. **Confira toda conta por código (node/python) antes de fixar o gabarito.**
- Nível médio-difícil, como a FGV.

## 3. Tópicos e material de estudo
Os editais têm muitos subtópicos (às vezes dezenas). Para cada disciplina:
1. Agrupe os tópicos do edital em **6 a 12 grupos de estudo**, cobrindo TODO o conteúdo programático. O rótulo do grupo começa pela numeração do edital, por exemplo `'4.1 a 4.3 Inquérito policial'` ou `'DA-3 Organização administrativa'`. Use esse rótulo no campo `topico` das questões.
2. Distribua as questões entre os grupos de forma proporcional à importância/incidência (cada grupo com pelo menos 8 questões).
3. Escreva o material de estudo de cada grupo num arquivo separado (formato abaixo). A chave é `'<disciplina>|<topico>'`, idêntica aos campos das questões.

```js
window.ESTUDO = window.ESTUDO || {};
Object.assign(window.ESTUDO, {
  'Direito Penal|3.9 a 3.12 Crimes contra o patrimônio': {
    resumo: 'Parágrafo de 3 a 5 frases.',
    pontos: ['Regra essencial com dispositivo (5 a 8 itens)'],
    macetes: ['Mnemônico/atalho (2 a 4)'],
    dicas: ['Como a FGV cobra (2 a 4)'],
    pegadinhas: ['Pegadinha recorrente e como evitar (2 a 4)']
  }
});
```

## 4. Precisão e originalidade
- Questões e textos 100% ORIGINAIS. Não copie questões reais da FGV nem de outras bancas.
- Legislação **vigente em 2026** (Pacote Anticrime; Lei 14.133/2021 para licitações; Lei 14.994/2024 — feminicídio no art. 121-A; Lei 13.869/2019; Lei 13.445/2017 etc.). Leis estaduais (MG: Lei 5.406/1969, LC 129/2013; RJ: Lei 443/1981 e as demais do edital): use apenas o que você tem segurança; prefira regras estruturais (deveres, transgressões, penalidades, competências) e evite números de artigos/prazos duvidosos.
- Jurisprudência: só a consolidada (súmulas, teses de repercussão geral), citando o tribunal.
- Na dúvida sobre um fato, NÃO use. Escreva outra questão.

## 5. Validação obrigatória
- Questões: `node tools/validar.js data/<concurso>/<arquivo>.js` até "OK" (verifica 5 alternativas, gabarito, comentário iniciando por "Gabarito: X.", campo concurso, IDs únicos e distribuição de gabaritos).
- Material de estudo: `node tools/validar-estudo.js --concurso <concurso> "<Disciplina 1>" "<Disciplina 2>"` até "OK" (exige uma entrada para cada `topico` usado nas suas questões).
- Não edite index.html, pcmg.html, pmerj.html, js/ ou css/. Não faça commit.
