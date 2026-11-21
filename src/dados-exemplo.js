// Dados de exemplo FIXOS (ainda não há base de dados).
// Usado só pelos componentes Gestão de Atividades e Cálculo de Analytics.

// Parâmetros de configuração da atividade (json_params_url)
const listaParametros = [
  { name: 'titulo', type: 'text/plain' },
  { name: 'instrucoes', type: 'text/plain' },
  { name: 'questoes', type: 'text/plain' },
  { name: 'tempo_limite_min', type: 'integer' },
  { name: 'ordem_aleatoria', type: 'boolean' },
  { name: 'permitir_voltar_atras', type: 'boolean' }
];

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
    { name: 'percurso_detalhado', type: 'URL' }
  ]
};

// Analytics de exemplo de 2 alunos (analytics_url).
// É uma função porque o URL do percurso depende do host e do activityID.
function analyticsExemplo(baseUrl, activityID) {
  const id = encodeURIComponent(activityID);
  return [
    {
      inveniraStdID: '1001',
      quantAnalytics: [
        { name: 'concluiu', type: 'boolean', value: true },
        { name: 'acertos', type: 'integer', value: 7 },
        { name: 'percentagem_acertos', type: 'integer', value: 70 },
        { name: 'tempo_total_seg', type: 'integer', value: 612 },
        { name: 'tempo_medio_questao_seg', type: 'integer', value: 61 },
        { name: 'trocas_de_opcao', type: 'integer', value: 5 },
        { name: 'questoes_com_troca_de_opcao', type: 'integer', value: 3 },
        { name: 'saidas_do_ecra', type: 'integer', value: 1 },
        { name: 'tempo_fora_do_ecra_seg', type: 'integer', value: 24 },
        { name: 'respostas_fora_de_ordem', type: 'integer', value: 2 }
      ],
      qualAnalytics: [
        { name: 'categorias_com_mais_erros', type: 'text/plain', value: 'lei_de_demeter, acoplamento' },
        { name: 'percurso_detalhado', type: 'URL', value: `${baseUrl}/quiztracking/percurso/${id}/1001` }
      ]
    },
    {
      inveniraStdID: '1002',
      quantAnalytics: [
        { name: 'concluiu', type: 'boolean', value: false },
        { name: 'acertos', type: 'integer', value: 4 },
        { name: 'percentagem_acertos', type: 'integer', value: 40 },
        { name: 'tempo_total_seg', type: 'integer', value: 480 },
        { name: 'tempo_medio_questao_seg', type: 'integer', value: 80 },
        { name: 'trocas_de_opcao', type: 'integer', value: 9 },
        { name: 'questoes_com_troca_de_opcao', type: 'integer', value: 5 },
        { name: 'saidas_do_ecra', type: 'integer', value: 3 },
        { name: 'tempo_fora_do_ecra_seg', type: 'integer', value: 95 },
        { name: 'respostas_fora_de_ordem', type: 'integer', value: 0 }
      ],
      qualAnalytics: [
        { name: 'categorias_com_mais_erros', type: 'text/plain', value: 'coesao, padroes_de_criacao' },
        { name: 'percurso_detalhado', type: 'URL', value: `${baseUrl}/quiztracking/percurso/${id}/1002` }
      ]
    }
  ];
}

module.exports = { listaParametros, listaAnalytics, analyticsExemplo };
