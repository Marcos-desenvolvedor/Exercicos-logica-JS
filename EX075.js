const prompt = require("prompt-sync")();
let tarefas = [];

while (true) {
  console.log("\n=== Lista de Tarefas ===");
  console.log("1 - Adicionar tarefa");
  console.log("2 - Remover tarefa");
  console.log("3 - Ver tarefas");
  console.log("4 - Sair");

  const opcao = prompt("Digite a opção escolhida: ");

  if (opcao === "1") {
    const tarefa = prompt("Adicionar tarefa: ");
    tarefas.push(tarefa);
  } else if (opcao === "2") {
    const RemoverTarefa = prompt("Qual tarefa vai remover: ");
    if (tarefas.includes(RemoverTarefa)) {
      const i = tarefas.indexOf(RemoverTarefa);
      tarefas.splice(i, 1);
      console.log(`A tarefa ${RemoverTarefa} foi removida da lista!`);
    } else {
      console.log("Essa tarefa não está na lista, remova uma tarefa válida!");
    }
  } else if (opcao === "3") {
    console.log(tarefas);
  } else if (opcao == "4") {
    console.log("Você saiu do progama!");
    return;
  }
}
