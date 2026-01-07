const prompt = require("prompt-sync")();
const palavra = prompt("Digite uma palavra:");

const letra = palavra.split("");
console.log(letra);
let Invertido = [];

for (let i = letra.length - 1; i >= 0; i--) {
  Invertido.push(letra[i]);
}

let PalavraJunta = Invertido.join("");

if (palavra == PalavraJunta) {
  console.log(`A palavra ${palavra} de traz para frente e igual!`);
} else {
  console.log(`A palara ${palavra} não é igual de traz para frente!`);
}
