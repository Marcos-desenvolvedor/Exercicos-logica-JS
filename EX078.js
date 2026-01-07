const numeros = [10, -3, 5, -8, 12, -1, 7, -20, 0, 4];

numeros.forEach((n, index) => {
  if (n < 0) {
    numeros.splice(index, 1);
  }
});

console.log(numeros);
