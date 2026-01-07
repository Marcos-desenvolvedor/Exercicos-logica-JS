const prompt = require("prompt-sync")();
let Numbers = [];

while (true) {
  const number = Number(prompt("Digite um número:"));
  if (number == "0") break;
  Numbers.push(number);
}
console.log(Numbers);

let maior = 0;
Numbers.forEach((number) => {
  if (maior < number) {
    maior = number;
  }
});

console.log(`O maior número digitado foi: ${maior}`);
