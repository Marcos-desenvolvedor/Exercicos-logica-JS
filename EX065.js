const prompt = require("prompt-sync")();

const idade = prompt("Digite sua iade: ");

if (idade >= 60) {
  console.log("Idoso");
} else if (idade >= 18) {
  console.log("Adulto");
} else if (idade >= 12) {
  console.log("Adolescente");
} else {
  console.log("Crinça");
}
