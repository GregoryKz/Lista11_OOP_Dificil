class Contato {

  constructor(nome) {
    this.nome = nome;
  }

}

class Agenda {

  constructor() {
    this.contatos = [];
  }

  adicionar(
    contato
  ) {

    this.contatos.push(
      contato
    );

  }

  excluir(nome) {

    this.contatos =
      this.contatos.filter(
        contato =>
          contato.nome !== nome
      );

  }

}

const agenda =
  new Agenda();

agenda.adicionar(
  new Contato(
    "Carlos"
  )
);

agenda.adicionar(
  new Contato(
    "Ana"
  )
);

agenda.excluir(
  "Carlos"
);

console.log(
  agenda.contatos
);