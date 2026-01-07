const Number = [2, 3, 46, 76, 1, 2, 3];

let contagem = {};

Number.forEach((n) => {
  if (contagem[n]) {
    contagem[n] += 1;
  } else {
    contagem[n] = 1;
  }
});

console.log(contagem);

let contagem2 = {};

for (let i = 0; i <= Number.length; i++) {
  const valor = Number[i];

  if (contagem2[valor]) {
    contagem2[valor] += 1;
  } else {
    contagem2[valor] = 1;
  }
}

console.log(contagem2);
