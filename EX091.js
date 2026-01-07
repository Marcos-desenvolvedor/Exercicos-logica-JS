const libertadoresCampeoes = [
  { ano: 1960, campeao: "Peñarol" },
  { ano: 1961, campeao: "Peñarol" },
  { ano: 1962, campeao: "Santos" },
  { ano: 1963, campeao: "Santos" },
  { ano: 1964, campeao: "Independiente" },
  { ano: 1965, campeao: "Independiente" },
  { ano: 1966, campeao: "Peñarol" },
  { ano: 1967, campeao: "Racing" },
  { ano: 1968, campeao: "Estudiantes" },
  { ano: 1969, campeao: "Estudiantes" },
  { ano: 1970, campeao: "Estudiantes" },
  { ano: 1971, campeao: "Nacional" },
  { ano: 1972, campeao: "Independiente" },
  { ano: 1973, campeao: "Independiente" },
  { ano: 1974, campeao: "Independiente" },
  { ano: 1975, campeao: "Independiente" },
  { ano: 1976, campeao: "Cruzeiro" },
  { ano: 1977, campeao: "Boca Juniors" },
  { ano: 1978, campeao: "Boca Juniors" },
  { ano: 1979, campeao: "Olimpia" },
  { ano: 1980, campeao: "Nacional" },
  { ano: 1981, campeao: "Flamengo" },
  { ano: 1982, campeao: "Peñarol" },
  { ano: 1983, campeao: "Grêmio" },
  { ano: 1984, campeao: "Independiente" },
  { ano: 1985, campeao: "Argentinos Juniors" },
  { ano: 1986, campeao: "River Plate" },
  { ano: 1987, campeao: "Peñarol" },
  { ano: 1988, campeao: "Nacional" },
  { ano: 1989, campeao: "Atlético Nacional" },
  { ano: 1990, campeao: "Olimpia" },
  { ano: 1991, campeao: "Colo-Colo" },
  { ano: 1992, campeao: "São Paulo" },
  { ano: 1993, campeao: "São Paulo" },
  { ano: 1994, campeao: "Vélez Sarsfield" },
  { ano: 1995, campeao: "Grêmio" },
  { ano: 1996, campeao: "River Plate" },
  { ano: 1997, campeao: "Cruzeiro" },
  { ano: 1998, campeao: "Vasco da Gama" },
  { ano: 1999, campeao: "Palmeiras" },
  { ano: 2000, campeao: "Boca Juniors" },
  { ano: 2001, campeao: "Boca Juniors" },
  { ano: 2002, campeao: "Olimpia" },
  { ano: 2003, campeao: "Boca Juniors" },
  { ano: 2004, campeao: "Once Caldas" },
  { ano: 2005, campeao: "São Paulo" },
  { ano: 2006, campeao: "Internacional" },
  { ano: 2007, campeao: "Boca Juniors" },
  { ano: 2008, campeao: "LDU Quito" },
  { ano: 2009, campeao: "Estudiantes" },
  { ano: 2010, campeao: "Internacional" },
  { ano: 2011, campeao: "Santos" },
  { ano: 2012, campeao: "Corinthians" },
  { ano: 2013, campeao: "Atlético Mineiro" },
  { ano: 2014, campeao: "San Lorenzo" },
  { ano: 2015, campeao: "River Plate" },
  { ano: 2016, campeao: "Atlético Nacional" },
  { ano: 2017, campeao: "Grêmio" },
  { ano: 2018, campeao: "River Plate" },
  { ano: 2019, campeao: "Flamengo" },
  { ano: 2020, campeao: "Palmeiras" },
  { ano: 2021, campeao: "Palmeiras" },
  { ano: 2022, campeao: "Flamengo" },
  { ano: 2023, campeao: "Fluminense" },
  { ano: 2024, campeao: "Botafogo" },
  { ano: 2025, campeao: "Flamengo" },
];

let Times = [];

for (let i = 0; i < libertadoresCampeoes.length; i++) {
  const time = libertadoresCampeoes[i].campeao;
  const ano = libertadoresCampeoes[i].ano;

  const existente = Times.find((t) => t.nome === time);
  if (existente) {
    existente.anos.push(ano);
  } else {
    Times.push({
      nome: time,
      anos: [ano],
    });
  }
}

console.log(Times.sort());
