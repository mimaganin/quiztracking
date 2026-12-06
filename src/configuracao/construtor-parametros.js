// Padrão Builder (GoF) - "ConcreteBuilder" da lista de parâmetros.
// Produto: [{ name, type }, ...] devolvido no json_params_url.
class ConstrutorParametros {
  constructor() {
    this.parametros = [];
  }

  // Para a Inven!RA basta o nome e o tipo de cada campo
  adicionarCampo(campo) {
    this.parametros.push({ name: campo.name, type: campo.type });
  }

  obterResultado() {
    return this.parametros;
  }
}

module.exports = ConstrutorParametros;
