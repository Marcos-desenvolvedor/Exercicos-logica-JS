function gerarSenha(tamanho) {
  const caracteres =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let senha = "";

  for (let i = 0; i < tamanho; i++) {
    const senha2 = Math.floor(Math.random() * caracteres.length);
    senha += caracteres[senha2];
  }
  return senha;
}
console.log("Senha gerada:", gerarSenha(10));
