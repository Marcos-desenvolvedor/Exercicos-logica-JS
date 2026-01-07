const prompt = require("prompt-sync")();

const A = Number(prompt("Digite o lado A do tringulo: "));
const B = Number(prompt("Digite o lado B do tringulo: "));
const C = Number(prompt("Digite o lado C do tringulo: "));

function trinagulo(a, b, c) {
  if (a + b > c && a + c > b && b + c > a) {
    console.log("Pode se formar um tringulo com esses lados!");
  } else {
    console.log("Não pode ser formar um tringulo!");
  }
}

trinagulo(A, B, C);
