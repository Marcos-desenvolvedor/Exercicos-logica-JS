let palavras = ["gato", "gato", "peixe", "macaco", "peixe", "girafa"];

const NewArray = palavras.filter(function (p, index) {
  return palavras.indexOf(p) === index;
});

let SemRepeticao = [...new Set(palavras)];

console.log(NewArray);
console.log(SemRepeticao);
