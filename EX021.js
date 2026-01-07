const prompt = require("prompt-sync")();

const Number = prompt("Digite um número:");

let Mostar = ``;
let Fatorial = 1;

for (let i = Number; i >= 1; i--) {
  Fatorial *= i;
  if (i === 1) {
    Mostar += `${i} = ${Fatorial} `;
  } else {
    Mostar += `${i} X `;
  }
}

console.log(Mostar);
