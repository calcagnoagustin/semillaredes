# MARCA SEMILLA — fuente única de logos (16/12/2026, decisión de Agus)

Esta carpeta es **la** fuente de los logos de Semilla Redes y Semilla IA. Todo proyecto, página, reporte,
placa o contenido saca el logo de acá (o de su copia pública en `https://semillaredes.com/assets/marca/`).
No redibujar, no cambiar tipografías ni colores, no usar versiones viejas (isotipo dorado, Anton/Oswald).

## Qué es el logo
- **Isotipo a color**: `iso-semilla.svg` — rayos y puntos rosa `#C97080`, semilla verde `#7A8A42`. Es el del encabezado de semillaredes.com.
- **Tipografía del logo**: Inter. "SEMILLA" en Inter 800 con tracking .08em; "REDES" en Inter 400 con tracking .3em. Texto navy `#1A2456` (crema `#F2EDE4` sobre fondo oscuro).
- **Semilla IA** (la app, dominio semillaia.com): isotipo | "SEMILLA IA" (Inter 800, "IA" en rosa `#C97080`) y debajo "DE SEMILLA REDES" (Inter 600, tracking .42em). Mientras esté en prueba lleva la etiqueta **BETA + versión** (rosa en contorno + verde lleno).

## Archivos (PNG con fondo transparente, se regeneran con `gen.py`)
| Archivo | Uso |
|---|---|
| `iso-semilla.svg` | Isotipo solo (vector). Favicons, viñetas, sellos. |
| `semilla-redes-linea.png` / `-crema.png` | Semilla Redes en una línea (encabezados web). |
| `semilla-redes.png` / `-crema.png` | Semilla Redes apilado, 1280x424. Reportes, placas, documentos. |
| `semilla-ia.png` / `-crema.png` | Semilla IA sin etiqueta. |
| `semilla-ia-beta.png` | Semilla IA con BETA 2.2 (cambiar la versión en `gen.py`). |
| `semilla-ia-icono.png` | Ícono de la app (512). |
| `marca.css` | Los mismos logos armados con HTML/CSS (nítidos a cualquier tamaño). Ver ejemplo abajo. |

En la web del repo `semillaredes`, `assets/semilla-logo-horizontal.png` y `assets/semilla-logo-horizontal-crema.png`
(los que usan páginas, la app y `semilla_reportes`) son copia de `semilla-redes.png` y `semilla-redes-crema.png`.

## En una página web
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,600;0,800;1,800&display=swap">
<link rel="stylesheet" href="https://semillaredes.com/assets/marca/marca.css">
<a class="sm-logo" href="/"><img src="https://semillaredes.com/assets/marca/iso-semilla.svg" alt=""><span><b>SEMILLA</b> <small>REDES</small></span></a>
<a class="sm-logo ia" href="/"><img src="https://semillaredes.com/assets/marca/iso-semilla.svg" alt=""><span><b>SEMILLA <i>IA</i></b><small>DE SEMILLA REDES</small></span><em><u>BETA</u><s>2.2</s></em></a>
```
Tamaño: cambiar `font-size` del `.sm-logo` (todo escala con eso). Fondo oscuro: sumar la clase `cr`.

## Reglas
1. Siempre el isotipo a color. Nunca en dorado/oliva liso ni en un solo color, salvo sellos muy chicos (semillita).
2. Aire alrededor: al menos el ancho de un punto del isotipo.
3. No deformar ni cambiar el orden. El texto va siempre a la derecha del isotipo.
4. Para cambiar algo: editar `gen.py` / `marca.css`, correr `gen.py` y después `./publicar.sh`.

## Música de la marca (01/01/2027, decisión de Agus)
- `musica/semillaredes-tema.mp3` — **el tema de Semilla Redes** (17 s, compuesto por Agus; sin problemas de derechos). Es la música de **todos los reels de Semilla**.
- En la VM está copiado en `~/musica_reels/semilla-redes/` (de ahí lo toma el editor de reels, que lo repite en bucle y lo baja cuando hay voz) y en `semilla_webs/datos/semilla-redes/branding/musica/`.
- No usar la biblioteca genérica (`~/musica_reels/_semilla/`) en reels de Semilla.
