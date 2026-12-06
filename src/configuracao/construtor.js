// Padrão Builder (GoF) - interface "Builder".
// Define os passos de construção que o Diretor pode chamar.
// Cada construtor concreto decide COMO representa cada passo
// (HTML do formulário, lista JSON de parâmetros, ...).
class Construtor {
  // Começa um resultado novo (permite reutilizar o construtor)
  reiniciar() {
    throw new Error('reiniciar() não implementado');
  }

  // Um passo por tipo de campo
  adicionarTexto(campo) {
    throw new Error('adicionarTexto() não implementado');
  }

  adicionarInteiro(campo) {
    throw new Error('adicionarInteiro() não implementado');
  }

  adicionarBooleano(campo) {
    throw new Error('adicionarBooleano() não implementado');
  }

  // Devolve o produto final
  obterResultado() {
    throw new Error('obterResultado() não implementado');
  }
}

module.exports = Construtor;
