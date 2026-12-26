#!/usr/bin/env node
/*
 * Revisa e classifica o nível de dificuldade ('facil' | 'medio' | 'dificil')
 * de todas as questões nativas do banco (data/**\/*.js) e gera data/niveis.js.
 *
 * Critérios combinados:
 *   1. Complexidade jurídica/doutrinária (jurisprudência STF/STJ, súmulas, teorias, dispositivos específicos)
 *   2. Nuances e armadilhas (exceções legais, ressalvas, dupla negação, comando invertido, itens I/II/III)
 *   3. Complexidade quantitativa/analítica (cálculos multi-etapa, fórmulas, inferência, lógica formal)
 *   4. Sutileza dos distratores (em múltipla escolha: homogeneidade de tamanho e sobreposição lexical)
 *   5. Calibração híbrida (65% dentro da disciplina + 35% dentro do formato C/E ou MC)
 *
 * Uso: node tools/classificar-niveis.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');

function listarArquivos(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listarArquivos(p));
    else if (e.name.endsWith('.js')) out.push(p);
  }
  return out;
}

const arquivos = listarArquivos(path.join(raiz, 'data'))
  .filter(f => !/(simulados|niveis|taf-prf)\.js$/.test(f) && !/estudo/.test(f))
  .sort();

const ctx = { window: {} };
vm.createContext(ctx);
for (const f of arquivos) {
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}

const questoes = ctx.window.QUESTOES || [];

function desvioPadrao(vals) {
  if (vals.length < 2) return 1;
  const m = vals.reduce((a, b) => a + b, 0) / vals.length;
  const v = vals.reduce((s, x) => s + (x - m) * (x - m), 0) / vals.length;
  return Math.sqrt(v) || 1;
}

function pontuarQuestao(q) {
  const enun = q.enunciado || '';
  const com = q.comentario || '';
  const texto = enun + ' ' + com;
  const alts = q.alternativas || [];
  const ehMC = alts.length > 0;
  let score = 0;

  // 1. Densidade estrutural do enunciado (estudo de caso, orações subordinadas, pontuação)
  const tamEnun = enun.length;
  const virgulas = (enun.match(/[,;:—–]/g) || []).length;
  score += Math.min(tamEnun / (ehMC ? 130 : 90), 3.0);
  score += Math.min(virgulas * 0.18, 1.4);

  // 2. Sutileza das alternativas em múltipla escolha
  if (ehMC) {
    const lens = alts.map(a => a.length);
    const mediaAlt = lens.reduce((a, b) => a + b, 0) / lens.length;
    const cvAlt = desvioPadrao(lens) / (mediaAlt || 1);
    score += Math.min(mediaAlt / 70, 1.8);
    // Alternativas de tamanho muito homogêneo impedem "chute pela mais longa" → mais difícil
    if (cvAlt < 0.15) score += 0.7;
    // Sobreposição lexical alta entre alternativas = distratores muito próximos
    const sets = alts.map(a => new Set((a.toLowerCase().match(/[\p{L}\d]{4,}/gu) || [])));
    let pares = 0, somaSim = 0;
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        let inter = 0;
        sets[i].forEach(w => { if (sets[j].has(w)) inter++; });
        const uniao = sets[i].size + sets[j].size - inter;
        if (uniao > 0) { somaSim += inter / uniao; pares++; }
      }
    }
    if (pares && (somaSim / pares) > 0.32) score += 0.9;
  }

  // 3. Jurisprudência, súmulas e teorias doutrinárias
  if (/\b(s[úu]mula\s+vinculante|s[úu]mula\s+n?[º°]?\s*\d+|repercuss[ãa]o\s+geral|recursos?\s+repetitivos?|jurisprud[êe]ncia|entendimento\s+(sumulado|consolidado|pacificado|dominante))\b/i.test(texto)) {
    score += 2.4;
  } else if (/\b(STF|STJ|TST|TSE|Supremo\s+Tribunal|Superior\s+Tribunal| informativo)\b/i.test(texto)) {
    score += 1.6;
  }
  if (/\b(teoria\s+d[aoe]s?\s+\w+|imputa[çc][ãa]o\s+objetiva|dom[íi]nio\s+do\s+fato|cegueira\s+deliberada|risco\s+integral|averch-johnson|coase|equil[íi]brio\s+de\s+nash|gauss-markov|heterocedasticidade|multicolinearidade|propensity\s+score|diferen[çc]as\s+em\s+diferen[çc]as|consun[çc][ãa]o|especialidade|subsidiariedade)\b/i.test(texto)) {
    score += 1.5;
  }

  // 4. Exceções, condicionantes, ressalvas e dupla negação
  const ressalvas = (enun.match(/\b(salvo|exceto|ressalvad[oa]s?|ainda\s+que|mesmo\s+que|independentemente|n[ãa]o\s+obstante|conquanto|a\s+despeito|excepcionalmente|desde\s+que|sem\s+preju[íi]zo|sob\s+pena\s+de|vedad[oa].*salvo)\b/gi) || []).length;
  score += Math.min(ressalvas * 1.0, 2.5);

  // 5. Itens compostos (I, II, III) ou comando invertido (INCORRETA / EXCEÇÃO)
  if (/\b(I\s*[\.\-–]\s*|II\s*[\.\-–]\s*|III\s*[\.\-–]\s*)/.test(enun) || /\b(apenas\s+I|I\s+e\s+II|I,\s*II\s+e\s+III)\b/.test(alts.join(' '))) {
    score += 2.2;
  }
  if (/\b(incorreta|[àa]\s+exce[çc][ãa]o\s+de|N[ÃA]O\s+(é|constitui|corresponde|representa|se\s+inclui|configura|admite|cabe))\b/i.test(enun)) {
    score += 1.1;
  }

  // 6. Cálculos, fórmulas, inferência, contabilidade analítica e lógica formal
  const opsMat = (texto.match(/[²³√∑×÷±≤≥≠]|(\b\d+[,\.]\d+\b)/g) || []).length;
  if (opsMat >= 4) score += 2.2;
  else if (opsMat >= 2) score += 1.1;

  if (/\b(intervalo\s+de\s+confian[çc]a|teste\s+de\s+hip[óo]teses|valor-p|p-valor|erro\s+tipo\s+I{1,2}|regress[ãa]o|ANOVA|bayes|vari[âa]ncia|desvio-padr[ãa]o|equival[êe]ncia\s+l[óo]gica|contrapositiva|de\s+morgan|quantidade\s+de\s+movimento|conserva[çc][ãa]o\s+da\s+energia|lan[çc]amento\s+obl[íi]quo|balan[çc]o\s+patrimonial|DRE|deprecia[çc][ãa]o|cpc\s+\d+|nbc\s+tsp)\b/i.test(texto)) {
    score += 1.2;
  }

  // 7. Especificidade normativa (prazos, quóruns, frações, parágrafos, penas específicas)
  const prazos = (enun.match(/\b(\d+\s*(dias|meses|anos|horas|%)|dois\s+ter[çc]os|tr[êe]s\s+quintos|um\s+ter[çc]o|maioria\s+absoluta|unanimidade|quinze\s+dias|trinta\s+dias|sessenta\s+dias|noventa\s+dias|reclus[ãa]o|deten[çc][ãa]o)\b/gi) || []).length;
  score += Math.min(prazos * 0.85, 2.0);

  const refsLegais = (texto.match(/(§\s*\d+|par[áa]grafo\s+[úu]nico|inciso\s+[IVXLCDM]+|al[íi]nea\s+["'a-z])/gi) || []).length;
  score += Math.min(refsLegais * 0.45, 1.35);

  if (/pegadinha|armadilha|cuidado|confund|inverteu|troca\s+(cl[áa]ssica|recorrente|comum)/i.test(com)) {
    score += 0.65;
  }

  // 8. Sinais de questão conceitual direta / básica (reduz score → Fácil)
  if (tamEnun < (ehMC ? 150 : 120) && ressalvas === 0 && opsMat === 0 && prazos === 0) {
    score -= 1.3;
  }
  if (!ehMC && q.gabarito === 'E' && tamEnun < 145 && /\b(sempre|jamais|nunca|em\s+nenhuma\s+hip[óo]tese|exclusivamente|unicamente)\b/i.test(enun)) {
    score -= 0.75;
  }

  return score;
}

const raw = questoes.map(q => ({
  q,
  ehMC: Array.isArray(q.alternativas) && q.alternativas.length > 0,
  chaveDisc: (q.concurso || 'prf') + '|' + q.disciplina,
  s: pontuarQuestao(q)
}));

// Estatísticas por disciplina e por formato (C/E vs MC)
function statsDe(arr) {
  const vals = arr.map(x => x.s);
  const m = vals.reduce((a, b) => a + b, 0) / (vals.length || 1);
  return { m, sd: desvioPadrao(vals) };
}

const stDisc = {};
for (const x of raw) (stDisc[x.chaveDisc] = stDisc[x.chaveDisc] || []).push(x);
for (const k of Object.keys(stDisc)) stDisc[k] = statsDe(stDisc[k]);

const stFmt = {
  ce: statsDe(raw.filter(x => !x.ehMC)),
  mc: statsDe(raw.filter(x => x.ehMC))
};

// Score híbrido padronizado: 65% relativo à disciplina + 35% relativo ao formato global
for (const x of raw) {
  const d = stDisc[x.chaveDisc];
  const f = x.ehMC ? stFmt.mc : stFmt.ce;
  const zDisc = (x.s - d.m) / d.sd;
  const zFmt = (x.s - f.m) / f.sd;
  x.z = 0.65 * zDisc + 0.35 * zFmt;
}

// Ordena globalmente por formato para definir cortes limpos (~28% fácil, ~46% médio, ~26% difícil)
const mapa = { f: [], m: [], d: [] };
const resumo = {};

for (const ehMC of [false, true]) {
  const sub = raw.filter(x => x.ehMC === ehMC);
  const zs = sub.map(x => x.z).slice().sort((a, b) => a - b);
  const cFacil = zs[Math.floor(zs.length * 0.28)];
  const cDificil = zs[Math.floor(zs.length * 0.74)];
  for (const x of sub) {
    const c = x.q.concurso || 'prf';
    resumo[c] = resumo[c] || { facil: 0, medio: 0, dificil: 0, total: 0 };
    let niv;
    if (x.z <= cFacil) { niv = 'facil'; mapa.f.push(x.q.id); }
    else if (x.z >= cDificil) { niv = 'dificil'; mapa.d.push(x.q.id); }
    else { niv = 'medio'; mapa.m.push(x.q.id); }
    resumo[c][niv]++;
    resumo[c].total++;
  }
}

const conteudo =
  '/* Gerado por tools/classificar-niveis.js — classificação revisada de dificuldade (facil | medio | dificil) para todas as ' + questoes.length + ' questões nativas. */\n' +
  '(function () {\n' +
  '  var D = ' + JSON.stringify({ f: mapa.f.join(','), m: mapa.m.join(','), d: mapa.d.join(',') }) + ';\n' +
  '  var M = window.NIVEIS = window.NIVEIS || {};\n' +
  '  D.f.split(",").forEach(function (k) { if (k) M[k] = "facil"; });\n' +
  '  D.m.split(",").forEach(function (k) { if (k) M[k] = "medio"; });\n' +
  '  D.d.split(",").forEach(function (k) { if (k) M[k] = "dificil"; });\n' +
  '  (window.QUESTOES || []).forEach(function (q) { if (!q.nivel && M[q.id]) q.nivel = M[q.id]; });\n' +
  '})();\n';

const destino = path.join(raiz, 'data', 'niveis.js');
fs.writeFileSync(destino, conteudo);

console.log('Classificadas', questoes.length, 'questões em data/niveis.js (' + Math.round(Buffer.byteLength(conteudo) / 1024) + ' KB)');
console.log('Pool'.padEnd(12), 'Total'.padStart(6), 'Fácil (azul)'.padStart(14), 'Médio (verde)'.padStart(15), 'Difícil (verm.)'.padStart(16));
for (const [c, r] of Object.entries(resumo)) {
  const pf = Math.round(r.facil / r.total * 100) + '%';
  const pm = Math.round(r.medio / r.total * 100) + '%';
  const pd = Math.round(r.dificil / r.total * 100) + '%';
  console.log(c.padEnd(12), String(r.total).padStart(6), (r.facil + ' (' + pf + ')').padStart(14), (r.medio + ' (' + pm + ')').padStart(15), (r.dificil + ' (' + pd + ')').padStart(16));
}
