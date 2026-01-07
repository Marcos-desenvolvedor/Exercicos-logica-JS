const prompt = require("prompt-sync")();
let USUARIOS = [];

// funções VERIFICAÇÃO
const regras = {
  numeros: /[0-9]/,
  minusculas: /[a-z]/,
  maiusculas: /[A-Z]/,
  caractere: /[^A-Za-z0-9]/,
};

function ValidarSenha(senha) {
  let erros = [];

  if (senha.length < 8) {
    erros.push("A senha deve conter no mínimo 8 caracteres");
  }

  if (!regras.numeros.test(senha)) {
    erros.push(" A senha deve conter números");
  }

  if (!regras.minusculas.test(senha)) {
    erros.push(" A senha deve conter letras minúsculas");
  }

  if (!regras.maiusculas.test(senha)) {
    erros.push(" A senha deve conter letras maiúsculas");
  }

  if (!regras.caractere.test(senha)) {
    erros.push(" A senha deve conter caracteres especiais");
  }

  return erros;
}

function ValidarUsuario(usuario) {
  return USUARIOS.find((u) => u.nome === usuario);
}

function verificarSenha(usuario, senha) {
  const indexUsuario = USUARIOS.find((u) => u.nome === usuario);
  if (indexUsuario.Senha === senha) {
    return true;
  }
}

// Funções PRINCIPAIS
function cadastrar() {
  let usuario = prompt("USUARIO: ");

  while (ValidarUsuario(usuario)) {
    console.log("USUARIO JÁ EXISTE, DIGITE OUTRO");
    usuario = prompt("USUARIO: ");
  }

  let senha = prompt("SENHA: ");

  let erros = ValidarSenha(senha);
  while (erros.length > 0) {
    console.log(`SENHA INVALIDA `);
    console.log(erros.splice("/n"));
    senha = prompt("SENHA: ");
  }

  USUARIOS.push({
    nome: usuario,
    Senha: senha,
  });
}

// FUNÇÕES BANCOS

let saldo = 0;

// DEPOSITAR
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

//SACAR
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

// VER SALDO
function verSaldo() {
  console.log(`SALDO ATUAL: R$${saldo}`);
}

function LOGAR() {
  let usuario = prompt("LOGIN: ");

  while (!ValidarUsuario(usuario)) {
    console.log("USUARIO NÃO ENCONTRADO, DIGITE NOVAMENTE");
    usuario = prompt("LOGIN USUARIO: ");
  }

  let senha = prompt("LOGIN SENHA: ");

  while (!verificarSenha(usuario, senha)) {
    console.log("SENHA INVÁLIDA, DIGITE NOVAMENTE");
    senha = prompt("LOGIN SENHA: ");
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
}

// PARTE DINAMICA
console.log(" 1 - CADASTAR");
console.log(" 2 - LOGAR");
console.log(" 3 - SAIR");

while (true) {
  let opcao = prompt("OPÇÃO: ");

  switch (opcao) {
    case "1":
      cadastrar();
      break;
    case "2":
      LOGAR();
      break;
    case "3":
      console.log("VOCÊ SAIU DO PROGAMA");
      return;
    default:
      console.log("OPÇÃO INVÁLIDA");
      break;
  }
}
