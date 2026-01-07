const prompt = require("prompt-sync")();
const palavras = [
  "carro",
  "computador",
  "carro",
  "janela",
  "cachorro",
  "livro",
];

const palavra = prompt("Digite um palavra: ").toLocaleLowerCase();

if (palavras.includes(palavra)) {
  console.log("Palavra já está na lista");
} else {
  console.log("palavra Adicionada");
}
