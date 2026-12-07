#!/usr/bin/env node
/* Monta questões de múltipla escolha a partir de uma fonte compacta.
 * Uso: node tools/montar.js fonte.js data/<concurso>/<arquivo>.js
 * Fonte: module.exports = { concurso, disciplina, prefixo,
 *   grupos: { a: '2.1 Rótulo do tópico', ... },
 *   qs: [ [chaveGrupo, tema, enunciado, correta, porque, [errada1, errada2, errada3, errada4], dica], ... ] }
 * A posição da correta é distribuída por igual entre A–E. */
const fs = require('fs'), path = require('path');
const [src, out] = process.argv.slice(2);
const F = require(path.resolve(src)), L = 'ABCDE';
const qs = F.qs.map((q, i) => {
  const [k, tema, enunciado, certa, porque, erradas, dica] = q;
  if (!F.grupos[k]) throw new Error('grupo desconhecido: ' + k);
  if (!Array.isArray(erradas) || erradas.length !== 4) throw new Error('precisa de 4 erradas: ' + enunciado.slice(0, 50));
  const g = (i * 3 + Math.floor(i / 5)) % 5, alts = erradas.slice();
  alts.splice(g, 0, certa);
  return { id: F.prefixo + String(i + 1).padStart(3, '0'), concurso: F.concurso, disciplina: F.disciplina, tema,
    topico: F.grupos[k], enunciado, alternativas: alts, gabarito: L[g],
    comentario: 'Gabarito: ' + L[g] + '.\n' + porque + (dica ? '\nDica de prova: ' + dica : '') };
});
fs.writeFileSync(out, '/* Gerado por tools/montar.js — questões inéditas no estilo FGV. */\nwindow.QUESTOES = (window.QUESTOES || []).concat(' + JSON.stringify(qs, null, 1) + ');\n');
console.log(out, qs.length, 'questões');
