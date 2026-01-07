const palavras = [
  "montanha",
  "zebra",
  "abacate",
  "vassoura",
  "foguete",
  "dinossauro",
  "helicoptero",
  "rosa",
  "cachorro",
  "navio",
  "xadrez",
  "olho",
  "pente",
  "queijo",
  "bola",
  "uva",
  "tartaruga",
  "guitarra",
  "limão",
  "elefante",
  "janela",
  "igreja",
  "ketchup",
  "sol",
  "yoga",
];

const NewArray = palavras.filter(function (p) {
  if (p.at(p.length - 1) === "a") {
    return p;
  }
});

console.log(NewArray);
