class Estacionamento {

  constructor(
    limite
  ) {

    this.limite =
      limite;

    this.veiculos =
      [];

  }

  estacionar(
    veiculo
  ) {

    if (
      this.veiculos.length <
      this.limite
    ) {

      this.veiculos.push(
        veiculo
      );

    } else {

      console.log(
        "Sem vagas"
      );

    }

  }

}

const estacionamento =
  new Estacionamento(
    2
  );

estacionamento.estacionar(
  "Carro"
);

estacionamento.estacionar(
  "Moto"
);

estacionamento.estacionar(
  "Van"
);

console.log(
  estacionamento.veiculos
);