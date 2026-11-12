// ============================================================
// Módulo 7 · Facturación del restaurante patrocinador
// ============================================================
const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
function preguntar(texto) { return new Promise((resolve) => rl.question(texto, resolve)); }

async function modulo7() {
  let totalGeneral = 0;
  let consumo = parseFloat(await preguntar("Consumo del cliente (0 para terminar): "));

  while (consumo !== 0) {
    let pago;
    if (consumo > 50000) {
      pago = consumo * 0.80;
      console.log(`  Aplica descuento del 20%.`);
    } else {
      pago = consumo;
    }
    console.log(`  Pago del cliente: ${pago.toFixed(2)}\n`);
    totalGeneral += pago;
    consumo = parseFloat(await preguntar("Consumo del cliente (0 para terminar): "));
  }

  console.log(`\nTotal de todos los pagos: ${totalGeneral.toFixed(2)}\n`);
}

modulo7().then(() => rl.close());