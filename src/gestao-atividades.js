// Componente "Gestão de Atividades" (interface IAtividades)
// Configuração da atividade: formulário, parâmetros e acesso dos alunos.
const path = require('path');
const dados = require('./dados-exemplo');

// Caminho da página de configuração (config_url)
function formulario() {
  return path.join(__dirname, '..', 'public', 'configuracao.html');
}

// Lista de parâmetros de configuração (json_params_url)
function listaParametros() {
  return dados.listaParametros;
}

// Acesso de um aluno a uma instância (POST do user_url, "Provide activity")
function criarAcesso(activityID, alunoID, params) {
  throw new Error('Ainda não implementado (Provide activity)');
}

module.exports = { formulario, listaParametros, criarAcesso };
