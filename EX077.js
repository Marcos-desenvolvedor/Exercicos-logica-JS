let contador = 0;

for (let i = 0; i <= 10; i++) {
  const NumberSecret = Math.floor(Math.random() * 1000);
  if (NumberSecret % 2 == 0) {
    console.log(NumberSecret);
    contador++;
  }
}
console.log(`${contador} números pares!`);
