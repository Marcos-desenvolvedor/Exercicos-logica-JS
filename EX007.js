const prompt = require("prompt-sync")();

const number = prompt("Digite um número");

for (let i = 1; i <= 10; i++) {
  console.log(`${i} X ${number} = ${i * number}`);
}
