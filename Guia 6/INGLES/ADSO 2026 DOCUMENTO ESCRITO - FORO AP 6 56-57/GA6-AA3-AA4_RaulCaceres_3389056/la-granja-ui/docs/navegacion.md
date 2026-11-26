# Navegación — La Granja

Mapa de las 15 pantallas. Todas las pantallas se abren desde `index.html`, que es
el inicio de sesión, y pasan por `panel.html`. Desde el panel, cada rol ve solo
sus módulos.

## Mapa

```mermaid
flowchart TD
    inicio["index.html<br/>Inicio de sesión"] --> panel["panel.html<br/>Panel"]

    subgraph admin["Administrador"]
        usuarios["usuarios.html<br/>Usuarios"]
        nuevoUsuario["nuevo-usuario.html<br/>Nuevo usuario"]
    end

    subgraph bodega["Encargado de bodega"]
        inventario["inventario.html<br/>Inventario"]
        nuevoProducto["nuevo-producto.html<br/>Nuevo producto"]
        movimiento["movimiento.html<br/>Movimiento de inventario"]
    end

    subgraph operario["Operario"]
        produccion["produccion.html<br/>Registrar producción"]
        historialProduccion["historial-produccion.html<br/>Historial de producción"]
    end

    subgraph vendedor["Vendedor"]
        clientes["clientes.html<br/>Clientes"]
        nuevoCliente["nuevo-cliente.html<br/>Nuevo cliente"]
        nuevaVenta["nueva-venta.html<br/>Nueva venta"]
    end

    subgraph gerente["Gerente"]
        reporteVentas["reporte-ventas.html<br/>Reporte de ventas"]
        reporteInventario["reporte-inventario.html<br/>Reporte de inventario"]
        finanzas["finanzas.html<br/>Ingresos y egresos"]
    end

    panel --> usuarios
    usuarios --> nuevoUsuario
    nuevoUsuario --> usuarios

    panel --> inventario
    inventario --> nuevoProducto
    inventario --> movimiento
    nuevoProducto --> inventario
    movimiento --> inventario

    panel --> produccion
    panel --> historialProduccion
    produccion --> historialProduccion
    historialProduccion --> produccion

    panel --> clientes
    panel --> nuevaVenta
    clientes --> nuevoCliente
    clientes --> nuevaVenta
    nuevoCliente --> clientes
    nuevaVenta --> clientes

    panel --> reporteVentas
    panel --> reporteInventario
    panel --> finanzas

    panel -.->|Cerrar sesión| inicio
```

## Interfaces

| Archivo | Rol | Qué permite hacer | HU | RF |
| --- | --- | --- | --- | --- |
| `index.html` | Todos | Ingresar con correo y contraseña; muestra el error de credenciales o de usuario desactivado junto al formulario. | HU-02 | RF13 |
| `panel.html` | Todos | Ver los módulos disponibles, entrar a cada uno y cerrar sesión. | HU-02 | RF13, RF14 |
| `usuarios.html` | Administrador | Consultar los usuarios con su rol y estado; cambiar el rol, desactivar o reactivar con confirmación. | HU-01, HU-11 | RF14, RF15 |
| `nuevo-usuario.html` | Administrador | Crear un usuario con nombre, correo, contraseña y rol. | HU-01 | RF14 |
| `inventario.html` | Encargado de bodega | Buscar productos y ver stock actual, stock mínimo y estado, con aviso de stock bajo. | HU-03, HU-04, HU-10 | RF01, RF02, RF03 |
| `nuevo-producto.html` | Encargado de bodega | Registrar un producto con código, nombre, categoría, unidad, precio unitario y stock mínimo. | HU-03 | RF01 |
| `movimiento.html` | Encargado de bodega | Registrar entradas y salidas, ver el historial de movimientos y el usuario que los hizo. | HU-04 | RF02, RF03 |
| `produccion.html` | Operario | Registrar la producción del día con producto, cantidad, fecha y observaciones. | HU-05 | RF09 |
| `historial-produccion.html` | Operario | Consultar la producción por fecha, producto y operario. | HU-06 | RF10 |
| `clientes.html` | Vendedor | Buscar clientes por nombre o documento y ver su historial de compras. | HU-07 | RF07, RF08 |
| `nuevo-cliente.html` | Vendedor | Registrar un cliente con nombre, documento, teléfono, correo y dirección. | HU-07 | RF07 |
| `nueva-venta.html` | Vendedor | Registrar una venta con varios productos, ver subtotales y total, y confirmar el comprobante. | HU-08 | RF04, RF05, RF06 |
| `reporte-ventas.html` | Gerente | Filtrar las ventas por período y vendedor, ver el total y exportar a PDF. | HU-09 | RF11 |
| `reporte-inventario.html` | Gerente | Ver el inventario actual con su stock mínimo y exportar a PDF. | HU-10 | RF12 |
| `finanzas.html` | Gerente | Registrar ingresos y egresos, consultar movimientos y ver el balance del período. | HU-12 | RF16, RF17, RF18 |
