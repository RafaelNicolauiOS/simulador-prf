/* TAF — Polícia Rodoviária Federal (Edital nº 1/2021 — Cebraspe) */
window.TAF = {
  titulo: 'TAF — PRF (Policial Rodoviário Federal)',
  resumo: 'Cinco testes aplicados em sequência no mesmo dia (Edital nº 1/2021 — Cebraspe). Cada teste vale de 0 a 5 pontos: é obrigatório fazer no mínimo 2,00 pts em CADA teste e média aritmética ≥ 3,00 pts no conjunto.',
  regras: [
    'ATENÇÃO: fazer apenas o índice mínimo (2,00 pts) em todos os 5 testes resulta em média 2,00 e REPROVA — você precisa de média ≥ 3,00!',
    'Os índices abaixo são os pisos mínimos (2,00 pts) para não ser eliminado diretamente em cada exercício.',
    'Prepare margem acima do mínimo em pelo menos 3–4 testes para garantir a média 3,00.'
  ],
  exercicios: [
    { id: 'barra', nome: 'Flexão em barra fixa', tipoM: 'Dinâmico (pronada)', tipoF: 'Suspensão estática', indiceM: 'Mín. 3 repetições (2 pts)', indiceF: 'Mín. 10 segundos (2 pts)', placeholderM: 'Ex.: 6 reps', placeholderF: 'Ex.: 18 s', regras: 'Pegada pronada (palmas para frente). Queixo acima da barra e extensão total dos braços (masc.).' },
    { id: 'shuttle', nome: 'Shuttle Run (ir e vir)', tipoM: 'Agilidade (9,14 m)', tipoF: 'Agilidade (9,14 m)', indiceM: 'Máx. 13,99 s (2 pts)', indiceF: 'Máx. 15,99 s (2 pts)', placeholderM: 'Ex.: 12,1 s', placeholderF: 'Ex.: 14,2 s', regras: 'Buscar dois blocos de madeira a 9,14 m e trazê-los um de cada vez até a linha de partida.' },
    { id: 'impulsao', nome: 'Impulsão horizontal', tipoM: 'Salto parado', tipoF: 'Salto parado', indiceM: 'Mín. 2,01 metros (2 pts)', indiceF: 'Mín. 1,61 metro (2 pts)', placeholderM: 'Ex.: 2,20 m', placeholderF: 'Ex.: 1,75 m', regras: 'Salto à frente com os dois pés juntos partindo de posição estática atrás da linha.' },
    { id: 'abdominal', nome: 'Flexão abdominal (1 min)', tipoM: 'Resistência local', tipoF: 'Resistência local', indiceM: 'Mín. 35 repetições (2 pts)', indiceF: 'Mín. 28 repetições (2 pts)', placeholderM: 'Ex.: 42 reps', placeholderF: 'Ex.: 35 reps', regras: 'Executar o maior número de repetições válidas em até 1 minuto.' },
    { id: 'c12', nome: 'Corrida de 12 minutos', tipoM: 'Resistência aeróbica', tipoF: 'Resistência aeróbica', indiceM: 'Mín. 2.301 metros (2 pts)', indiceF: 'Mín. 2.001 metros (2 pts)', placeholderM: 'Ex.: 2.550 m', placeholderF: 'Ex.: 2.200 m', regras: 'Percorrer a maior distância possível em 12 minutos na pista demarcada.' }
  ],
  checklist: [
    { id: 'atestado', texto: 'Atestado médico específico de aptidão física dentro do prazo do edital.' },
    { id: 'doc', texto: 'Documento oficial de identidade original com foto.' },
    { id: 'media', texto: 'Simular os 5 testes no mesmo dia e confirmar média ≥ 3,00 pts (não só o piso 2,00!).' },
    { id: 'roupa', texto: 'Roupa esportiva e tênis adequado para corrida/shuttle run/salto.' }
  ]
};
