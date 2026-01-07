const prompt = require("prompt-sync")();

const number = prompt("Digite um número:");
const number2 = prompt("Digite um número:");

result = number > number2 ? "1 é maior" : "2 é maior";

if (number > number2) {
  console.log(`Número ${number} é maior que ${number2}`);
} else {
  console.log(`Número ${number2} é maior que ${number}`);
}

console.log(result);
