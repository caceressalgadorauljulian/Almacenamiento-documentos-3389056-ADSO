/* La Granja — comportamiento de la interfaz.
   Eventos, manipulación del DOM y validación de formularios. */

/* Claves de los datos guardados en la sesión del navegador. */
const CLAVES = {
  sesion: "lagranja.sesion",
  usuarios: "lagranja.usuarios",
  productos: "lagranja.productos",
  movimientos: "lagranja.movimientos",
  producciones: "lagranja.producciones",
  clientes: "lagranja.clientes",
  ventas: "lagranja.ventas",
  finanzas: "lagranja.finanzas",
  comprobante: "lagranja.comprobante",
  mensaje: "lagranja.mensaje"
};

/* Roles disponibles y su nombre visible. */
const ROLES = [
  { valor: "administrador", etiqueta: "Administrador" },
  { valor: "bodega", etiqueta: "Encargado de bodega" },
  { valor: "operario", etiqueta: "Operario" },
  { valor: "vendedor", etiqueta: "Vendedor" },
  { valor: "gerente", etiqueta: "Gerente" }
];

/* Usuarios ficticios: uno por rol y una contraseña común. */
const USUARIOS_INICIALES = [
  {
    nombre: "Laura Gómez",
    correo: "laura.gomez@lagranja.com",
    contrasena: "lagranja123",
    rol: "administrador",
    activo: true
  },
  {
    nombre: "Carlos Ruiz",
    correo: "carlos.ruiz@lagranja.com",
    contrasena: "lagranja123",
    rol: "bodega",
    activo: true
  },
  {
    nombre: "Marta Díaz",
    correo: "marta.diaz@lagranja.com",
    contrasena: "lagranja123",
    rol: "operario",
    activo: true
  },
  {
    nombre: "Andrés Molina",
    correo: "andres.molina@lagranja.com",
    contrasena: "lagranja123",
    rol: "vendedor",
    activo: true
  },
  {
    nombre: "Diego Peña",
    correo: "diego.pena@lagranja.com",
    contrasena: "lagranja123",
    rol: "gerente",
    activo: true
  }
];

/* Módulos que ve cada rol en el menú y en el panel. */
const MODULOS_POR_ROL = {
  administrador: [
    { texto: "Panel", href: "panel.html" },
    { texto: "Usuarios", href: "usuarios.html" },
    { texto: "Nuevo usuario", href: "nuevo-usuario.html" }
  ],
  bodega: [
    { texto: "Panel", href: "panel.html" },
    { texto: "Inventario", href: "inventario.html" },
    { texto: "Nuevo producto", href: "nuevo-producto.html" },
    { texto: "Registrar movimiento", href: "movimiento.html" }
  ],
  operario: [
    { texto: "Panel", href: "panel.html" },
    { texto: "Registrar producción", href: "produccion.html" },
    { texto: "Historial de producción", href: "historial-produccion.html" }
  ],
  vendedor: [
    { texto: "Panel", href: "panel.html" },
    { texto: "Clientes", href: "clientes.html" },
    { texto: "Nuevo cliente", href: "nuevo-cliente.html" },
    { texto: "Nueva venta", href: "nueva-venta.html" }
  ],
  gerente: [
    { texto: "Panel", href: "panel.html" },
    { texto: "Reporte de ventas", href: "reporte-ventas.html" },
    { texto: "Reporte de inventario", href: "reporte-inventario.html" },
    { texto: "Ingresos y egresos", href: "finanzas.html" }
  ]
};

/* Productos ficticios que alimentan el inventario. */
const PRODUCTOS_INICIALES = [
  {
    codigo: "FR-001",
    nombre: "Fresa congelada IQF",
    categoria: "Fruta entera",
    unidad: "Kilos",
    precio: 8500,
    stockActual: 120,
    stockMinimo: 40
  },
  {
    codigo: "MN-002",
    nombre: "Mango congelado en cubos",
    categoria: "Fruta trozada",
    unidad: "Kilos",
    precio: 9200,
    stockActual: 35,
    stockMinimo: 50
  },
  {
    codigo: "PL-003",
    nombre: "Pulpa de mora",
    categoria: "Pulpa",
    unidad: "Kilos",
    precio: 11000,
    stockActual: 72,
    stockMinimo: 30
  },
  {
    codigo: "AR-004",
    nombre: "Arándano congelado",
    categoria: "Fruta entera",
    unidad: "Kilos",
    precio: 14800,
    stockActual: 18,
    stockMinimo: 25
  },
  {
    codigo: "PI-005",
    nombre: "Piña congelada en rodajas",
    categoria: "Fruta trozada",
    unidad: "Kilos",
    precio: 7400,
    stockActual: 64,
    stockMinimo: 20
  }
];

/* Permisos de acceso a cada pantalla según el rol. */
const PANTALLAS_POR_ROL = {
  panel: ["administrador", "bodega", "operario", "vendedor", "gerente"],
  usuarios: ["administrador"],
  "nuevo-usuario": ["administrador"],
  inventario: ["bodega"],
  "nuevo-producto": ["bodega"],
  movimiento: ["bodega"],
  produccion: ["operario"],
  "historial-produccion": ["operario"],
  clientes: ["vendedor"],
  "nuevo-cliente": ["vendedor"],
  "nueva-venta": ["vendedor"],
  "reporte-ventas": ["gerente"],
  "reporte-inventario": ["gerente"],
  finanzas: ["gerente"]
};

/* Movimientos ficticios de inventario. */
const MOVIMIENTOS_INICIALES = [
  {
    fecha: "2026-11-19",
    producto: "FR-001",
    tipo: "entrada",
    cantidad: 40,
    usuario: "Carlos Ruiz"
  },
  {
    fecha: "2026-11-18",
    producto: "AR-004",
    tipo: "salida",
    cantidad: 12,
    usuario: "Carlos Ruiz"
  },
  {
    fecha: "2026-11-18",
    producto: "PL-003",
    tipo: "entrada",
    cantidad: 25,
    usuario: "Carlos Ruiz"
  }
];

/* Clientes ficticios con su historial de compras. */
const CLIENTES_INICIALES = [
  {
    nombre: "Comercial El Rosal",
    documento: "900123456",
    telefono: "310 555 8899",
    correo: "compras@elrosal.com",
    direccion: "Calle 45 # 12-30, Bogotá",
    compras: [
      { fecha: "2026-11-18", comprobante: "00125", total: 425000 },
      { fecha: "2026-11-12", comprobante: "00118", total: 218500 }
    ]
  },
  {
    nombre: "Distribuidora La Cosecha",
    documento: "901555222",
    telefono: "320 411 7733",
    correo: "",
    direccion: "",
    compras: []
  },
  {
    nombre: "Heladería Polar",
    documento: "52458963",
    telefono: "300 987 1122",
    correo: "",
    direccion: "",
    compras: []
  },
  {
    nombre: "Mercado Central",
    documento: "1020334556",
    telefono: "315 220 9080",
    correo: "",
    direccion: "",
    compras: []
  }
];

/* Producciones ficticias para el historial y sus filtros. */
const PRODUCCIONES_INICIALES = [
  {
    fecha: "2026-11-19",
    producto: "FR-001",
    cantidad: 30,
    observaciones: "Lote 214",
    operario: "Marta Díaz"
  },
  {
    fecha: "2026-11-18",
    producto: "PL-003",
    cantidad: 25,
    observaciones: "Sin novedad",
    operario: "Marta Díaz"
  },
  {
    fecha: "2026-11-17",
    producto: "MN-002",
    cantidad: 18,
    observaciones: "Lote 212",
    operario: "Julián Rojas"
  }
];

/* Ventas ficticias coherentes con el historial de Comercial El Rosal. */
const VENTAS_INICIALES = [
  {
    fecha: "2026-11-18",
    cliente: "Comercial El Rosal",
    documento: "900123456",
    vendedor: "Andrés Molina",
    comprobante: "00125",
    total: 425000,
    items: []
  },
  {
    fecha: "2026-11-12",
    cliente: "Comercial El Rosal",
    documento: "900123456",
    vendedor: "Andrés Molina",
    comprobante: "00118",
    total: 218500,
    items: []
  }
];

/* Movimientos ficticios de ingresos y egresos. */
const FINANZAS_INICIALES = [
  {
    fecha: "2026-11-18",
    categoria: "venta",
    monto: 425000,
    medioPago: "bancario"
  },
  {
    fecha: "2026-11-17",
    categoria: "compra-insumos",
    monto: 180000,
    medioPago: "efectivo"
  },
  {
    fecha: "2026-11-16",
    categoria: "domicilio",
    monto: 25000,
    medioPago: "efectivo"
  },
  {
    fecha: "2026-11-15",
    categoria: "pago-servicios",
    monto: 210000,
    medioPago: "bancario"
  }
];

/* Categorías predefinidas: el tipo depende de la categoría elegida. */
const CATEGORIAS_FINANZAS = [
  { valor: "venta", etiqueta: "Venta", tipo: "ingreso" },
  { valor: "domicilio", etiqueta: "Domicilio", tipo: "ingreso" },
  { valor: "compra-insumos", etiqueta: "Compra de insumos", tipo: "egreso" },
  { valor: "pago-servicios", etiqueta: "Pago de servicios", tipo: "egreso" }
];

/* Medios de pago disponibles para los movimientos financieros. */
const MEDIOS_PAGO = [
  { valor: "efectivo", etiqueta: "Efectivo" },
  { valor: "bancario", etiqueta: "Bancario" }
];

/* Acción de usuario pendiente de confirmar en el diálogo. */
let accionPendiente = null;

/* Número de línea de venta que se está creando. */
let contadorLineasVenta = 0;

/* Lee un valor JSON de sessionStorage sin romper la página si falla. */
function leerJSON(clave, valorPorDefecto) {
  try {
    const texto = sessionStorage.getItem(clave);
    return texto ? JSON.parse(texto) : valorPorDefecto;
  } catch (error) {
    return valorPorDefecto;
  }
}

/* Guarda un valor JSON en sessionStorage. */
function guardarJSON(clave, valor) {
  try {
    sessionStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    return;
  }
}

/* Elimina una clave de sessionStorage. */
function borrarClave(clave) {
  try {
    sessionStorage.removeItem(clave);
  } catch (error) {
    return;
  }
}

/* Copia datos ficticios para no modificar las constantes originales. */
function copiarDatos(datos) {
  return JSON.parse(JSON.stringify(datos));
}

/* Devuelve la etiqueta visible de un rol. */
function etiquetaRol(valor) {
  const rol = ROLES.find(function (elemento) {
    return elemento.valor === valor;
  });
  return rol ? rol.etiqueta : "Sin rol";
}

/* Lee la sesión activa. */
function leerSesion() {
  const sesion = leerJSON(CLAVES.sesion, null);
  if (!sesion || !sesion.correo || !sesion.rol) {
    return null;
  }
  return sesion;
}

/* Guarda el nombre, el correo y el rol del usuario que inicia sesión. */
function guardarSesion(usuario) {
  guardarJSON(CLAVES.sesion, {
    nombre: usuario.nombre,
    correo: usuario.correo,
    rol: usuario.rol
  });
}

/* Carga los usuarios guardados o crea los ficticios la primera vez. */
function cargarUsuarios() {
  const guardados = leerJSON(CLAVES.usuarios, null);
  if (Array.isArray(guardados)) {
    return guardados;
  }
  const iniciales = copiarDatos(USUARIOS_INICIALES);
  guardarJSON(CLAVES.usuarios, iniciales);
  return iniciales;
}

/* Guarda la lista completa de usuarios. */
function guardarUsuarios(usuarios) {
  guardarJSON(CLAVES.usuarios, usuarios);
}

/* Carga los productos guardados o crea los ficticios la primera vez. */
function cargarProductos() {
  const guardados = leerJSON(CLAVES.productos, null);
  if (Array.isArray(guardados)) {
    return guardados;
  }
  const iniciales = copiarDatos(PRODUCTOS_INICIALES);
  guardarJSON(CLAVES.productos, iniciales);
  return iniciales;
}

/* Guarda la lista completa de productos. */
function guardarProductos(productos) {
  guardarJSON(CLAVES.productos, productos);
}

/* Carga una lista guardada o crea su versión ficticia inicial. */
function cargarLista(clave, iniciales) {
  const guardados = leerJSON(clave, null);
  if (Array.isArray(guardados)) {
    return guardados;
  }
  const copia = copiarDatos(iniciales);
  guardarJSON(clave, copia);
  return copia;
}

/* Guarda una lista completa en sessionStorage. */
function guardarLista(clave, datos) {
  guardarJSON(clave, datos);
}

/* Carga los movimientos de inventario. */
function cargarMovimientos() {
  return cargarLista(CLAVES.movimientos, MOVIMIENTOS_INICIALES);
}

/* Carga los clientes y su historial de compras. */
function cargarClientes() {
  return cargarLista(CLAVES.clientes, CLIENTES_INICIALES);
}

/* Carga los registros de producción. */
function cargarProducciones() {
  return cargarLista(CLAVES.producciones, PRODUCCIONES_INICIALES);
}

/* Carga las ventas registradas. */
function cargarVentas() {
  return cargarLista(CLAVES.ventas, VENTAS_INICIALES);
}

/* Carga los movimientos de ingresos y egresos. */
function cargarFinanzas() {
  return cargarLista(CLAVES.finanzas, FINANZAS_INICIALES);
}

/* Entrega el siguiente número de comprobante y lo deja listo para la próxima venta. */
function obtenerComprobante() {
  let numero = leerJSON(CLAVES.comprobante, null);
  if (!Number.isInteger(numero) || numero <= 0) {
    numero = 126;
  }
  guardarJSON(CLAVES.comprobante, numero + 1);
  return String(numero).padStart(5, "0");
}

/* Indica si el correo tiene un formato válido. */
function validarCorreo(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

/* Comprueba si un valor es un número mayor que cero. */
function esNumeroMayorQueCero(valor) {
  const numero = Number(valor);
  return Number.isFinite(numero) && numero > 0;
}

/* Comprueba si un valor es un número mayor o igual a cero. */
function esNumeroMayorOIgualACero(valor) {
  const numero = Number(valor);
  return Number.isFinite(numero) && numero >= 0;
}

/* Devuelve la fecha de hoy en formato ISO para los campos de fecha. */
function fechaHoyISO() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, "0");
  const dia = String(hoy.getDate()).padStart(2, "0");
  return hoy.getFullYear() + "-" + mes + "-" + dia;
}

/* Convierte una fecha ISO en el formato dd/mm/aaaa. */
function formatearFecha(fechaISO) {
  if (!fechaISO) {
    return "";
  }
  const partes = fechaISO.split("-");
  return partes.length === 3 ? partes[2] + "/" + partes[1] + "/" + partes[0] : fechaISO;
}

/* Muestra una cantidad con su unidad de medida. */
function formatearCantidad(cantidad, unidad) {
  const sufijo = unidad === "Kilos" ? "kg" : "unidades";
  return cantidad + " " + sufijo;
}

/* Busca un producto por su código. */
function buscarProductoPorCodigo(codigo) {
  return cargarProductos().find(function (producto) {
    return producto.codigo === codigo;
  }) || null;
}

/* Llena un select con los productos disponibles. */
function llenarSelectProductos(select, textoVacio) {
  if (!select) {
    return;
  }
  select.textContent = "";
  const opcionVacia = document.createElement("option");
  opcionVacia.value = "";
  opcionVacia.textContent = textoVacio;
  select.appendChild(opcionVacia);

  cargarProductos().forEach(function (producto) {
    const opcion = document.createElement("option");
    opcion.value = producto.codigo;
    opcion.textContent = producto.codigo + " — " + producto.nombre;
    select.appendChild(opcion);
  });
}

/* Llena un select con los clientes registrados. */
function llenarSelectClientes(select) {
  if (!select) {
    return;
  }
  select.textContent = "";
  const opcionVacia = document.createElement("option");
  opcionVacia.value = "";
  opcionVacia.textContent = "Selecciona un cliente";
  select.appendChild(opcionVacia);

  cargarClientes().forEach(function (cliente) {
    const opcion = document.createElement("option");
    opcion.value = cliente.documento;
    opcion.textContent = cliente.nombre + " — " + cliente.documento;
    select.appendChild(opcion);
  });
}

/* Llena un select con una lista de valores visibles. */
function llenarSelectConValores(select, textoVacio, valores) {
  if (!select) {
    return;
  }
  select.textContent = "";
  const opcionVacia = document.createElement("option");
  opcionVacia.value = "";
  opcionVacia.textContent = textoVacio;
  select.appendChild(opcionVacia);

  valores.forEach(function (valor) {
    const opcion = document.createElement("option");
    opcion.value = valor;
    opcion.textContent = valor;
    select.appendChild(opcion);
  });
}

/* Llena el filtro de operarios con los nombres registrados. */
function llenarSelectOperarios(select) {
  if (!select) {
    return;
  }
  const operarios = [];
  cargarProducciones().forEach(function (registro) {
    if (registro.operario && !operarios.includes(registro.operario)) {
      operarios.push(registro.operario);
    }
  });
  operarios.sort();
  llenarSelectConValores(select, "Todos los operarios", operarios);
}

/* Llena el filtro de vendedores con usuarios y ventas registradas. */
function llenarSelectVendedores(select) {
  if (!select) {
    return;
  }
  const vendedores = [];
  cargarUsuarios().forEach(function (usuario) {
    if (usuario.rol === "vendedor" && !vendedores.includes(usuario.nombre)) {
      vendedores.push(usuario.nombre);
    }
  });
  cargarVentas().forEach(function (venta) {
    if (venta.vendedor && !vendedores.includes(venta.vendedor)) {
      vendedores.push(venta.vendedor);
    }
  });
  vendedores.sort();
  llenarSelectConValores(select, "Todos los vendedores", vendedores);
}

/* Comprueba si una fecha ISO está dentro del rango indicado. */
function fechaEnRango(fecha, desde, hasta) {
  return (!desde || fecha >= desde) && (!hasta || fecha <= hasta);
}

/* Valida el rango de fechas y muestra el error bajo Fecha desde. */
function validarRangoFechas(desde, hasta) {
  if (desde && hasta && desde > hasta) {
    mostrarErrorCampo(
      "desde",
      "error-desde",
      "La fecha desde no puede ser posterior a la fecha hasta"
    );
    return false;
  }
  return true;
}

/* Busca una categoría financiera por su valor. */
function buscarCategoriaFinanza(valor) {
  return CATEGORIAS_FINANZAS.find(function (categoria) {
    return categoria.valor === valor;
  }) || null;
}

/* Devuelve la etiqueta visible de una categoría financiera. */
function etiquetaCategoriaFinanza(valor) {
  const categoria = buscarCategoriaFinanza(valor);
  return categoria ? categoria.etiqueta : "Sin categoría";
}

/* Devuelve si una categoría financiera es ingreso o egreso. */
function tipoCategoriaFinanza(valor) {
  const categoria = buscarCategoriaFinanza(valor);
  return categoria ? categoria.tipo : "";
}

/* Devuelve la etiqueta visible de un medio de pago. */
function etiquetaMedioPago(valor) {
  const medio = MEDIOS_PAGO.find(function (elemento) {
    return elemento.valor === valor;
  });
  return medio ? medio.etiqueta : "Sin medio de pago";
}

/* Muestra un mensaje general sobre el formulario o la página. */
function mostrarMensaje(elemento, texto, tipo) {
  if (!elemento) {
    return;
  }
  elemento.textContent = texto;
  elemento.className = "mensaje mensaje--" + tipo;
  elemento.hidden = false;
}

/* Oculta un mensaje general. */
function ocultarMensaje(elemento) {
  if (!elemento) {
    return;
  }
  elemento.textContent = "";
  elemento.hidden = true;
}

/* Guarda un mensaje de éxito para mostrarlo en la pantalla siguiente. */
function guardarMensajePendiente(texto) {
  guardarJSON(CLAVES.mensaje, { texto: texto });
}

/* Muestra y borra el mensaje de éxito pendiente. */
function mostrarMensajePendiente(idElemento) {
  const pendiente = leerJSON(CLAVES.mensaje, null);
  if (!pendiente || !pendiente.texto) {
    return;
  }
  borrarClave(CLAVES.mensaje);
  mostrarMensaje(document.getElementById(idElemento), pendiente.texto, "exito");
}

/* Marca un campo con error y escribe el mensaje debajo. */
function mostrarErrorCampo(idCampo, idError, texto) {
  const campo = document.getElementById(idCampo);
  const error = document.getElementById(idError);
  if (campo) {
    campo.setAttribute("aria-invalid", "true");
  }
  if (error) {
    error.textContent = texto;
    error.hidden = false;
  }
}

/* Borra los errores de todos los campos de un formulario. */
function limpiarErrores(formulario) {
  formulario.querySelectorAll(".campo__error").forEach(function (error) {
    error.textContent = "";
    error.hidden = true;
  });
  formulario.querySelectorAll('[aria-invalid="true"]').forEach(function (campo) {
    campo.removeAttribute("aria-invalid");
  });
}

/* Lleva el foco al primer campo marcado con error. */
function enfocarPrimerError(formulario) {
  const campo = formulario.querySelector('[aria-invalid="true"]');
  if (campo) {
    campo.focus();
  }
}

/* Pinta el nombre y el rol del usuario en el encabezado. */
function pintarEncabezado(sesion) {
  const usuario = document.querySelector(".encabezado__usuario");
  if (usuario) {
    usuario.textContent = sesion.nombre + " — " + etiquetaRol(sesion.rol);
  }
}

/* Devuelve el nombre del archivo abierto. */
function nombreArchivoActual() {
  const nombre = window.location.pathname.split("/").pop();
  return nombre || "index.html";
}

/* Crea un módulo no interactivo para una pantalla que aún no existe. */
function crearModuloDeshabilitado(modulo) {
  const elemento = document.createElement("span");
  elemento.className = "menu__enlace";
  elemento.setAttribute("aria-disabled", "true");
  elemento.title = "Disponible próximamente";
  elemento.textContent = modulo.texto + " ";

  const etiqueta = document.createElement("span");
  etiqueta.className = "estado estado--inactivo";
  etiqueta.textContent = "No disponible";
  elemento.appendChild(etiqueta);
  return elemento;
}

/* Comprueba si un rol puede abrir una pantalla. */
function tieneAcceso(pantalla, rol) {
  const permitidos = PANTALLAS_POR_ROL[pantalla];
  return permitidos ? permitidos.includes(rol) : true;
}

/* Sustituye el contenido por el aviso de acceso denegado. */
function mostrarSinAcceso() {
  const principal = document.querySelector("main.principal");
  if (!principal) {
    return;
  }
  principal.textContent = "";

  const titulo = document.createElement("h1");
  titulo.className = "titulo";
  titulo.textContent = "Sin acceso";

  const mensaje = document.createElement("p");
  mensaje.className = "mensaje mensaje--error";
  mensaje.setAttribute("role", "alert");
  mensaje.textContent = "No tienes acceso a esta pantalla";

  const enlace = document.createElement("a");
  enlace.className = "enlace";
  enlace.href = "panel.html";
  enlace.textContent = "Volver al panel";

  principal.appendChild(titulo);
  principal.appendChild(mensaje);
  principal.appendChild(enlace);
}

/* Pinta el menú con los módulos del rol activo. */
function pintarMenu(sesion) {
  const lista = document.getElementById("menu-principal");
  if (!lista) {
    return;
  }
  const actual = nombreArchivoActual();
  const modulos = MODULOS_POR_ROL[sesion.rol] || [];

  modulos.forEach(function (modulo) {
    const item = document.createElement("li");
    if (modulo.disponible === false) {
      item.appendChild(crearModuloDeshabilitado(modulo));
      lista.appendChild(item);
      return;
    }

    const enlace = document.createElement("a");
    enlace.className = "menu__enlace";
    enlace.href = modulo.href;
    enlace.textContent = modulo.texto;
    if (modulo.href === actual) {
      enlace.classList.add("menu__enlace--activo");
      enlace.setAttribute("aria-current", "page");
    }
    item.appendChild(enlace);
    lista.appendChild(item);
  });
}

/* Pinta el panel con una tarjeta de módulos del rol activo. */
function pintarPanel(sesion) {
  const contenedor = document.getElementById("panel-modulos");
  if (!contenedor) {
    return;
  }
  const modulos = (MODULOS_POR_ROL[sesion.rol] || []).filter(function (modulo) {
    return modulo.href !== "panel.html";
  });

  if (modulos.length === 0) {
    const vacio = document.createElement("p");
    vacio.className = "lista-vacia";
    vacio.textContent = "No hay módulos disponibles para este rol.";
    contenedor.appendChild(vacio);
    return;
  }

  const tarjeta = document.createElement("section");
  tarjeta.className = "tarjeta";

  const titulo = document.createElement("h2");
  titulo.className = "tarjeta__titulo";
  titulo.textContent = etiquetaRol(sesion.rol);

  const lista = document.createElement("ul");
  lista.className = "tarjeta__lista";

  modulos.forEach(function (modulo) {
    const item = document.createElement("li");
    if (modulo.disponible === false) {
      item.appendChild(crearModuloDeshabilitado(modulo));
      lista.appendChild(item);
      return;
    }

    const enlace = document.createElement("a");
    enlace.href = modulo.href;
    enlace.textContent = modulo.texto;
    item.appendChild(enlace);
    lista.appendChild(item);
  });

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(lista);
  contenedor.appendChild(tarjeta);
}

/* Configura el cierre de sesión desde el encabezado. */
function configurarCierreSesion() {
  const enlace = document.querySelector(".boton-salir");
  if (!enlace) {
    return;
  }
  enlace.addEventListener("click", function (evento) {
    evento.preventDefault();
    borrarClave(CLAVES.sesion);
    window.location.href = "index.html";
  });
}

/* Valida el formulario de inicio de sesión. */
function iniciarSesion(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  const mensaje = document.getElementById("mensaje-sesion");
  limpiarErrores(formulario);
  ocultarMensaje(mensaje);

  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const contrasena = document.getElementById("contrasena").value;
  let valido = true;

  if (!correo) {
    mostrarErrorCampo("correo", "error-correo", "El correo es obligatorio");
    valido = false;
  }
  if (!contrasena) {
    mostrarErrorCampo("contrasena", "error-contrasena", "La contraseña es obligatoria");
    valido = false;
  }
  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  const usuarios = cargarUsuarios();
  const usuario = usuarios.find(function (elemento) {
    return elemento.correo.toLowerCase() === correo;
  });

  if (!usuario || usuario.contrasena !== contrasena) {
    mostrarMensaje(mensaje, "Correo o contraseña incorrectos", "error");
    return;
  }
  if (!usuario.activo) {
    mostrarMensaje(mensaje, "El usuario está desactivado. Contacta al administrador.", "error");
    return;
  }

  guardarSesion(usuario);
  window.location.href = "panel.html";
}

/* Conecta el formulario de inicio de sesión con su validación. */
function configurarInicioSesion() {
  const formulario = document.getElementById("formulario-sesion");
  if (formulario) {
    formulario.addEventListener("submit", iniciarSesion);
  }
}

/* Crea un usuario nuevo si todos los campos son válidos. */
function crearUsuario(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const contrasena = document.getElementById("contrasena").value;
  const rol = document.getElementById("rol").value;
  const usuarios = cargarUsuarios();
  let valido = true;

  if (!nombre) {
    mostrarErrorCampo("nombre", "error-nombre", "El nombre es obligatorio");
    valido = false;
  }
  if (!correo) {
    mostrarErrorCampo("correo", "error-correo", "El correo es obligatorio");
    valido = false;
  } else if (!validarCorreo(correo)) {
    mostrarErrorCampo("correo", "error-correo", "Ingresa un correo válido");
    valido = false;
  } else if (usuarios.some(function (usuario) {
    return usuario.correo.toLowerCase() === correo;
  })) {
    mostrarErrorCampo("correo", "error-correo", "Ya existe un usuario con ese correo");
    valido = false;
  }
  if (!contrasena) {
    mostrarErrorCampo("contrasena", "error-contrasena", "La contraseña es obligatoria");
    valido = false;
  } else if (contrasena.length < 8) {
    mostrarErrorCampo("contrasena", "error-contrasena", "La contraseña debe tener al menos 8 caracteres");
    valido = false;
  }
  if (!rol) {
    mostrarErrorCampo("rol", "error-rol", "Selecciona un rol");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  usuarios.push({
    nombre: nombre,
    correo: correo,
    contrasena: contrasena,
    rol: rol,
    activo: true
  });
  guardarUsuarios(usuarios);
  guardarMensajePendiente("Usuario guardado correctamente.");
  window.location.href = "usuarios.html";
}

/* Conecta el formulario de nuevo usuario con su validación. */
function configurarNuevoUsuario() {
  const formulario = document.getElementById("formulario-nuevo-usuario");
  if (formulario) {
    formulario.addEventListener("submit", crearUsuario);
  }
}

/* Crea una celda de tabla con el texto indicado. */
function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

/* Crea un botón de acción para una fila de usuarios. */
function crearBotonAccion(texto, accion, correo) {
  const boton = document.createElement("button");
  boton.className = "boton boton--secundario";
  boton.type = "button";
  boton.textContent = texto;
  boton.dataset.accion = accion;
  boton.dataset.correo = correo;
  return boton;
}

/* Comprueba si un usuario es el que tiene la sesión activa. */
function esUsuarioActual(usuario) {
  const sesion = leerSesion();
  return Boolean(sesion && sesion.correo === usuario.correo);
}

/* Pinta la tabla de usuarios y sus acciones. */
function pintarUsuarios() {
  const tbody = document.getElementById("cuerpo-usuarios");
  const contenedor = document.getElementById("contenedor-usuarios");
  const vacio = document.getElementById("usuarios-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  const usuarios = cargarUsuarios();
  tbody.textContent = "";

  if (usuarios.length === 0) {
    contenedor.hidden = true;
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  usuarios.forEach(function (usuario) {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(usuario.nombre));
    fila.appendChild(crearCelda(usuario.correo));
    fila.appendChild(crearCelda(etiquetaRol(usuario.rol)));

    const celdaEstado = document.createElement("td");
    const estado = document.createElement("span");
    estado.className = usuario.activo ? "estado estado--activo" : "estado estado--inactivo";
    estado.textContent = usuario.activo ? "Activo" : "Inactivo";
    celdaEstado.appendChild(estado);
    fila.appendChild(celdaEstado);

    const celdaAcciones = document.createElement("td");
    const acciones = document.createElement("p");
    acciones.className = "acciones-formulario";
    acciones.appendChild(crearBotonAccion("Cambiar rol", "rol", usuario.correo));
    acciones.appendChild(crearBotonAccion(
      usuario.activo ? "Desactivar" : "Reactivar",
      usuario.activo ? "desactivar" : "reactivar",
      usuario.correo
    ));

    if (esUsuarioActual(usuario)) {
      const errorPropio = document.createElement("span");
      errorPropio.className = "campo__error";
      errorPropio.textContent = "No puedes desactivar tu propia cuenta";
      errorPropio.hidden = true;
      acciones.appendChild(errorPropio);
    }

    celdaAcciones.appendChild(acciones);
    fila.appendChild(celdaAcciones);
    tbody.appendChild(fila);
  });
}

/* Atiende los clics en las acciones de la tabla de usuarios. */
function manejarAccionUsuario(evento) {
  const boton = evento.target.closest("button[data-accion]");
  if (!boton) {
    return;
  }

  document.querySelectorAll("#cuerpo-usuarios .campo__error").forEach(function (error) {
    error.hidden = true;
  });

  const usuario = cargarUsuarios().find(function (elemento) {
    return elemento.correo === boton.dataset.correo;
  });
  if (!usuario) {
    return;
  }

  if (boton.dataset.accion === "desactivar" && esUsuarioActual(usuario)) {
    const fila = boton.closest("tr");
    const error = fila ? fila.querySelector(".campo__error") : null;
    if (error) {
      error.hidden = false;
    }
    return;
  }

  abrirDialogoUsuario(boton.dataset.accion, usuario);
}

/* Abre el diálogo con el nombre del usuario y la acción elegida. */
function abrirDialogoUsuario(accion, usuario) {
  const dialogo = document.getElementById("dialogo-usuario");
  const titulo = document.getElementById("dialogo-titulo");
  const texto = document.getElementById("dialogo-texto");
  const campoRol = document.getElementById("dialogo-campo-rol");
  const selectorRol = document.getElementById("dialogo-rol");
  if (!dialogo || !titulo || !texto || !campoRol || !selectorRol) {
    return;
  }

  if (accion === "desactivar") {
    titulo.textContent = "Desactivar usuario";
    texto.textContent = "¿Seguro que quieres desactivar a " + usuario.nombre +
      "? No podrá iniciar sesión hasta que lo reactives.";
  } else if (accion === "reactivar") {
    titulo.textContent = "Reactivar usuario";
    texto.textContent = "¿Seguro que quieres reactivar a " + usuario.nombre +
      "? Podrá volver a iniciar sesión con sus mismas credenciales.";
  } else {
    titulo.textContent = "Cambiar rol";
    texto.textContent = "¿Seguro que quieres cambiar el rol de " + usuario.nombre +
      "? En su siguiente inicio de sesión verá solo los módulos del nuevo rol.";
  }

  campoRol.classList.toggle("campo", accion === "rol");
  campoRol.hidden = accion !== "rol";
  if (accion === "rol") {
    selectorRol.value = usuario.rol;
  }

  accionPendiente = { accion: accion, correo: usuario.correo };
  if (!dialogo.open) {
    dialogo.showModal();
  }
}

/* Aplica la acción confirmada en el diálogo. */
function confirmarAccionUsuario() {
  if (!accionPendiente) {
    return;
  }

  const usuarios = cargarUsuarios();
  const usuario = usuarios.find(function (elemento) {
    return elemento.correo === accionPendiente.correo;
  });
  if (usuario) {
    if (accionPendiente.accion === "desactivar") {
      usuario.activo = false;
    } else if (accionPendiente.accion === "reactivar") {
      usuario.activo = true;
    } else if (accionPendiente.accion === "rol") {
      const nuevoRol = document.getElementById("dialogo-rol").value;
      if (nuevoRol) {
        usuario.rol = nuevoRol;
      }
    }
    guardarUsuarios(usuarios);
  }

  const dialogo = document.getElementById("dialogo-usuario");
  accionPendiente = null;
  if (dialogo && dialogo.open) {
    dialogo.close();
  }
  pintarUsuarios();
  mostrarMensaje(
    document.getElementById("mensaje-usuarios"),
    "Usuario actualizado correctamente.",
    "exito"
  );
}

/* Cierra el diálogo sin cambiar nada. */
function cerrarDialogoUsuario() {
  const dialogo = document.getElementById("dialogo-usuario");
  accionPendiente = null;
  if (dialogo && dialogo.open) {
    dialogo.close();
  }
}

/* Conecta la tabla, el diálogo y los mensajes de la pantalla de usuarios. */
function configurarUsuarios() {
  const tbody = document.getElementById("cuerpo-usuarios");
  const dialogo = document.getElementById("dialogo-usuario");
  const cancelar = document.getElementById("dialogo-cancelar");
  const confirmar = document.getElementById("dialogo-confirmar");

  pintarUsuarios();

  if (tbody) {
    tbody.addEventListener("click", manejarAccionUsuario);
  }
  if (cancelar) {
    cancelar.addEventListener("click", cerrarDialogoUsuario);
  }
  if (confirmar) {
    confirmar.addEventListener("click", confirmarAccionUsuario);
  }
  if (dialogo) {
    dialogo.addEventListener("close", function () {
      accionPendiente = null;
    });
  }

  mostrarMensajePendiente("mensaje-usuarios");
}

/* Da formato de pesos colombianos a un precio. */
function formatearPrecio(valor) {
  return "$ " + Number(valor).toLocaleString("es-CO", { maximumFractionDigits: 0 });
}

/* Pinta las filas del inventario o el mensaje de lista vacía. */
function pintarInventario(productos, mensajeVacio) {
  const tbody = document.getElementById("cuerpo-inventario");
  const contenedor = document.getElementById("contenedor-inventario");
  const vacio = document.getElementById("inventario-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  tbody.textContent = "";

  if (productos.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = mensajeVacio || "No hay productos registrados.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  productos.forEach(function (producto) {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(producto.codigo));
    fila.appendChild(crearCelda(producto.nombre));
    fila.appendChild(crearCelda(producto.categoria));
    fila.appendChild(crearCelda(producto.unidad));
    fila.appendChild(crearCelda(formatearPrecio(producto.precio)));
    fila.appendChild(crearCelda(String(producto.stockActual)));
    fila.appendChild(crearCelda(String(producto.stockMinimo)));

    const celdaEstado = document.createElement("td");
    const estado = document.createElement("span");
    const stockBajo = producto.stockActual <= producto.stockMinimo;
    estado.className = stockBajo ? "estado estado--bajo" : "estado estado--disponible";
    estado.textContent = stockBajo ? "Stock bajo" : "Disponible";
    celdaEstado.appendChild(estado);
    fila.appendChild(celdaEstado);

    tbody.appendChild(fila);
  });
}

/* Filtra el inventario por nombre o código. */
function filtrarInventario(evento) {
  if (evento) {
    evento.preventDefault();
  }

  const campo = document.getElementById("buscar");
  const termino = campo ? campo.value.trim().toLowerCase() : "";
  const productos = cargarProductos();
  const encontrados = productos.filter(function (producto) {
    return producto.nombre.toLowerCase().includes(termino) ||
      producto.codigo.toLowerCase().includes(termino);
  });

  if (productos.length === 0) {
    pintarInventario([], "No hay productos registrados.");
  } else if (encontrados.length === 0) {
    pintarInventario([], "No se encontraron productos con esa búsqueda.");
  } else {
    pintarInventario(encontrados);
  }
}

/* Conecta el buscador de inventario con su filtro. */
function configurarInventario() {
  const formulario = document.getElementById("formulario-busqueda");
  if (formulario) {
    formulario.addEventListener("submit", filtrarInventario);
  }
  filtrarInventario();
  mostrarMensajePendiente("mensaje-inventario");
}

/* Registra un producto nuevo desde el formulario de inventario. */
function crearProducto(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);

  const codigo = document.getElementById("codigo").value.trim();
  const nombre = document.getElementById("nombre").value.trim();
  const categoria = document.getElementById("categoria").value;
  const unidad = document.getElementById("unidad").value;
  const precio = document.getElementById("precio").value;
  const stockMinimo = document.getElementById("stock-minimo").value;
  const productos = cargarProductos();
  let valido = true;

  if (!codigo) {
    mostrarErrorCampo("codigo", "error-codigo", "El código es obligatorio");
    valido = false;
  } else if (productos.some(function (producto) {
    return producto.codigo.toLowerCase() === codigo.toLowerCase();
  })) {
    mostrarErrorCampo("codigo", "error-codigo", "Ya existe un producto con ese código");
    valido = false;
  }
  if (!nombre) {
    mostrarErrorCampo("nombre", "error-nombre", "El nombre es obligatorio");
    valido = false;
  }
  if (!categoria) {
    mostrarErrorCampo("categoria", "error-categoria", "Selecciona una categoría");
    valido = false;
  }
  if (!unidad) {
    mostrarErrorCampo("unidad", "error-unidad", "Selecciona una unidad de medida");
    valido = false;
  }
  if (!precio) {
    mostrarErrorCampo("precio", "error-precio", "El precio unitario es obligatorio");
    valido = false;
  } else if (!esNumeroMayorQueCero(precio)) {
    mostrarErrorCampo("precio", "error-precio", "El precio unitario debe ser un número mayor que 0");
    valido = false;
  }
  if (!stockMinimo) {
    mostrarErrorCampo("stock-minimo", "error-stock-minimo", "El stock mínimo es obligatorio");
    valido = false;
  } else if (!esNumeroMayorOIgualACero(stockMinimo)) {
    mostrarErrorCampo("stock-minimo", "error-stock-minimo", "El stock mínimo debe ser un número mayor o igual a 0");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  productos.push({
    codigo: codigo.toUpperCase(),
    nombre: nombre,
    categoria: categoria,
    unidad: unidad,
    precio: Number(precio),
    stockActual: 0,
    stockMinimo: Number(stockMinimo)
  });
  guardarProductos(productos);
  guardarMensajePendiente("Producto guardado correctamente.");
  window.location.href = "inventario.html";
}

/* Conecta el formulario de nuevo producto con su validación. */
function configurarNuevoProducto() {
  const formulario = document.getElementById("formulario-nuevo-producto");
  if (formulario) {
    formulario.addEventListener("submit", crearProducto);
  }
}

/* Conecta y valida el formulario de movimientos de inventario. */
function configurarMovimiento() {
  const formulario = document.getElementById("formulario-movimiento");
  if (!formulario) {
    return;
  }
  llenarSelectProductos(document.getElementById("producto"), "Selecciona un producto");
  document.getElementById("fecha").value = fechaHoyISO();
  formulario.addEventListener("submit", registrarMovimiento);
  pintarMovimientos();
}

/* Registra una entrada o salida y actualiza el stock del producto. */
function registrarMovimiento(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);

  const codigo = document.getElementById("producto").value;
  const tipo = document.getElementById("tipo").value;
  const cantidadValor = document.getElementById("cantidad").value;
  const fecha = document.getElementById("fecha").value;
  const productos = cargarProductos();
  const producto = productos.find(function (elemento) {
    return elemento.codigo === codigo;
  });
  let valido = true;

  if (!codigo || !producto) {
    mostrarErrorCampo("producto", "error-producto", "Selecciona un producto");
    valido = false;
  }
  if (!tipo) {
    mostrarErrorCampo("tipo", "error-tipo", "Selecciona el tipo de movimiento");
    valido = false;
  }
  if (!cantidadValor) {
    mostrarErrorCampo("cantidad", "error-cantidad", "La cantidad es obligatoria");
    valido = false;
  } else if (!esNumeroMayorQueCero(cantidadValor)) {
    mostrarErrorCampo("cantidad", "error-cantidad", "La cantidad debe ser mayor que 0");
    valido = false;
  } else if (producto && tipo === "salida" && Number(cantidadValor) > producto.stockActual) {
    mostrarErrorCampo(
      "cantidad",
      "error-cantidad",
      "No hay stock suficiente. Disponible: " + producto.stockActual
    );
    valido = false;
  }
  if (!fecha) {
    mostrarErrorCampo("fecha", "error-fecha", "La fecha es obligatoria");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  const cantidad = Number(cantidadValor);
  if (tipo === "entrada") {
    producto.stockActual += cantidad;
  } else {
    producto.stockActual -= cantidad;
  }
  guardarProductos(productos);

  const movimientos = cargarMovimientos();
  const sesion = leerSesion();
  movimientos.unshift({
    fecha: fecha,
    producto: codigo,
    tipo: tipo,
    cantidad: cantidad,
    usuario: sesion ? sesion.nombre : "Usuario"
  });
  guardarLista(CLAVES.movimientos, movimientos);

  formulario.reset();
  document.getElementById("fecha").value = fechaHoyISO();
  pintarMovimientos();
  mostrarMensaje(document.getElementById("mensaje-movimiento"), "Movimiento registrado.", "exito");
}

/* Pinta la tabla de movimientos o su mensaje de lista vacía. */
function pintarMovimientos() {
  const tbody = document.getElementById("cuerpo-movimientos");
  const contenedor = document.getElementById("contenedor-movimientos");
  const vacio = document.getElementById("movimientos-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  const movimientos = cargarMovimientos();
  const productos = cargarProductos();
  tbody.textContent = "";

  if (movimientos.length === 0) {
    contenedor.hidden = true;
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  movimientos.forEach(function (movimiento) {
    const producto = productos.find(function (elemento) {
      return elemento.codigo === movimiento.producto;
    });
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(formatearFecha(movimiento.fecha)));
    fila.appendChild(crearCelda(producto ? producto.nombre : movimiento.producto));
    fila.appendChild(crearCelda(movimiento.tipo === "entrada" ? "Entrada" : "Salida"));
    fila.appendChild(crearCelda(
      producto
        ? formatearCantidad(movimiento.cantidad, producto.unidad)
        : String(movimiento.cantidad)
    ));
    fila.appendChild(crearCelda(movimiento.usuario));
    tbody.appendChild(fila);
  });
}

/* Conecta y valida el formulario de producción. */
function configurarProduccion() {
  const formulario = document.getElementById("formulario-produccion");
  if (!formulario) {
    return;
  }
  llenarSelectProductos(document.getElementById("producto"), "Selecciona un producto");
  document.getElementById("fecha").value = fechaHoyISO();
  formulario.addEventListener("submit", registrarProduccion);
}

/* Suma la producción al stock y guarda el registro del operario. */
function registrarProduccion(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);

  const codigo = document.getElementById("producto").value;
  const cantidadValor = document.getElementById("cantidad").value;
  const fecha = document.getElementById("fecha").value;
  const observaciones = document.getElementById("observaciones").value.trim();
  const productos = cargarProductos();
  const producto = productos.find(function (elemento) {
    return elemento.codigo === codigo;
  });
  let valido = true;

  if (!codigo || !producto) {
    mostrarErrorCampo("producto", "error-producto", "Selecciona un producto");
    valido = false;
  }
  if (!cantidadValor) {
    mostrarErrorCampo("cantidad", "error-cantidad", "La cantidad es obligatoria");
    valido = false;
  } else if (!esNumeroMayorQueCero(cantidadValor)) {
    mostrarErrorCampo("cantidad", "error-cantidad", "La cantidad debe ser mayor que 0");
    valido = false;
  }
  if (!fecha) {
    mostrarErrorCampo("fecha", "error-fecha", "La fecha es obligatoria");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  const cantidad = Number(cantidadValor);
  producto.stockActual += cantidad;
  guardarProductos(productos);

  const sesion = leerSesion();
  const producciones = cargarProducciones();
  producciones.unshift({
    fecha: fecha,
    producto: codigo,
    cantidad: cantidad,
    observaciones: observaciones,
    operario: sesion ? sesion.nombre : "Operario"
  });
  guardarLista(CLAVES.producciones, producciones);

  formulario.reset();
  document.getElementById("fecha").value = fechaHoyISO();
  mostrarMensaje(document.getElementById("mensaje-produccion"), "Producción registrada", "exito");
}

/* Conecta el buscador y la selección de clientes. */
function configurarClientes() {
  const formulario = document.getElementById("formulario-busqueda-clientes");
  const tbody = document.getElementById("cuerpo-clientes");
  if (formulario) {
    formulario.addEventListener("submit", filtrarClientes);
  }
  if (tbody) {
    tbody.addEventListener("click", manejarSeleccionCliente);
  }

  filtrarClientes();
  const clientes = cargarClientes();
  if (clientes.length > 0) {
    mostrarHistorialCliente(clientes[0]);
  } else {
    mostrarHistorialVacio("Selecciona un cliente para ver su historial.");
  }
  mostrarMensajePendiente("mensaje-clientes");
}

/* Filtra los clientes por nombre o documento. */
function filtrarClientes(evento) {
  if (evento) {
    evento.preventDefault();
  }
  const campo = document.getElementById("buscar");
  const termino = campo ? campo.value.trim().toLowerCase() : "";
  const clientes = cargarClientes();
  const encontrados = clientes.filter(function (cliente) {
    return cliente.nombre.toLowerCase().includes(termino) ||
      cliente.documento.toLowerCase().includes(termino);
  });

  if (clientes.length === 0) {
    pintarClientes([], "No hay clientes registrados.");
  } else if (encontrados.length === 0) {
    pintarClientes([], "No se encontraron clientes con esa búsqueda.");
  } else {
    pintarClientes(encontrados);
  }
}

/* Pinta la tabla de clientes o su mensaje de lista vacía. */
function pintarClientes(clientes, mensajeVacio) {
  const tbody = document.getElementById("cuerpo-clientes");
  const contenedor = document.getElementById("contenedor-clientes");
  const vacio = document.getElementById("clientes-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  tbody.textContent = "";
  if (clientes.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = mensajeVacio || "No hay clientes registrados.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  clientes.forEach(function (cliente) {
    const fila = document.createElement("tr");
    const celdaNombre = document.createElement("td");
    const enlace = document.createElement("a");
    enlace.className = "enlace";
    enlace.href = "#historial-cliente";
    enlace.textContent = cliente.nombre;
    enlace.dataset.documento = cliente.documento;
    celdaNombre.appendChild(enlace);
    fila.appendChild(celdaNombre);
    fila.appendChild(crearCelda(cliente.documento));
    fila.appendChild(crearCelda(cliente.telefono || "—"));
    tbody.appendChild(fila);
  });
}

/* Atiende la selección de un cliente desde la tabla. */
function manejarSeleccionCliente(evento) {
  const enlace = evento.target.closest("a[data-documento]");
  if (!enlace) {
    return;
  }
  evento.preventDefault();
  const cliente = cargarClientes().find(function (elemento) {
    return elemento.documento === enlace.dataset.documento;
  });
  if (cliente) {
    mostrarHistorialCliente(cliente);
  }
}

/* Muestra el historial de compras del cliente elegido. */
function mostrarHistorialCliente(cliente) {
  const titulo = document.getElementById("titulo-historial");
  const tbody = document.getElementById("cuerpo-historial");
  const contenedor = document.getElementById("contenedor-historial");
  const vacio = document.getElementById("historial-vacio");
  if (!titulo || !tbody || !contenedor || !vacio) {
    return;
  }

  titulo.textContent = "Historial de compras de " + cliente.nombre;
  tbody.textContent = "";
  const compras = cliente.compras || [];

  if (compras.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = "Este cliente aún no tiene compras.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;
  compras.forEach(function (compra) {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(formatearFecha(compra.fecha)));
    fila.appendChild(crearCelda("N.º " + compra.comprobante));
    fila.appendChild(crearCelda(formatearPrecio(compra.total)));
    tbody.appendChild(fila);
  });
}

/* Muestra un mensaje cuando aún no hay un cliente seleccionado. */
function mostrarHistorialVacio(texto) {
  const titulo = document.getElementById("titulo-historial");
  const contenedor = document.getElementById("contenedor-historial");
  const vacio = document.getElementById("historial-vacio");
  if (titulo) {
    titulo.textContent = "Historial de compras";
  }
  if (contenedor) {
    contenedor.hidden = true;
  }
  if (vacio) {
    vacio.textContent = texto;
    vacio.hidden = false;
  }
}

/* Conecta el formulario de nuevo cliente. */
function configurarNuevoCliente() {
  const formulario = document.getElementById("formulario-nuevo-cliente");
  if (formulario) {
    formulario.addEventListener("submit", crearCliente);
  }
}

/* Crea un cliente nuevo si los datos son válidos. */
function crearCliente(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);

  const nombre = document.getElementById("nombre").value.trim();
  const documento = document.getElementById("documento").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const correo = document.getElementById("correo").value.trim().toLowerCase();
  const direccion = document.getElementById("direccion").value.trim();
  const clientes = cargarClientes();
  let valido = true;

  if (!nombre) {
    mostrarErrorCampo("nombre", "error-nombre", "El nombre o razón social es obligatorio");
    valido = false;
  }
  if (!documento) {
    mostrarErrorCampo("documento", "error-documento", "El documento es obligatorio");
    valido = false;
  } else if (clientes.some(function (cliente) {
    return cliente.documento.toLowerCase() === documento.toLowerCase();
  })) {
    mostrarErrorCampo("documento", "error-documento", "Ya existe un cliente con ese documento");
    valido = false;
  }
  if (correo && !validarCorreo(correo)) {
    mostrarErrorCampo("correo", "error-correo", "Ingresa un correo válido");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  clientes.push({
    nombre: nombre,
    documento: documento,
    telefono: telefono,
    correo: correo,
    direccion: direccion,
    compras: []
  });
  guardarLista(CLAVES.clientes, clientes);
  guardarMensajePendiente("Cliente guardado correctamente.");
  window.location.href = "clientes.html";
}

/* Conecta el formulario de venta y su primera línea de producto. */
function configurarNuevaVenta() {
  const formulario = document.getElementById("formulario-venta");
  const contenedor = document.getElementById("lineas-venta");
  const agregar = document.getElementById("agregar-producto");
  if (!formulario || !contenedor) {
    return;
  }

  llenarSelectClientes(document.getElementById("cliente"));
  formulario.addEventListener("submit", confirmarVenta);
  contenedor.addEventListener("change", actualizarLineaVenta);
  contenedor.addEventListener("input", actualizarLineaVenta);
  contenedor.addEventListener("click", quitarLineaVenta);
  if (agregar) {
    agregar.addEventListener("click", agregarLineaVenta);
  }

  agregarLineaVenta();
}

/* Crea una línea de producto con producto, cantidad, precio y subtotal. */
function crearLineaVenta() {
  contadorLineasVenta += 1;
  const indice = contadorLineasVenta;
  const linea = document.createElement("fieldset");
  linea.className = "linea-producto";
  linea.dataset.lineaVenta = String(indice);

  const titulo = document.createElement("legend");
  titulo.className = "linea-producto__titulo";
  titulo.textContent = "Producto " + indice;
  linea.appendChild(titulo);

  const campoProducto = document.createElement("p");
  campoProducto.className = "campo";
  const etiquetaProducto = document.createElement("label");
  etiquetaProducto.className = "campo__etiqueta";
  etiquetaProducto.htmlFor = "producto-venta-" + indice;
  etiquetaProducto.textContent = "Producto";
  const selectProducto = document.createElement("select");
  selectProducto.className = "campo__control";
  selectProducto.id = "producto-venta-" + indice;
  selectProducto.name = "producto_" + indice;
  selectProducto.dataset.productoLinea = "";
  llenarSelectProductos(selectProducto, "Selecciona un producto");
  const disponible = document.createElement("span");
  disponible.className = "ayuda";
  disponible.id = "disponible-venta-" + indice;
  disponible.dataset.disponibleLinea = "";
  disponible.textContent = "Disponible: —";
  const errorProducto = document.createElement("span");
  errorProducto.className = "campo__error";
  errorProducto.id = "error-producto-venta-" + indice;
  errorProducto.hidden = true;
  selectProducto.setAttribute(
    "aria-describedby",
    disponible.id + " " + errorProducto.id
  );
  campoProducto.append(etiquetaProducto, selectProducto, disponible, errorProducto);
  linea.appendChild(campoProducto);

  const campoCantidad = document.createElement("p");
  campoCantidad.className = "campo";
  const etiquetaCantidad = document.createElement("label");
  etiquetaCantidad.className = "campo__etiqueta";
  etiquetaCantidad.htmlFor = "cantidad-venta-" + indice;
  etiquetaCantidad.textContent = "Cantidad";
  const inputCantidad = document.createElement("input");
  inputCantidad.className = "campo__control";
  inputCantidad.type = "number";
  inputCantidad.id = "cantidad-venta-" + indice;
  inputCantidad.name = "cantidad_" + indice;
  inputCantidad.min = "1";
  inputCantidad.step = "1";
  inputCantidad.value = "1";
  inputCantidad.dataset.cantidadLinea = "";
  const errorCantidad = document.createElement("span");
  errorCantidad.className = "campo__error";
  errorCantidad.id = "error-cantidad-venta-" + indice;
  errorCantidad.hidden = true;
  inputCantidad.setAttribute("aria-describedby", errorCantidad.id);
  campoCantidad.append(etiquetaCantidad, inputCantidad, errorCantidad);
  linea.appendChild(campoCantidad);

  const campoPrecio = document.createElement("p");
  campoPrecio.className = "campo";
  const etiquetaPrecio = document.createElement("label");
  etiquetaPrecio.className = "campo__etiqueta";
  etiquetaPrecio.htmlFor = "precio-venta-" + indice;
  etiquetaPrecio.textContent = "Precio unitario";
  const inputPrecio = document.createElement("input");
  inputPrecio.className = "campo__control";
  inputPrecio.type = "text";
  inputPrecio.id = "precio-venta-" + indice;
  inputPrecio.name = "precio_" + indice;
  inputPrecio.readOnly = true;
  inputPrecio.dataset.precioLinea = "";
  campoPrecio.append(etiquetaPrecio, inputPrecio);
  linea.appendChild(campoPrecio);

  const campoSubtotal = document.createElement("p");
  campoSubtotal.className = "campo";
  const etiquetaSubtotal = document.createElement("span");
  etiquetaSubtotal.className = "campo__etiqueta";
  etiquetaSubtotal.textContent = "Subtotal";
  const subtotal = document.createElement("span");
  subtotal.className = "linea-producto__subtotal";
  subtotal.dataset.subtotalLinea = "";
  subtotal.textContent = formatearPrecio(0);
  campoSubtotal.append(etiquetaSubtotal, subtotal);
  linea.appendChild(campoSubtotal);

  const acciones = document.createElement("p");
  acciones.className = "acciones-formulario";
  const quitar = document.createElement("button");
  quitar.className = "boton boton--secundario";
  quitar.type = "button";
  quitar.textContent = "Quitar";
  quitar.dataset.quitarLinea = "";
  acciones.appendChild(quitar);
  linea.appendChild(acciones);

  return linea;
}

/* Agrega una línea de producto a la venta. */
function agregarLineaVenta() {
  const contenedor = document.getElementById("lineas-venta");
  if (!contenedor) {
    return;
  }
  contenedor.appendChild(crearLineaVenta());
  actualizarBotonesQuitar();
  recalcularVenta();
}

/* Quita una línea de producto si queda más de una. */
function quitarLineaVenta(evento) {
  const boton = evento.target.closest("[data-quitar-linea]");
  const contenedor = document.getElementById("lineas-venta");
  if (!boton || !contenedor) {
    return;
  }
  const lineas = contenedor.querySelectorAll("[data-linea-venta]");
  if (lineas.length <= 1) {
    return;
  }
  const linea = boton.closest("[data-linea-venta]");
  if (linea) {
    linea.remove();
    actualizarBotonesQuitar();
    recalcularVenta();
  }
}

/* Desactiva los botones Quitar cuando solo queda una línea. */
function actualizarBotonesQuitar() {
  const lineas = document.querySelectorAll("#lineas-venta [data-linea-venta]");
  lineas.forEach(function (linea) {
    const boton = linea.querySelector("[data-quitar-linea]");
    if (boton) {
      boton.disabled = lineas.length <= 1;
    }
  });
}

/* Actualiza precio, disponibilidad y subtotal al cambiar una línea. */
function actualizarLineaVenta(evento) {
  const objetivo = evento.target;
  const linea = objetivo.closest("[data-linea-venta]");
  if (!linea) {
    return;
  }
  if (objetivo.matches("[data-producto-linea]")) {
    actualizarPrecioYDisponible(linea);
    const errorProducto = linea.querySelector('[id^="error-producto-venta-"]');
    if (errorProducto) {
      errorProducto.textContent = "";
      errorProducto.hidden = true;
    }
    const select = objetivo;
    select.removeAttribute("aria-invalid");
  }
  if (objetivo.matches("[data-cantidad-linea]")) {
    const errorCantidad = linea.querySelector('[id^="error-cantidad-venta-"]');
    if (errorCantidad) {
      errorCantidad.textContent = "";
      errorCantidad.hidden = true;
    }
    objetivo.removeAttribute("aria-invalid");
  }
  recalcularVenta();
}

/* Muestra el precio y el stock disponible del producto elegido. */
function actualizarPrecioYDisponible(linea) {
  const select = linea.querySelector("[data-producto-linea]");
  const precio = linea.querySelector("[data-precio-linea]");
  const disponible = linea.querySelector("[data-disponible-linea]");
  const producto = select ? buscarProductoPorCodigo(select.value) : null;

  if (precio) {
    precio.value = producto ? formatearPrecio(producto.precio) : "";
  }
  if (disponible) {
    disponible.textContent = producto ? "Disponible: " + producto.stockActual : "Disponible: —";
  }
}

/* Recalcula subtotales, impuesto y total de la venta. */
function recalcularVenta() {
  let subtotalGeneral = 0;
  document.querySelectorAll("#lineas-venta [data-linea-venta]").forEach(function (linea) {
    const select = linea.querySelector("[data-producto-linea]");
    const cantidadInput = linea.querySelector("[data-cantidad-linea]");
    const subtotalElemento = linea.querySelector("[data-subtotal-linea]");
    const producto = select ? buscarProductoPorCodigo(select.value) : null;
    const cantidad = cantidadInput ? Number(cantidadInput.value) : 0;
    const subtotal = producto && cantidad > 0 ? producto.precio * cantidad : 0;

    if (subtotalElemento) {
      subtotalElemento.textContent = formatearPrecio(subtotal);
    }
    subtotalGeneral += subtotal;
  });

  const impuesto = 0;
  const total = subtotalGeneral + impuesto;
  document.getElementById("resumen-subtotal").textContent = formatearPrecio(subtotalGeneral);
  document.getElementById("resumen-impuesto").textContent = formatearPrecio(impuesto);
  document.getElementById("resumen-total").textContent = formatearPrecio(total);
}

/* Valida y confirma la venta, descuenta stock y genera el comprobante. */
function confirmarVenta(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);
  ocultarMensaje(document.getElementById("mensaje-venta"));

  const clienteDocumento = document.getElementById("cliente").value;
  const productos = cargarProductos();
  const items = [];
  let hayProducto = false;
  let valido = true;

  if (!clienteDocumento) {
    mostrarErrorCampo("cliente", "error-cliente", "Selecciona un cliente");
    valido = false;
  }

  document.querySelectorAll("#lineas-venta [data-linea-venta]").forEach(function (linea) {
    const select = linea.querySelector("[data-producto-linea]");
    const cantidadInput = linea.querySelector("[data-cantidad-linea]");
    const errorProducto = linea.querySelector('[id^="error-producto-venta-"]');
    const errorCantidad = linea.querySelector('[id^="error-cantidad-venta-"]');
    const codigo = select ? select.value : "";

    if (!codigo) {
      if (errorProducto) {
        errorProducto.textContent = "Selecciona un producto";
        errorProducto.hidden = false;
      }
      if (select) {
        select.setAttribute("aria-invalid", "true");
      }
      valido = false;
      return;
    }
    hayProducto = true;
    const producto = productos.find(function (elemento) {
      return elemento.codigo === codigo;
    });

    if (!producto) {
      if (errorProducto) {
        errorProducto.textContent = "Selecciona un producto";
        errorProducto.hidden = false;
      }
      if (select) {
        select.setAttribute("aria-invalid", "true");
      }
      valido = false;
      return;
    }

    if (!cantidadInput || !esNumeroMayorQueCero(cantidadInput.value)) {
      if (errorCantidad) {
        errorCantidad.textContent = "La cantidad debe ser mayor que 0";
        errorCantidad.hidden = false;
      }
      if (cantidadInput) {
        cantidadInput.setAttribute("aria-invalid", "true");
      }
      valido = false;
      return;
    }

    items.push({
      codigo: producto.codigo,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: Number(cantidadInput.value),
      linea: linea,
      errorCantidad: errorCantidad,
      cantidadId: cantidadInput.id
    });
  });

  if (!hayProducto) {
    const errorLineas = document.getElementById("error-lineas-venta");
    if (errorLineas) {
      errorLineas.textContent = "Agrega al menos un producto";
      errorLineas.hidden = false;
    }
    valido = false;
  }

  const cantidades = {};
  items.forEach(function (item) {
    cantidades[item.codigo] = (cantidades[item.codigo] || 0) + item.cantidad;
  });
  items.forEach(function (item) {
    const producto = productos.find(function (elemento) {
      return elemento.codigo === item.codigo;
    });
    if (producto && cantidades[item.codigo] > producto.stockActual) {
      if (item.errorCantidad) {
        item.errorCantidad.textContent = "No hay stock suficiente de " + producto.nombre +
          ". Disponible: " + producto.stockActual;
        item.errorCantidad.hidden = false;
      }
      const cantidadInput = document.getElementById(item.cantidadId);
      if (cantidadInput) {
        cantidadInput.setAttribute("aria-invalid", "true");
      }
      valido = false;
    }
  });

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  const clientes = cargarClientes();
  const cliente = clientes.find(function (elemento) {
    return elemento.documento === clienteDocumento;
  });
  if (!cliente) {
    mostrarErrorCampo("cliente", "error-cliente", "Selecciona un cliente");
    enfocarPrimerError(formulario);
    return;
  }

  const numero = obtenerComprobante();
  const total = items.reduce(function (suma, item) {
    return suma + item.precio * item.cantidad;
  }, 0);

  items.forEach(function (item) {
    const producto = productos.find(function (elemento) {
      return elemento.codigo === item.codigo;
    });
    if (producto) {
      producto.stockActual -= item.cantidad;
    }
  });
  guardarProductos(productos);

  cliente.compras.unshift({
    fecha: fechaHoyISO(),
    comprobante: numero,
    total: total
  });
  guardarLista(CLAVES.clientes, clientes);

  const sesion = leerSesion();
  const ventas = cargarVentas();
  ventas.unshift({
    fecha: fechaHoyISO(),
    cliente: cliente.nombre,
    documento: cliente.documento,
    vendedor: sesion ? sesion.nombre : "Vendedor",
    comprobante: numero,
    total: total,
    items: items.map(function (item) {
      return {
        codigo: item.codigo,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad
      };
    })
  });
  guardarLista(CLAVES.ventas, ventas);

  mostrarMensaje(
    document.getElementById("mensaje-venta"),
    "Venta registrada. Comprobante N.º " + numero,
    "exito"
  );
  reiniciarVenta();
}

/* Limpia la venta y deja una nueva línea lista. */
function reiniciarVenta() {
  const contenedor = document.getElementById("lineas-venta");
  const cliente = document.getElementById("cliente");
  if (!contenedor || !cliente) {
    return;
  }
  contenedor.textContent = "";
  contadorLineasVenta = 0;
  cliente.value = "";
  agregarLineaVenta();
}

/* Conecta el reporte de inventario, su búsqueda y la exportación a PDF. */
function configurarReporteInventario() {
  const formulario = document.getElementById("formulario-busqueda-reporte");
  const exportar = document.getElementById("exportar-reporte");
  if (formulario) {
    formulario.addEventListener("submit", filtrarReporteInventario);
  }
  if (exportar) {
    exportar.addEventListener("click", function () {
      window.print();
    });
  }
  filtrarReporteInventario();
}

/* Filtra el reporte de inventario por nombre o código. */
function filtrarReporteInventario(evento) {
  if (evento) {
    evento.preventDefault();
  }
  const campo = document.getElementById("buscar");
  const termino = campo ? campo.value.trim().toLowerCase() : "";
  const productos = cargarProductos();
  const encontrados = productos.filter(function (producto) {
    return producto.nombre.toLowerCase().includes(termino) ||
      producto.codigo.toLowerCase().includes(termino);
  });

  if (productos.length === 0) {
    pintarReporteInventario([], "No hay productos registrados.");
  } else if (encontrados.length === 0) {
    pintarReporteInventario([], "No se encontraron productos con esa búsqueda.");
  } else {
    pintarReporteInventario(encontrados);
  }
}

/* Pinta la tabla del reporte de inventario o su mensaje de lista vacía. */
function pintarReporteInventario(productos, mensajeVacio) {
  const tbody = document.getElementById("cuerpo-reporte-inventario");
  const contenedor = document.getElementById("contenedor-reporte-inventario");
  const vacio = document.getElementById("reporte-inventario-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  tbody.textContent = "";
  if (productos.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = mensajeVacio || "No hay productos registrados.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  productos.forEach(function (producto) {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(producto.codigo));
    fila.appendChild(crearCelda(producto.nombre));
    fila.appendChild(crearCelda(producto.unidad));
    fila.appendChild(crearCelda(String(producto.stockActual)));
    fila.appendChild(crearCelda(String(producto.stockMinimo)));

    const celdaEstado = document.createElement("td");
    const estado = document.createElement("span");
    const stockBajo = producto.stockActual <= producto.stockMinimo;
    estado.className = stockBajo ? "estado estado--bajo" : "estado estado--disponible";
    estado.textContent = stockBajo ? "Stock bajo" : "Disponible";
    celdaEstado.appendChild(estado);
    fila.appendChild(celdaEstado);
    tbody.appendChild(fila);
  });
}

/* Conecta el historial de producción y sus filtros. */
function configurarHistorialProduccion() {
  const formulario = document.getElementById("formulario-historial-produccion");
  if (!formulario) {
    return;
  }
  llenarSelectProductos(document.getElementById("producto"), "Todos los productos");
  llenarSelectOperarios(document.getElementById("operario"));
  formulario.addEventListener("submit", filtrarHistorialProduccion);
  filtrarHistorialProduccion();
}

/* Filtra los registros de producción por fecha, producto y operario. */
function filtrarHistorialProduccion(evento) {
  if (evento) {
    evento.preventDefault();
  }
  const formulario = document.getElementById("formulario-historial-produccion");
  if (!formulario) {
    return;
  }
  limpiarErrores(formulario);

  const desde = document.getElementById("desde").value;
  const hasta = document.getElementById("hasta").value;
  const codigo = document.getElementById("producto").value;
  const operario = document.getElementById("operario").value;

  if (!validarRangoFechas(desde, hasta)) {
    enfocarPrimerError(formulario);
    return;
  }

  const registros = cargarProducciones().filter(function (registro) {
    return fechaEnRango(registro.fecha, desde, hasta) &&
      (!codigo || registro.producto === codigo) &&
      (!operario || registro.operario === operario);
  });
  pintarHistorialProduccion(registros);
}

/* Pinta la tabla del historial de producción o su mensaje de lista vacía. */
function pintarHistorialProduccion(registros) {
  const tbody = document.getElementById("cuerpo-historial-produccion");
  const contenedor = document.getElementById("contenedor-historial-produccion");
  const vacio = document.getElementById("historial-produccion-vacio");
  if (!tbody || !contenedor || !vacio) {
    return;
  }

  const productos = cargarProductos();
  tbody.textContent = "";

  if (registros.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = "No hay registros de producción para los filtros seleccionados.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;

  registros.forEach(function (registro) {
    const producto = productos.find(function (elemento) {
      return elemento.codigo === registro.producto;
    });
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(formatearFecha(registro.fecha)));
    fila.appendChild(crearCelda(producto ? producto.nombre : registro.producto));
    fila.appendChild(crearCelda(
      producto
        ? formatearCantidad(registro.cantidad, producto.unidad)
        : String(registro.cantidad)
    ));
    fila.appendChild(crearCelda(registro.observaciones || "—"));
    fila.appendChild(crearCelda(registro.operario || "—"));
    tbody.appendChild(fila);
  });
}

/* Conecta el reporte de ventas, sus filtros y la exportación a PDF. */
function configurarReporteVentas() {
  const formulario = document.getElementById("formulario-reporte-ventas");
  const exportar = document.getElementById("exportar-reporte-ventas");
  if (!formulario) {
    return;
  }
  llenarSelectVendedores(document.getElementById("vendedor"));
  formulario.addEventListener("submit", filtrarReporteVentas);
  if (exportar) {
    exportar.addEventListener("click", function () {
      window.print();
    });
  }
  filtrarReporteVentas();
}

/* Filtra las ventas por período y vendedor. */
function filtrarReporteVentas(evento) {
  if (evento) {
    evento.preventDefault();
  }
  const formulario = document.getElementById("formulario-reporte-ventas");
  if (!formulario) {
    return;
  }
  limpiarErrores(formulario);

  const desde = document.getElementById("desde").value;
  const hasta = document.getElementById("hasta").value;
  const vendedor = document.getElementById("vendedor").value;

  if (!validarRangoFechas(desde, hasta)) {
    enfocarPrimerError(formulario);
    return;
  }

  const ventas = cargarVentas().filter(function (venta) {
    return fechaEnRango(venta.fecha, desde, hasta) &&
      (!vendedor || venta.vendedor === vendedor);
  });
  pintarReporteVentas(ventas);
}

/* Pinta el reporte de ventas, el total del período o el mensaje vacío. */
function pintarReporteVentas(ventas) {
  const tbody = document.getElementById("cuerpo-reporte-ventas");
  const contenedor = document.getElementById("contenedor-reporte-ventas");
  const vacio = document.getElementById("reporte-ventas-vacio");
  const pie = document.getElementById("pie-reporte-ventas");
  const totalPeriodo = document.getElementById("total-reporte-ventas");
  if (!tbody || !contenedor || !vacio || !pie || !totalPeriodo) {
    return;
  }

  tbody.textContent = "";

  if (ventas.length === 0) {
    contenedor.hidden = true;
    pie.hidden = true;
    totalPeriodo.textContent = formatearPrecio(0);
    vacio.textContent = "No hay ventas registradas en el período seleccionado.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;
  pie.hidden = false;

  let total = 0;
  ventas.forEach(function (venta) {
    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(formatearFecha(venta.fecha)));
    fila.appendChild(crearCelda(venta.cliente));
    fila.appendChild(crearCelda(venta.vendedor));
    fila.appendChild(crearCelda(formatearPrecio(venta.total)));
    tbody.appendChild(fila);
    total += Number(venta.total) || 0;
  });
  totalPeriodo.textContent = formatearPrecio(total);
}

/* Conecta el registro de ingresos y egresos, los filtros y el balance. */
function configurarFinanzas() {
  const formulario = document.getElementById("formulario-finanza");
  const filtros = document.getElementById("formulario-filtros-finanzas");
  if (formulario) {
    document.getElementById("fecha").value = fechaHoyISO();
    const categoria = document.getElementById("categoria");
    if (categoria) {
      categoria.addEventListener("change", actualizarTipoFinanza);
    }
    formulario.addEventListener("submit", registrarFinanza);
  }
  if (filtros) {
    filtros.addEventListener("submit", filtrarFinanzas);
  }
  actualizarTipoFinanza();
  filtrarFinanzas();
}

/* Muestra junto a la categoría si el movimiento es ingreso o egreso. */
function actualizarTipoFinanza() {
  const select = document.getElementById("categoria");
  const salida = document.getElementById("tipo-finanza");
  if (!select || !salida) {
    return;
  }
  const tipo = tipoCategoriaFinanza(select.value);
  if (!tipo) {
    salida.textContent = "";
    salida.hidden = true;
    return;
  }
  salida.textContent = "Tipo: " + (tipo === "ingreso" ? "Ingreso" : "Egreso");
  salida.hidden = false;
}

/* Registra un movimiento con categoría, monto, fecha y medio de pago. */
function registrarFinanza(evento) {
  evento.preventDefault();
  const formulario = evento.currentTarget;
  limpiarErrores(formulario);
  ocultarMensaje(document.getElementById("mensaje-finanzas"));

  const categoria = document.getElementById("categoria").value;
  const montoValor = document.getElementById("monto").value;
  const fecha = document.getElementById("fecha").value;
  const medioPago = document.getElementById("medio-pago").value;
  let valido = true;

  if (!categoria) {
    mostrarErrorCampo("categoria", "error-categoria", "Selecciona una categoría");
    valido = false;
  }
  if (!montoValor || !esNumeroMayorQueCero(montoValor)) {
    mostrarErrorCampo(
      "monto",
      "error-monto",
      "El monto debe ser un número mayor que 0"
    );
    valido = false;
  }
  if (!fecha) {
    mostrarErrorCampo("fecha", "error-fecha", "La fecha es obligatoria");
    valido = false;
  }
  if (!medioPago) {
    mostrarErrorCampo("medio-pago", "error-medio-pago", "Selecciona el medio de pago");
    valido = false;
  }

  if (!valido) {
    enfocarPrimerError(formulario);
    return;
  }

  const movimientos = cargarFinanzas();
  movimientos.unshift({
    fecha: fecha,
    categoria: categoria,
    monto: Number(montoValor),
    medioPago: medioPago
  });
  guardarLista(CLAVES.finanzas, movimientos);

  formulario.reset();
  document.getElementById("fecha").value = fechaHoyISO();
  actualizarTipoFinanza();
  filtrarFinanzas();
  mostrarMensaje(
    document.getElementById("mensaje-finanzas"),
    "Movimiento registrado.",
    "exito"
  );
}

/* Filtra los movimientos de ingresos y egresos por período. */
function filtrarFinanzas(evento) {
  if (evento) {
    evento.preventDefault();
  }
  const filtros = document.getElementById("formulario-filtros-finanzas");
  if (!filtros) {
    return;
  }
  limpiarErrores(filtros);

  const desde = document.getElementById("desde").value;
  const hasta = document.getElementById("hasta").value;

  if (!validarRangoFechas(desde, hasta)) {
    enfocarPrimerError(filtros);
    return;
  }

  const movimientos = cargarFinanzas().filter(function (movimiento) {
    return fechaEnRango(movimiento.fecha, desde, hasta);
  });
  pintarFinanzas(movimientos);
}

/* Pinta la tabla financiera, sus totales y el mensaje de lista vacía. */
function pintarFinanzas(movimientos) {
  const tbody = document.getElementById("cuerpo-finanzas");
  const contenedor = document.getElementById("contenedor-finanzas");
  const vacio = document.getElementById("finanzas-vacio");
  const totalIngresos = document.getElementById("total-ingresos");
  const totalEgresos = document.getElementById("total-egresos");
  const balance = document.getElementById("balance-finanzas");
  if (!tbody || !contenedor || !vacio || !totalIngresos || !totalEgresos || !balance) {
    return;
  }

  let ingresos = 0;
  let egresos = 0;
  tbody.textContent = "";

  movimientos.forEach(function (movimiento) {
    const tipo = tipoCategoriaFinanza(movimiento.categoria);
    const monto = Number(movimiento.monto) || 0;
    if (tipo === "ingreso") {
      ingresos += monto;
    } else {
      egresos += monto;
    }

    const fila = document.createElement("tr");
    fila.appendChild(crearCelda(formatearFecha(movimiento.fecha)));
    fila.appendChild(crearCelda(etiquetaCategoriaFinanza(movimiento.categoria)));
    fila.appendChild(crearCelda(tipo === "ingreso" ? "Ingreso" : "Egreso"));
    fila.appendChild(crearCelda(etiquetaMedioPago(movimiento.medioPago)));
    fila.appendChild(crearCelda(formatearPrecio(monto)));
    tbody.appendChild(fila);
  });

  totalIngresos.textContent = formatearPrecio(ingresos);
  totalEgresos.textContent = formatearPrecio(egresos);
  balance.textContent = formatearPrecio(ingresos - egresos);

  if (movimientos.length === 0) {
    contenedor.hidden = true;
    vacio.textContent = "No hay movimientos en el período seleccionado.";
    vacio.hidden = false;
    return;
  }

  contenedor.hidden = false;
  vacio.hidden = true;
}

/* Arranca el comportamiento de la pantalla abierta. */
function iniciarAplicacion() {
  const pantalla = document.body.dataset.pantalla;
  if (!pantalla) {
    return;
  }

  if (pantalla === "index") {
    configurarInicioSesion();
    return;
  }

  const sesion = leerSesion();
  if (!sesion) {
    window.location.replace("index.html");
    return;
  }

  pintarEncabezado(sesion);
  pintarMenu(sesion);
  configurarCierreSesion();

  if (!tieneAcceso(pantalla, sesion.rol)) {
    mostrarSinAcceso();
    return;
  }

  if (pantalla === "panel") {
    pintarPanel(sesion);
  } else if (pantalla === "usuarios") {
    configurarUsuarios();
  } else if (pantalla === "nuevo-usuario") {
    configurarNuevoUsuario();
  } else if (pantalla === "inventario") {
    configurarInventario();
  } else if (pantalla === "nuevo-producto") {
    configurarNuevoProducto();
  } else if (pantalla === "movimiento") {
    configurarMovimiento();
  } else if (pantalla === "produccion") {
    configurarProduccion();
  } else if (pantalla === "historial-produccion") {
    configurarHistorialProduccion();
  } else if (pantalla === "clientes") {
    configurarClientes();
  } else if (pantalla === "nuevo-cliente") {
    configurarNuevoCliente();
  } else if (pantalla === "nueva-venta") {
    configurarNuevaVenta();
  } else if (pantalla === "reporte-inventario") {
    configurarReporteInventario();
  } else if (pantalla === "reporte-ventas") {
    configurarReporteVentas();
  } else if (pantalla === "finanzas") {
    configurarFinanzas();
  }
}

document.addEventListener("DOMContentLoaded", iniciarAplicacion);
