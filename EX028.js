const prompt = require("prompt-sync")();

let media = 0;

for (let i = 1; i <= 5; i++) {
  const number = Number(prompt("Digite um número:"));
  media += number;
}
media = media / 5;

console.log(media);
