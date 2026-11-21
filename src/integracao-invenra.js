// Componente "Integração Inven!RA" (porto pInvenRA):
// os serviços que a Inven!RA chama no Activity Provider.
const express = require('express');
const { listaParametros, listaAnalytics, analyticsExemplo } = require('./dados-exemplo');

const router = express.Router();

// Constrói o endereço base a partir do pedido (ex.: https://quiztracking.onrender.com)
function urlBase(req) {
  return `${req.protocol}://${req.get('host')}`;
}

// 1. config_url -> GET /quiztracking/configuracao.html
// Servido como ficheiro estático em server.js (pasta public/).

// 2. json_params_url -> lista de parâmetros de configuração
router.get('/json-params', (req, res) => {
  res.json(listaParametros);
});

// 3. user_url -> deploy de uma instância da atividade
router.get('/deploy', (req, res) => {
  const activityID = req.query.activityID;

  if (!activityID) {
    return res.status(400).json({ erro: 'Falta o parâmetro activityID.' });
  }

  // Mais tarde: preparar o registo de analytics desta instância
  console.log(`Deploy da instância de atividade: ${activityID}`);

  res.json({ url: `${urlBase(req)}/quiztracking/atividade/${activityID}` });
});

// 4. analytics_list_url -> lista de analytics disponíveis
router.get('/lista-analytics', (req, res) => {
  res.json(listaAnalytics);
});

// 5. analytics_url -> analytics de uma instância (dados de exemplo)
router.post('/analytics', (req, res) => {
  const activityID = req.body && req.body.activityID;

  if (!activityID) {
    return res.status(400).json({ erro: 'Falta o activityID no corpo do pedido.' });
  }

  res.json(analyticsExemplo(urlBase(req), activityID));
});

// Extra: página do percurso detalhado (para o link do analytics não dar erro)
router.get('/percurso/:activityID/:stdID', (req, res) => {
  const { activityID, stdID } = req.params;
  res.send(`<!DOCTYPE html>
<html lang="pt">
<head><meta charset="utf-8"><title>Percurso detalhado</title></head>
<body>
  <p>Percurso detalhado do aluno ${escapeHtml(stdID)} na atividade ${escapeHtml(activityID)} (dados de exemplo)</p>
</body>
</html>`);
});

// Evita que texto vindo do URL seja interpretado como HTML
function escapeHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = router;
