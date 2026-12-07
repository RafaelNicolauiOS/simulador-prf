#!/usr/bin/env node
/*
 * Gera a página de um concurso (ex.: pcmg.html) a partir de index.html (modelo)
 * e de data/concursos/<id>-estrutura.json.
 * Uso: node tools/gerar-pagina-concurso.js pcmg [pmerj ...]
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
  const sigla = id.toUpperCase();
  const disciplinas = [];
  (E.blocos || []).forEach(b => (b.disciplinas || []).forEach(d => { if (d.questoes > 0 && !disciplinas.includes(d.nome)) disciplinas.push(d.nome); }));
  const mc = E.formato && E.formato.tipo === 'multipla';
  const cfg = {
    id, sigla, nome: E.nome, store: id + '-simulador-v1',
    formato: { tipo: mc ? 'multipla' : 'certo_errado', alternativas: (E.formato && E.formato.alternativas) || ['A', 'B', 'C', 'D', 'E'], erroDesconta: !!(E.formato && E.formato.erroDesconta) },
    ordem: disciplinas, padrao: disciplinas[0], rotuloEdital: 'Edital ' + sigla,
    prova: {
      blocos: (E.blocos || []).map(b => ({
        bloco: String(b.nome).replace(/[,:]/g, ' ').trim(),
        minimo: b.minimo != null ? b.minimo : null,
        itens: (b.disciplinas || []).filter(d => d.questoes > 0).map(d => [d.nome, d.questoes])
      })).filter(b => b.itens.length),
      minimoTotal: E.minimoTotal != null ? E.minimoTotal : null,
      naoZerar: !!E.naoZerar,
      lingua: false,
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
      rodape: 'Questões inéditas elaboradas no estilo da banca ' + (E.banca || '') + ' para estudo. Não são questões oficiais nem reproduzem provas anteriores. Progresso, portfólio e simulados deste concurso ficam separados dos da PRF.'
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
  const scripts =
    '  <script>window.CONCURSO = ' + JSON.stringify(cfg) + ';\n  window.ESTRUTURA = ' + JSON.stringify(E) + ';</script>\n' +
    arquivos.map(f => '  <script src="data/' + id + '/' + f + '?v=' + v + '"></script>\n').join('');

  let html = modelo
    .replace(/^\s*<script src="data\/[^"]+"><\/script>\n/gm, '')
    .replace(/(\s*<script src="js\/app\.js)/, '\n' + scripts.replace(/\n$/, '') + '$1')
    .replace(/<title>[^<]*<\/title>/, '<title>' + cfg.textos.titulo + '</title>');
  fs.writeFileSync(path.join(raiz, id + '.html'), html);
  console.log(id + '.html gerado:', disciplinas.length, 'disciplinas,', arquivos.length, 'arquivos de dados.');
}
