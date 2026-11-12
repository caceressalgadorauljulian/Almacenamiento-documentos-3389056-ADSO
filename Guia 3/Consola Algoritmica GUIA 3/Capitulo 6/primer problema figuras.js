// ============================================================
// GA3-220501093-AA3-EV02 - Problema 1
// Cálculo de área y perímetro de figuras planas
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

async function obtenerNumero(mensaje) {
  while (true) {
    const valor = parseFloat(await preguntar(mensaje));
    if (!isNaN(valor) && valor > 0) {
      return valor;
    }
    console.log("  Error: ingrese un número válido mayor a 0.\n");
  }
}

async function elegirOpcion(mensaje, min, max) {
  while (true) {
    const valor = parseInt(await preguntar(mensaje));
    if (!isNaN(valor) && valor >= min && valor <= max) {
      return valor;
    }
    console.log(`  Error: ingrese una opción entre ${min} y ${max}.\n`);
  }
}

// ── FIGURAS ──────────────────────────────────────────────────

async function triangulo(operacion) {
  if (operacion === 1) {
    // Perímetro
    console.log("\n  Ingrese los tres lados del triángulo:");
    const a = await obtenerNumero("  Lado a: ");
    const b = await obtenerNumero("  Lado b: ");
    const c = await obtenerNumero("  Lado c: ");
    const perimetro = a + b + c;
    console.log(`\n  Perímetro del triángulo = a + b + c = ${a} + ${b} + ${c} = ${perimetro.toFixed(2)}`);
  } else {
    // Área
    console.log("\n  Ingrese la base y la altura del triángulo:");
    const b = await obtenerNumero("  Base (b): ");
    const h = await obtenerNumero("  Altura (h): ");
    const area = (b * h) / 2;
    console.log(`\n  Área del triángulo = (b × h) / 2 = (${b} × ${h}) / 2 = ${area.toFixed(2)}`);
  }
}

async function rectangulo(operacion) {
  console.log("\n  Ingrese la base y la altura del rectángulo:");
  const b = await obtenerNumero("  Base (b): ");
  const a = await obtenerNumero("  Altura (a): ");
  if (operacion === 1) {
    const perimetro = 2 * (b + a);
    console.log(`\n  Perímetro del rectángulo = 2 × (b + a) = 2 × (${b} + ${a}) = ${perimetro.toFixed(2)}`);
  } else {
    const area = b * a;
    console.log(`\n  Área del rectángulo = b × a = ${b} × ${a} = ${area.toFixed(2)}`);
  }
}

async function cuadrado(operacion) {
  const a = await obtenerNumero("\n  Ingrese el lado del cuadrado (a): ");
  if (operacion === 1) {
    const perimetro = 4 * a;
    console.log(`\n  Perímetro del cuadrado = 4 × a = 4 × ${a} = ${perimetro.toFixed(2)}`);
  } else {
    const area = a * a;
    console.log(`\n  Área del cuadrado = a² = ${a}² = ${area.toFixed(2)}`);
  }
}

async function circulo(operacion) {
  const r = await obtenerNumero("\n  Ingrese el radio del círculo (r): ");
  const PI = Math.PI;
  if (operacion === 1) {
    const perimetro = 2 * PI * r;
    console.log(`\n  Perímetro del círculo = 2 × π × r = 2 × π × ${r} = ${perimetro.toFixed(2)}`);
  } else {
    const area = PI * r * r;
    console.log(`\n  Área del círculo = π × r² = π × ${r}² = ${area.toFixed(2)}`);
  }
}

// ── MENÚ PRINCIPAL ────────────────────────────────────────────

async function main() {
  let continuar = true;

  while (continuar) {
    console.log("\n============================================");
    console.log("   CÁLCULO DE ÁREA Y PERÍMETRO DE FIGURAS");
    console.log("============================================");
    console.log("  Seleccione una figura:");
    console.log("  1. Triángulo");
    console.log("  2. Rectángulo");
    console.log("  3. Cuadrado");
    console.log("  4. Círculo");
    console.log("  5. Salir");
    console.log("--------------------------------------------");

    const figura = await elegirOpcion("  Opción: ", 1, 5);

    if (figura === 5) {
      console.log("\n  Programa finalizado. ¡Hasta luego!\n");
      break;
    }

    console.log("\n  ¿Qué desea calcular?");
    console.log("  1. Perímetro");
    console.log("  2. Área");

    const operacion = await elegirOpcion("  Opción: ", 1, 2);

    switch (figura) {
      case 1: await triangulo(operacion); break;
      case 2: await rectangulo(operacion); break;
      case 3: await cuadrado(operacion); break;
      case 4: await circulo(operacion); break;
    }

    console.log("\n--------------------------------------------");
    const otraVez = await preguntar("  ¿Desea calcular otra figura? (s/n): ");
    if (otraVez.toLowerCase() !== "s") {
      console.log("\n  Programa finalizado. ¡Hasta luego!\n");
      continuar = false;
    }
  }

  rl.close();
}

main();
