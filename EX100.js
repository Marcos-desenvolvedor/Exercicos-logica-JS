const URL = "https://dummyjson.com/products";
async function chamarApi() {
  const resp = await fetch(URL);
  if (resp.status === 200) {
    const objAPI = await resp.json();
    return objAPI;
  }
}

const APIretur = await chamarApi();

console.log(APIretur);
