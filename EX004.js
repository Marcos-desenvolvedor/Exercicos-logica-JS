const prompt = require("prompt-sync")();

const Nota1 = prompt("Digite a primeira nota:");
const Nota2 = prompt("Digite a segunda nota:");
const Nota3 = prompt("Digite a terceira nota:");

const media = Nota1 + Nota2 + Nota3 / 3;

result = media > 7 ? "Aprovado" : "Reprovado";

console.log(result);
