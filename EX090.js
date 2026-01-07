const carro = {
  marca: "FERRARI",
  ano: 2019,
  modelo: "A",
};

console.log(carro.modelo);

let mause = {
  preco: 50,
  estoque: 100,
};

mause.preco = 70;
mause.estoque = 23;

console.log(mause);

mause.qualidade = "BOA";

console.log(mause);

const aluno = {
  nome: "Marcos",
  idade: 17,
  notas: [9, 6, 8],
  media: function () {
    const media =
      this.notas.reduce((acc, nota) => acc + nota, 0) / this.notas.length;

    return media;
  },
};

console.log(aluno.media());

const pessoas = [
  { nome: "João", idade: 15 },
  { nome: "Maria", idade: 22 },
  { nome: "Pedro", idade: 17 },
  { nome: "Ana", idade: 30 },
];

pessoas.forEach((p) => {
  console.log(p.nome);
});

const carrinho = [
  { produto: "Camisa", preco: 50 },
  { produto: "Calça", preco: 120 },
  { produto: "Tênis", preco: 300 },
];

const soma = carrinho.reduce((acc, item) => acc + item.preco, 0);

console.log(soma);

let usuarios = [
  { id: 1, nome: "Marcos", ativo: true },
  { id: 2, nome: "Julia", ativo: false },
];

usuarios[1].ativo = true;

console.log(usuarios);
