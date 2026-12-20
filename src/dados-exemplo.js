// Dados de exemplo FIXOS (ainda não há base de dados nem Provide activity).
// Usado só pelo componente Cálculo de Analytics.
// Agora guardam as RESPOSTAS dos alunos (o que o Registo de Eventos vai guardar),
// e não os resultados já prontos: os resultados são calculados com o Composite.

// Analytics disponíveis (analytics_list_url)
const listaAnalytics = {
  quantAnalytics: [
    { name: 'concluiu', type: 'boolean' },
    { name: 'acertos', type: 'integer' },
    { name: 'percentagem_acertos', type: 'integer' },
    { name: 'tempo_total_seg', type: 'integer' },
    { name: 'tempo_medio_questao_seg', type: 'integer' },
    { name: 'trocas_de_opcao', type: 'integer' },
    { name: 'questoes_com_troca_de_opcao', type: 'integer' },
    { name: 'saidas_do_ecra', type: 'integer' },
    { name: 'tempo_fora_do_ecra_seg', type: 'integer' },
    { name: 'respostas_fora_de_ordem', type: 'integer' }
  ],
  qualAnalytics: [
    { name: 'categorias_com_mais_erros', type: 'text/plain' },
    { name: 'desempenho_por_categoria', type: 'text/plain' },
    { name: 'percurso_detalhado', type: 'URL' }
  ]
};

// Questões de exemplo (formato do parâmetro "questoes", sem enunciado e opções).
// Cada questão tem uma categoria (tema).
const questoesExemplo = [
  { id: 'q1', categoria: 'acoplamento' },
  { id: 'q2', categoria: 'acoplamento' },
  { id: 'q3', categoria: 'acoplamento' },
  { id: 'q4', categoria: 'coesao' },
  { id: 'q5', categoria: 'coesao' },
  { id: 'q6', categoria: 'lei_de_demeter' },
  { id: 'q7', categoria: 'lei_de_demeter' },
  { id: 'q8', categoria: 'padroes_de_criacao' },
  { id: 'q9', categoria: 'padroes_de_criacao' },
  { id: 'q10', categoria: 'padroes_de_criacao' }
];

// Sessões de exemplo de 2 alunos.
// "sessao": dados do quiz inteiro (não pertencem a nenhuma questão).
// "respostas": uma entrada por questão respondida (tempo em segundos, nº de trocas de opção).
const alunosExemplo = [
  {
    inveniraStdID: '1001',
    sessao: { concluiu: true, saidasDoEcra: 1, tempoForaSeg: 24, foraDeOrdem: 2 },
    respostas: {
      q1: { acertou: true, tempoSeg: 55, trocas: 0 },
      q2: { acertou: false, tempoSeg: 70, trocas: 2 },
      q3: { acertou: true, tempoSeg: 48, trocas: 0 },
      q4: { acertou: true, tempoSeg: 52, trocas: 0 },
      q5: { acertou: true, tempoSeg: 60, trocas: 1 },
      q6: { acertou: false, tempoSeg: 81, trocas: 2 },
      q7: { acertou: false, tempoSeg: 75, trocas: 0 },
      q8: { acertou: true, tempoSeg: 58, trocas: 0 },
      q9: { acertou: true, tempoSeg: 54, trocas: 0 },
      q10: { acertou: true, tempoSeg: 59, trocas: 0 }
    }
  },
  {
    // Não terminou: respondeu só às 6 primeiras questões
    inveniraStdID: '1002',
    sessao: { concluiu: false, saidasDoEcra: 3, tempoForaSeg: 95, foraDeOrdem: 0 },
    respostas: {
      q1: { acertou: true, tempoSeg: 70, trocas: 1 },
      q2: { acertou: true, tempoSeg: 85, trocas: 3 },
      q3: { acertou: false, tempoSeg: 90, trocas: 2 },
      q4: { acertou: false, tempoSeg: 75, trocas: 2 },
      q5: { acertou: true, tempoSeg: 80, trocas: 1 },
      q6: { acertou: true, tempoSeg: 80, trocas: 0 }
    }
  }
];

module.exports = { listaAnalytics, questoesExemplo, alunosExemplo };
