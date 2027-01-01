# Genera /planes/index.html y /planes/gracias-<codigo>.html
# Planes mensuales de Semilla (suscripción de Mercado Pago). Correr: python3 _build.py
import pathlib, html, urllib.parse
aqui = pathlib.Path(__file__).parent
MP = "https://www.mercadopago.com.ar/subscriptions/checkout?preapproval_plan_id="
CAL = "https://calendly.com/calcagnoagustin/1-hora-de-consultoria-con-agus"
WA = "https://wa.me/5492665242011?text="
FN = "https://fdrxsjphlvvwwknnrjtx.supabase.co/functions/v1/plan-pago"

PLANES = [
  dict(codigo="pro", nombre="Autogestión", precio="30.000", usd="22", mp="038c9cc0c3fb470db327538a5be236c4",
       para="Tu web y la app completa, a tu ritmo.", color="rose", reuniones=0, tag="App + tu web",
       items=[("si", "<b>La app completa de Semilla</b>: reporte semanal, métricas y tareas"),
              ("si", "<b>Hasta 3 landings activas</b> en tu dominio: tu web y páginas para cada lanzamiento o gira"),
              ("no", "Sin publicidad ni reuniones")]),
  dict(codigo="publicidad_viva", nombre="Publicidad Viva", precio="60.000", usd="45", mp="085082641e884adb85630ddd660471fd",
       para="Para que tu pauta nunca quede quieta.", color="olive", reuniones=0,
       items=[("si", "<b>1 cambio en tu pauta por mes</b>, hecho por el equipo de Semilla"),
              ("si", "Seguimiento de tus campañas en la app"),
              ("no", "Sin reuniones ni campañas nuevas"),
              ("si", "<b>Hasta 3 landings activas</b> en tu dominio")]),
  dict(codigo="reunion_mensual", nombre="Reunión Mensual", precio="90.000", usd="65", mp="4a8278db20594bb6835b022f54113027",
       para="Una charla por mes para decidir y lanzar.", color="rose", reuniones=1,
       items=[("si", "<b>1 reunión 1:1 por mes</b> con Agus por Zoom"),
              ("si", "<b>2 cambios en tu pauta por mes</b>, hechos por el equipo de Semilla"),
              ("si", "<b>Lanzamos campañas nuevas</b>"),
              ("si", "Seguimiento de tus campañas en la app"),
              ("si", "<b>Landings ilimitadas</b> en tu dominio")]),
  dict(codigo="mentoria", nombre="Mentoría", precio="200.000", usd="130", mp="868d73391ef84f9b9a25ec06857e663e",
       para="Hacemos crecer lo que ya tenés, mes a mes.", color="olive", reuniones=4, destacado=True,
       items=[("si", "<b>4 reuniones 1:1 por mes</b> con Agus en la etapa inicial (90 a 180 días), después 2"),
              ("si", "<b>1 cambio en tu pauta por semana</b> y campañas nuevas"),
              ("si", "<b>Web personalizada</b>, playlists y seguimiento de tu proyecto"),
              ("si", "Atención constante del equipo de Semilla"),
              ("si", "<b>Páginas 100% personalizadas</b> y landings ilimitadas en tu dominio")]),
  dict(codigo="setup_inicial", nombre="Setup", precio="350.000", usd="230", mp="66d66ef24caf441a84ae403cd8b77fec",
       para="En 90 días te dejamos toda tu infraestructura armada.", color="rose", reuniones=4, tag="90 días · 4 reuniones",
       items=[("si", "<b>Pasarela de pagos, landing pages y embudos</b> armados"),
              ("si", "<b>Píxel, públicos y publicidad</b> en marcha"),
              ("si", "<b>12 contenidos</b> para tus redes, listos para publicar"),
              ("si", "Gestión de clientes y agenda"),
              ("si", "<b>4 reuniones 1:1 por mes</b> con Agus por Zoom"),
              ("si", "<b>Páginas 100% personalizadas</b> y landings ilimitadas en tu dominio"),
              ("si", "Son 3 meses. <b>Pagando todo junto, $900.000</b>")])
]

LOGO = '<svg viewBox="0 0 44 44" fill="none"><g stroke="#C97080" stroke-width="1.5"><line x1="22" y1="22" x2="4" y2="22"/><line x1="22" y1="22" x2="40" y2="22"/><line x1="22" y1="22" x2="22" y2="4"/><line x1="22" y1="22" x2="22" y2="40"/><line x1="22" y1="22" x2="8" y2="8"/><line x1="22" y1="22" x2="36" y2="36"/><line x1="22" y1="22" x2="36" y2="8"/><line x1="22" y1="22" x2="8" y2="36"/></g><path d="M22,10 C26,14 28,18 28,22 C28,26 26,30 22,34 C18,30 16,26 16,22 C16,18 18,14 22,10Z" fill="#7A8A42"/><line x1="22" y1="11" x2="22" y2="33" stroke="white" stroke-width="0.8" opacity="0.6"/><g fill="#C97080"><circle cx="4" cy="22" r="2.5"/><circle cx="40" cy="22" r="2.5"/><circle cx="22" cy="4" r="2.5"/><circle cx="22" cy="40" r="2.5"/><circle cx="8" cy="8" r="2.5"/><circle cx="36" cy="36" r="2.5"/><circle cx="36" cy="8" r="2.5"/><circle cx="8" cy="36" r="2.5"/></g></svg>'
ICO_SI = '<svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9"/></svg>'
ICO_NO = '<svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg>'
ICO_WEB = '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18"/><circle cx="6.3" cy="6.8" r=".6"/><circle cx="8.6" cy="6.8" r=".6"/></svg>'
ICO_CAL = '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'
ICO_PAGO = '<svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19M6 15h4"/></svg>'

HEAD = """<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>{titulo}</title>
<meta name="description" content="{desc}"/>
<meta name="theme-color" content="#F2EDE4"/>
<meta property="og:title" content="{titulo}"/>
<meta property="og:description" content="{desc}"/>
<meta property="og:image" content="https://semillaredes.com/og-image-2.jpg"/>
<link rel="apple-touch-icon" href="/icon-180.png?v=4"/>
<link rel="icon" type="image/png" sizes="192x192" href="/icono-192.png?v=4"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet"/>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-JXRH3E28FF"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-JXRH3E28FF');</script>
<script>
!function(f,b,e,v,n,t,s){{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)}};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','953367820005998');fbq('track','PageView');{pixel}
</script>
<style>
:root{{--bg:#F2EDE4;--paper:#FDFAF6;--navy:#1A2456;--red:#8B1E3F;--red-dark:#6E1631;--rose-soft:#F3D6D4;--rose-bg:#F8E3DE;--olive:#87863A;--olive-soft:#E4E0BE;--olive-bg:#EFEAD7;--text:#2B2B33;--muted:#5A5862;--line:#E6DCCB}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{font-family:'Inter',sans-serif;background:var(--bg);color:var(--text);line-height:1.4;-webkit-font-smoothing:antialiased}}
a{{color:inherit;text-decoration:none}}
.wrap{{max-width:1120px;margin:0 auto;padding:0 16px}}
h1,h2,h3{{font-family:'Playfair Display',serif;color:var(--navy);line-height:1.05;letter-spacing:-.01em}}
nav{{position:sticky;top:0;z-index:50;background:rgba(248,240,226,.95);backdrop-filter:blur(8px)}}
nav .wrap{{display:flex;align-items:center;justify-content:space-between;height:60px}}
.logo{{display:flex;align-items:center;gap:10px}}
.logo svg{{width:36px;height:36px}}
.logo-text{{font-weight:800;letter-spacing:.06em;color:var(--navy);font-size:16px}}
.logo-text small{{font-weight:500;letter-spacing:.14em;font-size:16px}}
.nav-wa{{font-size:13px;font-weight:700;color:var(--navy);border:1.5px solid var(--navy);border-radius:999px;padding:8px 14px}}
.btn{{display:flex;align-items:center;justify-content:center;gap:9px;font-weight:700;font-size:16px;border-radius:999px;padding:15px 20px;border:0;font-family:inherit;cursor:pointer;width:100%}}
.btn svg{{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}}
.btn-red{{background:var(--red);color:#fff;box-shadow:0 4px 12px rgba(216,67,79,.22)}}
.btn-red:hover{{background:var(--red-dark)}}
.btn-line{{background:#fff;color:var(--navy);border:1.5px solid var(--navy)}}
footer{{padding:26px 0 34px}}
footer .wrap{{display:flex;justify-content:space-between;align-items:center;gap:14px;font-size:13px;color:var(--muted);flex-wrap:wrap}}
{css}
</style>
<link rel="stylesheet" href="/assets/marca/marca.css?v=4">
</head>
<body>
<nav><div class="wrap">
  <a href="/" class="logo">{logo}<span class="logo-text">SEMILLA <small>REDES</small></span></a>
  <a class="nav-wa" href="{wa}" target="_blank" rel="noopener">Consultas</a>
</div></nav>
"""
FOOT = """<footer><div class="wrap">
  <span class="logo-text">SEMILLA <small>REDES</small></span>
  <a href="mailto:agus@semillaredes.com">agus@semillaredes.com</a>
  <a href="https://instagram.com/semillaredes" target="_blank" rel="noopener">@semillaredes</a>
</div></footer>
</body>
</html>
"""

CSS_PLANES = """
.hero{padding:26px 0 8px;text-align:center}
.eyebrow{font-size:11.5px;font-weight:800;letter-spacing:.17em;text-transform:uppercase;color:var(--olive)}
.hero h1{font-size:clamp(38px,9vw,60px);font-weight:900;margin:10px 0 12px}
.hero h1 span{color:var(--red)}
.hero p{font-size:17px;color:var(--navy);max-width:560px;margin:0 auto}
.hosting{display:flex;align-items:center;gap:14px;background:var(--navy);color:#fff;border-radius:16px;padding:16px 18px;margin:22px auto 6px;max-width:640px;text-align:left}
.hosting .i{width:46px;height:46px;border-radius:50%;background:#fff;color:var(--navy);display:flex;align-items:center;justify-content:center;flex:none}
.hosting .i svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.hosting b{display:block;font-size:17px;line-height:1.25}
.hosting span{display:block;font-size:13.5px;color:#D9DBEA;margin-top:2px;line-height:1.35}
.grilla{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:22px 0 10px;align-items:stretch}
.plan{background:#fff;border-radius:18px;padding:22px 18px 18px;display:flex;flex-direction:column;box-shadow:0 10px 30px rgba(22,33,90,.07);position:relative;border:2px solid transparent;scroll-margin-top:76px}
.plan.dest{border-color:var(--red)}
.cinta{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--red);color:#fff;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:999px;white-space:nowrap}
.plan .tag{display:inline-block;align-self:flex-start;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:5px 10px;border-radius:999px}
.plan.c-olive .tag{background:var(--olive-soft);color:var(--olive)}
.plan.c-rose .tag{background:var(--rose-soft);color:var(--red-dark)}
.plan h2{font-size:28px;font-weight:900;margin:12px 0 4px}
.plan .para{font-size:14px;color:var(--muted);min-height:40px}
.precio{margin:14px 0 4px;color:var(--navy);font-weight:800;font-size:34px;line-height:1}
.precio small{font-size:15px;font-weight:700;color:var(--muted)}
.lista{list-style:none;border-top:1px solid var(--line);margin:14px 0 14px;padding-top:14px;display:grid;gap:11px}
.lista li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:21px;color:var(--text)}
.lista li .ck{width:20px;height:20px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;margin-top:.5px}
.lista li .ck svg{width:12px;height:12px;fill:none;stroke:#fff;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
.lista li.si .ck{background:var(--olive)}
.lista li.no .ck{background:#CFC8BA}
.lista li.no{color:#8A8690}
.lista b{color:var(--navy)}
.web{display:flex;gap:10px;align-items:flex-start;background:var(--rose-bg);border-radius:12px;padding:11px 12px;margin:auto 0 16px;font-size:15px;line-height:21px;color:var(--navy);font-weight:800}
.web svg{width:20px;height:20px;flex:none;margin-top:.5px;fill:none;stroke:var(--red);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.web span{font-weight:500;display:block;font-size:13px;line-height:18px;color:var(--muted);margin-top:1px}
.plan .acciones{display:grid;gap:8px}
.nota{font-size:12.5px;color:var(--muted);text-align:center;line-height:1.35}
.como{background:var(--paper);border-radius:18px;padding:22px 18px;margin:18px 0 6px}
.como h2{font-size:26px;font-weight:900;margin-bottom:14px}
.pasos{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.paso{display:flex;gap:12px;align-items:flex-start}
.paso .n{width:36px;height:36px;border-radius:50%;background:var(--rose-soft);color:var(--navy);font-weight:800;font-size:16px;display:flex;align-items:center;justify-content:center;flex:none}
.paso:nth-child(2) .n{background:var(--olive-soft)}
.paso b{display:block;color:var(--navy);font-size:15px;line-height:21px;margin-top:9.5px}
.paso span{display:block;font-size:14px;color:var(--muted);line-height:1.4;margin-top:2px}
.preg{padding:10px 0}
.preg h2{font-size:24px;font-weight:900;margin:12px 0 10px}
.preg details{background:#fff;border-radius:12px;padding:14px 16px;margin-bottom:8px}
.preg summary{font-weight:700;color:var(--navy);cursor:pointer;font-size:15px}
.preg details p{font-size:14px;color:var(--muted);margin-top:8px;line-height:1.45}
.ext{text-align:center;font-size:14px;color:var(--navy);margin:14px 0 4px}
.ext a{text-decoration:underline;font-weight:700}
@media (min-width:981px){.plan h2{font-size:25px}.precio small{display:block;margin-top:6px}.grilla{grid-template-columns:repeat(3,1fr)}.plan .nota{min-height:4.05em}}
@media (min-width:1180px){.grilla{grid-template-columns:repeat(5,1fr);gap:12px}.plan{padding:22px 14px 16px}.plan h2{font-size:20px;white-space:nowrap}.precio{font-size:29px}.plan .nota{min-height:4.05em}.lista li,.web{font-size:14px;line-height:20px}.lista li .ck,.web svg{margin-top:0}}
.precio small{white-space:nowrap}
@media (max-width:980px){.grilla{grid-template-columns:repeat(2,1fr)}}
@media (max-width:640px){
  .grilla{grid-template-columns:1fr;gap:18px}
  .pasos{grid-template-columns:1fr}
  .plan .para{min-height:0}
  .hosting{margin-top:18px}
}
"""

def card(p):
    lis = "".join(f'<li class="{k}"><span class="ck">{ICO_SI if k=="si" else ICO_NO}</span><span>{t}</span></li>' for k, t in p["items"])
    cinta = '<span class="cinta">El más elegido</span>' if p.get("destacado") else ""
    if p["reuniones"]:
        nota = f'Primero elegís el día y horario de tu {"reunión" if p["reuniones"]==1 else "primera reunión"} y después pagás.'
        boton = "Elegir horario"
    else:
        nota = "Después de pagar te escribimos para arrancar."
        boton = "Suscribirme"
    return f"""
  <article class="plan c-{p['color']}{' dest' if p.get('destacado') else ''}" id="{p['codigo'].replace('_','-')}">
    {cinta}<span class="tag">{p['tag'] if p.get('tag') else "Sin reuniones" if not p['reuniones'] else (str(p['reuniones'])+(" reunión" if p['reuniones']==1 else " reuniones")+" por mes")}</span>
    <h2>{p['nombre']}</h2>
    <p class="para">{p['para']}</p>
    <div class="precio"><span class="ars">${p['precio']} <small>ARS / mes</small></span><span class="usd">USD {p['usd']} <small>/ mes</small></span></div>
    <ul class="lista">{lis}</ul>
    <div class="web">{ICO_WEB}<div>Incluye hosting y dominio propio<span>Tu web online en tu propio .com, sin pagar aparte.</span></div></div>
    <div class="acciones">
      <a class="btn btn-red" href="{MP}{p['mp']}" data-plan="{p['codigo']}" data-nombre="{p['nombre']}" data-reu="{p['reuniones']}" data-monto="{p['precio'].replace('.','')}" data-usd="{p['usd']}">{ICO_PAGO if not p['reuniones'] else ICO_CAL}{boton}</a>
      <p class="nota">{nota}</p>
    </div>
  </article>"""

cards = "".join(card(p) for p in PLANES)
APP = '''
  <section class="app" id="app">
    <p class="eyebrow">Incluida en todos los planes</p>
    <h2>La app completa de Semilla</h2>
    <div class="app-g">
      <div class="app-b"><span class="app-n">1</span><div><h3>Tu web y tus landings</h3><p>Creá tu web en minutos y una página para cada lanzamiento o gira, todo en tu dominio propio. Te damos el hosting y las editás desde el celular.</p></div></div>
      <div class="app-b"><span class="app-n">2</span><div><h3>Reporte semanal y métricas</h3><p>Todas las semanas, tu reporte en la app y por WhatsApp, con qué hacer esa semana. Instagram, Spotify, YouTube, campañas y ventas en un solo lugar.</p></div></div>
      <div class="app-b"><span class="app-n">3</span><div><h3>Tareas y recordatorios</h3><p>Tareas y recordatorios personalizados para que tu proyecto no pierda impulso. Metas, agenda y SemillaIA para consultarle lo que necesites.</p></div></div>
      <div class="app-b"><span class="app-n">4</span><div><h3 class="h-pronto">Herramientas para crear <span class="pronto">Muy pronto</span></h3>
        <p>Creador de flyers, clips de tus videos para Reels y páginas para cada lanzamiento.</p></div></div>
      <div class="app-b"><span class="app-n">5</span><div><h3>Formación continua</h3><p>Newsletter semanal y acceso preferencial a los cursos y formaciones de Semilla.</p></div></div>
    </div>
  </section>
'''
MODAL = '''
<div class="modal" id="pagar" role="dialog" aria-modal="true" aria-labelledby="pg-t">
  <div class="caja">
    <button type="button" class="x" aria-label="Cerrar" data-cerrar>&times;</button>
    <p class="pg-plan" id="pg-plan"></p>
    <div class="pasitos"><span id="ps1" class="on">1 · Horario</span><span id="ps2">2 · Tus datos</span><span id="ps3">3 · Pago</span></div>
    <div id="pg-1">
      <h2 id="pg-t">Elegí día y horario</h2>
      <p class="p"><span id="pg-tzt">Horarios de Argentina.</span> Reunión de 1 hora por Zoom con Agus.</p>
      <div class="dias" id="pg-dias"><div class="cargando">Cargando horarios…</div></div>
      <div id="pg-horas-w" class="oculto"><p class="elegido" id="pg-dia-t"></p><div class="horas" id="pg-horas"></div></div>
      <p class="err" id="pg-err1"></p>
    </div>
    <form id="pg-2" class="oculto" novalidate>
      <button type="button" class="volver" id="pg-volver">← Cambiar horario</button>
      <h2>Tus datos</h2>
      <p class="p" id="pg-turno"></p>
      <div class="regla"><b>La reunión se confirma cuando pagás.</b> Tenés <b>15 minutos</b> para pagar; si no, el horario se libera para otra persona.</div>
      <label for="pg-nombre">Nombre y apellido</label><input id="pg-nombre" autocomplete="name" required/>
      <label for="pg-email">Email</label><input id="pg-email" type="email" autocomplete="email" required/>
      <label for="pg-tel" id="pg-tel-l">WhatsApp (con código de área)</label><input id="pg-tel" type="tel" autocomplete="tel" required/>
      <button class="btn btn-red" id="pg-seguir" type="submit">Continuar al pago</button>
      <p class="err" id="pg-err2"></p>
    </form>
    <div id="pg-3" class="oculto paso3">
      <h2>Último paso</h2>
      <p class="p" id="pg-turno3"></p>
      <div class="reloj" id="pg-reloj">15:00</div>
      <a class="btn btn-red" id="pg-ir" href="#"></a>
      <p class="p chico" id="pg-ir-t"></p>
    </div>
  </div>
</div>
'''
JS = r'''
<script>
(function(){
  var FN='%FN%',TZ='America/Argentina/Buenos_Aires';
  var TZU='';try{TZU=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
  var esAR=!TZU||/^America\/(Argentina\/|Buenos_Aires$|Cordoba$|Catamarca$|Jujuy$|Mendoza$|Rosario$)/.test(TZU);
  var forz='';try{forz=new URLSearchParams(location.search).get('pais')||localStorage.getItem('planes_pais')||''}catch(_){}
  var ext=forz==='ext'?true:forz==='ar'?false:!esAR;
  var $=function(i){return document.getElementById(i)};
  function pintarPais(){
    document.body.classList.toggle('ext-on',ext);
    $('ext-t').textContent=ext?'¿Estás en Argentina?':'¿Estás fuera de Argentina?';
    $('ext-a').textContent=ext?'Pagá en pesos con Mercado Pago':'Pagá en dólares con PayPal';
  }
  $('ext-a').addEventListener('click',function(e){e.preventDefault();ext=!ext;try{localStorage.setItem('planes_pais',ext?'ext':'ar')}catch(_){}pintarPais()});
  pintarPais();

  var M=$('pagar'),plan=null,inicio=null,horarios=null,reloj=null;
  var VTZ=function(){return ext?(TZU||TZ):TZ};
  function fmt(iso,o){return new Date(iso).toLocaleString('es-AR',Object.assign({timeZone:VTZ(),hourCycle:'h23'},o))}
  function paso(n){[1,2,3].forEach(function(i){$('pg-'+i).classList.toggle('oculto',i!==n);var s=$('ps'+i);s.className=i<n?'ok':i===n?'on':''})}
  function abrir(a){
    plan={codigo:a.dataset.plan,nombre:a.dataset.nombre,reu:+a.dataset.reu,ars:a.dataset.monto,usd:a.dataset.usd};
    $('pg-plan').textContent=plan.nombre+' · '+(ext?'USD '+plan.usd:'$'+(+plan.ars).toLocaleString('es-AR'))+' por mes';
    $('pg-tel-l').textContent=ext?'WhatsApp (con + y código de país)':'WhatsApp (con código de área)';
    M.classList.toggle('sinhorario',!plan.reu);
    $('pg-volver').classList.toggle('oculto',!plan.reu);
    inicio=null;$('pg-err1').textContent='';$('pg-err2').textContent='';
    M.classList.add('on');document.body.style.overflow='hidden';
    if(plan.reu){paso(1);cargar()}else{paso(2);$('pg-turno').textContent=ext?'Pagás con PayPal y la suscripción se renueva sola cada mes.':'';$('pg-2').querySelector('.regla').classList.add('oculto')}
    try{fbq('track','InitiateCheckout',{content_name:plan.codigo,value:ext?+plan.usd:+plan.ars,currency:ext?'USD':'ARS'})}catch(_){}
  }
  function cerrar(){M.classList.remove('on');document.body.style.overflow='';clearInterval(reloj)}
  M.addEventListener('click',function(e){if(e.target===M||e.target.hasAttribute('data-cerrar'))cerrar()});
  document.querySelectorAll('[data-plan]').forEach(function(a){a.addEventListener('click',function(e){
    if(+a.dataset.reu||ext){e.preventDefault();abrir(a)}
    else{try{fbq('track','InitiateCheckout',{content_name:a.dataset.plan,value:+a.dataset.monto,currency:'ARS'})}catch(_){}}
  })});
  function post(b){return fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){j._s=r.status;return j})})}
  function cargar(){
    $('pg-tzt').textContent=ext?'Horarios en tu hora local.':'Horarios de Argentina.';
    $('pg-dias').innerHTML='<div class="cargando">Cargando horarios…</div>';$('pg-horas-w').classList.add('oculto');
    post({accion:'horarios'}).then(function(j){
      horarios=j.horarios||[];
      if(!horarios.length){$('pg-dias').innerHTML='';$('pg-err1').innerHTML='No hay horarios libres en las próximas semanas. <a href="https://wa.me/5492665242011" target="_blank" rel="noopener"><u>Escribinos por WhatsApp</u></a>.';return}
      var dias={};horarios.forEach(function(h){var k=fmt(h,{year:'numeric',month:'2-digit',day:'2-digit'});(dias[k]=dias[k]||[]).push(h)});
      $('pg-dias').innerHTML='';
      Object.keys(dias).forEach(function(k,i){var h=dias[k][0],b=document.createElement('button');b.type='button';b.className='dia';
        b.innerHTML='<small>'+fmt(h,{weekday:'short'})+'</small><b>'+fmt(h,{day:'numeric'})+'</b><small>'+fmt(h,{month:'short'})+'</small>';
        b.onclick=function(){document.querySelectorAll('.dia').forEach(function(x){x.classList.remove('on')});b.classList.add('on');verDia(dias[k])};
        $('pg-dias').appendChild(b);if(i===0)b.click()});
    }).catch(function(){$('pg-dias').innerHTML='';$('pg-err1').textContent='No pudimos cargar los horarios. Probá de nuevo en un rato.'});
  }
  function verDia(lista){
    $('pg-horas-w').classList.remove('oculto');$('pg-dia-t').textContent=fmt(lista[0],{weekday:'long',day:'numeric',month:'long'});
    $('pg-horas').innerHTML='';
    lista.forEach(function(h){var b=document.createElement('button');b.type='button';b.className='hora';b.textContent=fmt(h,{hour:'2-digit',minute:'2-digit'})+' hs';
      b.onclick=function(){inicio=h;$('pg-turno').textContent='Tu reunión: '+fmt(h,{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+' hs.';$('pg-2').querySelector('.regla').classList.remove('oculto');paso(2);$('pg-nombre').focus()};
      $('pg-horas').appendChild(b)});
  }
  $('pg-volver').onclick=function(){paso(1)};
  function cookie(n){var m=document.cookie.match('(?:^|; )'+n+'=([^;]*)');return m?decodeURIComponent(m[1]):''}
  $('pg-2').addEventListener('submit',function(e){
    e.preventDefault();var b=$('pg-seguir');b.disabled=true;b.textContent='Un momento…';$('pg-err2').textContent='';
    post({accion:'crear',plan:plan.codigo,exterior:ext,inicio:inicio,nombre:$('pg-nombre').value,email:$('pg-email').value,telefono:$('pg-tel').value,pais:ext?TZU:'',fbp:cookie('_fbp'),fbc:cookie('_fbc'),origen:location.href})
    .then(function(j){
      b.disabled=false;b.textContent='Continuar al pago';
      if(!j.ok){$('pg-err2').textContent=j.error||'No pudimos seguir. Probá de nuevo.';if(j.ocupado){paso(1);cargar()}return}
      try{localStorage.setItem('plan_ref_'+plan.codigo,j.ref)}catch(_){}
      $('pg-turno3').textContent=inicio?'Tu reunión del '+fmt(inicio,{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})+' hs queda guardada por':'Completá el pago para activar tu plan.';
      $('pg-reloj').classList.toggle('oculto',!inicio);
      $('pg-ir').href=j.url;$('pg-ir').textContent=ext?'Suscribirme con PayPal':'Suscribirme con Mercado Pago';
      $('pg-ir-t').textContent=ext?'Pagás en dólares (USD '+plan.usd+' por mes). Se renueva sola cada mes.':'Tarjeta de crédito, débito o dinero en cuenta. Se renueva sola cada mes.';
      paso(3);
      if(inicio){var fin=Date.parse(j.vence);clearInterval(reloj);reloj=setInterval(function(){var r=Math.max(0,fin-Date.now()),m=Math.floor(r/60000),s=Math.floor(r%60000/1000);$('pg-reloj').textContent=m+':'+(s<10?'0':'')+s;if(!r){clearInterval(reloj);$('pg-reloj').textContent='Se venció el tiempo';$('pg-reloj').classList.add('fin')}},500)}
    }).catch(function(){b.disabled=false;b.textContent='Continuar al pago';$('pg-err2').textContent='No pudimos seguir. Probá de nuevo.'});
  });
})();
</script>
'''.replace('%FN%', FN)
CSS_PLANES += '''
.precio .usd{display:none}.ext-on .precio .ars{display:none}.ext-on .precio .usd{display:inline}
.app{background:#fff;border-radius:18px;padding:22px 18px 18px;margin:18px 0 6px;box-shadow:0 10px 30px rgba(22,33,90,.06)}
.app h2{font-size:28px;font-weight:900;margin:8px 0 16px}
.app-g{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.app-b{display:flex;gap:12px;align-items:flex-start;background:var(--paper);border-radius:14px;padding:14px}
.app-n{width:30px;height:30px;border-radius:50%;background:var(--rose-soft);color:var(--navy);font-weight:800;font-size:14px;display:flex;align-items:center;justify-content:center;flex:none}
.app-b:nth-child(even) .app-n{background:var(--olive-soft)}
.app-b h3{font-family:'Inter',sans-serif;font-size:16px;font-weight:800;line-height:22px;margin-top:4px;margin-bottom:4px}
.app-b p{font-size:14px;color:var(--muted);line-height:1.4}
.app-b p+p{margin-top:6px}
.h-pronto{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.app-l{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:var(--navy)!important;font-weight:600}
.pronto{font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:var(--olive-soft);color:var(--olive);padding:3px 8px;border-radius:999px}
.modal{position:fixed;inset:0;z-index:-1;background:rgba(22,33,90,.5);display:flex;align-items:flex-start;justify-content:center;padding:14px;overflow-y:auto;opacity:0;pointer-events:none;transition:opacity .15s}
.modal.on{opacity:1;z-index:100;pointer-events:auto}
.caja{background:#fff;border-radius:18px;max-width:440px;width:100%;padding:22px 20px 20px;box-shadow:0 20px 60px rgba(0,0,0,.2);position:relative;margin:auto 0}
.caja h2{font-size:25px;font-weight:900;margin-bottom:4px}
.caja .p{font-size:14px;color:var(--muted);margin-bottom:12px}
.caja .chico{font-size:12.5px;margin:10px 0 0}
.pg-plan{font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--olive);margin-bottom:10px;padding-right:30px}
.caja label{display:block;font-size:12px;font-weight:700;color:var(--navy);margin:10px 0 5px}
.caja input{width:100%;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--paper)}
.caja input:focus{outline:none;border-color:var(--navy)}
.caja .btn{margin-top:16px}.caja .btn[disabled]{opacity:.6;cursor:wait}
.err{color:var(--red-dark);font-size:13px;margin-top:10px;min-height:1em}
.x{position:absolute;right:12px;top:8px;background:none;border:0;font-size:28px;line-height:1;color:var(--muted);cursor:pointer}
.pasitos{display:flex;gap:6px;margin:0 0 14px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase}
.pasitos span{flex:1;text-align:center;padding:7px 4px;border-radius:999px;background:var(--paper);color:#9A96A2}
.pasitos span.on{background:var(--navy);color:#fff}.pasitos span.ok{background:var(--olive-soft);color:var(--navy)}
.sinhorario .pasitos #ps1{display:none}
.dias{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;position:relative;min-height:70px}
.dia{flex:none;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:8px 12px;text-align:center;cursor:pointer;font:inherit;color:var(--navy);min-width:70px}
.dia small{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
.dia b{display:block;font-size:20px;line-height:1.1}
.dia.on{background:var(--navy);border-color:var(--navy);color:#fff}.dia.on small{color:#D9DBEA}
.horas{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;margin-top:6px}
.hora{border:1.5px solid var(--red);color:var(--red);background:#fff;border-radius:10px;padding:11px 6px;font:inherit;font-weight:700;cursor:pointer}
.hora:hover{background:var(--red);color:#fff}
.elegido{font-weight:800;color:var(--navy);font-size:16px;margin:2px 0 8px;text-transform:capitalize}
.volver{background:none;border:0;color:var(--muted);font:inherit;font-size:13px;cursor:pointer;padding:0;margin-bottom:6px}
.regla{background:#FFF4D6;border:2px solid #E9B949;color:#4A3A0A;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.4;margin:6px 0 4px}
.paso3{text-align:center}
.reloj{font-variant-numeric:tabular-nums;font-size:44px;font-weight:800;color:var(--red);margin:2px 0 6px}
.cargando{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--muted)}
.oculto{display:none!important}
@media (max-width:640px){.app-g{grid-template-columns:1fr}}
'''
wa_gen = WA + "Hola%20Agus%2C%20quiero%20consultar%20por%20los%20planes%20de%20Semilla"
body = f"""
<header class="hero"><div class="wrap">
  <p class="eyebrow">Planes mensuales</p>
  <h1>Elegí tu <span>plan</span></h1>
  <p>Acompañamiento mensual para tu proyecto artístico, con la app completa de Semilla. Podés darte de baja cuando quieras.</p>
  <div class="hosting"><span class="i">{ICO_WEB}</span><div><b>Todos los planes incluyen hosting y dominio propio</b><span>Tu web queda online en tu propio .com y la mantenemos nosotros. No pagás nada aparte.</span></div></div>
</div></header>

<main class="wrap">
  <section class="grilla">{cards}
  </section>
  <p class="ext"><span id="ext-t">¿Estás fuera de Argentina?</span> <a href="#" id="ext-a">Pagá en dólares con PayPal</a></p>
{APP}

  <section class="como">
    <h2>Cómo funciona</h2>
    <div class="pasos">
      <div class="paso"><span class="n">1</span><div><b>Elegís tu plan</b><span>Si tiene reuniones, primero elegís el día y horario de tu reunión.</span></div></div>
      <div class="paso"><span class="n">2</span><div><b>Te suscribís</b><span>Con Mercado Pago en Argentina o con PayPal desde el exterior. La reunión queda confirmada con el pago.</span></div></div>
      <div class="paso"><span class="n">3</span><div><b>Arrancamos</b><span>Tu web sigue online con nosotros y ves todo el avance en la app de Semilla.</span></div></div>
    </div>
  </section>

  <section class="preg">
    <h2>Preguntas frecuentes</h2>
    <details><summary>¿Qué es el hosting de la página?</summary><p>Es el lugar donde vive tu web para que esté online. En todos los planes está incluido: no pagás nada aparte y nosotros nos ocupamos de que funcione.</p></details>
    <details><summary>¿Qué dominio me dan?</summary><p>Un dominio propio para tu proyecto, por ejemplo tunombre.com o tunombre.art. Lo registramos nosotros, lo conectamos a tu web y lo renovamos mientras tengas el plan.</p></details>
    <details><summary>¿Qué es una landing activa?</summary><p>Es una página tuya que está online en tu dominio: tu web principal o una página para un lanzamiento o una gira (por ejemplo tunombre.com/nuevo-disco). En Autogestión y en Publicidad Viva podés tener hasta 3 al mismo tiempo; cuando una ya no te sirve, la borrás desde la app y armás otra. Desde Reunión Mensual son ilimitadas, y desde Mentoría las páginas son 100% personalizadas.</p></details>
    <details><summary>¿Qué cuenta como un cambio en la pauta?</summary><p>Sumar contenido nuevo a tus anuncios, cambiar la segmentación o corregir una campaña que no está rindiendo. 1 por mes en Publicidad Viva, 2 en Reunión Mensual y 1 por semana en Mentoría y Setup. Los cambios que no usás no se acumulan para el mes siguiente.</p></details>
    <details><summary>¿Puedo lanzar una campaña nueva?</summary><p>Las campañas nuevas están incluidas desde Reunión Mensual. Si tenés Publicidad Viva, podés reservar una auditoría individual con Agus (60.000) o pasarte a Reunión Mensual, que ya la incluye.</p></details>
    <details><summary>¿Mentoría o Setup?</summary><p>Si ya tenés todo armado, Mentoría: te acompañamos para hacer crecer lo que ya existe. Si hay que armarlo, Setup: construimos tu infraestructura (píxel, pagos, gestión de clientes, agenda, web y contenido) y después seguís con Mentoría.</p></details>
    <details><summary>¿Cuánto dura la etapa inicial de la Mentoría?</summary><p>Entre 90 y 180 días, según tu proyecto. Lo definimos en la primera reunión. Después pasás a la etapa de seguimiento, con 2 reuniones por mes, y seguís con el cambio semanal de pauta y la atención del equipo.</p></details>
    <details><summary>¿Cómo agendo las reuniones?</summary><p>Antes de pagar elegís el día y horario de tu primera reunión. Tenés 15 minutos para pagar; si no, el horario se libera. Las siguientes reuniones del mes las agendás desde tu página de bienvenida.</p></details>
    <details><summary>¿Puedo pagar desde fuera de Argentina?</summary><p>Sí. Desde el exterior pagás en dólares con PayPal y la suscripción se renueva sola cada mes.</p></details>
    <details><summary>¿Puedo cambiar de plan o darme de baja?</summary><p>Sí. Nos escribís por WhatsApp y lo cambiamos. La baja se hace desde Mercado Pago o con un mensaje.</p></details>
  </section>
</main>
{MODAL}{JS}
"""
(aqui / "index.html").write_text(
    HEAD.format(titulo="Planes de Semilla", desc="Planes mensuales de Semilla Redes. Todos incluyen hosting y dominio propio para tu página.",
                pixel="", css=CSS_PLANES, logo=LOGO, wa=wa_gen) + body + FOOT, encoding="utf-8")

CSS_G = """
.ok{padding:26px 0 10px;text-align:center}
.ok .tilde{width:62px;height:62px;border-radius:50%;background:var(--olive);margin:0 auto 12px;display:flex;align-items:center;justify-content:center}
.ok .tilde svg{width:30px;height:30px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.ok h1{font-size:clamp(32px,8vw,48px);font-weight:900;margin-bottom:8px}
.ok h1 span{color:var(--red)}
.ok p{font-size:16px;color:var(--navy);max-width:520px;margin:0 auto}
.hosting{display:flex;align-items:center;gap:12px;background:var(--rose-bg);border-radius:14px;padding:12px 14px;margin:16px auto 0;max-width:520px;text-align:left;font-size:14.5px;color:var(--navy);font-weight:700}
.hosting svg{width:22px;height:22px;flex:none;fill:none;stroke:var(--red);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.agenda{background:#fff;border-radius:18px;padding:18px 12px 10px;margin:18px auto 10px;max-width:900px;box-shadow:0 10px 30px rgba(22,33,90,.07)}
.agenda h2{font-size:24px;font-weight:900;text-align:center;margin-bottom:4px}
.agenda .s{text-align:center;font-size:14px;color:var(--muted);margin-bottom:10px}
.cal{position:relative;height:700px;border-radius:12px;overflow:hidden}
.cal .calendly-inline-widget{position:relative;z-index:1;height:100%}
.cargando{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--muted)}
.sig{max-width:520px;margin:10px auto 0;display:grid;gap:10px}
@media (max-width:640px){.cal{height:620px}.agenda{padding:16px 6px 8px}}
"""
CSS_G += """
.estado{background:#fff;border-radius:18px;padding:20px 18px;margin:18px auto 10px;max-width:520px;box-shadow:0 10px 30px rgba(22,33,90,.07);text-align:center}
.estado h2{font-size:22px;font-weight:900;margin-bottom:6px}
.estado p{font-size:15px;color:var(--navy);line-height:1.45}
.estado .fecha{font-weight:800;font-size:18px;margin:6px 0;text-transform:capitalize}
.estado .chico{font-size:13px;color:var(--muted);margin-top:8px}
.estado .btn{margin-top:14px}
.llego{margin-top:18px;padding-top:16px;border-top:1px solid #E6DCCB;text-align:center}
.llego b{display:block;color:var(--navy);font-size:16px;margin-bottom:10px}
.llego-b{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.llego button{font:inherit;font-size:14px;font-weight:600;border:1.5px solid var(--navy);background:#fff;color:var(--navy);border-radius:999px;padding:10px 14px;min-height:44px;cursor:pointer}
.llego button:hover{background:var(--navy);color:#fff}
.oculto{display:none!important}
"""
JS_G = r"""
<script>
(function(){
  var FN='%FN%',PLAN='%PLAN%',REU=%REU%,TZ='America/Argentina/Buenos_Aires';
  var q=new URLSearchParams(location.search),ref=q.get('ref')||'';
  try{ref=ref||localStorage.getItem('plan_ref_'+PLAN)||''}catch(_){}
  var pre=q.get('preapproval_id')||'',$=function(i){return document.getElementById(i)};
  var TZU='';try{TZU=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(_){}
  function fmt(iso){return new Date(iso).toLocaleString('es-AR',{timeZone:q.get('pp')?(TZU||TZ):TZ,weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})+' hs'}
  function calendario(){if(!REU)return;$('agenda').classList.remove('oculto');var s=document.createElement('script');s.src='https://assets.calendly.com/assets/external/widget.js';s.async=true;document.body.appendChild(s)}
  if(!ref){if(REU){calendario();$('est').classList.add('oculto')}else{$('est-t').textContent='Tu plan quedó activo';$('est-p').textContent='Te escribimos por WhatsApp para arrancar con tu pauta.'}return}
  /* 11/12 (Agus): después del pago preguntamos de dónde llegó, un toque; se guarda una sola vez */
  function llego(tipo,ref){var b=document.getElementById('llego');if(!b||b.getAttribute('data-on')||!/^[0-9a-f-]{36}$/i.test(ref||''))return;var k='llego_'+ref,ya=false;try{ya=localStorage.getItem(k)}catch(_){}if(ya)return;b.setAttribute('data-on','1');b.classList.remove('oculto');b.addEventListener('click',function(e){var o=e.target&&e.target.getAttribute&&e.target.getAttribute('data-o');if(!o)return;try{localStorage.setItem(k,o)}catch(_){}document.getElementById('llego-t').textContent='¡Gracias!';b.querySelector('.llego-b').classList.add('oculto');var K='sb_publishable_kT7McM9Dt7xP44IlFotsLA_8-b8q_17';fetch('https://fdrxsjphlvvwwknnrjtx.supabase.co/rest/v1/rpc/registrar_como_llego',{method:'POST',headers:{'Content-Type':'application/json','apikey':K,'Authorization':'Bearer '+K},body:JSON.stringify({p_tipo:tipo,p_ref:ref,p_origen:o})}).catch(function(){})})}
  var n=0;
  function ver(){
    fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({accion:'estado',ref:ref,preapproval_id:pre})}).then(function(r){return r.json()}).then(function(j){
      if(j.activa){
        llego('plan',ref);
        try{localStorage.removeItem('plan_ref_'+PLAN)}catch(_){}
        if(j.turno&&j.turno_confirmado){$('est-t').textContent='Tu reunión quedó agendada';$('est-f').textContent=fmt(j.turno);$('est-f').classList.remove('oculto');$('est-p').textContent='Te llega la invitación con el link de Zoom a tu email.'}
        else if(j.problema_turno){$('est-t').textContent='Tu plan quedó activo';$('est-p').textContent='No pudimos reservar el horario que elegiste. Elegí otro acá abajo, por favor.';calendario()}
        else if(j.turno){$('est-t').textContent='Tu plan quedó activo';$('est-p').textContent='Estamos confirmando tu reunión…';if(n++<8)setTimeout(ver,3000)}
        else{$('est-t').textContent='Tu plan quedó activo';$('est-p').textContent='Te escribimos por WhatsApp para arrancar.'}
        if(REU>1&&j.turno_confirmado)$('sig-cal').classList.remove('oculto');
      }else if(n++<8){$('est-t').textContent='Confirmando tu pago…';$('est-p').textContent='Esto tarda unos segundos.';setTimeout(ver,3000)}
      else{$('est-t').textContent='Todavía no vemos el pago';$('est-p').textContent='Si ya pagaste, puede tardar unos minutos: te confirmamos por WhatsApp. Si no, podés volver a intentarlo.';if(j.pagar){$('est-b').href=j.pagar;$('est-b').classList.remove('oculto')}}
    }).catch(function(){if(n++<8)setTimeout(ver,3000)});
  }
  ver();
})();
</script>
"""
for p in PLANES:
    r = p["reuniones"]
    wa = WA + urllib.parse.quote(f"Hola Agus, me suscribí al plan {p['nombre']}")
    agenda = ""
    if r:
        agenda = f"""
  <section class="agenda oculto" id="agenda">
    <h2>{"Agendá tu reunión" if r == 1 else "Agendá tu reunión"}</h2>
    <p class="s">Reunión de 1 hora por Zoom con Agus.</p>
    <div class="cal"><div class="cargando">Cargando calendario…</div>
      <div class="calendly-inline-widget" data-url="{CAL}?hide_gdpr_banner=1&primary_color=d8434f"></div></div>
  </section>"""
    sig = f'<a class="btn btn-red oculto" id="sig-cal" href="{CAL}" target="_blank" rel="noopener">{ICO_CAL}Agendar las siguientes reuniones</a>' if r > 1 else ""
    body = f"""
<main class="wrap">
  <section class="ok">
    <div class="tilde">{ICO_SI}</div>
    <h1>¡Bienvenido a <span>{p['nombre']}</span>!</h1>
    <div class="hosting">{ICO_WEB}<span>Tu plan incluye hosting y dominio propio para tu página.</span></div>
  </section>
  <section class="estado" id="est">
    <h2 id="est-t">Confirmando tu pago…</h2>
    <p class="fecha oculto" id="est-f"></p>
    <p id="est-p">Esto tarda unos segundos.</p>
    <a class="btn btn-red oculto" id="est-b" href="#">Volver a pagar</a>
    <div class="llego oculto" id="llego"><b id="llego-t">¿Cómo llegaste a Semilla?</b><div class="llego-b"><button type="button" data-o="anuncio">Anuncio en Instagram</button><button type="button" data-o="recomendacion">Me lo recomendaron</button><button type="button" data-o="seguia">Ya los seguía</button><button type="button" data-o="youtube">YouTube</button><button type="button" data-o="otro">Otro</button></div></div>
  </section>{agenda}
  <div class="sig">{sig}<a class="btn btn-line" href="{wa}" target="_blank" rel="noopener">Avisale a Agus por WhatsApp</a></div>
</main>
""" + JS_G.replace("%FN%", FN).replace("%PLAN%", p["codigo"]).replace("%REU%", str(r))
    pix = f"fbq('track','Subscribe',{{content_name:'{p['codigo']}',value:{p['precio'].replace('.','')},currency:'ARS'}});"
    (aqui / f"gracias-{p['codigo'].replace('_','-')}.html").write_text(
        HEAD.format(titulo=f"{p['nombre']} — Semilla", desc="Tu suscripción a Semilla quedó activa.", pixel=pix,
                    css=CSS_G, logo=LOGO, wa=wa).replace('<meta name="description"', '<meta name="robots" content="noindex"/>\n<meta name="description"') + body + FOOT,
        encoding="utf-8")
print("ok")
