function soma(a, b) {
  for (let i = 0; i < b; i++) {
    a++;
  }
  return a;
}
console.log(soma(7, 2));

function soma2(a, b) {
  while (b > 0) {
    a++;
    b--;
  }
  return a;
}

console.log(soma2(9, 2));
