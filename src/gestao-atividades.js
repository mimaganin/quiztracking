// Componente "Gestão de Atividades" (interface IAtividades)
// Configuração da atividade: formulário, parâmetros e acesso dos alunos.
// O formulário e os parâmetros são construídos com o padrão Builder
// a partir da mesma definição de campos (src/configuracao/campos.js).
const campos = require('./configuracao/campos');
const Diretor = require('./configuracao/diretor');
const ConstrutorFormulario = require('./configuracao/construtor-formulario');
const ConstrutorParametros = require('./configuracao/construtor-parametros');

const diretor = new Diretor(campos);

// Página HTML de configuração (config_url)
function formulario() {
  return diretor.construir(new ConstrutorFormulario());
}

// Lista de parâmetros de configuração (json_params_url)
function listaParametros() {
  return diretor.construir(new ConstrutorParametros());
}

// Acesso de um aluno a uma instância (POST do user_url, "Provide activity")
function criarAcesso(activityID, alunoID, params) {
  throw new Error('Ainda não implementado (Provide activity)');
}

module.exports = { formulario, listaParametros, criarAcesso };
