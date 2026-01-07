const prompt = require("prompt-sync")();

const alunos = [];

function VerificaNome(nome) {
  return alunos.find((aluno) => aluno.NOME === nome);
}

function adicionar() {
  let nome = prompt("Digite seu nome: ").trim();

  while (nome === "") {
    console.log("NOME INVÁLIDO, DIGITE NOVAMENTE SEU NOME!");
    nome = prompt("Digite seu nome: ").trim();
  }

  while (VerificaNome(nome)) {
    console.log("NOME JÁ ESTÁ NA LISTA");
    nome = prompt("Digite seu nome: ").trim();
  }

  let nota = prompt("NOTA: ");

  while (isNaN(Number(nota)) || nota < 0 || nota > 10) {
    console.log("DIGITE UMA NOTA REAL");
    nota = prompt("NOTA: ");
  }

  alunos.push({
    NOME: nome,
    NOTA: Number(nota),
  });
}

function media() {
  const mediaAlunos = alunos.reduce((acc, aluno) => acc + aluno.NOTA, 0);
  const Media = mediaAlunos / alunos.length;

  console.log(`MÉDIA DA TURMA: ${Media.toFixed(2)}`);
}

function Situacao() {
  alunos.forEach((aluno) => {
    const situacao = aluno.NOTA > 6 ? "APROVADO" : "REPROVADO";

    console.log(`${aluno.NOME} - ${situacao}`);
  });
}

function VerArray() {
  alunos.forEach((aluno) => {
    console.log(` ALUNO: ${aluno.NOME} - NOTA: ${aluno.NOTA}`);
  });
}

while (true) {
  console.log(" 1 - ADICIONAR");
  console.log(" 2 - MÉDIA");
  console.log(" 3 - SITUAÇÃO");
  console.log(" 4 - VER LISTA");
  console.log(" 5 - SAIR");

  const opcao = prompt("OPÇÃO: ");

  switch (opcao) {
    case "1":
      adicionar();
      break;
    case "2":
      media();
      break;
    case "3":
      Situacao();
      break;
    case "4":
      VerArray();
      break;
    case "5":
      console.log("Você saiu do progama!");
      return;
    default:
      console.log("OPÇÃO INVÁLIDA");
  }
}
