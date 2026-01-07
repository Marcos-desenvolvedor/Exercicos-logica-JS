const prompt = require("prompt-sync")();
const numberSecret = Math.floor(Math.random() * 100) + 1;

let contador = 0;
while (true) {
  const number = prompt("Digite um número: ");
  contador++;

  if (number == numberSecret) {
    console.log(`Você acertou o número secreto em ${contador} tentativas!`);
    break;
  }

  if (number > numberSecret) {
    console.log("Digite um número menor!");
  } else {
    console.log("Digite um número maior!");
  }
}
