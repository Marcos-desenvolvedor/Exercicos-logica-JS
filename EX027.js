let Numbers = [10, 4, 56.5, -6, 23, 76, 1, 90, -54];

const sum = Numbers.reduce(function (acumalador, number) {
  return number + acumalador;
});

console.log(sum);
