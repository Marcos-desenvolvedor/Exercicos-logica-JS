const prompt = require("prompt-sync")();

const pessoas = [
  {
    nome: "Marcos",
    idade: 18,
    profissao: "Desenvolvedor",
    ativo: true,
  },
  {
    nome: "Fernanda",
    idade: 23,
    profissao: "Designer",
    ativo: false,
  },
  {
    nome: "Gustavo",
    idade: 30,
    profissao: "Analista de Sistemas",
    ativo: true,
  },
  {
    nome: "Maria",
    idade: 27,
    profissao: "Engenheira",
    ativo: false,
  },
];

const userProfissao = pessoas
  .filter((user) => {
    return user.profissao === "Analista de Sistemas";
  })
  .map((User) => {
    return User.nome;
  });

console.log(userProfissao);

const PessoaAtiva = pessoas
  .filter((pessoa) => {
    return pessoa.ativo === true;
  })
  .forEach((pessoa) => {
    console.log(pessoa.nome);
  });                                                   

console.log(PessoaAtiva);

// // REMOVER
delete pessoas[0].idade;
// ADICIONAR
pessoas[0].cidade = "Uberlandia";

const Aluno = {
  nome: "Marcos",
  idade: 17,
  falar: function () {
    console.log("Eu sou", this.nome);
  },
};

console.log(Aluno.falar());
