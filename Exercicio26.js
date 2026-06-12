class Conta {

  constructor(
    titular,
    saldo
  ) {

    this.titular =
      titular;

    this.saldo =
      saldo;

  }

  transferir(
    valor,
    contaDestino
  ) {

    if (
      valor <= this.saldo
    ) {

      this.saldo -= valor;

      contaDestino.saldo +=
        valor;

    }

  }

}

const conta1 =
  new Conta(
    "Gregory",
    1000
  );

const conta2 =
  new Conta(
    "Maria",
    500
  );

conta1.transferir(
  200,
  conta2
);

console.log(conta1);
console.log(conta2);