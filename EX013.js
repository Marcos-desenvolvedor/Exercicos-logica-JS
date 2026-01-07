const prompt = require("prompt-sync")();
let Numbers = [];

console.log("Digite um número NEGATIVO para sair:");
while (true) {
  const number = Number(prompt("Digite um número:"));
  if (number < 0) break;

  Numbers.push(number);
}

const Pares = Numbers.filter((number) => {
  return number % 2 == 0;
});

console.log("Array dos Números PARES digitados");
console.log(Pares);
