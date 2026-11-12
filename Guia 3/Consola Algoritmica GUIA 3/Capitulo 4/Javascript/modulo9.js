// ============================================================
// Módulo 9 · Combinatoria de la rifa (factorial)
// ============================================================
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function preguntar(texto) { return new Promise((resolve) => rl.question(texto, resolve)); }

async function modulo9() {
  const n = parseInt(await preguntar("Ingrese N: "));
  let factorial = 1;

  for (let i = 1; i <= n; i++) {
    factorial = factorial * i;
  }

  console.log(`\nEl producto desde 1 hasta ${n} (${n}!) es: ${factorial}\n`);
}

modulo9().then(() => rl.close());