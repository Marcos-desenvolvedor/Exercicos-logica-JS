const prompt = require("prompt-sync")();

let Numbers = [];

while (true) {
  const number = Number(prompt("Digite um número:"));
  if (number <= 0) break;

  Numbers.push(number);
}

const sumNumbers = Numbers.reduce((number, acumulator) => {
  return acumulator + number;
}, 0);

console.log(sumNumbers);
