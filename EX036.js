const prompt = require("prompt-sync")();
const Palavras = ["Abacate", "Abóbora", "Bosta", "Flamengo"];

//Adiciona uma palavra ao Array
const Palavra = Palavras.push(prompt("Digite uma palavra: "));
console.log(Palavras);
