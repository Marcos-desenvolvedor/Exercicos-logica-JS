const objs = [
  {
    nome: "Marcos",
    idade: 17,
    esta_trabalhando: true,
    detalhes_profissao: {
      profissao: "Progamador",
      emprese: "Coca cola",
    },
    hobbies: ["Jogar futebol", "assitir filmes", "promagar"],
  },
  {
    nome: "Thiago",
    idade: 34,
    esta_trabalhando: false,
    detalhes_profissao: {
      profissao: null,
      emprese: null,
    },
    hobbies: ["Beber Cerveja", "assitir filmes", "Academia"],
  },
];

console.log(objs);

// Converter  objeto para JSON
const jsondata = JSON.stringify(objs);
console.log(jsondata);

// Converter JSON para  objeto

const ObejtcData = JSON.parse(jsondata);

console.log(ObejtcData);

console.log(ObejtcData[0].detalhes_profissao.emprese);
