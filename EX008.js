const prompt = require("prompt-sync")();
let Numbers = [];

while (true) {
  const number = prompt("Digite um número:");
  if (number == "Sair") {
    break;
  }
  Numbers.push(number);
}

Numbers.forEach((number) => {
  if (number >= 10 && number <= 20) {
    console.log(`O número ${number} está no Intervalo`);
  } else {
    console.log(`O número ${number} Não Está no Intervalo`);
  }
});
