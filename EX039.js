const Palavras = ["Abacate", "Abóbora", "Bosta", "Flamengo"];

const UpperCase = Palavras.map(function (p) {
  return p.toUpperCase();
});

const LoweCase = Palavras.map(function (p) {
  return p.toLocaleLowerCase();
});

console.log(UpperCase);
console.log(LoweCase);
