// Ponto de arranque do Activity Provider QuizTracking
const express = require('express');
const cors = require('cors');
const path = require('path');
const integracaoInvenra = require('./src/integracao-invenra');

const app = express();
const PORT = process.env.PORT || 3000;

// No Render o pedido chega através de um proxy (HTTPS).
// Isto faz com que req.protocol devolva "https" em vez de "http".
app.set('trust proxy', true);

app.use(cors());          // permite pedidos de outros domínios (ex.: Inven!RA)
app.use(express.json());  // lê o corpo dos pedidos em JSON

// Ficheiros estáticos (configuracao.html) ficam em /quiztracking/...
app.use('/quiztracking', express.static(path.join(__dirname, 'public')));

// Os 5 serviços da Inven!RA
app.use('/quiztracking', integracaoInvenra);

// Rota simples para confirmar que o serviço está ativo
app.get('/', (req, res) => {
  res.type('text/plain').send('Activity Provider QuizTracking está ativo.');
});

app.listen(PORT, () => {
  console.log(`QuizTracking a correr na porta ${PORT}`);
});
