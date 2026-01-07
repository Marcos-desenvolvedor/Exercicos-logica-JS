const prompt = require("prompt-sync")();

const carrinho = [];

function adiconar() {
  while (true) {
    const item = prompt("ADICIONAR ITEM: ");
    const achado = carrinho.find((produto) => produto.NOME === item);

    if (achado === undefined) {
      while (true) {
        const preco = prompt("PREÇO: ");
        if (preco <= 0 || isNaN(Number(preco))) {
          console.log("PREÇO INVÁLIDO, DIGITE UM PREÇO REAL!");
        } else {
          carrinho.push({
            NOME: item,
            PRECO: Number(preco),
          });
          break;
        }
      }
      break;
    } else {
      console.log("PRODUTO JÁ EXISTE NO CARRINHO!");
    }
  }
}

function remover() {
  while (true) {
    const item = prompt("REMOVER ITEM: ");
    const achado = carrinho.find((produto) => produto.NOME === item);

    if (achado === undefined) {
      console.log("REMOVA UM ITEM DA LISTA!");
    } else {
      const indece = carrinho.indexOf(achado);

      if (indece !== -1) {
        console.log(`${item} REMOVIDO DO CARRINHO!`);
        carrinho.splice(indece, 1);
        break;
      }
    }
  }
}

function total() {
  const PRECOTOTAL = carrinho.reduce(function (acumulador, produto) {
    return acumulador + produto.PRECO;
  }, 0);

  console.log(PRECOTOTAL);
}

function mostra() {
  console.log(carrinho);
}

while (true) {
  console.log(" 1 - ADICIONAR ITEM AO CARRINHO");
  console.log(" 2 - REMOVER ITEM DO CARRINHO");
  console.log(" 3 - VER CARRINHO");
  console.log(" 4 - VER VALOR TOTAL");
  console.log(" 5 - SAIR");

  const opcao = prompt("Digite sua opção: ");

  switch (opcao) {
    case "1":
      adiconar();
      break;

    case "2":
      remover();
      break;

    case "3":
      mostra();
      break;

    case "4":
      total();
      break;

    case "5":
      console.log("SAIU DO MERCADO");
      return;

    default:
      console.log("opação INVALIDA!");
  }
}
