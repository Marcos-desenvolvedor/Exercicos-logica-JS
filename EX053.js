let palavras = ["abacate", "bola", "cachorro", "dinossauro", "elefante"];

const palavraAntiga = "bola";
const palavraNova = "banana";

const indice = palavras.indexOf(palavraAntiga);

if (indice !== -1) {
  palavras[indice] = palavraNova;
  console.log(`"${palavraAntiga}" foi substituída por "${palavraNova}".`);
} else {
  console.log(`"${palavraAntiga}" não foi encontrada na lista.`);
}

console.log(palavras);
