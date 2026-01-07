const prompt = require("prompt-sync")();
const Palavras = [];
while (true) {
  const palavra = prompt("Digite uma palavra:");

  if (palavra === "sair") break;
  Palavras.push(palavra);
}

console.log("Você digitou as palvras:");
console.log(Palavras.join(", "));
