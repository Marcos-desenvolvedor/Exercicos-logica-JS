const prompt = require("prompt-sync")();

const name = prompt("Digite seu nome: ");
const age = Number(prompt("Digite sua idade: "));
const city = prompt("Digite sua cidade natal: ");

const nameFormatd = name.at(0).toUpperCase() + name.slice(1).toLowerCase();
const cityFormatd = city.at(0).toUpperCase() + city.slice(1).toLowerCase();

console.log(
  `Olá ${nameFormatd}, seja bem-vindo, você tem ${age} anos. Você mora em ${cityFormatd}`
);
