/* Questões inéditas no estilo IDIB (múltipla escolha A–E) — GCM Angra dos Reis 2026
 * Conhecimentos Gerais específicos do edital: Direito Adm/Constitucional (RJU Lei 412/1995,
 * Setor Nuclear, Livro Azul, SUSP, CTN art. 78, Bens Públicos) e Informática com LGPD (25 questões) */
window.QUESTOES = (window.QUESTOES || []).concat([
  // Tópico 2.1: RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear (10 questões)
  { id: 'ANG-GER-001', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'RJU Angra (Lei 412/1995) e CF art. 41', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Considerando o Regime Jurídico Único de Angra dos Reis (Lei Municipal nº 412/1995, arts. 6º a 16) e o art. 41 da Constituição Federal cobrados no edital, a investidura em cargo público ocorre com a:',
    alternativas: [
      'publicação oficial do edital de homologação final do concurso público no Boletim Oficial do Município de Angra dos Reis.',
      'edição do ato administrativo de nomeação por portaria do Prefeito, independentemente de assinatura ulterior de termo formal.',
      'posse, adquirindo o servidor efetivo estabilidade após três anos de efetivo exercício e avaliação especial de desempenho.',
      'entrada em efetivo exercício funcional na repartição, momento exato em que a estabilidade constitucional é adquirida de imediato.',
      'matrícula e inscrição definitiva do candidato convocado na etapa do Curso de Formação Específica da Guarda Civil Municipal.'
    ], gabarito: 'C',
    comentario: 'Gabarito: C.\nA nomeação é forma originária de provimento, a INVESTIDURA ocorre com a POSSE, e o exercício é o efetivo desempenho das atribuições do cargo. Conforme o art. 41 da CF (expressamente indicado pelo edital para estabilidade e estágio probatório), são estáveis após 3 anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público, mediante avaliação especial de desempenho.\n• A, B, D e E: confundem homologação, provimento, investidura e exercício.\nDica de prova: Provimento = Nomeação; Investidura = Posse; Desempenho = Exercício; Estabilidade = 3 anos + avaliação!' },
  { id: 'ANG-GER-002', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Formas de provimento', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'No regime estatutário dos servidores públicos (Lei Municipal nº 412/1995 e jurisprudência constitucional), o retorno à atividade de servidor estável anteriormente demitido, quando invalidada a sua demissão por decisão administrativa ou judicial, denomina-se:',
    alternativas: [
      'readaptação funcional.',
      'reversão compulsória de aposentadoria por insubsistência médica.',
      'recondução originária ao cargo efetivo anteriormente ocupado.',
      'reintegração, com ressarcimento de todas as vantagens.',
      'aproveitamento obrigatório imediato de servidor em disponibilidade.'
    ], gabarito: 'D',
    comentario: 'Gabarito: D.\nReintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado (ou resultante de sua transformação), quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens (CF, art. 41, § 2º).\n• A: readaptação = limitação física/mental.\n• B: reversão = volta do aposentado.\n• C: recondução = volta do estável ao cargo anterior (inabilitação em estágio probatório de outro cargo ou reintegração do anterior ocupante).\n• E: aproveitamento = volta do disponível.\nDica de prova: ReINtegração = INvalidação da demissão!' },
  { id: 'ANG-GER-003', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Lei do SUSP (Lei 13.675/2015)', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'De acordo com a Lei Federal nº 13.675/2015, que institui o Sistema Único de Segurança Pública (SUSP), as Guardas Municipais integram o SUSP na condição de:',
    alternativas: [
      'órgãos extraordinários de natureza privada contratados temporariamente mediante portaria do Ministério da Defesa.',
      'órgãos centrais de coordenação estratégica superior dotados de poder correicional sobre as polícias civis estaduais.',
      'unidades auxiliares exclusivas da Defesa Civil municipal legalmente impedidas de realizar patrulhamento ostensivo urbano.',
      'entidades meramente consultivas sem legitimidade para participar de operações integradas de prevenção à violência local e proteção patrimonial.',
      'integrantes operacionais do sistema, atuando de forma cooperativa, sistêmica e harmoniosa com os demais órgãos de segurança.'
    ], gabarito: 'E',
    comentario: 'Gabarito: E.\nO art. 9º, § 2º, VII, da Lei nº 13.675/2015 inclui expressamente as guardas municipais como integrantes operacionais do SUSP, sob coordenação do Ministério da Justiça e Segurança Pública, respeitadas as competências constitucionais de cada ente.\n• A, B, C e D: distorcem a posição legal das guardas municipais no SUSP.\nDica de prova: o STF (ADPF 995) reafirmou que as Guardas Municipais integram o Sistema de Segurança Pública!' },
  { id: 'ANG-GER-004', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Livro Azul das Guardas Municipais', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Segundo o Livro Azul das Guardas Municipais do Brasil (MJSP, dezembro/2019), a filosofia central que orienta a organização e atuação moderna das guardas municipais no espaço urbano é:',
    alternativas: [
      'a prevenção primária e secundária da violência, a proximidade comunitária, a mediação de conflitos e a gestão integrada local.',
      'o policiamento exclusivamente repressivo pós-delito sem contato comunitário.',
      'a substituição integral das atribuições constitucionais das Forças Armadas na vigilância de fronteiras e na defesa externa soberana.',
      'a priorização absoluta de metas arrecadatórias de multas administrativas sobre a proteção preventiva dos direitos fundamentais.',
      'a militarização rígida do quadro funcional municipal com aplicação direta do regulamento disciplinar punitivo do Exército Brasileiro.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\nO Livro Azul das Guardas Municipais (MJSP, 2019) estrutura a doutrina nacional das GCMs sobre policiamento comunitário/de proximidade, prevenção primária e secundária, mediação pacífica de conflitos, uso de dados/diagnóstico local e integração no SUSP.\n• B, C, D e E: contrariam frontalmente as diretrizes do Livro Azul e da Lei 13.022/2014.\nDica de prova: excelente repertório técnico para citar também na Prova de Redação da GCM Angra!' },
  { id: 'ANG-GER-005', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'CF art. 144 — Segurança Pública e Viária', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'À luz do art. 144, §§ 8º e 10, da Constituição Federal, assinale a opção correta sobre os Municípios e a segurança viária:',
    alternativas: [
      'Os Municípios brasileiros com mais de cem mil habitantes são obrigados pela Constituição a instituir guardas municipais armadas em até dois anos.',
      'A segurança viária compreende educação, engenharia e fiscalização de trânsito para mobilidade eficiente, competindo nos Municípios aos órgãos executivos e seus agentes.',
      'A segurança viária em todo o território nacional compete privativamente à Polícia Rodoviária Federal, inclusive no interior das vias urbanas e rurais municipais.',
      'Os agentes de trânsito dos órgãos executivos municipais dispensam estruturação em carreira, podendo ser livremente nomeados em cargos comissionados puros.',
      'As guardas municipais previstas no § 8º destinam-se constitucionalmente à presidência de inquéritos policiais e à apuração de crimes militares estaduais.'
    ], gabarito: 'B',
    comentario: 'Gabarito: B.\nReproduz o art. 144, § 10, I e II, da CF (incluído pela EC 82/2014), exigindo estruturação em carreira na forma da lei. Já o § 8º estabelece que os Municípios PODERÃO (faculdade, não obrigação) constituir guardas municipais destinadas à proteção de seus bens, serviços e instalações, conforme dispuser a lei.\n• A: é faculdade (“poderão”), não obrigação.\n• C, D e E: violam o texto constitucional.\nDica de prova: lembre do tripé da segurança viária no § 10: Educação, Engenharia e Fiscalização!' },
  { id: 'ANG-GER-006', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'CF art. 225 — Mata Atlântica, Zona Costeira e Usinas', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Nos termos do art. 225, §§ 4º e 6º, da Constituição Federal (cobrados expressamente no edital de Angra dos Reis), assinale a alternativa correta:',
    alternativas: [
      'A Mata Atlântica e a Zona Costeira constituem bens dominicais desafetados, excluídos do regime constitucional especial de proteção ambiental.',
      'A localização geográfica de novas usinas termonucleares no litoral brasileiro é definida soberanamente por decreto autônomo do prefeito do município.',
      'A Mata Atlântica, a Serra do Mar e a Zona Costeira são patrimônio nacional, e as usinas que operem com reator nuclear terão localização definida em lei federal.',
      'As condutas e atividades consideradas lesivas ao meio ambiente sujeitam apenas pessoas físicas infratoras a sanções penais, ficando excluídas as pessoas jurídicas.',
      'As terras devolutas arrecadadas que sejam necessárias à proteção dos ecossistemas naturais costeiros são livremente alienáveis mediante leilão municipal.'
    ], gabarito: 'C',
    comentario: 'Gabarito: C.\nÉ a combinação fiel dos §§ 4º e 6º do art. 225 da CF — ambos cirurgicamente selecionados no edital por retratarem a geografia e a realidade de Angra dos Reis (Mata Atlântica + Serra do Mar + Zona Costeira + Usinas Nucleares)!\n• A, B, D e E: contrariam os §§ 3º, 4º, 5º e 6º do art. 225 da CF.\nDica de prova: “patrimônio nacional” não transfere a propriedade privada automaticamente à União, mas submete o uso às condições legais de preservação ambiental.' },
  { id: 'ANG-GER-007', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Setor Nuclear — Rejeitos Radioativos (Lei 10.308/2001)', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Conforme a Lei Federal nº 10.308/2001 (depósitos de rejeitos radioativos) e a Constituição Federal, a responsabilidade civil por danos nucleares caracteriza-se por ser:',
    alternativas: [
      'estritamente subjetiva, exigindo que os moradores atingidos comprovem em juízo o dolo direto do operador técnico do depósito.',
      'inexistente na esfera cível sempre que o depósito intermediário estiver localizado dentro do perímetro da própria central nuclear.',
      'transferida integralmente para o orçamento próprio da Guarda Civil Municipal do município limítrofe em caso de vazamento costeiro.',
      'objetiva, isto é, independe da existência de culpa, nos termos do art. 21, XXIII, "d", da Constituição Federal e da lei especial.',
      'limitada exclusivamente ao ressarcimento de danos materiais causados a embarcações pesqueiras inscritas na capitania dos portos.'
    ], gabarito: 'D',
    comentario: 'Gabarito: D.\nTanto o art. 21, XXIII, "d", da CF quanto a Lei nº 10.308/2001 consagram que a responsabilidade civil por danos nucleares INDEPENDE da existência de culpa (responsabilidade objetiva).\n• A, B, C e E: afrontam a regra constitucional expressa.\nDica de prova: na CF art. 21, XXIII, "d", a responsabilidade civil por danos nucleares é sempre OBJETIVA!' },
  { id: 'ANG-GER-008', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Setor Nuclear — Minérios Nucleares (Lei 14.514/2022 e CF)', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Sobre o monopólio constitucional da União relativo a minérios nucleares (CF, art. 177, V) e o objeto da Lei Federal nº 14.514/2022 (Indústrias Nucleares do Brasil — INB), assinale a afirmativa correta:',
    alternativas: [
      'A pesquisa, a lavra, o enriquecimento, o reprocessamento, a industrialização e o comércio de minérios nucleares e derivados constituem monopólio da União.',
      'Qualquer empresa mineradora privada com alvará municipal pode lavrar, enriquecer e exportar urânio livremente sem fiscalização ou controle federal.',
      'A Lei Federal nº 14.514/2022 extinguiu por completo o monopólio nuclear da União e transferiu a titularidade das reservas minerais aos Estados costeiros.',
      'Os municípios litorâneos onde há usinas instaladas detêm a propriedade originária constitucional sobre todas as jazidas subterrâneas de urânio e tório.',
      'A comercialização e a utilização de radioisótopos destinados a diagnóstico e pesquisa médica são integralmente vedadas no território brasileiro pela Constituição.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\nÉ a literalidade do art. 177, V, da Constituição Federal. A Lei nº 14.514/2022 disciplina a atuação da empresa pública federal INB na pesquisa, lavra e comercialização de minérios nucleares sob o monopólio da União (admitindo formas contratuais específicas com a INB sem quebrar o monopólio constitucional da União).\n• B, C, D e E: contrariam o art. 177, V, e o art. 21, XXIII, "b" e "c", da CF.\nDica de prova: com as EC 49/2006 e EC 118/2022, radioisótopos de uso médico/industrial têm regime de permissão/autorização no art. 21, XXIII, mas minérios nucleares continuam monopólio da União!' },
  { id: 'ANG-GER-009', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Município na Constituição (arts. 29 a 31)', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Nos termos dos arts. 29 e 31 da Constituição Federal, a Lei Orgânica do Município e a fiscalização financeira e orçamentária municipal obedecem às seguintes regras:',
    alternativas: [
      'A Lei Orgânica é aprovada em turno único por maioria simples dos vereadores presentes e encaminhada para sanção expressa do Governador do Estado.',
      'Cada Município com população superior a duzentos mil habitantes pode instituir seu próprio Tribunal de Contas Municipal mediante lei ordinária local.',
      'O parecer prévio emitido pelo Tribunal de Contas sobre as contas anuais do Prefeito deixa de prevalecer por voto da maioria simples da Câmara Municipal.',
      'Compete privativamente à União legislar sobre todos os assuntos de interesse local e promover o adequado ordenamento territorial do uso e ocupação do solo urbano municipal.',
      'A Lei Orgânica é votada em dois turnos, com interstício mínimo de dez dias, aprovada por dois terços da Câmara, vedada a criação de Tribunais de Contas Municipais.'
    ], gabarito: 'E',
    comentario: 'Gabarito: E.\nReúne duas regras clássicas dos arts. 29, caput, e 31, § 4º, da CF: Lei Orgânica = 2 turnos + interstício mínimo de 10 dias + 2/3 da Câmara (promulgada pela própria Câmara, sem sanção do Prefeito nem Governador); e é VEDADA a criação de novos Tribunais, Conselhos ou órgãos de Contas Municipais.\n• A: errada — 2 turnos, 2/3, promulgada pela Câmara.\n• B: errada — expressamente vedado pelo art. 31, § 4º.\n• C: errada — exige decisão de 2/3 dos membros da Câmara (art. 31, § 2º).\n• D: errada — interesse local e uso/ocupação do solo urbano competem ao Município (art. 30, I e VIII).\nDica de prova: grave o “2 – 10 – 2/3” da Lei Orgânica Municipal!' },
  { id: 'ANG-GER-010', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'CF art. 5º — Inviolabilidade de Domicílio', topico: '2.1 RJU Angra (Lei 412/1995), Livro Azul, SUSP e Setor Nuclear',
    enunciado: 'Pelo art. 5º, XI, da Constituição Federal, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, SALVO:',
    alternativas: [
      'em qualquer horário do dia ou da noite para cumprir mandado judicial.',
      'em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
      'mediante ordem administrativa escrita expedida pelo secretário municipal de segurança pública para vistoria durante o período noturno.',
      'exclusivamente durante o período diurno, mesmo diante de situações emergenciais de incêndio, desabamento, inundação ou socorro a ferido.',
      'para fiscalização rotineira de posturas edilícias e cobrança de tributos municipais atrasados durante a noite, independentemente de ordem judicial.'
    ], gabarito: 'B',
    comentario: 'Gabarito: B.\nLiteralidade do art. 5º, XI, da CF: sem consentimento do morador, só se entra: (1) a qualquer hora (dia ou noite) em flagrante delito, desastre ou para prestar socorro; (2) apenas DURANTE O DIA, por determinação judicial.\n• A: ordem judicial nunca autoriza ingresso noturno.\n• C, D e E: afrontam a garantia constitucional.\nDica de prova: Ordem judicial = SÓ DE DIA; Flagrante, Desastre ou Socorro = DIA OU NOITE!' },

  // Tópico 2.2: Poder de polícia (CTN art. 78), bens públicos e improbidade (8 questões)
  { id: 'ANG-GER-011', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Poder de Polícia — CTN art. 78', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'O edital da GCM Angra indica expressamente o art. 78 do Código Tributário Nacional (Lei nº 5.172/1966) para conceituar poder de polícia. Segundo esse dispositivo e a doutrina administrativa, são atributos clássicos do poder de polícia:',
    alternativas: [
      'discricionariedade, autoexecutoriedade e coercibilidade.',
      'vitaliciedade, inamovibilidade e irredutibilidade.',
      'subordinação penal, tipicidade estrita fechada e dependência judicial prévia.',
      'gratuidade obrigatória, irrevogabilidade absoluta e delegação ampla de multas.',
      'pessoalidade subjetiva, sigilo administrativo perpétuo e imprescritibilidade.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\nOs três atributos clássicos do poder de polícia (expressamente nomeados no Anexo II do edital!) são: Discricionariedade, Autoexecutoriedade e Coercibilidade (mnemônico DAC). O art. 78 do CTN define poder de polícia como a atividade da administração pública que, limitando ou disciplinando direito, interesse ou liberdade, regula a prática de ato ou abstenção de fato, em razão de interesse público.\n• B: garantias da magistratura/MP.\n• C, D e E: atributos falsos.\nDica de prova: lembre do mnemônico DAC — Discricionariedade, Autoexecutoriedade e Coercibilidade (com exceções vinculadas, como a licença para construir/dirigir!).' },
  { id: 'ANG-GER-012', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Ciclo de Polícia', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'Na teoria das quatro fases do ciclo de polícia (ordem de polícia, consentimento de polícia, fiscalização de polícia e sanção de polícia), conforme entendimento do STF (Tema 532), é VEDADO delegar a pessoas jurídicas de direito privado puramente particulares (fora da Administração indireta):',
    alternativas: [
      'a simples instalação física e a manutenção técnica preventiva de equipamentos fotográficos de medição de velocidade sob supervisão de órgão público.',
      'o fornecimento licitado de sistemas informatizados de apoio operacional destinados ao armazenamento e processamento de dados cadastrais municipais.',
      'as fases de ordem de polícia (legislação) e de sanção de polícia a particulares comuns, restritas à atuação estatal (salvo estatais não concorrenciais no Tema 532).',
      'a execução de serviços auxiliares terceirizados de conservação, vigilância patrimonial desarmada, portaria e limpeza predial contínua nas sedes administrativas municipais.',
      'a operação material de caminhões-guincho credenciados para remoção física de veículos previamente autuados por agente público competente.'
    ], gabarito: 'C',
    comentario: 'Gabarito: C.\nA ordem de polícia é sempre indelegável (decorre da lei). No Tema 532 (RE 633.782), o STF admitiu a delegação das fases de consentimento e fiscalização, e até de aplicação de multa de trânsito (sanção), APENAS a pessoas jurídicas de direito privado integrantes da Administração Pública Indireta (estatais) de capital majoritariamente público que prestem exclusivamente serviço público em regime não concorrencial — jamais a empresas privadas comuns.\n• A, B, D e E: são meros atos materiais preparatórios ou de apoio técnico, não poder decisório de polícia.\nDica de prova: decore as 4 fases do ciclo de polícia: Ordem → Consentimento → Fiscalização → Sanção.' },
  { id: 'ANG-GER-013', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Bens Públicos — Código Civil arts. 98 a 103', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'À luz dos arts. 99 a 102 do Código Civil (correlacionados pelo edital ao art. 4º, parágrafo único, da Lei nº 13.022/2014), uma praça pública, o edifício-sede onde funciona uma escola municipal e um terreno municipal desafetado sem destinação pública atual classificam-se, respectivamente, como bens:',
    alternativas: [
      'de uso especial, de uso comum e dominicais, sujeitos a usucapião.',
      'de uso comum do povo, de uso especial e dominicais, não estando nenhum dos três sujeito a usucapião.',
      'dominicais, de uso comum do povo e de uso especial, sendo os dois primeiros livremente alienáveis independentemente de desafetação prévia.',
      'de uso comum do povo, dominicais e de uso especial, podendo qualquer deles sofrer penhora judicial direta para pagamento de dívida comum.',
      'particulares municipais, autárquicos especiais e de uso coletivo restrito, alienáveis por simples portaria sem autorização legislativa.'
    ], gabarito: 'B',
    comentario: 'Gabarito: B.\nPelo art. 99 do Código Civil: I — uso comum do povo (rios, mares, estradas, ruas e praças); II — uso especial (edifícios ou terrenos destinados a serviço ou estabelecimento da administração, como escolas e postos de saúde); III — dominicais (patrimônio das pessoas jurídicas de direito público sem afetação atual). Pelo art. 102 do CC (e arts. 183, § 3º, e 191, p. único, da CF), OS BENS PÚBLICOS NÃO ESTÃO SUJEITOS A USUCAPIÃO (nem mesmo os dominicais!).\n• A, C, D e E: erram a classificação ou admitem usucapião/penhora/alienação livre.\nDica de prova: a GCM protege TODOS os três tipos (uso comum, uso especial e dominiais — art. 4º, p. único, da Lei 13.022/2014)!' },
  { id: 'ANG-GER-014', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Uso de Bens Públicos por Particulares', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'No Direito Administrativo, os instrumentos clássicos de outorga de uso privativo de bem público a particular — autorização de uso, permissão de uso e concessão de uso — distinguem-se porque:',
    alternativas: [
      'a autorização de uso constitui contrato administrativo bilateral solene com prazo mínimo obrigatório de trinta anos para grandes concessões.',
      'a concessão administrativa de uso transfere de forma perpétua e definitiva o domínio imobiliário registral do bem público ao particular.',
      'a permissão simples de uso sem prazo certo é absolutamente irrevogável, gerando indenização integral mesmo quando revogada por interesse público.',
      'a autorização e a permissão de uso são atos administrativos unilaterais, discricionários e precários, ao passo que a concessão de uso é contrato bilateral.',
      'nenhum bem público classificado como de uso comum do povo admite cobrança de retribuição pecuniária, pedágio ou tarifa de manutenção pelo Poder Público municipal.'
    ], gabarito: 'D',
    comentario: 'Gabarito: D.\nAutorização de uso = ato unilateral, discricionário e precário (interesse predominantemente particular/curtíssima duração, como fechar rua para evento curto); Permissão de uso = ato unilateral, discricionário e precário (interesse público + particular, ex.: banca de jornal/quiosque); Concessão de uso = CONTRATO administrativo bilateral, para usos de maior vulto e estabilidade (exigindo licitação).\n• A, B, C: invertem as naturezas jurídicas.\n• E: o art. 103 do CC diz que o uso comum dos bens públicos pode ser gratuito OU retribuído.\nDica de prova: Autorização e Permissão de uso de bem público = ATOS precários; Concessão de uso = CONTRATO.' },
  { id: 'ANG-GER-015', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Improbidade Administrativa (Lei 8.429/1992)', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'De acordo com a Lei nº 8.429/1992 (atualizada pela Lei nº 14.230/2021, arts. 1º e 11), sobre o elemento subjetivo e os atos de improbidade administrativa que atentam contra os princípios da Administração Pública, é correto afirmar que:',
    alternativas: [
      'a lesão ao erário (art. 10) continua punível a título de culpa grave.',
      'qualquer ilegalidade formal ou atraso involuntário no cumprimento de prazo administrativo configura automaticamente improbidade dolosa do art. 11.',
      'o simples exercício regular da função pública, mesmo sem demonstração de conduta dolosa específica, autoriza responsabilização objetiva do agente.',
      'a sanção judicial de suspensão dos direitos políticos aplicável às condutas previstas no art. 11 foi ampliada para o patamar máximo de vinte anos.',
      'todos os atos de improbidade (arts. 9º, 10 e 11) exigem conduta dolosa, e o rol de condutas do art. 11 passou a ser taxativo.'
    ], gabarito: 'E',
    comentario: 'Gabarito: E.\nApós a Lei nº 14.230/2021: (1) NÃO existe mais improbidade culposa em nenhuma modalidade — exige-se sempre DOLO (art. 1º, §§ 1º a 3º); e (2) o rol do art. 11 (violação a princípios) deixou de ser exemplificativo e passou a ser TAXATIVO (“caracterizada por uma das seguintes condutas”), sem suspensão de direitos políticos no art. 11 (art. 12, III: multa até 24× a remuneração e proibição de contratar até 4 anos).\n• A, B, C e D: teses superadas ou sanções erradas.\nDica de prova: no art. 11 atualizado, o rol é TAXATIVO e NÃO há mais suspensão de direitos políticos nem perda da função!' },
  { id: 'ANG-GER-016', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Responsabilidade Civil do Estado (CF art. 37, § 6º)', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'Durante ronda oficial, uma viatura da Guarda Municipal avança sinal vermelho sem acionamento de sirene ou giroflex e sem situação de emergência, colidindo com o carro de um morador estacionado regularmente. Nos termos do art. 37, § 6º, da Constituição Federal:',
    alternativas: [
      'o Município responde objetivamente pelo dano causado por seu agente nessa qualidade, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
      'o proprietário do veículo atingido só poderá obter indenização judicial do Município caso demonstre previamente em juízo a intenção dolosa deliberada do guarda condutor.',
      'a ação judicial indenizatória deve ser proposta pelo particular obrigatoriamente de forma direta e exclusiva contra a pessoa física do servidor motorista.',
      'aplica-se na hipótese a teoria do risco integral absoluto, que proíbe o Município de invocar culpa exclusiva da vítima ou força maior em acidentes viários.',
      'o exercício do direito de regresso da Fazenda Pública municipal contra o servidor causador do sinistro prescinde da comprovação de conduta dolosa ou culposa.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\nPelo art. 37, § 6º, da CF, as pessoas jurídicas de direito público respondem OBJETIVAMENTE (teoria do risco administrativo, que admite excludentes como culpa exclusiva da vítima e força maior), assegurado o direito de regresso contra o agente causador do dano, cuja responsabilidade na ação regressiva é SUBJETIVA (depende de dolo ou culpa). Além disso, pelo STF (Tema 940 — dupla garantia), a vítima deve acionar o Estado, e não diretamente o agente público.\n• B, C, D e E: invertem as regras constitucionais e do STF.\nDica de prova: Estado → Vítima = Objetiva; Estado → Agente (regresso) = Subjetiva (dolo ou culpa)!' },
  { id: 'ANG-GER-017', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Atos Administrativos — Anulação e Revogação', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'Pelo princípio da autotutela administrativa (Súmula 473 do STF), a diferença essencial entre anulação e revogação do ato administrativo reside no fato de que:',
    alternativas: [
      'a revogação incide sobre atos administrativos eivados de vício de legalidade, produzindo efeitos retroativos (ex tunc) e podendo ser decretada diretamente pelo Poder Judiciário.',
      'a anulação decorre de ilegalidade (ex tunc, pela Administração ou Judiciário), e a revogação recai sobre ato válido discricionário por mérito (ex nunc, só Administração).',
      'os atos administrativos estritamente vinculados e os atos materiais já integralmente exauridos são livremente revogáveis pela chefia imediata a qualquer tempo.',
      'a anulação de ato administrativo ilegal jamais precisa observar os direitos adquiridos de terceiros nem franquear contraditório prévio aos destinatários de boa-fé.',
      'apenas a Mesa Diretora do Poder Legislativo municipal detém competência constitucional para anular atos administrativos ilegais editados pelo Poder Executivo.'
    ], gabarito: 'B',
    comentario: 'Gabarito: B.\nSíntese perfeita da Súmula 473 do STF: Anulação = vício de legalidade, efeito retroativo (ex tunc), feita pela Administração ou pelo Judiciário (provocado). Revogação = ato válido discricionário que se tornou inconveniente/inoportuno, efeito não retroativo (ex nunc), feita EXCLUSIVAMENTE pela Administração que o praticou.\n• A, C, D e E: invertem efeitos, competências ou limites da revogação.\nDica de prova: Atos vinculados, consumados/exauridos ou que geraram direito adquirido NÃO podem ser revogados!' },
  { id: 'ANG-GER-018', concurso: 'gcmangra', disciplina: 'Noções de Direito Administrativo e Constitucional', tema: 'Abuso de Poder Administrativo', topico: '2.2 Poder de polícia (CTN art. 78), bens públicos e improbidade',
    enunciado: 'Na dimensão administrativa do abuso de poder, quando uma autoridade possui competência legal para remover servidores, mas remove um guarda municipal exclusivamente para puni-lo por desavença pessoal vizinha, resta configurado:',
    alternativas: [
      'excesso de poder administrativo, caracterizado sempre que o agente público atua fora dos limites materiais de competência fixados na legislação municipal.',
      'exercício regular e legítimo do poder hierárquico-disciplinar, cujo mérito administrativo é absolutamente insuscetível de controle judicial de legalidade.',
      'desvio de poder (ou desvio de finalidade), pois o agente atuou dentro de sua competência formal, mas afastou-se do interesse público e do fim legal do ato.',
      'convalidação tácita automática do ato de remoção em virtude do atributo da presunção absoluta (juris et de jure) de legitimidade dos atos estatais municipais.',
      'crime de usurpação de função pública inexistente, punível exclusivamente na esfera cível sem possibilidade de invalidação do ato administrativo viciado.'
    ], gabarito: 'C',
    comentario: 'Gabarito: C.\nO abuso de poder divide-se em: (1) Excesso de poder = vício no elemento COMPETÊNCIA (vai além do que a lei lhe permite); (2) Desvio de poder / desvio de finalidade = agente tem competência, mas pratica o ato visando fim diverso do interesse público ou da finalidade específica do ato (ex.: usar remoção — que é ato de ajuste de lotação, não penalidade — para punir desafeto).\n• A: excesso é vício de competência.\n• B, D e E: desvio de finalidade torna o ato ILEGAL e anulável inclusive pelo Judiciário!\nDica de prova: Competência extrapolada = Excesso; Finalidade deturpada = Desvio!' },

  // Tópico 3.1: Windows 10/11, Microsoft 365, Segurança e LGPD (7 questões de Noções de Informática)
  { id: 'ANG-GER-019', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'LGPD na Informática (arts. 5º e 6º)', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'O conteúdo de Noções de Informática do edital da GCM Angra cobra expressamente o art. 5º, I e II, da Lei nº 13.709/2018 (LGPD). Assinale a alternativa que apresenta apenas exemplos de DADOS PESSOAIS SENSÍVEIS segundo a definição legal:',
    alternativas: [
      'CPF, e-mail institucional, telefone fixo e placa do veículo.',
      'nome civil completo sem abreviações, número de telefone celular pessoal, bairro de residência atual e profissão formalmente declarada em cadastro.',
      'remuneração bruta mensal divulgada nominalmente no portal oficial da transparência municipal, denominação do cargo efetivo e matrícula funcional.',
      'origem racial ou étnica, convicção religiosa, opinião política, dado referente à saúde e dado biométrico vinculado a uma pessoa natural.',
      'histórico recente de páginas visitadas em portais públicos de notícias, versão do sistema operacional instalado e endereço IP dinâmico temporário.'
    ], gabarito: 'D',
    comentario: 'Gabarito: D.\nConforme o art. 5º, II, da LGPD, dado pessoal sensível é o dado pessoal sobre origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural.\n• A, B, C e E: são dados pessoais comuns (art. 5º, I — informação relacionada a pessoa natural identificada ou identificável).\nDica de prova: CPF e salário NÃO são dados sensíveis na definição legal estrita do art. 5º, II, da LGPD!' },
  { id: 'ANG-GER-020', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'LGPD — Princípios (art. 6º)', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'De acordo com o art. 6º da LGPD, o princípio segundo o qual as atividades de tratamento de dados pessoais devem garantir, aos titulares, consulta facilitada e gratuita sobre a forma e a duração do tratamento, bem como sobre a integralidade de seus dados pessoais, denomina-se:',
    alternativas: [
      'não discriminação.',
      'prevenção de danos.',
      'livre acesso.',
      'adequação contextual.',
      'portabilidade comercial.'
    ], gabarito: 'C',
    comentario: 'Gabarito: C.\nÉ a definição literal do princípio do LIVRE ACESSO prevista no art. 6º, IV, da LGPD: garantia, aos titulares, de consulta facilitada e gratuita sobre a forma e a duração do tratamento, bem como sobre a integralidade de seus dados pessoais.\n• A, B e D: são outros princípios do art. 6º com conceitos distintos.\n• E: portabilidade é direito do titular (art. 18, V), não um dos 10 incisos de princípios do art. 6º.\nDica de prova: “consulta facilitada e gratuita + forma/duração + integralidade” = Livre Acesso!' },
  { id: 'ANG-GER-021', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'Windows 10 e 11 — Atalhos', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'Em um computador da central de operações rodando Windows 10 ou Windows 11, o guarda municipal precisa bloquear rapidamente a estação de trabalho ao levantar-se da mesa e, depois, abrir diretamente o Explorador de Arquivos. Os atalhos de teclado padrão para essas duas ações são, respectivamente:',
    alternativas: [
      'Ctrl + Alt + F4 e Tecla Windows + R.',
      'Tecla Windows + L e Tecla Windows + E.',
      'Tecla Windows + D e Ctrl + Shift + Esc.',
      'Alt + Tab e Tecla Windows + I.',
      'Tecla Windows + V e Ctrl + Shift + N.'
    ], gabarito: 'B',
    comentario: 'Gabarito: B.\nNo Windows 10/11: Windows + L (Lock) bloqueia imediatamente o computador; Windows + E (Explorer) abre o Explorador de Arquivos.\n• Windows + D: mostra/oculta a Área de Trabalho.\n• Ctrl + Shift + Esc: abre direto o Gerenciador de Tarefas.\n• Windows + I: abre as Configurações.\n• Windows + V: histórico da Área de Transferência.\nDica de prova: os 4 atalhos campeões de cobrança no IDIB são Win+L (bloquear), Win+E (Explorador), Win+I (Configurações) e Ctrl+Shift+Esc (Gerenciador de Tarefas).' },
  { id: 'ANG-GER-022', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'Microsoft 365 — Excel', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'Em uma planilha de ocorrências no Microsoft Excel (Microsoft 365) em português, as células A1 a A5 contêm os números 10, 20, 15, 30 e 25. Ao digitar na célula A6 a fórmula =CONT.SE(A1:A5;">=20") e na célula A7 a fórmula =MÉDIA(A1:A5), os resultados exibidos serão, respectivamente:',
    alternativas: [
      '3 e 20.',
      '75 e 20.',
      '2 e 25.',
      '3 e 100.',
      '4 e 18.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\n1) =CONT.SE(A1:A5;">=20") CONTA quantas células no intervalo têm valor maior ou igual a 20: são os valores 20, 30 e 25 → 3 células (quem soma seria =SOMASE, que daria 75!).\n2) =MÉDIA(A1:A5) calcula (10 + 20 + 15 + 30 + 25) ÷ 5 = 100 ÷ 5 = 20.\n• B: pegadinha clássica confundindo CONT.SE (conta = 3) com SOMASE (soma = 75)!\nDica de prova: CONT.SE conta ocorrências; SOMASE soma os valores!' },
  { id: 'ANG-GER-023', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'Segurança da Informação — Phishing e Ransomware', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'Na Segurança da Informação, o ataque que combina engenharia social (como mensagens falsas imitando órgãos oficiais para induzir a vítima a clicar em link fraudulento e entregar credenciais) e o malware que sequestra dados do computador mediante criptografia exigindo pagamento de resgate denominam-se, respectivamente:',
    alternativas: [
      'spyware e firewall.',
      'adware publicitário e autenticação multifator.',
      'worm autorreplicante e backup diferencial.',
      'trojan bancário e navegação privativa.',
      'phishing e ransomware.'
    ], gabarito: 'E',
    comentario: 'Gabarito: E.\nPhishing (“pescaria”) usa iscas de engenharia social (e-mail, SMS/smishing, páginas falsas) para capturar senhas e dados; Ransomware (de ransom = resgate) criptografa arquivos/sistemas da vítima e exige pagamento (geralmente em criptoativos) pela chave de descriptografia.\n• A, B, C e D: conceitos incorretos.\nDica de prova: a melhor defesa prática contra perda de dados por ransomware é manter backup atualizado e isolado (offline/imutável)!' },
  { id: 'ANG-GER-024', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'Autenticação em Dois Fatores e Backup', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'Para implementar corretamente a Autenticação em Dois Fatores (2FA) em um sistema institucional da Prefeitura, o usuário deve combinar dois elementos pertencentes a:',
    alternativas: [
      'duas senhas alfanuméricas distintas memorizadas pelo servidor.',
      'um código PIN numérico pessoal de seis dígitos seguido imediatamente da resposta memorizada a uma pergunta secreta sobre a cidade natal.',
      'dois navegadores web distintos instalados na mesma estação de trabalho acessando simultaneamente o portal administrativo em guia privativa.',
      'categorias distintas de fatores, como algo que o usuário sabe (senha) e algo que possui (token/app autenticador) ou que é (biometria).',
      'identificação inicial com número de matrícula funcional acompanhada da digitação manual do endereço de correio eletrônico institucional.'
    ], gabarito: 'D',
    comentario: 'Gabarito: D.\nA autenticação multifator/2FA verdadeira exige combinar fatores de CATEGORIAS DIFERENTES: (1) algo que você sabe (senha, PIN, pergunta secreta), (2) algo que você tem (token físico, app TOTP no celular, smartcard) e (3) algo que você é (impressão digital, reconhecimento facial).\n• A e B: usam dois elementos da MESMA categoria (“algo que você sabe”), portanto NÃO configuram 2FA!\n• C e E: não constituem fatores distintos de autenticação.\nDica de prova: Senha + PIN = 1 fator repetido; Senha + Biometria ou Senha + App Autenticador = 2FA real!' },
  { id: 'ANG-GER-025', concurso: 'gcmangra', disciplina: 'Noções de Informática', tema: 'Correio Eletrônico e Navegadores', topico: '3.1 Windows 10/11, Microsoft 365, Segurança e LGPD',
    enunciado: 'Ao enviar um comunicado oficial por correio eletrônico para dez setores diferentes colocando todos os endereços exclusivamente no campo Cco (Cópia Carbono Oculta) e ativar o modo de navegação anônima/privativa no navegador:',
    alternativas: [
      'cada destinatário em Cco recebe o e-mail sem ver os demais em Cco; e o modo anônimo não salva histórico local ao fechar, mas não oculta o tráfego do provedor.',
      'todos os destinatários inseridos em Cco conseguem usar o comando Responder a Todos visualizando a lista completa; e o modo anônimo criptografa o IP como uma VPN.',
      'o preenchimento do campo Cco impede tecnicamente o envio de arquivos PDF assinados em anexo; e o modo anônimo bloqueia qualquer download de arquivos para o disco.',
      'o endereço do próprio remetente também fica invisível no cabeçalho para quem recebe a mensagem; e a guia anônima desativa temporariamente o Windows Defender.',
      'apenas o primeiro endereço listado no campo Cco recebe a mensagem original completa; e todos os favoritos criados durante a sessão anônima são apagados ao fechar.'
    ], gabarito: 'A',
    comentario: 'Gabarito: A.\nDuas verdades clássicas de prova: (1) destinatários em Cco (Bcc) não enxergam os demais endereços colocados em Cco (embora vejam Para e Cc); (2) a janela anônima/privativa (Ctrl+Shift+N no Chrome/Edge; Ctrl+Shift+P no Firefox) apenas não mantém histórico, cookies e dados de formulário locais após encerrada — o provedor, o roteador da empresa e os sites visitados continuam vendo os acessos (e downloads/favoritos criados continuam salvos!).\n• B, C, D e E: pegadinhas recorrentes de prova.\nDica de prova: Guia anônima NÃO é VPN e NÃO apaga arquivos baixados nem favoritos salvos!' }
]);
