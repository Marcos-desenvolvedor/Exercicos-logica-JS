const prompt = require("prompt-sync")();

const palavra = prompt("Digite um palavra:");
const palavraSeparada = palavra.split("");
let Vogais = ["a", "e", "i", "o", "u"];
let contadorVogais = 0;

palavraSeparada.forEach((letra, i) => {
  if (Vogais.includes(letra)) {
    contadorVogais++;
  }
});
console.log(contadorVogais);
