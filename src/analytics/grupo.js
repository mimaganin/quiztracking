// Padrão Composite (GoF) - "Composite".
// Um grupo de questões: uma categoria, ou o questionário inteiro.
// Os filhos podem ser questões ou outros grupos (ex.: subcategorias no futuro).
// Cada pergunta é respondida somando o que os filhos respondem,
// sem o grupo precisar de saber se o filho é uma questão ou outro grupo.
class Grupo {
  constructor(nome) {
    this.nome = nome;
    this.filhos = [];
  }

  adicionar(filho) {
    this.filhos.push(filho);
  }

  totalQuestoes() {
    return this.somar((filho) => filho.totalQuestoes());
  }

  respondidas() {
    return this.somar((filho) => filho.respondidas());
  }

  acertos() {
    return this.somar((filho) => filho.acertos());
  }

  tempoSeg() {
    return this.somar((filho) => filho.tempoSeg());
  }

  trocasDeOpcao() {
    return this.somar((filho) => filho.trocasDeOpcao());
  }

  questoesComTroca() {
    return this.somar((filho) => filho.questoesComTroca());
  }

  // Faz a mesma pergunta a todos os filhos e soma as respostas
  somar(pergunta) {
    let total = 0;
    for (const filho of this.filhos) {
      total += pergunta(filho);
    }
    return total;
  }
}

module.exports = Grupo;
