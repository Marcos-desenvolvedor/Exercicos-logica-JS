// EX 1

const nomes = ["Ana", "Lucas", "Ana", "Pedro", "Lucas", "Ana"];
const semRepetidas = [...new Set(nomes)];
console.log(semRepetidas);

// EX 2

let contagem = {};

for (let i = 0; i < nomes.length; i++) {
  let nome = nomes[i];

  if (contagem[nome]) {
    contagem[nome]++;
  } else {
    contagem[nome] = 1;
  }
}

for (n in contagem) {
  console.log(`O ${n} aparce ${contagem[n]} vezes`);
}

// EX 3

for (let i = 0; i < nomes.length; i++) {
  let PrimeiraLetra = nomes[i][0];
  const letraVerificar = "A";
  if (PrimeiraLetra === letraVerificar) {
    console.log(`O nome ${nomes[i]} começa com a letra ${letraVerificar}`);
  }
}

const notas = [10, 34, 1, -3];

let contagem2 = 0;

for (let i = 0; i < notas.length; i++) {
  contagem2 += notas[i];
}

console.log(contagem2);

const Todoscomeca = nomes.every((nome) => nome.length > 2);

console.log(Todoscomeca);
