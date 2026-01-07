const frutas = ["Banana", "Maça", "Melão", "Abacate"];

// Mostra na posição 3
console.log(frutas[2]);

const numbers = [3.5, 34, 1, 65, -32, -20];

const Sum = numbers.reduce(function (acumulador, number) {
  return acumulador + number;
}, 0);

console.log(Sum);

const pares = numbers.filter(function (number) {
  return number % 2 == 0;
});

console.log(pares);

const dobro = numbers.map(function (number) {
  return number * 2;
});

console.log(dobro);

let maior = 0;
numbers.forEach((n) => {
  if (n > maior) {
    maior = n;
  }
});
console.log(maior);


