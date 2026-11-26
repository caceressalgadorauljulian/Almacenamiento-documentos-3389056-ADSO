# AGENTS.md

## Descripción del proyecto

La Granja es un sistema web de gestión para una empresa de fruta congelada:
inventario, producción, ventas y clientes, ingresos y egresos, y reportes.
Lo usan cinco roles: administrador, encargado de bodega, operario, vendedor y
gerente.

## Proyecto

La Granja UI: prototipo de interfaz con HTML5, CSS3 y JavaScript puro (eventos,
DOM y validación de formularios). No hay dependencias, no hay proceso de build y
no se sirve con ningún servidor. El proyecto se abre directamente con
`index.html` en el navegador.

## Estructura

```
AGENTS.md
app.js
docs/
prototipo/
styles.css
plantilla.html
componentes.html
index.html
```

Las demás pantallas viven en la raíz, junto a `index.html`.

No existen carpetas `css/` ni `js/`. Todo el estilo está en `styles.css` y todo
el comportamiento en un único `app.js` en la raíz.

## Reglas

### Stack

- HTML5, CSS3 y JavaScript puro. Sin frameworks, sin librerías y sin enlaces a
  CDN.
- Un único `app.js` en la raíz para eventos, manipulación del DOM y validación
  de formularios.
- No se crean otros archivos JavaScript.

### Pantallas y estilos

- Toda pantalla parte de `plantilla.html`.
- Solo se usan las clases definidas en `styles.css`. No se inventan clases
  nuevas fuera de ese archivo ni se usan estilos en línea.
- Existe un único `styles.css`. No se crean otros archivos CSS.
- Los colores se declaran como variables en `:root` y se referencian desde ahí:

  | Variable        | Valor     | Uso      |
  | --------------- | --------- | -------- |
  | Azul            | `#1F4E79` | primario |
  | Verde           | `#2E6B4F` | acento   |
  | Fondo           | `#F4F7F5` | fondo    |
  | Texto           | `#1F2D35` | texto    |

### HTML y accesibilidad

- HTML semántico: `header`, `nav`, `main`, `form`, `table` y demás elementos
  con el significado que les corresponde.
- Toda la interfaz y los mensajes van en español.
- Contraste suficiente entre texto y fondo.
- Foco visible con teclado en todos los elementos interactivos.
- Botones de tamaño táctil, cómodos en celular.
- Los errores de validación se muestran junto a cada campo, no en alertas.
- Diseño responsive que se vea bien en celular.

### Contenido

- Solo datos ficticios.
- No agregar funciones que ninguna historia de usuario pida.

### Formularios

- Cada campo tiene su `label`.
- Cada `label` se asocia a su campo con `for`, y el campo lleva el `id`
  correspondiente.

### Flujo de trabajo

- Antes de crear o modificar archivos, muestra el plan y espera confirmación.
