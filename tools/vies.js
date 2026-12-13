#!/usr/bin/env node
/* Reduz a pista "a correta é a mais longa": acrescenta um complemento a UM distrator.
 *   node tools/vies.js extrair <concurso> <dir>   → lotes com as questões a ajustar
 *   node tools/vies.js aplicar <concurso> patch.txt [...]   (linhas: ID|LETRA|complemento)
 *   node tools/vies.js medir <concurso>                                              */
const fs = require('fs'), path = require('path'), vm = require('vm');
const [cmd, c, ...resto] = process.argv.slice(2);
const dir = path.join(__dirname, '..', 'data', c);
const arquivos = fs.readdirSync(dir).filter(f => f.endsWith('.js') && !/estudo|simulados/.test(f)).map(f => path.join(dir, f));
const carregar = f => { const x = { window: {} }; vm.createContext(x); vm.runInContext(fs.readFileSync(f, 'utf8'), x); return JSON.parse(JSON.stringify(x.window.QUESTOES || [])); };
const bancos = arquivos.map(f => [f, carregar(f)]);
const L = 'ABCDE';
const longa = q => { const g = L.indexOf(q.gabarito); return q.alternativas.every((a, i) => i === g || a.length < q.alternativas[g].length); };
const curta = q => { const g = L.indexOf(q.gabarito); return q.alternativas.every((a, i) => i === g || a.length > q.alternativas[g].length); };

function medir() {
  const d = {};
  bancos.forEach(([, qs]) => qs.forEach(q => { const k = d[q.disciplina] = d[q.disciplina] || [0, 0, 0]; k[0]++; if (longa(q)) k[1]++; if (curta(q)) k[2]++; }));
  let t = [0, 0, 0];
  for (const [n, k] of Object.entries(d)) { console.log(n.slice(0, 40).padEnd(40), 'longa', Math.round(k[1] / k[0] * 100) + '%', 'curta', Math.round(k[2] / k[0] * 100) + '%'); t = t.map((v, i) => v + k[i]); }
  console.log('TOTAL', t[0], '| longa', Math.round(t[1] / t[0] * 100) + '% | curta', Math.round(t[2] / t[0] * 100) + '%');
}
if (cmd === 'medir') medir();
if (cmd === 'extrair') {
  const out = resto[0]; fs.mkdirSync(out, { recursive: true });
  const porDisc = {};
  bancos.forEach(([, qs]) => qs.forEach(q => (porDisc[q.disciplina] = porDisc[q.disciplina] || []).push(q)));
  const alvo = [];
  for (const qs of Object.values(porDisc)) {
    const l = qs.filter(longa), sobra = Math.floor(qs.length * 0.22);       // mantém ~22% como está
    const margem = q => { const n = q.alternativas.map(a => a.length).sort((a, b) => b - a); return n[0] - n[1]; };
    alvo.push(...l.sort((a, b) => margem(b) - margem(a)).slice(0, Math.max(0, l.length - sobra)));
  }
  let lote = 0;
  for (let i = 0; i < alvo.length; i += 60, lote++) {
    fs.writeFileSync(path.join(out, 'lote' + String(lote + 1).padStart(2, '0') + '.txt'), alvo.slice(i, i + 60).map(q => {
      const g = L.indexOf(q.gabarito);
      return q.id + ' (correta ' + q.gabarito + ', ' + q.alternativas[g].length + ' car.)\nQ: ' + q.enunciado.slice(-260) + '\n' +
        q.alternativas.map((a, j) => (j === g ? '*' : ' ') + L[j] + ' [' + a.length + '] ' + a).join('\n');
    }).join('\n\n') + '\n');
  }
  console.log(c, alvo.length, 'questões em', lote, 'lotes');
}
if (cmd === 'aplicar') {
  const idx = {}; bancos.forEach(([, qs]) => qs.forEach(q => { idx[q.id] = q; }));
  let ok = 0; const falhas = [];
  for (const f of resto) for (const linha of fs.readFileSync(f, 'utf8').split('\n')) {
    const m = linha.match(/^\s*([A-Z]{2}-[A-Z0-9]+-\d+)\s*\|\s*([A-E])\s*\|(.+)$/);
    if (!m) continue;
    const q = idx[m[1]], j = L.indexOf(m[2]), extra = m[3].trim();
    if (!q || m[2] === q.gabarito || extra.length < 3) { falhas.push(m[1]); continue; }
    if (!longa(q)) continue;                                                   // já resolvida
    const base = q.alternativas[j].replace(/[.;]\s*$/, ''), fim = /[.;]\s*$/.exec(q.alternativas[j]);
    const nova = base + (/^[,;(]/.test(extra) ? '' : ' ') + extra.replace(/[.;]\s*$/, '') + (fim ? fim[0].trim() : '');
    if (nova.length < q.alternativas[L.indexOf(q.gabarito)].length) { falhas.push(m[1] + '(curto)'); continue; }
    q.alternativas[j] = nova; ok++;
  }
  for (const [f, qs] of bancos) fs.writeFileSync(f, '/* Questões inéditas no estilo FGV. */\nwindow.QUESTOES = (window.QUESTOES || []).concat(' + JSON.stringify(qs, null, 1) + ');\n');
  console.log('aplicadas', ok, '| recusadas', falhas.length, falhas.slice(0, 30).join(' '));
}
