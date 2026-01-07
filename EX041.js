const palavras = ["carro", "computador", "janela", "cachorro", "livro"];

// palavras.forEach((p) => {
//   if (p.charAt[0] == "c") {

// }
// });

const ComecaemC = palavras.filter(function (p) {
  if (p.charAt(0) == "c") {
    return p;
  }
});

console.log(ComecaemC);
