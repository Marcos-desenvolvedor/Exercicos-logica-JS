function sum(N1, N2) {
  console.log(N1 + N2);
}

sum(5, 6);

function saudacao(name) {
  console.log(`Seja bem-vindo ${name}`);
}

saudacao("Marcos");
function EhPrimo(N) {
  if (N < 2) {
    console.log("Não Eh primo");
  }

  if (N == 2) {
    console.log("Eh primo");
  }

  for (let i = 2; i < N; i++) {
    if (N % i == 0) {
      console.log("Não Eh primo");
      return;
    }
  }
  console.log("Eh primo");
}

EhPrimo(7);

function conversao(C) {
  const Conversao = C * 1.8 + 32;
  console.log(`convertido para Fahrenheit: ${Conversao}`);
}

conversao(88);

function fatorial(N) {
  let mostar = "";
  let f = 1;
  for (let i = N; i >= 1; i--) {
    f *= i;
    if (i === 1) {
      mostar += `${i} = ${f}`;
    } else {
      mostar += `${i} X `;
    }
  }
  console.log(mostar);
}

fatorial(7);
