const prompt = require("prompt-sync")();

// METODO 1
const Numbers = [2, 34, 7, -5, 10];
const Invertido = Numbers.reverse();

console.log(Invertido);

// METODO 2

let ArrayInvertido = [];

for (let i = Numbers.length - 1; i >= 0; i--) {
  ArrayInvertido.push(Numbers[i]);
}

console.log(ArrayInvertido);
