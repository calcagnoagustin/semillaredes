#!/usr/bin/env python3
# 11/12/2026 (Agus): páginas SEO para "publicidad / estrategia / community manager / redes para artistas".
# Genera /<slug>/index.html en la raíz de semillaredes.com. Correr: python3 _seo/build.py
import json, os, html
R = '/home/opc/repos/semillaredes'
BASE = 'https://semillaredes.com'
WA = 'https://wa.me/5492665242011?text='
IG = 'https://www.instagram.com/semillaredes'
E = html.escape

PAGS = {
 'publicidad-para-artistas': {
  'kw': 'Publicidad para artistas',
  'title': 'Publicidad para artistas y músicos en Instagram, Meta y YouTube | Semilla Redes',
  'desc': 'Publicidad para artistas, músicos y proyectos culturales: campañas en Instagram (Meta Ads), YouTube y Spotify para vender entradas, obras y discos. Método Semilla, más de 150 artistas.',
  'h1': 'Publicidad para artistas',
  'lead': 'Campañas en Instagram, YouTube y Spotify pensadas para músicos, artistas visuales y proyectos culturales. No boosteamos posteos: armamos pauta con objetivo, público y medición, para que cada peso vuelva en entradas, obras vendidas, oyentes o seguidores reales.',
  'wa': 'Hola Agus, quiero hacer publicidad para mi proyecto artístico',
  'secciones': [
   ('Qué es la publicidad para artistas (y qué no es)', [
    'Hacer publicidad para artistas no es apretar "Promocionar" en un posteo. Es decidir qué querés lograr (vender entradas para una fecha, vender obra, sumar oyentes a un lanzamiento, conseguir seguidores que después compren), a quién se lo vas a mostrar y cómo vas a medir si funcionó.',
    'En Semilla Redes trabajamos la pauta como una herramienta dentro de un método completo: primero ordenamos qué vendés y a quién, después elegimos el contenido que mejor funciona como anuncio, y recién ahí ponemos presupuesto. Así la publicidad deja de ser un gasto y pasa a ser una inversión que podés seguir semana a semana.'
   ]),
   ('Dónde hacemos publicidad', [
    '<b>Instagram (Meta Ads).</b> Es donde está la comunidad de la mayoría de los artistas. Campañas de seguidores, de mensajes por WhatsApp, de tráfico a tu web y de ventas con píxel conectado a la ticketera o a la tienda.',
    '<b>YouTube Ads.</b> Para que tus videos y lanzamientos lleguen a gente que escucha música parecida a la tuya, con segmentación por intereses y por canales afines.',
    '<b>Spotify y lanzamientos.</b> Campañas que llevan oyentes nuevos a tus canciones y páginas de lanzamiento con todas las plataformas.',
    'Trabajamos con artistas de Argentina, el resto de Latinoamérica, España y Estados Unidos, en pesos o en dólares.'
   ]),
   ('Cómo armamos una campaña', [
    '<b>1. Objetivo y número.</b> Definimos qué es "que funcione": cuántas entradas, cuántas ventas, cuánto querés pagar por cada seguidor o cada contacto.',
    '<b>2. Público.</b> Armamos públicos propios (gente que ya interactuó con vos, que visitó tu web, que compró) y públicos nuevos por intereses, ciudades y artistas parecidos.',
    '<b>3. Contenido.</b> Elegimos o recortamos el material que mejor funciona como anuncio: reels hablando a cámara, fragmentos de shows, obra en contexto.',
    '<b>4. Medición.</b> Píxel de Meta, ventas conectadas y un reporte semanal en la app de Semilla con lo que pasó y qué conviene cambiar.'
   ]),
  ],
  'faq': [
   ('¿Cuánto hay que invertir en publicidad para artistas?', 'Depende del objetivo. Una campaña de seguidores en una ciudad puede arrancar con 2 o 3 dólares por día; una venta de entradas necesita más, según el tamaño de la sala y el tiempo que falte. En la auditoría definimos un presupuesto realista para tu caso.'),
   ('¿Sirve boostear publicaciones de Instagram?', 'Sirve poco. El botón "Promocionar" optimiza para interacciones y te deja casi sin control del público. Una campaña hecha desde el administrador de anuncios, con objetivo, público y píxel, rinde mucho más con el mismo dinero.'),
   ('¿Hacen publicidad para vender entradas de shows?', 'Sí. Conectamos el píxel de Meta a la ticketera para medir cada venta, armamos públicos por ciudad y por artistas afines y ajustamos la campaña a medida que se acerca la fecha.'),
   ('¿Trabajan con artistas visuales, escritores y proyectos culturales?', 'Sí. Hacemos publicidad para músicos, artistas plásticos, fotógrafas, escritores, teatros, museos, sellos y ONGs. El método es el mismo: objetivo claro, público correcto y medición.'),
   ('¿Cómo empiezo?', 'Con una Auditoría con Agus: una hora por videollamada donde revisamos tu proyecto, tus redes y tu publicidad, y te llevás un plan concreto. Después podés seguir solo o con uno de nuestros planes mensuales.'),
  ],
 },
 'estrategia-para-artistas': {
  'kw': 'Estrategia para artistas',
  'title': 'Estrategia para artistas: modelo de negocio, comunicación y publicidad | Semilla Redes',
  'desc': 'Estrategia digital para artistas y músicos con el Método Semilla: qué vendés, a quién y cómo, con comunicación, redes y publicidad que se miden. Auditoría 1:1 con Agus Calcagno.',
  'h1': 'Estrategia para artistas',
  'lead': 'Antes de pensar en reels o en estética, una buena estrategia para artistas responde tres preguntas: qué vendés, a quién y por qué alguien pagaría por eso. Con el Método Semilla ordenamos tu proyecto para que el arte se convierta en un ingreso sostenible.',
  'wa': 'Hola Agus, quiero armar la estrategia de mi proyecto artístico',
  'secciones': [
   ('El árbol ya está en la semilla', [
    'Cada proyecto artístico ya tiene adentro todo lo que necesita para crecer: una obra, una voz, un público posible. La estrategia es ordenar ese potencial: definir productos, objetivos y fuentes de ingreso, y después contarlo y difundirlo con criterio.',
    'Desde el año 2000 Agus Calcagno acompaña a músicos, artistas y proyectos culturales a desarrollarse en digital. De ese trabajo salió el Método Semilla, que hoy usan más de 150 artistas.'
   ]),
   ('Los tres pilares del Método Semilla', [
    '<b>1. Modelo de negocio.</b> Qué vendés (shows, obra, clases, discos, merch, encargos), cuánto cuesta conseguir un cliente y cuánto vale a lo largo del tiempo. Sin esto, cualquier acción en redes es a ciegas.',
    '<b>2. Comunicación.</b> Identidad, relato, tono y contenidos. Qué mostrás, cada cuánto y para qué: que tu comunidad entienda qué hacés y cómo puede ser parte.',
    '<b>3. Publicidad.</b> Meta Ads, YouTube y Spotify con objetivos claros y medición. La pauta acelera lo que ya funciona; no reemplaza la estrategia.'
   ]),
   ('Qué incluye trabajar la estrategia con Semilla', [
    'Una auditoría inicial de tu proyecto, tus redes y tus números. Un plan de acción con prioridades y fechas. Páginas de venta y lanzamiento en tu propio dominio. Campañas medidas con píxel. Y un reporte semanal en la app de Semilla para saber siempre qué está pasando y qué hacer después.',
    'Podés trabajarla en sesiones puntuales, en un acompañamiento mensual o con el Setup, donde armamos toda tu infraestructura digital de cero.'
   ]),
  ],
  'faq': [
   ('¿Qué es una estrategia digital para artistas?', 'Es el plan que une lo que hacés como artista con cómo lo vendés: qué productos ofrecés, a qué público, con qué mensajes, en qué canales y con qué inversión en publicidad, medido con números concretos.'),
   ('¿Por dónde empiezo si mi proyecto está desordenado?', 'Por el modelo de negocio: listar qué vendés hoy y qué podrías vender. Con eso claro, la comunicación y la publicidad tienen un objetivo. La Auditoría con Agus es justamente para ordenar ese primer paso.'),
   ('¿Sirve para músicos y también para artistas visuales?', 'Sí. Trabajamos con bandas, solistas, artistas plásticos, fotógrafas, escritores, docentes de arte, teatros y proyectos culturales. Cambian los productos, no el método.'),
   ('¿Cuánto tiempo lleva ver resultados?', 'Los primeros cambios se notan en semanas (orden, contenidos, primeras campañas). El crecimiento sostenido de ingresos se construye en 3 a 6 meses de trabajo constante.'),
   ('¿Trabajan a distancia?', 'Sí. Todo el trabajo es online, por videollamada y con la app de Semilla. Acompañamos artistas de Argentina, Latinoamérica, España y Estados Unidos.'),
  ],
 },
 'community-manager-para-artistas': {
  'kw': 'Community manager para artistas',
  'title': 'Community manager para artistas y músicos | Semilla Redes',
  'desc': 'Community manager para artistas que entiende de lanzamientos, muestras y shows: estrategia, contenidos, publicidad y reportes para tus redes. Equipo de Semilla Redes, más de 150 artistas.',
  'h1': 'Community manager para artistas',
  'lead': 'Un community manager para artistas no es alguien que sube posteos. Es alguien que entiende los tiempos de un lanzamiento, una muestra o una gira, construye comunidad alrededor de tu obra y conecta esa comunidad con lo que vendés.',
  'wa': 'Hola Agus, busco un community manager para mi proyecto artístico',
  'secciones': [
   ('Qué hace un community manager para artistas en Semilla', [
    '<b>Estrategia y calendario.</b> Planificamos los contenidos alrededor de tus hitos: lanzamientos, fechas, muestras, convocatorias, preventas.',
    '<b>Contenidos.</b> Recortamos tus videos en clips (narrativos y sensitivos), diseñamos placas con tu identidad y escribimos los textos con tu voz.',
    '<b>Comunidad.</b> Respuestas, mensajes, colaboraciones y el pase de seguidores a contactos: lista de WhatsApp, mail o web propia.',
    '<b>Publicidad y medición.</b> Lo que mejor funciona orgánico lo potenciamos con pauta, y todo se mide en un reporte semanal.'
   ]),
   ('Por qué no un CM genérico', [
    'Un community manager genérico mide likes. A un artista le importa otra cosa: entradas vendidas, obra vendida, oyentes, alumnos, contrataciones. Nuestro equipo trabaja con el Método Semilla, que arranca por el modelo de negocio, así que cada contenido tiene un para qué.',
    'Además trabajás con tu propia app: ahí ves el reporte de la semana, tus métricas de Instagram, Spotify y YouTube, tus próximas fechas y tu web, que podés editar vos mismo.'
   ]),
   ('Para quién es', [
    'Para músicos que lanzan disco o salen de gira, artistas visuales con muestras o venta de obra, fotógrafas, escritores, docentes de arte, teatros y espacios culturales que necesitan que sus redes trabajen para el proyecto y no al revés.'
   ]),
  ],
  'faq': [
   ('¿Cuánto cuesta un community manager para artistas?', 'En Semilla los planes mensuales van de $30.000 a $350.000 ARS por mes (USD 22 a 230), según si necesitás solo la app y tu web, cambios en la pauta, reuniones mensuales o el Setup completo con contenido hecho por el equipo. Todos se ven en semillaredes.com/planes.'),
   ('¿El community manager también hace publicidad?', 'Sí. En Semilla comunidad y publicidad van juntas: el contenido que mejor funciona se convierte en anuncio, y la pauta se mide con píxel y reportes.'),
   ('¿Tengo que darles mi contraseña de Instagram?', 'No. Trabajamos con accesos de socio desde el Business Manager de Meta, que podés quitar cuando quieras.'),
   ('¿Puedo seguir publicando yo?', 'Claro. Muchos artistas publican ellos mismos y nos usan para la estrategia, los clips, la publicidad y el reporte semanal. Lo armamos a tu medida.'),
   ('¿Cómo arranco?', 'Con una Auditoría con Agus: en una hora revisamos tus redes y te decimos qué hacer, aunque después no trabajes con nosotros.'),
  ],
 },
 'redes-para-artistas': {
  'kw': 'Redes para artistas',
  'title': 'Redes para artistas: cómo crecer en Instagram, YouTube y Spotify | Semilla Redes',
  'desc': 'Redes sociales para artistas y músicos: qué redes usar, qué publicar y cómo convertir seguidores en público que compra. Estrategia, contenido y publicidad con el Método Semilla.',
  'h1': 'Redes para artistas',
  'lead': 'Las redes para artistas sirven cuando están conectadas con lo que hacés y lo que vendés. En Semilla Redes te ayudamos a elegir dónde estar, qué mostrar y cómo pasar de seguidores a público: gente que va a tus shows, compra tu obra y escucha tus canciones.',
  'wa': 'Hola Agus, quiero ordenar las redes de mi proyecto artístico',
  'secciones': [
   ('Qué redes conviene usar como artista', [
    '<b>Instagram</b> es la vidriera principal para casi todos los proyectos: obra, shows, detrás de escena y venta directa por mensaje.',
    '<b>YouTube</b> es el archivo de largo plazo: videoclips, shows completos, clases y contenidos que se siguen encontrando años después.',
    '<b>Spotify</b> (para música) es donde se mide si tu público escucha: oyentes, seguidores y playlists.',
    '<b>Tu web propia</b> no es una red, pero es la única que es tuya: ahí juntás contactos, vendés y medís con el píxel. Todos nuestros planes incluyen tu web en tu propio dominio.'
   ]),
   ('Qué publicar para crecer de verdad', [
    'Trabajamos con dos tipos de contenido. Los <b>sensitivos</b>: cortos, disruptivos, que frenan el scroll y suman gente nueva. Y los <b>narrativos</b>: los que cuentan quién sos, el estribillo, la obra en contexto, y hacen que esa gente se quede.',
    'Sobre esa base armamos un calendario alrededor de tus hitos (lanzamientos, fechas, muestras) y potenciamos con publicidad lo que mejor funciona.'
   ]),
   ('Cómo medimos si tus redes funcionan', [
    'No por los likes. Medimos seguidores nuevos y de qué ciudades llegan, visitas al perfil, mensajes, clics a tu web, entradas y ventas. Todo eso lo ves cada semana en la app de Semilla, con recomendaciones concretas de qué hacer después.'
   ]),
  ],
  'faq': [
   ('¿Cuál es la mejor red social para un artista?', 'Para la mayoría, Instagram como vidriera y venta, YouTube como archivo y descubrimiento, y una web propia para juntar contactos y vender. Si sos músico, sumá Spotify. Lo importante es que estén conectadas entre sí.'),
   ('¿Cuántas veces por semana tengo que publicar?', 'Más importa la constancia que la cantidad: 3 publicaciones por semana sostenidas en el tiempo rinden más que 10 un mes y nada al siguiente. Lo ajustamos a tu ritmo de producción.'),
   ('¿Cómo consigo seguidores reales para mi proyecto?', 'Con contenido sensitivo que atraiga gente nueva, contenido narrativo que la retenga y campañas de seguidores segmentadas por ciudad e intereses. En nuestros clientes medimos el costo por seguidor y de qué localidades llegan.'),
   ('¿Me arman las redes desde cero?', 'Sí. Con el Setup armamos toda tu infraestructura: perfil, contenidos, web en tu dominio, píxel de Meta, pasarela de pagos y primeras campañas.'),
   ('¿Cómo empiezo?', 'Reservá una Auditoría con Agus: una hora por videollamada para revisar tus redes y salir con un plan concreto.'),
  ],
 },
}

ICON = open(R + '/index.html').read().split('<link rel="icon"',1)[1].split('>',1)[0]
ICON = '<link rel="icon"' + ICON + '>'
CSS = '''
:root{--cream:#F2EDE4;--cream2:#EDE6DB;--navy:#1A2456;--wine:#8B1E3F;--wine2:#6E1631;--rose:#E2767C;--olive:#87863A;--text:#2A2A2A;--muted:#5E5A52;--line:#D9D0C2;--white:#FBF8F2}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--cream);color:var(--text);font-family:'Inter',system-ui,sans-serif;font-size:17px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:inherit}
.w{max-width:860px;margin:0 auto;padding:0 22px}
nav{border-bottom:1px solid var(--line);background:var(--white)}
nav .w{display:flex;justify-content:space-between;align-items:center;min-height:64px;gap:12px}
nav .marca{font-weight:800;letter-spacing:.16em;font-size:14px;color:var(--navy);text-decoration:none}
nav .marca small{font-weight:600;color:var(--wine)}
nav .ir{font-size:14px;font-weight:600;color:var(--wine);text-decoration:none}
.miga{font-size:13px;color:var(--muted);padding-top:22px}
.miga a{text-decoration:none;border-bottom:1px solid var(--line)}
header.h{padding:26px 0 46px}
.eti{font-size:12px;font-weight:700;letter-spacing:.24em;text-transform:uppercase;color:var(--wine)}
h1{font-family:'Playfair Display',Georgia,serif;font-weight:900;color:var(--navy);font-size:clamp(38px,7vw,62px);line-height:1.05;margin:12px 0 18px}
.lead{font-size:clamp(18px,2.2vw,20px);color:var(--text);max-width:720px}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 24px;border-radius:999px;font-weight:700;font-size:15.5px;text-decoration:none}
.btn.pri{background:var(--wine);color:#fff}.btn.pri:hover{background:var(--wine2)}
.btn.sec{border:2px solid var(--navy);color:var(--navy)}
section{padding:42px 0;border-top:1px solid var(--line)}
h2{font-family:'Playfair Display',Georgia,serif;font-weight:700;color:var(--navy);font-size:clamp(26px,4vw,34px);line-height:1.15;margin-bottom:16px}
section p{margin-top:12px;color:var(--text)}
section p b{color:var(--navy)}
.precios{display:grid;gap:12px;margin-top:18px}
.precio{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:18px 20px;display:flex;justify-content:space-between;align-items:baseline;gap:14px;text-decoration:none}
.precio b{color:var(--navy);font-size:17px}.precio span{color:var(--muted);font-size:14.5px;display:block}
.precio i{font-style:normal;font-weight:800;color:var(--wine);white-space:nowrap}
.precio div{min-width:0}
@media(max-width:560px){.precio{flex-direction:column;gap:6px}}
body{overflow-x:hidden}
.clientes{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.clientes span{background:var(--white);border:1px solid var(--line);border-radius:999px;padding:7px 14px;font-size:14px}
details{background:var(--white);border:1px solid var(--line);border-radius:14px;padding:16px 20px;margin-top:10px}
summary{font-weight:700;color:var(--navy);cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:12px}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";font-weight:400;font-size:22px;line-height:1;color:var(--wine)}
details[open] summary::after{content:"–"}
details p{margin-top:10px;color:var(--muted)}
.otras{display:grid;gap:10px;margin-top:16px}
.otras a{display:block;padding:16px 20px;border-radius:14px;background:var(--navy);color:#fff;text-decoration:none;font-weight:700}
.otras a span{display:block;font-weight:400;font-size:14.5px;opacity:.8;margin-top:2px}
.cierre{background:var(--navy);color:#fff;border:0;text-align:center;padding:56px 0}
.cierre h2{color:#fff}.cierre p{color:#E8E2D6}
.cierre .ctas{justify-content:center}.cierre .btn.sec{border-color:#fff;color:#fff}
footer{padding:26px 0 40px;font-size:13.5px;color:var(--muted)}
footer .w{display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between}
footer a{text-decoration:none}
@media(min-width:720px){.otras{grid-template-columns:1fr 1fr 1fr}}
'''

PRECIOS = [
 ('Auditoría con Agus', 'Una hora 1:1 por videollamada y un plan concreto', '$60.000 · USD 45', '/auditoria-agus/'),
 ('Autogestión', 'La app de Semilla y tu web en tu dominio', '$30.000/mes · USD 22', '/planes/'),
 ('Publicidad Viva', 'Tu pauta siempre activa, con cambios del equipo', '$60.000/mes · USD 45', '/planes/'),
 ('Reunión Mensual', '1 reunión con Agus y campañas nuevas', '$90.000/mes · USD 65', '/planes/'),
 ('Mentoría / Seguimiento', 'Acompañamiento semanal, publicidad y web', '$200.000/mes · USD 130', '/planes/'),
 ('Setup', 'Toda tu infraestructura digital de cero', '$350.000/mes · USD 230', '/planes/'),
]
CLIENTES = ['Federico Andahazi', 'Alan Sutton y las Criaturitas', 'Lara Fichera', 'María Marta Crespo', 'Sin Fronteras Dúo', 'Koino', 'Andrea Guedella', 'Pancake Records', 'Unicef Argentina', 'Construir TV']

def pagina(slug, P):
    url = f'{BASE}/{slug}/'
    secs = ''.join(f'<section><div class="w"><h2>{E(t)}</h2>' + ''.join(f'<p>{p}</p>' for p in ps) + '</div></section>' for t, ps in P['secciones'])
    precios = ''.join(f'<a class="precio" href="{u}"><div><b>{E(n)}</b><span>{E(d)}</span></div><i>{E(p)}</i></a>' for n, d, p, u in PRECIOS)
    faq = ''.join(f'<details><summary>{E(q)}</summary><p>{E(a)}</p></details>' for q, a in P['faq'])
    otras = ''.join(f'<a href="/{s}/">{E(Q["h1"])}<span>{E(Q["desc"][:90].rsplit(" ",1)[0])}…</span></a>' for s, Q in PAGS.items() if s != slug)
    org = {'@type': 'ProfessionalService', '@id': BASE + '/#semilla', 'name': 'Semilla Redes', 'url': BASE + '/'}
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebPage', '@id': url + '#page', 'url': url, 'name': P['title'], 'description': P['desc'], 'inLanguage': 'es-AR', 'isPartOf': {'@id': BASE + '/#web'}, 'about': {'@id': url + '#servicio'}},
        {'@type': 'Service', '@id': url + '#servicio', 'name': P['kw'], 'serviceType': P['kw'], 'description': P['desc'], 'provider': org,
         'areaServed': [{'@type': 'Country', 'name': n} for n in ('Argentina', 'Uruguay', 'Chile', 'México', 'España', 'Estados Unidos')],
         'audience': {'@type': 'Audience', 'audienceType': 'Artistas, músicos y proyectos culturales'},
         'offers': [{'@type': 'Offer', 'name': 'Auditoría con Agus', 'price': '60000', 'priceCurrency': 'ARS', 'url': BASE + '/auditoria-agus/'},
                    {'@type': 'AggregateOffer', 'name': 'Planes mensuales', 'lowPrice': '30000', 'highPrice': '350000', 'priceCurrency': 'ARS', 'url': BASE + '/planes/'}]},
        {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in P['faq']]},
        {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Semilla Redes', 'item': BASE + '/'}, {'@type': 'ListItem', 'position': 2, 'name': P['kw'], 'item': url}]},
    ]}
    wa = WA + P['wa'].replace(' ', '%20').replace(',', '%2C')
    return f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(P['title'])}</title>
<meta name="description" content="{E(P['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:site_name" content="Semilla Redes">
<meta property="og:title" content="{E(P['title'])}"><meta property="og:description" content="{E(P['desc'])}">
<meta property="og:image" content="{BASE}/og-image-2.jpg"><meta property="og:locale" content="es_AR">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{E(P['title'])}"><meta name="twitter:description" content="{E(P['desc'])}"><meta name="twitter:image" content="{BASE}/og-image-2.jpg">
{ICON}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<nav><div class="w"><a class="marca" href="/">SEMILLA <small>REDES</small></a><a class="ir" href="/auditoria-agus/">Auditoría con Agus →</a></div></nav>
<div class="w miga"><a href="/">Semilla Redes</a> › {E(P['kw'])}</div>
<header class="h"><div class="w">
<p class="eti">Semilla Redes · Método Semilla</p>
<h1>{E(P['h1'])}</h1>
<p class="lead">{E(P['lead'])}</p>
<div class="ctas"><a class="btn pri" href="/auditoria-agus/">Reservá tu auditoría con Agus</a><a class="btn sec" href="/planes/">Ver planes y precios</a></div>
</div></header>
{secs}
<section><div class="w"><h2>Artistas que trabajan con Semilla</h2><p>Más de 150 artistas y proyectos culturales de Argentina, Latinoamérica, España y Estados Unidos. Entre ellos:</p><div class="clientes">{''.join(f'<span>{E(c)}</span>' for c in CLIENTES)}</div><p>Seguí el día a día del método en Instagram: <a href="{IG}" target="_blank" rel="noopener"><b>@semillaredes</b></a>.</p></div></section>
<section><div class="w"><h2>Cuánto cuesta</h2><p>Precios en pesos argentinos y en dólares para el exterior. Podés darte de baja de los planes cuando quieras.</p><div class="precios">{precios}</div></div></section>
<section><div class="w"><h2>Preguntas frecuentes</h2>{faq}</div></section>
<section><div class="w"><h2>También te puede servir</h2><div class="otras">{otras}</div></div></section>
<section class="cierre"><div class="w"><h2>Empezá con una auditoría</h2><p>Una hora con Agus Calcagno para ordenar tu proyecto y salir con un plan.</p><div class="ctas"><a class="btn pri" href="/auditoria-agus/">Reservá tu auditoría</a><a class="btn sec" href="{wa}" target="_blank" rel="noopener">Escribinos por WhatsApp</a></div></div></section>
<footer><div class="w"><span>© 2026 Semilla Redes · Agus Calcagno · Estrategia, comunicación y publicidad para artistas</span><span><a href="/">Inicio</a> · <a href="/planes/">Planes</a> · <a href="/auditoria-agus/">Auditoría</a> · <a href="{IG}" target="_blank" rel="noopener">Instagram</a></span></div></footer>
</body>
</html>
'''

for slug, P in PAGS.items():
    os.makedirs(os.path.join(R, slug), exist_ok=True)
    open(os.path.join(R, slug, 'index.html'), 'w').write(pagina(slug, P))
    print('ok', slug)
