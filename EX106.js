const nomes = ["Ana", "Marcos", "Lucas", "João"];

const personAchada = nomes.find(FindMarcos);

function FindMarcos(Item) {
  return Item === "Marcos";
}

console.log(personAchada);

const numeros = [10, 25, 30, 42, 50];

const MAiorq40 = numeros.find(Find40);

function Find40(Item) {
  return Item > 40;
}

let resiltado = [];
for (let i = 0; i < numeros.length; i++) {
  const Item = numeros[i];

  if (Item > 40) {
    resiltado.push(Item);
  }
}

console.log(MAiorq40);
console.log(resiltado);

const palavras = ["sol", "lua", "estrela", "céu"];

const MAior4Letras = palavras.find((palavra) => palavra.length > 4);

console.log(MAior4Letras);

const usuarios = [
  { id: 1, nome: "Marcos" },
  { id: 2, nome: "Leticia" },
  { id: 3, nome: "Joao" },
];

const UsuarioAchado = usuarios.find((u) => u.nome === "Leticia");

console.log(UsuarioAchado);

const AcharPeloUsuario = usuarios.find((u) => u.id === 3);

console.log(AcharPeloUsuario);

const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 150 },
  { nome: "Monitor", preco: 900 },
];

const MaiorPReco = produtos.find((p) => p.preco > 100);

console.log(MaiorPReco);

const tarefas = [
  { id: 1, nome: "Estudar JS", feita: true },
  { id: 2, nome: "Estudar Node", feita: false },
  { id: 3, nome: "Praticar", feita: false },
];

const TarefaNaorealizada = tarefas.find((t) => t.feita != true);

console.log(TarefaNaorealizada);

const usuarios2 = [
  { email: "a@email.com", senha: "123" },
  { email: "b@email.com", senha: "abc" },
];

const AcharPelosDados = usuarios2.find((u) => {
  return (u.email === "a@email.com") & (u.senha === "123");
});

console.log(AcharPelosDados);

const ID = 56;

const AcharUsuarioId = usuarios.find((u) => {
  return u.id === ID;
});

if (AcharUsuarioId === undefined) {
  console.log("USUARIO NAO ENCONTRADO");
} else {
  console.log(AcharUsuarioId);
}
