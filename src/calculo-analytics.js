// Componente "Cálculo de Analytics" (interface ICalculo)
// Por agora devolve dados de exemplo; mais tarde calcula a partir dos eventos guardados.
const dados = require('./dados-exemplo');

// Lista de analytics disponíveis (analytics_list_url)
function listaAnalytics() {
  return dados.listaAnalytics;
}

// Analytics dos alunos de uma instância (analytics_url)
function calcular(activityID, baseUrl) {
  return dados.analyticsExemplo(baseUrl, activityID);
}

module.exports = { listaAnalytics, calcular };
