# Identidad canónica Semilla · 2027-01-01

Regla madre: **cada cosa existe una sola vez.** Un logo, un retrato, una paleta, un archivo por elemento. Esta carpeta no guarda copias: `inventario.json` es un índice que apunta a la ruta real que usan las páginas.

## 1. Logos
Fuente única: `/assets/marca/` (`README.md`, `marca.css`, `iso-semilla.svg` y los PNG). No redibujar ni recolorear. El isotipo tiene sus dos colores propios, que no se tocan: rosa `#C97080` y verde `#7A8A42`.

## 2. Paleta (una sola, para todo)
| Color | Valor |
|---|---|
| Crema (fondo) | `#F2EDE4` |
| Blanco cálido (tarjetas) | `#FDFAF6` |
| Navy (títulos, texto fuerte) | `#1A2456` |
| Vino (acento, botones) | `#8B1E3F` · oscuro `#6E1631` |
| Rosa | `#E2767C` · suave `#F3D6D4` |
| Oliva | `#87863A` |
| Coral y rosa de tarjetas | `#E8604C` · `#F2A7A0` |
| Tinta / texto secundario / línea | `#2A2A2A` · `#5E5A52` · `#D9D0C2` |

Ya no hay variantes: Auditoría, la app, el hub, diagnóstico, curadores y las landings usan estos mismos valores (unificado el 01/01/2027; antes convivían el vino `#7A1F3A` y la paleta roja de Auditoría).

## 3. Tipografía
Playfair Display para títulos y bajadas en itálica. Inter para interfaz y cuerpo. Logo en Inter 800/400 según el manual.

## 4. Lenguaje visual
Collage editorial: grabado y foto vintage con grano, recortes de papel crema, formas planas coral / oliva / rosa, sombras cortas. Sin emojis, sin íconos genéricos, sin logos generados. La referencia de composición es `/formacion.html`.

## 5. Elementos (dónde está cada uno)
- **Stickers**: `/assets/collage/s-*.webp` (diez) y `/assets/collage/hero-stickers.webp`.
- **Imagen canónica de Agus (desde el 01/01/2027, decisión de Agus): los once gestos de `gestos/`** (ver «Gestos de Agus» más abajo). Pelado, anteojos de marco transparente, barba canosa, camisa verde oliva sobre remera blanca. Toda pieza nueva que lleve a Agus usa uno de esos once; el de frente y neutro es `gestos/agus-serio.webp`.
- **Retrato anterior** (camisa blanca abierta, remera azul marino): `retratos/agus.webp` y `retratos/agus.png`. Ya no es el canónico. Sigue en las páginas donde está publicado hasta que se reemplace; no usarlo en piezas nuevas.
- **Collage con Agus**: `composiciones/agus-collage-2027.webp` (1672 × 941).
- **Recortes del retrato para usos puntuales** (salen de los dos anteriores; no crear otros sin necesidad): `/assets/agus-auditoria-hero.webp` y `-m.webp` (portada de Auditoría), `/assets/og-auditoria-2027.jpg` (miniatura al compartir), `/assets/collage/agus.webp` (cuadrado), `/assets/agus-avatar.webp` (cabeza sin fondo), `/assets/formacion-hero.webp` (placas), `/assets/tienda/home-hero.webp` y `dash-hero.webp`.
- **Home, Setup, tramas, semillitas**: en `/assets/`, listados en `inventario.json`.

## 6. Qué se retiró (no volver a usar)
Retratos anteriores (pelo y camisa a cuadros, mano en el mentón), los recortes generados de prueba (`busto`, `ojo`, `megafono`, `f-*`, etc.), la maqueta de laptops y las copias duplicadas de esta carpeta. Están en el historial de Git si hicieran falta.

## 7. Para Claude y otros agentes
1. Leer esto y el manual de logos antes de diseñar.
2. Usar las rutas del inventario; si un elemento falta, pedirlo, no inventarlo.
3. No duplicar archivos: si una pieza necesita un recorte nuevo, se suma una vez, se anota acá y en el inventario.
4. Un cambio de color o de retrato se hace en la fuente y se verifica en las páginas.

## Gestos de Agus (2027-01-01)
Carpeta: `gestos/` (once stickers, WebP con fondo transparente, 1122 × 1402, con borde blanco de sticker). Los subió Agus y el 01/01/2027 los dejó como **la imagen canónica de Agus**: son los únicos permitidos en piezas nuevas; no generar, recortar ni reconstruir otros. Ropa: camisa verde oliva sobre remera blanca.

Reglas de uso: máximo 2 piezas con la imagen de Agus cada 9 publicaciones (en los reels ya aparece él), y el gesto se elige por lo que dice la pieza.

| Archivo | Gesto | Cuándo va |
|---|---|---|
| `gestos/agus-serio.webp` | Serio, de frente, neutro | Presentaciones, temas serios, "hablemos en serio" |
| `gestos/agus-risa.webp` | Riendo con la mano en el mentón | Humor, anécdotas, buenas noticias |
| `gestos/agus-ok.webp` | Sonrisa tranquila y OK con la mano | Cierres, "así sí", aprobaciones |
| `gestos/agus-sorpresa.webp` | Sorprendido, ojos bien abiertos, OK con la mano | Datos que llaman la atención, novedades |
| `gestos/agus-rock.webp` | Guiño y cuernitos | Música, shows, lanzamientos |
| `gestos/agus-gracias.webp` | Ojos cerrados y mano en el pecho | Agradecimientos, comunidad |
| `gestos/agus-ojo.webp` | Ceja levantada y dedo índice arriba | Consejos, "ojo con esto", bajar línea |
| `gestos/agus-pensativo.webp` | Mirada hacia abajo, serio | Errores comunes, cosas para repensar |
| `gestos/agus-festejo.webp` | Gritando de alegría con el puño cerrado | Logros, números, resultados |
| `gestos/agus-ternura.webp` | Ojos cerrados, sonrisa y hombros encogidos | Orgullo, cariño, "qué lindo" |
| `gestos/agus-taza.webp` | Media sonrisa con una taza | Posteos relajados, charlas, clases en vivo |
