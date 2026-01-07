const prompt = require("prompt-sync")();
const Number = prompt("Digite um número:");

let N1 = 0;
let N2 = 1;
let resultado = [];

for (let i = 0; i <= Number; i++) {
  resultado.push(N1);
  const proximo = N1 + N2;
  N1 = N2;
  N2 = proximo;
}

console.log(resultado.join(", "));
