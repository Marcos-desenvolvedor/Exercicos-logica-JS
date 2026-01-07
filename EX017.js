let palavras = [
  "gato",
  "cachorro",
  "gato",
  "peixe",
  "pássaro",
  "gato",
  "peixe",
  "peixe",
];

let contagem = {};

palavras.forEach((p) => {
  if (contagem[p]) {
    contagem[p] += 1;
  } else {
    contagem[p] = 1;                                    
  }
});

console.log("Contagem em FOREACH");
for (let palavra in contagem) {
  console.log(`${palavra} apareceu ${contagem[palavra]}`);
}

let contagem2 = {};

for (let i = 0; i < palavras.length; i++) {
  const p = palavras[i];

  if (contagem2[p]) {
    contagem2[p] += 1;
  } else {
    contagem2[p] = 1;
  }
}

console.log("Contagem com FOR");

for (let palavra in contagem2) {
  console.log(`${palavra} apareceu ${contagem2[palavra]}`);
}
