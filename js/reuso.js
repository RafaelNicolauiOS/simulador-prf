/* Reaproveita questões e material de estudo de outro concurso do mesmo formato.
 * window.CONCURSO.reuso = [{ de, disciplina, para, topicos? (regex) }] */
(function () {
  var C = window.CONCURSO, R = (C && C.reuso) || [];
  if (!R.length) return;
  var E = window.ESTUDO = window.ESTUDO || {}, novas = [];
  (window.QUESTOES || []).forEach(function (q) {
    var r = R.filter(function (x) {
      return x.de === (q.concurso || 'prf') && x.disciplina === q.disciplina && (!x.topicos || new RegExp(x.topicos).test(q.topico || ''));
    })[0];
    if (!r) return;
    var n = {};
    for (var k in q) n[k] = q[k];
    n.id = C.id.toUpperCase() + '_' + q.id; n.concurso = C.id; n.disciplina = r.para;
    novas.push(n);
    var suf = '|' + (q.topico || 'tema:' + q.tema);
    if (!E[r.para + suf] && E[q.disciplina + suf]) E[r.para + suf] = E[q.disciplina + suf];
  });
  window.QUESTOES = window.QUESTOES.concat(novas);
})();
