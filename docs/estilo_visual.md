# Estilo visual

## Identidad institucional: qué usar y qué no

- No se encontró un manual web público del INAH para sitios de divulgación. El marco vigente es la *Guía de Identidad Gráfica del Gobierno de México 2024-2030* (copia en https://incmnsz.mx/2024/Guia-de-Identidad-GobMX-2024-2030.pdf), con dos colores institucionales: dorado `#E6D194` (Pantone 7402 C) y guinda `#611232` (Pantone 7421 C).
- **Es un proyecto personal**: no usar logotipos, escudos ni la marca del INAH o del Gobierno de México. Darían a entender que el sitio es oficial. Se toma el dorado institucional solo como referencia de tono para el papel, y el crédito a INAH, INEHRM, etc. va únicamente en las fuentes.
- Si en el futuro el proyecto se vuelve institucional (INEGI/INAH), aplicar su manual y las *Reglas del MCEO*.

## Fondo "papel viejo"

- Color base `#F2E6C9`, con viñeteado hacia `#E3CFA0` en los bordes.
- Textura: un PNG de papel con ruido sutil (≤ 60 KB, `background-repeat`) o un filtro SVG `feTurbulence` generado en CSS, sin imagen. Opacidad baja para no competir con el mapa.
- Manchas o dobleces solo en portada y separadores de acto, no detrás del texto largo.
- El mapa base usa la misma gama: tierra `#EADBB4`, relieve sombreado en sepia, agua `#B9C4B0` apagado y calles en `#C9B48A`.
- Fotos de época en sepia y con borde tipo "foto pegada" (sombra suave y una rotación leve, de ±1°).

## Paleta

| Uso | Color | Hex |
|---|---|---|
| Papel | marfil amarillento | `#F2E6C9` |
| Papel sombra | ocre claro | `#E3CFA0` |
| Acento cálido | ocre | `#B8862F` |
| Sepia (líneas secundarias, fechas) | café medio | `#7A5A33` |
| Tinta (texto) | café muy oscuro | `#3B2A1A` |
| **Constitucionalistas – División del Norte (Villa, Ángeles, Urbina)** | verde olivo | `#4F7A3A` |
| **Constitucionalistas – 1.ª División del Centro y fuerzas de Durango (Natera, Arrieta; leales a Carranza)** | violeta añil | `#5E4E96` |
| **Federales (Huerta: Medina Barrón, Olea, Argumedo)** | rojo óxido oscuro | `#7A2620` |
| Civiles, hospitales, Cruz Blanca | gris azulado | `#5F6F7A` |

Notas:
- Villa y Natera **eran ambos constitucionalistas**. El verde contra el violeta separa a la División del Norte de las fuerzas leales a Carranza, que es justo la tensión del relato. El enemigo común, los federales, va en rojo óxido.
- Se usa violeta añil en lugar de morado puro porque contrasta mejor con el verde y con el papel, y se distingue del rojo en daltonismo (deutan/protan).
- El verde y el rojo tienen luminosidad distinta (≈ 47 vs ≈ 25 L\*), pero siempre hay que reforzarlos con forma: líneas continuas para la División del Norte, discontinuas para Natera y Durango, y punteadas o tramadas para los federales. Validar con un simulador de daltonismo antes de publicar.
- Cuando un cerro cambia de manos, el polígono pasa del rojo óxido al color del bando que lo tomó, con la hora en la etiqueta.

## Tipografía

- Títulos: serif de época (p. ej. *Old Standard TT* o *Playfair Display*), con aire de imprenta de 1914.
- Texto: serif legible en pantalla (*Source Serif 4* o *EB Garamond*), 18 px en escritorio y 17 px en móvil.
- Etiquetas de mapa e interfaz: sans (*Source Sans 3*), en versalitas para nombres de cerros.
- Todas libres (Google Fonts / OFL), alojadas en el propio repositorio.
