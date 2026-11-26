# Componentes — La Granja

Componentes reutilizables detectados en los mockups de `prototipo/`. Todos se
definen en `styles.css` y se usan desde `plantilla.html`.

| Nombre | Elemento HTML | Clase CSS | Pantallas donde aparece |
| --- | --- | --- | --- |
| Encabezado de aplicación | `header` | `.encabezado` | Las 15 pantallas; en `index.html` va sin usuario ni cerrar sesión |
| Marca de la aplicación | `p` | `.encabezado__marca` | Las 15 pantallas |
| Identidad del usuario | `p` | `.encabezado__usuario` | Las 14 pantallas con sesión (todas menos `index.html`) |
| Botón Cerrar sesión | `a` | `.boton-salir` | Las 14 pantallas con sesión |
| Menú de navegación | `nav` > `ul` | `.menu`, `.menu__lista` | Las 14 pantallas con sesión |
| Enlace de menú y enlace activo | `a` | `.menu__enlace`, `.menu__enlace--activo` | Las 14 pantallas con sesión |
| Contenido principal | `main` | `.principal` | Las 15 pantallas |
| Título de pantalla | `h1` | `.titulo` | Las 15 pantallas |
| Texto de ayuda | `p` | `.ayuda` | `index`, `panel`, `usuarios`, `produccion`, `nueva-venta`, `reporte-ventas`, `reporte-inventario`, `finanzas` |
| Enlace de texto | `a` | `.enlace` | `usuarios`, `inventario`, `clientes` |
| Formulario | `form` | `.formulario` | `index`, `nuevo-usuario`, `nuevo-producto`, `movimiento`, `produccion`, `nuevo-cliente`, `nueva-venta`, `finanzas` |
| Caja de filtros | `form` | `.filtros` | `inventario`, `historial-produccion`, `clientes`, `reporte-ventas`, `reporte-inventario`, `finanzas` |
| Campo de búsqueda | `form` > `label` + control + `button` | `.buscador`, `.buscador__campo` | `inventario`, `clientes`, `reporte-inventario` |
| Campo con label | `p` > `label` + control | `.campo`, `.campo__etiqueta`, `.campo__control` | Los 8 formularios y las 6 cajas de filtros |
| Mensaje de error de campo | `span` | `.campo__error` | Los 8 formularios y las 6 cajas de filtros; se ve solo cuando hay error |
| Grupo de campos | `fieldset` > `legend` | `.grupo-campos`, `.grupo-campos__titulo` | `nueva-venta` |
| Línea de producto de una venta | `fieldset` > `legend` + campos | `.linea-producto`, `.linea-producto__titulo`, `.linea-producto__subtotal` | `nueva-venta` |
| Acciones del formulario | `p` | `.acciones-formulario` | Los 8 formularios y las 6 cajas de filtros |
| Botón primario | `button` | `.boton`, `.boton--primario` | `index`, `inventario`, `nuevo-usuario`, `nuevo-producto`, `movimiento`, `produccion`, `historial-produccion`, `clientes`, `nuevo-cliente`, `nueva-venta`, `reporte-ventas`, `reporte-inventario`, `finanzas` |
| Botón secundario | `button` / `a` | `.boton`, `.boton--secundario` | `usuarios`, `inventario`, `clientes`, `nuevo-usuario`, `nuevo-producto`, `movimiento`, `produccion`, `nuevo-cliente`, `nueva-venta`, `reporte-ventas`, `reporte-inventario` |
| Tabla de datos | `table` | `.tabla`, `.tabla__titulo`, `.tabla__pie` | `usuarios`, `inventario`, `movimiento`, `historial-produccion`, `clientes`, `nueva-venta`, `reporte-ventas`, `reporte-inventario`, `finanzas` |
| Contenedor de tabla | `div` | `.tabla-contenedor` | Las mismas 9 pantallas de la tabla de datos |
| Bloque de resumen | `dl` > `div` > `dt`/`dd` | `.resumen`, `.resumen__fila`, `.resumen__etiqueta`, `.resumen__valor`, `.resumen__fila--total` | `nueva-venta`, `finanzas` |
| Etiqueta de estado | `span` | `.estado`, `.estado--disponible`, `.estado--bajo`, `.estado--activo`, `.estado--inactivo` | `usuarios`, `inventario`, `reporte-inventario` |
| Mensaje sobre el formulario | `p` con `role` | `.mensaje`, `.mensaje--exito`, `.mensaje--error` | `index` y los formularios; se ve solo con éxito o error |
| Mensaje de lista vacía | `p` | `.lista-vacia` | `inventario`, `historial-produccion`, `clientes`, `reporte-ventas`, `reporte-inventario`, `finanzas` |
| Diálogo de confirmación | `dialog` > `h2`, `p`, `div` | `.dialogo`, `.dialogo__titulo`, `.dialogo__texto`, `.dialogo__acciones` | `usuarios` |
| Tarjeta de módulo | `section` | `.tarjeta`, `.tarjeta__titulo`, `.tarjeta__lista` | `panel` |
| Pie de página | `footer` | `.pie` | Las 15 pantallas |

## Reglas de uso

- Cada campo usa `.campo` como contenedor, `.campo__etiqueta` en el `label` y
  `.campo__control` en el `input`, `select` o `textarea`; el `for` del `label`
  coincide con el `id` del control.
- El error de un campo se escribe en un `.campo__error` dentro del mismo
  `.campo`, nunca en una alerta.
- El mensaje general del formulario usa `.mensaje--error` o `.mensaje--exito`
  antes de los campos.
- El mensaje de lista vacía usa `.lista-vacia` y se coloca en el lugar donde
  iría la tabla o la lista, nunca como alerta.
- Las tablas van dentro de `.tabla-contenedor` para que se puedan desplazar en
  celular.
- Los botones y enlaces de acción llevan siempre `.boton` más su variante.
