import promptSync from "prompt-sync";
const prompt = promptSync();

const Tarefas = [];
let idTarefa = 1;

function Nometarefa() {
  let nomeTarefa = prompt("NOME DA TAREFA: ");

  let tarefaExiste = Tarefas.find((t) =>
    t.nome.toLowerCase().includes(nomeTarefa.toLowerCase())
  );

  while (tarefaExiste) {
    console.log(`A tarefa ${nomeTarefa} já existe, tente novamente`);
    nomeTarefa = prompt("NOME DA TAREFA: ");

    tarefaExiste = Tarefas.find((t) =>
      t.nome.toLowerCase().includes(nomeTarefa.toLowerCase())
    );
  }
  return nomeTarefa;
}

function TarefaRealizada() {
  const mapa = {
    sim: true,
    nao: false,
    não: false,
  };

  let realizada;

  while (true) {
    let tarefaRealizada = prompt("TAREFA REALIZADA(sim/nao): ")
      .trim()
      .toLowerCase();

    if (tarefaRealizada in mapa) {
      realizada = mapa[tarefaRealizada];
      break;
    } else {
      console.log("RESPOSTA ERRADA, DIGITE NOVAMENTE");
    }
  }
  return realizada;
}

function CriarTarefa() {
  const nome = Nometarefa();
  const tarefaFeita = TarefaRealizada();

  Tarefas.push({
    nome: nome,
    feita: tarefaFeita,
    Id: idTarefa++,
  });
  console.log("Tarefa Adicionada");
}

CriarTarefa();
CriarTarefa();
console.log(Tarefas);
