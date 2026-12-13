/* Gerado por tools/montar.js — questões inéditas no estilo FGV. */
window.QUESTOES = (window.QUESTOES || []).concat([
 {
  "id": "MG-INF3-001",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "SSD e HD",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "Um escrivão troca o HD do computador por um SSD. Sobre o SSD, é correto afirmar que:",
  "alternativas": [
   "Armazena dados em memória flash, sem partes móveis.",
   "Armazena dados em pratos magnéticos lidos por cabeças móveis.",
   "Perde todo o conteúdo quando o computador é desligado da energia.",
   "Substitui a memória RAM, tornando-a desnecessária ao sistema.",
   "Só grava uma vez, como um disco óptico."
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nO SSD usa memória flash não volátil e dispensa discos giratórios."
 },
 {
  "id": "MG-INF3-002",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Cache",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "A memória cache do processador tem como principal função:",
  "alternativas": [
   "Armazenar permanentemente os arquivos pessoais do usuário.",
   "Guardar o firmware de inicialização.",
   "Ampliar o espaço do disco por meio de arquivos de paginação.",
   "Guardar perto da CPU dados de uso frequente.",
   "Processar as imagens tridimensionais exibidas no monitor."
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nA cache reduz o tempo de acesso da CPU em relação à RAM."
 },
 {
  "id": "MG-INF3-003",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Sistema de arquivos",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "Ao copiar um vídeo de 6 GB para um pendrive formatado em FAT32, o usuário recebe erro, apesar de haver 20 GB livres. A causa é:",
  "alternativas": [
   "O FAT32 não aceita arquivos de vídeo, apenas documentos de texto.",
   "O FAT32 limita cada arquivo a pouco menos de 4 GB.",
   "O FAT32 não aceita arquivos de vídeo.",
   "O arquivo precisa ser convertido para o formato NTFS antes da cópia.",
   "O pendrive exige desfragmentação sempre que passa de 2 GB ocupados."
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nO limite de tamanho por arquivo no FAT32 é de 4 GB menos 1 byte."
 },
 {
  "id": "MG-INF3-004",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Lixeira",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "No Windows, o atalho que exclui o arquivo selecionado sem enviá-lo à Lixeira é:",
  "alternativas": [
   "Ctrl + Delete",
   "Alt + F4",
   "Ctrl + Z",
   "Windows + D",
   "Shift + Delete"
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nShift+Delete faz a exclusão direta, após confirmação."
 },
 {
  "id": "MG-INF3-005",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Gerenciador de Tarefas",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "Um programa parou de responder no Windows 11. Para abrir diretamente o Gerenciador de Tarefas e encerrá-lo, usa-se:",
  "alternativas": [
   "Ctrl + Alt + Tab",
   "Windows + L",
   "Ctrl + Shift + Esc",
   "Alt + Tab",
   "Windows + E"
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nA combinação abre o Gerenciador de Tarefas sem tela intermediária."
 },
 {
  "id": "MG-INF3-006",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Comando grep",
  "topico": "3.1 e 3.2 Hardware, sistemas operacionais e arquivos",
  "enunciado": "No terminal Linux, para localizar as linhas que contêm a palavra \"placa\" no arquivo ocorrencias.txt, usa-se:",
  "alternativas": [
   "find placa ocorrencias.txt",
   "grep placa ocorrencias.txt",
   "ls placa ocorrencias.txt",
   "chmod placa ocorrencias.txt",
   "cat -placa ocorrencias.txt"
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nO grep filtra linhas que correspondem ao padrão informado."
 },
 {
  "id": "MG-INF3-007",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Topologia",
  "topico": "3.3 Redes de computadores",
  "enunciado": "Em uma rede com topologia física em estrela, o rompimento do cabo de uma única estação:",
  "alternativas": [
   "Interrompe a comunicação de toda a rede.",
   "Faz o tráfego circular no sentido inverso do anel até o destino.",
   "Exige a troca do terminador colocado na extremidade do barramento.",
   "Desliga o switch central até que o cabo rompido seja substituído.",
   "Isola somente aquela estação do restante da rede."
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nNa estrela, cada estação liga-se ao concentrador por enlace próprio."
 },
 {
  "id": "MG-INF3-008",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "TCP e UDP",
  "topico": "3.3 Redes de computadores",
  "enunciado": "Sobre os protocolos TCP e UDP, é correto afirmar que:",
  "alternativas": [
   "O UDP estabelece conexão em três vias antes de enviar os dados.",
   "O TCP é preferido por dispensar confirmação e reduzir o atraso.",
   "O TCP confirma a entrega e retransmite o que se perde.",
   "Ambos garantem a ordem dos pacotes, diferindo apenas na porta.",
   "O UDP retransmite todo pacote perdido."
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nO TCP é orientado à conexão e confiável; o UDP não garante entrega."
 },
 {
  "id": "MG-INF3-009",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "HTTPS",
  "topico": "3.3 Redes de computadores",
  "enunciado": "Ao acessar um sistema policial por endereço iniciado em \"https://\", o usuário pode concluir que:",
  "alternativas": [
   "O tráfego entre navegador e servidor é cifrado por TLS.",
   "O site é necessariamente oficial e incapaz de conter qualquer fraude.",
   "O computador do usuário está livre de programas maliciosos instalados.",
   "O servidor não registra o IP do usuário.",
   "Os arquivos baixados dali dispensam verificação pelo antivírus local."
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nHTTPS protege o canal e autentica o servidor por certificado, mas não atesta o conteúdo."
 },
 {
  "id": "MG-INF3-010",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Wi-Fi",
  "topico": "3.3 Redes de computadores",
  "enunciado": "Para proteger a rede sem fio de uma unidade, a opção mais segura entre as abaixo é:",
  "alternativas": [
   "WEP",
   "WPA",
   "Rede aberta com nome oculto",
   "WPA3",
   "Filtro de MAC sem criptografia"
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nO WPA3 é o padrão mais recente, com autenticação SAE."
 },
 {
  "id": "MG-INF3-011",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Ping",
  "topico": "3.3 Redes de computadores",
  "enunciado": "O comando que testa a conectividade com outro equipamento por mensagens ICMP de eco é o:",
  "alternativas": [
   "ipconfig",
   "nslookup",
   "ping",
   "arp",
   "hostname"
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nO ping envia Echo Request e aguarda Echo Reply."
 },
 {
  "id": "MG-INF3-012",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "IP privado",
  "topico": "3.3 Redes de computadores",
  "enunciado": "Entre os endereços IPv4 abaixo, é privado, não roteável na Internet:",
  "alternativas": [
   "172.20.4.9",
   "172.40.4.9",
   "192.169.1.10",
   "8.8.8.8",
   "200.198.5.20"
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nA faixa 172.16.0.0 a 172.31.255.255 é reservada pela RFC 1918."
 },
 {
  "id": "MG-INF3-013",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Intranet",
  "topico": "3.4 e 3.5 Internet, intranet e correio eletrônico",
  "enunciado": "Uma intranet se caracteriza por:",
  "alternativas": [
   "Ser uma rede pública aberta a qualquer usuário sem autenticação.",
   "Dispensar o protocolo TCP/IP e usar padrões próprios incompatíveis.",
   "Funcionar somente sem fio, sem cabeamento entre os computadores.",
   "Usar tecnologias da Internet com acesso restrito à organização.",
   "Ser o conjunto de sites indexados pelos mecanismos de busca."
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nA intranet emprega TCP/IP e serviços web em ambiente privado."
 },
 {
  "id": "MG-INF3-014",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Operadores de busca",
  "topico": "3.4 e 3.5 Internet, intranet e correio eletrônico",
  "enunciado": "Para pesquisar no Google apenas arquivos PDF do domínio gov.br sobre \"inquérito\", usa-se:",
  "alternativas": [
   "inquérito domain=gov.br type=pdf",
   "inquérito site:gov.br filetype:pdf",
   "inquérito @gov.br #pdf",
   "\"inquérito gov.br pdf\"",
   "inquérito -site:gov.br -filetype:pdf"
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nOs operadores site: e filetype: restringem domínio e tipo de arquivo."
 },
 {
  "id": "MG-INF3-015",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "IMAP",
  "topico": "3.4 e 3.5 Internet, intranet e correio eletrônico",
  "enunciado": "Um investigador quer ler o mesmo correio no celular e no computador, mantendo pastas e mensagens sincronizadas. Deve preferir o protocolo:",
  "alternativas": [
   "SMTP",
   "POP3 com exclusão no servidor",
   "FTP",
   "SNMP",
   "IMAP"
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nO IMAP mantém as mensagens no servidor e sincroniza os clientes."
 },
 {
  "id": "MG-INF3-016",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Computação em nuvem",
  "topico": "3.4 e 3.5 Internet, intranet e correio eletrônico",
  "enunciado": "O modelo de nuvem em que o usuário utiliza um editor de textos pronto pelo navegador, sem administrar infraestrutura, é:",
  "alternativas": [
   "IaaS",
   "PaaS",
   "Nuvem privada de armazenamento físico",
   "SaaS",
   "Virtualização local"
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nNo software como serviço, o provedor gerencia toda a pilha."
 },
 {
  "id": "MG-INF3-017",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Cookies",
  "topico": "3.4 e 3.5 Internet, intranet e correio eletrônico",
  "enunciado": "Os cookies armazenados pelo navegador são:",
  "alternativas": [
   "Vírus instalados pelos sites para destruir arquivos do sistema.",
   "Pequenos arquivos de dados usados por sites para lembrar o usuário.",
   "Cópias integrais das páginas, que permitem navegar sem conexão.",
   "Certificados emitidos pela ICP-Brasil para identificar o titular.",
   "Filtros que bloqueiam automaticamente qualquer publicidade na web."
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nCookies guardam sessão e preferências; não são programas executáveis."
 },
 {
  "id": "MG-INF3-018",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Quebra de seção",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "No Word, para colocar apenas uma página em orientação paisagem no meio de um relatório em retrato, deve-se:",
  "alternativas": [
   "Inserir quebras de página simples antes e depois do trecho.",
   "Usar quebras de página simples.",
   "Alterar o zoom de exibição enquanto aquela página é editada.",
   "Criar um estilo de parágrafo com a opção de texto na horizontal.",
   "Isolar a página com quebras de seção."
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nA orientação é propriedade da seção, não da página isolada."
 },
 {
  "id": "MG-INF3-019",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Sumário",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "Para gerar sumário automático no Word, é recomendável que os títulos do documento:",
  "alternativas": [
   "Sejam digitados em caixa alta e negrito, sem aplicar estilos.",
   "Fiquem dentro de caixas de texto posicionadas na margem.",
   "Usem os estilos de Título do próprio editor.",
   "Sejam numerados manualmente e seguidos de pontos até a margem.",
   "Sejam digitados em caixa alta e negrito."
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nO sumário é montado a partir dos níveis definidos pelos estilos."
 },
 {
  "id": "MG-INF3-020",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "PROCV",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "Na fórmula =PROCV(E2;A2:C50;3;FALSO), o número 3 indica:",
  "alternativas": [
   "A coluna do intervalo da qual se retorna o valor.",
   "A linha em que a busca deve começar.",
   "A quantidade máxima de resultados que a função pode devolver.",
   "O número de casas decimais aplicado ao valor que for retornado.",
   "A terceira ocorrência do valor procurado na primeira coluna."
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nO terceiro argumento é o índice de coluna; FALSO exige correspondência exata."
 },
 {
  "id": "MG-INF3-021",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Cópia de fórmula",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "A célula C1 contém =A1*$B$1. Copiada para C3, a fórmula passa a ser:",
  "alternativas": [
   "=A3*$B$3",
   "=A1*$B$1",
   "=C3*$B$1",
   "=A3*B3",
   "=A3*$B$1"
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nA referência relativa acompanha o deslocamento; a absoluta permanece."
 },
 {
  "id": "MG-INF3-022",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "SOMASE",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "A função que soma apenas os valores cujas linhas atendem a um critério é:",
  "alternativas": [
   "CONT.SE",
   "SOMA",
   "SOMASE",
   "MÉDIA",
   "CONT.NÚM"
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nSOMASE soma conforme condição; CONT.SE apenas conta."
 },
 {
  "id": "MG-INF3-023",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Controle de alterações",
  "topico": "3.6 Editores de texto, planilhas e apresentações",
  "enunciado": "Para que o revisor de um relatório no Word tenha suas inclusões e exclusões marcadas para aceitação posterior, deve-se ativar:",
  "alternativas": [
   "O Controle de Alterações, na guia Revisão.",
   "A Mala Direta, na guia Correspondências do editor de textos.",
   "O Modo de Leitura, na guia Exibir.",
   "A Proteção por senha de abertura, nas informações do arquivo.",
   "O Pincel de Formatação, localizado na guia Página Inicial."
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nO recurso registra cada edição para aceitar ou rejeitar."
 },
 {
  "id": "MG-INF3-024",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Princípios",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Um ataque de negação de serviço torna o sistema de ocorrências inacessível. O princípio diretamente afetado é a:",
  "alternativas": [
   "Confidencialidade",
   "Integridade",
   "Autenticidade",
   "Disponibilidade",
   "Irretratabilidade"
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nDisponibilidade é o acesso à informação quando necessário."
 },
 {
  "id": "MG-INF3-025",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Autenticação multifator",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Constitui autenticação com dois fatores de naturezas distintas:",
  "alternativas": [
   "Senha de acesso e uma segunda senha diferente.",
   "Senha e código gerado no celular do usuário.",
   "Senha numérica e resposta a uma pergunta secreta.",
   "Cartão magnético e token físico de autenticação.",
   "Impressão digital e reconhecimento facial do usuário."
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nCombina algo que se sabe com algo que se possui."
 },
 {
  "id": "MG-INF3-026",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Spyware",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Um programa instalado sem consentimento registra tudo o que é digitado e envia a terceiros. Trata-se de:",
  "alternativas": [
   "Keylogger",
   "Adware",
   "Rootkit de inicialização",
   "Spam",
   "Firewall"
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nO keylogger, espécie de spyware, captura as teclas digitadas."
 },
 {
  "id": "MG-INF3-027",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Firewall",
  "topico": "3.7 Segurança da informação",
  "enunciado": "A principal função de um firewall é:",
  "alternativas": [
   "Remover vírus já instalados nos arquivos do disco rígido.",
   "Fazer cópias periódicas de segurança dos dados do usuário.",
   "Cifrar todos os arquivos armazenados localmente no computador.",
   "Filtrar o tráfego de rede conforme regras definidas.",
   "Corrigir falhas do sistema por meio de atualizações automáticas."
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nO firewall permite ou bloqueia conexões, sem substituir o antivírus."
 },
 {
  "id": "MG-INF3-028",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Engenharia social",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Alguém liga para um servidor, apresenta-se como técnico do suporte e obtém sua senha. O ataque descrito é de:",
  "alternativas": [
   "Força bruta",
   "Engenharia social",
   "Negação de serviço distribuída",
   "Injeção de código",
   "Interceptação de pacotes"
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nExplora a confiança da pessoa, sem depender de falha técnica."
 },
 {
  "id": "MG-INF3-029",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Backup incremental",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Após um backup completo no domingo, fazem-se incrementais diários. Para restaurar o estado de quarta-feira, são necessários:",
  "alternativas": [
   "Apenas o incremental realizado na própria quarta-feira.",
   "O completo de domingo e somente o incremental de quarta-feira.",
   "Somente os três incrementais, dispensando o backup completo.",
   "Apenas o completo, que se atualiza sozinho a cada incremental.",
   "O completo e os incrementais de segunda, terça e quarta."
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nCada incremental guarda só o que mudou desde o backup anterior."
 },
 {
  "id": "MG-INF3-030",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Hash",
  "topico": "3.7 Segurança da informação",
  "enunciado": "Para verificar se uma imagem forense de disco não foi alterada, o perito compara:",
  "alternativas": [
   "Os nomes e as extensões dos arquivos contidos na imagem.",
   "O tamanho total ocupado em disco pela cópia produzida.",
   "Os resumos criptográficos calculados antes e depois.",
   "As datas de criação exibidas pelo gerenciador de arquivos.",
   "As senhas de acesso cadastradas no equipamento periciado."
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nO hash muda se qualquer bit mudar, evidenciando violação de integridade."
 },
 {
  "id": "MG-INF3-031",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Chave pública",
  "topico": "3.8 e 3.9 Certificação digital e software livre",
  "enunciado": "Para enviar mensagem sigilosa a um delegado com criptografia assimétrica, o remetente a cifra com:",
  "alternativas": [
   "A chave privada do próprio remetente.",
   "A chave pública do delegado.",
   "A chave pública do próprio remetente.",
   "A chave privada do delegado destinatário.",
   "Uma senha enviada junto com a mensagem."
  ],
  "gabarito": "B",
  "comentario": "Gabarito: B.\nSó a chave privada correspondente, do destinatário, decifra."
 },
 {
  "id": "MG-INF3-032",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Autoridade certificadora",
  "topico": "3.8 e 3.9 Certificação digital e software livre",
  "enunciado": "Na ICP-Brasil, a entidade que ocupa o topo da cadeia como Autoridade Certificadora Raiz é o:",
  "alternativas": [
   "Comitê Gestor da Internet no Brasil (CGI.br).",
   "Serviço Federal de Processamento de Dados (Serpro).",
   "Tribunal Superior Eleitoral, pela biometria.",
   "Banco Central do Brasil, pelo sistema financeiro.",
   "Instituto Nacional de Tecnologia da Informação (ITI)."
  ],
  "gabarito": "E",
  "comentario": "Gabarito: E.\nO ITI é a AC-Raiz, nos termos da MP 2.200-2/2001."
 },
 {
  "id": "MG-INF3-033",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Liberdades",
  "topico": "3.8 e 3.9 Certificação digital e software livre",
  "enunciado": "Não integra as quatro liberdades essenciais do software livre a de:",
  "alternativas": [
   "Executar o programa para qualquer propósito.",
   "Estudar o funcionamento e adaptar o código.",
   "Exigir suporte técnico gratuito do autor.",
   "Redistribuir cópias para ajudar outras pessoas.",
   "Distribuir cópias das versões modificadas."
  ],
  "gabarito": "C",
  "comentario": "Gabarito: C.\nAs liberdades são executar, estudar, redistribuir e distribuir modificações; suporte não está entre elas."
 },
 {
  "id": "MG-INF3-034",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Licenças",
  "topico": "3.8 e 3.9 Certificação digital e software livre",
  "enunciado": "Sobre software livre e software gratuito (freeware), é correto afirmar que:",
  "alternativas": [
   "Freeware pode ser gratuito sem permitir acesso ao código.",
   "Software livre não pode ser vendido em nenhuma circunstância.",
   "Todo programa gratuito é, por definição, um software livre.",
   "Software livre é o que foi abandonado pelos direitos autorais.",
   "Freeware sempre autoriza modificar e redistribuir o código-fonte."
  ],
  "gabarito": "A",
  "comentario": "Gabarito: A.\nLiberdade diz respeito a direitos de uso e código, não a preço."
 },
 {
  "id": "MG-INF3-035",
  "concurso": "pcmg",
  "disciplina": "Informática Básica",
  "tema": "Distribuições",
  "topico": "3.8 e 3.9 Certificação digital e software livre",
  "enunciado": "É exemplo de software livre ou de código aberto:",
  "alternativas": [
   "Microsoft Office",
   "Adobe Photoshop",
   "Microsoft Windows",
   "LibreOffice",
   "WinRAR"
  ],
  "gabarito": "D",
  "comentario": "Gabarito: D.\nO LibreOffice é suíte de escritório de código aberto."
 }
]);
