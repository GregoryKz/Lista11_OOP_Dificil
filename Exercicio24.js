class Veiculo {

  constructor(
    nome,
    manutencao
  ) {

    this.nome = nome;
    this.manutencao =
      manutencao;

  }

}

class Empresa {

  constructor() {

    this.veiculos = [];

  }

  adicionarVeiculo(
    veiculo
  ) {

    this.veiculos.push(
      veiculo
    );

  }

  listarManutencao() {

    return this.veiculos.filter(
      veiculo =>
        veiculo.manutencao
    );

  }

}

const empresa =
  new Empresa();

empresa.adicionarVeiculo(
  new Veiculo(
    "Caminhão",
    true
  )
);

empresa.adicionarVeiculo(
  new Veiculo(
    "Van",
    false
  )
);

console.log(
  empresa.listarManutencao()
);