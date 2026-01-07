const prompt = require("prompt-sync")();
let Numbers = [];

console.log("Digite 0 para sair:");
while (true) {
  const number = Number(prompt("Digite um número:"));
  if (number <= 0) break;

  Numbers.push(number);
}
console.log(Numbers);

let sum = 0;
Numbers.forEach((number) => {
  sum += number;
});
const media = sum / Numbers.length;

const AcimaMedia = Numbers.filter((number) => {
  return number >= media;
});

console.log(media);
console.log(AcimaMedia);
