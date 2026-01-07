// a) Sabendo que o fuso horário da França em relação ao Brasil é de + 5
// horas (no horário de verão na França), elaborar um programa que leia a
// hora no Brasil e informe a hora na França. A Figura 4.4 ilustra a tela com
// dados de entrada e saída do programa
const prompt = require("prompt-sync")();

const HoraBrasil = Number(prompt("HORA BARSIL: "));
let horaFranca = HoraBrasil + 5;

if (horaFranca > 24) {
  horaFranca - 24;
}

console.log(horaFranca);
