# Registro de Cambios y Uso de IA

---
## 1. Ayuda en el diseño y lógica de los User Flows
Basicamente como organizar bien los userflows del proyecto.
### Que le dije:
Le envie el userflow que yo habia planteado y el me lo corrigió y mejoro con algunas cosas que me faltaban
### Con que me quede:
Quité el bucle cerrado del login y uní el menú inicial directamente con la partida activa y creación de personaje.
### Criterio propio:
Me soltó muchas cosas que tampoco venian al caso o eran muy complejas de implementar.


## 2. Ayuda con el manejo de figma
Sobretodo lo principal que le pregunte es como hacer el prototipo, porque se me ponia en modo movil cuando lo queria ver en modo escritorio.
### Que le dije: 
Como podia visualizar mis wireframe de figma design en formato escritorio, ya que se me ponia solo en version de movil y no sabia como cambiarlo
### Con que me quede:
No me lo supo arreglar muy bien, asi que directamente borre todos los enlaces del prototipo y los hice de nuevo. Funcionó.

### 3. Retricciones del proyecto
Despues de contarle todo el proyecto, le pedi ayuda para que me dijera las herramientas que me iban a hacer falta para llevarlo a cabo.
### Que le dije:
Le envie de que trataba mi proyecto junto con los userflows, etc. Le pregunté que herramientas necesitaba para hacerlo.
### Con que me quede:
Usar HTML, CSS y JavaScript para el frontend, Node.js con base de datos para el Backend conectando las APIs de IA mediante peticiones asincronas.
### Criterio propio:
Descarté algunas cosas que me dijo para implementar debido a la complejidad.

## 3. Stitch
Mandandole el png de mi landing page: "hazlo siguiendo el Wireframe, no me hagas ya el mockup. Simplemente mejoralo con algo para que sea mas atractivo"
### Con que me quedé:
Mejoras aplicadas manteniendo el espíritu Wireframe, Retícula y Fondo de Diseño (Grid Blueprint), Tipografía y Jerarquía Visual.
### Criterio propio:
Quité algunos botones que me dió y no me gustaba como quedaba. 


---

# Órbita 2
## Entrada 1: Definición de paleta de color y verificación de contraste WCAG

* **Herramienta:** Gemini
* **Qué pedí (Prompt / Entrada):**
   * Necesito una paleta de color accesible para una web de rol D&D con tono morado, con escala de primitivos del 50 al 900 y tokens semánticos en dos modos (claro y oscuro). Calcula las parejas con peor contraste para comprobar que pasan WCAG AA (4.5:1).
* **Qué devolvió la IA:**
  * Una propuesta de escala primitiva para púrpura (`purple-50` a `purple-900`), ámbar (`amber-50` a `amber-900`) y grises neutrales (`neutral-50` a `neutral-900`).
  * La correspondencia semántica para `color/primary`, `color/surface`, `color/surface-container`, `color/on-surface` y `color/on-surface-variant` en ambos modos.
  * Los cálculos matemáticos de ratio de luminancia:
    * Modo claro (`#6B7280` sobre `#FFFFFF`): ~4.6:1.
    * Modo oscuro (`#9CA3AF` sobre `#1F2937`): ~4.8:1.
* **Qué conservé:**
  * Los valores hexadecimales base para los tonos clave (`#7C3AED` para primario, `#D97706` para secundario) y la separación arquitectónica en dos colecciones en Figma (`primitives` y `semantics`).
  * Las justificaciones de contraste para la tabla obligatoria de la Guía de Estilo.
* **Qué cambié / descarté:**
  * Se simplificó la lista de tokens semánticos eliminando estados intermedios que no se iban a usar en el Happy Path para no sobrecargar el panel de variables de Figma antes de la entrega.

---

## Entrada 2: Escala tipográfica y vinculación con etiquetas HTML 

* **Herramienta:** Gemini
* **Qué pedí (Prompt / Entrada):**
  * Cómo puedo estructurar una escala tipográfica de 8 niveles con Plus Jakarta Sans en Figma.
* **Qué devolvió la IA:**
  * Una tabla completa con 8 estilos de texto (`display-lg`, `heading-1`, `heading-2`, `heading-3`, `body-lg`, `body-md`, `body-sm`, `label-md`).
* **Qué conservé:**
  * La jerarquía completa, nombres de estilo con sintaxis de código (`heading-1`, `body-md`).
* **Qué cambié / descarté:**
  * Se descartaron los pesos secundarios extremos (Light 300 y ExtraBold 800) para limitarse a Regular (400), Medium (500) y Bold (700), garantizando que las fuentes en Google Fonts no superen el límite técnico de 500 KB fijado en los requisitos.

---

## Entrada 3: Construcción de componentes atómicos con Auto Layout 

* **Herramienta:** Gemini
* **Qué pedí (Prompt / Entrada):**
  * Indícame los pasos exactos para crear un componente de botón accesible con Auto Layout (mínimo 44 px de altura), esquinas redondeadas con variable, y variante Hover con elevación en Figma en español.
* **Qué devolvió la IA:**
  * Instrucciones paso a paso sobre el atajo `Shift + A`, configuración de padding vertical (12 px) y horizontal (20/24 px), asignación de variable `radius/button`, adición de variante `State = Hover` con `color/primary-hover` y estilo de sombra `elevation/md`.
* **Qué conservé:**
  * Toda la configuración de padding y variables para asegurar los 44 px táctiles exigidos por la rúbrica.
  * La estructura del componente maestro `Button` y del organismo `Card / Action`.
* **Qué cambié / descarté:**
  * Se omitió la creación de variantes adicionales de botones terciarios o estados de carga por falta de tiempo para la entrega de esta fase, priorizando los estados `Default` y `Hover`.

---

## Entrada 4: Redacción de la memoria de entrega (ORBITA2.md)

* **Herramienta:** Gemini
* **Qué pedí (Prompt / Entrada):**
  * Analiza todo la informacion sobre el proyecto que tengo hecha y redacta la plantilla oficial de ORBITA2.md, indicando de forma honesta lo que está completado (variables, estilos, componentes maestros) y lo que queda pendiente (mockups responsive completos y prototipo).
* **Qué devolvió la IA:**
  * El borrador íntegro en Markdown adaptado a la rúbrica, justificando las decisiones con las personas (Hugo y Rafael) y el estado real de la lista de comprobación.
* **Qué conservé:**
  * La redacción íntegra de las justificaciones técnicas y la honestidad en los campos no terminados de la checklist para evitar discrepancias con la corrección del profesor.
* **Qué cambié / descarté:**
  * Se sustituyeron los enlaces genéricos por los marcadores correspondientes para pegar las URLs reales del repositorio y del archivo de Figma, ademas de retocar unas cuantas cosas que sobraban. 


---

# Órbita 3

## Entrada 1: Pasar las variables de Figma a tokens CSS y comprobar contrastes

* **Herramienta:** Gemini 
* **Qué pedí (Prompt / Entrada):**
  * Le pasé las capturas de mis variables de Figma (colores en modo claro y oscuro, tamaños de texto, interlineados, espaciados y radios) y le pedí ayuda para pasarlas a custom properties en Sass usando `light-dark()` y unidades en `rem`.
* **Qué devolvió la IA:**
  * El archivo `scss/settings/_custom-properties.scss` con los primitivos y semánticos usando los mismos nombres de Figma y los `line-height` convertidos a valores sin unidad.
  * Avisó de tres parejas que quedaban justas de contraste (`gold-600` y `green-500` en claro, y `purple-500` en oscuro).
* **Qué conservé:**
  * La estructura de dos niveles (primitivos y semánticos) con `light-dark()` y los ajustes de contraste en `gold-700`, `green-700` y `purple-500`.
* **Qué cambié / descarté:**
  * Preferí dejar los colores en hexadecimal como en mi Figma en vez de pasarlos a `oklch()`.

---

## Entrada 2: Estructura de carpetas ITCSS, Sass y configuración de cabecera

* **Herramienta:** Gemini 
* **Qué pedí (Prompt / Entrada):**
  * Cómo organizar el proyecto en carpetas ITCSS (`settings`, `tools`, `generic`, `elements`, `objects`, `components`, `utilities`) con Sass y BEM sin prefijos, y cómo hacer la cabecera con el logo a la izquierda, el título en el centro y el modo oscuro y Cuenta a la derecha.
* **Qué devolvió la IA:**
  * La configuración de `package.json` con Dart Sass, `scss/main.scss` con `@layer`, los objetos `.container`, `.stack`, `.cluster` y `.grid`, y una cabecera en CSS Grid de 3 columnas.
* **Qué conservé:**
  * Toda la arquitectura por capas, los objetos reutilizables y el desplegable de Cuenta hecho con `<details>` solo con la opción «Cerrar sesión».
* **Qué cambié / descarté:**
  * Quité el icono de Ajustes de la cabecera porque no entraba en el MVP, quité el `.container` de la cabecera para que el logo y el menú quedasen pegados a los bordes como en mis wireframes, y quité el título central en Login y Registro porque quedaba repetido.

---

## Entrada 3: Despliegue en GitHub Pages y cambio manual de modo oscuro

* **Herramienta:** Gemini 
* **Qué pedí (Prompt / Entrada):**
  * Pregunté qué ventajas y desventajas tiene publicar la web en GitHub Pages frente a Netlify o Vercel, y cómo hacer un script corto para que el botón de la luna de la cabecera cambie entre modo claro y oscuro aprovechando `light-dark()`.
* **Qué devolvió la IA:**
  * Una comparativa entre GitHub Pages y otras plataformas (explicando que para HTML y CSS estático GitHub Pages es lo más directo y que hay que subir `css/main.css` compilado), junto con un pequeño script (`js/theme.js`) que cambia el atributo `data-theme` en `<html>` y guarda la preferencia en `localStorage`.
* **Qué conservé:**
  * La decisión de publicar directamente en GitHub Pages desde la rama `main` y el archivo `js/theme.js` para alternar el tema y abrir el `<dialog>` de sin conexión sin usar `onclick` en el HTML.
* **Qué cambié / descarté:**
  * Descarté crear cuentas nuevas en Netlify o Vercel porque ahora mismo no hace falta backend ni compilación en la nube.

---

## Entrada 4: Revisión final y memoria de entrega (`ORBITA3.md`)

* **Herramienta:** Gemini 
* **Qué pedí (Prompt / Entrada):**
  * Comprobar que los HTML no tuvieran enlaces rotos, saltos de encabezados ni errores básicos, y ayudarme a redactar el resumen de `ORBITA3.md` siguiendo la plantilla de la asignatura.
* **Qué devolvió la IA:**
  * Detectó 3 `<section>` de barra de vida sin encabezado propio (corregidos con `<h3>`/`<h4>`) y un resumen de que poner en `ORBITA3.md`.
* **Qué conservé:**
  * Las correcciones semánticas en `partida.html` y `componentes.html`, y la idea de `ORBITA3.md`.
* **Qué cambié / descarté:**
  * La manera de expresar ciertas cosas en `ORBITA3.md`.
