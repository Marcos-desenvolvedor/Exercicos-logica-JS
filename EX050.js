const prompt = require("prompt-sync")();

const texto = prompt("Digite um texto: ");
const ArrayTexto = texto.split(" ");

console.log(ArrayTexto);
