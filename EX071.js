const palavra = "abacate";

const Array = palavra.split("");
console.log(Array);
let conatdor = 0;

for (let i = 0; i <= Array.length; i++) {
  const letra = Array[i];
  if ("aeiou".includes(letra)) conatdor++;
}

console.log(`A palvara ${palavra} tem ${conatdor} vogais`);
