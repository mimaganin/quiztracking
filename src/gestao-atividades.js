// Componente "Gestão de Atividades" (interface IAtividades)
// Configuração da atividade: formulário, parâmetros e acesso dos alunos.
// O formulário e os parâmetros são construídos com o padrão Builder
// a partir da mesma definição de campos (src/configuracao/campos.js).
const DiretorConfiguracao = require('./configuracao/diretor');
const ConstrutorFormulario = require('./configuracao/construtor-formulario');
const ConstrutorParametros = require('./configuracao/construtor-parametros');

// Página HTML de configuração (config_url)
function formulario() {
  const construtor = new ConstrutorFormulario();
  const diretor = new DiretorConfiguracao();
  diretor.construir(construtor);
  return construtor.obterResultado();
}

// Lista de parâmetros de configuração (json_params_url)
function listaParametros() {
  const construtor = new ConstrutorParametros();
  const diretor = new DiretorConfiguracao();
  diretor.construir(construtor);
  return construtor.obterResultado();
}

// Acesso de um aluno a uma instância (POST do user_url, "Provide activity")
function criarAcesso(activityID, alunoID, params) {
  throw new Error('Ainda não implementado (Provide activity)');
}

module.exports = { formulario, listaParametros, criarAcesso };
