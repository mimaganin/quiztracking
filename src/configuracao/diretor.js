// Padrão Builder (GoF) - "Director".
// Conhece a receita: percorre os campos por ordem e, para cada um,
// chama o passo do construtor que corresponde ao seu tipo.
// Não sabe nada de HTML nem de JSON: isso é com cada construtor.
class Diretor {
  constructor(campos) {
    this.campos = campos;
  }

  construir(construtor) {
    construtor.reiniciar();

    for (const campo of this.campos) {
      switch (campo.type) {
        case 'text/plain':
          construtor.adicionarTexto(campo);
          break;
        case 'integer':
          construtor.adicionarInteiro(campo);
          break;
        case 'boolean':
          construtor.adicionarBooleano(campo);
          break;
        default:
          throw new Error(`Tipo de campo desconhecido: ${campo.type}`);
      }
    }

    return construtor.obterResultado();
  }
}

module.exports = Diretor;
