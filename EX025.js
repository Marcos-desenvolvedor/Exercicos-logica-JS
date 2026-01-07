const prompt = require("prompt-sync")();

let MaiorNumber = 0;

for (let i = 1; i <= 3; i++) {
  const number = Number(prompt("Digite um número: "));

  MaiorNumber = number > MaiorNumber ? number : MaiorNumber;
}

console.log(`O maior número digitado foi: ${MaiorNumber}`);
