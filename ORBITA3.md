# Órbita 3: maquetación de LoneRoll

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | https://99abeel.github.io/proyectoDIW/ |
| Página de componentes | https://99abeel.github.io/proyectoDIW/componentes.html |
| Archivo de Figma (versión "Entrega Órbita 2") | [Enlace](https://www.figma.com/design/rXQT0CUpgMyoFADKGzxZMx/wireframe-proyecto-DIW?node-id=166-1869&p=f&t=Jwv8zzIXAfCT44Ad-0) |

## Decisiones

**Sass.** Además de dividir los estilos en parciales por capas de ITCSS y juntarlos en `scss/main.scss` con `@layer` y `meta.load-css`, uso dos variables Sass para los breakpoints (`$bp-md: 48rem` y `$bp-lg: 64rem`), porque las custom properties de CSS no funcionan dentro de `@media`, y dos mixins pequeños en `tools/_mixins.scss`: `focus-ring` para marcar el foco del teclado y `from()` para escribir las media queries en mobile-first. No he necesitado bucles ni funciones más complejas porque con las variables CSS ya me bastaba para los tokens.

**Del sistema al código.** Pasé los colores, tamaños de fuente, espaciados y radios de Figma a `scss/settings/_custom-properties.scss` manteniendo sus nombres . Los tamaños y espacios están pasados a `rem` y los interlineados a valores sin unidad (`1.5`, `1.25`, etc.). Al maquetar me faltaban algunos tonos suaves para fondos de avisos y mensajes y el fondo oscuro del modal (`color-backdrop`), así que los añadí en `settings/` siguiendo la misma paleta. En Figma todavía tengo pendiente añadir esos tokens extra.

**Componentes.** Cada componente tiene su propio archivo en `scss/components/` y usa clases BEM sin prefijos: cabecera y menú desplegable de cuenta con `<details>` (`.site-header`, `.account-menu`), pie de página (`.site-footer`), botones (`.button` con `--secondary`, `--outline`, `--danger`, `--icon`, `--stepper` y `--full`, con estados hover, foco y desactivado), campos de formulario (`.field`, `.input`, `.textarea` con error mediante `:user-invalid`), tarjetas (`.card` con `--featured` y `--subtle`), etiquetas (`.badge`), avisos (`.alert`), diálogo modal nativo (`.dialog`), reparto de atributos (`.stat-stepper`), cuadrícula de stats 3×2 (`.stat-grid`), previsualización de avatar (`.avatar-preview`), ficha de personaje (`.character-sheet`, `.hp-bar` con `<progress>`, `.inventory`), chat de aventura (`.adventure-chat`, `.chat-message--narrator` y `--player`, `.chat-composer`), portada (`.hero`) y tarjeta de acceso (`.auth-card`). Todos se pueden ver en `componentes.html` tanto en modo claro como en modo oscuro.

**Diseño adaptable.** La maquetación está pensada primero para móvil, tomando como referencia los 412 px de la pantalla de Rafael (persona secundaria), y después se adapta con dos breakpoints en `rem`: `$bp-md: 48rem` (768 px) para pasar a dos columnas en portada, menús y cabecera de tres zonas, y `$bp-lg: 64rem` (1024 px) para el ordenador de Hugo, donde la ficha del personaje y el formulario de creación se colocan en barra lateral junto al contenido principal. La container query (`@container (width >= 24rem)`) está en `.card`, para que cuando la tarjeta tiene suficiente ancho coloque el icono y la descripción en fila en lugar de apilados.

**Modo oscuro.** Está hecho con `light-dark()` y `color-scheme: light dark`, más un script corto (`js/theme.js`) para que el botón de la luna de la cabecera permita cambiar entre claro y oscuro al pulsarlo. El fondo usa `slate-950` (sin negro puro) y las tarjetas suben a `slate-900` para distinguirse sin depender de sombras. Al probar las pantallas ajusté tres colores para mantener un contraste mínimo de 4,5:1: en modo oscuro puse `purple-500` en `#a855f7` para que se lea bien con texto oscuro, y en modo claro oscurecí un poco el dorado (`gold-700`, `#b45309`) y el verde (`green-700`, `#15803d`). También se respeta `prefers-reduced-motion`.

## Uso de IA y pendientes

He usado la IA como apoyo para montar la estructura de Sass e ITCSS, convertir mis variables de Figma a propiedades personalizadas, comprobar contrastes y dudas con BEM y GitHub Pages (el detalle de cada consulta está en el [CHANGELOG.md](CHANGELOG.md)). 

**Pendientes:** Actualizar en Figma los tokens suaves añadidos al pasar al código y programar la lógica de juego en JavaScript.
