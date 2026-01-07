const prompt = require("prompt-sync")();

let contadorMaior = 0;
let contadorMenor = 0;

for (let i = 1; i <= 10; i++) {
  const number = Number(prompt("Digite um número: "));

  number >= 0 ? contadorMaior++ : contadorMenor++;
}

console.log(`Foram digitados ${contadorMaior} números POSITIVOS.`);
console.log(`Foram digitados ${contadorMenor} números NEGATIVOS.`);
