const frase =
  "nego doce ama a menina do corre e odeia policia e acha q e o crime";

const ArrayFrase = frase.toLocaleLowerCase.split(" ");
console.log(ArrayFrase);

for (let i = 0; i <= ArrayFrase.length; i++) {
  if (ArrayFrase.includes("doce")) {
    console.log("doce está na frase enviada!");
    return;
  }
}

const procuradas = ["Amor", "crime", "odeia"];

procuradas.forEach((palavra) => {
  if (ArrayFrase.includes(palavra)) {
    console.log(`A palavra ${palavra} está na frase!`);
  } else {
    console.log(`A palavra ${palavra} não está na frase!`);
  }
});
