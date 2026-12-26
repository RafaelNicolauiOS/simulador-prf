#!/usr/bin/env node
/*
 * Gera a página de um concurso (ex.: pcmg.html) a partir de index.html (modelo)
 * e de data/concursos/<id>-estrutura.json.
 * Uso: node tools/gerar-pagina-concurso.js pcmg [pf ...]
 *
 * A página carrega:
 *   - window.CONCURSO (configuração: formato, ordem das disciplinas, estrutura da prova, textos)
 *   - window.ESTRUTURA (o JSON da análise, exibido na aba "Edital")
 *   - todos os arquivos data/<id>/*.js (questões, material de estudo e simulados)
 *   - js/app.js
 */
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const ids = process.argv.slice(2);
if (!ids.length) { console.error('Uso: node tools/gerar-pagina-concurso.js <id> [...]'); process.exit(2); }

const modelo = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');

for (const id of ids) {
  const E = JSON.parse(fs.readFileSync(path.join(raiz, 'data', 'concursos', id + '-estrutura.json'), 'utf8'));
  const sigla = E.sigla || id.toUpperCase();
  const disciplinas = [];
  (E.blocos || []).forEach(b => (b.disciplinas || []).forEach(d => { if (!(d.questoes > 0)) return; (d.nome === 'LINGUA' ? ['Língua Inglesa', 'Língua Espanhola'] : [d.nome]).forEach(n => { if (!disciplinas.includes(n)) disciplinas.push(n); }); }));
  const pesos = {};
  (E.blocos || []).forEach(b => b.disciplinas.forEach(d => { if (d.peso) pesos[d.nome] = d.peso; }));
  const mc = E.formato && E.formato.tipo === 'multipla';
  const cfg = {
    id, sigla, nome: E.nome, store: id + '-simulador-v1',
    reuso: E.reuso || [],
    formato: { tipo: mc ? 'multipla' : 'certo_errado', alternativas: (E.formato && E.formato.alternativas) || ['A', 'B', 'C', 'D', 'E'], erroDesconta: !!(E.formato && E.formato.erroDesconta) },
    extras: E.extras || [],
    ordem: disciplinas.concat((E.extras || []).map(x => x.nome)), padrao: disciplinas[0], rotuloEdital: 'Edital ' + sigla,
    prova: {
      blocos: (E.blocos || []).map(b => ({
        bloco: String(b.nome).replace(/[,:]/g, ' ').trim(),
        minimo: b.minimo != null ? b.minimo : null,
        itens: (b.disciplinas || []).filter(d => d.questoes > 0).map(d => [d.nome, d.questoes])
      })).filter(b => b.itens.length),
      minimoTotal: E.minimoTotal != null ? E.minimoTotal : null,
      naoZerar: !!E.naoZerar,
      lingua: !!E.lingua,
      pesos: Object.keys(pesos).length ? pesos : null,
      tempo: E.duracao || '',
      criterios: E.criterios || '',
      nota: 'Distribuição por disciplina conforme a última prova (' + (E.banca || 'banca') + (E.anoProva ? ', ' + E.anoProva : '') + ').'
    },
    textos: {
      titulo: 'Simulador ' + sigla + ' · ' + (mc ? 'Múltipla escolha' : 'Certo ou Errado'),
      sub: (mc ? 'Múltipla escolha' : 'Certo ou Errado') + ' · estilo ' + (E.banca || 'da banca'),
      heroTitulo: 'Treine para ' + E.nome + ' no formato da banca',
      heroTexto: mc
        ? 'Escolha a alternativa correta (atalhos: teclas ' + ((E.formato && E.formato.alternativas) || ['A', 'B', 'C', 'D', 'E']).join(', ') + '). ' +
          (E.formato && E.formato.erroDesconta ? 'Na correção, erro desconta.' : 'Na correção, o erro <b>não desconta</b>: nunca deixe questão em branco.')
        : 'Julgue cada item como <b>Certo</b> ou <b>Errado</b>.',
      rodape: 'Questões inéditas elaboradas no estilo da banca ' + (E.banca || '') + ' para estudo. Não são questões oficiais nem reproduzem provas anteriores. Progresso, portfólio e simulados deste concurso ficam separados dos demais.'
    }
  };

  const pasta = path.join(raiz, 'data', id);
  const arquivos = fs.existsSync(pasta)
    ? fs.readdirSync(pasta).filter(f => f.endsWith('.js')).sort((a, b) => {
        const ord = f => (f.startsWith('estudo') ? 1 : f.startsWith('simulados') ? 2 : 0);
        return ord(a) - ord(b) || a.localeCompare(b);
      })
    : [];
  const v = Date.now().toString(36);
  // arquivos de outros concursos necessários para o reaproveitamento (E.reuso)
  const extras = [];
  if (cfg.reuso.length) {
    const vm = require('vm');
    const modeloPRF = [...modelo.matchAll(/<script src="(data\/[^"?]+)/g)].map(m => m[1]);
    for (const de of [...new Set(cfg.reuso.map(x => x.de))]) {
      const lista = de === 'prf' ? modeloPRF : fs.readdirSync(path.join(raiz, 'data', de)).filter(f => f.endsWith('.js')).map(f => 'data/' + de + '/' + f);
      const regras = cfg.reuso.filter(x => x.de === de);
      for (const f of lista.filter(f => !/(simulados|niveis|taf-prf)\.js$/.test(f))) {
        const x = { window: {} }; vm.createContext(x); vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), x);
        const usa = (x.window.QUESTOES || []).some(q => regras.some(g => g.disciplina === q.disciplina && (!g.topicos || new RegExp(g.topicos).test(q.topico || '')))) ||
          Object.keys(x.window.ESTUDO || {}).some(k => regras.some(g => g.disciplina === k.split('|')[0]));
        if (usa) extras.push(f);
      }
    }
  }
  const scripts =
    '  <script>window.CONCURSO = ' + JSON.stringify(cfg) + ';\n  window.ESTRUTURA = ' + JSON.stringify(E) + ';</script>\n' +
    extras.map(f => '  <script src="' + f + '?v=' + v + '"></script>\n').join('') +
    arquivos.map(f => '  <script src="data/' + id + '/' + f + '?v=' + v + '"></script>\n').join('') +
    '  <script src="data/niveis.js?v=' + v + '"></script>\n' +
    (cfg.reuso.length ? '  <script src="js/reuso.js?v=' + v + '"></script>\n' : '');

  let html = modelo
    .replace(/^\s*<script src="data\/[^"]+"><\/script>\n/gm, '')
    .replace(/(\s*<script src="js\/app\.js)/, '\n' + scripts.replace(/\n$/, '') + '$1')
    .replace('120 itens em 3 blocos, como na PRF', () => { const b = cfg.prova.blocos, n = b.reduce((s, x) => s + x.itens.reduce((t, i) => t + i[1], 0), 0); return n + (mc ? ' questões' : ' itens') + (b.length > 1 ? ' em ' + b.length + ' blocos' : '') + ', como na última prova'; })
    .replace(/<title>[^<]*<\/title>/, '<title>' + cfg.textos.titulo + '</title>');
  fs.writeFileSync(path.join(raiz, id + '.html'), html);
  console.log(id + '.html gerado:', disciplinas.length, 'disciplinas,', arquivos.length, 'arquivos de dados.');
}
