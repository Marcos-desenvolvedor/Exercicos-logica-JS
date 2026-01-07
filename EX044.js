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

const maior5letras = palavras.filter(function (p) {
  if (p.length > 5) {
    return p;
  }
});

for (p of maior5letras) {
  console.log(`A palavra ${p} tem mais que 5 letras`);
}

// const maior5letras = palavras.filter((p) => p.length > 5);

// for (const p of maior5letras) {
//   console.log(`A palavra ${p} tem mais que 5 letras`);
// }
