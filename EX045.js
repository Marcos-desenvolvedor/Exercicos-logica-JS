const palavras = [
  "abacate",
  "bola",
  "cachorro",
  "dinossauro",
  "elefante",
  "foguete",
  "guitarra",
  "helicoptero",
  "igreja",
  "janela",
  "ketchup",
  "limão",
  "montanha",
  "navio",
  "olho",
  "pente",
  "queijo",
  "rosa",
  "sol",
  "tartaruga",
  "uva",
  "vassoura",
  "xadrez",
  "yoga",
  "zebra",
];

const NewArray = palavras.map(function (p) {
  return p.length;
});

console.log(NewArray);
