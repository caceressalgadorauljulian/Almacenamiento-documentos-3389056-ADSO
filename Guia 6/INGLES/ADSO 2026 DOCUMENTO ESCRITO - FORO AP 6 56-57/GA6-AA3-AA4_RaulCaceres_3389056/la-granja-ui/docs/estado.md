# Estado del proyecto — La Granja

Actualizado al 22 de noviembre de 2026. Las 15 pantallas y la lógica de las 12 historias están implementadas.

## Estado

- Pantallas: completas en la raíz; las 15 parten de `plantilla.html` y usan solo clases de `styles.css`.
- `app.js`: sesión, roles, permisos, usuarios, inventario, producción, clientes, ventas, reportes y finanzas.
- HU-06, HU-09 y HU-12: filtros, mensajes de lista vacía, totales y balance implementados.
- Exportación a PDF: `window.print()` en reporte de ventas y reporte de inventario, sin librerías.
- Navegación: las 15 pantallas están activas y se accede a ellas según el rol; sin sesión se vuelve al login.
- Datos ficticios persistidos en `sessionStorage`; las validaciones no usan alertas.

## Pendiente

- Prueba funcional completa en navegador por parte del usuario; ajustes que surjan de esa revisión.
- No se ejecutaron pruebas de navegador en esta revisión.
