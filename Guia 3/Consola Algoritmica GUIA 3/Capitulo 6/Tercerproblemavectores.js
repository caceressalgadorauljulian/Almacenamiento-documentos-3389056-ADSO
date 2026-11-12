// ============================================================
// GA3-220501093-AA3-EV02 - Problema 3
// Mezcla de dos vectores ordenados ascendentemente
// Raúl Julián Cáceres Salgado
// ============================================================

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function preguntar(texto) {
  return new Promise((resolve) => rl.question(texto, resolve));
}

async function main() {
  let vector1 = [];
  let vector2 = [];

  // Ingresar los 5 numeros del vector 1
  console.log("Ingrese los 5 numeros del VECTOR 1 en orden ascendente.");

  for (let i = 0; i < 5; i++) {
      let valido = false;

      while (!valido) {
          let entrada = parseFloat(await preguntar("Vector 1 - Numero " + (i + 1) + ": "));

          if (isNaN(entrada)) {
              console.log("Error: ingrese un numero valido.");

          } else if (i > 0 && entrada <= vector1[i - 1]) {
              console.log("Error: el numero debe ser mayor a " + vector1[i - 1] + ". Recuerde que debe ingresar los numeros en orden ascendente.");

          } else {
              vector1.push(entrada);
              valido = true;
          }
      }
  }

  // Ingresar los 5 numeros del vector 2
  console.log("\nAhora ingrese los 5 numeros del VECTOR 2 en orden ascendente.");

  for (let i = 0; i < 5; i++) {
      let valido = false;

      while (!valido) {
          let entrada = parseFloat(await preguntar("Vector 2 - Numero " + (i + 1) + ": "));

          if (isNaN(entrada)) {
              console.log("Error: ingrese un numero valido.");

          } else if (i > 0 && entrada <= vector2[i - 1]) {
              console.log("Error: el numero debe ser mayor a " + vector2[i - 1] + ". Recuerde que debe ingresar los numeros en orden ascendente.");

          } else {
              vector2.push(entrada);
              valido = true;
          }
      }
  }

  // Mezclar los dos vectores en uno solo
  let vectorMezclado = vector1.concat(vector2);

  // Ordenar el vector mezclado de forma ascendente
  for (let i = 0; i < vectorMezclado.length; i++) {
      for (let j = i + 1; j < vectorMezclado.length; j++) {
          if (vectorMezclado[i] > vectorMezclado[j]) {
              let temp = vectorMezclado[i];
              vectorMezclado[i] = vectorMezclado[j];
              vectorMezclado[j] = temp;
          }
      }
  }

  // Mostrar resultados
  console.log("\n========== RESULTADOS ==========");
  console.log("Vector 1:          [" + vector1.join(", ") + "]");
  console.log("Vector 2:          [" + vector2.join(", ") + "]");
  console.log("Vector mezclado:   [" + vectorMezclado.join(", ") + "]");

  rl.close();
}

main();