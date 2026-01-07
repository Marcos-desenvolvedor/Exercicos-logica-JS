let Numbers = [83, 73, 76.5, 190, 983, 7];

const SumPares = Numbers.reduce(function (acumulador, number) {
  if (number % 2 == 0) {
    return acumulador + number;
  }
  return acumulador;
});

console.log(SumPares);
