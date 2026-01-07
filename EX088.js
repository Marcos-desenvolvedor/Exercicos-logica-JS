const prompt = require("prompt-sync")();

// console.log("EX 1");

// function InfoPessoais() {
//   let name = prompt("Digite seu nome: ");

//   while (name === "") {
//     console.log("Nome inválido");
//     name = String(prompt("Digite seu nome: "));
//   }

//   let age = Number(prompt("Digite sua idade: "));

//   while (isNaN(Number(age))) {
//     console.log("Idade inválida");
//     age = Number(prompt("Digite sua idade: "));
//   }

//   console.log(`Meu nome é ${name} e tenho ${age} anos!`);
// }
// InfoPessoais();

const palavra = prompt("PALAVRA: ");

const ArrayPalavra = palavra.split("");
console.log(ArrayPalavra);

let contador = 0;
for (let i = 0; i < palavra.length; i++) {
  const caractere = ArrayPalavra[i];

  if ("aeiou".includes(caractere)) {
    contador++;
  }
}

console.log(contador);

const soma = (a, b) => a + b;
console.log(soma(2, 5));


