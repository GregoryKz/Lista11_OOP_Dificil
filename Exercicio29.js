class Musica {

  constructor(
    nome,
    duracao
  ) {

    this.nome =
      nome;

    this.duracao =
      duracao;

  }

}

class Playlist {

  constructor() {

    this.musicas = [];

  }

  adicionar(
    musica
  ) {

    this.musicas.push(
      musica
    );

  }

  ordenarPorDuracao() {

    this.musicas.sort(
      (a, b) =>
        a.duracao -
        b.duracao
    );

  }

}

const playlist =
  new Playlist();

playlist.adicionar(
  new Musica(
    "Música A",
    200
  )
);

playlist.adicionar(
  new Musica(
    "Música B",
    150
  )
);

playlist.ordenarPorDuracao();

console.log(
  playlist.musicas
);