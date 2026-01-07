const URL = "https://dummyjson.com/recipes";

async function BuscarAPI() {
  const resp = await fetch(URL);
  const data = await resp.json();

  return data;
}
    
const data = await BuscarAPI();

// EXERCICIO 1 MOSTAR A QUANTIDADE DE RECEITAS
const qtdaReceitas = data.recipes.length;

console.log("Quantidade de receitas: ", qtdaReceitas);

// EXERCICIO 2 MOSTAR A PRIMEIRA RECEITA E TEMPO DE PREPARO

const PrimeiraReceita = data.recipes[0].name;
const tempo_preparo = data.recipes[0].prepTimeMinutes;

console.log(`NOME DA RECEITA: ${PrimeiraReceita}\n
    TEMPO DE PREPARO: ${tempo_preparo}`);

// EXERCICO 3 MOSTAR O NOME DE TODAS AS RECEITAS

const Todos_os_nomes = data.recipes.map((receita) => {
  return receita.name;
});

console.log(Todos_os_nomes);

// EXERCICO 4 MOSTAR ULTIMA RECEITA E MOSTAR DIFICULDADE DE PREPARO

const Ultima_Receita = data.recipes.at(-1);
const dificuldade = data.recipes.at(-1).difficulty;

console.log(`NOME ULTIMA RECEITA: ${Ultima_Receita.name}\n
    DIFICULDADE DE PREPARO: ${dificuldade}`);

// EXERCICO 5 Use destructuring para pegar NOME, DIFICULDADE, TEMPO DE PREPARO

const { name, difficulty, cookTimeMinutes } = data.recipes[6];

console.log(name, difficulty, cookTimeMinutes);

// EXERCICO 6 BUSCAR COMIDAS COM  O TEMPO DE PREPARO ABAIXO DE 30 MINUTOS

const Timer_menor_30 = data.recipes.filter((receita) => {
  return receita.prepTimeMinutes <= 30;
});

console.log(Timer_menor_30);
