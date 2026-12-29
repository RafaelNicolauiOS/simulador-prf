/* Simulador de questões — PRF (Certo/Errado) e outros concursos (múltipla escolha), configurável por window.CONCURSO */
(function () {
  'use strict';

  var ORDEM_PRF = ['Língua Portuguesa', 'Raciocínio Lógico-Matemático', 'Informática', 'Física', 'Ética e Cidadania',
    'Geopolítica', 'Língua Inglesa', 'Língua Espanhola', 'Legislação de Trânsito', 'Direito Administrativo',
    'Direito Constitucional', 'Direito Penal', 'Direito Processual Penal', 'Legislação Especial', 'Direitos Humanos'];
  // Configuração padrão = PRF (Edital nº 1/2021). Outras páginas definem window.CONCURSO antes deste script.
  var CFG = window.CONCURSO || {
    id: 'prf', sigla: 'PRF', nome: 'PRF — Policial Rodoviário Federal', store: 'prf-simulador-v1',
    formato: { tipo: 'certo_errado', erroDesconta: true },
    ordem: ORDEM_PRF, padrao: 'Informática', rotuloEdital: 'Edital PRF',
    prova: {
      blocos: [
        { bloco: 'I', minimo: 15, itens: [['Língua Portuguesa', 18], ['Raciocínio Lógico-Matemático', 6], ['Informática', 7],
          ['Física', 5], ['Ética e Cidadania', 6], ['Geopolítica', 5], ['LINGUA', 8]] },
        { bloco: 'II', minimo: 10, itens: [['Legislação de Trânsito', 30]] },
        { bloco: 'III', minimo: 10, itens: [['Direito Administrativo', 7], ['Direito Constitucional', 7], ['Direito Penal', 5],
          ['Direito Processual Penal', 5], ['Legislação Especial', 6], ['Direitos Humanos', 5]] }
      ],
      minimoTotal: 50, lingua: true, tempo: '4h30 para a prova objetiva e a discursiva',
      nota: 'Distribuição por disciplina conforme a prova objetiva de 2021; o edital fixa apenas o total de cada bloco.'
    }
  };
  var MC = CFG.formato.tipo === 'multipla';
  var LETRAS = (CFG.formato.alternativas || ['A', 'B', 'C', 'D', 'E']);
  function notaDe(c, e) { return CFG.formato.erroDesconta ? c - e : c; }
  function rotResp(v) { return MC ? v : (v === 'C' ? 'Certo' : 'Errado'); }
  var ROT_NIVEL = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };
  function nivelPorId(id) {
    var M = window.NIVEIS || {}, cur = String(id || '');
    for (var i = 0; i < 4; i++) {
      if (ROT_NIVEL[M[cur]]) return M[cur];
      var p = cur.indexOf('_');
      if (p < 0) break;
      cur = cur.slice(p + 1);
    }
    return null;
  }
  function nivelDe(q) {
    var n = q && (q.nivel || nivelPorId(q.id));
    return ROT_NIVEL[n] ? n : 'medio';
  }
  function htmlNivel(q) {
    var n = nivelDe(q);
    return '<span class="nivel nivel-' + n + '" title="Dificuldade: ' + ROT_NIVEL[n] + '"><i class="nivel-dot"></i>' + ROT_NIVEL[n] + '</span>';
  }

  var BANCO = (window.QUESTOES || []).filter(function (q) { return (q.concurso || 'prf') === CFG.id; });
  // Matérias extras (fora do edital do cargo): só treino avulso, não entram nos totais nem na prova completa
  var EXTRAS = {};
  (CFG.extras || []).forEach(function (x) { EXTRAS[x.nome] = x.nota || ''; });
  function ehExtra(d) { return Object.prototype.hasOwnProperty.call(EXTRAS, d); }
  var DO_EDITAL = BANCO.filter(function (q) { return !ehExtra(q.disciplina); });
  var STORE = CFG.store;
  var $ = function (s) { return document.querySelector(s); };

  /* ---------- Persistência (somente no navegador) ---------- */
  function carregar() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function salvar() {
    try { localStorage.setItem(STORE, JSON.stringify(db)); } catch (e) { /* sem storage */ }
  }
  var db = carregar();
  db.q = db.q || {};       // { id: { t: tentativas, c: acertos, ult: 'C'|'E'|null (última acertou?) } }
  db.hist = db.hist || []; // [{ d, modo, c, e, b, n, sim, por: { disciplina: { c, e, b, n } } }]
  // Portfólio de erros: itens errados ou em branco em simulados/provas
  // { id: { desde, vezes, ult: 'erro'|'branco', tent, acertos, rec, recEm } }
  db.port = db.port || {};
  // Marca itens já separados anteriormente (vinham exclusivamente de simulados/provas) e migra erros antigos de db.q
  Object.keys(db.port).forEach(function (id) { if (db.port[id].sim === undefined) db.port[id].sim = 1; });
  Object.keys(db.q).forEach(function (id) {
    var s = db.q[id];
    if (s && s.t > s.c && !db.port[id]) {
      db.port[id] = { desde: Date.now(), vezes: s.t - s.c, ult: 'erro', tent: s.c ? 1 : 0, acertos: s.c, rec: !!s.ult, recEm: s.ult ? Date.now() : null };
    }
  });

  /* ---------- Rodadas sem repetição ----------
   * Por disciplina: itens já respondidos ficam fora das sessões até que
   * todos os itens da disciplina tenham sido respondidos; então começa
   * uma nova rodada. db.ciclo = { disciplina: { rodada, visto: { id: 1 } } } */
  var TOTAL_DISC = {};
  BANCO.forEach(function (q) { TOTAL_DISC[q.disciplina] = (TOTAL_DISC[q.disciplina] || 0) + 1; });
  if (!db.ciclo) {            // migração: o que já foi respondido conta como visto
    db.ciclo = {};
    BANCO.forEach(function (q) { if (db.q[q.id]) ciclo(q.disciplina).visto[q.id] = 1; });
  }
  var avisosRodada = [];
  function ciclo(d) { return (db.ciclo[d] = db.ciclo[d] || { rodada: 1, visto: {} }); }
  function pendente(q) { return !ciclo(q.disciplina).visto[q.id]; }
  function restantes(d) {
    var c = ciclo(d);
    return BANCO.filter(function (q) { return q.disciplina === d && !c.visto[q.id]; }).length;
  }
  function fecharCiclos() {
    Object.keys(TOTAL_DISC).forEach(function (d) {
      if (restantes(d) === 0) {
        var c = ciclo(d);
        avisosRodada.push(d + ': rodada ' + c.rodada + ' concluída');
        c.rodada++; c.visto = {};
      }
    });
    salvar();
  }

  /* ---------- Utilitários ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* Comentário em parágrafos: cada linha vira um <p>; "Correto."/"Errado." e rótulos como "Dica de prova:" em negrito. */
  var ROTULOS = /^(Dica de prova|Dica|Macete|Atenção|Resumo|Observação|Lembre-se|Conferência|Interpretação|Passo a passo|Resolução)([^:]{0,30}):/;
  function comentarioHtml(s) {
    return String(s).split(/\n+/).map(function (l, i) {
      var h = esc(l);
      if (i === 0) h = h.replace(/^(Correto\.|Errado\.)/, '<b>$1</b>');
      else h = h.replace(ROTULOS, '<b>$1$2:</b>');
      return '<p' + (/^• /.test(l) ? ' class="item"' : '') + '>' + h + '</p>';
    }).join('');
  }
  function htmlAlternativas(q, resp) {
    if (!q.alternativas) return '';
    return '<ol class="alts">' + q.alternativas.map(function (t, i) {
      var L = (LETRAS[i] || String.fromCharCode(65 + i));
      var cls = L === q.gabarito ? ' class="gab"' : (resp === L ? ' class="sua"' : '');
      return '<li' + cls + '><b>' + L + ')</b> ' + esc(t) + '</li>';
    }).join('') + '</ol>';
  }
  function embaralhar(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function unicos(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }
  function fmtTempo(ms) {
    var s = Math.floor(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60);
    var mm = String(m % 60).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
    return h ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }
  function mostrar(view) {
    ['home', 'quiz', 'result', 'portfolio', 'painel', 'evolucao', 'edital', 'agenda', 'taf'].forEach(function (v) { $('#view-' + v).hidden = v !== view; });
    document.querySelectorAll('.topnav [data-view]').forEach(function (a) { a.classList.toggle('ativo', a.dataset.view === view || (['portfolio', 'painel', 'evolucao', 'edital', 'agenda', 'taf'].indexOf(view) < 0 && a.dataset.view === 'home')); });
    window.scrollTo(0, 0);
  }

  /* ---------- Tela inicial ---------- */
  var selDisc = $('#disciplina'), boxTemas = $('#temas'), selFonte = $('#fonte'), selTopico = $('#topico');
  var COM_TOPICO = '__edital';

  function montarTopicos() {
    var daDisc = BANCO.filter(function (q) { return q.disciplina === selDisc.value && q.topico; });
    var ts = unicos(daDisc.map(function (q) { return q.topico; })).sort(function (a, b) {
      return a.localeCompare(b, 'pt-BR', { numeric: true });
    });
    $('#topico-field').hidden = !ts.length;
    $('#topico-field span').textContent = ehExtra(selDisc.value) ? 'Tópico da matéria' : 'Tópico do ' + (CFG.rotuloEdital || 'edital').replace(/^E/, 'e');
    var opts = '<option value="">Todos (sem filtro)</option>';
    if (ts.length) opts += '<option value="' + COM_TOPICO + '">Só itens por tópico do edital (' + daDisc.length + ')</option>';
    ts.forEach(function (t) {
      var c = daDisc.filter(function (q) { return q.topico === t; }).length;
      opts += '<option value="' + esc(t) + '">' + esc(t) + ' (' + c + ')</option>';
    });
    selTopico.innerHTML = opts;
  }
  var GERAL = 'Inéditas (banco geral)', PROVAS = '__provas';
  function fonteDe(q) { return q.fonte || GERAL; }

  function montarFontes() {
    var fs = unicos(BANCO.filter(function (q) { return q.disciplina === selDisc.value; }).map(fonteDe));
    var provas = fs.filter(function (f) { return f !== GERAL; }).sort(function (a, b) {
      return b.slice(-4) - a.slice(-4) || a.localeCompare(b);
    });
    var cont = function (f) { return BANCO.filter(function (q) { return q.disciplina === selDisc.value && (f === PROVAS ? !!q.fonte : fonteDe(q) === f); }).length; };
    var opts = '<option value="">Todas as origens</option>';
    if (provas.length) opts += '<option value="' + PROVAS + '">Provas recentes – todas (' + cont(PROVAS) + ')</option>';
    provas.forEach(function (f) { opts += '<option value="' + esc(f) + '">' + esc(f) + ' (' + cont(f) + ')</option>'; });
    if (fs.indexOf(GERAL) >= 0) opts += '<option value="' + esc(GERAL) + '">' + esc(GERAL) + ' (' + cont(GERAL) + ')</option>';
    selFonte.innerHTML = opts;
  }

  function montarDisciplinas() {
    var ORDEM = CFG.ordem || [];
    var pos = function (d) { var i = ORDEM.indexOf(d); return i < 0 ? 99 : i; };
    var ds = unicos(BANCO.map(function (q) { return q.disciplina; })).sort(function (a, b) { return pos(a) - pos(b); });
    var cont = function (d) { return BANCO.filter(function (q) { return q.disciplina === d; }).length; };
    var opcoes = function (l) { return l.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + ' (' + cont(d) + ')</option>'; }).join(''); };
    var ex = ds.filter(ehExtra);
    selDisc.innerHTML = ex.length ? '<optgroup label="Do edital">' + opcoes(ds.filter(function (d) { return !ehExtra(d); })) + '</optgroup><optgroup label="Extra, fora do edital">' + opcoes(ex) + '</optgroup>' : opcoes(ds);
    if (CFG.padrao && ds.indexOf(CFG.padrao) >= 0) selDisc.value = CFG.padrao;
    montarFontes();
    montarTopicos();
    montarTemas();
  }
  function montarTemas() {
    var topico = selTopico.value;
    var temas = unicos(BANCO.filter(function (q) { return q.disciplina === selDisc.value && (!topico || (topico === COM_TOPICO ? q.topico : q.topico === topico)); })
      .map(function (q) { return q.tema; }));
    boxTemas.innerHTML = temas.map(function (t) {
      return '<label class="chip"><input type="checkbox" value="' + esc(t) + '" checked><span>' + esc(t) + '</span></label>';
    }).join('');
    // Listas enormes não ajudam a filtrar: ficam ocultas (todas marcadas) até a escolha de um tópico
    var demais = temas.length > 60 && !$('#topico-field').hidden && (!topico || topico === COM_TOPICO);
    boxTemas.hidden = demais; $('#temas-dica').hidden = !demais;
    atualizarInfo();
  }
  function filtrarBanco() {
    var temas = Array.prototype.map.call(boxTemas.querySelectorAll('input:checked'), function (i) { return i.value; });
    var filtro = $('#filtro').value, fonte = selFonte.value, topico = selTopico.value;
    return BANCO.filter(function (q) {
      if (q.disciplina !== selDisc.value || temas.indexOf(q.tema) < 0) return false;
      if (fonte === PROVAS ? !q.fonte : fonte && fonteDe(q) !== fonte) return false;
      if (topico === COM_TOPICO ? !q.topico : topico && q.topico !== topico) return false;
      var s = db.q[q.id];
      if (filtro === 'pendentes') return pendente(q);
      if (filtro === 'erradas') return s && s.ult === false;
      return true;
    });
  }
  function atualizarInfo() {
    var n = filtrarBanco().length, d = selDisc.value, c = ciclo(d), falta = restantes(d), tot = TOTAL_DISC[d] || 0;
    var feitos = tot - falta, pct = tot ? Math.round(feitos / tot * 100) : 0;
    $('#rodada').innerHTML = '<div class="rodada-head"><span><b>Rodada ' + c.rodada + '</b> · ' + esc(d) + '</span>' +
      '<span><b>' + falta + '</b> de ' + tot + ' para responder</span></div>' +
      '<div class="tbar-track"><div class="tbar-fill" style="width:' + pct + '%"></div></div>' +
      (ehExtra(d) ? '<p class="muted extra-nota"><b>Matéria extra, fora do edital.</b> ' + esc(EXTRAS[d]) + ' Serve só para treino: não entra na prova completa nem nos simulados prontos.</p>' : '');
    var info;
    if ($('#filtro').value === 'pendentes') {
      info = n + (n === 1 ? ' item ainda não respondido' : ' itens ainda não respondidos') + ' com esses filtros.';
      if (!n && falta) info = 'Você já respondeu todos os itens deste filtro nesta rodada. Ainda faltam ' + falta +
        ' em outros assuntos de ' + d + '.';
    } else {
      info = n + (n === 1 ? ' item disponível' : ' itens disponíveis') + ' com esses filtros (podem se repetir).';
    }
    $('#setup-info').textContent = info;
    $('#liberar').hidden = !($('#filtro').value === 'pendentes' && !n && falta);
    $('#setup button[type=submit]').disabled = n === 0;
    rotularDisciplinas();
  }
  function rotularDisciplinas() {
    Array.prototype.forEach.call(selDisc.options, function (o) {
      var d = o.value, falta = restantes(d), tot = TOTAL_DISC[d];
      o.textContent = d + ' (' + (falta === tot ? tot : 'faltam ' + falta + ' de ' + tot) + ')';
    });
  }

  function montarStats() {
    var extraId = {};
    BANCO.forEach(function (q) { if (ehExtra(q.disciplina)) extraId[q.id] = 1; });
    var todosIds = Object.keys(db.q), ids = todosIds.filter(function (id) { return !extraId[id]; }), t = 0, c = 0;
    ids.forEach(function (id) { t += db.q[id].t; c += db.q[id].c; });
    var pct = t ? Math.round((c / t) * 100) : 0;
    var faltaTotal = Object.keys(TOTAL_DISC).reduce(function (s, d) { return ehExtra(d) ? s : s + restantes(d); }, 0);
    var html = (avisosRodada.length ? '<div class="aviso-rodada">🎉 ' + avisosRodada.map(esc).join('<br>') +
      '. Os itens dessa disciplina voltaram a ficar disponíveis.</div>' : '') +
      '<div class="stat-grid">' +
        '<div class="stat"><b>' + ids.length + '<span class="muted" style="font-size:.9rem;font-weight:500"> / ' + DO_EDITAL.length + '</span></b><small>itens já resolvidos</small></div>' +
        '<div class="stat"><b>' + (t ? pct + '%' : '—') + '</b><small>taxa de acerto</small></div>' +
        '<div class="stat stat-wide"><b>' + faltaTotal + '<span class="muted" style="font-size:.9rem;font-weight:500"> / ' + DO_EDITAL.length +
        '</span></b><small>itens ainda não respondidos na rodada atual (todas as disciplinas' + (DO_EDITAL.length < BANCO.length ? ' do edital' : '') + ')</small></div>' +
      '</div>' +
      (DO_EDITAL.length < BANCO.length ? '<p class="muted extra-nota">Matéria extra, à parte: ' + (todosIds.length - ids.length) + ' de ' + (BANCO.length - DO_EDITAL.length) + ' itens resolvidos.</p>' : '');
    if (db.hist.length) {
      html += '<h3>Últimas sessões</h3><ul class="hist">' + db.hist.slice(-5).reverse().map(function (h) {
        var d = new Date(h.d);
        return '<li><span>' + d.toLocaleDateString('pt-BR') + ' · ' + (h.modo === 'prova' ? (h.sim ? 'Simulado ' + h.sim.slice(1) : 'Prova completa') : h.modo === 'simulado' ? 'Simulado' : 'Treino') + '</span>' +
          '<span><b>' + notaDe(h.c, h.e) + '</b> <span class="muted">' + (CFG.formato.erroDesconta ? 'líq. ' : 'pts ') + '(' + h.c + '✓ ' + h.e + '✗ de ' + h.n + ')</span></span></li>';
      }).join('') + '</ul>';
      html += '<button type="button" class="link-btn" id="zerar">Zerar histórico</button>';
    } else {
      html += '<p class="muted">Nenhuma sessão ainda. Seu progresso fica salvo neste navegador.</p>';
    }
    $('#stats').innerHTML = html;
    avisosRodada = [];
    var z = $('#zerar');
    if (z) z.onclick = function () {
      if (confirm('Apagar todo o histórico e estatísticas salvos neste navegador?')) {
        db = { q: {}, hist: [], ciclo: {}, sims: {}, port: {} }; avisosRodada = []; salvar(); montarStats(); atualizarInfo();
      }
    };
  }

  selDisc.addEventListener('change', function () { montarFontes(); montarTopicos(); montarTemas(); });
  selFonte.addEventListener('change', atualizarInfo);
  selTopico.addEventListener('change', montarTemas);
  boxTemas.addEventListener('change', atualizarInfo);
  $('#filtro').addEventListener('change', atualizarInfo);

  $('#liberar').addEventListener('click', function () {
    var c = ciclo(selDisc.value), filtroAtual = $('#filtro').value;
    $('#filtro').value = 'todas';
    filtrarBanco().forEach(function (q) { delete c.visto[q.id]; });
    $('#filtro').value = filtroAtual;
    salvar(); atualizarInfo();
  });

  /* ---------- Prova completa (Edital PRF nº 1/2021, item 9.12) ---------- */
  var PROVA = CFG.prova.blocos;
  var MINIMO_TOTAL = CFG.prova.minimoTotal;
  var TOTAL_PROVA = PROVA.reduce(function (s, b) { return s + b.itens.reduce(function (t, p) { return t + p[1]; }, 0); }, 0);
  function rotBloco(b) { return /^[IVX]+$/.test(b) ? 'Bloco ' + b : b; }
  if (!CFG.prova.lingua) { var lf = document.querySelector('#lingua'); if (lf) lf.closest('.field').hidden = true; }
  var SIMULADOS = window.SIMULADOS || [];
  var POR_ID = {};
  BANCO.forEach(function (q) { POR_ID[q.id] = q; });
  db.sims = db.sims || {};   // { S01: { liq, d, ok } }

  function montarSimuladosFixos() {
    var sel = $('#prova-qual'), atual = sel.value;
    sel.innerHTML = '<option value="">Aleatória (itens ainda não respondidos)</option>' + SIMULADOS.map(function (sm) {
      var r = db.sims[sm.id];
      return '<option value="' + sm.id + '">' + esc(sm.nome) + (r ? ' — feito: ' + r.liq + ' pts' + (r.ok ? ' ✓' : ' ✗') : '') + '</option>';
    }).join('');
    if (atual) sel.value = atual;
  }
  function itensSimulado(id) {
    var sm = SIMULADOS.filter(function (x) { return x.id === id; })[0];
    if (!sm) return null;
    var base = sm.i.split(',').map(function (p) { var a = p.split(':'); return { q: POR_ID[a[0]], bloco: a.slice(1).join(':') }; });
    if (!CFG.prova.lingua) return base.filter(function (x) { return x.q; });
    var lingua = $('#lingua').value === 'Língua Espanhola' ? sm.esp : sm.ing;
    var ling = lingua.split(',').map(function (id2) { return { q: POR_ID[id2], bloco: 'I' }; });
    // língua estrangeira entra no fim do Bloco I, como na prova
    var fimI = 0; base.forEach(function (x, i) { if (x.bloco === 'I') fimI = i + 1; });
    var lista = base.slice(0, fimI).concat(ling, base.slice(fimI));
    return lista.filter(function (x) { return x.q; });
  }
  function modoAtual() { return document.querySelector('input[name=modo]:checked').value; }

  function montarProva() {
    var lingua = $('#lingua').value, lista = [];
    PROVA.forEach(function (b) {
      b.itens.forEach(function (par) {
        var disc = par[0] === 'LINGUA' ? lingua : par[0];
        var todos = BANCO.filter(function (q) { return q.disciplina === disc; });
        var pend = todos.filter(pendente);
        // só repete itens quando a disciplina não tem pendentes suficientes (fim da rodada)
        var pool = pend.length >= par[1] ? pend : todos;
        if (pool === todos) pool = pend.concat(embaralhar(todos.filter(function (q) { return !pendente(q); })).slice(0, par[1] - pend.length));
        if (MC) { embaralhar(pool).slice(0, par[1]).forEach(function (q) { lista.push({ q: q, bloco: b.bloco }); }); return; }
        // metade Certo, metade Errado (aprox.), para não favorecer chute
        var cs = embaralhar(pool.filter(function (q) { return q.gabarito === 'C'; }));
        var es = embaralhar(pool.filter(function (q) { return q.gabarito === 'E'; }));
        var nC = Math.round(par[1] / 2 + (Math.random() < 0.5 ? -0.5 : 0.5) * (par[1] % 2));
        var escolha = cs.slice(0, nC).concat(es.slice(0, par[1] - nC));
        if (escolha.length < par[1]) escolha = escolha.concat(embaralhar(pool).filter(function (q) { return escolha.indexOf(q) < 0; }).slice(0, par[1] - escolha.length));
        embaralhar(escolha).forEach(function (q) { lista.push({ q: q, bloco: b.bloco }); });
      });
    });
    return lista;
  }

  function resumoProva() {
    $('#prova-resumo').innerHTML = '<b>' + TOTAL_PROVA + ' ' + (MC ? 'questões' : 'itens') + ' · nota = ' + (CFG.formato.erroDesconta ? 'acertos − erros' : 'número de acertos') + '</b>' + PROVA.map(function (b) {
      var n = b.itens.reduce(function (s, p) { return s + p[1]; }, 0);
      return '<div style="margin-top:8px"><b>' + esc(rotBloco(b.bloco)) + '</b> (' + n + (MC ? ' questões' : ' itens') + (b.minimo != null ? ', mínimo ' + b.minimo + ' pontos' : '') + '): ' +
        b.itens.map(function (p) { return (p[0] === 'LINGUA' ? 'Língua estrangeira' : p[0]) + ' ' + p[1]; }).join(' · ') + '</div>';
    }).join('') + '<div style="margin-top:8px">' + (MINIMO_TOTAL != null ? 'Mínimo de ' + MINIMO_TOTAL + ' pontos no total. ' : '') + esc(CFG.prova.nota || '') + '</div>';
  }

  function aplicarModo() {
    var prova = modoAtual() === 'prova';
    $('#filtros').hidden = prova;
    $('#prova-opts').hidden = !prova;
    if (prova) {
      resumoProva();
      montarSimuladosFixos();
      var qual = $('#prova-qual').value;
      $('#setup-info').textContent = (qual ? 'Simulado fixo: sempre os mesmos ' + TOTAL_PROVA + (MC ? ' questões' : ' itens') + ', para você comparar sua evolução. ' :
        'Prova aleatória com ' + (MC ? 'questões' : 'itens') + ' que você ainda não respondeu. ') + (CFG.prova.tempo ? 'Tempo oficial: ' + CFG.prova.tempo + '.' : '');
      $('#setup button[type=submit]').disabled = false;
    } else atualizarInfo();
  }
  document.querySelectorAll('input[name=modo]').forEach(function (i) { i.addEventListener('change', aplicarModo); });
  $('#prova-qual').addEventListener('change', aplicarModo);

  $('#setup').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (modoAtual() === 'prova') {
      var qual = $('#prova-qual').value;
      var itens = qual ? itensSimulado(qual) : montarProva();
      iniciar(itens.map(function (x) { return x.q; }), 'prova', itens.map(function (x) { return x.bloco; }));
      S.simId = qual || null;
      return;
    }
    var qtd = +$('#quantidade').value;
    var lista = embaralhar(filtrarBanco());
    if (qtd) lista = lista.slice(0, qtd);
    iniciar(lista, document.querySelector('input[name=modo]:checked').value);
  });

  /* ---------- Sessão ---------- */
  var S = null, tick = null;

  function iniciar(lista, modo, blocos) {
    if (!lista.length) return;
    S = { lista: lista, modo: modo, blocos: blocos || null, i: 0, resp: {}, revelado: {}, inicio: Date.now(), fim: null };
    var sim = modo !== 'treino';
    $('#timer').hidden = !sim;
    $('#mapa-wrap').hidden = !sim;
    $('#branco').hidden = !sim;
    $('#finalizar').textContent = modo === 'prova' ? 'Finalizar prova' : 'Finalizar simulado';
    clearInterval(tick);
    if (sim) {
      tick = setInterval(function () { $('#timer').textContent = fmtTempo(Date.now() - S.inicio); }, 1000);
      $('#timer').textContent = '00:00';
    }
    mostrar('quiz');
    render();
  }

  function render() {
    var q = S.lista[S.i], n = S.lista.length, r = S.resp[q.id];
    $('#contador').textContent = 'Item ' + (S.i + 1) + ' de ' + n + (S.blocos ? ' · ' + rotBloco(S.blocos[S.i]) : '');
    $('#progress-bar').style.width = ((S.i + 1) / n * 100) + '%';
    $('#q-tema').textContent = S.modo === 'prova' ? q.disciplina : q.tema;
    $('#q-id').textContent = '#' + q.id;
    $('#q-fonte').textContent = q.fonte ? q.fonte + (q.ref ? ' · ' + q.ref : '') : (q.topico ? (ehExtra(q.disciplina) ? 'Matéria extra' : CFG.rotuloEdital || 'Edital') + ' · item ' + q.topico.split(' ')[0] : '');
    $('#q-fonte').hidden = !q.fonte && !q.topico;
    var nv = nivelDe(q), elNv = $('#q-nivel');
    if (elNv) {
      elNv.className = 'nivel nivel-' + nv;
      elNv.title = 'Dificuldade: ' + ROT_NIVEL[nv];
      elNv.innerHTML = '<i class="nivel-dot"></i>' + ROT_NIVEL[nv];
    }
    $('#q-texto').textContent = q.enunciado;

    var travado = S.modo === 'treino' && S.revelado[q.id];
    var box = $('#answers');
    if (q.alternativas) {
      box.className = 'answers answers-mc';
      box.innerHTML = q.alternativas.map(function (t, i) {
        var L = LETRAS[i] || String.fromCharCode(65 + i);
        var extra = travado ? (L === q.gabarito ? ' gab' : '') : '';
        return '<button class="btn-answer alt' + extra + '" data-resp="' + L + '" type="button"><kbd>' + L + '</kbd><span>' + esc(t) + '</span></button>';
      }).join('');
    } else if (!box.querySelector('[data-resp="C"]')) {
      box.className = 'answers';
      box.innerHTML = '<button class="btn-answer certo" data-resp="C" type="button"><kbd>C</kbd> Certo</button>' +
        '<button class="btn-answer errado" data-resp="E" type="button"><kbd>E</kbd> Errado</button>';
    }
    box.querySelectorAll('.btn-answer').forEach(function (b) {
      var v = b.dataset.resp;
      b.classList.toggle('sel', r === v);
      b.classList.toggle('dim', !!r && r !== v);
      b.disabled = !!travado;
    });

    var fb = $('#feedback');
    if (travado) {
      var ok = r === q.gabarito;
      fb.className = 'feedback ' + (ok ? 'ok' : 'bad');
      fb.innerHTML = '<h4>' + (ok ? '✓ Você acertou' : '✗ Você errou') + ' — gabarito: ' +
        rotResp(q.gabarito).toUpperCase() + '</h4><div class="coment-corpo">' + comentarioHtml(q.comentario) + '</div>';
      fb.hidden = false;
    } else {
      fb.hidden = true;
    }

    $('#anterior').disabled = S.i === 0;
    var ultimo = S.i === n - 1;
    if (S.modo === 'treino') {
      $('#proxima').textContent = ultimo ? 'Ver resultado' : 'Próxima';
      $('#proxima').disabled = !travado;
    } else {
      $('#proxima').textContent = ultimo ? 'Finalizar' : 'Próxima';
      $('#proxima').disabled = false;
      $('#branco').disabled = !r;
      renderMapa();
    }
  }

  function renderMapa() {
    $('#mapa').innerHTML = S.lista.map(function (q, idx) {
      var r = S.resp[q.id], nv = nivelDe(q);
      return '<button type="button" data-i="' + idx + '" title="Item ' + (idx + 1) + ' · ' + ROT_NIVEL[nv] + '" class="' + (r ? 'done ' : '') + (idx === S.i ? 'atual' : '') + '">' +
        '<i class="mapa-dot dot-' + nv + '"></i>' + (idx + 1) + '<small>' + (r || '') + '</small></button>';
    }).join('');
  }

  function responder(v) {
    var q = S.lista[S.i];
    if (S.modo === 'treino') {
      if (S.revelado[q.id]) return;
      S.resp[q.id] = v;
      S.revelado[q.id] = true;
      registrar(q, v, false);
      if (v !== q.gabarito) { separar(q, false, false); S.separadas = (S.separadas || 0) + 1; salvar(); }
      render();
    } else {
      S.resp[q.id] = S.resp[q.id] === v ? undefined : v;
      render();
    }
  }

  function registrar(q, v, emSim) {
    var s = db.q[q.id] || { t: 0, c: 0 };
    var ok = v === q.gabarito;
    s.t++; if (ok) s.c++; s.ult = ok;
    if (emSim) s.sim = 1; else s.tr = 1;
    db.q[q.id] = s;
    ciclo(q.disciplina).visto[q.id] = 1;
    var p = db.port[q.id];
    if (p) {                       // nova tentativa de um item do portfólio
      p.tent++;
      if (emSim) p.sim = 1;
      if (ok) { p.acertos++; p.rec = true; if (!p.recEm) p.recEm = Date.now(); }
      else p.rec = false;
    }
    salvar();
  }
  function separar(q, branco, emSim) {
    var p = db.port[q.id];
    if (!p) p = db.port[q.id] = { desde: Date.now(), vezes: 0, tent: 0, acertos: 0, rec: false, recEm: null };
    p.vezes++; p.ult = branco ? 'branco' : 'erro'; p.rec = false;
    if (emSim) p.sim = 1;
  }

  function avancar() {
    if (S.i < S.lista.length - 1) { S.i++; render(); }
    else finalizar();
  }

  function finalizar() {
    if (S.modo !== 'treino') {
      var brancos = S.lista.filter(function (q) { return !S.resp[q.id]; }).length;
      var msg = brancos ? 'Você deixou ' + brancos + ' item(ns) em branco. Finalizar mesmo assim?' : (S.modo === 'prova' ? 'Finalizar e corrigir a prova?' : 'Finalizar e corrigir o simulado?');
      if (!confirm(msg)) return;
      S.lista.forEach(function (q) { if (S.resp[q.id]) registrar(q, S.resp[q.id], true); });
      S.separadas = 0;
      S.lista.forEach(function (q) {
        var r = S.resp[q.id];
        if (!r || r !== q.gabarito) { separar(q, !r, true); S.separadas++; }
      });
      salvar();
    }
    clearInterval(tick);
    S.fim = Date.now();
    resultado();
  }

  /* ---------- Resultado ---------- */
  function resultado() {
    var c = 0, e = 0, b = 0, porTema = {};
    S.lista.forEach(function (q) {
      var r = S.resp[q.id];
      var chave = S.modo === 'prova' ? q.disciplina : q.tema;
      var t = porTema[chave] = porTema[chave] || { c: 0, n: 0 };
      t.n++;
      if (!r) b++;
      else if (r === q.gabarito) { c++; t.c++; }
      else e++;
    });
    var liq = notaDe(c, e), n = S.lista.length;
    var por = {};
    S.lista.forEach(function (q) {
      var k = por[q.disciplina] = por[q.disciplina] || { c: 0, e: 0, b: 0, n: 0 }, r = S.resp[q.id];
      k.n++; if (!r) k.b++; else if (r === q.gabarito) k.c++; else k.e++;
    });
    db.hist.push({ d: Date.now(), modo: S.modo, c: c, e: e, b: b, n: n, sim: S.simId || undefined, por: por });
    if (db.hist.length > 300) db.hist = db.hist.slice(-300);
    salvar();

    $('#r-liquida').textContent = liq;
    $('#r-certas').textContent = c;
    $('#r-erradas').textContent = e;
    $('#r-brancos').textContent = b;
    $('#r-tempo').textContent = fmtTempo(S.fim - S.inicio);
    var pct = Math.round((Math.max(liq, 0) / n) * 100);
    $('#r-msg').textContent = (CFG.formato.erroDesconta ? 'Nota líquida = acertos − erros. ' : 'Nota = número de acertos (erro não desconta). ') +
      'Você aproveitou ' + pct + '% do total possível (' + n + ' pontos).' +
      (CFG.formato.erroDesconta && e > 0 && b === 0 && liq < n / 2 ? ' Dica: na CEBRASPE, deixar em branco itens de que você não tem segurança pode elevar a nota.' : '') +
      (!CFG.formato.erroDesconta && b > 0 ? ' Dica: como o erro não desconta, nunca deixe questão em branco.' : '');

    renderBlocos(liq);
    var avisoPort = $('#r-port');
    if (S.modo !== 'treino' || S.separadas) {
      var txtPort = S.modo !== 'treino'
        ? '📌 As <b>' + n + '</b> questões deste ' + (S.modo === 'prova' ? 'simulado/prova' : 'simulado') + ' já estão no seu portfólio com material de estudo' +
          (S.separadas ? ' (<b>' + S.separadas + '</b> pendente' + (S.separadas === 1 ? '' : 's') + ' para revisar).' : ' (100% acertadas!).')
        : '📌 <b>' + S.separadas + '</b> ' + (S.separadas === 1 ? 'questão errada foi separada' : 'questões erradas foram separadas') + ' no seu portfólio com material de estudo.';
      avisoPort.innerHTML = txtPort + ' <button type="button" class="link-btn" id="ir-port">Abrir portfólio</button>';
      avisoPort.hidden = false;
      $('#ir-port').onclick = function () { clearInterval(tick); S = null; fecharCiclos(); abrirPortfolio(); };
    } else avisoPort.hidden = true;

    $('#r-temas').innerHTML = Object.keys(porTema).map(function (k) {
      var t = porTema[k], p = Math.round(t.c / t.n * 100);
      return '<div class="tbar"><div class="tbar-head"><span>' + esc(k) + '</span><span class="muted">' + t.c + '/' + t.n + '</span></div>' +
        '<div class="tbar-track"><div class="tbar-fill" style="width:' + p + '%"></div></div></div>';
    }).join('');

    $('#revisao').innerHTML = S.lista.map(function (q, idx) {
      var r = S.resp[q.id], cls = !r ? 'blank' : r === q.gabarito ? 'ok' : 'bad';
      var sua = !r ? 'em branco' : rotResp(r);
      return '<div class="rev ' + cls + '"><div class="rev-head"><span class="rev-meta">' + (idx + 1) + '. ' + esc(q.tema) + (q.fonte ? ' · ' + esc(q.fonte) : '') + ' · #' + q.id + ' ' + htmlNivel(q) + '</span>' +
        '<span>Sua resposta: <span class="pill ' + (cls === 'blank' ? '' : cls) + '">' + sua + '</span> · Gabarito: <b>' +
        rotResp(q.gabarito) + '</b></span></div>' +
        '<p>' + esc(q.enunciado) + '</p>' + htmlAlternativas(q, r) + '<div class="coment">' + comentarioHtml(q.comentario) + '</div></div>';
    }).join('');

    var erradas = S.lista.filter(function (q) { return S.resp[q.id] && S.resp[q.id] !== q.gabarito; });
    $('#refazer-erradas').disabled = !erradas.length;
    $('#refazer-erradas').onclick = function () { iniciar(embaralhar(erradas), S.modo === 'prova' ? 'simulado' : S.modo); };
    mostrar('result');
  }

  function renderBlocos(liq) {
    var box = $('#r-blocos');
    if (S.modo !== 'prova' || !S.blocos) { box.hidden = true; box.innerHTML = ''; return; }
    var reprovado = [];
    var html = PROVA.map(function (b) {
      var c = 0, e = 0, n = 0;
      S.lista.forEach(function (q, i) {
        if (S.blocos[i] !== b.bloco) return;
        n++;
        var r = S.resp[q.id];
        if (r) { if (r === q.gabarito) c++; else e++; }
      });
      var nota = notaDe(c, e), temMin = b.minimo != null, ok = !temMin || nota >= b.minimo;
      if (!ok) reprovado.push(rotBloco(b.bloco) + ' abaixo de ' + b.minimo);
      return '<div class="bloco ' + (ok ? 'ok' : 'bad') + '"><span><b>' + esc(rotBloco(b.bloco)) + '</b> · ' + c + ' acertos, ' + e + ' erros, ' +
        (n - c - e) + ' em branco</span><span><b>' + nota + '</b> / ' + (temMin ? 'mín. ' + b.minimo : n) + '</span><span class="st">' + (temMin ? (ok ? 'OK' : 'ABAIXO') : Math.round(c / Math.max(n, 1) * 100) + '%') + '</span></div>';
    }).join('');
    var PESOS = CFG.prova.pesos, total = TOTAL_PROVA;
    if (PESOS) {                       // pontuação com pesos por disciplina
      liq = 0; total = 0;
      S.lista.forEach(function (q) {
        var pq = PESOS[q.disciplina] || 1, r = S.resp[q.id];
        total += pq;
        if (r === q.gabarito) liq += pq; else if (r && CFG.formato.erroDesconta) liq -= pq;
      });
    }
    if (MINIMO_TOTAL != null && liq < MINIMO_TOTAL) reprovado.push('total de ' + liq + ' abaixo de ' + MINIMO_TOTAL + ' pontos');
    if (CFG.prova.naoZerar) {
      var zeradas = unicos(S.lista.map(function (q) { return q.disciplina; })).filter(function (d) {
        return !S.lista.some(function (q) { return q.disciplina === d && S.resp[q.id] === q.gabarito; });
      });
      if (zeradas.length) reprovado.push('zerou ' + zeradas.join(', '));
    }
    if (S.simId) { db.sims[S.simId] = { liq: liq, d: Date.now(), ok: !reprovado.length }; salvar(); }
    html += '<div class="veredito ' + (reprovado.length ? 'bad' : 'ok') + '">' + (reprovado.length
      ? 'Pelos critérios do edital, você seria eliminado na prova objetiva: ' + reprovado.join('; ') + '.'
      : (MINIMO_TOTAL != null || PROVA.some(function (b) { return b.minimo != null; })
        ? 'Pelos critérios do edital, você passaria na prova objetiva (nota total ' + liq + ' de ' + total + (PESOS ? ', com os pesos do edital' : '') + ').'
        : 'Nota total: ' + liq + ' de ' + TOTAL_PROVA + ' (' + Math.round(liq / TOTAL_PROVA * 100) + '%). ' + esc(CFG.prova.criterios || ''))) + '</div>';
    box.innerHTML = '<div class="blocos">' + html + '</div>';
    box.hidden = false;
  }


  /* ======================= Portfólio de erros ======================= */
  var ESTUDO = window.ESTUDO || {};
  function chaveEstudo(q) { return q.disciplina + '|' + (q.topico ? q.topico : 'tema:' + q.tema); }
  function rotuloChave(k) { var t = k.split('|')[1]; return t.indexOf('tema:') === 0 ? t.slice(5) : t; }
  function itensPortfolio() {
    return Object.keys(db.port).map(function (id) { return { q: POR_ID_GLOBAL[id], p: db.port[id] }; })
      .filter(function (x) { return x.q; });
  }
  function itensPortfolioCompleto() {
    var mapaIds = {};
    Object.keys(db.port).forEach(function (id) { mapaIds[id] = 1; });
    Object.keys(db.q).forEach(function (id) { mapaIds[id] = 1; });
    var temSimHist = (db.hist || []).some(function (h) { return h.modo !== 'treino'; });
    return Object.keys(mapaIds).map(function (id) {
      var q = POR_ID_GLOBAL[id];
      if (!q) return null;
      var p = db.port[id] || null, s = db.q[id] || null;
      var tipo = p ? (p.rec ? 'recuperada' : 'pendente') : 'acertada';
      var emSim = !!((p && p.sim) || (s && s.sim) || (temSimHist && s && !s.tr));
      return { q: q, p: p, s: s, tipo: tipo, emSim: emSim };
    }).filter(Boolean);
  }
  var POR_ID_GLOBAL = {};
  BANCO.forEach(function (q) { POR_ID_GLOBAL[q.id] = q; });
  var ORDEM_DISC = CFG.ordem || [];
  function ordemDisc(a, b) { var x = ORDEM_DISC.indexOf(a), y = ORDEM_DISC.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); }

  function htmlEstudo(k) {
    var e = ESTUDO[k];
    if (!e) return '<p class="muted">Material de estudo deste tópico ainda não disponível.</p>';
    var lista = function (titulo, arr, cls) {
      return arr && arr.length ? '<h4 class="' + cls + '">' + titulo + '</h4><ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
    };
    return '<div class="estudo"><p class="estudo-resumo">' + esc(e.resumo) + '</p>' +
      lista('📘 Pontos-chave', e.pontos, 'h-pontos') + lista('💡 Macetes', e.macetes, 'h-macetes') +
      lista('🎯 Dicas de prova', e.dicas, 'h-dicas') + lista('⚠️ Pegadinhas da banca', e.pegadinhas, 'h-pegadinhas') + '</div>';
  }

  function abrirPortfolio() { renderPortfolio(); mostrar('portfolio'); }

  function renderPortfolio() {
    var todos = itensPortfolioCompleto();
    var erros = itensPortfolio();
    var pend = erros.filter(function (x) { return !x.p.rec; }), recup = erros.length - pend.length;
    var dominadas = todos.filter(function (x) { return x.tipo !== 'pendente'; }).length;
    $('#port-stats').innerHTML =
      '<div class="stat"><b>' + todos.length + '</b><small>questões feitas no portfólio</small></div>' +
      '<div class="stat"><b>' + pend.length + '</b><small>pendentes (erradas / em branco)</small></div>' +
      '<div class="stat"><b>' + dominadas + '</b><small>acertadas ou recuperadas</small></div>' +
      '<div class="stat"><b>' + (erros.length ? Math.round(recup / erros.length * 100) + '%' : '—') + '</b><small>taxa de recuperação dos erros</small></div>';

    var selD = $('#port-disc'), atualD = selD.value;
    var discs = unicos(todos.map(function (x) { return x.q.disciplina; })).sort(ordemDisc);
    selD.innerHTML = '<option value="">Todas as disciplinas (' + todos.length + ')</option>' + discs.map(function (d) {
      var totD = todos.filter(function (x) { return x.q.disciplina === d; }).length;
      var n = todos.filter(function (x) { return x.q.disciplina === d && x.tipo === 'pendente'; }).length;
      return '<option value="' + esc(d) + '">' + esc(d) + ' (' + totD + ' feitas · ' + n + ' pend.)</option>';
    }).join('');
    if (discs.indexOf(atualD) >= 0) selD.value = atualD;

    var status = $('#port-status').value, d = selD.value;
    var vis = todos.filter(function (x) {
      if (d && x.q.disciplina !== d) return false;
      if (status === 'simulados') return x.emSim;
      if (status === 'pendentes') return x.tipo === 'pendente';
      if (status === 'recuperadas') return x.tipo === 'recuperada';
      if (status === 'acertadas') return x.tipo === 'acertada';
      return true;
    });
    var pendBase = todos.filter(function (x) { return (!d || x.q.disciplina === d) && x.tipo === 'pendente'; });
    $('#port-treinar').disabled = !pendBase.length;
    $('#port-treinar').textContent = 'Treinar ' + pendBase.length + ' pendente' + (pendBase.length === 1 ? '' : 's') + ' (modo treino)';

    if (!todos.length) {
      $('#port-lista').innerHTML = '<div class="card vazio"><h3>Seu portfólio está vazio</h3><p class="muted">Resolva questões no simulado, na prova completa ou no treino. Todas as questões feitas aparecem aqui agrupadas por tópico e com material de estudo.</p></div>';
      return;
    }
    if (!vis.length) { $('#port-lista').innerHTML = '<p class="muted">Nenhuma questão com esses filtros.</p>'; return; }

    // agrupa disciplina > tópico
    var grupos = {};
    vis.forEach(function (x) {
      var g = grupos[x.q.disciplina] = grupos[x.q.disciplina] || {};
      var k = chaveEstudo(x.q);
      (g[k] = g[k] || []).push(x);
    });
    var html = Object.keys(grupos).sort(ordemDisc).map(function (disc) {
      var topicos = Object.keys(grupos[disc]).sort(function (a, b) {
        return grupos[disc][b].filter(function (x) { return x.tipo === 'pendente'; }).length - grupos[disc][a].filter(function (x) { return x.tipo === 'pendente'; }).length ||
          rotuloChave(a).localeCompare(rotuloChave(b), 'pt-BR', { numeric: true });
      });
      return '<section class="port-disc"><h2>' + esc(disc) + '</h2>' + topicos.map(function (k) {
        var itens = grupos[disc][k], np = itens.filter(function (x) { return x.tipo === 'pendente'; }).length;
        return '<article class="card port-top"><div class="port-top-head"><div><h3>' + esc(rotuloChave(k)) + '</h3>' +
          '<span class="muted">' + itens.length + ' feita' + (itens.length === 1 ? '' : 's') + ' · ' +
          (np ? '<b class="txt-bad">' + np + ' pendente' + (np === 1 ? '' : 's') + '</b>' : '<b class="txt-ok">em dia (' + itens.length + ' dominada' + (itens.length === 1 ? '' : 's') + ')</b>') + '</span></div>' +
          '<button type="button" class="btn btn-sm" data-treinar="' + esc(k) + '"' + (np ? '' : ' disabled') + '>Treinar pendentes</button></div>' +
          '<details class="port-det" open><summary>Material de estudo</summary>' + htmlEstudo(k) + '</details>' +
          '<details class="port-det"><summary>Questões (' + itens.length + ')</summary>' + itens.map(function (x) {
            var q = x.q, p = x.p, s = x.s;
            var okCard = x.tipo !== 'pendente';
            var selo = x.tipo === 'recuperada'
              ? '<span class="pill ok">Recuperada</span> · errou ' + p.vezes + 'x · acertou depois'
              : x.tipo === 'acertada'
                ? '<span class="pill ok">Acertada</span>' + (s ? ' · ' + s.c + '/' + s.t + ' acertos' : '') + (x.emSim ? ' · Simulado/Prova' : '')
                : '<span class="pill bad">' + (p.ult === 'branco' ? 'Em branco' : 'Errada') + '</span> · separada ' + p.vezes + 'x' + (p.tent ? ' · tentativas depois: ' + p.tent : '');
            return '<div class="rev ' + (okCard ? 'ok' : 'bad') + '"><div class="rev-head"><span class="rev-meta">#' + q.id + (q.fonte ? ' · ' + esc(q.fonte) : '') + ' ' + htmlNivel(q) + '</span>' +
              '<span>' + selo + '</span></div>' +
              '<p>' + esc(q.enunciado) + '</p>' + htmlAlternativas(q) + '<p class="coment"><b>Gabarito: ' + rotResp(q.gabarito) + '</b></p><div class="coment">' + comentarioHtml(q.comentario) + '</div></div>';
          }).join('') + '</details></article>';
      }).join('') + '</section>';
    }).join('');
    $('#port-lista').innerHTML = html;
    $('#port-lista').querySelectorAll('[data-treinar]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-treinar');
        var lista = itensPortfolio().filter(function (x) { return !x.p.rec && chaveEstudo(x.q) === k; }).map(function (x) { return x.q; });
        iniciar(embaralhar(lista), 'treino');
      };
    });
  }
  $('#port-disc').addEventListener('change', renderPortfolio);
  $('#port-status').addEventListener('change', renderPortfolio);
  $('#port-treinar').addEventListener('click', function () {
    var d = $('#port-disc').value;
    var lista = itensPortfolio().filter(function (x) { return !x.p.rec && (!d || x.q.disciplina === d); }).map(function (x) { return x.q; });
    iniciar(embaralhar(lista), 'treino');
  });

  /* ======================= Painel de evolução ======================= */
  function svgLinhas(series, opts) {
    // series: [{ nome, cls, pts: [{ y, rot }] }] — eixo x = ordem; eixo y de 0 a yMax
    var W = 640, H = 240, L = 44, R = 16, T = 16, B = 34;
    var n = Math.max.apply(null, series.map(function (s) { return s.pts.length; }));
    var yMax = opts.yMax, yMin = opts.yMin || 0;
    var x = function (i) { return L + (n <= 1 ? (W - L - R) / 2 : i * (W - L - R) / (n - 1)); };
    var y = function (v) { return T + (1 - (v - yMin) / (yMax - yMin)) * (H - T - B); };
    var g = '';
    opts.ticks.forEach(function (t) {
      g += '<line class="grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y(t) + '" y2="' + y(t) + '"/>' +
        '<text class="ax" x="' + (L - 8) + '" y="' + (y(t) + 4) + '" text-anchor="end">' + opts.fmt(t) + '</text>';
    });
    var passo = Math.max(1, Math.ceil(n / 8));
    for (var i = 0; i < n; i += passo) g += '<text class="ax" x="' + x(i) + '" y="' + (H - 12) + '" text-anchor="middle">' + (opts.xRot ? opts.xRot(i) : i + 1) + '</text>';
    series.forEach(function (s) {
      var d = s.pts.map(function (p, i) { return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.y).toFixed(1); }).join(' ');
      g += '<path class="ln ' + s.cls + '" d="' + d + '"/>';
      s.pts.forEach(function (p, i) {
        g += '<g class="pt"><circle class="hit" cx="' + x(i) + '" cy="' + y(p.y) + '" r="12"/><circle class="dot ' + s.cls + '" cx="' + x(i) + '" cy="' + y(p.y) + '" r="4.5"/>' +
          '<title>' + esc(p.rot) + '</title></g>';
      });
      var u = s.pts[s.pts.length - 1];
      if (u && series.length > 1) g += '<text class="lbl" x="' + Math.min(x(s.pts.length - 1) + 8, W - R) + '" y="' + (y(u.y) - 8) + '" text-anchor="end">' + esc(s.nome) + '</text>';
    });
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opts.titulo) + '">' + g + '</svg>';
  }
  function legenda(series) {
    return series.length > 1 ? '<div class="legenda">' + series.map(function (s) { return '<span><i class="sw ' + s.cls + '"></i>' + esc(s.nome) + '</span>'; }).join('') + '</div>' : '';
  }
  function media(arr) { return arr.length ? arr.reduce(function (a, b) { return a + b; }, 0) / arr.length : 0; }
  function sinal(v) { return (v > 0 ? '+' : '') + v; }

  function abrirEvolucao() { renderEvolucao(); mostrar('evolucao'); }

  function renderEvolucao() {
    var provas = db.hist.filter(function (h) { return h.modo !== 'treino' && h.n; });
    var aprov = provas.map(function (h) { return Math.round(notaDe(h.c, h.e) / h.n * 1000) / 10; });
    var port = itensPortfolio(), recup = port.filter(function (x) { return x.p.rec; }).length;
    var taxaRec = port.length ? Math.round(recup / port.length * 100) : null;
    var k = Math.min(3, Math.floor(aprov.length / 2));
    var melhora = k ? Math.round((media(aprov.slice(-k)) - media(aprov.slice(0, k))) * 10) / 10 : null;
    var melhor = aprov.length ? Math.max.apply(null, aprov) : null;

    $('#evo-stats').innerHTML =
      '<div class="stat"><b>' + (taxaRec === null ? '—' : taxaRec + '%') + '</b><small>dos erros separados já recuperados (' + recup + ' de ' + port.length + ')</small></div>' +
      '<div class="stat"><b class="' + (melhora > 0 ? 'txt-ok' : melhora < 0 ? 'txt-bad' : '') + '">' + (melhora === null ? '—' : sinal(melhora) + ' p.p.') + '</b><small>melhoria geral: ' + (k > 1 ? 'média das ' + k + ' últimas provas × ' + k + ' primeiras' : 'última prova × primeira') + '</small></div>' +
      '<div class="stat"><b>' + provas.length + '</b><small>simulados e provas feitos</small></div>' +
      '<div class="stat"><b>' + (melhor === null ? '—' : melhor + '%') + '</b><small>melhor aproveitamento (nota líquida ÷ itens)</small></div>';

    var boxPizza = $('#evo-pizza');
    if (boxPizza) boxPizza.innerHTML = blocoPizzaHtml(statsNivelDeStore(db), 'taxa');

    // Gráfico 1: aproveitamento por prova
    var c1 = $('#evo-chart1');
    if (provas.length < 2) {
      c1.innerHTML = '<p class="muted vazio-graf">Faça pelo menos 2 simulados ou provas para ver a curva de evolução.</p>';
    } else {
      var yMin = Math.min(0, Math.floor(Math.min.apply(null, aprov) / 25) * 25);
      var ticks = []; for (var t = yMin; t <= 100; t += 25) ticks.push(t);
      c1.innerHTML = svgLinhas([{ nome: 'Aproveitamento', cls: 's1', pts: provas.map(function (h, i) {
        return { y: aprov[i], rot: (h.sim ? 'Simulado ' + h.sim.slice(1) : h.modo === 'prova' ? 'Prova completa' : 'Simulado') + ' · ' +
          new Date(h.d).toLocaleDateString('pt-BR') + ' · ' + aprov[i] + '% (' + notaDe(h.c, h.e) + ' pts de ' + h.n + ')' };
      }) }], { yMax: 100, yMin: yMin, ticks: ticks, fmt: function (v) { return v + '%'; }, titulo: 'Aproveitamento por simulado ou prova' });
    }

    // Gráfico 2: separadas × recuperadas (acumulado por dia)
    var c2 = $('#evo-chart2');
    if (!port.length) {
      c2.innerHTML = '<p class="muted vazio-graf">Sem erros separados ainda.</p>';
    } else {
      var dia = function (ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };
      var dias = unicos(port.map(function (x) { return dia(x.p.desde); }).concat(port.filter(function (x) { return x.p.recEm; }).map(function (x) { return dia(x.p.recEm); }))).sort();
      var sep = dias.map(function (d) { return port.filter(function (x) { return dia(x.p.desde) <= d; }).length; });
      var rec = dias.map(function (d) { return port.filter(function (x) { return x.p.recEm && dia(x.p.recEm) <= d; }).length; });
      var max = Math.max.apply(null, sep), passo = Math.max(1, Math.ceil(max / 4 / 5) * 5), tk = [];
      for (var v = 0; v <= max + passo - 1; v += passo) tk.push(v);
      var fd = function (i) { return new Date(dias[i]).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); };
      var series = [
        { nome: 'Separadas', cls: 's2', pts: sep.map(function (v2, i) { return { y: v2, rot: fd(i) + ': ' + v2 + ' separadas (acumulado)' }; }) },
        { nome: 'Recuperadas', cls: 's1', pts: rec.map(function (v2, i) { return { y: v2, rot: fd(i) + ': ' + v2 + ' recuperadas (acumulado)' }; }) }
      ];
      c2.innerHTML = legenda(series) + svgLinhas(series, { yMax: tk[tk.length - 1] || 1, ticks: tk, fmt: function (v3) { return v3; }, xRot: fd, titulo: 'Questões separadas e recuperadas' });
    }

    // Tabela por disciplina: primeiras × últimas provas
    var comPor = provas.filter(function (h) { return h.por; });
    var linhas = ORDEM_DISC.map(function (d) {
      var hs = comPor.filter(function (h) { return h.por[d] && h.por[d].n; });
      var pend = port.filter(function (x) { return x.q.disciplina === d && !x.p.rec; }).length;
      if (!hs.length && !pend) return '';
      var taxa = function (arr) {
        var c = 0, n = 0; arr.forEach(function (h) { c += h.por[d].c; n += h.por[d].n; });
        return n ? Math.round(c / n * 100) : null;
      };
      var meio = Math.ceil(hs.length / 2);
      var ini = hs.length >= 2 ? taxa(hs.slice(0, meio)) : taxa(hs), fim = hs.length >= 2 ? taxa(hs.slice(meio)) : null;
      var dv = ini !== null && fim !== null ? fim - ini : null;
      return '<tr><td>' + esc(d) + '</td><td class="c">' + (ini === null ? '—' : ini + '%') + '</td><td class="c">' + (fim === null ? '—' : fim + '%') +
        '</td><td class="c ' + (dv > 0 ? 'txt-ok' : dv < 0 ? 'txt-bad' : '') + '">' + (dv === null ? '—' : sinal(dv) + ' p.p.') + '</td><td class="c">' + pend + '</td></tr>';
    }).join('');
    $('#evo-tabela').innerHTML = linhas ? '<div class="table-wrap"><table><thead><tr><th>Disciplina</th><th>Acerto nas primeiras</th><th>Acerto nas últimas</th><th>Variação</th><th>Pendentes</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' +
      '<p class="muted nota">"Primeiras" e "últimas" dividem ao meio os seus simulados e provas que tiveram essa disciplina. Acerto = acertos ÷ itens (brancos contam como não acertados).</p>'
      : '<p class="muted">Faça simulados ou provas para ver a evolução por disciplina.</p>';

    // Tópicos críticos
    var cont = {};
    port.filter(function (x) { return !x.p.rec; }).forEach(function (x) { var kk = chaveEstudo(x.q); cont[kk] = (cont[kk] || 0) + 1; });
    var top = Object.keys(cont).sort(function (a, b) { return cont[b] - cont[a]; }).slice(0, 8);
    $('#evo-criticos').innerHTML = top.length ? '<ol class="criticos">' + top.map(function (kk) {
      return '<li><span><b>' + esc(rotuloChave(kk)) + '</b> <span class="muted">· ' + esc(kk.split('|')[0]) + '</span></span><span class="txt-bad">' + cont[kk] + ' pendente' + (cont[kk] === 1 ? '' : 's') + '</span></li>';
    }).join('') + '</ol>' : '<p class="muted">Nenhum tópico com pendências. 👏</p>';
  }

  /* ======================= Painel de Pizza por Concurso e Dificuldade ======================= */
  var LISTA_CONCURSOS = [
    { id: 'prf', sigla: 'PRF', nome: 'PRF — Policial Rodoviário Federal', store: 'prf-simulador-v1', href: 'index.html' },
    { id: 'prfadm', sigla: 'PRF Adm', nome: 'PRF — Agente Administrativo', store: 'prfadm-simulador-v1', href: 'prfadm.html' },
    { id: 'pf', sigla: 'PF', nome: 'Polícia Federal — Agente', store: 'pf-simulador-v1', href: 'pf.html' },
    { id: 'abin', sigla: 'ABIN', nome: 'ABIN — Agente de Inteligência', store: 'abin-simulador-v1', href: 'abin.html' },
    { id: 'anpd', sigla: 'ANPD', nome: 'ANPD — Especialista (Dados e Regulação)', store: 'anpd-simulador-v1', href: 'anpd.html' },
    { id: 'gcmangra', sigla: 'GCM Angra', nome: 'GCM Angra dos Reis — Guarda Municipal', store: 'gcmangra-simulador-v1', href: 'gcmangra.html' },
    { id: 'pcmg', sigla: 'PCMG', nome: 'PCMG — Investigador de Polícia', store: 'pcmg-simulador-v1', href: 'pcmg.html' },
    { id: 'pcerj', sigla: 'PCERJ', nome: 'PCERJ — Investigador Policial', store: 'pcerj-simulador-v1', href: 'pcerj.html' },
    { id: 'trt', sigla: 'TRT RJ', nome: 'TRT-1 (RJ) — Polícia Judicial', store: 'trt-simulador-v1', href: 'trt.html' },
    { id: 'trf', sigla: 'TRF RJ', nome: 'TRF-2 (RJ/ES) — Polícia Judicial', store: 'trf-simulador-v1', href: 'trf.html' }
  ];
  var COR_NIVEL = { facil: '#2563eb', medio: '#16a34a', dificil: '#dc2626' };
  var modoPizzaAtual = 'taxa'; // 'taxa' (% de acerto de cada nível) | 'volume' (distribuição dos acertos)

  function lerStoreConcurso(storeKey) {
    if (storeKey === STORE) return db;
    try { return JSON.parse(localStorage.getItem(storeKey)) || {}; } catch (e) { return {}; }
  }
  function statsNivelDeStore(raw) {
    var qMap = (raw && raw.q) || {};
    var st = {
      facil: { q: 0, t: 0, c: 0, pct: null },
      medio: { q: 0, t: 0, c: 0, pct: null },
      dificil: { q: 0, t: 0, c: 0, pct: null },
      totQ: 0, totT: 0, totC: 0, totPct: null,
      provas: ((raw && raw.hist) || []).filter(function (h) { return h.modo !== 'treino'; }).length
    };
    Object.keys(qMap).forEach(function (id) {
      var s = qMap[id];
      if (!s || !s.t) return;
      var nv = nivelPorId(id) || (POR_ID_GLOBAL[id] && POR_ID_GLOBAL[id].nivel) || 'medio';
      if (!st[nv]) nv = 'medio';
      st[nv].q++; st[nv].t += s.t; st[nv].c += s.c;
      st.totQ++; st.totT += s.t; st.totC += s.c;
    });
    ['facil', 'medio', 'dificil'].forEach(function (nv) {
      if (st[nv].t > 0) st[nv].pct = Math.round(st[nv].c / st[nv].t * 100);
    });
    if (st.totT > 0) st.totPct = Math.round(st.totC / st.totT * 100);
    return st;
  }

  function svgPizza(st, modo) {
    var cx = 80, cy = 80, r = 70;
    var fatias = ['facil', 'medio', 'dificil'].map(function (nv) {
      var d = st[nv];
      var val = modo === 'volume' ? d.c : (d.pct || 0);
      return { nv: nv, val: val, d: d, cor: COR_NIVEL[nv], rot: ROT_NIVEL[nv] };
    }).filter(function (f) { return f.val > 0; });
    var soma = fatias.reduce(function (s, f) { return s + f.val; }, 0);

    if (!soma) {
      var msg = st.totT ? '0% acertos' : 'Sem dados';
      return '<svg class="pizza-svg" viewBox="0 0 160 160" role="img" aria-label="Gráfico de pizza sem acertos registrados">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="pie-empty"/>' +
        '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" class="pie-empty-txt">' + msg + '</text></svg>';
    }
    var g = '';
    if (fatias.length === 1) {
      var f0 = fatias[0];
      var lbl0 = modo === 'volume' ? '100%' : f0.d.pct + '%';
      g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f0.cor + '" class="pie-slice">' +
        '<title>' + esc(f0.rot + ': ' + f0.d.pct + '% de acerto (' + f0.d.c + '/' + f0.d.t + ')') + '</title></circle>' +
        '<text x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle" class="pie-lbl">' + lbl0 + '</text>';
    } else {
      var ang = -Math.PI / 2;
      fatias.forEach(function (f) {
        var frac = f.val / soma, delta = frac * Math.PI * 2;
        var a1 = ang, a2 = ang + delta, mid = a1 + delta / 2;
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var large = delta > Math.PI ? 1 : 0;
        var dPath = 'M ' + cx + ' ' + cy + ' L ' + x1.toFixed(2) + ' ' + y1.toFixed(2) +
          ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + ' Z';
        var tip = f.rot + ': ' + f.d.pct + '% de acerto (' + f.d.c + ' acertos em ' + f.d.t + ' tentativas)';
        g += '<path d="' + dPath + '" fill="' + f.cor + '" class="pie-slice"><title>' + esc(tip) + '</title></path>';
        if (frac >= 0.13) {
          var lx = cx + r * 0.58 * Math.cos(mid), ly = cy + r * 0.58 * Math.sin(mid) + 4;
          var txt = modo === 'volume' ? Math.round(frac * 100) + '%' : f.d.pct + '%';
          g += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" class="pie-lbl">' + txt + '</text>';
        }
        ang = a2;
      });
    }
    return '<svg class="pizza-svg" viewBox="0 0 160 160" role="img" aria-label="Gráfico de pizza de acertos por dificuldade">' + g + '</svg>';
  }

  function blocoPizzaHtml(st, modo) {
    return '<div class="pizza-wrap">' + svgPizza(st, modo) +
      '<div class="pizza-leg">' + ['facil', 'medio', 'dificil'].map(function (nv) {
        var d = st[nv], pctTxt = d.pct === null ? '—' : d.pct + '%';
        return '<div class="pizza-row"><div class="pizza-row-head">' +
          '<span class="pizza-row-lbl"><i class="nivel-dot dot-' + nv + '"></i>' + ROT_NIVEL[nv] + '</span>' +
          '<span><b>' + pctTxt + '</b> <span class="muted">(' + d.c + '/' + d.t + ')</span></span></div>' +
          '<div class="pizza-bar"><div class="bar-' + nv + '" style="width:' + (d.pct || 0) + '%"></div></div></div>';
      }).join('') + '</div></div>';
  }

  function abrirPainel() { renderPainel(); mostrar('painel'); }

  function renderPainel() {
    var box = $('#painel-conteudo');
    if (!box) return;
    var dados = LISTA_CONCURSOS.map(function (c) {
      return { info: c, st: statsNivelDeStore(lerStoreConcurso(c.store)), atual: c.id === CFG.id };
    });
    var glob = { facil: { c: 0, t: 0 }, medio: { c: 0, t: 0 }, dificil: { c: 0, t: 0 }, totC: 0, totT: 0, ativos: 0 };
    dados.forEach(function (x) {
      if (x.st.totT > 0) glob.ativos++;
      glob.totC += x.st.totC; glob.totT += x.st.totT;
      ['facil', 'medio', 'dificil'].forEach(function (nv) { glob[nv].c += x.st[nv].c; glob[nv].t += x.st[nv].t; });
    });
    // Ordena: concurso atual primeiro, depois os que já têm questões respondidas, depois os demais na ordem do menu
    var ordenados = dados.filter(function (x) { return x.atual; })
      .concat(dados.filter(function (x) { return !x.atual && x.st.totT > 0; }))
      .concat(dados.filter(function (x) { return !x.atual && x.st.totT === 0; }));

    var pctDe = function (o) { return o.t ? Math.round(o.c / o.t * 100) + '%' : '—'; };

    box.innerHTML =
      '<div class="hero"><h1>Painel por concurso — Acertos por dificuldade</h1>' +
      '<p>Gráfico de pizza para cada um dos 10 concursos comparando o seu percentual de acertos em questões <b>Fáceis (azul)</b>, <b>Médias (verde)</b> e <b>Difíceis (vermelho)</b>.</p></div>' +
      '<div class="stat-grid stat-grid-4">' +
        '<div class="stat"><b>' + (glob.totT ? Math.round(glob.totC / glob.totT * 100) + '%' : '—') + '</b><small>acerto geral (' + glob.totC + '/' + glob.totT + ' em ' + glob.ativos + ' concurso' + (glob.ativos === 1 ? '' : 's') + ')</small></div>' +
        '<div class="stat"><b>' + pctDe(glob.facil) + '</b><small><i class="nivel-dot dot-facil"></i> Fácil (' + glob.facil.c + '/' + glob.facil.t + ')</small></div>' +
        '<div class="stat"><b>' + pctDe(glob.medio) + '</b><small><i class="nivel-dot dot-medio"></i> Médio (' + glob.medio.c + '/' + glob.medio.t + ')</small></div>' +
        '<div class="stat"><b>' + pctDe(glob.dificil) + '</b><small><i class="nivel-dot dot-dificil"></i> Difícil (' + glob.dificil.c + '/' + glob.dificil.t + ')</small></div>' +
      '</div>' +
      '<div class="painel-bar">' +
        '<span class="muted" style="font-size:.88rem">' + (modoPizzaAtual === 'taxa' ? 'Fatias proporcionais à <b>taxa de acerto (%)</b> em cada nível.' : 'Fatias proporcionais ao <b>volume de acertos</b> vindos de cada nível.') + '</span>' +
        '<div class="taf-seg" role="group" aria-label="Modo do gráfico de pizza">' +
          '<button type="button" data-mp="taxa" class="' + (modoPizzaAtual === 'taxa' ? 'ativo' : '') + '">% de acerto</button>' +
          '<button type="button" data-mp="volume" class="' + (modoPizzaAtual === 'volume' ? 'ativo' : '') + '">Volume de acertos</button>' +
        '</div>' +
      '</div>' +
      '<div class="painel-grid">' + ordenados.map(function (x) {
        var c = x.info, st = x.st;
        return '<article class="card painel-card' + (x.atual ? ' atual' : '') + '">' +
          '<div class="painel-head"><div><h3>' + esc(c.sigla) + (x.atual ? ' <span class="tag">Atual</span>' : '') + '</h3>' +
            '<small>' + esc(c.nome) + '</small></div>' +
            '<span class="tag">' + (st.totPct === null ? '0%' : st.totPct + '% geral') + '</span></div>' +
          blocoPizzaHtml(st, modoPizzaAtual) +
          '<div class="painel-foot"><span>' + st.totQ + ' ' + (st.totQ === 1 ? 'questão feita' : 'questões feitas') + ' · ' + st.provas + ' ' + (st.provas === 1 ? 'simulado' : 'simulados') + '</span>' +
            (x.atual ? '<a href="#" data-ir-simular="1">Treinar agora →</a>' : '<a href="' + esc(c.href) + '">Abrir ' + esc(c.sigla) + ' →</a>') +
          '</div></article>';
      }).join('') + '</div>';

    box.querySelectorAll('[data-mp]').forEach(function (b) {
      b.onclick = function () { modoPizzaAtual = b.dataset.mp; renderPainel(); };
    });
    var irSim = box.querySelector('[data-ir-simular]');
    if (irSim) irSim.onclick = function (ev) { ev.preventDefault(); montarStats(); aplicarModo(); mostrar('home'); };
  }

  document.querySelectorAll('.topnav [data-view]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (S && !$('#view-quiz').hidden && !confirm('Sair da sessão atual? O progresso desta sessão será descartado.')) return;
      clearInterval(tick); S = null; fecharCiclos();
      var v = a.dataset.view;
      if (v === 'portfolio') abrirPortfolio();
      else if (v === 'painel') abrirPainel();
      else if (v === 'evolucao') abrirEvolucao();
      else if (v === 'edital') { renderEdital(); mostrar('edital'); }
      else if (v === 'taf') { renderTaf(); mostrar('taf'); }
      else if (v === 'agenda') { renderAgenda(); mostrar('agenda'); }
      else { montarStats(); aplicarModo(); mostrar('home'); }
    });
  });

  /* ---------- Eventos ---------- */
  $('#answers').addEventListener('click', function (ev) {
    var b = ev.target.closest('.btn-answer');
    if (b && !b.disabled) responder(b.dataset.resp);
  });
  $('#proxima').addEventListener('click', avancar);
  $('#anterior').addEventListener('click', function () { if (S.i > 0) { S.i--; render(); } });
  $('#branco').addEventListener('click', function () { delete S.resp[S.lista[S.i].id]; render(); });
  $('#finalizar').addEventListener('click', finalizar);
  $('#mapa').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    S.i = +b.dataset.i; render();
  });
  function voltarInicio() {
    clearInterval(tick); S = null;
    fecharCiclos(); montarStats(); aplicarModo(); mostrar('home');
  }
  $('#sair').addEventListener('click', function () {
    if (confirm('Sair da sessão atual? O progresso desta sessão será descartado.')) voltarInicio();
  });
  $('#nova').addEventListener('click', voltarInicio);
  $('#brand').addEventListener('click', function (ev) {
    ev.preventDefault();
    if (!S || $('#view-quiz').hidden || confirm('Sair da sessão atual?')) voltarInicio();
  });

  document.addEventListener('keydown', function (ev) {
    if (!S || $('#view-quiz').hidden || ev.metaKey || ev.ctrlKey || ev.altKey) return;
    var k = ev.key.toLowerCase();
    if (k === 'enter' && document.activeElement && document.activeElement.tagName === 'BUTTON') return;
    var q0 = S.lista[S.i];
    if (q0 && q0.alternativas) {
      var idx = LETRAS.map(function (x) { return x.toLowerCase(); }).indexOf(k);
      if (idx >= 0 && idx < q0.alternativas.length) { responder(LETRAS[idx]); return; }
    }
    if (q0 && !q0.alternativas && k === 'c') responder('C');
    else if (q0 && !q0.alternativas && k === 'e') responder('E');
    else if (k === 'arrowright' || k === 'enter') { if (!$('#proxima').disabled) avancar(); }
    else if (k === 'arrowleft') { if (S.i > 0) { S.i--; render(); } }
  });

  /* ---------- Identidade do concurso ---------- */
  function aplicarIdentidade() {
    document.querySelectorAll('.concursos a').forEach(function (a) { a.classList.toggle('ativo', a.dataset.c === CFG.id); });
    var nt = $('#nav-taf');
    if (nt && (window.TAF || (window.ESTRUTURA && window.ESTRUTURA.taf))) nt.hidden = false;
    var T = CFG.textos;
    if (!T) return;
    document.title = T.titulo || document.title;
    $('#brand-mark').textContent = CFG.sigla;
    $('#brand-sub').textContent = T.sub || '';
    $('#hero-titulo').textContent = T.heroTitulo || '';
    $('#hero-texto').innerHTML = T.heroTexto || '';
    $('#rodape').textContent = T.rodape || '';
    var ed = $('#nav-edital');
    if (window.ESTRUTURA) {
      ed.setAttribute('href', '#'); ed.dataset.view = 'edital';
      ed.addEventListener('click', function (ev) {
        ev.preventDefault();
        if (S && !$('#view-quiz').hidden && !confirm('Sair da sessão atual? O progresso desta sessão será descartado.')) return;
        clearInterval(tick); S = null; fecharCiclos(); renderEdital(); mostrar('edital');
      });
    }
  }
  /* ---------- TAF e Checklist (window.TAF ou window.ESTRUTURA.taf) ---------- */
  function renderTaf() {
    var T = window.TAF || (window.ESTRUTURA && window.ESTRUTURA.taf);
    var box = $('#taf-conteudo');
    if (!T || !box) return;
    db.taf = db.taf || { sexo: 'M', ex: {}, check: {} };
    var st = db.taf;
    st.ex = st.ex || {}; st.check = st.check || {};
    var sexo = st.sexo === 'F' ? 'F' : 'M';
    var totItens = T.exercicios.length + T.checklist.length;
    var feitosEx = T.exercicios.filter(function (x) { return st.ex[x.id] && st.ex[x.id].ok; }).length;
    var feitosCk = T.checklist.filter(function (x) { return !!st.check[x.id]; }).length;
    var pct = totItens ? Math.round((feitosEx + feitosCk) / totItens * 100) : 0;

    box.innerHTML =
      '<div class="hero"><h1>' + esc(T.titulo) + '</h1><p>' + esc(T.resumo) + '</p></div>' +
      '<div class="card">' +
        '<div class="taf-topo">' +
          '<div class="taf-seg" role="group" aria-label="Categoria do índice">' +
            '<button type="button" data-sexo="M" class="' + (sexo === 'M' ? 'ativo' : '') + '">Masculino</button>' +
            '<button type="button" data-sexo="F" class="' + (sexo === 'F' ? 'ativo' : '') + '">Feminino</button>' +
          '</div>' +
          '<button type="button" class="link-btn" id="taf-reset" style="margin:0">Zerar checklist</button>' +
        '</div>' +
        '<div class="taf-prog">' +
          '<div class="taf-prog-head"><span><b>Progresso geral:</b> ' + (feitosEx + feitosCk) + ' de ' + totItens + ' itens confirmados</span><span><b>' + pct + '%</b></span></div>' +
          '<div class="tbar-track"><div class="tbar-fill" style="width:' + pct + '%"></div></div>' +
        '</div>' +
      '</div>' +
      '<h2 class="section-title">Exercícios e índices mínimos (' + (sexo === 'M' ? 'Masculino' : 'Feminino') + ')</h2>' +
      '<div class="taf-grid">' + T.exercicios.map(function (x) {
        var cur = st.ex[x.id] || {};
        var ok = !!cur.ok;
        var ind = sexo === 'M' ? x.indiceM : x.indiceF;
        var tipo = sexo === 'M' ? x.tipoM : x.tipoF;
        var ph = sexo === 'M' ? x.placeholderM : x.placeholderF;
        return '<article class="card taf-card' + (ok ? ' ok' : '') + '">' +
          '<div class="taf-card-head"><h3>' + esc(x.nome) + '</h3><span class="tag">' + esc(tipo) + '</span></div>' +
          '<div class="taf-indice">' + esc(ind) + '</div>' +
          '<p class="taf-regras">' + esc(x.regras) + '</p>' +
          '<div class="taf-marca-row">' +
            '<label class="taf-check"><input type="checkbox" data-ex="' + esc(x.id) + '"' + (ok ? ' checked' : '') + '><span>' + (ok ? 'Índice batido!' : 'Confirmar treino') + '</span></label>' +
            '<input type="text" class="taf-marca" data-marca="' + esc(x.id) + '" placeholder="' + esc(ph) + '" value="' + esc(cur.marca || '') + '" aria-label="Minha melhor marca em ' + esc(x.nome) + '">' +
          '</div></article>';
      }).join('') + '</div>' +
      '<div class="card"><h2>Checklist de documentos e regras do dia</h2><ul class="taf-list">' + T.checklist.map(function (c) {
        var ok = !!st.check[c.id];
        return '<li class="' + (ok ? 'ok' : '') + '"><input type="checkbox" id="tck-' + esc(c.id) + '" data-ck="' + esc(c.id) + '"' + (ok ? ' checked' : '') + '>' +
          '<label for="tck-' + esc(c.id) + '">' + esc(c.texto) + '</label></li>';
      }).join('') + '</ul></div>' +
      (T.regras && T.regras.length ? '<div class="card" style="margin-top:14px"><h2>Regras eliminatórias importantes</h2><ul class="edital-top">' + T.regras.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div>' : '');

    box.querySelectorAll('[data-sexo]').forEach(function (b) {
      b.onclick = function () { st.sexo = b.dataset.sexo; salvar(); renderTaf(); };
    });
    box.querySelectorAll('[data-ex]').forEach(function (i) {
      i.onchange = function () {
        var id = i.dataset.ex;
        st.ex[id] = st.ex[id] || {};
        st.ex[id].ok = i.checked;
        salvar(); renderTaf();
      };
    });
    box.querySelectorAll('[data-marca]').forEach(function (i) {
      i.oninput = function () {
        var id = i.dataset.marca;
        st.ex[id] = st.ex[id] || {};
        st.ex[id].marca = i.value;
        salvar();
      };
    });
    box.querySelectorAll('[data-ck]').forEach(function (i) {
      i.onchange = function () { st.check[i.dataset.ck] = i.checked; salvar(); renderTaf(); };
    });
    var rst = $('#taf-reset');
    if (rst) rst.onclick = function () {
      if (confirm('Zerar todos os itens e marcas do checklist do TAF?')) {
        db.taf = { sexo: sexo, ex: {}, check: {} }; salvar(); renderTaf();
      }
    };
  }
  /* ---------- Agenda das próximas provas (js/agenda.js) ---------- */
  function renderAgenda() {
    var A = window.AGENDA;
    if (!A) return;
    var atual = CFG.id || 'prf';
    var dias = Math.floor((Date.now() - new Date(A.atualizado + 'T12:00:00').getTime()) / 864e5);
    var itens = A.itens.filter(function (x) { return x.id === atual; }).concat(A.itens.filter(function (x) { return x.id !== atual; }));
    var cartao = function (x) {
      var meu = x.id === atual;
      return '<article class="card ag' + (meu ? ' ag-atual' : '') + '"><div class="ag-topo"><h2>' + esc(x.sigla) + '</h2><span class="ag-st ' + esc(x.situacao) + '">' + esc(x.rotulo) + '</span></div>' +
        '<p class="muted ag-cargo">' + esc(x.cargo) + '</p>' +
        '<dl><dt>Prova</dt><dd class="ag-prova">' + esc(x.prova) + '</dd><dt>Edital</dt><dd>' + esc(x.edital) + '</dd><dt>Vagas</dt><dd>' + esc(x.vagas) + '</dd><dt>Banca</dt><dd>' + esc(x.banca) + '</dd><dt>Falta</dt><dd>' + esc(x.falta) + '</dd></dl>' +
        '<p>' + esc(x.resumo) + '</p>' +
        '<p class="muted ag-fontes">Fontes: ' + x.fontes.map(function (f) { return '<a href="' + esc(f[1]) + '" target="_blank" rel="noopener">' + esc(f[0]) + '</a>'; }).join(' · ') + '</p>' +
        (meu ? '' : '<p class="ag-ir"><a href="' + (x.id === 'prf' ? 'index' : esc(x.id)) + '.html">Treinar para ' + esc(x.sigla) + ' →</a></p>') + '</article>';
    };
    $('#agenda-conteudo').innerHTML = '<div class="hero"><h1>Agenda das próximas provas</h1><p>Nenhum destes concursos tem edital publicado ou data de prova marcada. As datas de prova são estimativas nossas, feitas a partir das notícias citadas: confirme sempre no Diário Oficial e no site do órgão.</p>' +
      '<p class="muted">Atualizado em ' + A.atualizado.split('-').reverse().join('/') + '.' + (dias > 60 ? ' <b class="txt-bad">Faz ' + dias + ' dias: as previsões podem ter mudado.</b>' : '') + '</p></div>' +
      '<div class="ag-grade">' + itens.map(cartao).join('') + '</div>';
  }
  function renderEdital() {
    var E = window.ESTRUTURA;
    if (!E) return;
    var linhas = [];
    (E.blocos || []).forEach(function (b) {
      (b.disciplinas || []).forEach(function (d) {
        var lg = d.nome === 'LINGUA', n = BANCO.filter(function (q) { return lg ? /^Língua (Inglesa|Espanhola)$/.test(q.disciplina) : q.disciplina === d.nome; }).length;
        linhas.push('<tr><td>' + esc(b.nome) + '</td><td><b>' + esc(lg ? 'Língua Inglesa ou Espanhola' : d.nome) + '</b></td><td class="c">' + (d.questoes || '—') + '</td><td class="c">' + n + '</td></tr>');
      });
    });
    var topicos = '';
    (E.blocos || []).forEach(function (b) {
      (b.disciplinas || []).forEach(function (d) {
        topicos += '<details class="port-det"><summary>' + esc(d.nome === 'LINGUA' ? 'Língua Inglesa ou Espanhola' : d.nome) + ' (' + (d.topicos || []).length + ' tópicos)</summary><ul class="edital-top">' +
          (d.topicos || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></details>';
      });
    });
    $('#edital-conteudo').innerHTML = '<h1>' + esc(E.nome) + '</h1>' +
      '<p class="lead">Banca: <b>' + esc(E.banca || '—') + '</b> · Edital: ' + esc(E.edital || '—') + ' · Prova: ' + esc(String(E.anoProva || '—')) +
      ' · ' + (E.totalQuestoes || '—') + ' questões · ' + (E.formato && E.formato.tipo === 'multipla' ? 'múltipla escolha (' + (E.formato.alternativas || []).join(', ') + ')' : 'Certo/Errado') +
      (E.formato && E.formato.erroDesconta ? ', erro desconta' : ', erro não desconta') + '.</p>' +
      (E.criterios ? '<p class="muted">' + esc(E.criterios) + '</p>' : '') +
      '<h2>Distribuição das questões</h2><div class="table-wrap"><table><thead><tr><th>Bloco</th><th>Disciplina</th><th>Na prova</th><th>No simulador</th></tr></thead><tbody>' + linhas.join('') + '</tbody></table></div>' +
      (E.extras && E.extras.length ? '<h2>Matéria extra, fora do edital</h2><ul>' + E.extras.map(function (x) {
        return '<li><b>' + esc(x.nome) + '</b> (' + (TOTAL_DISC[x.nome] || 0) + ' questões). ' + esc(x.nota || '') + '</li>';
      }).join('') + '</ul>' : '') +
      (E.estilo && E.estilo.length ? '<h2>Como a banca cobra</h2><ul>' + E.estilo.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
      '<h2>Conteúdo programático</h2>' + topicos +
      (E.fontes && E.fontes.length ? '<h2>Fontes</h2><ul class="fontes">' + E.fontes.map(function (f) { return '<li><a href="' + esc(f) + '" target="_blank" rel="noopener">' + esc(f) + '</a></li>'; }).join('') + '</ul>' : '');
  }

  aplicarIdentidade();
  fecharCiclos();
  montarDisciplinas();
  montarStats();
  aplicarModo();
})();
