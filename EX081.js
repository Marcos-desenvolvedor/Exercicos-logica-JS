const prompt = require("prompt-sync")();
const senha = prompt("Digite sua senha: ");

function verificar(palavra) {
  const regras = {
    maiuscula: /[A-Z]/.test(palavra),
    numeros: /[0-9]/.test(palavra),
    caracacter: /[^A-Za-z0-9]/.test(palavra),
  };

  if (regras.maiuscula && regras.numeros && regras.caracacter) {
    console.log("Senha forte");
  } else {
    console.log("Senha fraca!");
  }
}
verificar(senha);
