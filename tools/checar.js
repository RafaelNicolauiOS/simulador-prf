#!/usr/bin/env node
/* Qualidade de arquivos novos de múltipla escolha:
 *  - a alternativa correta não pode ser a mais longa em mais de 30% das questões do arquivo;
 *  - enunciado+correta não pode repetir (nem quase) uma questão já existente no mesmo concurso.
 * Uso: node tools/checar.js data/<concurso>/arquivo-novo.js [...]  */
const fs = require('fs'), path = require('path'), vm = require('vm');
const novos = process.argv.slice(2).map(f => path.resolve(f));
const carregar = f => { const c = { window: {} }; vm.createContext(c); vm.runInContext(fs.readFileSync(f, 'utf8'), c); return c.window.QUESTOES || []; };
const palavras = q => new Set((q.enunciado + ' ' + q.alternativas['ABCDE'.indexOf(q.gabarito)]).toLowerCase().match(/[\p{L}\d]{4,}/gu) || []);
const sim = (a, b) => { let i = 0; a.forEach(x => { if (b.has(x)) i++; }); return i / (a.size + b.size - i || 1); };
let erros = 0;
for (const f of novos) {
  const dir = path.dirname(f);
  const outras = fs.readdirSync(dir).filter(n => n.endsWith('.js') && !/estudo|simulados/.test(n)).map(n => path.join(dir, n))
    .filter(n => n !== f).flatMap(n => { try { return carregar(n); } catch (e) { return []; } }).map(q => [q.id, palavras(q)]);
  const qs = carregar(f);
  const longas = qs.filter(q => { const c = q.alternativas['ABCDE'.indexOf(q.gabarito)].length; return q.alternativas.every(a => a === q.alternativas['ABCDE'.indexOf(q.gabarito)] || a.length < c); });
  const pct = Math.round(longas.length / qs.length * 100);
  if (pct > 30) { console.error(path.basename(f) + ': correta é a mais longa em ' + pct + '% (máx. 30%). Ex.: ' + longas.slice(0, 40).map(q => q.id).join(' ')); erros++; }
  const curtas = qs.filter(q => { const c = q.alternativas['ABCDE'.indexOf(q.gabarito)]; return q.alternativas.every(a => a === c || a.length > c.length); });
  const pc = Math.round(curtas.length / qs.length * 100);
  if (pc > 30) { console.error(path.basename(f) + ': correta é a mais curta em ' + pc + '% (máx. 30%). Ex.: ' + curtas.slice(0, 80).map(q => q.id).join(' ')); erros++; }
  const vistos = outras.slice();
  for (const q of qs) {
    const p = palavras(q), dup = vistos.find(v => sim(p, v[1]) > 0.7);
    if (dup) { console.error('Quase duplicada: ' + q.id + ' ~ ' + dup[0]); erros++; }
    vistos.push([q.id, p]);
  }
  console.log(path.basename(f) + ': ' + qs.length + ' questões | correta mais longa ' + pct + '% | mais curta ' + pc + '%');
}
console.log(erros ? 'FALHOU com ' + erros + ' problema(s).' : 'OK');
process.exit(erros ? 1 : 0);
