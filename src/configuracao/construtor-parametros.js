// Padrão Builder (GoF) - "ConcreteBuilder" da lista de parâmetros.
// Produto: [{ name, type }, ...] devolvido no json_params_url.
const Construtor = require('./construtor');

class ConstrutorParametros extends Construtor {
  reiniciar() {
    this.parametros = [];
  }

  // Para a Inven!RA basta o nome e o tipo, seja qual for o tipo
  adicionarTexto(campo) {
    this.adicionarParametro(campo);
  }

  adicionarInteiro(campo) {
    this.adicionarParametro(campo);
  }

  adicionarBooleano(campo) {
    this.adicionarParametro(campo);
  }

  adicionarParametro(campo) {
    this.parametros.push({ name: campo.name, type: campo.type });
  }

  obterResultado() {
    return this.parametros;
  }
}

module.exports = ConstrutorParametros;
