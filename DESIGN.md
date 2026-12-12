# Guía de diseño y animaciones: BritCham El Salvador

## Objetivo

Modernizar el sitio actual **sin perder el tono profesional** de una cámara de comercio. Debe sentirse actual, creativo y fluido, sin parecer un sitio de agencia o un experimento.

Ante la duda: que el efecto ayude a leer el contenido, no que compita con él.

## Principios

1. **Contenido real.** Textos copiados del sitio actual y fotos propias de la cámara. No se inventa nada.
2. **Fluido.** El scroll nunca se traba ni se secuestra.
3. **Un solo ritmo.** Todo entra con la misma velocidad y la misma curva.
4. **Se entiende de un vistazo.** Cada sección tiene título y un solo propósito, sin contenido repetido.
5. **Para todos.** Funciona en cualquier pantalla y respeta "reducir movimiento".

## Identidad visual

| Elemento | Valor |
|---|---|
| Azul | `#1B154A` |
| Rojo (acento) | `#B11F2D` |
| Fondo claro | `#F7F9FC` |
| Tipografía | Montserrat |
| Esquinas | Muy redondeadas en tarjetas (`rounded-3xl`), casi rectas en botones |
| Guiño británico | Franjas diagonales roja y blanca, inspiradas en la Union Jack |

- Las secciones alternan fondos (azul, claro, blanco) para separarse sin líneas.
- Títulos grandes y en negrita, con bastante aire alrededor.
- El rojo se reserva para acciones y detalles.

## Portada

- Ocupa toda la pantalla bajo el menú, en cualquier dispositivo.
- En escritorio: **texto a un lado** y carrusel de fotos al otro, con corte diagonal y franjas. En móvil: texto arriba y foto abajo.
- Solo título y descripción, **sin botones**.
- Fotos de personas y eventos de la cámara, sin texto encima.

## Animaciones

### Entradas

| Efecto | Dónde |
|---|---|
| Título que aparece palabra por palabra | Títulos de sección |
| Elementos que suben suavemente, uno tras otro | Tarjetas y listas |
| Barrido, zoom y franjas al cargar | Portada |

Valores comunes: **0,9 s**, curva `power3.out`, desplazamiento de 24 px. Se cambian en un solo lugar: `src/lib/gsap.ts`.

### Ligadas al scroll

| Efecto | Dónde |
|---|---|
| Scroll suave (rueda y trackpad) | Todo el sitio |
| Barra roja de progreso | Bajo el menú |
| El texto se eleva y se desvanece | Portada, en escritorio |
| La foto se mueve con profundidad | Portada, guía y contacto |
| El bloque azul crece hasta llenar el ancho | Comités |

### Al pasar el cursor

| Efecto | Dónde |
|---|---|
| Paneles que se expanden | Comités, en escritorio |
| Inclinación 3D | Eventos |
| Zoom suave de la foto | Tarjetas |
| El icono se inclina y crece | Beneficios |

## Lo que descartamos

| Descartado | Por qué |
|---|---|
| Cinta de palabras en movimiento | No gustó |
| Sección que se fija y avanza en horizontal | Cortaba la fluidez |
| Texto sobre la foto de encabezado (portada o internas) | No gustó; tapaba las caras |
| Botones en la portada | No se quieren |
| Tarjetas sueltas sin título | No se entendía qué eran |
| Tarjetas apiladas en beneficios | No gustó |

## Cómo aplicarlo en las demás páginas

1. Encabezado con título animado y una foto real; no necesita ocupar toda la pantalla.
2. Secciones cortas, alternando fondos.
3. Reutilizar los componentes de `src/components/animation/`.
4. Máximo **un efecto protagonista por página**; el resto, entradas suaves.
5. Revisar en móvil y escritorio antes de darla por lista.

## Membresía

- Orden: encabezado, **precios primero**, beneficios y contacto.
- Beneficios como **menú y panel**: títulos en fila arriba; debajo, foto y texto a la misma altura. El menú lateral se veía desigual. No gustaron las filas largas ni los plegables.
- Encabezado bajo y **partido como la portada**: título sobre azul y foto con corte diagonal y franjas. No gustó la foto a todo lo ancho con el título encima.

## Técnico

- **Herramientas:** GSAP (`useGSAP`, ScrollTrigger, SplitText) y Lenis para el scroll suave.
- El texto existe en el HTML aunque no cargue JavaScript.
- Con "reducir movimiento" activado se desactivan las animaciones de scroll y de entrada, y el carrusel no avanza solo.

## Pendiente de definir

- Manual de marca y logo en SVG o alta resolución.
- Confirmación de la cámara sobre las fotos de portada y las personas que aparecen.
