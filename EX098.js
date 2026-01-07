class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }
}

const pessoas = [];

const p1 = new Pessoa("Marcos", 19);
const p2 = new Pessoa("Ana", 20);

pessoas.push(p1);
pessoas.push(p2);

console.log(pessoas);
