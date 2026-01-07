const prompt = require("prompt-sync")();
const palavras = [
  "abacate",
  "bola",
  "cachorro",
  "dinossauro",
  "elefante",
  "foguete",
  "guitarra",
  "helicoptero",
  "igreja",
  "janela",
  "ketchup",
  "limão",
  "montanha",
  "navio",
  "olho",
  "pente",
  "queijo",
  "rosa",
  "sol",
  "tartaruga",
  "uva",
  "vassoura",
  "xadrez",
  "yoga",
  "zebra",
];

const palavra = prompt("Digite um palavra: ");
palavras.push(palavra);
console.log(palavras);
