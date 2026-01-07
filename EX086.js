const prompt = require("prompt-sync")();

const number = Number(prompt("NÚMERO RAIZ: "));

const raizQuadrada = Math.sqrt(number);

if (Number.isInteger(raizQuadrada)) {
  console.log("RAIZ EXATA");
} else {
  console.log("RAIZ NÃO EXATA");
}
