// Padrão Builder (GoF) - "Director".
// Conhece a receita: percorre os campos por ordem e entrega cada um ao construtor.
// Não sabe nada de HTML nem de JSON: isso é com cada construtor.
// Não devolve o produto: o cliente pede-o ao construtor (como no GoF).
const campos = require('./campos');

class DiretorConfiguracao {
  construir(construtor) {
    for (const campo of campos) {
      construtor.adicionarCampo(campo);
    }
  }
}

module.exports = DiretorConfiguracao;
