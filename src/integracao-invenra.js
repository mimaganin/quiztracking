// Componente "Integração Inven!RA" (porto pInvenRA)
// Só rotas: recebe os pedidos da Inven!RA e delega nos componentes
// Gestão de Atividades (IAtividades) e Cálculo de Analytics (ICalculo).
const express = require('express');
const gestaoAtividades = require('./gestao-atividades');
const calculoAnalytics = require('./calculo-analytics');

const router = express.Router();

// Constrói o endereço base a partir do pedido (ex.: https://quiztracking.onrender.com)
function urlBase(req) {
  return `${req.protocol}://${req.get('host')}`;
}

// 1. config_url -> página de configuração (HTML gerado pelo Builder)
router.get('/configuracao.html', (req, res) => {
  res.type('html').send(gestaoAtividades.formulario());
});

// 2. json_params_url -> lista de parâmetros de configuração
router.get('/json-params', (req, res) => {
  res.json(gestaoAtividades.listaParametros());
});

// 3. user_url (IDeploy) -> deploy de uma instância da atividade.
// O URL devolvido é o mesmo serviço; o POST (Provide activity) entra depois.
router.get('/deploy', (req, res) => {
  const activityID = req.query.activityID;

  if (!activityID) {
    return res.status(400).json({ erro: 'Falta o parâmetro activityID.' });
  }

  // Mais tarde: preparar o registo de analytics desta instância
  console.log(`Deploy da instância de atividade: ${activityID}`);

  // A Inven!RA espera o URL em texto simples (não JSON)
  const url = `${urlBase(req)}/quiztracking/deploy/${encodeURIComponent(activityID)}`;
  res.type('text/plain').send(url);
});

// 4. analytics_list_url -> lista de analytics disponíveis
router.get('/lista-analytics', (req, res) => {
  res.json(calculoAnalytics.listaAnalytics());
});

// 5. analytics_url -> analytics de uma instância (dados de exemplo)
router.post('/analytics', (req, res) => {
  const activityID = req.body && req.body.activityID;

  if (!activityID) {
    return res.status(400).json({ erro: 'Falta o activityID no corpo do pedido.' });
  }

  res.json(calculoAnalytics.calcular(activityID, urlBase(req)));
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
