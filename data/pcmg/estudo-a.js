/* Material de estudo PCMG — lote A. */
window.ESTUDO=window.ESTUDO||{};
Object.assign(window.ESTUDO,{
 "Raciocínio Lógico-Matemático|2.1 e 2.6 Lógica proposicional e relações lógicas": {
  "resumo": "Proposições são sentenças que podem ser V ou F, ligadas por conectivos. A prova cobra negações, equivalências e associação entre pessoas e atributos.",
  "pontos": [
   "p∧q só é V com ambas V; p∨q só é F com ambas F",
   "p→q só é F quando p é V e q é F",
   "p→q equivale a ¬q→¬p e a ¬p∨q",
   "Negar \"todo A é B\": \"algum A não é B\"; negar \"algum\": \"nenhum\""
  ],
  "macetes": [
   "\"Vera Fischer é Falsa\": V→F é o único caso falso",
   "NEyMar: p→q equivale a \"nega a primeira OU mantém a segunda\""
  ],
  "dicas": [
   "Monte uma tabela de cruzamento nas associações",
   "Em verdade e mentira, procure contradições"
  ],
  "pegadinhas": [
   "Confundir a recíproca q→p com equivalência",
   "Negar condicional com outra condicional"
  ]
 },
 "Raciocínio Lógico-Matemático|2.2 e 2.10 Conjuntos, contagem e probabilidade": {
  "resumo": "Diagramas organizam interseções e uniões. Contagem usa o princípio multiplicativo, e probabilidade é favoráveis sobre possíveis.",
  "pontos": [
   "n(A∪B)=n(A)+n(B)−n(A∩B)",
   "Arranjo: ordem importa; combinação: não importa",
   "Anagramas com repetição: n! dividido pelos fatoriais das repetições",
   "P(não A)=1−P(A)"
  ],
  "macetes": [
   "\"E\" multiplica, \"ou\" soma",
   "Comissão sem cargos é combinação"
  ],
  "dicas": [
   "Preencha o diagrama do centro para fora",
   "Em \"pelo menos um\", use o complementar"
  ],
  "pegadinhas": [
   "Esquecer os elementos fora dos conjuntos",
   "Ignorar que não há reposição"
  ]
 },
 "Raciocínio Lógico-Matemático|2.3 a 2.5 Operações, porcentagem, juros, proporção e medidas": {
  "resumo": "Porcentagem se resolve com fatores multiplicativos. Proporções podem ser diretas ou inversas, e as unidades precisam ser compatíveis.",
  "pontos": [
   "Juros simples: J=C·i·t",
   "Juros compostos: M=C(1+i)^t",
   "Inversa: o produto das grandezas é constante",
   "1 m³=1.000 L; 1 dm³=1 L; 1 ha=10.000 m²"
  ],
  "macetes": [
   "Aumento de x%: fator 1+x/100",
   "Direta divide, inversa multiplica"
  ],
  "dicas": [
   "Iguale unidades de taxa e tempo",
   "Teste se o resultado deveria subir ou descer"
  ],
  "pegadinhas": [
   "Somar percentuais sucessivos",
   "Tratar 1h30 como 1,3 h"
  ]
 },
 "Raciocínio Lógico-Matemático|2.7 e 2.14 Sequências, orientação e problemas de lógica": {
  "resumo": "Questões pedem padrões, deslocamentos, calendário e situações de pior caso. Organizar os dados costuma resolver.",
  "pontos": [
   "Teste diferenças e razões entre termos",
   "Dias da semana repetem a cada 7",
   "Para garantir um resultado, considere o pior caso",
   "Em orientação, some os giros no sentido horário"
  ],
  "macetes": [
   "Resto da divisão por 7 indica o dia",
   "Garantia é o pior caso + 1"
  ],
  "dicas": [
   "Desenhe os deslocamentos",
   "Teste as alternativas quando o caminho for longo"
  ],
  "pegadinhas": [
   "Contar o dia inicial duas vezes",
   "Confundir o mais provável com o garantido"
  ]
 },
 "Raciocínio Lógico-Matemático|2.8, 2.9 e 2.12 Gráficos, tabelas, matrizes e estatística": {
  "resumo": "A prova cobra leitura de dados e medidas de tendência central e dispersão. Determinantes e operações simples com matrizes também aparecem.",
  "pontos": [
   "Média: soma dividida pela quantidade",
   "Mediana: valor central dos dados ordenados",
   "Moda: valor mais frequente",
   "Desvio padrão: raiz da média dos quadrados dos desvios"
  ],
  "macetes": [
   "MOda é o que está na moda: repete mais",
   "Determinante 2x2: principal menos secundária"
  ],
  "dicas": [
   "Leia eixos, unidades e legenda",
   "Confira o valor-base da variação"
  ],
  "pegadinhas": [
   "Calcular mediana sem ordenar",
   "Confundir variância com desvio padrão"
  ]
 },
 "Raciocínio Lógico-Matemático|2.11 e 2.13 Geometria e plano cartesiano": {
  "resumo": "Envolve ângulos, polígonos, áreas, perímetros e distâncias. No plano cartesiano a distância vem de Pitágoras.",
  "pontos": [
   "Soma dos ângulos internos: (n−2)·180°",
   "Triângulo: base×altura/2",
   "Distância: √(Δx²+Δy²)",
   "Razão de áreas é o quadrado da razão de semelhança"
  ],
  "macetes": [
   "Ternos 3-4-5 e 5-12-13",
   "Ângulos externos somam sempre 360°"
  ],
  "dicas": [
   "Faça um esboço da figura",
   "Procure triângulos retângulos"
  ],
  "pegadinhas": [
   "Confundir perímetro com área",
   "Aplicar a razão linear à área"
  ]
 },
 "Informática Básica|3.1 e 3.2 Hardware, sistemas operacionais e arquivos": {
  "resumo": "Cobre componentes, memórias, periféricos e a gestão de arquivos no Windows 10 e no Linux. Comandos e permissões são recorrentes.",
  "pontos": [
   "RAM é volátil; SSD e HD são persistentes",
   "Linux: ls, cp, mv, rm, mkdir, pwd, chmod",
   "Permissões: r=4, w=2, x=1 para dono, grupo e outros",
   "Linux diferencia maiúsculas de minúsculas"
  ],
  "macetes": [
   "mv move e renomeia",
   "Mesma unidade move; unidade diferente copia"
  ],
  "dicas": [
   "Decore Ctrl+C, Ctrl+X, Ctrl+V e Shift+Del",
   "Barra \"/\" no Linux e \"\\\" no Windows"
  ],
  "pegadinhas": [
   "Achar que excluir atalho exclui o arquivo",
   "Esperar Lixeira em exclusão de pen drive"
  ]
 },
 "Informática Básica|3.3 Redes de computadores": {
  "resumo": "Trata de endereçamento IP, protocolos e equipamentos de rede. É preciso saber a função de cada serviço.",
  "pontos": [
   "IPv4 tem 32 bits; IPv6, 128",
   "DNS resolve nomes; DHCP entrega configuração",
   "Hub replica; switch comuta por MAC; roteador liga redes",
   "SNMP monitora e gerencia dispositivos"
  ],
  "macetes": [
   "DHCP \"dá\" o IP automaticamente",
   "Máscara /24 = 254 hosts"
  ],
  "dicas": [
   "Associe protocolo à função",
   "Gateway é a saída da rede local"
  ],
  "pegadinhas": [
   "Confundir endereço MAC com IP",
   "Contar endereços de rede e broadcast como hosts"
  ]
 },
 "Informática Básica|3.4 e 3.5 Internet, intranet e correio eletrônico": {
  "resumo": "Aborda navegação, URL, cookies, Marco Civil e uso de e-mail. Intranet usa a mesma tecnologia em ambiente restrito.",
  "pontos": [
   "SMTP envia; POP3 baixa; IMAP sincroniza",
   "Cco oculta destinatários",
   "Marco Civil: conexão 1 ano, aplicações 6 meses",
   "Janela anônima não oculta o IP"
  ],
  "macetes": [
   "IMAP mantém no servidor",
   "Https: o \"s\" indica canal cifrado"
  ],
  "dicas": [
   "Treine atalhos do Chrome",
   "Responder a todos não inclui os ocultos"
  ],
  "pegadinhas": [
   "Achar que HTTPS garante site legítimo",
   "Supor que encaminhar e responder tratam anexos igual: encaminhar mantém, responder não"
  ]
 },
 "Informática Básica|3.6 Editores de texto, planilhas e apresentações": {
  "resumo": "Cobra recursos do Office 2016 e do LibreOffice 7. Fórmulas de planilha são o ponto mais frequente.",
  "pontos": [
   "$ fixa linha ou coluna",
   "SE, SOMA, MÉDIA, CONT.SE, SOMASE e PROCV",
   "Mala direta combina modelo e base de dados",
   "F5 inicia a apresentação; Shift+F5 do slide atual"
  ],
  "macetes": [
   "O cifrão trava o que vem depois",
   "CONT conta, SOMA soma"
  ],
  "dicas": [
   "Simule a cópia da fórmula célula a célula",
   "Compare nomes de recursos no Office e no LibreOffice"
  ],
  "pegadinhas": [
   "Confundir ; (lista) com : (intervalo)",
   "Achar que formatar célula altera o valor armazenado"
  ]
 },
 "Informática Básica|3.7 Segurança da informação": {
  "resumo": "Inclui malwares, golpes, backup e LGPD. O examinador descreve o comportamento e pede o nome.",
  "pontos": [
   "Vírus precisa de hospedeiro; worm não",
   "Phishing engana; pharming redireciona via DNS",
   "Incremental: desde o último backup; diferencial: desde o completo",
   "Dado biométrico, de saúde e de religião são sensíveis"
  ],
  "macetes": [
   "Ransom = resgate",
   "Trojan parece presente, mas traz ameaça"
  ],
  "dicas": [
   "Identifique o verbo do enunciado: replicar, espionar, cifrar",
   "Lembre a tríade confidencialidade, integridade, disponibilidade"
  ],
  "pegadinhas": [
   "Achar que antivírus resolve phishing",
   "Confundir sincronização em nuvem com backup"
  ]
 },
 "Informática Básica|3.8 e 3.9 Certificação digital e software livre": {
  "resumo": "Criptografia assimétrica usa par de chaves; a ICP-Brasil dá validade aos certificados. Software livre garante liberdades de uso e modificação.",
  "pontos": [
   "Sigilo: cifra com a pública do destinatário",
   "Assinatura: gerada com a privada do remetente",
   "ITI é a AC Raiz da ICP-Brasil",
   "GPL tem copyleft; BSD é permissiva"
  ],
  "macetes": [
   "Privada assina, pública confere",
   "Quatro liberdades: 0 executar, 1 estudar, 2 redistribuir, 3 distribuir melhorias"
  ],
  "dicas": [
   "A1 fica em arquivo; A3 em token ou cartão",
   "Assinatura garante autoria e integridade"
  ],
  "pegadinhas": [
   "Achar que assinatura garante sigilo",
   "Confundir software livre com gratuito"
  ]
 },
 "Direito Administrativo|1.1.1 e 1.1.8 Administração Pública, princípios e regime jurídico": {
  "resumo": "O regime administrativo se apoia na supremacia e indisponibilidade do interesse público. A Administração se organiza em direta e indireta.",
  "pontos": [
   "Art. 37: legalidade, impessoalidade, moralidade, publicidade e eficiência",
   "Indireta: autarquia, fundação, empresa pública e sociedade de economia mista",
   "Desconcentração cria órgãos; descentralização envolve outra pessoa",
   "Lei cria autarquia e autoriza empresa estatal"
  ],
  "macetes": [
   "LIMPE resume o caput do art. 37",
   "Desconcentração = Centro único, só divide por dentro"
  ],
  "dicas": [
   "Identifique se surge nova pessoa jurídica",
   "Autotutela: anular e revogar os próprios atos"
  ],
  "pegadinhas": [
   "Dizer que órgão tem personalidade jurídica",
   "Dar capital privado à empresa pública"
  ]
 },
 "Direito Administrativo|1.1.2 Agentes públicos": {
  "resumo": "Agente público é quem exerce função estatal, com ou sem remuneração. Há políticos, servidores, empregados, temporários, militares e colaboradores.",
  "pontos": [
   "Estabilidade após 3 anos e avaliação",
   "Comissão: só direção, chefia e assessoramento",
   "Acumulação é exceção e exige compatibilidade de horários",
   "Instâncias civil, penal e administrativa são independentes"
  ],
  "macetes": [
   "Acumula: 2 professor, professor + técnico/científico, 2 da saúde",
   "Inexistência do fato ou negativa de autoria vinculam"
  ],
  "dicas": [
   "Distinga cargo (estatuto) de emprego (CLT)",
   "Confira o teto remuneratório"
  ],
  "pegadinhas": [
   "Achar que absolvição por falta de provas vincula",
   "Dar estabilidade a comissionado"
  ]
 },
 "Direito Administrativo|1.1.3 Improbidade administrativa": {
  "resumo": "A Lei 8.429/92, reformada em 2021, pune atos dolosos de enriquecimento ilícito, dano ao erário e violação de princípios.",
  "pontos": [
   "Exige dolo específico",
   "Art. 9º enriquecimento; art. 10 prejuízo; art. 11 princípios",
   "Rol do art. 11 é taxativo",
   "Prescrição de 8 anos"
  ],
  "macetes": [
   "Ganhou: 9; perdeu o erário: 10; só feriu princípio: 11",
   "Art. 11 não suspende direitos políticos"
  ],
  "dicas": [
   "Veja quem obteve vantagem",
   "Sanções têm natureza civil-política, não penal"
  ],
  "pegadinhas": [
   "Admitir modalidade culposa",
   "Tratar mera divergência interpretativa como improbidade"
  ]
 },
 "Direito Administrativo|1.1.4 Poderes da Administração": {
  "resumo": "Os poderes são instrumentos para atender o interesse público. Seu uso irregular configura abuso.",
  "pontos": [
   "Hierárquico: ordenar, fiscalizar, delegar e avocar",
   "Disciplinar: punir quem tem vínculo",
   "Polícia: limitar direitos de particulares em geral",
   "Regulamentar: fiel execução da lei, sem inovar"
  ],
  "macetes": [
   "Excesso = competência; Desvio = finalidade",
   "Polícia: discricionariedade, autoexecutoriedade, coercibilidade"
  ],
  "dicas": [
   "Pergunte se o punido tem vínculo especial",
   "Polícia administrativa difere da judiciária"
  ],
  "pegadinhas": [
   "Chamar multa de trânsito de poder disciplinar",
   "Achar que há hierarquia entre Administração direta e autarquia"
  ]
 },
 "Direito Administrativo|1.1.5 Atos administrativos": {
  "resumo": "Ato administrativo é manifestação unilateral da Administração com efeitos jurídicos. Fato administrativo é o acontecimento material.",
  "pontos": [
   "Requisitos: competência, finalidade, forma, motivo e objeto",
   "Atributos: presunção, autoexecutoriedade, imperatividade, tipicidade",
   "Anula-se o ilegal; revoga-se o inconveniente",
   "Convalidam-se vícios sanáveis de competência e forma"
  ],
  "macetes": [
   "COFIFOMOB: os cinco requisitos",
   "FOCO convalida: FOrma e COmpetência"
  ],
  "dicas": [
   "Judiciário anula, mas não revoga ato alheio",
   "Motivo declarado vincula"
  ],
  "pegadinhas": [
   "Dar efeito retroativo à revogação",
   "Confundir motivo com motivação"
  ]
 },
 "Direito Administrativo|1.1.6 e 1.1.7 Serviços públicos e responsabilidade civil do Estado": {
  "resumo": "Serviço público é atividade prestada sob regime público, direta ou indiretamente. O Estado responde objetivamente pelos danos de seus agentes.",
  "pontos": [
   "Princípios: continuidade, generalidade, modicidade, atualidade, cortesia",
   "Concessão e permissão exigem licitação",
   "Art. 37, § 6º: risco administrativo",
   "Regresso contra o agente exige dolo ou culpa"
  ],
  "macetes": [
   "Conduta + dano + nexo",
   "Excluem: culpa exclusiva da vítima, força maior, fato de terceiro"
  ],
  "dicas": [
   "Em omissão, verifique o dever específico de agir",
   "Vítima aciona o Estado, não o agente"
  ],
  "pegadinhas": [
   "Achar que culpa concorrente exclui (apenas atenua)",
   "Transferir a titularidade na concessão"
  ]
 },
 "Direito Constitucional|2.1 e 2.2 Conceito e princípios fundamentais": {
  "resumo": "Constituição é a norma suprema que organiza o Estado e garante direitos. Os arts. 1º a 4º trazem fundamentos, objetivos e princípios internacionais.",
  "pontos": [
   "CF/88: formal, rígida, promulgada, analítica e dirigente",
   "Fundamentos no art. 1º",
   "Objetivos no art. 3º",
   "Relações internacionais no art. 4º"
  ],
  "macetes": [
   "SO-CI-DI-VA-PLU",
   "CON-GA-ER-PRO para os objetivos"
  ],
  "dicas": [
   "Objetivo começa com verbo no infinitivo",
   "Poderes: independentes e harmônicos"
  ],
  "pegadinhas": [
   "Trocar fundamento por objetivo",
   "Chamar independência nacional de fundamento"
  ]
 },
 "Direito Constitucional|2.3 e 2.4 Direitos e garantias individuais": {
  "resumo": "O art. 5º assegura vida, liberdade, igualdade, segurança e propriedade, além das garantias e remédios. Direitos não são absolutos.",
  "pontos": [
   "Domicílio: flagrante, desastre, socorro; mandado só de dia",
   "Racismo e grupos armados são imprescritíveis",
   "Interceptação só por ordem judicial para fins penais",
   "HC, HD, MS, MI e ação popular"
  ],
  "macetes": [
   "3TH não tem fiança nem graça; RAção não prescreve",
   "Reunião avisa, não pede"
  ],
  "dicas": [
   "Identifique o remédio pelo direito violado",
   "Ação popular é só de cidadão"
  ],
  "pegadinhas": [
   "Permitir mandado à noite",
   "Dizer que tortura é imprescritível"
  ]
 },
 "Direito Constitucional|2.5 e 2.6 Direitos coletivos e sociais": {
  "resumo": "Direitos coletivos incluem reunião, associação e ações coletivas. Os sociais estão nos arts. 6º a 11.",
  "pontos": [
   "Dissolver associação exige trânsito em julgado",
   "MS coletivo: partido com representação, sindicato, entidade de classe e associação há um ano",
   "Art. 6º inclui transporte, moradia e alimentação",
   "Filiação sindical é livre"
  ],
  "macetes": [
   "Suspender: decisão; dissolver: trânsito",
   "Férias com um terço a mais"
  ],
  "dicas": [
   "Policiais civis não podem fazer greve",
   "Associação precisa de autorização para representar em ações comuns"
  ],
  "pegadinhas": [
   "Exigir um ano de partido ou sindicato no MS coletivo",
   "Incluir propriedade no art. 6º"
  ]
 },
 "Direito Constitucional|2.7 O Estado e sua organização": {
  "resumo": "Estado reúne povo, território e governo soberano para o bem comum. O Brasil é federação com União, Estados, DF e Municípios autônomos.",
  "pontos": [
   "Soberania é da República; entes têm autonomia",
   "Art. 22: privativas da União",
   "Art. 24: concorrentes",
   "Art. 19: vedações aos entes"
  ],
  "macetes": [
   "CAPACETE PM para o art. 22, I",
   "PUFETO para o art. 24, I"
  ],
  "dicas": [
   "Competência comum (art. 23) é administrativa",
   "Na concorrente, União fixa normas gerais"
  ],
  "pegadinhas": [
   "Trocar penal por penitenciário",
   "Dar soberania à União"
  ]
 },
 "Direito Constitucional|2.8 Funções essenciais à Justiça": {
  "resumo": "Ministério Público, Advocacia Pública, Advocacia e Defensoria atuam junto ao Judiciário sem integrá-lo. Estão nos arts. 127 a 135.",
  "pontos": [
   "MP: unidade, indivisibilidade e independência funcional",
   "MP exerce controle externo da polícia",
   "Procuradores representam os Estados",
   "Defensoria atende necessitados"
  ],
  "macetes": [
   "Princípios do MP: UII",
   "Garantias: vitaliciedade, inamovibilidade, irredutibilidade"
  ],
  "dicas": [
   "Ação penal pública é privativa do MP",
   "Inviolabilidade do advogado tem limites legais"
  ],
  "pegadinhas": [
   "Colocar o MP no Poder Judiciário",
   "Confundir Defensoria com Advocacia Pública"
  ]
 },
 "Direito Constitucional|2.9 Defesa do Estado e das instituições democráticas": {
  "resumo": "Abrange estado de defesa, estado de sítio, Forças Armadas e segurança pública (arts. 136 a 144).",
  "pontos": [
   "Defesa: 30 dias, prorrogável uma vez",
   "Sítio: autorização prévia do Congresso",
   "Polícia Civil: polícia judiciária e apuração penal",
   "PM: ostensiva e ordem pública"
  ],
  "macetes": [
   "Defesa depois, sítio antes",
   "Civil investiga, militar ostenta"
  ],
  "dicas": [
   "Guarde quem subordina: Governador",
   "Militares não podem sindicalizar-se nem fazer greve"
  ],
  "pegadinhas": [
   "Dar à Polícia Civil a apuração de crime militar",
   "Tratar Forças Armadas como poder moderador"
  ]
 },
 "Língua Portuguesa|1.1 e 1.1.1 Interpretação de textos e tipos textuais": {
  "resumo": "Interpretar é distinguir o que o texto afirma do que se pode inferir. Os tipos são narração, descrição, dissertação, injunção e exposição.",
  "pontos": [
   "Tese é a posição defendida",
   "Argumentos sustentam a tese",
   "Inferência precisa de pista no texto",
   "Tipo é estrutura; gênero é uso social"
  ],
  "macetes": [
   "Narrar tem tempo; descrever tem retrato",
   "Argumentar tem opinião"
  ],
  "dicas": [
   "Leia o comando antes do texto",
   "Volte ao trecho citado"
  ],
  "pegadinhas": [
   "Marcar verdade externa ao texto",
   "Aceitar generalização como \"sempre\" sem apoio"
  ]
 },
 "Língua Portuguesa|1.1.2 Coerência e coesão": {
  "resumo": "Coesão liga as partes por referentes e conectores; coerência garante sentido global. A FGV pede o valor dos conectivos.",
  "pontos": [
   "Anáfora retoma; catáfora antecipa",
   "\"Porém\" e \"contudo\" opõem",
   "\"Portanto\" conclui; \"porque\" explica",
   "\"Embora\" concede"
  ],
  "macetes": [
   "Isto anuncia, isso retoma",
   "Troque o conectivo e teste o sentido"
  ],
  "dicas": [
   "Localize o antecedente do pronome",
   "Observe o modo verbal na reescrita"
  ],
  "pegadinhas": [
   "Tratar \"pois\" sempre como causa",
   "Trocar concessão por condição"
  ]
 },
 "Língua Portuguesa|1.1.3 Recursos de construção textual": {
  "resumo": "São estratégias como exemplificação, comparação, citação, ironia e retomadas. Cada uma cumpre função argumentativa.",
  "pontos": [
   "Citação de autoridade reforça a tese",
   "Exemplo concretiza a ideia",
   "Pergunta retórica não pede resposta",
   "Modalizadores revelam atitude do autor"
  ],
  "macetes": [
   "Advérbio opinativo denuncia o autor",
   "Aspas podem indicar ironia"
  ],
  "dicas": [
   "Pergunte para que serve o recurso",
   "Observe a escolha lexical"
  ],
  "pegadinhas": [
   "Confundir exemplo com argumento central",
   "Ler ironia de modo literal"
  ]
 },
 "Língua Portuguesa|1.1.4 Redação Oficial": {
  "resumo": "Segue o Manual de Redação da Presidência: clareza, precisão, objetividade, concisão, coesão, impessoalidade, formalidade e norma-padrão. O padrão ofício unificou aviso, memorando e ofício.",
  "pontos": [
   "Vocativo e fecho conforme o destinatário",
   "\"Respeitosamente\" para autoridade superior",
   "\"Atenciosamente\" para mesma hierarquia ou inferior",
   "Pronomes de tratamento levam verbo na 3ª pessoa"
  ],
  "macetes": [
   "Vossa fala com; Sua fala de",
   "Só há dois fechos usuais"
  ],
  "dicas": [
   "Evite adjetivos e floreios",
   "Concordância segue o sexo da pessoa tratada"
  ],
  "pegadinhas": [
   "Usar \"Digníssimo\" ou \"Ilustríssimo\"",
   "Escrever \"Vossa Excelência deveis\""
  ]
 },
 "Língua Portuguesa|1.2.2 Leitura, intertextualidade e tipos de discurso": {
  "resumo": "Intertextualidade é o diálogo entre textos, por citação, paráfrase, paródia ou alusão. O discurso pode ser direto, indireto ou indireto livre.",
  "pontos": [
   "Direto reproduz a fala",
   "Indireto usa verbo declarativo e \"que\"",
   "Livre mistura narrador e personagem",
   "Paródia subverte; paráfrase reafirma"
  ],
  "macetes": [
   "Na passagem ao indireto, o presente vai ao imperfeito",
   "\"Hoje\" vira \"naquele dia\""
  ],
  "dicas": [
   "Ajuste pronomes, tempos e advérbios",
   "Reconheça a fonte aludida"
  ],
  "pegadinhas": [
   "Manter o tempo verbal original",
   "Confundir paráfrase com paródia"
  ]
 },
 "Língua Portuguesa|1.2.3 Semântica e figuras de linguagem": {
  "resumo": "Estuda o sentido das palavras no contexto e os efeitos figurados. Denotação é literal; conotação é figurada.",
  "pontos": [
   "Metáfora compara sem conectivo",
   "Metonímia substitui por contiguidade",
   "Eufemismo suaviza; hipérbole exagera",
   "Antítese opõe; paradoxo contradiz"
  ],
  "macetes": [
   "\"Como\" sinaliza comparação",
   "Parônimos: ratificar confirma, retificar corrige"
  ],
  "dicas": [
   "Teste o sinônimo na frase",
   "Observe o contexto antes do dicionário"
  ],
  "pegadinhas": [
   "Trocar metáfora por metonímia",
   "Confundir iminente com eminente"
  ]
 },
 "Língua Portuguesa|1.2.4 Pontuação e efeitos de sentido": {
  "resumo": "A pontuação organiza a sintaxe e pode alterar o sentido. A vírgula é o ponto mais cobrado.",
  "pontos": [
   "Não se separa sujeito do verbo",
   "Adjetiva explicativa vem entre vírgulas",
   "Adjunto adverbial longo deslocado pede vírgula",
   "Dois-pontos anunciam explicação ou enumeração"
  ],
  "macetes": [
   "Com vírgula explica todos; sem vírgula restringe",
   "Aposto vem isolado"
  ],
  "dicas": [
   "Identifique a função do trecho isolado",
   "Compare o sentido antes e depois"
  ],
  "pegadinhas": [
   "Pôr vírgula onde há pausa oral",
   "Isolar só um lado do termo intercalado"
  ]
 },
 "Língua Portuguesa|1.2.5 Sintaxe: termos da oração, coordenação e subordinação": {
  "resumo": "Analisa as funções dos termos e a relação entre orações. Coordenadas são independentes; subordinadas exercem função.",
  "pontos": [
   "Sujeito concorda com o verbo",
   "Objeto completa verbo; complemento nominal completa nome",
   "Substantiva pode ser trocada por \"isso\"",
   "Adverbial indica circunstância"
  ],
  "macetes": [
   "Complemento nominal é paciente; adjunto é agente",
   "Que = o qual: pronome relativo"
  ],
  "dicas": [
   "Ache primeiro o verbo",
   "Reordene a frase na ordem direta"
  ],
  "pegadinhas": [
   "Tomar sujeito posposto por objeto",
   "Confundir \"se\" apassivador com índice de indeterminação"
  ]
 },
 "Língua Portuguesa|1.2.1 e 1.2.5 Norma-padrão: concordância, regência e crase": {
  "resumo": "Cobra o uso culto de concordância, regência e acento grave. A reescrita correta é o formato comum.",
  "pontos": [
   "\"Haver\" existencial e \"fazer\" temporal são impessoais",
   "Assistir (ver), visar (almejar) e aspirar (desejar) pedem \"a\"",
   "Crase é preposição a + artigo a",
   "Não há crase antes de verbo ou de masculino"
  ],
  "macetes": [
   "Troque por masculino: surgiu \"ao\", há crase",
   "Vou a, volto da: crase há"
  ],
  "dicas": [
   "Ache o núcleo do sujeito",
   "Pergunte qual preposição o termo exige"
  ],
  "pegadinhas": [
   "Escrever \"houveram problemas\"",
   "Usar crase antes de \"ela\" ou de pronome indefinido"
  ]
 }
});
