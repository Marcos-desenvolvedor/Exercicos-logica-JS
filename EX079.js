const numbers = [10, -3, 5, -8, 12, -1, 7, -20, 0, 4];

function MenorMaior() {
  let maior = numbers[0];
  let menor = numbers[0];
  numbers.forEach((n) => {
    maior = n > maior ? n : maior;

    menor = n < menor ? n : menor;
  });
  console.log(maior);
  console.log(menor);
}
MenorMaior();
