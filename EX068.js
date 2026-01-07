const ano = 2023;

if (ano % 4 == 0 && ano % 400 == 0 && ano % 100 == 0) {
  console.log(`O ano ${ano} é bissexto`);
}

if (ano % 100 == 0 && ano % 400 !== 0) {
  console.log(`O ano ${ano} não e bissexto`);
}

if (ano % 4 == 0) {
  console.log(`O ano ${ano} é bissexto`);
}
