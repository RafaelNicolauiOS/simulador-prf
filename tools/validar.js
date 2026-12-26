#!/usr/bin/env node
/*
 * Valida arquivos de questões do simulador.
 * Uso: node tools/validar.js data/arquivo1.js [data/arquivo2.js ...]
 *      node tools/validar.js --todos      (todos os scripts carregados em index.html)
 * Verifica: sintaxe, campos obrigatórios, IDs únicos, gabarito C/E,
 * comentário coerente ("Correto." para C, "Errado." para E) e,
 * para itens com "topico", exatamente 5 C e 5 E por tópico.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

let files = process.argv.slice(2);
const raiz = path.join(__dirname, '..');
if (files[0] === '--todos') {
  const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
  files = [...html.matchAll(/<script src="(data\/[^"?]+)/g)].map(m => path.join(raiz, m[1]))
    .filter(f => !/(simulados|niveis|taf-prf|estudo-[^/]*|estrutura)\.js$/.test(f) && !/\/estudo-/.test(f));
  for (const extra of fs.readdirSync(path.join(raiz, 'data', 'concursos')).map(f => f.replace('-estrutura.json', '.html'))) {
    if (!fs.existsSync(path.join(raiz, extra))) continue;
    const h = fs.readFileSync(path.join(raiz, extra), 'utf8');
    for (const m of h.matchAll(/<script src="(data\/[^"?]+)/g)) {
      const f = path.join(raiz, m[1]);
      if (!files.includes(f) && !/(simulados|niveis|taf-prf|estrutura)\.js$/.test(f) && !/\/estudo/.test(f)) files.push(f);
    }
  }
}
if (!files.length) { console.error('Informe os arquivos.'); process.exit(2); }

const ctx = { window: {} };
vm.createContext(ctx);
let erros = 0;
const porArquivo = {};
for (const f of files) {
  const antes = (ctx.window.QUESTOES || []).length;
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); }
  catch (e) { console.error('ERRO de sintaxe/execução em', f, '\n ', e.message); erros++; continue; }
  porArquivo[f] = (ctx.window.QUESTOES || []).slice(antes);
}
const todas = ctx.window.QUESTOES || [];
const arqNiveis = path.join(raiz, 'data', 'niveis.js');
if (fs.existsSync(arqNiveis)) vm.runInContext(fs.readFileSync(arqNiveis, 'utf8'), ctx, { filename: arqNiveis });
const NIVEIS_VALIDOS = new Set(['facil', 'medio', 'dificil']);
const contNiveis = { facil: 0, medio: 0, dificil: 0 };
const ids = new Map();
for (const q of todas) {
  const tag = q.id || JSON.stringify(q).slice(0, 60);
  if (!NIVEIS_VALIDOS.has(q.nivel)) { console.error('Nível de dificuldade ausente/inválido em', tag, '->', q.nivel); erros++; }
  else contNiveis[q.nivel]++;
  for (const c of ['id', 'disciplina', 'tema', 'gabarito', 'enunciado', 'comentario']) {
    if (!q[c] || typeof q[c] !== 'string') { console.error('Campo ausente/ inválido', c, 'em', tag); erros++; }
  }
  if (ids.has(q.id)) { console.error('ID duplicado:', q.id); erros++; }
  ids.set(q.id, 1);
  if (q.alternativas) {               // múltipla escolha
    const L = 'ABCDE'.slice(0, q.alternativas.length);
    if (!Array.isArray(q.alternativas) || q.alternativas.length < 4 || q.alternativas.length > 5 ||
        q.alternativas.some(a => typeof a !== 'string' || !a.trim())) { console.error('Alternativas inválidas em', tag); erros++; }
    else if (new Set(q.alternativas.map(a => a.trim().toLowerCase())).size !== q.alternativas.length) { console.error('Alternativas repetidas em', tag); erros++; }
    if (!L.includes(q.gabarito) || q.gabarito.length !== 1) { console.error('Gabarito inválido (múltipla escolha) em', tag); erros++; }
    if (q.comentario && !q.comentario.startsWith('Gabarito: ' + q.gabarito)) { console.error('Comentário deve começar com "Gabarito: ' + q.gabarito + '" em', tag); erros++; }
    if (!q.concurso) { console.error('Campo concurso ausente em', tag); erros++; }
  } else {
    if (q.gabarito !== 'C' && q.gabarito !== 'E') { console.error('Gabarito inválido em', tag); erros++; }
    const pref = q.gabarito === 'C' ? 'Correto' : 'Errado';
    if (q.comentario && !q.comentario.startsWith(pref)) { console.error('Comentário incoerente com gabarito em', tag); erros++; }
  }
  if (q.enunciado && q.enunciado.length < 25) { console.error('Enunciado curto demais em', tag); erros++; }
}
const topicos = {};
const gabMC = {};
for (const q of todas) if (q.alternativas) { const k = (q.concurso || '') + ' | ' + q.disciplina; gabMC[k] = gabMC[k] || {}; gabMC[k][q.gabarito] = (gabMC[k][q.gabarito] || 0) + 1; }
for (const [k, v] of Object.entries(gabMC)) {
  const tot = Object.values(v).reduce((a, b) => a + b, 0), max = Math.max(...Object.values(v));
  if (tot >= 20 && max / tot > 0.4) { console.error('Gabaritos concentrados demais (>40% numa letra) em', k, v); erros++; }
}
for (const q of todas) if (q.topico && !q.alternativas) {
  const k = (q.concurso || 'prf') + ' | ' + q.disciplina + ' | ' + q.topico;
  topicos[k] = topicos[k] || { C: 0, E: 0 };
  topicos[k][q.gabarito]++;
}
for (const [k, v] of Object.entries(topicos)) {
  if (v.C !== v.E) { console.error('Tópico desequilibrado (esperado metade C, metade E):', k, v); erros++; }
}
for (const [f, qs] of Object.entries(porArquivo)) {
  const c = qs.filter(q => q.gabarito === 'C').length;
  if (qs.some(q => q.alternativas)) {
    const dist = {}; qs.forEach(q => { dist[q.gabarito] = (dist[q.gabarito] || 0) + 1; });
    console.log(path.relative(raiz, f) + ': ' + qs.length + ' questões de múltipla escolha ' + JSON.stringify(dist));
  } else console.log(path.relative(raiz, f) + ': ' + qs.length + ' itens (' + c + ' C / ' + (qs.length - c) + ' E)');
}
console.log('Tópicos com itens por edital:', Object.keys(topicos).length);
console.log('Níveis de dificuldade:', JSON.stringify(contNiveis));
console.log(erros ? 'FALHOU com ' + erros + ' erro(s).' : 'OK');
process.exit(erros ? 1 : 0);
