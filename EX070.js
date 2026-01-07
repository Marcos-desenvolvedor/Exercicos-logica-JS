const person = {
  name: "Julio",
  age: 17,
  profissao: "estudante",
};

person.temIrmaos = true;

console.log(person);

function mostra(person) {
  console.log(
    `Olá ${person.name}, você tem ${person.age} anos, e ainda e ${person.profissao} de ADS`
  );
}

mostra(person);

const estudantes = [
  {
    name: "Marcos",
    age: 18,
  },
  {
    name: "Elizania",
    age: 17,
  },
  {
    name: "Matheus",
    age: 18,
  },
];

estudantes.forEach((person) => {
  console.log(person.name);
});

const sumAge = estudantes.reduce(function (acumalador, person) {
  return acumalador + person.age;
}, 0);
console.log(sumAge);

const Array = [
  "arroz",
  "feijão",
  "bife",
  "salada",
  "batata frita",
  "macarrão",
  "lasanha",
  "sopa",
  "frango assado",
  "purê de batata",
  "vinho",
];
const Juntas = Array.join("");
console.log(Juntas);

const nomes = [
  "Ana",
  "Carlos",
  "Marcos",
  "Ana",
  "Beatriz",
  "Carlos",
  "João",
  "Marcos",
  "Fernanda",
  "Ana",
  "João",
];

// Tira as repetidas do ARRAY
const semRepitidas = [...new Set(nomes)];

console.log(semRepitidas);

// ORdem em ordem alfabetica  ARRAY
const ordenacao = semRepitidas.sort();
console.log(ordenacao);

const numbers = "1,2,3,4";

const hhh = numbers.split(",").map(Number);

console.log(hhh);
