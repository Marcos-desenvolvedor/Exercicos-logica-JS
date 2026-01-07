const URL = "http://localhost:3000/users";

async function BuscarAPI() {
  const resp = await fetch(URL);
  const data = await resp.json();

  return data;
}

const DATA = await BuscarAPI();

console.log(DATA);
