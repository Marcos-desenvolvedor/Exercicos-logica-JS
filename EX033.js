let palavras = [
  "carro",
  "casa",
  "bola",
  "gato",
  "computador",
  "elefante",
  "paralelepipido",
];

let maior = palavras[[0]];

palavras.forEach((palavra) => {
  maior = palavra.length > maior.length ? palavra : maior;
});

console.log(maior);
