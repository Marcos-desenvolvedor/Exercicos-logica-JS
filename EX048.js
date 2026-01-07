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

const palavra = prompt("Digite um palavra:  ");

const NewArray = palavras.filter(function (p) {
  if (p !== palavra) {
    return p;
  }
});

console.log(NewArray);

const indice = palavras.indexOf(palavra);

if (indice !== -1) {
  palavras.splice(indice, 1);
  console.log(`"${palavra}" foi removida da lista.`);
} else {
  console.log(`"${palavra}" não foi encontrada na lista.`);
}

console.log(palavras);
