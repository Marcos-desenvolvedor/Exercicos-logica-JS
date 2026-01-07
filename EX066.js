const prompt = require("prompt-sync")();
function ValorCompra(valor, cupon) {
  const Total = valor - (valor * cupon) / 100;
  console.log(`A compra com desconto foi de ${Total.toFixed(2)}`);
}

const valor = Number(prompt("Digite o valor da compra: "));
const cupon = Number(prompt("Digite o valor do cupon: "));

ValorCompra(valor, cupon);