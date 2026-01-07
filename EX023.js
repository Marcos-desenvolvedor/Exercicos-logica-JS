const prompt = require("prompt-sync")();

const number = Number(prompt("Digite um número:"));
let sum = 0;

for (let i = 1; i <= number; i++) {
  sum += i;
}
console.log(`A soma de todos os números até ${number} é: ${sum}`);
