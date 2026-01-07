let Palavras = ["Clash Royale", "Mestre", "Jogar", "X-bow"];

const Invertido = Palavras.reverse();
console.log(Invertido);

let ArrayInvertido = [];

for (let i = Palavras.length - 1; i >= 0; i--) {
  ArrayInvertido.push(Palavras[i]);
}

console.log(ArrayInvertido);
