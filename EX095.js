const prompt = require("prompt-sync")();

const filmes = [
  {
    titulo: "A Origem",
    genero: "Ficção Científica",
    duracao: 148,
    classificacao: 14,
  },
  {
    titulo: "O Poderoso Chefão",
    genero: "Crime",
    duracao: 175,
    classificacao: 16,
  },
  {
    titulo: "Pulp Fiction: Tempo de Violência",
    genero: "Crime",
    duracao: 154,
    classificacao: 18,
  },
  {
    titulo: "Forrest Gump: O Contador de Histórias",
    genero: "Drama",
    duracao: 142,
    classificacao: 12,
  },
  {
    titulo: "Interestelar",
    genero: "Ficção Científica",
    duracao: 169,
    classificacao: 12,
  },
  {
    titulo: "A Viagem de Chihiro",
    genero: "Animação",
    duracao: 125,
    classificacao: 0,
  },
  {
    titulo: "Parasita",
    genero: "Suspense",
    duracao: 132,
    classificacao: 16,
  },
  {
    titulo: "Matrix",
    genero: "Ação",
    duracao: 136,
    classificacao: 14,
  },
  {
    titulo: "O Senhor dos Anéis: A Sociedade do Anel",
    genero: "Fantasia",
    duracao: 178,
    classificacao: 12,
  },
  {
    titulo: "Cidade de Deus",
    genero: "Drama",
    duracao: 130,
    classificacao: 16,
  },
  {
    titulo: "O Resgate do Soldado Ryan",
    genero: "Guerra",
    duracao: 169,
    classificacao: 14,
  },
  {
    titulo: "Clube da Luta",
    genero: "Drama",
    duracao: 139,
    classificacao: 18,
  },
];

function BuscarPorNome() {
  let filme = prompt("FILME: ");

  let FilmeExiste = filmes.find((f) =>
    f.titulo.toLowerCase().includes(filme.toLowerCase())
  );

  while (!FilmeExiste) {
    console.log(`O filme ${filme} não existe, DIGITE NOVAMENTE`);
    filme = prompt("FILME: ");

    FilmeExiste = filmes.find((f) =>
      f.titulo.toLowerCase().includes(filme.toLowerCase())
    );
  }
  console.log(FilmeExiste);
}

function BuscarPorIdade() {
  let idade = prompt("IDADE: ");

  while (isNaN(idade)) {
    console.log("DIGITE SUA IDADE");
    idade = prompt("IDADE: ");
  }

  const FilmesMaiorDaIdade = filmes
    .filter((f) => f.classificacao <= idade)
    .map((filme) => {
      return filme.titulo;
    });
  console.log(FilmesMaiorDaIdade);
}

const copiaArray = [...filmes];

function ordernarDuracao() {
  const Ordenados = copiaArray.sort((a, b) => {
    return a.duracao - b.duracao;
  });
  console.log(Ordenados);
}

console.log(" 1 - Buscar filme por nome ");
console.log(" 2 - Buscar filmes por idade");
console.log(" 3 - ordenar filmes");
console.log(" 4 - Sair");

while (true) {
  const opcao = prompt("OPÇÃO: ");

  switch (opcao) {
    case "1":
      BuscarPorNome();
      break;

    case "2":
      BuscarPorIdade();
      break;

    case "3":
      ordernarDuracao();
      break;

    case "4":
      console.log("VOCE ESTA SAINDO ");
      return;

    default:
      console.log("OPÇÃO INVALIDA");
      break;
  }
}
