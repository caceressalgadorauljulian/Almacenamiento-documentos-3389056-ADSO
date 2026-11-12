// ============================================================
// Módulo 3 · Puntaje ponderado de una canción
// ============================================================
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function preguntar(texto) { return new Promise((resolve) => rl.question(texto, resolve)); }

async function modulo3() {
  const taller1 = parseFloat(await preguntar("Nota taller 1: "));
  const taller2 = parseFloat(await preguntar("Nota taller 2: "));
  const quiz = parseFloat(await preguntar("Nota quiz: "));
  const examen = parseFloat(await preguntar("Nota examen: "));

  const notaTalleres = (taller1 + taller2 + quiz) / 3;
  const notaFinal = (notaTalleres * 0.30) + (examen * 0.70);

  console.log(`\nPromedio talleres+quiz: ${notaTalleres.toFixed(2)}`);
  console.log(`Nota final del parcial: ${notaFinal.toFixed(2)}\n`);
}

modulo3().then(() => rl.close());