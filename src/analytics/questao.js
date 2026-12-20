// Padrão Composite (GoF) - "Leaf" (folha).
// Uma questão do quiz com a resposta de um aluno.
// Responde às mesmas perguntas que um Grupo, mas a partir dos seus próprios dados.
//
// resposta (pode ser null se o aluno não respondeu):
//   { acertou: true/false, tempoSeg: 45, trocas: 2 }
class Questao {
  constructor(id, resposta) {
    this.id = id;
    this.resposta = resposta || null;
  }

  totalQuestoes() {
    return 1;
  }

  respondidas() {
    return this.resposta ? 1 : 0;
  }

  acertos() {
    return this.resposta && this.resposta.acertou ? 1 : 0;
  }

  tempoSeg() {
    return this.resposta ? this.resposta.tempoSeg : 0;
  }

  trocasDeOpcao() {
    return this.resposta ? this.resposta.trocas : 0;
  }

  questoesComTroca() {
    return this.trocasDeOpcao() > 0 ? 1 : 0;
  }
}

module.exports = Questao;
