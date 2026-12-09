# Briefing: portfolio de Iratxe Gomez

Portfolio personal de una diseñadora gráfica que está aprendiendo front-end.
Sirve para enseñar mis proyectos y buscar trabajo. Lo mantengo yo y quiero
entender cada cambio que hagas.

## Tono

- Textos en **castellano**, en primera persona y en **femenino** (habla Iratxe).
- Directo, cercano y con un punto editorial, como el titular del hero
  ("Trabajo que hace ruido en silencio"). Frases cortas.
- Nada de relleno ni de frases comerciales vacías. Si necesitas texto de
  ejemplo, márcalo como provisional para que yo lo cambie.

## Estructura

- Solo **HTML + CSS + JavaScript vanilla**. Sin frameworks ni librerías nuevas,
  sin build. Tiene que funcionar abriendo `index.html` y en GitHub Pages.
- Son **tres archivos en la raíz**: `index.html`, `style.css` y `app.js`.
  No crees carpetas ni muevas archivos.
- Es una web de una sola página con tres "páginas" internas
  (`#page-home`, `#page-projects`, `#page-detail`) que cambia `navigateTo()`
  en `app.js`. Una sección nueva va dentro de la página que corresponda,
  no en un HTML aparte.
- Los proyectos viven en el array `projects` de `app.js`. No los escribas a
  mano en el HTML.
- Cada página tiene su propio footer: si cambias algo del footer o del menú,
  hazlo en todos los sitios (menú de escritorio y menú hamburguesa).
- En `style.css` cada bloque empieza con su cabecera
  (`/* ═══ NOMBRE ═══ */`). Una sección nueva = un bloque nuevo con su cabecera.
- Las secciones usan la etiqueta `.section-label` y la clase de aparición al
  hacer scroll que ya existe. Reutiliza los estilos que hay antes de crear otros.

## Qué NO debes tocar

- **El azul eléctrico `#0066FF`**, que es mi color de marca. No lo cambies
  ni crees variantes nuevas.
- **La paleta de `:root`.** Usa siempre las variables. No escribas colores
  sueltos (hex o rgb) en el CSS. Ojo: los nombres son heredados y no
  coinciden con el color (`--lime` es el azul, `--cream` es el texto oscuro,
  `--white` es casi negro). **No los renombres.**
- **Las tipografías:** Space Grotesk para titulares e Inter para texto.
  No añadas otras.
- **El hero de la home** (titular, contador y botones), el cursor
  personalizado y el menú hamburguesa, salvo que te lo pida.
- **El arreglo de `renderFeatured()`** al final de `app.js`
  (`if (document.getElementById('featuredGrid'))`). Si lo quitas, la página
  de proyectos deja de funcionar.

## Cómo trabajar conmigo

- Antes de empezar, dime en 2-3 frases qué vas a hacer y qué archivos vas a tocar.
- Haz solo lo que te pido. No "mejores" otras partes por tu cuenta.
- Todo lo nuevo tiene que verse bien en móvil (por debajo de 900px, usa el
  `@media (max-width: 900px)` que ya existe).
- Al terminar, dime cómo comprobarlo en el navegador y qué debería revisar a ojo.
- Si algo no está claro, pregúntame antes de inventar.