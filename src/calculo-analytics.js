// Componente "Cálculo de Analytics" (interface ICalculo)
// Calcula as analytics a partir das respostas dos alunos, com o padrão Composite:
// questionário -> categorias -> questões. A mesma pergunta (acertos, tempo, trocas...)
// é feita ao questionário inteiro ou a uma categoria, da mesma forma.
// Por agora as respostas vêm de dados de exemplo; mais tarde, do Registo de Eventos.
const dados = require('./dados-exemplo');
const Questao = require('./analytics/questao');
const Grupo = require('./analytics/grupo');

// Lista de analytics disponíveis (analytics_list_url)
function listaAnalytics() {
  return dados.listaAnalytics;
}

// Analytics dos alunos de uma instância (analytics_url)
function calcular(activityID, baseUrl) {
  const id = encodeURIComponent(activityID);

  return dados.alunosExemplo.map((aluno) => {
    const questionario = montarQuestionario(dados.questoesExemplo, aluno.respostas);
    return {
      inveniraStdID: aluno.inveniraStdID,
      quantAnalytics: quantitativas(questionario, aluno.sessao),
      qualAnalytics: [
        { name: 'categorias_com_mais_erros', type: 'text/plain', value: categoriasComMaisErros(questionario) },
        { name: 'desempenho_por_categoria', type: 'text/plain', value: desempenhoPorCategoria(questionario) },
        { name: 'percurso_detalhado', type: 'URL', value: `${baseUrl}/quiztracking/percurso/${id}/${aluno.inveniraStdID}` }
      ]
    };
  });
}

// Monta a árvore: um Grupo por categoria, dentro do Grupo do questionário.
function montarQuestionario(questoes, respostas) {
  const questionario = new Grupo('questionario');
  const categorias = {};

  for (const q of questoes) {
    if (!categorias[q.categoria]) {
      categorias[q.categoria] = new Grupo(q.categoria);
      questionario.adicionar(categorias[q.categoria]);
    }
    categorias[q.categoria].adicionar(new Questao(q.id, respostas[q.id]));
  }

  return questionario;
}

// Analytics quantitativas: as do quiz pedem-se à raiz da árvore;
// as da sessão (saídas do ecrã, etc.) não pertencem a nenhuma questão.
function quantitativas(questionario, sessao) {
  const total = questionario.totalQuestoes();
  const respondidas = questionario.respondidas();

  return [
    { name: 'concluiu', type: 'boolean', value: sessao.concluiu },
    { name: 'acertos', type: 'integer', value: questionario.acertos() },
    { name: 'percentagem_acertos', type: 'integer', value: Math.round(questionario.acertos() * 100 / total) },
    { name: 'tempo_total_seg', type: 'integer', value: questionario.tempoSeg() },
    { name: 'tempo_medio_questao_seg', type: 'integer', value: respondidas ? Math.round(questionario.tempoSeg() / respondidas) : 0 },
    { name: 'trocas_de_opcao', type: 'integer', value: questionario.trocasDeOpcao() },
    { name: 'questoes_com_troca_de_opcao', type: 'integer', value: questionario.questoesComTroca() },
    { name: 'saidas_do_ecra', type: 'integer', value: sessao.saidasDoEcra },
    { name: 'tempo_fora_do_ecra_seg', type: 'integer', value: sessao.tempoForaSeg },
    { name: 'respostas_fora_de_ordem', type: 'integer', value: sessao.foraDeOrdem }
  ];
}

// Categorias com o maior número de respostas erradas (ex.: "lei_de_demeter")
function categoriasComMaisErros(questionario) {
  let maximo = 0;
  for (const categoria of questionario.filhos) {
    maximo = Math.max(maximo, erros(categoria));
  }
  if (maximo === 0) {
    return '';
  }
  return questionario.filhos
    .filter((categoria) => erros(categoria) === maximo)
    .map((categoria) => categoria.nome)
    .join(', ');
}

// Acertos por categoria (ex.: "acoplamento: 2/3, coesao: 2/2")
function desempenhoPorCategoria(questionario) {
  return questionario.filhos
    .map((categoria) => `${categoria.nome}: ${categoria.acertos()}/${categoria.totalQuestoes()}`)
    .join(', ');
}

// Respostas dadas mas erradas (questões sem resposta não contam como erro)
function erros(grupo) {
  return grupo.respondidas() - grupo.acertos();
}

module.exports = { listaAnalytics, calcular };
