let pessoas = [
  {
    nome: "Marcos",
    age: "18",
  },
  {
    nome: "Fernando",
    age: "23",
  },
  {
    nome: "Mariana",
    age: "21",
  },
  {
    nome: "Gustavo",
    age: "12",
  },
];

function VerificaNome(nome) {
  if (nome.startsWith("M")) {
    return true;
  } else {
    return false;
  }
}
// Primeira formar de Mostra pessoa com APENAS a letra M no NOME
pessoas.forEach((p) => {
  if (VerificaNome(p.nome)) {
    console.log(`${p.nome} TEM M`);
  } else {
    console.log(`${p.nome}NÃO TEM M`);
  }
});

// SEguanda forma
const NovaLista = pessoas
  .filter((p) => VerificaNome(p.nome))
  .map((p) => {
    return p.nome;
  });

console.log(NovaLista);
