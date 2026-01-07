function EhPrimo(N) {
  if (N < 2) {
    console.log("Nao e primo");
    return;
  }

  if (N === 2) {
    console.log("ËH PRIMO");
    return;
  }

  for (let i = 2; i < N; i++) {
    if (N % i === 0) {
      console.log("Nao e primo");
      return;
    }
  }
  console.log("ËH PRIMO");
}

EhPrimo(13);
