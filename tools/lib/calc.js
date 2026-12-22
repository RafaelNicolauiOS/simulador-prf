/* Base para gerar itens Certo/Errado com resposta calculada.
 * Cada modelo devolve {f: v => enunciado, ok, bad: [erros típicos], why}. Metade sai Certo, metade Errado. */
const fs = require('fs');
let s = 20261222;
const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const int = (a, b, p = 1) => a + p * Math.floor(rnd() * (Math.floor((b - a) / p) + 1));
const pick = a => a[Math.floor(rnd() * a.length)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const n = (x, d = 4) => { const r = Number(x.toFixed(d)); const [i, f] = String(Math.abs(r)).split('.'); return (r < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+$)/g, '.') + (f ? ',' + f : ''); };
const rs = x => (x < 0 ? '−' : '') + 'R$ ' + n(Math.abs(x), 2).replace(/(,\d)$/, '$10');
const mdc = (a, b) => b ? mdc(b, a % b) : a;
const fr = (a, b) => { const g = mdc(a, b); return b / g === 1 ? String(a / g) : a / g + '/' + b / g; };
const C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return Math.round(r); };
const fat = a => a < 2 ? 1 : a * fat(a - 1);
const cap = t => t[0].toUpperCase() + t.slice(1);
function coletor(disciplina, prefixo, inicio) {
  const qs = [], vistos = new Set();
  const por = {}, saldo = {};
  return {
    qs,
    add(topico, tema, qtd, make) {
      // metade Certo, metade Errado em ordem sorteada: o tipo de pergunta não pode denunciar o gabarito
      let feitos = 0, tent = 0;
      saldo[topico] = saldo[topico] || 0;
      let gab = Array.from({ length: qtd }, (_, i) => i < Math.floor(qtd / 2));
      if (qtd % 2) gab[qtd - 1] = saldo[topico] < 0 || (saldo[topico] === 0 && rnd() < 0.5);
      gab = mix(gab);
      while (feitos < qtd && tent++ < 4000) {
        const m = make(feitos); if (!m) continue;
        por[topico] = por[topico] || 0;
        const certo = gab[feitos];
        const bad = (m.bad || []).filter(b => b !== m.ok);
        if (!bad.length) continue;
        const e = m.f(certo ? m.ok : pick(bad));
        const chave = m.f('§');
        if (vistos.has(chave)) continue;
        vistos.add(chave); por[topico]++; saldo[topico] += certo ? 1 : -1; feitos++;
        qs.push({ topico, tema, gabarito: certo ? 'C' : 'E', enunciado: e, comentario: (certo ? 'Correto. ' : 'Errado. ') + m.why });
      }
      if (feitos < qtd) throw new Error('Modelo sem variação suficiente em ' + topico + ' (' + feitos + '/' + qtd + '): ' + make(0).f('§'));
    },
    /* fatos conceituais escritos à mão: [texto com {}, certo, errado, porquê] */
    fatos(topico, tema, lista) { lista.forEach(x => this.add(topico, tema, 1, () => ({ f: v => x[0].replace('{}', v), ok: x[1], bad: [x[2]], why: x[3] }))); },
    salvar(arq, concurso) {
      for (const t in por) if (saldo[t]) throw new Error('Tópico desequilibrado: ' + t + ' ' + saldo[t]);
      const saida = qs.map((q, i) => ({ id: prefixo + (inicio + i), concurso, disciplina, tema: q.tema, topico: q.topico, gabarito: q.gabarito, enunciado: q.enunciado, comentario: q.comentario }));
      fs.writeFileSync(arq, '// Gerado por tools/gerar-pf-exatas.js: não edite à mão.\nwindow.QUESTOES = (window.QUESTOES || []).concat(' + JSON.stringify(saida).replace(/\},\{/g, '},\n{') + ');\n');
      console.log(arq, saida.length, JSON.stringify(por));
    }
  };
}
module.exports = { rnd, int, pick, mix, n, rs, fr, C, fat, cap, mdc, coletor };
