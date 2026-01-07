// Treino funções

function soma(a, b) {
  return a + b;
}

console.log(soma(2, 4));

function tipo(n) {
  const tipo = n % 2 === 0 ? "EH PAR" : "NÃO EH PAR";

  return tipo;
}

console.log(tipo(3));

function maior(n1, n2) {
  const maior = n1 > n2 ? `${n1} MAIOR` : `${n2} MAIOR`;

  return maior;
}

console.log(maior(5, 5));

function conversorIdade(idade) {
  const meses_do_ano = 12;

  const idade_em_messes = idade * meses_do_ano;

  return idade_em_messes;
}

console.log(conversorIdade(17));

function nomeCompleto(Pnome, Snome) {
  const Primeiro_nome = Pnome;
  const Segundo_nome = Snome;

  const nome_completo = `NOME COMPLETO: ${Primeiro_nome} ${Segundo_nome}`;

  return nome_completo;
}

console.log(nomeCompleto("Marcos", "Henrique"));

const NOTAS = [10, 8.6, 3, 20, 5];

function media_NOTAS(notas) {
  const qtda_notas = notas.length;
  const SOMA = NOTAS.reduce((acumulador, nota) => acumulador + nota, 0);

  const media = SOMA / qtda_notas;
  return media;
}

console.log(media_NOTAS(NOTAS));

function Contar_letras(palavra) {
  let qtda_letras = 0;
  for (let i = 0; i < palavra.length; i++) {
    qtda_letras++;
  }

  return qtda_letras;
}

console.log(Contar_letras("Elefante"));

function maior_nota(NOTAS) {
  let Maior_nota = 0;
  for (let i = 0; i < NOTAS.length; i++) {
    const nota = NOTAS[i];
    if (nota > Maior_nota) {
      Maior_nota = nota;
    }
  }
  return Maior_nota;
}

console.log(maior_nota(NOTAS));

function conatar_vogais(palavara) {
  const letrasParaVerificar = /[aeiou]/;
  let contadorVogais = 0;
  for (let i = 0; i < palavara.length; i++) {
    const letra = palavara[i];

    if (letrasParaVerificar.test(letra)) {
      contadorVogais++;
    }
  }
  return contadorVogais;
}

console.log(conatar_vogais("abobora"));

function fatorial(n) {
  let Mostar = ``;
  let Fatorial = 1;

  for (let i = n; i >= 1; i--) {
    Fatorial *= i;
    if (i === 1) {
      Mostar += `${i} = ${Fatorial} `;
    } else {
      Mostar += `${i} X `;
    }
  }

  return Mostar;
}

console.log(fatorial(6));

function Pares(notas) {
  const Apenas_pares = notas.filter((nota) => nota % 2 === 0);

  return Apenas_pares;
}

console.log(Pares(NOTAS));

function Dobro(notas) {
  const dobro_de_notas = notas.map((nota) => nota * 2);
  return dobro_de_notas;
}

console.log(Dobro(NOTAS));

const nomes = ["Marcos", "Thiago", "Valentina"];

function Buscar_nome(arrayNomes, nome) {
  const pessoa_achada = arrayNomes.find((nome) => nome);

  return pessoa_achada;
}

console.log(Buscar_nome(nomes, "Marcos"));

function calcular(a, b, operacao) {
  return operacao(a, b);
}

const multiplaicar = (a, b) => a * b;

console.log(calcular(3, 6, multiplaicar));
