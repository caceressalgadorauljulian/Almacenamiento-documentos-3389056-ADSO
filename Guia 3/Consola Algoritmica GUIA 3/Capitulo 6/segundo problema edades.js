// ============================================================
// GA3-220501093-AA3-EV02 - Problema 2
// Edades de un grupo de 10 personas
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
  let edades = [];

  console.log("\n============================================");
  console.log("       REGISTRO DE EDADES - 10 PERSONAS");
  console.log("============================================\n");

  // Ingresar las 10 edades con validación
  for (let i = 1; i <= 10; i++) {
    let edadValida = false;
    let edad;

    while (!edadValida) {
      let entrada = await preguntar(`  Ingrese la edad de la persona ${i} (1-120): `);
      edad = parseInt(entrada);

      if (isNaN(edad) || edad < 1 || edad > 120) {
        console.log("  Error: la edad debe ser un número entre 1 y 120. Intente de nuevo.\n");
      } else {
        edadValida = true;
      }
    }

    edades.push(edad);
  }

  // Calcular resultados
  let menoresDeEdad = 0;
  let mayoresDeEdad = 0;
  let adultosMayores = 0;
  let edadMasBaja = edades[0];
  let edadMasAlta = edades[0];
  let sumaEdades = 0;

  for (let i = 0; i < edades.length; i++) {
    let edad = edades[i];

    // Contar menores (menos de 18)
    if (edad < 18) {
      menoresDeEdad++;
    }

    // Contar mayores de edad (18 o más)
    if (edad >= 18) {
      mayoresDeEdad++;
    }

    // Contar adultos mayores (60 o más)
    if (edad >= 60) {
      adultosMayores++;
    }

    // Edad más baja
    if (edad < edadMasBaja) {
      edadMasBaja = edad;
    }

    // Edad más alta
    if (edad > edadMasAlta) {
      edadMasAlta = edad;
    }

    // Suma total para el promedio
    sumaEdades += edad;
  }

  let promedio = sumaEdades / edades.length;

  // Mostrar resultados
  console.log("\n============================================");
  console.log("               RESULTADOS");
  console.log("============================================");
  console.log(`  Edades ingresadas:    [${edades.join(", ")}]`);
  console.log(`  Menores de edad:      ${menoresDeEdad} persona(s)`);
  console.log(`  Mayores de edad:      ${mayoresDeEdad} persona(s)`);
  console.log(`  Adultos mayores:      ${adultosMayores} persona(s)`);
  console.log(`  Edad más baja:        ${edadMasBaja} años`);
  console.log(`  Edad más alta:        ${edadMasAlta} años`);
  console.log(`  Promedio de edades:   ${promedio.toFixed(2)} años`);
  console.log("============================================\n");

  rl.close();
}

main();
