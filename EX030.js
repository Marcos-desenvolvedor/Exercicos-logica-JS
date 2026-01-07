let Numbers = [83, 73, 76.5, 190, 983, 7, ];

let maior = 0;

Numbers.forEach((number) => {
  maior = number > maior ? number : maior;
});

console.log(maior);
