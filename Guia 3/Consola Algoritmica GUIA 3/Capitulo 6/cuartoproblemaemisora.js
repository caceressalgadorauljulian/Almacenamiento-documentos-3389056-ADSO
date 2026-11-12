// ============================================================
// GA3-220501093-AA3-EV02 - Problema 4
// Sistema de la emisora - Registro de personas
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

let personas = [];

let opcion;

do{

opcion = await preguntar(
"====== MENU ======\n"+
"1. Agregar persona\n"+
"2. Mostrar persona\n"+
"3. Salir\n"+
"Opcion: "
);

switch(opcion){

case "1":

if(personas.length < 6){

let persona = [];

persona[0] = await preguntar("Nombre: ");
persona[1] = await preguntar("Cedula: ");
persona[2] = await preguntar("Fecha de nacimiento: ");
persona[3] = await preguntar("Correo electronico: ");
persona[4] = await preguntar("Ciudad de residencia: ");
persona[5] = await preguntar("Ciudad de origen: ");


persona[6] = await preguntar("Artista cancion 1: ");
persona[7] = await preguntar("Titulo cancion 1: ");


persona[8] = await preguntar("Artista cancion 2: ");
persona[9] = await preguntar("Titulo cancion 2: ");


persona[10] = await preguntar("Artista cancion 3: ");
persona[11] = await preguntar("Titulo cancion 3: ");


personas.push(persona);

console.log("Persona registrada correctamente.");

}else{

console.log("Ya existen las 6 personas.");

}

break;

case "2":

if(personas.length==0){

console.log("No existen registros.");

}else{

let posicion=parseInt(await preguntar("Ingrese la posición (1 al "+personas.length+"): "));

posicion--;

if(posicion>=0 && posicion<personas.length){

let p=personas[posicion];

let mensaje="";

mensaje+="Nombre: "+p[0]+"\n";
mensaje+="Cedula: "+p[1]+"\n";
mensaje+="Fecha nacimiento: "+p[2]+"\n";
mensaje+="Correo: "+p[3]+"\n";
mensaje+="Ciudad residencia: "+p[4]+"\n";
mensaje+="Ciudad origen: "+p[5]+"\n\n";

mensaje+="Cancion 1\n";
mensaje+=p[6]+" - "+p[7]+"\n\n";

mensaje+="Cancion 2\n";
mensaje+=p[8]+" - "+p[9]+"\n\n";

mensaje+="Cancion 3\n";
mensaje+=p[10]+" - "+p[11];

console.log(mensaje);

}else{

console.log("Posicion incorrecta.");

}

}

break;

case "3":

console.log("Programa finalizado.");

break;

default:

console.log("Opcion incorrecta.");

}

}while(opcion!="3");

rl.close();

}

main();