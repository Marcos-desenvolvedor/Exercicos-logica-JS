import promptSync from "prompt-sync";
const prompt = promptSync();

const NOME = prompt("DIGITE SEU NOME: ");
let CEP = prompt("DIGITE SEU CEP: ");
let URL = `https://viacep.com.br/ws/${CEP}/json/`;

async function BuscarCep() {
  const resp = await fetch(URL);
  const data = await resp.json();

  return data;
}

const CEPbuscado = await BuscarCep();

const { bairro, localidade, uf, ddd } = CEPbuscado;

console.log(`
  
  Olá ${NOME}, suas informações: 
  
  SEU BAIRRO É: ${bairro} 
  SUA CIDADE É: ${localidade}
  SEU ESTADO É: ${uf} 
  SEU DDD É: ${ddd}`);
