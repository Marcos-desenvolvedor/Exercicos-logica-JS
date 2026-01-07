const URL = "https://dummyjson.com/users";

async function BuscarUsuarios() {
  const resp = await fetch(URL);
  const data = await resp.json(); 

  return data;
}

const DATA = await BuscarUsuarios();

DATA.users.forEach((user) => {
  console.log(`${user.firstName} - ${user.email}`);
});

const primeiro = DATA.users[0];

console.log(`NOME PRIMEIRO: ${primeiro.firstName} \n
  CIDADE: ${primeiro.address.city} \n
  EMPRESA: ${primeiro.company.name}`);

const qtdaUsers = DATA.users.length;

console.log(` A quantidade de usuarios e de ${qtdaUsers}`);

const { firstName, email } = DATA.users[23];

console.log(firstName, email);
