class Personagem {

  constructor(
    nome,
    vida,
    ataque
  ) {

    this.nome = nome;
    this.vida = vida;
    this.ataque = ataque;

  }

  atacar(inimigo) {

    inimigo.vida -=
      this.ataque;

  }

}

const heroi =
  new Personagem(
    "Herói",
    100,
    20
  );

const monstro =
  new Personagem(
    "Monstro",
    80,
    10
  );

heroi.atacar(monstro);

console.log(monstro);