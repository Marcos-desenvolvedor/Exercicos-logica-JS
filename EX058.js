const prompt = require("prompt-sync")();

const palavra = prompt("Digite uma palavra: ");

let contagem = {};

for (let i = 0; i < palavra.length; i++) {
  const p = palavra[i];
  if (contagem[p]) {
    contagem[p] += 1;
  } else {
    contagem[p] = 1;
  }
}

for (letra in contagem) {
  console.log(
    `A letra ${letra} apareceu na palavra ${palavra} ${contagem[letra]} vezes`
  );
}
