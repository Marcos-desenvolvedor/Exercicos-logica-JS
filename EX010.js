const prompt = require("prompt-sync")();

const number = Number(prompt("Digite um número"));

for (let i = 1; i <= number; i++) {
  if (i % 2 == 0) {
    console.log(i);
  }
}
