#!/usr/bin/env node
/* Itens de cálculo da PF com resposta calculada. Uso: node tools/gerar-pf-exatas.js */
const path = require('path'), dir = path.join(__dirname, '..', 'data', 'pf');
for (const [m, a] of [['pf-estatistica', 'estatistica-calculo.js'], ['pf-logica', 'raciocinio-logico-calculo.js'], ['pf-contabilidade', 'contabilidade-calculo.js']]) {
  let M; try { M = require('./lib/' + m); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; console.log('pendente:', m); continue; }
  M.salvar(path.join(dir, a), 'pf');
}
