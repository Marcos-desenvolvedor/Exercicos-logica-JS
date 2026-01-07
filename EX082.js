const prompt = require("prompt-sync")();

let saldo = 0;

function depositar() {
  let deposito;

  while (true) {
    deposito = Number(prompt("DEPOSITO: "));

    if (deposito > 0) break;
    console.log("VALOR INVÁLIDO, TENTE NOVAMENTE!");
  }
  saldo += deposito;
  console.log("DEPOSITO EFETUADO!");
}

function sacar() {
  let saque;

  while (true) {
    saque = Number(prompt("SAQUE: "));

    if (saque < 0) {
      console.log("VALOR INVÁLIDO!");
    } else if (saque > saldo) {
      console.log("SALDO INSUFICIENTE!");
    } else {
      break;
    }
  }
  saldo -= saque;
  console.log("SAQUE EFETUADO!");
}

  function verSaldo() {
    console.log(`SALDO ATUAL: R$${saldo}`);
  }

while (true) {
  console.log(" 1 - DEPOSITAR");
  console.log(" 2 - SACAR");
  console.log(" 3 - VER SALDO");
  console.log(" 4 SAIR");

  const opcao = prompt("Qual sua opção: ");

  switch (opcao) {
    case "1":
      depositar();
      break;

    case "2":
      sacar();
      break;

    case "3":
      verSaldo();
      break;

    case "4":
      console.log("SAIU DO BANCO");
      return;

    default:
      console.log("OPÇÃO INVÁLIDA!");
  }
}
