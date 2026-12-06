// Definição ÚNICA dos campos de configuração da atividade.
// Daqui saem o formulário (config_url) e a lista de parâmetros (json_params_url),
// por isso os nomes ficam sempre iguais nas duas representações.
//
// name / type  -> o que a Inven!RA recebe no json_params_url
// rotulo/ajuda -> texto mostrado no formulário
// multilinha   -> (só texto) usa <textarea> em vez de <input>
// extras       -> atributos HTML adicionais do campo, pela ordem indicada

const exemploQuestoes = '[{"id":"q1","categoria":"acoplamento","enunciado":"Qual das opções reduz o acoplamento entre módulos?","opcoes":["Herança profunda","Interfaces","Variáveis globais","Chamadas encadeadas"],"correta":1}]';

const campos = [
  {
    name: 'titulo',
    type: 'text/plain',
    rotulo: 'Título',
    ajuda: 'Nome do quiz apresentado aos alunos.'
  },
  {
    name: 'instrucoes',
    type: 'text/plain',
    rotulo: 'Instruções',
    ajuda: 'Texto mostrado ao aluno antes de começar o quiz.',
    multilinha: true
  },
  {
    name: 'questoes',
    type: 'text/plain',
    rotulo: 'Questões (JSON)',
    ajuda: 'Lista de questões em JSON. "correta" é o índice da opção certa (começa em 0).',
    multilinha: true,
    extras: { rows: 6, placeholder: exemploQuestoes }
  },
  {
    name: 'tempo_limite_min',
    type: 'integer',
    rotulo: 'Tempo limite (minutos)',
    ajuda: '0 = sem limite de tempo.',
    extras: { min: 0, value: 0 }
  },
  {
    name: 'ordem_aleatoria',
    type: 'boolean',
    rotulo: 'Ordem aleatória',
    ajuda: 'Se ativo, as questões aparecem por ordem aleatória a cada aluno.'
  },
  {
    name: 'permitir_voltar_atras',
    type: 'boolean',
    rotulo: 'Permitir voltar atrás',
    ajuda: 'Se ativo, o aluno pode regressar a questões anteriores.'
  }
];

module.exports = campos;
