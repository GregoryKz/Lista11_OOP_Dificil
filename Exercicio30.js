class Elevador {

  constructor(
    totalAndares,
    capacidade
  ) {

    this.andarAtual = 0;
    this.totalAndares =
      totalAndares;

    this.capacidade =
      capacidade;

    this.pessoas = 0;

  }

  subir() {

    if (
      this.andarAtual <
      this.totalAndares
    ) {

      this.andarAtual++;

    }

  }

  descer() {

    if (
      this.andarAtual > 0
    ) {

      this.andarAtual--;

    }

  }

  entrarPessoas(
    quantidade
  ) {

    if (
      this.pessoas +
      quantidade <=
      this.capacidade
    ) {

      this.pessoas +=
        quantidade;

    }

  }

}

const elevador =
  new Elevador(
    10,
    8
  );

elevador.subir();
elevador.subir();

elevador.entrarPessoas(
  5
);

console.log(
  elevador
);