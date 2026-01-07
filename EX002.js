const prompt = require("prompt-sync")();
const number = prompt("Digite um número:");

resultado = number % 2 == 0 ? "Par" : "Impar";

console.log(resultado);
