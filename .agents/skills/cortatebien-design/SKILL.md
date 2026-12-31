---
name: cortatebien-design
description: "Usar al diseñar o cambiar cualquier pantalla de Cortate Bien (web, panel de administración o app): colores, tipografía, componentes, textos, estados, movimiento y accesibilidad de la marca."
---

# Diseño de Cortate Bien

Barbería de barrio, de noche y con luz azul. Oscuro, cálido en el trato, claro para reservar con una mano. La fuente de verdad es el repo de la web (`src/estilos.css` y esta skill); el panel y la app copian los mismos valores.

## Identidad

| Elemento | Uso |
|---|---|
| Azul noche `#111828` | Fondo. No hay tema claro |
| Azul eléctrico `#007fff` | Selección, bordes activos, íconos. En botones con texto blanco, `#006ee6` |
| Celeste `#69b5ff` | Enlaces, íconos y la palabra destacada |
| Menta → celeste | Sólo el título de la portada pública |
| Poppins | Toda la interfaz |
| Alegreya itálica o negra | Sólo **una palabra** por título, como el "Bien" del logo (`Titulo destacado`, `Marca`) |
| Rayas del poste (`rayas`) | Cargando, o lo que está pasando ahora. No es un adorno repetido |
| Troquel (`troquel`) | Sólo en el turno: es el ticket del cliente |
| Rombo | Pin del mapa y viñetas, sale del logo |

No usar: violeta o índigo, degradados en botones o tarjetas, vidrio esmerilado como decoración, emojis como íconos, sombras de color, texto en mayúsculas sostenidas ni etiquetas chiquitas arriba de los títulos.

## Jerarquía

- Una acción principal por bloque (`Boton`). Las demás: `borde`, `sutil` o `fantasma`.
- Superficies: `hondo` < `fondo` < `tarjeta` < `alta`. Una tarjeta no va dentro de otra; se separa con una línea.
- Texto: `texto` para leer, `suave` para acompañar, `tenue` sólo para datos secundarios de 14 px o más.
- Botones y chips, redondos (`rounded-full`). Tarjetas, `rounded-tarjeta`. Campos, `rounded-2xl`.

## Estados

El color siempre va con texto. La tabla está en `lib/turnos.ts`.

| Tono | Significa |
|---|---|
| Ámbar | Alguien tiene que hacer algo |
| Verde | Está firme |
| Azul | Terminó bien |
| Rojo | Se cayó o no vino |
| Gris | Ya no cuenta |

Toda lista resuelve cuatro casos: cargando (`Esqueleto` con la forma de lo que viene), vacía (`Vacio` con un paso siguiente), error (con reintento) y con datos.

## Textos

- Voseo argentino, frases cortas, verbos: "Pedir turno", "Avisame si se libera". Sin "¡Éxito!", "Ups" ni "por favor".
- El botón dice qué va a pasar; el aviso posterior, qué pasó: "Proponer hoy · 18:00" → "Le avisamos a Tomás".
- Antes de algo irreversible se dice la consecuencia, sobre todo con la seña.
- Fechas como se dicen: "Hoy · 16:00", "Vie 8 de enero". Plata: "$ 12.500".
- El humor de barrio va en los momentos vacíos ("Buen momento para un mate"), nunca en errores ni en plata.

## Movimiento

Corto y con motivo: entrada de 220 ms y el poste girando. Se apaga con `prefers-reduced-motion`.

## Accesibilidad

- Contraste AA: 4,5:1 en texto. El blanco sobre `#007fff` no llega: usar `accion`.
- Objetivos táctiles de 44 px o más y foco visible celeste.
- Íconos solos con `aria-label`; íconos junto a texto con `aria-hidden`.
- Diálogos desde abajo en el celular y centrados en escritorio.

## Rechazar cuando

- [ ] Hay más de una palabra destacada en el título, o Alegreya fuera de un título.
- [ ] El estado se entiende sólo por el color.
- [ ] Aparece un color que no está en los tokens.
- [ ] Hay dos botones principales compitiendo.
- [ ] El texto podría ser de cualquier otra aplicación.
- [ ] Se corta o desborda a 360 px o con la letra del sistema al 130 %.
