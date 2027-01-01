# Identidad canónica Semilla · 2027-01-01

## Jerarquía de fuentes
1. Logos: ../README.md, ../marca.css y archivos originales de ../. No redibujar ni cambiar colores o tipografía del isotipo.
2. Lenguaje visual principal: /formacion.html (versión 2027 en main), /index.html y /setup.html. Formación tiene prioridad para nuevas piezas de collage.
3. Auditoría: /auditoria-agus/index.html, variante editorial específica; /auditoria-con-agus/ redirige allí y /auditoria.html redirige a SemillaIA. No confundir.
4. Recursos de clientes y piezas antiguas no son referencia canónica general.

## Paleta de interfaz (Formación, Home, Setup)
Crema #F2EDE4, navy #1A2456, vino #8B1E3F (oscuro #6E1631), rosa #E2767C, rosa suave #F3D6D4, oliva #87863A, tinta #2A2A2A, texto secundario #5E5A52, línea #D9D0C2, blanco cálido #FDFAF6 o #FBF8F2. Tarjetas Formación: coral #E8604C y rosa #F2A7A0.
El isotipo tiene su propia paleta inalterable: #C97080 y #7A8A42; tipografía navy #1A2456 o crema #F2EDE4. No sustituir por los colores de interfaz.
Auditoría usa #F8F0E2, #FBF6EC, #16215A, #D8434F, #BF3440, #7B7C2E; variante específica, no paleta general.
Herramientas SemillaIA, hub, diagnóstico, curadores y algunas landings anteriores usan vino #7A1F3A, rosa #C97080, oliva #7A8A42. Mantener como variantes existentes, no prioridad sobre Formación.
Tipografía: Playfair Display para títulos y bajadas itálicas, Inter para UI/cuerpo. Logo Inter 800/400, según manual.

## Composición
Formación: wrap 1100 px, padding lateral 20 (16 mobile), hero crema con grid .86fr/1.14fr, padding 46/54, H1 62px peso 900, interlínea .98, navy y año vino. Mobile <=760: una columna, H1 40px, arte debajo, CTA ancho completo. Bajada Playfair italic 700 27px, mancha rosa suave. Etiqueta IA navy, crema, Playfair italic 700 24px, radio 14, rotación -1.6deg. Botones Inter 700 15px, padding 14x24, radio 999. Tarjetas por audiencia 4 columnas (2 móvil), gap 14/10, radio 18, alto mínimo 190/168, sombra 3px 4px 0 rgba(26,36,86,.16); sticker superior derecho 96/78px, texto inferior. Títulos tarjetas Playfair 900 24/21px.
Estética: collage editorial, grabado/foto vintage con grano, recortes de papel crema, formas planas coral/oliva/rosa, sombras cortas; no emojis, iconos genéricos, logos generados, texturas invasivas. Usar los archivos existentes antes de producir arte nuevo. El ojo cubista es preferencia solicitada, no sustituir un original sin verificar.
## Biblioteca
stickers = recortes individuales publicados en Formación; recortes = originales de collage existentes (verificar transparencia y contenido antes de reutilizar); composiciones = piezas agrupadas, no tratarlas como stickers individuales; home, setup, auditoria = recursos de esas páginas; retratos = exclusivamente el retrato canónico aprobado por Agus (véase regla obligatoria abajo); tramas-raiz = sistema gráfico complementario anterior; marca-menor = pequeños sellos existentes; referencias = piezas de contexto, no plantillas universales. Las copias preservan bytes originales y no alteran rutas publicadas. Inventario.json documenta fuente y SHA.
## Auditoría de alcance
Código revisado: Formación, Home, Setup, Auditoría con Agus y redirecciones, formación CM, landing, diagnóstico, hub, curadores, charla, redes con raíz, campaña, playbook, las cuatro landings SEO de servicios, semillaIA y semillaredes/index. Se revisaron CSS y referencias de assets, no una comparación visual exhaustiva de cada página desplegada. YouTube: canal enlazado https://www.youtube.com/@semillaredes; falta auditar banner y miniaturas reales. Los adjuntos nuevos necesitan incorporación y verificación separada. No cambiar páginas activas ni eliminar archivos.
## Para Claude y otros agentes
Leer primero este documento y el manual de logos. Usar las rutas exactas del inventario. No recrear el logo ni buscar sustitutos arbitrarios. Para nuevos diseños usar Formación como referencia prioritaria, respetar las variantes y solicitar revisión si falta un recurso.

## Regla obligatoria de retrato (2027-01-01)
El único retrato permitido de Agus es el aprobado por él: pelado, anteojos transparentes, camisa blanca abierta, remera azul marino, barba y bigote, recorte con borde crema y fondo transparente. No usar ninguna otra foto, versión anterior ni retrato reconstruido.

- Recorte canónico: `retratos/agus.webp` (y el original `retratos/agus.png`, 1122 × 1402 px). Cargado el 01/01/2027; los SHA están en `inventario.json`.
- Composición canónica con Agus (collage ancho, 1672 × 941): `composiciones/agus-collage-2027.webp`. De ahí salen los recortes con fondo de collage.
- Derivados ya publicados con el retrato canónico (mismas rutas de siempre, así ninguna página muestra otro Agus): `/assets/agus-auditoria-hero.webp`, `/assets/agus-auditoria-m.webp`, `/assets/og-auditoria-2027.jpg` (miniatura de Auditoría al compartir), `/assets/collage/agus.webp` (Formación), `/assets/agus-charla.*`, `/assets/agus-avatar.*`, `/assets/agus-hero.*`, `/assets/agus-2026.png`, `/assets/agus-2026-b.png`, `/Agus.png`, `/assets/tienda/agus-cuadrada.jpg`.
- Para una pieza nueva: partir siempre de `retratos/agus.webp` o de la composición; no recortar de piezas viejas.
