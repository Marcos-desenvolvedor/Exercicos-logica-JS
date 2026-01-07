const palavras = [
  "bola",
  "gato",
  "bola",
  "abacate",
  "gato",
  "uva",
  "uva",
  "abacate",
  "cachorro",
];

let SemRepetidas = [...new Set(palavras)];
console.log(SemRepetidas);
