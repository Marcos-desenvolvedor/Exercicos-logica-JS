const prompt = require("prompt-sync")();

let contagem = "";
const number = Number(prompt("Digite um número: "));

for (let i = number; i >= 0; i--) {
  if (i === 0) {
    contagem += i;
    break;
  }
  contagem += `${i},`;
}
console.log(contagem);
