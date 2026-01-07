const prompt = require("prompt-sync")();
const number = Number(prompt("Digite um número: "));

function divisor(N) {
  if (N % 3 == 0 && N % 5 == 0) {
    console.log("FizzBuzz");
    return;
  }

  if (N % 3 == 0) {
    console.log("Fizz");
    return;
  }
  if (N % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log("Não divisor de 3 e 5");
  }
}

for (let i = 1; i <= 30; i++) {
  divisor(i);
}
