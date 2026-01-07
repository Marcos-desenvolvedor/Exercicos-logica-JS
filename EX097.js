// Destructuring;

const numeros = [5, 10, 15];

const [a, b, c] = numeros;

console.log(a, b);

const valores = ["A", "B", "C", "D"];

const [f, , e] = valores;
console.log(f, e);

const usuario = {
  nome: "Marcos",
  idade: 18,
  cidade: "Uberlândia",
};

const { nome, cidade } = usuario;

console.log(nome, cidade);

const produto = {
  nome: "Teclado",
  preco: 150,
};

const { nome: nomeProduto } = produto;

console.log(nomeProduto);

const Eu = {
  apelido: "Marcos",
  idade: 19,
};

const { apelido, idade } = Eu;

function apresentar({ apelido, idade }) {
  console.log(` NOME: ${apelido} IDADE: ${idade}`);
}

apresentar({ apelido: "Marcos", idade: 18 });

const json = JSON.stringify(Eu);
console.log(json);
console.log(Eu);
