# La Granja

Sistema web de gestión para una empresa de fruta congelada. Reemplaza procesos
manuales. Problemas que resuelve: inventario impreciso, ventas con errores,
producción sin trazabilidad, sin control de ingresos y egresos, reportes
tardíos y falta de acceso por roles.

## Roles
- Administrador: gestiona usuarios y accesos (crea usuarios, asigna rol, los
  desactiva; no se eliminan). Los usuarios no se registran solos.
- Encargado de bodega: controla el inventario (entradas, salidas, stock).
- Operario: registra la producción diaria.
- Vendedor: registra clientes y ventas.
- Gerente: consulta reportes y el balance de ingresos y egresos.

## Módulos y reglas
- Usuarios: inicio y cierre de sesión; nombre, correo, contraseña y rol.
- Inventario: entradas y salidas (producto, cantidad, fecha, quién las hizo);
  stock actual y stock mínimo con alerta; no se permite una salida sin stock
  suficiente; historial de movimientos; búsqueda por nombre o código.
- Producción: producto, cantidad (kilos o unidades), fecha (automática,
  editable), observaciones y operario; al guardar se suma al inventario;
  historial por fecha, producto y operario.
- Ventas y clientes: clientes con datos completos (búsqueda por nombre o
  documento); venta con varios productos, subtotales y total (con impuestos
  si aplica); al confirmar se descuenta el inventario; comprobante; historial
  por cliente o fecha.
- Reportes: ventas por período, inventario actual y producción por período,
  con filtros y exportación a PDF.
- Ingresos y egresos: registrar movimientos de dinero con su categoría y
  medio de pago (efectivo o bancario); balance por período.

## Requerimientos funcionales ya definidos
RF01 registrar productos; RF02 actualizar inventario; RF03 alertas de stock;
RF04 registrar ventas; RF05 generar comprobantes; RF06 cálculo automático;
RF07 registrar clientes; RF08 historial de compras; RF09 registrar producción;
RF10 historial de producción; RF11 reportes de ventas; RF12 reportes de
inventario; RF13 inicio de sesión; RF14 control de roles.

## No funcionales de la interfaz
Intuitiva, para aprender a usarla en máximo 2 horas; adaptable a celular.

## Fuera de alcance
Bitácora de actividad del administrador y gráficas (versión 2.0).