const pessoa = {
  name: "Marcos",
  age: 19,
  endereco: {
    city: "Uberlândia",
    bairro: "Pequis",
    numero: 293,
  },
  FazANIVERSARIo() {
    return ++this.age;
  },
  resumo() {
    this.FazANIVERSARIo();
    console.log(`${this.name} agora tem ${this.age} anos`);
  },
};

console.log(
  `Olá, meu nome é ${pessoa.name} e eu moro em ${pessoa.endereco.city}`
);

console.log(
  `${pessoa.name} mora na rua ${pessoa.endereco.bairro}, número ${pessoa.endereco.numero}`
);

function MostarInfo(pessoa) {
  console.log(
    `${pessoa.name} tem ${pessoa.age} e mora no bairro ${pessoa.endereco.bairro}`
  );
}

MostarInfo(pessoa);

function AtualizarIdade(p) {
  p.age++;
}

AtualizarIdade(pessoa);
console.log(pessoa.age);

function FazAniversario(p) {
  return ++p.age;
}

let NovaIdade = FazAniversario(pessoa);
console.log(NovaIdade);
NovaIdade = FazAniversario(pessoa);
console.log(NovaIdade);

pessoa.FazANIVERSARIo();
console.log(pessoa.age);

pessoa.resumo();

const Pessoas = [
  {
    name: "Marcos",
    age: 17,
    city: "Uberaba",
  },
  {
    name: "Eliza",
    age: 32,
    city: "Uberlândia",
  },
  {
    name: "Eduardo",
    age: 8,
    city: "Uberlândia",
  },
];

function buscarNome(nome) {
  const Existe = Pessoas.find((p) => p.name === nome);
  if (Existe) {
    return Existe;
  } else {
    console.log("PESSOA NÃO ENCONTRADA");
  }
}

const resultado = buscarNome("Marcos");
console.log(resultado);

function BuscarCidade(cidade) {
  const ExisteCidade = Pessoas.filter((p) => p.city === cidade);

  return ExisteCidade;
}

const BuscarPorCidade = BuscarCidade("Uberlândia");
console.log(BuscarPorCidade);
