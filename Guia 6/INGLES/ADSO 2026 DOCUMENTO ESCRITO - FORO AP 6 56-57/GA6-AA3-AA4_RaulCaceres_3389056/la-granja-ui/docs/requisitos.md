# Requisitos funcionales — La Granja

RF01 a RF14 conservan el código y el alcance de `docs/contexto.md`. RF15 a RF18
se agregan para cubrir lo que piden HU-11 y HU-12 y que ningún RF existente
cubría. La prioridad de cada RF es la más alta de las historias que lo originan.

| Código | Descripción | HU de origen | Prioridad |
| --- | --- | --- | --- |
| RF01 | El sistema debe permitir registrar productos con código, nombre, categoría, unidad de medida, precio unitario y stock mínimo, sin repetir el código. | HU-03 | Must |
| RF02 | El sistema debe registrar entradas y salidas de inventario con producto, cantidad, fecha y usuario, actualizando el stock y rechazando las salidas sin stock suficiente. | HU-04 | Must |
| RF03 | El sistema debe alertar cuando el stock de un producto quede en o por debajo de su stock mínimo. | HU-04 | Must |
| RF04 | El sistema debe permitir registrar ventas con un cliente y uno o varios productos con sus cantidades. | HU-08 | Must |
| RF05 | El sistema debe generar un comprobante numerado por cada venta confirmada. | HU-08 | Must |
| RF06 | El sistema debe calcular automáticamente el subtotal de cada línea (cantidad × precio unitario) y el total de la venta. | HU-08 | Must |
| RF07 | El sistema debe permitir registrar clientes con nombre, documento, teléfono, correo y dirección, y buscarlos por nombre o documento. | HU-07 | Must |
| RF08 | El sistema debe mostrar el historial de compras de cada cliente. | HU-07 | Must |
| RF09 | El sistema debe permitir registrar la producción diaria con producto, cantidad, fecha y observaciones, sumando la cantidad al inventario. | HU-05 | Must |
| RF10 | El sistema debe mostrar el historial de producción filtrable por fecha, producto y operario. | HU-06 | Could |
| RF11 | El sistema debe mostrar el reporte de ventas por período, con filtros y exportación a PDF mediante el diálogo de impresión del navegador, sin librerías. | HU-09 | Should |
| RF12 | El sistema debe mostrar el reporte del inventario actual, con filtros y exportación a PDF mediante el diálogo de impresión del navegador, sin librerías. | HU-10 | Should |
| RF13 | El sistema debe validar el inicio de sesión con correo y contraseña, impedir el acceso de los usuarios inactivos y ofrecer un botón "Cerrar sesión" en el `header` que vuelva a la pantalla de inicio de sesión. | HU-02 | Must |
| RF14 | El sistema debe permitir crear usuarios y asignarles o cambiarles el rol, mostrando solo los módulos del rol en el menú. | HU-01, HU-11 | Must |
| RF15 | El sistema debe permitir desactivar y reactivar usuarios con confirmación, sin eliminarlos, y que al reactivarlos puedan iniciar sesión de nuevo. | HU-11 | Must |
| RF16 | El sistema debe permitir registrar ingresos y egresos con categoría, monto, fecha y medio de pago (efectivo o bancario). | HU-12 | Should |
| RF17 | El sistema debe mostrar los movimientos de ingresos y egresos por período con el total de ingresos, el total de egresos y el balance. | HU-12 | Should |
| RF18 | El sistema debe usar categorías predefinidas de ingreso (venta, domicilio) y de egreso (compra de insumos, pago de servicios), sin permitir crearlas, editarlas ni eliminarlas desde la interfaz. | HU-12 | Should |
