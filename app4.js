/* Semilla IA · app v4 «La app del artista» (16/11/2026). Por ahora SOLO en semillaredes.com/semillaredes (slug semilla-redes).
   Diseño de Agus: 4 pestañas (Inicio · Proyecto · Métricas · Formación) + Tu cuenta en el avatar.
   Usa los mismos datos que el panel clásico (window.__D) y los endpoints de la VM. Lo que todavía no está listo dice «Próximamente». */
var REELS23={'lu-glass':'luglass'};   // 23/12 (Agus): clientes con «Clips y reels» (videolyrics) habilitado
(function(){
  if(window.V3) return;
  (function(){ const st=document.createElement('style'); st.id='v4pre'; st.textContent=`html,body{background:#F6F1EA!important}.wrap{display:none!important}
    #v4splash{position:fixed;inset:0;z-index:99;background:#F6F1EA}
    #v4splash::after{content:'';position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;background:url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cline x1='50' y1='50' x2='50.0' y2='17.0' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='50.0' cy='12.0' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='73.3' y2='26.7' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='76.9' cy='23.1' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='83.0' y2='50.0' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='88.0' cy='50.0' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='73.3' y2='73.3' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='76.9' cy='76.9' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='50.0' y2='83.0' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='50.0' cy='88.0' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='26.7' y2='73.3' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='23.1' cy='76.9' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='17.0' y2='50.0' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='12.0' cy='50.0' r='6.5' fill='%238C8040'/%3E%3Cline x1='50' y1='50' x2='26.7' y2='26.7' stroke='%238C8040' stroke-width='2.6'/%3E%3Ccircle cx='23.1' cy='23.1' r='6.5' fill='%238C8040'/%3E%3Cpath d='M50 21Q81 50 50 79Q19 50 50 21Z' fill='%238C8040'/%3E%3Cpath d='M50 23V77' stroke='%23F2EDE4' stroke-width='2'/%3E%3C/svg%3E") center/contain no-repeat;animation:v4spl 1.4s linear infinite}   /* 18/11 (Agus): la semillita vieja que gira, como en la app anterior */
    @keyframes v4spl{to{transform:rotate(360deg)}}`; document.head.appendChild(st);
    const sp=()=>{ if(document.getElementById('v4')||document.getElementById('v4splash')) return; const d=document.createElement('div'); d.id='v4splash';
      d.setAttribute('aria-label','Cargando'); document.body.appendChild(d); };
    if(document.body) sp(); else document.addEventListener('DOMContentLoaded',sp);
    setTimeout(()=>{ const e=document.getElementById('error'); if(e&&!e.classList.contains('oculto')){ const w=document.querySelector('.wrap'); w&&w.style.setProperty('display','block','important'); const x=document.getElementById('v4splash'); x&&x.remove(); } },8000); })();
  const W='https://vm.semillaredes.com/web';
  const $=s=>document.querySelector(s);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const escB=s=>esc(String(s==null?'':s).replace(/<(?!\/?(b|strong)>)[^>]*>/gi,'')).replace(/&lt;(\/?)(b|strong)&gt;/gi,'<$1b>');   // 17/11: los hallazgos traen <b>: se respeta solo la negrita
  const nf=(n,d=0)=>Number(n||0).toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'], DIA=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  const fCorta=s=>{ const d=new Date(s+'T12:00:00'); return d.getDate()+' '+MES[d.getMonth()]; };
  const REPITE={'':'No se repite',diaria:'Todos los días',habiles:'De lunes a viernes',semanal:'Cada semana',mensual:'Cada mes'};
  const hAR=iso=>{ const d=new Date(iso); const p=new Intl.DateTimeFormat('es-AR',{timeZone:'America/Argentina/Buenos_Aires',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d), g=k=>(p.find(x=>x.type===k)||{}).value; return {f:g('year')+'-'+g('month')+'-'+g('day'),h:g('hour')+':'+g('minute')}; };
  function fAlarma(t){ const a=hAR(t.alarma), d=new Date(a.f+'T12:00:00'), r=t.alarma_repite, DL=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
    return (r==='semanal'?'Cada '+DL[d.getDay()]:r==='mensual'?'Cada mes, el '+d.getDate():r==='habiles'?'De lunes a viernes':r==='diaria'?'Todos los días':DIA[d.getDay()]+' '+fCorta(a.f))+', '+a.h+' hs'; }
  const rango=(a,b)=>{ if(!a||!b) return ''; const x=new Date(a+'T12:00:00'), y=new Date(b+'T12:00:00'); return x.getMonth()===y.getMonth()?`${x.getDate()}–${y.getDate()} ${MES[y.getMonth()]}`:`${fCorta(a)} – ${fCorta(b)}`; };
  const LS=(k,v)=>{ try{ if(v===undefined) return localStorage.getItem('v4_'+slug+'_'+k); localStorage.setItem('v4_'+slug+'_'+k,v); }catch(e){ return null; } };

  // ---------- íconos (trazo 1.8, 24x24) ----------
  const P={casa:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    carpeta:'<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/><path d="M3 10h18"/>',
    barras:'<path d="M6 20v-5M12 20V8M18 20V4"/>', gorro:'<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/>',
    campana:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', flecha:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev:'<path d="M9 6l6 6-6 6"/>', atras:'<path d="M19 12H5M11 18l-6-6 6-6"/>', ext:'<path d="M7 17 17 7M9 7h8v8"/>', mas:'<path d="M12 5v14M5 12h14"/>',
    chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>', trofeo:'<circle cx="12" cy="9" r="5.5"/><path d="M9 14l-1.5 7 4.5-2.5 4.5 2.5L15 14"/>',
    play:'<path d="M8 5.5v13l11-6.5z"/>', lapiz:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>', web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.6 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.6-4-9s1.3-6.4 4-9z"/>',
    folder:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
    imagen:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5L6 19.5"/>',
    sube:'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', baja:'<path d="M3 7l6 6 4-4 8 8"/><path d="M15 17h6v-6"/>', cursor:'<path d="M5 3l14 7-6 2-2 6z"/>',
    foco:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    lista:'<path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>', bolsa:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    megafono:'<path d="M3 10v4a1 1 0 0 0 1 1h2l5 4V5L6 9H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>',
    bajar:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', ubic:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    gente:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6 6 0 0 1 3.5 5.8"/>',
    camara:'<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6l1.5-2.5h4L15.5 6"/>', link:'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4L11.5 6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.5-1.4"/>',
    persona:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', billetera:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h2"/>',
    salir:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H4"/>', doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    grilla:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>', libro:'<path d="M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5c-3-.5-6 0-8 1.5z"/><path d="M12 6v14.5"/>',
    auris:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="14" width="4.5" height="6.5" rx="1.5"/>',
    lupa:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>', candado:'<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    maletin:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18"/>',
    burbuja:'<path d="M4 5h16v11H10l-5 4v-4H4z"/>', musica:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    ticket:'<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    tienda:'<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16v10.5H4zM4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/>',
    cohete:'<path d="M12 15l-3-3c1.5-5 5-8 10-9-1 5-4 8.5-9 10z"/><path d="M9 12l-4 1-2 3 4 1M12 15l-1 4 3 2 1-4"/>', clip:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M10 9.5v5l4.5-2.5z"/>',
    dominio:'<path d="M4 7h16v10H4z"/><path d="M8 11h3M8 14h6"/>', estrella:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
  const I=(k,cls)=>`<svg class="${cls||'i'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[k]||''}</svg>`;
  const SEMI='<img class="semi" src="/assets/marca-semilla-oliva.png" alt="">';

  // ---------- estilos ----------
  const CSS=`
  :root{--crema:#F6F1EA;--card:#FDFBF8;--linea:#ECE5DA;--navy:#1E2350;--navy2:#252B5C;--vino:#7A1F3A;--oliva:#5E6230;--oliva2:#87863A;--salvia:#E9EADB;--rosa:#F5E3E8;--celeste:#E6EAF5;--tinta:#1E2350;--mute:#5F5D6B;--suave:#8C8896}
  body.v4{margin:0;background:var(--crema)!important}
  body.v4 .wrap,body.v4 .btnReporte,body.v4 #v3chatb{display:none!important} body.v4 .repFondo{z-index:300} body.v4 .repFondo.oculto{display:none!important} body.v4 .tjFondo{z-index:310}
  #v4{font-family:"DM Sans",system-ui,sans-serif;color:var(--tinta);-webkit-font-smoothing:antialiased;max-width:520px;margin:0 auto;min-height:100vh;background:var(--crema);padding-bottom:calc(92px + env(safe-area-inset-bottom,0px))}
  #v4 *{box-sizing:border-box}
  #v4 button{font:inherit;color:inherit;cursor:pointer}
  #v4 .prodF button{color:#fff}   /* 30/11: el Guardar de Cargar ventas quedaba azul sobre azul */
  #v4 .i{width:22px;height:22px;flex:none}
  #v4 .hd{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 18px 10px;background:var(--crema);border-bottom:1px solid var(--linea)}
  #v4 .hd .marca{display:flex;align-items:center;gap:10px;flex:1;min-width:0;background:none;border:0;padding:0}
  #v4 .hd .semi{width:34px;height:34px;object-fit:contain}
  #v4 .hd .wm{font-weight:700;font-size:23px;letter-spacing:-.6px;line-height:1}
  #v4 .hd .wm b{color:var(--oliva2);font-weight:700}
  #v4 .hd .beta{font-size:9.5px;font-weight:700;letter-spacing:1px;color:var(--vino);border:1px solid var(--vino);border-radius:6px;padding:2px 5px 1px;line-height:1;text-transform:uppercase;margin-left:-2px}
  #v4 .rpb{margin-left:auto;position:relative;height:38px;padding:0 15px;border-radius:999px;border:0;background:#1A2456;color:#fff;font:700 14px/1 inherit;letter-spacing:.01em;cursor:pointer;flex:none} #v4 .rpb .pt{position:absolute;top:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:#E2767C;border:2px solid #fff} #v4 .rpb+.rd{margin-left:0}
  #v4 .rd{width:44px;height:44px;border-radius:50%;border:1px solid var(--linea);background:var(--card);display:grid;place-items:center;position:relative;padding:0}
  #v4 .rd .pt{position:absolute;top:10px;right:11px;width:8px;height:8px;border-radius:50%;background:var(--vino);border:2px solid var(--card)}
  #v4 .av{background:var(--salvia);color:#4B4E25;font-weight:700;font-size:15px;border-color:transparent}
  #v4 .sc{display:none;padding:18px 18px 8px}
  #v4 .sc.on{display:block}
  #v4 h1{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:40px;line-height:1.05;letter-spacing:-1px;margin:6px 0 16px}
  #v4 h2{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:25px;line-height:1.15;letter-spacing:-.4px;margin:0}
  #v4 .tt{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:26px 0 12px}
  #v4 .lk{white-space:nowrap;display:inline-flex;align-items:center;gap:4px;color:var(--vino);font-weight:700;font-size:15px;background:none;border:0;padding:0;text-decoration:none}
  #v4 .lk .i{width:18px;height:18px}
  #v4 .vol{display:inline-flex;align-items:center;gap:8px;color:var(--vino);font-weight:700;font-size:15px;background:none;border:0;padding:4px 0;margin:2px 0 6px}
  #v4 .vol .i{width:19px;height:19px}
  #v4 .pill{display:inline-flex;align-items:center;gap:6px;background:#EEE8DE;color:#3E3D2C;border-radius:10px;padding:6px 11px;font-weight:700;font-size:13.5px;white-space:nowrap}
  #v4 .pill .i{width:16px;height:16px}
  #v4 .hola{display:flex;align-items:center;justify-content:space-between;gap:10px}
  #v4 .hola h1{margin:6px 0}
  #v4 .box{background:var(--card);border:1px solid var(--linea);border-radius:20px;overflow:hidden}
  #v4 .row{display:flex;align-items:center;gap:14px;padding:15px 16px;width:100%;background:none;border:0;text-align:left;text-decoration:none;color:inherit}
  #v4 .row+.row{border-top:1px solid var(--linea)}
  #v4 .row .tx{flex:1;min-width:0}
  #v4 .row b{display:block;font-size:16.5px;font-weight:700;line-height:22px}
  #v4 .row small{display:block;font-size:14.5px;color:var(--mute);line-height:20px;margin-top:2px}
  #v4 .row .go{color:#77727F}
  #v4 .row .go .i{width:19px;height:19px}
  #v4 .tile{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;flex:none;background:var(--salvia);color:#4B4E25}
  #v4 .tile.r{background:var(--rosa);color:var(--vino)} #v4 .tile.c{background:var(--celeste);color:#2E3A7A}
  #v4 .tile .i{width:21px;height:21px}
  #v4 .dia{width:44px;height:48px;border-radius:12px;background:var(--rosa);color:var(--vino);display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;line-height:1}
  #v4 .dia span{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.4px}
  #v4 .dia b{font-family:"Playfair Display",Georgia,serif;font-size:22px;font-weight:700;margin-top:2px;line-height:1;color:var(--vino)}
  #v4 .prox{display:inline-block;background:#EEE8DE;color:#6B6553;border-radius:8px;padding:4px 8px;font-size:12px;font-weight:700;white-space:nowrap}
  #v4 .prox.vivo{background:#E4EBD3;color:#3F5A22;white-space:normal;line-height:1.3}
  #v4 .estado{display:inline-block;background:var(--salvia);color:#4B4E25;border-radius:8px;padding:5px 10px;font-size:13px;font-weight:700}
  #v4 .hero{background:linear-gradient(160deg,#252B5C,#1B2049);color:#fff;border-radius:22px;padding:22px 22px 18px;position:relative;overflow:hidden}
  #v4 .hero .k{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:1.4px;color:#E9EFC0;text-transform:uppercase}
  #v4 .hero .k .i{width:17px;height:17px}
  #v4 .hero .big{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:62px;line-height:1;letter-spacing:-2px;margin:14px 0 6px}
  #v4 .hero .lab{font-size:16px;color:rgba(255,255,255,.88)}
  #v4 .hero .pie{display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(255,255,255,.16);margin-top:18px;padding-top:14px;font-size:14px;color:rgba(255,255,255,.82)}
  #v4 .hero .pie button,#v4 .hero .pie a{display:inline-flex;align-items:center;gap:5px;background:none;border:0;padding:0;color:#E9EFC0;font-weight:700;font-size:15px;text-decoration:none}
  #v4 .hero .pie .i{width:17px;height:17px}
  #v4 .hero .orb{position:absolute;right:18px;top:26px;width:116px;height:116px;border-radius:50%;border:1px solid rgba(233,239,192,.35);display:grid;place-items:center}
  #v4 .hero .orb::after{content:"";position:absolute;inset:12px;border-radius:50%;border:1px dashed rgba(233,239,192,.22)}
  #v4 .hero .orb img{width:70px;height:70px;object-fit:contain;filter:brightness(1.35)}
  #v4 .barra{height:6px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:14px}
  #v4 .barra i{display:block;height:100%;background:#E2E8A8;border-radius:3px}
  #v4 .drop{display:grid;grid-template-columns:1fr 40%;background:#EFE7DA;border-radius:20px;overflow:hidden;border:1px solid var(--linea);min-height:150px}
  #v4 .drop .tx{padding:18px 18px 16px}
  #v4 .drop .kk{font-size:12.5px;font-weight:700;letter-spacing:1.3px;color:#4B4E25;text-transform:uppercase}
  #v4 .drop h3{font-family:"Playfair Display",Georgia,serif;font-size:23px;line-height:1.12;margin:8px 0 12px;font-weight:700}
  #v4 .drop img{width:100%;height:100%;object-fit:cover}
  #v4 .dos{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
  #v4 .bt{white-space:nowrap;display:flex;align-items:center;justify-content:center;gap:9px;height:52px;border-radius:14px;border:1px solid var(--linea);background:var(--card);font-weight:700;font-size:16px;color:var(--tinta);text-decoration:none;padding:0 16px}
  #v4 .bt.n{background:var(--navy);color:#fff;border-color:var(--navy)}
  #v4 .bt.v{background:var(--vino);color:#fff;border-color:var(--vino)}
  #v4 .bt .i{width:20px;height:20px}
  #v4 .seg{display:grid;grid-template-columns:1fr 1fr;background:#EEE8DE;border-radius:16px;padding:5px;margin:4px 0 18px}
  #v4 .seg button{height:46px;border:0;border-radius:12px;background:none;font-weight:600;font-size:16px;color:#5C5868}
  #v4 .seg button.on{background:var(--card);color:var(--tinta);font-weight:700;box-shadow:0 1px 3px rgba(30,35,80,.08)}
  #v4 .semana{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding:6px 10px 14px}
  #v4 .semana button{border:0;background:none;border-radius:12px;padding:8px 0;display:flex;flex-direction:column;align-items:center;gap:4px;position:relative}
  #v4 .semana span{font-size:13px;color:var(--mute)} #v4 .semana b{font-size:19px;font-weight:700}
  #v4 .semana button.on{background:var(--navy);color:#fff} #v4 .semana button.on span{color:#C9CCE6}
  #v4 .semana button.pt::after{content:"";position:absolute;bottom:4px;width:5px;height:5px;border-radius:50%;background:var(--oliva2)}
  #v4 .semana button.on.pt::after{background:#E2E8A8}
  #v4 .mesh{display:flex;align-items:center;justify-content:space-between;padding:14px 18px 4px;font-weight:700;font-size:16px}
  #v4 .mesh button{border:0;background:none;padding:4px;color:var(--mute)}
  #v4 .circ{width:26px;height:26px;border-radius:50%;border:2px solid #B7B1A6;flex:none;background:none;padding:0;display:grid;place-items:center}
  #v4 .circ.ok{background:var(--oliva);border-color:var(--oliva);color:#fff}
  #v4 .circ .i{width:16px;height:16px}
  #v4 details.dsp+details.dsp{border-top:1px solid var(--linea)}
  #v4 details.dsp>summary{list-style:none;cursor:pointer}#v4 details.dsp>summary::-webkit-details-marker{display:none}
  #v4 details.dsp>summary .go .i{transition:transform .2s}#v4 details.dsp[open]>summary .go .i{transform:rotate(90deg)}
  #v4 details.dsp .dspin{border-top:1px solid var(--linea);background:rgba(0,0,0,.015)}
  #v4 .row.tarea{padding:12px 16px;gap:12px}
  #v4 .row.tarea b{font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v4 .row.tarea small{display:flex;align-items:center;gap:5px;font-size:13.5px;margin-top:1px}
  #v4 .row.tarea small .i{width:14px;height:14px;flex:none}
  #v4 .alm{background:var(--card);border:1px solid var(--linea);border-radius:14px;padding:12px 12px 2px;margin:2px 0 12px}
  #v4 .alm .lb{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:700;color:#4B4958;margin:0 0 10px}
  #v4 .alm .lb .i{width:17px;height:17px}
  #v4 .alm .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #v4 .hoja .alm input,#v4 .hoja .alm select{width:100%;border:1px solid var(--linea);border-radius:12px;padding:12px;font:inherit;font-size:16px;background:#fff;color:var(--tinta);margin-bottom:10px;min-width:0}
  #v4 .alm .sac{background:none;border:0;color:var(--vino);font:inherit;font-size:14px;font-weight:600;padding:0 0 10px}
  #v4 .rec2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
  #v4 .rec2 .box .row{padding:14px;gap:12px} #v4 .rec2 .go{display:none}
  #v4 .skills{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  #v4 .sk{background:var(--card);border:1px solid var(--linea);border-radius:18px;padding:14px;text-align:left;display:flex;flex-direction:column;gap:10px;min-height:118px}
  #v4 .sk b{font-size:15.5px;line-height:20px}
  #v4 .sk small{font-size:13px;color:var(--mute);line-height:18px;margin-top:-6px}
  #v4 .sk .pie2{margin-top:auto}
  #v4 .rep{background:linear-gradient(160deg,#252B5C,#1B2049);color:#fff;border-radius:22px;padding:20px 20px 16px}
  #v4 .rep .top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
  #v4 .rep .big{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:58px;line-height:1;letter-spacing:-2px}
  #v4 .rep .lab{font-size:16px;color:rgba(255,255,255,.88);margin-top:6px}
  #v4 .chip{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.13);border-radius:9px;padding:6px 10px;font-weight:700;font-size:14px;color:#E2E8A8;white-space:nowrap}
  #v4 .chip.mal{color:#F4B6C4} #v4 .chip .i{width:16px;height:16px}
  #v4 .cmp{display:grid;grid-template-columns:auto 76px;gap:6px 10px;align-items:center;margin-top:12px;font-size:12.5px;color:rgba(255,255,255,.75)}
  #v4 .cmp i{display:block;height:5px;border-radius:3px;background:#E2E8A8} #v4 .cmp i.p{background:#8F97C9}
  #v4 .rep .sub{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(255,255,255,.16);margin-top:16px;padding-top:14px}
  #v4 .rep .sub>div{min-width:0} #v4 .rep .sub>div+div{border-left:1px solid rgba(255,255,255,.16);padding-left:16px}
  #v4 .rep .n{color:#fff;flex-wrap:wrap;row-gap:4px;display:flex;align-items:center;gap:8px;font-size:30px;font-weight:700;letter-spacing:-1px;line-height:36px;white-space:nowrap}
  #v4 .rep .n small{font-size:14px;letter-spacing:0;opacity:.8}
  #v4 .rep .n .mini{font-size:12px;letter-spacing:0;background:rgba(255,255,255,.13);border-radius:7px;padding:3px 7px;color:#E2E8A8}
  #v4 .rep .n .mini.mal{color:#F4B6C4}
  #v4 .rep .sl{font-size:14.5px;color:rgba(255,255,255,.86);margin-top:2px}
  #v4 .rep .vs{border-top:1px solid rgba(255,255,255,.16);margin-top:14px;padding-top:12px;font-size:12.5px;color:rgba(255,255,255,.75)}
  #v4 .exp{display:flex;gap:14px;align-items:flex-start;padding:16px}
  #v4 .exp p{padding-top:10.5px;margin:0;font-size:15.5px;line-height:23px;color:#3A3848}
  #v4 .exp p b{color:var(--tinta)}
  #v4 .exp .tile{margin-top:-10px}
  #v4 .hacer{background:#EDEEDF;border:1px solid #DFE1C9;border-radius:20px;padding:18px}
  #v4 .hacer .kk{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:1.3px;color:#4B4E25;text-transform:uppercase}
  #v4 .hacer .kk .i{width:17px;height:17px}
  #v4 .hacer h3{font-family:"Playfair Display",Georgia,serif;font-size:27px;line-height:1.12;margin:10px 0 14px;font-weight:700}
  #v4 .hacer .bt{display:inline-flex}
  #v4 .pieR{display:flex;align-items:center;justify-content:space-between;margin-top:18px}
  #v4 .ig{padding:18px}
  #v4 .ig .k{display:flex;align-items:center;gap:10px;font-weight:700;font-size:16px}
  #v4 .ig .k .tile{width:38px;height:38px;border-radius:10px}
  #v4 .ig .k .estado{margin-left:auto}
  #v4 .ig .big{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:56px;line-height:1;letter-spacing:-2px;margin:16px 0 0;display:flex;align-items:baseline;gap:10px}
  #v4 .ig .big small{font-family:"DM Sans",sans-serif;font-size:17px;letter-spacing:0;color:var(--mute);font-weight:500}
  #v4 .bar2{height:9px;border-radius:5px;background:#ECE6DB;overflow:hidden;margin-top:16px} #v4 .bar2 i{display:block;height:100%;background:var(--oliva2);border-radius:5px}
  #v4 .ig .falt{display:flex;align-items:center;justify-content:space-between;margin-top:10px;font-size:14.5px;color:var(--mute)}
  #v4 .dgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #v4 .dt{background:var(--card);border:1px solid var(--linea);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:3px;min-width:0}
  #v4 .dt b{font-size:22px;font-weight:700;letter-spacing:-.5px;line-height:28px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v4 .dt small{font-size:13.5px;color:var(--mute);line-height:18px;margin-bottom:8px}
  #v4 .dt b.ch{font-size:17px}
  #v4 .dd{align-self:flex-start;margin-top:auto;font-size:12px;font-weight:700;background:var(--salvia);color:#4B4E25;border-radius:7px;padding:3px 7px}
  #v4 .dd.mal{background:var(--rosa);color:var(--vino)}
  #v4 .evo{padding:16px 14px 12px} #v4 .bars{display:flex;align-items:flex-end;gap:6px;height:150px}
  #v4 .bars>div{flex:1;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;min-width:0}
  #v4 .bars i{display:block;width:100%;max-width:30px;border-radius:7px 7px 3px 3px;background:var(--oliva2)} #v4 .bars>div:last-child i{background:var(--navy)}
  #v4 .bars span{font-size:11.5px;font-weight:700;color:#4B4958} #v4 .bars small{font-size:11px;color:var(--suave);white-space:nowrap}
  #v4 .c5{background:var(--card);border:1px solid var(--linea);border-radius:20px;padding:16px;margin-top:12px}
  #v4 .c5 .h{display:flex;align-items:center;gap:10px} #v4 .c5 .h b{font-size:16px;flex:1;line-height:1.25} #v4 .c5 .h .tile{margin:0;flex:none}
  #v4 .c5 .vivo{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--oliva);background:var(--salvia);padding:4px 10px;border-radius:999px;white-space:nowrap}
  #v4 .c5 .vivo i{width:7px;height:7px;border-radius:50%;background:#3FA34D;display:block}
  #v4 .c5 .n{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin:14px 0 4px}
  #v4 .c5 .n .v{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:48px;line-height:1;letter-spacing:-1.5px;color:var(--navy)}
  #v4 .c5 .n .l{font-size:15px;color:#5C5A66}
  #v4 .d5{font-size:12.5px;font-weight:700;color:var(--oliva);background:var(--salvia);padding:2px 8px;border-radius:999px;white-space:nowrap} #v4 .d5.mal{color:var(--vino);background:var(--rosa)}
  #v4 .c5 .m{display:grid;grid-template-columns:repeat(auto-fit,minmax(92px,1fr));gap:8px;margin-top:12px}
  #v4 .c5 .m>div{background:var(--crema);border-radius:14px;padding:10px 12px;display:flex;flex-direction:column;gap:2px}
  #v4 .c5 .m b{font-size:17px;white-space:nowrap;color:var(--navy);font-variant-numeric:tabular-nums} #v4 .c5 .m small{font-size:12.5px;line-height:1.3;color:#5C5A66} #v4 .c5 .m .d5{align-self:flex-start;margin-top:4px}
  #v4 .c5 .sin{font-size:13px;color:#5C5A66;margin:10px 2px 0}
  #v4 .lk5{background:none;border:0;padding:0;margin-top:12px;font:inherit;font-size:14px;font-weight:700;color:var(--navy);display:inline-flex;align-items:center;gap:4px;cursor:pointer}
  #v4 .inv5{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding:12px 16px;border-radius:14px;background:var(--navy);color:#fff;font-size:14px} #v4 .inv5 b{font-size:18px}
  #v4 .dsp5{margin-top:16px} #v4 .dsp5 summary{list-style:none;display:flex;align-items:center;gap:10px;padding:14px 16px;border:1px solid var(--linea);border-radius:16px;background:var(--card);font-weight:700;cursor:pointer}
  #v4 .dsp5 summary::-webkit-details-marker{display:none} #v4 .dsp5 summary span{flex:1} #v4 .dsp5[open] summary{border-radius:16px 16px 0 0} #v4 .dsp5 .box{border-radius:0 0 16px 16px;border-top:0;margin-top:0}
  #v4 .e5{padding:16px;margin-top:12px} #v4 .e5 .h5 b{display:block;font-size:16px} #v4 .e5 .h5 small{font-size:13px;color:#5C5A66}
  #v4 .bars5{display:flex;align-items:flex-end;gap:6px;height:170px;margin-top:14px}
  #v4 .bars5>div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:0}
  #v4 .bars5 i{display:block;width:100%;max-width:34px;background:#D9D6C3;border-radius:6px 6px 2px 2px} #v4 .bars5 .ul i{background:var(--navy)}
  #v4 .bars5 .v{font-size:11.5px;font-weight:700;color:var(--navy);margin-bottom:4px} #v4 .bars5 .f{font-size:10.5px;color:#8A8697;margin-top:6px;white-space:nowrap}
  #v4 .bars5 .c{font-size:10px;letter-spacing:-.2px;font-weight:700;color:var(--vino);margin-top:2px;white-space:nowrap}
  #v4 .sub2{font-size:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#4B4E25;margin:18px 2px 10px}
  #v4 .bars.mini{height:64px;gap:4px;margin-top:16px} #v4 .bars.mini i{border-radius:4px 4px 2px 2px;max-width:none}
  #v4 .pie3{margin:10px 2px 0;font-size:13px;color:var(--suave)}
  #v4 .pb{display:block;height:5px;border-radius:3px;background:#ECE6DB;margin-top:7px;overflow:hidden} #v4 .pb i{display:block;height:100%;background:var(--oliva2)}
  #v4 .falt b{color:var(--tinta)}
  #v4 .cta4 .c1{display:flex;align-items:center;gap:14px;padding:16px 16px 12px}
  #v4 .cta4 .c1 .tx{flex:1;min-width:0} #v4 .cta4 .c1 b{display:block;font-size:16.5px;line-height:22px} #v4 .cta4 .c1 small{display:block;font-size:14.5px;color:var(--mute);line-height:20px;margin-top:2px}
  #v4 .estado.mal{background:var(--rosa);color:var(--vino)}
  #v4 .led{display:inline-block;width:8px;height:8px;border-radius:50%;background:#5E8A3A;margin-right:6px;vertical-align:1px} #v4 .estado.mal .led{background:var(--vino)}
  #v4 .cta4 .cn{display:flex;flex-wrap:wrap;gap:6px;padding:0 16px 12px} #v4 .cta4 .cn span{background:#EEE8DE;border-radius:8px;padding:5px 9px;font-size:13px;font-weight:600;color:#4B4958}
  #v4 .cta4 .c2{padding:0 16px} #v4 .cta4 .dt{background:#F6F1EA} #v4 .cta4 .dt.hi{background:var(--navy);border-color:var(--navy)} #v4 .cta4 .dt.hi b{color:#fff} #v4 .cta4 .dt.hi small{color:#C9CCE6}
  #v4 .cta4 .dt small{margin-bottom:0}
  #v4 .cta4 .como{margin:12px 16px 10px;font-size:14px;line-height:21px;color:var(--mute)}
  #v4 .cmp4 .c1{display:flex;align-items:center;gap:14px;padding:16px 16px 12px} #v4 .cmp4 .c1 .tx{flex:1;min-width:0} #v4 .cmp4 .c1 b{display:block;font-size:16.5px;line-height:22px} #v4 .cmp4 .c1 small{display:block;font-size:14px;color:var(--mute);line-height:20px;margin-top:2px}
  #v4 .cmp4 .c2{padding:0 16px} #v4 .cmp4 .dt{background:#F6F1EA} #v4 .cmp4 .dt.hi{background:var(--navy);border-color:var(--navy)} #v4 .cmp4 .dt.hi b{color:#fff} #v4 .cmp4 .dt.hi small{color:#C9CCE6} #v4 .cmp4 .dt small{margin-bottom:0}
  #v4 .ctrow{flex-wrap:wrap} #v4 .ctt{all:unset;flex:1;min-width:0;cursor:pointer;display:block} #v4 .ctt b{display:block} #v4 .ctt small{display:block}
  #v4 .ctdet{flex:0 0 100%;margin-top:10px;background:#F6F1EA;border-radius:14px;padding:12px 14px} #v4 .ctd{display:flex;gap:10px;padding:5px 0;font-size:14px;border-bottom:1px solid rgba(0,0,0,.05)} #v4 .ctd:last-of-type{border-bottom:0}
  #v4 .ctd span{flex:0 0 92px;color:#8A8478} #v4 .ctd b{flex:1;min-width:0;font-weight:500;word-break:break-word}
  #v4 .ctacc{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-top:10px} #v4 .ctacc .bt{height:38px;padding:0 14px;font-size:14px}
  #v4 .ctform label{display:block;font-size:12px;color:#8A8478;margin-top:8px} #v4 .ctform input,#v4 .ctform textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;font:inherit;font-size:15px;padding:9px 11px;border:1px solid var(--linea);border-radius:10px;background:#fff}
  #v4 .cmp4 .pub{margin:14px 16px 0;border-top:1px solid var(--linea)} #v4 .cmp4 .pub .row{padding:13px 0;gap:12px;align-items:flex-start} #v4 .cmp4 .pub .tx b{font-size:15px;line-height:21px} #v4 .cmp4 .pub .tx small{display:block;font-size:13.5px;line-height:19px;color:var(--mute);margin-top:2px}
  #v4 .cmp4 .pub .costo{text-align:right;flex:none} #v4 .cmp4 .pub .costo b{display:block;font-size:16px;line-height:21px} #v4 .cmp4 .pub .costo small{display:block;font-size:12.5px;line-height:18px;color:var(--mute)}
  #v4 .cmp4 .sub2{margin:16px 0 0}
  #v4 .cmp4 details{margin:14px 16px 0;border-top:1px solid var(--linea)} #v4 .cmp4 summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:14px 0 2px;font-weight:700;font-size:15px;color:var(--vino)} #v4 .cmp4 summary::-webkit-details-marker{display:none}
  #v4 .cmp4 summary svg{transition:transform .2s} #v4 .cmp4 details[open] summary svg{transform:rotate(90deg)}
  #v4 .cmp4 .gt{font-size:13.5px;font-weight:700;color:var(--tinta);margin:12px 0 2px} #v4 .cmp4 .gsv{display:block;width:100%;height:auto} #v4 .cmp4 .gn{font-size:12.5px;line-height:18px;color:var(--suave);margin:6px 0 0}
  #v4 .cmp4 .pie4{font-size:12.5px;line-height:18px;color:var(--suave);padding:12px 16px 16px}
  #v4 .dest{background:linear-gradient(160deg,#252B5C,#1B2049);color:#fff;border-radius:22px;padding:18px 18px 16px;margin-top:4px}
  #v4 .dest .k,#v4 .mesp .k{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#E2E8A8}
  #v4 .dest .k .i{width:17px;height:17px} #v4 .dest .k span{margin-left:auto;color:rgba(255,255,255,.7);letter-spacing:.5px}
  #v4 .dest .g,#v4 .mesp .g{display:grid;grid-template-columns:1fr 1fr;gap:16px 14px;margin-top:14px}
  #v4 .dest b,#v4 .mesp b{display:block;font-family:"Playfair Display",Georgia,serif;font-size:30px;line-height:34px;letter-spacing:-.5px}
  #v4 .dest small,#v4 .mesp small{display:block;font-size:14px;color:rgba(255,255,255,.85);line-height:19px;margin-top:2px}
  #v4 .dest em{display:inline-block;font-style:normal;font-size:12px;font-weight:700;background:rgba(255,255,255,.13);color:#E2E8A8;border-radius:7px;padding:3px 7px;margin-top:6px} #v4 .dest em.mal{color:#F4B6C4}
  #v4 .mesp{background:var(--navy);color:#fff;border-radius:22px;padding:18px;margin-top:14px} #v4 .mesp .k{color:#fff}
  #v4 .mesp p{margin:16px 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,.16);font-size:14px;line-height:21px;color:rgba(255,255,255,.82)}
  #v4 .perh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:26px 0 10px} #v4 .perh span{font-size:12.5px;font-weight:700;letter-spacing:1.2px;color:#5C5868;text-transform:uppercase;white-space:nowrap}
  #v4 .redes{display:flex;gap:8px;margin-bottom:12px;overflow-x:auto} #v4 .redes button{flex:1;min-width:max-content;height:44px;border-radius:22px;border:1px solid var(--linea);background:var(--card);font-size:15.5px;color:#4B4958;padding:0 16px}
  #v4 .redes button.on{background:var(--vino);border-color:var(--vino);color:#fff;font-weight:700}
  #v4 .pbig{background:var(--card);border:1px solid var(--linea);border-radius:20px;padding:16px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:center}
  #v4 .pbig .n{font-family:"Playfair Display",Georgia,serif;font-weight:700;font-size:40px;line-height:44px;letter-spacing:-1px}
  #v4 .pbig small{display:block;font-size:15px;color:var(--mute)} #v4 .pbig em{display:inline-flex;align-items:center;gap:4px;font-style:normal;font-weight:700;font-size:15px;color:#4E7A2C;margin-top:12px} #v4 .pbig em.mal{color:var(--vino)} #v4 .pbig em .i{width:17px;height:17px}
  #v4 .pbig p{margin:2px 0 0;font-size:14px;color:var(--suave)} #v4 .pbig .sp svg{width:100%;height:96px;display:block}
  #v4 .pm{background:var(--card);border:1px solid var(--linea);border-radius:18px;padding:14px;display:flex;flex-direction:column}
  #v4 .pm b{font-family:"Playfair Display",Georgia,serif;font-size:26px;line-height:30px;letter-spacing:-.5px;white-space:nowrap} #v4 .pm small{font-size:13.5px;color:var(--mute);line-height:18px}
  #v4 .bb{display:flex;align-items:flex-end;gap:5px;height:56px;margin-top:14px} #v4 .bb i{flex:1;border-radius:4px 4px 2px 2px;display:block}
  #v4 .todo4{margin-top:22px;background:var(--card);border:1px solid var(--linea);border-radius:20px;overflow:hidden} #v4 .todo4>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;padding:16px;font-weight:700;font-size:16px;color:var(--vino)} #v4 .todo4>summary::-webkit-details-marker{display:none} #v4 .todo4>summary svg{transition:transform .2s} #v4 .todo4[open]>summary svg{transform:rotate(90deg)}
  #v4 .todo4 #app{padding:0 12px 16px;overflow:hidden} #v4 .todo4 #app svg.linea{max-width:100%} #v4 .todo4 #app details.hist{overflow-x:auto} #v4 .todo4 #app .ventaBox input,#v4 .todo4 #app .ventaBox select,#v4 .todo4 #app .ventaBox label,#v4 .todo4 #app .ventaBox .vmon{max-width:100%;box-sizing:border-box} #v4 .todo4 #app h1{font-size:24px;margin:4px 0} #v4 .todo4 #app h2{font-size:20px;margin:22px 0 4px}
  #v4 .v4clasico .ventaBox{background:var(--card);border:1px solid var(--linea);border-radius:18px;padding:16px;margin-bottom:12px;font-family:inherit}
  #v4 .cv4{background:var(--card);border:1px solid var(--linea);border-radius:20px;padding:16px 14px 12px;margin-bottom:12px} #v4 .cv4 .ct{font-weight:700;font-size:16px;line-height:22px;padding:0 4px} #v4 .cv4 svg{width:100%;height:auto;display:block;margin-top:6px} #v4 .cv4 p{margin:6px 4px 0;font-size:13.5px;line-height:19px;color:var(--mute)}
  #v4 .costo{text-align:right;flex:none} #v4 .costo b{font-size:17px} #v4 .costo small{font-size:12.5px}
  #v4 .hall{display:flex;gap:14px;align-items:flex-start;padding:16px}
  #v4 .hall .tile{margin-top:0} #v4 .hall>span:last-child{padding-top:8px} #v4 .hall b{display:block;font-size:16.5px;line-height:22px} #v4 .hall p{margin:3px 0 0;font-size:15px;line-height:22px;color:#4B4958}
  #v4 .hall+.hall{border-top:1px solid var(--linea)}
  #v4 .forHero{background:linear-gradient(150deg,#5B6234,#3F4526);color:#fff;border-radius:22px;padding:22px;position:relative;overflow:hidden}
  #v4 .forHero h3{font-family:"Playfair Display",Georgia,serif;font-size:30px;line-height:1.1;margin:0;font-weight:700}
  #v4 .forHero .n{font-size:30px;font-weight:700;margin-top:10px} #v4 .forHero .n small{font-size:15px;font-weight:500;opacity:.9;margin-left:6px}
  #v4 .forHero .barra{background:rgba(255,255,255,.2)}
  #v4 .forHero .decor{position:absolute;right:-18px;top:-10px;width:160px;opacity:.18}
  #v4 .seguir{display:grid;grid-template-columns:130px 1fr;background:var(--card);border:1px solid var(--linea);border-radius:20px;overflow:hidden;text-align:left;padding:0;width:100%}
  #v4 .seguir img{width:100%;height:100%;object-fit:cover;min-height:120px}
  #v4 .seguir .tx{padding:16px}
  #v4 .seguir .kk{font-size:11.5px;font-weight:700;letter-spacing:1.2px;color:#4B4E25;text-transform:uppercase}
  #v4 .seguir h3{font-family:"Playfair Display",Georgia,serif;font-size:21px;line-height:1.15;margin:6px 0 8px;font-weight:700}
  #v4 .acc{border-top:1px solid var(--linea)}
  #v4 .acc .cl{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 16px 11px 74px;font-size:14.5px;color:#4B4958;width:100%;background:none;border:0;text-align:left}
  #v4 .acc .cl+.cl{border-top:1px solid #F1ECE3}
  #v4 .acc .cl .i{width:17px;height:17px;color:var(--vino)}
  #v4 .video{position:relative;border-radius:20px;overflow:hidden;background:#000;aspect-ratio:16/10}
  #v4 .video img,#v4 .video iframe{width:100%;height:100%;object-fit:cover;border:0;display:block}
  #v4 .video button{position:absolute;inset:0;margin:auto;width:70px;height:70px;border-radius:50%;background:var(--navy);border:3px solid rgba(255,255,255,.85);color:#fff;display:grid;place-items:center}
  #v4 .video button .i{width:28px;height:28px;margin-left:4px}
  #v4 .tres{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
  #v4 .tres .bt{height:48px;font-size:15px;padding:0 8px;gap:7px}
  #v4 .apl{background:linear-gradient(160deg,#252B5C,#1B2049);color:#fff;border-radius:20px;padding:18px 20px;margin-top:14px}
  #v4 .apl .kk{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:1.3px;color:#E2E8A8}
  #v4 .apl .kk .i{width:17px;height:17px}
  #v4 .apl .row0{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-top:12px}
  #v4 .apl .v{font-family:"Playfair Display",Georgia,serif;font-size:46px;font-weight:700;line-height:1;letter-spacing:-1px} #v4 .apl .v small{font-family:"DM Sans",sans-serif;font-size:16px;font-weight:700;margin-right:6px;letter-spacing:0}
  #v4 .apl .l{font-size:15px;color:rgba(255,255,255,.88);margin-top:6px}
  #v4 .apl .pie{display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.16);margin-top:14px;padding-top:12px;font-size:13.5px;color:rgba(255,255,255,.75)}
  #v4 .apl .pie a{color:#E2E8A8;font-weight:700;font-size:15px;text-decoration:none;display:inline-flex;align-items:center;gap:4px}
  #v4 .buscar{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--linea);border-radius:16px;padding:0 16px;height:54px;margin-bottom:14px}
  #v4 .buscar input{flex:1;border:0;background:none;font:inherit;font-size:16px;outline:none;color:var(--tinta)}
  #v4 .dcard{background:var(--card);border:1px solid var(--linea);border-radius:20px;overflow:hidden}
  #v4 .dcard img{width:100%;height:190px;object-fit:cover;display:block}
  #v4 .dcard .tx{padding:16px 20px 20px}
  #v4 .dcard .kk{font-size:12.5px;font-weight:700;letter-spacing:1.3px;color:#4B4E25;text-transform:uppercase}
  #v4 .dcard h3{font-family:"Playfair Display",Georgia,serif;font-size:32px;line-height:1.08;margin:8px 0 14px;font-weight:700}
  #v4 .dcard .bts{display:flex;gap:10px} #v4 .dcard .bt{height:48px}
  #v4 .chips{display:flex;flex-wrap:wrap;gap:8px} #v4 .chips a{background:#EEE8DE;border-radius:9px;padding:7px 11px;font-weight:700;font-size:13.5px;color:#3E3D2C;text-decoration:none}
  #v4 .perfil{display:flex;align-items:center;gap:16px;padding:18px}
  #v4 .perfil .avg{width:64px;height:64px;border-radius:50%;background:var(--salvia);color:#4B4E25;display:grid;place-items:center;font-weight:700;font-size:22px;flex:none}
  #v4 .perfil b{font-size:18px} #v4 .perfil small{display:block;color:var(--mute);font-size:15px;margin-top:2px}
  #v4 .salir{display:inline-flex;align-items:center;gap:8px;color:var(--vino);font-weight:700;font-size:15.5px;margin-top:20px;text-decoration:none}
  #v4 .salir .i{width:19px;height:19px}
  #v4 .vacio{padding:18px;color:var(--mute);font-size:15px;line-height:22px}
  #v4 nav.v4n{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(253,251,248,.97);backdrop-filter:blur(10px);border-top:1px solid var(--linea);display:grid;grid-template-columns:repeat(4,1fr);padding:8px 8px calc(8px + env(safe-area-inset-bottom,0px));max-width:520px;margin:0 auto}
  #v4 nav.v4n button{border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:14px;color:#5C5868;font-weight:500;padding:0}
  #v4 nav.v4n button span.ic{width:62px;height:38px;border-radius:19px;display:grid;place-items:center}
  #v4 nav.v4n button.on{color:var(--vino);font-weight:700} #v4 nav.v4n button.on span.ic{background:var(--rosa)}
  #v4 .hoja{position:fixed;inset:0;z-index:60;background:rgba(20,22,40,.45);display:flex;align-items:flex-end;justify-content:center}
  #v4 .hoja .cj{background:var(--crema);width:100%;max-width:520px;max-height:88vh;overflow:auto;border-radius:24px 24px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom,0px))}
  #v4 .hoja h2{margin-bottom:12px}
  #v4 .hoja .cerrar{float:right;width:40px;height:40px;border-radius:50%;border:0;background:#EEE8DE;font-size:22px;line-height:40px;padding:0}
  #v4 .hoja input,#v4 .hoja textarea{width:100%;border:1px solid var(--linea);border-radius:14px;padding:14px;font:inherit;font-size:16px;background:var(--card);color:var(--tinta);margin-bottom:10px}
  #v4 .msgs{display:flex;flex-direction:column;gap:10px;min-height:200px;max-height:52vh;overflow:auto;margin:6px 0 12px}
  #v4 .msg{max-width:86%;padding:11px 14px;border-radius:16px;font-size:15px;line-height:22px;white-space:pre-wrap}
  #v4 .msg.ia{background:var(--card);border:1px solid var(--linea);align-self:flex-start} #v4 .msg.yo{background:var(--navy);color:#fff;align-self:flex-end}
  #v4 .chatf{display:flex;gap:8px} #v4 .chatf input{margin:0;flex:1} #v4 .chatf button{width:54px;border:0;border-radius:14px;background:var(--navy);color:#fff;display:grid;place-items:center}
  #v4 .nota{font-size:13px;color:var(--suave);margin-top:14px;text-align:right}
  #v4 .cnv{min-width:0;overflow:hidden;background:var(--card);border:1px solid var(--linea);border-radius:20px;padding:18px 16px 16px;margin-top:14px}
  #v4 .cnv .nr{width:30px;height:30px;border-radius:50%;background:var(--navy);color:#fff;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center}
  #v4 .cnv h3{font-size:18px;line-height:1.28;margin:12px 0 0}
  #v4 .cnv .og{font-size:13.5px;color:var(--mute);margin-top:3px}
  #v4 .cnv .cvd{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
  #v4 .cnv .cvd div{background:var(--salvia);border-radius:13px;padding:11px 12px}
  #v4 .cnv .cvd div:first-child{grid-column:1 / -1;background:var(--navy);color:#fff}
  #v4 .cnv .cvd span{display:block;font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.7}
  #v4 .cnv .cvd b{display:block;font-size:15px;line-height:1.3;margin-top:5px}
  #v4 .cnv .cvd small{display:block;font-size:12.5px;opacity:.75;margin-top:2px}
  #v4 .cnv .pq{font-size:15px;line-height:1.45;margin-top:14px}
  #v4 .cnv .pr{font-size:14px;line-height:1.45;color:var(--mute);margin-top:10px}
  #v4 .cnv .pr span{display:block;font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--oliva);margin-bottom:4px}
  #v4 .cnv .ba{display:flex;align-items:center;justify-content:center;gap:8px;background:var(--vino);color:#fff;text-decoration:none;font-weight:700;font-size:15px;height:48px;border-radius:14px;margin-top:14px}
  #v4 .cnv .vf{display:block;width:100%;font-size:12px;color:var(--suave);text-align:center;margin-top:8px}
  #v4 .cnv .cvk{margin-top:14px}
  #v4 .cnv .cvk>span{display:block;font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--oliva)}
  #v4 .cnv .cvk>small{display:block;font-size:12.5px;color:var(--mute);margin:3px 0 8px}
  #v4 .cnv .cvk textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14px;line-height:1.45;padding:11px 12px;background:#F4F1EA;border:1px solid #ddd6c8;border-radius:12px;resize:vertical;color:var(--tinta)}
  #v4 .cnv .cvk details{margin-top:8px;font-size:13.5px}
  #v4 .cnv .cvk summary{font-weight:700;cursor:pointer;color:var(--navy)}
  #v4 .cnv .cvk details p{white-space:pre-wrap;line-height:1.45;color:var(--mute);margin:8px 0 0}
  #v4 .cnv .cvl{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  #v4 .cnv .cvl a{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--navy);text-decoration:none;border:1px solid var(--linea);border-radius:999px;padding:8px 12px;max-width:100%}
  #v4 .cnv .cvl a svg{width:13px;height:13px;flex:none}

  #v4 svg.i6 .o{fill:#7E8034;stroke:none}#v4 svg.i6 .o2{fill:#5F6228;stroke:none}#v4 svg.i6 .r{fill:#C46A64;stroke:none}#v4 svg.i6 .r2{fill:#A2504D;stroke:none}
  #v4 svg.i6 .c{fill:#FBF6EC;stroke:#D6C7AD;stroke-width:1.5}#v4 svg.i6 .c2{fill:#E3D6C1;stroke:none}
  #v4 svg.i6 .lo{fill:none;stroke:#7E8034;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
  #v4 svg.i6 .lr{fill:none;stroke:#C46A64;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}
  #v4 svg.i6 .lc{fill:none;stroke:#FBF6EC;stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}
  #v4 .im5{display:block;width:52px!important;height:52px!important;flex:none}
  #v4 .p5hk .im5{width:62px!important;height:62px!important;margin-left:-4px}
  #v4 .p5pk .im5{width:46px!important;height:46px!important}
  #v4 .p5tr .em .im5.tk5{width:40px!important;height:40px!important}
  #v4 .p5tr .em{flex:0 0 44px!important}
  #v4 h2.p5h2i{display:flex;align-items:center;gap:8px}
  #v4 .im5.h{width:34px!important;height:34px!important}
  #v4 .im5.c{width:28px!important;height:28px!important}
  #v4 .im5.w{width:56px!important;height:56px!important}
  #v4 .i5w{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:14px;background:var(--t);flex:none}
  #v4 svg.i5{width:30px!important;height:30px!important;display:block}
  #v4 svg.i5 .f{fill:#fff;fill-opacity:.85;stroke:none}
  #v4 svg.i5 .s{fill:none;stroke:#1E2350;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
  #v4 .p5tr .em .i5w{width:38px;height:38px;border-radius:12px}
  #v4 .p5tr .em svg.i5{width:26px!important;height:26px!important}
  #v4 .p5pk .i5w{width:38px;height:38px;border-radius:12px;filter:saturate(.6)}
  #v4 .p5pk svg.i5{width:26px!important;height:26px!important}
  #v4 .p5h{position:relative;padding:4px 0 6px}
  #v4 .p5h h1{margin:0}
  #v4 .p5h .qn{font-size:18px;font-weight:700;margin-top:2px}
  #v4 .p5h svg.sol{position:absolute;right:-6px;top:-8px;width:104px;height:104px}
  #v4 .p5c{background:var(--card);border:1px solid var(--linea);border-radius:22px;padding:18px 16px;margin-top:16px;box-shadow:0 1px 0 #EDE6DA}
  #v4 .p5t{display:flex;align-items:center;justify-content:space-between;gap:10px}
  #v4 .p5t h2{font-family:"Playfair Display",Georgia,serif;font-size:23px;line-height:1.1;margin:0;white-space:nowrap}
  #v4 .p5pill{white-space:nowrap;flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:99px;background:var(--salvia);border:0;font:700 14px/1 "DM Sans";color:var(--navy)}
  #v4 .p5pill svg{width:16px;height:16px}
  #v4 .p5cnt{display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:99px;background:var(--rosa);color:var(--vino);font:700 13.5px/1 "DM Sans"}
  #v4 .p5m{display:grid;grid-template-columns:1fr 1fr;margin-top:14px}
  #v4 .p5m>button{background:none;border:0;text-align:left;padding:0 12px 2px 0;min-width:0;cursor:pointer;color:inherit}
  #v4 .p5m>button:nth-child(2n){padding:0 0 2px 14px;border-left:1px solid var(--linea)}
  #v4 .p5m>button:nth-child(n+3){margin-top:16px}
  #v4 .p5m .ic{display:flex;align-items:center;justify-content:space-between;height:40px}
  #v4 .p5m .ic .e{font-size:30px;line-height:1}
  #v4 .p5m .ic svg.p5igi{width:36px;height:36px;padding:0}
  #v4 .p5m .ok{width:30px;height:30px;border-radius:50%;background:var(--oliva2);color:#fff;display:flex;align-items:center;justify-content:center}
  #v4 .p5m .ok svg{width:17px;height:17px}
  #v4 .p5m .pcn{font:700 15px/1 "DM Sans";color:var(--oliva)}
  #v4 .p5m .n{font:700 34px/1.05 "Playfair Display",Georgia,serif;margin-top:8px;letter-spacing:-.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v4 .p5m .l{font-size:15px;font-weight:700;margin-top:4px;line-height:1.25}
  #v4 .p5m .mt{font-size:14px;color:var(--mute);margin-top:2px}
  #v4 .p5m .bar{height:8px;border-radius:99px;background:#ECE6DA;margin-top:10px;overflow:hidden}
  #v4 .p5m .bar i{display:block;height:100%;border-radius:99px;background:var(--oliva2)}
  #v4 .p5vac{font-size:15px;color:var(--mute);line-height:1.45;margin-top:12px}
  #v4 .p5tar{background:var(--card);border:1px solid var(--linea);border-radius:20px;margin-top:12px;overflow:hidden}
  #v4 .p5tr{display:flex;align-items:center;gap:12px;padding:13px 14px 13px 0;border-top:1px solid var(--linea)}
  #v4 .p5tr:first-child{border-top:0}
  #v4 .p5tr .lin{flex:0 0 4px;align-self:stretch;margin:4px 0;border-radius:0 4px 4px 0;background:var(--oliva2)}
  #v4 .p5tr .circ{flex:0 0 26px;width:26px;height:26px;border-radius:50%;border:2px solid #BDB6A9;background:#fff;display:flex;align-items:center;justify-content:center;padding:0}
  #v4 .p5tr .circ.ok{background:var(--oliva2);border-color:var(--oliva2);color:#fff}
  #v4 .p5tr .em{flex:0 0 38px;display:flex}
  #v4 .p5tr .tx{flex:1;min-width:0;background:none;border:0;padding:0;text-align:left;color:inherit}
  #v4 .p5tr .tx b{display:block;font-size:16px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v4 .p5tr .tx small{display:block;font-size:13.5px;color:var(--mute);margin-top:2px}
  #v4 .p5tr .go{flex:0 0 auto;background:none;border:0;padding:4px;color:var(--navy)}
  #v4 .p5nt{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:52px;margin-top:14px;border:0;border-radius:99px;background:var(--vino);color:#fff;font:700 18px/1 "DM Sans"}
  #v4 .p5nt svg{width:20px;height:20px}
  #v4 .p5ag{background:#EFEDF7;border:1px solid #E3E0F0;border-radius:20px;padding:16px 14px 14px;margin-top:12px}
  #v4 .p5ag .mh{display:flex;align-items:center;justify-content:space-between}
  #v4 .p5ag .mh b{display:flex;align-items:center;gap:10px;font-size:18px}
  #v4 .p5ag .mh b span{font-size:22px;line-height:1}
  #v4 .p5ag .mh button{background:none;border:0;padding:6px;color:var(--navy)}
  #v4 .p5ag .semana{margin-top:12px}
  #v4 .p5ag .pie{border-top:1px solid #DCD8EA;margin-top:12px;padding-top:12px;font-size:15px;color:var(--mute);text-align:center}
  #v4 .p5ag .pie .row{text-align:left}
  #v4 .p5w{background:var(--card);border:1px solid var(--linea);border-radius:22px;padding:10px;margin-top:12px}
  #v4 .p5w .pv{position:relative;height:178px;border-radius:14px;overflow:hidden;background:#EDE6DA}
  #v4 .p5wb{display:flex;align-items:center;gap:16px;background:var(--salvia);border-radius:14px;padding:14px 16px;margin-bottom:4px}
  #v4 .p5wb svg{width:104px;height:62px;flex:none}
  #v4 .p5wb b{display:block;font-size:17px}
  #v4 .p5wb small{display:block;font-size:14px;color:var(--mute);margin-top:3px}
  #v4 .p5w .row{padding-left:4px;padding-right:4px}
  #v4 .p5w .pv img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
  #v4 .p5w .lnk{display:flex;align-items:center;gap:12px;padding:12px 6px 10px;text-decoration:none;color:inherit;border-bottom:1px solid var(--linea)}
  #v4 .p5w .lnk .g{flex:0 0 44px;height:44px;border-radius:14px;background:var(--celeste);display:flex;align-items:center;justify-content:center}
  #v4 .p5w .lnk .tx{flex:1;min-width:0}
  #v4 .p5w .lnk b{display:block;font-size:17px}
  #v4 .p5w .lnk small{display:block;font-size:14px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #v4 .p5w .vis{display:flex;align-items:center;gap:12px;padding:12px 6px 4px}
  #v4 .p5w .vis .n{font:700 38px/1 "Playfair Display",Georgia,serif}
  #v4 .p5w .vis small{flex:1;font-size:15px;color:var(--mute)}
  #v4 .p5w .vis a{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:12px;background:var(--vino);color:#fff;text-decoration:none;font:700 16px/1 "DM Sans"}
  #v4 .p5w .vis a svg{width:18px;height:18px}
  #v4 .p5hg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
  #v4 .p5hk{background:var(--card);border:1px solid var(--linea);border-top:5px solid var(--cc);border-radius:16px;padding:14px 12px 12px;text-align:left;display:flex;flex-direction:column;min-width:0;color:inherit;font:inherit}
  #v4 .p5hk .e{font-size:34px;line-height:1}
  #v4 .p5hk b{font-size:18px;margin-top:10px;line-height:1.2}
  #v4 .p5hk small{font-size:14px;color:var(--mute);line-height:1.3;margin-top:3px;flex:1}
  #v4 .p5hk .bt5{display:flex;align-items:center;justify-content:center;height:38px;border-radius:10px;background:var(--cc);color:#fff;font:700 15px/1 "DM Sans";margin-top:12px}
  #v4 .p5px{display:flex;align-items:center;gap:12px;margin:20px 2px 0;font:700 15px/1 "DM Sans";color:var(--oliva)}
  #v4 .p5px:after{content:"";flex:1;height:1px;background:var(--linea)}
  #v4 .p5pg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
  #v4 .p5pk{background:var(--card);border:1px solid var(--linea);border-radius:14px;padding:12px 4px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;color:inherit;font:inherit}
  #v4 .p5pk .e{font-size:24px;line-height:1}
  #v4 .p5pk b{font-size:12.5px;line-height:1.2}
  `;

  // ---------- estado ----------
  let D=null, TAB=LS('tab')||'inicio', SUBM=LS('subm')||'reporte', SUBF=LS('subf2')||'drops', DROPS=[], TJ=null, CTA=null, FECHAS=[], WEBS=[], NOT=[], DIA_SEL=null, WL_I=null, CHAT=[], USOW=null, USOD=[], STK=null, CONT=null, CONV=null, CONVA=null, WINFO={}, LANDT=null;
  // 31/12 (Agus): las clases viven en el Aula (vm.semillaredes.com/aula). Acá va solo el programa; los videos no se listan en la app.
  const CLASES=[['Modelo de negocio','maletin',[['f01','Presentación de la Formación Semilla'],['f02','Cómo pensar un proyecto artístico como un negocio digital'],['f03','Cómo pensar un producto como artista'],['f04','Cómo ordenar objetivos, propuesta y próximos pasos'],['f05','El Excel de negocio']]],
    ['Comunicación','burbuja',[['f06','Comunicar identidad'],['f07','Comunicar producto'],['f08','Cómo pensar contenidos de forma sostenible']]],
    ['Publicidad','megafono',[['f09','Campaña de lanzamiento: Spotify, Meta y YouTube'],['f10','Configurar Ads Manager y Business Manager'],['f11','Campaña para conseguir seguidores'],['f12','Campaña de productos'],['f13','Métricas y proyectiva']]]];
  /* Entrada al Aula sin clave: si la persona entró a la app con su Gmail o su código, va con esa misma sesión. */
  const urlAula=()=>{ let t=''; try{ const x=JSON.parse(localStorage.getItem('sb-fdrxsjphlvvwwknnrjtx-auth-token')||'null'); if(x&&x.access_token&&x.expires_at&&x.expires_at*1000>Date.now()+60000) t=x.access_token; }catch(e){} return 'https://vm.semillaredes.com/aula/'+(t?'#sso='+t:''); };
  const TODAS=[]; CLASES.forEach(([m,ic,L])=>L.forEach(([id,t])=>TODAS.push({id,t,m,n:TODAS.length+1})));
  const hechas=()=>{ try{ return JSON.parse(LS('hechas')||'[]'); }catch(e){ return []; } };

  // ---------- datos ----------
  function metricas(){
    const R=(D.reportes||[]).filter(r=>r.metricas).slice().sort((a,b)=>a.hasta<b.hasta?-1:1);
    R.forEach(r=>{ const m=r.metricas; if(m.ig_conv==null&&Number(m.ig_visitas)>0&&m.ig_followers_nuevos!=null) m.ig_conv=Math.round(Number(m.ig_followers_nuevos)*1000/Number(m.ig_visitas))/10;
      const wc=m.stm_wl_campana&&m.stm_wl_campana.wishlists; if(m.stm_conv==null&&wc!=null&&Number(m.stm_visitas)>0) m.stm_conv=Math.round(Number(wc)*1000/Number(m.stm_visitas))/10; });   // 1/12 (Agus, Spam): tasa de conversión de la campaña de Steam = wishlists de la campaña ÷ visitas a Steam desde los anuncios   // 18/11 (Agus): tasa de conversión = seguidores nuevos ÷ visitas al perfil
    const U=(R[R.length-1]||{}).metricas||{}, prev=R.slice(-5,-1).map(r=>r.metricas||{});
    const prom=k=>{ const v=prev.map(m=>Number(m[k])).filter(x=>!isNaN(x)&&x!==0); return v.length?v.reduce((a,b)=>a+b,0)/v.length:null; };
    const ult=k=>{ for(let i=R.length-1;i>=0;i--){ const v=(R[i].metricas||{})[k]; if(v!=null) return Number(v); } return null; };
    const inf=[...R].reverse().map(r=>r.metricas.informe).find(Boolean)||null;
    return {R,U,prom,ult,inf,desde:(R[R.length-1]||{}).desde,hasta:(R[R.length-1]||{}).hasta};
  }
  const pct=(v,p)=>(v==null||!p)?null:Math.round((v-p)*100/Math.abs(p));
  const chip=(p,menos)=>{ if(p==null) return ''; const bien=(p>=0)!==!!menos; return `<span class="chip ${bien?'':'mal'}">${I(p>=0?'sube':'baja')}${p>0?'+':''}${p}%</span>`; };
  const SIM=()=>{ const m=(D.cliente||{}).moneda; return m==='USD'?'USD':m==='EUR'?'€':'$'; };   // 1/12: EUR (Xoán Curiel, cuenta en euros)
  const ESX=()=>['USD','EUR'].includes((D.cliente||{}).moneda), XP=()=>((D.cliente||{}).moneda==='EUR'?'€ ':'USD ');
  const plata=v=>v==null?'—':(ESX()?XP()+nf(v,v<100?2:0):'$ '+nf(v,0));
  const META=()=>{ const H=(D.hitos||[]).filter(x=>x.metrica==='ig_followers_total').map(x=>Number(x.objetivo)).sort((a,b)=>a-b); if(!H.length) return null; const t=metricas().ult('ig_followers_total')||0; return H.find(o=>o>t)||H[H.length-1]; };
  const PA={AR:'Argentina',UY:'Uruguay',CL:'Chile',MX:'México',ES:'España',US:'Estados Unidos',CO:'Colombia',PE:'Perú',BR:'Brasil',PY:'Paraguay',BO:'Bolivia',EC:'Ecuador',VE:'Venezuela',IT:'Italia',FR:'Francia',DE:'Alemania',GB:'Reino Unido',CR:'Costa Rica',GT:'Guatemala',DO:'Rep. Dominicana',PA:'Panamá',CU:'Cuba',CA:'Canadá',PT:'Portugal',NL:'Países Bajos',CH:'Suiza',IL:'Israel',AU:'Australia',SV:'El Salvador',HN:'Honduras',NI:'Nicaragua',PR:'Puerto Rico'};

  // ---------- pantallas ----------
  function hd(){ const ini=INI();
    return `<div class="hd"><button class="marca" data-ir="inicio" aria-label="Inicio">${SEMI}<span class="wm">semilla<b>IA</b></span><span class="beta">Beta</span></button>
      ${window.SR_REP?`<button class="rpb" id="v4rep" aria-label="Ver el último reporte">${window.SR_REP.nuevo?'<span class="pt"></span>':''}Reporte</button>`:''}
      <button class="rd" id="v4bell" aria-label="Avisos">${I('campana')}${NOT.some(n=>!n.leida)?'<span class="pt"></span>':''}</button>
      <button class="rd av" data-ir="cuenta" aria-label="Tu cuenta">${esc(ini)}</button></div>`; }

  function scInicio(){ if(V22) return scInicio22();
    const M=metricas(), tot=M.ult('ig_followers_total'), meta=META(), nom=SALUDO();
    const hoy=new Date(); const fecha=`${DIA[hoy.getDay()]} ${hoy.getDate()} ${MES[hoy.getMonth()]}`;
    const sup=meta&&tot>=meta;
    const hero=tot!=null?`<div class="hero"><div class="k">${I(sup?'trofeo':'sube')}${sup?`Meta de ${nf(meta)} superada`:'Tu comunidad en Instagram'}</div>
        <div class="orb">${SEMI}</div>
        <div class="big">${nf(tot)}</div><div class="lab">seguidores en Instagram</div>
        ${meta&&!sup?`<div class="barra" style="max-width:62%"><i style="width:${Math.min(100,Math.round(tot*100/meta))}%"></i></div>`:''}
        <div class="pie"><span>${meta?(sup?'Meta alcanzada':`Próxima meta · ${nf(meta)}`):'Seguidores totales'}</span><button data-ir="metricas">Ver mi reporte ${I('ext')}</button></div></div>`:'';
    const prox=agenda().filter(x=>x.f>=hoyISO()).slice(0,2);
    const dr=DROPS[0];
    return `<div class="hola"><h1>Hola, ${esc(nom)}</h1><span class="pill">${I('cal')}${fecha}</span></div>
      ${hero}${bloqueObjVentas()}${bloqueConsultas()}${btnCamp()}
      ${(()=>{ const P={'betsy-grinblat':'betsygrinblat','miri-marchese':'mirimarchese','semilla-redes':'semillaredes','piku-yoga':'pikuyoga','lu-glass':'luglass','bodegon-para':'bodegonpara','yamila-beraja':'yamilaberaja','maria-marta-crespo':'mariamartacrespo','hernan-onirico':'hernanonirico','audova':'audova','spam-studio':'spamstudio','alan-sutton':'alansutton','federico-andahazi':'federicoandahazi','mavela':'mavela','felipe-gonzalez':'felipegonzalez','andrea-guedella':'andreaguedella','flor-del-valle':'flordelvalle','sin-fronteras-duo':'sinfronterasduo','sin-fronteras-duo-2':'sinfronterasduo','berco-estudio':'bercoestudio','jimena-mercedes':'jimenamercedes'}[slug]; if(!P) return '';   // 22/12 (Agus): Planner de contenido y Tus anuncios
        return `<div class="box" style="margin-top:12px"><a class="row" href="/${P}/planner/?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}&v=${Date.now()}" style="text-decoration:none;color:inherit"><span class="tile">${I('grilla')}</span><span class="tx"><b>Planner de contenido</b><small>Tus próximas publicaciones, para aprobar</small></span><span class="go">${I('chev')}</span></a></div>`; })()}
      ${bloqueCuenta()}
      ${bloqueContactos()}
      ${bloqueLandingInicio()}
      ${bloquePendientesSemilla()}
      ${bloqueVentasSemilla()}
      ${bloqueEntradas()}
      ${bloqueReservas()}
      ${bloqueWishlist()}
      ${bloqueCruce()?`<div class="tt"><h2>Seguimiento de campañas</h2></div>${bloqueCruce()}`:''}
      ${bloqueCampanas()}
      ${(()=>{ const V=ventasSem(); return V?`<div class="box" style="margin-top:12px"><button class="row" data-ir="metricas"><span class="tile">${I('bolsa')}</span><span class="tx"><b>Ventas de la semana: ${nf(V.vv)}</b><small>${V.f(V.costo,2)} por venta · ROAS ${nf(V.roas,2)}x · ${V.f(V.ing,0)} facturado</small></span><span class="go">${I('chev')}</span></button></div>`:''; })()}
      ${(document.querySelector('#app .ventaBox')||(D.cliente||{}).ventas_log_on||(D.ventas_log||[]).length)?`<div class="box" style="margin-top:12px"><button class="row" id="v4vtas"><span class="tile">${I('bolsa')}</span><span class="tx"><b>Cargar ventas</b><small>Lo que vendiste en el período</small></span><span class="go">${I('chev')}</span></button></div>`:''}
      ${(STK&&(STK.items||[]).length)?`<div class="box" style="margin-top:12px"><button class="row" data-ir="stock"><span class="tile">${I('bolsa')}</span><span class="tx"><b>Stock</b><small>${stkResumen()}</small></span><span class="go">${I('chev')}</span></button></div>`:''}
      <div class="tt"><h2>Próximas fechas</h2><button class="lk" data-ir="proyecto">Ver agenda ${I('chev')}</button></div>
      <div class="box">${prox.length?prox.map(filaAgenda).join(''):`<div class="vacio">No tenés fechas próximas. Sumá una desde Proyecto.</div>`}</div>
      <div class="tt"><h2>Seguí aprendiendo</h2></div>
      <div class="box"><button class="row" data-ir="formacion"><span class="tile">${I('gorro')}</span><span class="tx"><b>Formación Semilla</b><small>Las clases del Método Semilla, en el Aula</small></span><span class="prox vivo">Entrar</span></button></div>
      ${dr?`<div class="tt" style="margin-top:22px"></div><a class="drop" href="${esc(dr.url)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit">
        <div class="tx"><div class="kk">Drop del viernes</div><h3>${esc(dr.titulo)}</h3><span class="lk">${dr.audio?"Leé o escuchá":"Leer el drop"} ${I("ext")}</span></div>
        <img src="/drops/img/drop-foto-${(dr.n%3)+1}.jpg" alt=""></a>`:''}
      <div class="dos"><button class="bt" id="v4tarea">${I('mas')}Agregar tarea</button><button class="bt" id="v4chat">${I('chat')}SemillaIA</button></div>`;
  }
  // 24/11 (Agus): Stock. El cliente carga cuántos ejemplares firmados tiene de cada título.
  function stkResumen(){ const it=(STK&&STK.items)||[]; const car=it.filter(x=>x.c!=null).length;
    if(!car) return 'Cargá cuántos ejemplares tenés'; const tot=it.reduce((a,x)=>a+(x.c||0),0);
    return car<it.length?('Faltan '+(it.length-car)+' de '+it.length+' títulos'):(nf(tot)+' ejemplares en total'); }
  function scStock(){
    const it=(STK&&STK.items)||[];
    return `<button class="vol" data-ir="inicio">${I('atras')}Volver a Inicio</button><h1>Stock</h1>
      <p style="margin:0 4px 16px;font-size:15px;line-height:1.45;opacity:.75">Poné cuántos ejemplares firmados tenés de cada título. Si de alguno no tenés, dejalo en 0. Lo podés cambiar cuando quieras.</p>
      <div class="box">${it.map((x,i)=>`<div class="row"><span class="tx"><b>${esc(x.t)}</b></span>
        <input class="stkIn" data-i="${i}" type="number" min="0" step="1" inputmode="numeric" value="${x.c==null?'':x.c}" placeholder="—"
         aria-label="Ejemplares de ${esc(x.t)}" style="width:92px;height:46px;text-align:center;font-size:17px;border:1px solid rgba(0,0,0,.14);border-radius:12px;padding:0 8px;background:#fff"></div>`).join('')}</div>
      <button class="bt n" id="v4stkg" style="width:100%;margin-top:18px;height:50px">${I('check')}Guardar</button>
      <div id="v4stkm" style="margin-top:12px;font-size:13px;opacity:.7;text-align:center">${STK&&STK.act?'Última actualización: '+esc(STK.act):''}</div>`;
  }
  async function guardarStock(){
    const r=$('#v4'), m=r.querySelector('#v4stkm');
    const items=((STK&&STK.items)||[]).map((x,i)=>{ const e=r.querySelector('.stkIn[data-i="'+i+'"]'); const v=e?String(e.value).trim():'';
      return {t:x.t, c: v===''?null:Math.max(0,parseInt(v,10)||0)}; });
    if(m) m.textContent='Guardando…';
    try{
      const j=await fetch(W+'/stock',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:slug,k:tok,items:items})}).then(x=>x.json());
      if(j&&j.ok){ STK={items:items,act:j.act}; if(m) m.textContent='Guardado · '+j.act; }
      else if(m) m.textContent='No se pudo guardar. Probá de nuevo.';
    }catch(e){ if(m) m.textContent='No se pudo guardar. Probá de nuevo.'; }
  }
  // 24/11 (Agus): en Inicio, entradas vendidas por la pauta y costo por entrada (último reporte)
  // 25/11 (Agus): reservas que carga el cliente (Bodegón Pará); se activa con sub_clientes.reservas_on
  let RSV=null;
  let PLS=null;   // 24/12: playlists sugeridas (3 por vez) con botón para contactar al curador
  const PLSget=()=>{ if(PLS===null){ PLS={cargando:1,items:[]}; rpc('sub_playlists_get',{p_slug:slug,p_k:tok}).then(d=>{ PLS=d&&d.ok?d:{items:[]}; if((d&&d.items||[]).length&&(TAB==='inicio'||TAB==='proyecto')) pintar(); }).catch(()=>{ PLS={items:[]}; }); } return PLS; };
  function bloqueReservas(){
    if(RSV===null){ RSV={cargando:1}; rpc('sub_reservas_get',{p_slug:slug,p_k:tok}).then(d=>{ RSV=d&&!d.error?d:{on:false}; if(RSV.on&&TAB==='inicio') pintar(); }).catch(()=>{ RSV={on:false}; }); return ''; }
    if(!RSV.on) return '';
    const L=RSV.reservas||[], h=hoyISO(), d=new Date(h+'T12:00:00'), lun=new Date(d); lun.setDate(d.getDate()-((d.getDay()+6)%7));
    const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'), l0=iso(lun), dom=new Date(lun); dom.setDate(lun.getDate()+6); const d0=iso(dom);
    const S=L.filter(x=>x.fecha>=l0&&x.fecha<=d0), pers=S.reduce((t,x)=>t+Number(x.personas||0),0), prox=L.filter(x=>x.fecha>=h).length;
    return `<div class="tt"><h2>Reservas</h2></div>
      <div class="dgrid"><div class="dt"><b>${nf(S.length)}</b><small>Reservas esta semana</small></div><div class="dt"><b>${nf(pers)}</b><small>Personas esta semana</small></div></div>
      <div class="box" style="margin-top:12px"><button class="row" id="v4resv"><span class="tile">${I('cal')}</span><span class="tx"><b>Cargar reservas</b><small>${prox?nf(prox)+(prox===1?' reserva próxima':' reservas próximas'):'Anotá cada reserva que te llegue'}</small></span><span class="go">${I('chev')}</span></button></div>`; }
  function reservas(){
    const fd=x=>{ const z=new Date(String(x).slice(0,10)+'T12:00:00'); return ['dom','lun','mar','mié','jue','vie','sáb'][z.getDay()]+' '+String(z.getDate()).padStart(2,'0')+'/'+String(z.getMonth()+1).padStart(2,'0'); };
    const lista=()=>{ const L=(RSV&&RSV.reservas)||[], h=hoyISO(), P=L.filter(x=>x.fecha>=h).slice().reverse(), A=L.filter(x=>x.fecha<h).slice(0,15);
      const fila=x=>`<div class="row"><span class="tile">${I('cal')}</span><span class="tx"><b>${fd(x.fecha)}${x.personas?' · '+nf(x.personas)+(Number(x.personas)===1?' persona':' personas'):''}</b><small>${esc([x.nombre,x.nota].filter(Boolean).join(' · ')||'Reserva')}</small></span><button class="lk" data-br="${x.id}" style="flex:none">Borrar</button></div>`;
      return (P.length?`<div class="sub2">Próximas</div><div class="box">${P.map(fila).join('')}</div>`:'')+(A.length?`<div class="sub2">Anteriores</div><div class="box">${A.map(fila).join('')}</div>`:'')+(!P.length&&!A.length?`<div class="box"><div class="vacio">Todavía no hay reservas anotadas. Sumá la primera acá arriba.</div></div>`:''); };
    const h=hoja('Reservas',`<div class="sub2" style="margin-top:0">Agregar reserva</div><input id="v4rf" type="date" value="${hoyISO()}"><input id="v4rp" inputmode="numeric" placeholder="Cantidad de personas"><input id="v4rn" placeholder="A nombre de (opcional)"><input id="v4rt" placeholder="Nota: horario, festejo, mesa... (opcional)"><button class="bt n" id="v4rok" style="width:100%">${I('mas')}Agregar reserva</button><p class="pie3" id="v4rer"></p><div id="v4rl">${lista()}</div>`);
    const q=x=>h.querySelector(x);
    const recargar=async()=>{ const d=await rpc('sub_reservas_get',{p_slug:slug,p_k:tok}).catch(()=>null); if(d&&!d.error) RSV=d; q('#v4rl').innerHTML=lista(); enl(); };
    const enl=()=>h.querySelectorAll('[data-br]').forEach(b=>b.onclick=async()=>{ if(!b.dataset.seg){ b.dataset.seg='1'; b.textContent='¿Seguro?'; return; } b.disabled=true;
      const r=await rpc('sub_reserva_borrar',{p_slug:slug,p_k:tok,p_id:Number(b.dataset.br)}).catch(()=>null); if(r&&r.ok) recargar(); });
    enl();
    q('#v4rok').onclick=async()=>{ const f=q('#v4rf').value, p=q('#v4rp').value.replace(/\D/g,''); if(!f){ q('#v4rer').textContent='Elegí la fecha de la reserva.'; return; }
      q('#v4rok').disabled=true; const r=await rpc('sub_reserva_alta',{p_slug:slug,p_k:tok,p_fecha:f,p_personas:p?Number(p):null,p_nombre:q('#v4rn').value,p_nota:q('#v4rt').value}).catch(()=>null); q('#v4rok').disabled=false;
      if(!r||!r.ok){ q('#v4rer').textContent='No se pudo guardar. Probá de nuevo.'; return; }
      q('#v4rp').value=''; q('#v4rn').value=''; q('#v4rt').value=''; q('#v4rer').textContent='Reserva agregada ✓'; await recargar(); };
    const ob=new MutationObserver(()=>{ if(!document.body.contains(h)){ ob.disconnect(); if(TAB==='inicio') pintar(); } }); ob.observe(h.parentNode,{childList:true}); }
  // 09/12 (Agus): los contactos que deja la gente en el formulario de la web (mail/WhatsApp), con link para verlos en Excel
  /* 09/12 (Agus): contactos que deja la gente en el formulario de la web (web_contactos), como «Para escribirles»: lista con Escribirle / Desmarcar */
  /* 09/12 (Agus): contactos con más info, marcar si hablamos, editar y borrar (Semilla y clientes) */
  const CT_AB=new Set(); let CT_ED=null; const CT_OPS={};
  function ctFila(x,o){ const ab=CT_AB.has(o.k), ed=CT_ED===o.k;
    const btnW=(st)=>o.href?`<a class="bt" data-ctw="${o.k}" href="${o.href}" target="_blank" rel="noopener"${st?' style="'+st+'"':''}>Escribirle</a>`:'';
    const acc=`<div class="ctacc">${!o.ya?btnW():''}<button class="lk" data-ctm="${o.k}" data-v="${o.ya?0:1}">${o.ya?'Marcar que no hablamos':'Ya hablamos'}</button><button class="lk" data-cte="${o.k}">Editar</button><button class="lk" data-ctb="${o.k}" style="color:#9B2C2C">Borrar</button></div>`;
    const det=!ab?'':`<div class="ctdet">${ed?`<div class="ctform">${o.campos.map(([n,l,v])=>`<label>${l}${n==='nota'?`<textarea name="${n}" rows="3">${esc(v||'')}</textarea>`:`<input name="${n}" value="${esc(v||'')}">`}</label>`).join('')}<div class="ctacc"><button class="bt" data-cts="${o.k}">Guardar</button><button class="lk" data-ctc="${o.k}">Cancelar</button></div></div>`
      :`${o.det.filter(d=>d[1]).map(([l,v])=>`<div class="ctd"><span>${l}</span><b>${v}</b></div>`).join('')}${o.nota?`<div class="ctd"><span>Nota</span><b>${esc(o.nota)}</b></div>`:''}${acc}`}</div>`;
    return `<div class="row ctrow" style="align-items:flex-start${o.ya&&!ab?';opacity:.55':''}"><button class="ctt" data-cto="${o.k}"><b>${esc(x.nombre||'Sin nombre')} <span style="font-weight:400;opacity:.5;font-size:12px">${ab?'▲':'▼'}</span></b><small>${o.l2}</small><small>${o.l3}</small></button>
      <span class="costo">${o.ya?`<button class="lk" data-ctm="${o.k}" data-v="0" style="font-size:12px">Desmarcar</button>`:btnW('white-space:nowrap;height:40px;padding:0 14px;font-size:14px')}</span>${det}</div>`; }
  const ctFH=x=>{ const d=new Date(x); return isNaN(d)?'':String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+' hs'; };
  document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-cto],[data-ctw],[data-ctm],[data-cte],[data-ctc],[data-cts],[data-ctb]'); if(!t) return;
    const ds=t.dataset, k=ds.cto||ds.ctw||ds.ctm||ds.cte||ds.ctc||ds.cts||ds.ctb, op=CT_OPS[k]; if(!op) return;
    if(ds.cto!=null){ e.preventDefault(); CT_AB.has(k)?CT_AB.delete(k):CT_AB.add(k); if(CT_ED===k) CT_ED=null; pintar(); return; }
    if(ds.ctw!=null){ op.marcar(true); return; }
    e.preventDefault();
    if(ds.ctm!=null){ op.marcar(ds.v==='1'); return; }
    if(ds.cte!=null){ CT_ED=k; CT_AB.add(k); pintar(); return; }
    if(ds.ctc!=null){ CT_ED=null; pintar(); return; }
    if(ds.cts!=null){ const f=t.closest('.ctform'), v={}; f.querySelectorAll('input,textarea').forEach(i=>v[i.name]=i.value); t.disabled=true; CT_ED=null; op.guardar(v); return; }
    if(ds.ctb!=null){ if(confirm('¿Borrar este contacto de la lista?')){ CT_AB.delete(k); op.borrar(); } return; }
  });
  /* 29/12 (Agus, Yamila Beraja): consultas reales por WhatsApp. Toques al botón de la web (automático) → personas que escribieron → pagaron la entrevista.
     El cliente anota cada consulta (con el mensaje de WhatsApp) y marca si pagó. Datos en la VM: datos/<slug>/consultas.json */
  const CONSULTAS23={'yamila-beraja':1}; let CQ=null, CQ_AB=null, CQ_ED=null;
  const cqCarga=()=>fetch(W+'/consultas?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok)).then(r=>r.json()).then(j=>{ CQ=j&&j.ok?j:{resumen:{},consultas:[]}; if(TAB==='inicio') pintar(); }).catch(()=>{ CQ={resumen:{},consultas:[]}; });
  const cqPost=(p,b)=>fetch(W+'/'+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({c:slug,k:tok},b))}).then(r=>r.json());
  /* 29/12 (Agus): sin nombres ni detalle de quién consulta (no se hace remarketing): solo se editan los números con − / +. */
  /* 29/12 (Agus): objetivo para lanzar la campaña de ventas (visitas, obras abiertas y pagos iniciados de los últimos 7 días, solo gente de anuncios) */
  const OBJV={'maria-marta-crespo':'mariamartacrespopequenoformato'}; let OV=null;
  function bloqueObjVentas(){ if(!OBJV[slug]) return '';
    if(OV===null){ OV={cargando:1}; fetch('/'+OBJV[slug]+'/objetivo_ventas.json?v='+Date.now()).then(r=>r.json()).then(j=>{ OV=j; if(TAB==='inicio') pintar(); }).catch(()=>{ OV={err:1}; }); return ''; }
    if(OV.cargando||OV.err||!OV.metas) return '';
    const fd=d=>{ const x=String(d).split('-'); return +x[2]+'/'+(+x[1]); };
    const F=[['visitas','Visitas a la página'],['aperturas','Obras abiertas'],['pagos','Pagos iniciados']];
    const n=F.filter(([k])=>(OV.valores[k]||0)>=OV.metas[k]).length, listo=(OV.valores.pagos||0)>=OV.metas.pagos;
    return `<style>.ov{background:#fff;border-radius:20px;padding:18px 16px;margin:4px 0 16px;box-shadow:0 2px 10px rgba(26,36,86,.08)}
      .ov h2{margin:0 0 4px;font-size:21px;line-height:1.2}.ov .s{margin:0 0 14px;font-size:15px;opacity:.72;line-height:1.35}
      .ov .r{margin:12px 0}.ov .t{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:16px}.ov .t b{font-size:22px}
      .ov .t small{opacity:.65;font-size:14px}.ov .bb{height:12px;border-radius:6px;background:#E9E3D7;margin-top:6px;overflow:hidden}.ov .bb i{display:block;height:100%;border-radius:6px;background:#1A2456}
      .ov .bb i.ok{background:#87863A}.ov .e{margin-top:14px;padding:12px 14px;border-radius:14px;font-size:15.5px;line-height:1.35;background:${listo?'#E7EBD3':'#F2EDE4'}}</style>
    <div class="ov"><h2>Objetivo: lanzar la campaña de ventas</h2>
    <p class="s">Últimos 7 días (${fd(OV.desde)} al ${fd(OV.hasta)}), solo gente que llegó desde los anuncios.</p>
    ${F.map(([k,t])=>{ const v=OV.valores[k]||0, m=OV.metas[k], pc=Math.min(100,Math.round(v*100/m)); return `<div class="r"><div class="t"><span>${t}</span><span><b>${nf(v)}</b> <small>de ${nf(m)}</small></span></div><div class="bb"><i class="${v>=m?'ok':''}" style="width:${Math.max(3,pc)}%"></i></div></div>`; }).join('')}
    <div class="e">${listo?'<b>Llegamos al objetivo.</b> Ya se puede lanzar la campaña de ventas.':`Cuando lleguemos a <b>${nf(OV.metas.pagos)} pagos iniciados por semana</b>, lanzamos la campaña de ventas. Mientras tanto seguimos con la de tráfico.`}</div></div>`;
  }
  function bloqueConsultas(){ if(!CONSULTAS23[slug]) return '';
    if(CQ===null){ CQ={cargando:1}; cqCarga(); return ''; } if(CQ.cargando) return '';
    const R=CQ.resumen||{}, t7=R.toques7||0, c7=R.consultas7||0, p7=R.pagos7||0;
    const dif=(a,b)=>b?`<span class="cqd">${a>=b?'+':''}${nf(a-b)} vs. semana anterior</span>`:'';
    const step=(campo,v)=>`<div class="cqs"><button data-cqa="${campo}" data-cqd="-1" aria-label="Restar"${v?'':' disabled'}>−</button><button data-cqa="${campo}" data-cqd="1" aria-label="Sumar">+</button></div>`;
    return `<style>.cq{background:#fff;border-radius:20px;padding:16px;margin:4px 0 16px;box-shadow:0 2px 10px rgba(26,36,86,.08)}
      .cq h2{margin:0 0 2px;font-size:20px}.cq .s{margin:0 0 12px;font-size:14px;opacity:.7}
      .cqn{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.cqn>div{background:#F4EFE6;border-radius:14px;padding:12px 8px;text-align:center;display:flex;flex-direction:column}.cqn>div.ok{background:#E3EED9}
      .cqn b{display:block;font-size:30px;line-height:1.1}.cqn small{display:block;font-size:12.5px;line-height:1.25;margin-top:4px}.cqd{display:block;font-size:11px;opacity:.6;margin-top:4px}
      .cqs{display:flex;justify-content:center;gap:8px;margin-top:auto;padding-top:10px}.cqs button{width:40px;height:40px;border-radius:12px;border:0;background:#1A2456!important;color:#fff!important;font-size:24px!important;font-weight:600;padding:0;line-height:1;font-family:inherit;cursor:pointer}.cqs button:disabled{opacity:.3}
      .cqt2{font-size:13.5px;margin:10px 2px 0;opacity:.8}</style>
      <div class="cq"><h2>Tus consultas</h2><p class="s">Últimos 7 días · sumá o restá cuando te escriben o te pagan</p>
      <div class="cqn"><div><b>${nf(t7)}</b><small>tocaron WhatsApp en tu web</small>${dif(t7,R.toques_ant)}</div>
        <div><b>${nf(c7)}</b><small>te escribieron de verdad</small>${dif(c7,R.consultas_ant)}${step('escribieron',c7)}</div>
        <div class="ok"><b>${nf(p7)}</b><small>pagaron la entrevista inicial</small>${dif(p7,R.pagos_ant)}${step('pagaron',p7)}</div></div>
      ${c7?`<p class="cqt2">De ${nf(c7)} ${c7===1?'persona que escribió':'personas que escribieron'}, ${nf(p7)} ${p7===1?'pagó':'pagaron'} la entrevista inicial.</p>`:''}</div>`; }
  document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('[data-cqa]'); if(!t) return; e.preventDefault(); if(t.disabled) return;
    t.closest('.cqs').querySelectorAll('button').forEach(b=>b.disabled=true);
    cqPost('consultas-ajustar',{campo:t.dataset.cqa,delta:+t.dataset.cqd}).then(cqCarga).catch(()=>{ alert('No se pudo guardar. Probá de nuevo.'); cqCarga(); });
  });
  let CW=null;
  function bloqueContactos(){
    if(CW===null){ CW={cargando:1}; rpc('sub_contactos_get',{p_slug:slug,p_k:tok}).then(d=>{ CW=d&&d.ok?d:{contactos:[]}; if(TAB==='inicio') pintar(); }).catch(()=>{ CW={contactos:[]}; }); return ''; }
    const L=CW.contactos||[];
    if(!L.length) return bloqueContactosViejo();
    const fdm=x=>{ const d=new Date(x); return isNaN(d)?'':String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0'); };
    const nom=x=>String(x.nombre||'').trim().split(/\s+/)[0].replace(/^(.)(.*)$/,(m,a,b)=>a.toUpperCase()+b.toLowerCase());
    const yo=String(((D&&D.cliente)||{}).nombre||'').trim();
    const tel=x=>{ let t=String(x.whatsapp||'').replace(/\D/g,''); if(!t) return ''; if(t.length<=10) t='549'+t.replace(/^0/,''); else if(/^54[^9]/.test(t)&&t.length===12) t='549'+t.slice(2); return t; };
    const msg=x=>`Hola ${nom(x)}${yo?', soy '+yo:''}. Vi que dejaste tus datos en mi web para enterarte de los conciertos. ¡Gracias! Te aviso apenas haya una fecha${x.ciudad?' en '+String(x.ciudad).trim():''}.`;
    const recCW=()=>rpc('sub_contactos_get',{p_slug:slug,p_k:tok}).then(d=>{ if(d&&d.ok){ CW=d; if(TAB==='inicio') pintar(); } }).catch(()=>{});
    const MOTC={'avisos-conciertos':'Avisos de conciertos','avisos-fechas':'Avisos de fechas','recordatorio-punta-del-este':'Recordatorio muestra Punta del Este','invitacion-punta-del-este':'Invitación muestra Punta del Este'};
    const fila=x=>{ const ya=!!x.contactado_en, t=tel(x), k='cw|'+x.id, href=t?`https://wa.me/${t}?text=${encodeURIComponent(msg(x))}`:(x.email?`mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent('Gracias por dejar tus datos')}&body=${encodeURIComponent(msg(x))}`:'');
      CT_OPS[k]={ marcar:v=>rpc('sub_contacto_marcar',{p_slug:slug,p_k:tok,p_id:x.id,p_escrito:v}).then(recCW),
        guardar:v=>rpc('sub_contacto_editar',{p_slug:slug,p_k:tok,p_id:x.id,p_nombre:v.nombre,p_ciudad:v.ciudad,p_whatsapp:v.whatsapp,p_email:v.email,p_nota:v.nota}).then(recCW),
        borrar:()=>rpc('sub_contacto_borrar',{p_slug:slug,p_k:tok,p_id:x.id}).then(recCW) };
      return ctFila(x,{k,ya,href,
        l2:`Dejó sus datos en tu web · ${fdm(x.fecha)}${x.ciudad?' · '+esc(x.ciudad):''}`,
        l3:ya?'Le escribiste el '+fdm(x.contactado_en):esc(x.whatsapp?'+'+String(x.whatsapp).replace(/^\+/,''):(x.email||'')),
        det:[['WhatsApp',x.whatsapp?esc('+'+String(x.whatsapp).replace(/^\+/,'')):''],['Correo',esc(x.email||'')],['Ciudad',esc(x.ciudad||'')],['País',esc(x.pais||'')],['Para qué',esc(MOTC[x.motivo]||x.motivo||'')],['Fecha',ctFH(x.fecha)],['Página',esc(String(x.pagina||'').replace(/^www\./,''))],['Hablamos',ya?'Sí, el '+fdm(x.contactado_en):'Todavía no']],
        nota:x.nota, campos:[['nombre','Nombre',x.nombre],['whatsapp','WhatsApp',x.whatsapp],['email','Correo',x.email],['ciudad','Ciudad',x.ciudad],['nota','Nota',x.nota]]}); };
    const falta=L.filter(x=>!x.contactado_en).length;
    return `<div class="tt"><h2>Para escribirles</h2>${CONT&&CONT.hoy?`<span class="pill">+${nf(CONT.hoy)} hoy</span>`:''}</div><div class="box cmp4"><div class="c1"><span class="tile">${I('gente')}</span><span class="tx"><b>${falta?nf(falta)+(falta===1?' persona sin contactar':' personas sin contactar'):'Todos contactados'}</b><small>Dejaron sus datos en tu web para enterarse de tus fechas</small></span></div>
      <div class="pub" style="margin-top:0">${L.map(fila).join('')}</div>
      <div class="pie4">Tocá un nombre para ver todos sus datos, editarlo o borrarlo. «Escribirle» abre tu WhatsApp con el mensaje listo y lo marca como hablado. <a href="${W}/contactos.xlsx?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" download style="color:inherit;text-decoration:underline">Bajar la lista en Excel</a>.</div></div>`; }
  function bloqueContactosViejo(){ if(!CONT||!CONT.hay) return '';
    const u=CONT.ultimo?String(CONT.ultimo):'', fu=u?u.slice(8,10)+'/'+u.slice(5,7)+' · '+u.slice(11,16)+' hs':'—';
    return `<div class="tt"><h2>Contactos de tu web</h2>${CONT.hoy?`<span class="pill">+${nf(CONT.hoy)} hoy</span>`:''}</div>
      <div class="dgrid"><div class="dt"><b>${nf(CONT.n||0)}</b><small>${CONT.n===1?'persona dejó su contacto':'personas dejaron su contacto'}</small></div><div class="dt"><b>${fu}</b><small>El último</small></div></div>
      <a class="bt" href="${W}/contactos.xlsx?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" download style="width:100%;margin-top:10px;height:48px;justify-content:center">${I('bajar')}Ver los contactos en Excel</a>`; }
  // 22/12 (Agus, Berco): en Inicio, visitas y toques a WhatsApp de la página que va aparte (sitios.json: "inicio": true)
  function bloqueLandingInicio(){ const L=(USOD||[]).filter(V=>V.inicio); if(!L.length) return '';
    return L.map(V=>{ const w30=(V.clics||{}).wa||0, w7=(V.clics7||{}).wa||0;
      return `<div class="tt"><h2>${esc(V.titulo||V.web)}</h2><span class="pill">${I('cal')}Últimos 30 días</span></div>
      <div class="dgrid"><div class="dt"><b>${nf(V.mes||0)}</b><small>${V.mes===1?'Visita a la página':'Visitas a la página'}</small></div><div class="dt"><b>${nf(w30)}</b><small>${w30===1?'Tocó':'Tocaron'} WhatsApp</small></div></div>
      <p class="pie3" style="margin:8px 2px 0">Últimos 7 días: ${nf(V.semana||0)} ${V.semana===1?'visita':'visitas'} y ${nf(w7)} ${w7===1?'toque':'toques'} a WhatsApp. Cuenta a quienes tocaron el botón; no todos terminan mandando el mensaje.</p>${porAnuncio(V)}`; }).join(''); }
  // 22/12 (Agus, Berco): qué anuncio trae visitas y toques a WhatsApp (código utm_content de cada anuncio)
  function porAnuncio(V){ const P=V.por_anuncio||{}, N=V.anuncios||{}, L=Object.keys(P).map(k=>({k,n:N[k]||k.toUpperCase(),v:P[k][0],w:P[k][1]})).sort((a,b)=>b.w-a.w||b.v-a.v); if(!L.length) return '';
    return `<div class="sub2">Qué anuncio trae consultas</div><div class="box">${L.map(x=>`<div class="row"><span class="tx"><b>${esc(x.n)}</b><small>${nf(x.v)} ${x.v===1?'visita':'visitas'}</small></span><span class="costo"><b>${nf(x.w)}</b><small>WhatsApp</small></span></div>`).join('')}</div>`; }
  function bloqueEntradas(){   // 24/11 (Agus): costo por entrada "posta" = invertido / entradas vendidas en la ticketera (sin invitados)
    const LR=(D.reportes||[]).filter(r=>r.metricas&&r.metricas.tk_tickets!=null).sort((x,y)=>x.hasta<y.hasta?-1:1).pop(); if(!LR) return '';
    const ULT=(D.reportes||[]).filter(r=>r.metricas).reduce((m,r)=>r.hasta>m?r.hasta:m,''); if(LR.hasta<ULT) return '';   // 22/12 (Agus): si el último reporte ya no trae entradas (Berco, Los Cuartos Oscuros terminó), no se muestra
    const m=LR.metricas, us=ESX(), din=v=>v==null?'—':(us?XP():'$ ')+nf(Number(v),us||Number(v)<100?2:0), f=x=>{ const d=new Date(String(x).slice(0,10)+'T12:00:00'); return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0'); };
    const VT=tkUlt(), tk=VT&&VT.nuevas_pauta!=null&&VT.semana_hasta&&String(VT.semana_hasta)>=String(LR.hasta)?VT:null;
    const vend=tk?Number(tk.nuevas_pauta):Number(m.tk_tickets), costo=tk?(vend>0&&m.tk_inversion!=null?Number(m.tk_inversion)/vend:null):m.tk_costo_ticket;
    const det=tk?`Entradas vendidas en ${esc(tk.ticketera||'la ticketera')}, sin contar ${nf(tk.invitadas||0)} ${Number(tk.invitadas)===1?'invitada':'invitadas'}. Invertido en el período: ${din(m.tk_inversion)}. Meta atribuye ${nf(m.tk_tickets)} ${Number(m.tk_tickets)===1?'compra':'compras'} a la pauta.`
      :`Según Meta. Invertido en el período: ${din(m.tk_inversion)}.`;
    return `<div class="tt"><h2>Entradas</h2><span class="pill">${I('cal')}${f(LR.desde)} al ${f(LR.hasta)}</span></div>
      <div class="dgrid"><div class="dt"><b>${nf(vend)}</b><small>${tk?'Vendidas':'Vendidas por la pauta'}</small></div><div class="dt"><b>${din(costo)}</b><small>Costo por entrada</small></div></div>
      <p style="margin:10px 4px 0;font-size:13px;line-height:1.4;opacity:.7">${m.tk_nombre?esc(m.tk_nombre)+' · ':''}${det}</p>`; }
  const hoyISO=()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
  function agenda(){   // fechas del proyecto + tareas con alarma, ordenadas
    const A=[]; (FECHAS||[]).forEach(f=>A.push({f:String(f.fecha).slice(0,10),t:f.titulo,s:f.lugar||'Fecha',url:f.url}));
    (D.tareas||[]).filter(t=>t.alarma&&t.estado!=='hecha').forEach(t=>A.push({f:hAR(t.alarma).f,t:t.titulo,s:'Tarea'}));
    return A.sort((a,b)=>a.f<b.f?-1:1);
  }
  function filaAgenda(x){ const d=new Date(x.f+'T12:00:00'); const hoy=x.f===hoyISO();
    return `<div class="row"><span class="dia"><span>${DIA[d.getDay()]}</span><b>${d.getDate()}</b></span><span class="tx"><b>${esc(corta(x.t,48))}</b><small>${esc(x.s)}${hoy?' · Hoy':''}</small></span><span class="go">${I('chev')}</span></div>`; }
  function filaTarea(t){ const ok=t.estado==='hecha';
    return `<div class="row tarea"><button class="circ ${ok?'ok':''}" data-hecha="${t.id}" data-est="${ok?'pendiente':'hecha'}" aria-label="${ok?'Marcar como pendiente':'Marcar como hecha'}">${ok?I('check'):''}</button><button class="tx" data-tarea="${t.id}" style="background:none;border:0;padding:0;text-align:left"><b style="${ok?'text-decoration:line-through;color:var(--suave)':''}">${esc(t.titulo)}</b>${t.alarma&&!ok&&(!t.alarma_enviada||t.alarma_repite)?`<small>${I('campana')}${fAlarma(t)}</small>`:''}</button><button class="go" data-tarea="${t.id}" aria-label="Editar" style="background:none;border:0;padding:4px">${I('chev')}</button></div>`; }
  const corta=(s,n)=>{ s=String(s||''); return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s; };

  // 10/12 (Agus): íconos propios de Semilla para el diseño nuevo (duotono: relleno suave + trazo navy)
  const I5={
    megafono:'<path class="f" d="M6 13h5l10-6v18l-10-6H6z"/><path class="s" d="M6 13h5l10-6v18l-10-6H6z"/><path class="s" d="M11 19l2 6h3l-1.5-6"/><path class="s" d="M24.5 12.5c1.4 1.4 1.4 5.6 0 7"/>',
    nota:'<circle class="f" cx="10" cy="23" r="4"/><circle class="f" cx="22" cy="20" r="4"/><path class="s" d="M14 23V8.5l12-3V20"/><circle class="s" cx="10" cy="23" r="4"/><circle class="s" cx="22" cy="20" r="4"/><path class="s" d="M14 13l12-3"/>',
    bolsa:'<path class="f" d="M7 11h18l-1.4 15H8.4z"/><path class="s" d="M7 11h18l-1.4 15H8.4z"/><path class="s" d="M12 11V9.5a4 4 0 0 1 8 0V11"/><path class="s" d="M13 17.5c0 1.7 1.3 2.5 3 2.5s3-.8 3-2.5"/>',
    carpeta:'<path class="f" d="M5 10.5h8l2 2.2h12V25H5z"/><path class="s" d="M5 25V8h8l2 2.5h12V25z"/><path class="s" d="M5 14h22"/>',
    ticket:'<path class="f" d="M5 10h22v4a2 2 0 0 0 0 4v4H5v-4a2 2 0 0 0 0-4z"/><path class="s" d="M5 10h22v4a2 2 0 0 0 0 4v4H5v-4a2 2 0 0 0 0-4z"/><path class="s" d="M20 11v1.5M20 15.2v1.6M20 19.5V21"/>',
    cohete:'<path class="f" d="M16 4c5 3 6.5 9 4.2 15h-8.4C9.5 13 11 7 16 4z"/><path class="s" d="M16 4c5 3 6.5 9 4.2 15h-8.4C9.5 13 11 7 16 4z"/><circle class="s" cx="16" cy="11.5" r="2.2"/><path class="s" d="M11.8 16.5 8.5 21l3.8-.8M20.2 16.5l3.3 4.5-3.8-.8M14 23l2 4 2-4"/>',
    claqueta:'<rect class="f" x="5" y="13" width="22" height="13" rx="2"/><rect class="s" x="5" y="13" width="22" height="13" rx="2"/><path class="s" d="M5.5 13 25 8l1.2 4.3"/><path class="s" d="M10 11.8l2.6 1.2M15.2 10.4l2.6 1.4M20.4 9.1l2.6 1.4"/><path class="s" d="M14 17v5l4.3-2.5z"/>',
    imagen:'<rect class="f" x="5" y="7" width="22" height="18" rx="3"/><rect class="s" x="5" y="7" width="22" height="18" rx="3"/><path class="s" d="M5.5 22l7-7 6 6 3-3 5 5"/><circle class="s" cx="21" cy="12.5" r="2"/>',
    camara:'<rect class="f" x="5" y="5" width="22" height="22" rx="7"/><rect class="s" x="5" y="5" width="22" height="22" rx="7"/><circle class="s" cx="16" cy="16" r="5"/><circle class="s" cx="22" cy="10" r=".6"/>',
    libro:'<path class="f" d="M4.5 8.5c4-1 8 0 11.5 2.3v15c-3.5-2.3-7.5-3.3-11.5-2.3zM27.5 8.5c-4-1-8 0-11.5 2.3v15c3.5-2.3 7.5-3.3 11.5-2.3z"/><path class="s" d="M4.5 8.5c4-1 8 0 11.5 2.3v15c-3.5-2.3-7.5-3.3-11.5-2.3zM27.5 8.5c-4-1-8 0-11.5 2.3v15c3.5-2.3 7.5-3.3 11.5-2.3z"/>',
    grafico:'<path class="f" d="M8 26v-7h4v7zM14 26V14h4v12zM20 26V9h4v17z"/><path class="s" d="M5 5v21h22"/><path class="s" d="M8 26v-7h4v7M14 26V14h4v12M20 26V9h4v17"/>',
    auris:'<rect class="f" x="5" y="17" width="6" height="9" rx="2.5"/><rect class="f" x="21" y="17" width="6" height="9" rx="2.5"/><path class="s" d="M5 20v-3a11 11 0 0 1 22 0v3"/><rect class="s" x="5" y="17" width="6" height="9" rx="2.5"/><rect class="s" x="21" y="17" width="6" height="9" rx="2.5"/>',
    chat:'<path class="f" d="M5 7h22v14H14l-6 5v-5H5z"/><path class="s" d="M5 7h22v14H14l-6 5v-5H5z"/><path class="s" d="M10 12.5h12M10 16h8"/>',
    globo:'<circle class="f" cx="16" cy="16" r="11"/><circle class="s" cx="16" cy="16" r="11"/><path class="s" d="M5 16h22M16 5c3.3 3 4.8 6.6 4.8 11S19.3 24 16 27c-3.3-3-4.8-6.6-4.8-11S12.7 8 16 5z"/>',
    tarea:'<rect class="f" x="7" y="6" width="18" height="21" rx="3"/><rect class="s" x="7" y="6" width="18" height="21" rx="3"/><path class="s" d="M12 6V4.5h8V6M11.5 14.5l2.5 2.5 5-5M11.5 22h9"/>',
    obra:'<path class="f" d="M7 7h18v15H7z"/><path class="s" d="M7 7h18v15H7zM10 27l3-5M22 27l-3-5M16 22v5"/><path class="s" d="M10 18l4-4 3 3 2-2 3 3"/>',
    play:'<rect class="f" x="4" y="7" width="24" height="18" rx="5"/><rect class="s" x="4" y="7" width="24" height="18" rx="5"/><path class="s" d="M14 12v8l6.5-4z"/>',
    meta:'<circle class="f" cx="16" cy="16" r="11"/><circle class="s" cx="16" cy="16" r="11"/><circle class="s" cx="16" cy="16" r="6.5"/><circle class="s" cx="16" cy="16" r="2"/>',
    calendario:'<rect class="f" x="5" y="7" width="22" height="20" rx="3"/><rect class="s" x="5" y="7" width="22" height="20" rx="3"/><path class="s" d="M5 13h22M11 4.5v5M21 4.5v5"/>'
  };
  const T5={coral:'#F6D9CE',lila:'#E6DCF6',oliva:'#E5E8C8',azul:'#D9E3F6',rosa:'#F5DCE3',arena:'#F3E3CC',gris:'#E3E7EE',salvia:'#E7E9DA'};
  const IMG5={metas:1,tareas:1,agenda:1,web:1,convocatorias:1,playlists:1,ventas:1,materiales:1,lanzamientos:1,shows:1,clips:1,flyers:1};
  // Íconos Semilla (10/12): versión vectorial de la familia artesanal que mandó Agus. Paleta de la app: oliva, rosa, crema.
  const I6={
  metas:'<path class="o" d="M32 6l4.6 3.4 5.6-.9 2.4 5.2 5.2 2.4-.9 5.6L52.3 26l-3.4 4.6.9 5.6-5.2 2.4-2.4 5.2-5.6-.9L32 46.3l-4.6-3.4-5.6.9-2.4-5.2-5.2-2.4.9-5.6L11.7 26l3.4-4.6-.9-5.6 5.2-2.4 2.4-5.2 5.6.9z"/><path class="r" d="M21 41l-6 14 7-2 4 6 5-13zM43 41l6 14-7-2-4 6-5-13z"/><path class="o2" d="M32 40.3l-4.6-3.4-5.6.9-2.4-5.2-5.2-2.4.4-2.7 4.8 2.2 2.4 5.2 5.6-.9L32 37.4l4.6-3.4 5.6.9 2.4-5.2 4.8-2.2.4 2.7-5.2 2.4-2.4 5.2-5.6-.9z" opacity=".55"/><path class="lc" d="M23.5 26.5l6 6 11-12"/>',
  tareas:'<rect class="c2" x="13" y="12" width="40" height="46" rx="7"/><rect class="c" x="11" y="10" width="40" height="46" rx="7"/><path class="o" d="M23 7h16a3 3 0 0 1 3 3v5H20v-5a3 3 0 0 1 3-3z"/><circle class="c" cx="31" cy="8.5" r="2.2"/><path class="lo" d="M17.5 25l3 3 5-5.5M17.5 35l3 3 5-5.5"/><path class="lr" d="M17.5 45l3 3 5-5.5"/><path class="lo" d="M31 26.5h13M31 36.5h13M31 46.5h13"/>',
  agenda:'<rect class="c2" x="10" y="14" width="46" height="44" rx="7"/><rect class="c" x="8" y="12" width="46" height="44" rx="7"/><path class="r" d="M15 12h32a7 7 0 0 1 7 7v4H8v-4a7 7 0 0 1 7-7z"/><rect class="c" x="18" y="6" width="5" height="12" rx="2.5"/><rect class="c" x="39" y="6" width="5" height="12" rx="2.5"/><g class="c2"><rect x="14" y="28" width="6" height="6" rx="1.6"/><rect x="23" y="28" width="6" height="6" rx="1.6"/><rect x="32" y="28" width="6" height="6" rx="1.6"/><rect x="41" y="28" width="6" height="6" rx="1.6"/><rect x="14" y="37" width="6" height="6" rx="1.6"/><rect x="23" y="37" width="6" height="6" rx="1.6"/><rect x="41" y="37" width="6" height="6" rx="1.6"/><rect x="14" y="46" width="6" height="6" rx="1.6"/><rect x="23" y="46" width="6" height="6" rx="1.6"/><rect x="32" y="46" width="6" height="6" rx="1.6"/><rect x="41" y="46" width="6" height="6" rx="1.6"/></g><rect class="o" x="32" y="37" width="6" height="6" rx="1.6"/>',
  web:'<rect class="o" x="6" y="9" width="52" height="46" rx="7"/><rect class="c" x="11" y="20" width="42" height="30" rx="3"/><circle class="c" cx="13" cy="14.5" r="2"/><circle class="c" cx="19.5" cy="14.5" r="2"/><circle class="c" cx="26" cy="14.5" r="2"/><circle class="lr" cx="32" cy="35" r="10"/><path class="lr" d="M22 35h20M32 25c3.4 2.8 5 6.1 5 10s-1.6 7.2-5 10c-3.4-2.8-5-6.1-5-10s1.6-7.2 5-10zM24 30h16M24 40h16"/>',
  convocatorias:'<path class="r" d="M18 25l26-14v40L18 39z"/><ellipse class="r2" cx="44" cy="31" rx="7" ry="20"/><ellipse class="c" cx="45" cy="31" rx="4" ry="12"/><rect class="o" x="11" y="24" width="10" height="16" rx="3"/><path class="o" d="M17 39h8l3 14a3 3 0 0 1-3 3.5h-2.5a3 3 0 0 1-3-2.5z"/>',
  playlists:'<circle class="r" cx="28" cy="28" r="20"/><path class="o" d="M26 14l26-6v30h-6V17l-14 3.3V44h-6z"/><ellipse class="o" cx="20" cy="45" rx="9" ry="7.5"/><ellipse class="o" cx="45" cy="40" rx="9" ry="7.5"/>',
  ventas:'<g><rect class="o" x="6" y="30" width="24" height="26" rx="6"/><rect class="c" x="6" y="37" width="24" height="3"/><rect class="c" x="6" y="46" width="24" height="3"/><ellipse class="o2" cx="18" cy="30" rx="12" ry="5"/></g><g><rect class="o" x="30" y="16" width="24" height="32" rx="6"/><rect class="c" x="30" y="23" width="24" height="3"/><rect class="c" x="30" y="32" width="24" height="3"/><rect class="c" x="30" y="41" width="24" height="3"/><ellipse class="o2" cx="42" cy="16" rx="12" ry="5"/></g><ellipse class="r2" cx="37" cy="51" rx="10.5" ry="9"/><ellipse class="r" cx="36" cy="50" rx="10" ry="8.5"/>',
  materiales:'<rect class="r" x="20" y="8" width="30" height="22" rx="3" transform="rotate(-6 35 19)"/><rect class="c" x="16" y="13" width="30" height="22" rx="3"/><path class="o" d="M6 22a4 4 0 0 1 4-4h12l4 5h28a4 4 0 0 1 4 4v24a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z"/><path class="o2" d="M6 28h52v3H6z" opacity=".5"/>',
  lanzamientos:'<path class="r" d="M24 38l-10 2 4 10 8-6zM40 38l10 2-4 10-8-6z"/><path class="c" d="M32 6c9 6 12 17 8 34H24C20 23 23 12 32 6z"/><path class="r" d="M32 6c5 3.4 8 8.4 9.3 14.2H22.7C24 14.4 27 9.4 32 6z"/><circle class="o" cx="32" cy="27" r="5"/><circle class="c" cx="32" cy="27" r="2.4"/><path class="r" d="M27 44c0 4 2 7 5 11 3-4 5-7 5-11z"/>',
  shows:'<path class="r" d="M6 16h12v32H6v-9a5 5 0 0 0 0-10v-4a5 5 0 0 0 0-9zM46 16h12v9a5 5 0 0 0 0 10v4a5 5 0 0 0 0 9H46z"/><rect class="c" x="18" y="16" width="28" height="32"/><path class="o" d="M32 22l2.8 6 6.5.7-4.9 4.4 1.4 6.4L32 36.2l-5.8 3.3 1.4-6.4-4.9-4.4 6.5-.7z"/>',
  clips:'<rect class="o" x="7" y="26" width="50" height="30" rx="5"/><rect class="c" x="13" y="32" width="38" height="18" rx="3"/><path class="r" d="M28 35v12l10-6z"/><path class="o" d="M7 22l46-11 2 8-46 11z"/><path class="c" d="M16 19.9l6-1.4 4 7.5-6 1.4zM28 17l6-1.4 4 7.5-6 1.4zM40 14.2l6-1.4 4 7.5-6 1.4z"/>',
  flyers:'<rect class="c2" x="25" y="10" width="30" height="38" rx="3" transform="rotate(8 40 29)"/><rect class="lo" x="27" y="12" width="26" height="34" rx="2" transform="rotate(8 40 29)"/><rect class="c" x="8" y="14" width="36" height="42" rx="3"/><rect class="lo" x="12" y="18" width="28" height="34" rx="2"/><circle class="r" cx="31" cy="27" r="4.5"/><path class="o" d="M13.5 50.5V44c5-6 9-6 13-2 3-3 7-3 12 2v6.5z"/>'
  };
  const im5=(n,cls)=>`<svg class="im5 i6 ${cls||''}" viewBox="0 0 64 64" aria-hidden="true">${I6[n]||''}</svg>`;
  const ic5=(n,t)=>`<span class="i5w" style="--t:${T5[t]||t||T5.salvia}"><svg class="i5" viewBox="0 0 32 32" aria-hidden="true">${I5[n]||I5.tarea}</svg></span>`;
  // 10/12 (Agus): Tu proyecto nuevo (duotono suave): metas con número grande, tareas con ícono, agenda, Tu web con vista previa y herramientas activas arriba
  function emMeta(m){ m=m||''; if(/^ig_/.test(m)) return ic5('camara','rosa'); if(/^sp_/.test(m)) return ic5('auris','oliva'); if(/^yt_/.test(m)) return ic5('play','coral');
    if(/roas/.test(m)) return ic5('grafico','azul'); if(/vta_|ventas|conversiones/.test(m)) return ic5((D.cliente||{}).nombre&&/andahazi|libro/i.test((D.cliente||{}).nombre)?'libro':'bolsa','arena'); if(/tk_/.test(m)) return ic5('ticket','rosa'); if(/msj/.test(m)) return ic5('chat','azul'); return ic5('meta','salvia'); }
  function lblMeta(x){ const t=String(x.t||''); const sn=t.replace(/^[\d.,\s]+/,'').trim(); return sn?sn.charAt(0).toUpperCase()+sn.slice(1):t; }
  function tileMeta(x){ const pct=Math.max(3,Math.min(100,x.pc||0));
    return `<button data-hito="${esc(x.id)}"><div class="ic">${emMeta(x.met)}${x.ok?`<span class="ok">${I('check')}</span>`:`<span class="pcn">${x.v==null?'—':x.pc+'%'}</span>`}</div>
      <div class="n">${x.v==null?'—':nf(x.v)}</div><div class="l">${esc(lblMeta(x))}</div><div class="mt">Meta: ${nf(x.o)}</div><div class="bar"><i style="width:${pct}%"></i></div></button>`; }
  function catTarea(t){ const s=String((t.titulo||'')+' '+(t.detalle||t.descripcion||'')).toLowerCase();
    if(/anim|video|clip|reel|film|graba/.test(s)) return ['claqueta','gris','Contenido audiovisual'];
    if(/comunic|post|prensa|newsletter|mail|redes|publica|pensar|idea/.test(s)&&!/box/.test(s)) return ['megafono','coral','Comunicación'];
    if(/lanzam|single|disco|estreno|box/.test(s)) return ['cohete','arena','Lanzamiento'];
    if(/show|fecha|gira|entrada|ticket/.test(s)) return ['ticket','rosa','Shows'];
    if(/playlist|curador|spotify/.test(s)) return ['nota','lila','Playlists'];
    if(/pago|venta|precio|factur|cobr/.test(s)) return ['bolsa','oliva','Ventas'];
    if(/web|landing|dominio/.test(s)) return ['globo','azul','Web'];
    if(/foto|sesi[oó]n|obra|muestra|serie/.test(s)) return ['obra','salvia','Obra'];
    return ['tarea','salvia','Tarea']; }
  function filaTarea5(t){ const ok=t.estado==='hecha', [ic,tn,cat]=catTarea(t);
    return `<div class="p5tr"><span class="lin"></span><button class="circ ${ok?'ok':''}" data-hecha="${t.id}" data-est="${ok?'pendiente':'hecha'}" aria-label="${ok?'Marcar como pendiente':'Marcar como hecha'}">${ok?I('check'):''}</button><span class="em">${({cohete:'lanzamientos',megafono:'convocatorias',claqueta:'clips',ticket:'shows',nota:'playlists',bolsa:'ventas',globo:'web',tarea:'tareas',obra:'flyers'})[ic]?im5(({cohete:'lanzamientos',megafono:'convocatorias',claqueta:'clips',ticket:'shows',nota:'playlists',bolsa:'ventas',globo:'web',tarea:'tareas',obra:'flyers'})[ic],'tk5'):ic5(ic,tn)}</span>
      <button class="tx" data-tarea="${t.id}"><b style="${ok?'text-decoration:line-through;color:var(--suave)':''}">${esc(t.titulo)}</b><small>${t.alarma&&!ok&&(!t.alarma_enviada||t.alarma_repite)?fAlarma(t):esc(cat)}</small></button><button class="go" data-tarea="${t.id}" aria-label="Editar">${I('chev')}</button></div>`; }

  function scProyecto5(){
    const base=DIA_SEL?new Date(DIA_SEL+'T12:00:00'):new Date(); const lun=new Date(base); lun.setDate(base.getDate()-((base.getDay()+6)%7));
    const A=agenda(), sel=DIA_SEL||hoyISO();
    const dias=[...Array(7)].map((_,i)=>{ const d=new Date(lun); d.setDate(lun.getDate()+i); const iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      return `<button data-dia="${iso}" class="${iso===sel?'on':''} ${A.some(x=>x.f===iso)?'pt':''}"><span>${DIA[d.getDay()]}</span><b>${d.getDate()}</b></button>`; }).join('');
    const MESL=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][base.getMonth()]+' '+base.getFullYear();
    const delDia=A.filter(x=>x.f>=sel).slice(0,3);
    const pend=(D.tareas||[]).filter(t=>t.estado!=='hecha'), hech=(D.tareas||[]).filter(t=>t.estado==='hecha'), verT=LS('vertodas')==='1';
    const ML=metas(0,1), act=ML.filter(x=>!x.ok), cum=ML.filter(x=>x.ok);
    const nom=(D.cliente||{}).nombre||'';
    // metas
    const bMetas=(tit,L,boton)=>`<div class="p5c"><div class="p5t"><h2 class="p5h2i">${tit==='Metas cumplidas'?im5('metas','h'):''}${tit}</h2>${boton?`<button class="p5pill" data-hnueva="1">${I('mas')}Nueva meta</button>`:''}</div>${L.length?`<div class="p5m">${L.map(tileMeta).join('')}</div>`:''}</div>`;
    let metasH='';
    if(act.length) metasH+=bMetas('Tus metas',act,true);
    if(cum.length) metasH+=bMetas('Metas cumplidas',cum,!act.length);
    if(!ML.length) metasH=`<div class="p5c"><div class="p5t"><h2>Tus metas</h2><button class="p5pill" data-hnueva="1">${I('mas')}Nueva meta</button></div><p class="p5vac">Todavía no tenés metas. Sumá una: por ejemplo, a cuántos seguidores querés llegar.</p></div>`;
    // web
    // 10/12 (Agus): una sola imagen general arriba y después el listado de webs como antes (no crece con muchas páginas)
    const W0=WEBS[0], visW=w=>USOW?(((USOW.webs||[]).find(x=>x.id===w.id)||{}).n||0):null, edW=w=>`${esc(w.url)}${w.url.includes('?')?'&':'?'}editar=${encodeURIComponent(w.slug||slug)}&k=${encodeURIComponent(tok)}`;
    const totW=(USOW?WEBS.reduce((t,w)=>t+(visW(w)||0),0):null);
    const webs=W0?`<div class="p5w"><div class="p5wb">${im5('web','w')}<svg style="display:none" viewBox="0 0 120 72" aria-hidden="true"><rect x="6" y="8" width="108" height="58" rx="9" fill="#fff" stroke="#1E2350" stroke-width="2"/><path d="M6 22h108" stroke="#1E2350" stroke-width="2"/><circle cx="17" cy="15" r="2.2" fill="#1E2350"/><circle cx="25" cy="15" r="2.2" fill="#1E2350"/><circle cx="33" cy="15" r="2.2" fill="#1E2350"/><rect x="18" y="31" width="44" height="7" rx="3.5" fill="#1E2350"/><rect x="18" y="43" width="32" height="5" rx="2.5" fill="#C9C3B6"/><rect x="18" y="53" width="22" height="6" rx="3" fill="#7A1F3A"/><rect x="72" y="30" width="30" height="28" rx="5" fill="#E7E9DA"/></svg>
      <div><b>${WEBS.length} ${WEBS.length>1?'páginas online':'página online'}</b>${totW!=null?`<small>${nf(totW)} visitas en 30 días</small>`:''}</div></div>
      ${(LS('verwebs')==='1'?WEBS:WEBS.slice(0,4)).map(w=>`<a class="row" href="${edW(w)}" target="_blank" rel="noopener"><span class="tile c">${I('web')}</span><span class="tx"><b>${esc(w.titulo||w.nombre||w.url.replace(/^https?:\/\//,'').replace(/\/$/,''))}</b><small>${esc(w.url.replace(/^https?:\/\//,'').replace(/\/$/,''))}${visW(w)!=null?` · ${nf(visW(w))} visitas en 30 días`:''}</small></span><span class="lk">Editá ${I('ext')}</span></a>`).join('')}${WEBS.length>4?`<button class="lk" id="v4vw" style="margin:10px 6px 4px">${LS('verwebs')==='1'?'Ver menos':'Ver todas ('+WEBS.length+')'} ${I('chev')}</button>`:''}</div>`:'';
    // herramientas
    const vt=tkUlt(), hayVtas=!!(document.querySelector('#app .ventaBox')||(D.cliente||{}).ventas_log_on||(D.ventas_log||[]).length);
    const TOOLS=[
      {t:'Convocatorias personalizadas',e:im5('convocatorias'),s:'Tu agente busca premios, becas y open calls',c:'#C8502E',b:'Explorar',vivo:!!((CONV&&(CONV.top||[]).length)||(CONVA&&CONVA.perfil)),at:'data-ir="conv"'},
      {t:'Playlists para tu proyecto',e:im5('playlists'),s:'Curadores para tu música',c:'#7B3FC4',b:'Ver playlists',vivo:!!(PLSget().items||[]).length,at:(PLSget().items||[]).length?'id="v4pls"':'data-prox="Playlists para tu proyecto"'},
      {t:'Cargar ventas',e:im5('ventas'),s:'Lo que vendiste este período',c:'#7C8A1E',b:'Cargar',vivo:hayVtas,at:'id="v4vtas"',solo:true},
      {t:'Materiales',e:im5('materiales'),s:'Tus archivos de Semilla',c:'#1F4FB3',b:'Ver archivos',vivo:true,at:'id="v4mat"'},
      {t:'Shows y entradas',e:im5('shows'),s:vt?(vt.nuevas_semana!=null?nf(vt.nuevas_pauta)+' vendidas esta semana':nf(vt.total_locs||vt.ventas)+' entradas vendidas'):'Tus fechas con venta de entradas',c:'#B0284A',b:'Ver entradas',vivo:!!vt,at:'data-ir="shows"'},
      {t:'Lanzamientos',e:im5('lanzamientos'),vivo:false,at:'data-prox="Lanzamientos"'},
      {t:'Clips y reels',e:im5('clips'),s:'Videolyrics para YouTube y Reels',c:'#5B3E86',b:'Armar video',vivo:!!REELS23[slug],at:REELS23[slug]?`onclick="location.href='/${REELS23[slug]}/reels/?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}'"`:'data-prox="Clips y reels"'},   // 23/12 (Agus): videolyrics
      {t:'Flyers',e:im5('flyers'),vivo:false,at:'data-prox="Flyers"'}
    ].filter(x=>!(x.solo&&!x.vivo));
    const viv=TOOLS.filter(x=>x.vivo), prox=TOOLS.filter(x=>!x.vivo);
    return `<div class="p5h"><h1>Tu proyecto</h1>${nom?`<div class="qn">${esc(nom)}</div>`:''}</div>
      ${metasH}
      <div class="tt"><h2 class="p5h2i">${im5('tareas','h')}Tareas</h2>${pend.length?`<span class="p5cnt">${pend.length} pendiente${pend.length>1?'s':''}</span>`:''}</div>
      <div class="p5tar">${pend.length?(verT?pend:pend.slice(0,3)).map(filaTarea5).join(''):`<div class="vacio">No tenés tareas pendientes.</div>`}</div>
      ${pend.length>3?`<button class="lk" id="v4vt" style="margin-top:10px">${verT?'Ver menos':'Ver todas ('+pend.length+')'} ${I('chev')}</button>`:''}
      <button class="p5nt" id="v4nt">${I('mas')}Nueva tarea</button>
      ${hech.length?`<button class="lk" id="v4vh" style="margin-top:12px">${LS('verhechas')==='1'?'Ocultar':'Ver'} hechas (${hech.length}) ${I('chev')}</button>${LS('verhechas')==='1'?`<div class="p5tar">${hech.map(filaTarea5).join('')}</div>`:''}`:''}
      <div class="tt"><h2>Agenda</h2><button class="p5pill" id="v4fecha">${I('mas')}Agregar</button></div>
      <div class="p5ag"><div class="mh"><b>${im5('agenda','c')}${MESL}</b><span><button data-sem="-7" aria-label="Semana anterior">${I('atras')}</button><button data-sem="7" aria-label="Semana siguiente">${I('chev')}</button></span></div><div class="semana">${dias}</div>
        <div class="pie">${delDia.length?delDia.map(filaAgenda).join(''):`<span style="display:inline-flex;align-items:center;gap:8px"><span style="display:flex;width:18px;height:18px">${I('cal')}</span>Sin eventos para este día.</span>`}</div></div>
      ${WEBS.length?`<div class="tt"><h2>${WEBS.length>1?'Tus webs':'Tu web'}</h2></div>${webs}`:''}
      ${landCard()}
      <div class="tt"><h2>Herramientas</h2>${viv.length?`<span class="p5pill" style="cursor:default">${I('check')}${viv.length} activa${viv.length>1?'s':''}</span>`:''}</div>
      ${viv.length?`<div class="p5hg">${viv.map(x=>`<button class="p5hk" ${x.at} style="--cc:${x.c}"><span class="e">${x.e}</span><b>${x.t}</b><small>${esc(x.s)}</small><span class="bt5">${x.b}</span></button>`).join('')}</div>`:''}
      ${prox.length?`<div class="p5px">Próximamente</div><div class="p5pg">${prox.map(x=>`<button class="p5pk" ${x.at}><span class="e">${x.e}</span><b>${x.t}</b></button>`).join('')}</div>`:''}`;
  }

  // 10/12 (Agus): «Creá tu landing» en la app 4, solo para los habilitados (crear_on lo decide la VM: landing.HABILITADOS)
  function landCard(){ if(!WINFO.crear_on) return ''; const L=WINFO.landing||{}, arm=L.estado==='armando';
    return `<div class="box" style="margin-top:12px;padding:16px"><p style="margin:0 0 12px;font-size:14.5px;line-height:1.45">${WEBS.length?'¿Querés una landing nueva? ':''}SemillaIA arma tu landing con todo lo que ya conectaste: tu Instagram, tu Spotify, tu YouTube, tus links y tus fechas. Después la editás cuando quieras.</p>${arm?`<p style="margin:0;font-weight:700">Armando tu landing…</p><p style="margin:4px 0 0;font-size:13.5px;opacity:.7">${esc(L.paso||'Estamos trabajando')}. Tarda alrededor de un minuto.</p>`:`<button class="bt n" id="v4land" style="width:100%">Creá tu landing</button>${L.estado==='error'?`<p style="margin:10px 0 0;font-size:13.5px;color:var(--vino)">${esc(L.error||'')}</p>`:''}`}</div>`; }
  function landSeguir(){ if(LANDT) return; LANDT=setInterval(()=>{ fetch(W+'/estado?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok)).then(r=>r.ok?r.json():null).then(j=>{ if(!j) return;
      const antes=JSON.stringify(WINFO.landing||{}); WINFO=j; WEBS=(j.webs||[]).filter(w=>!w.externa);
      if(!(j.landing&&j.landing.estado==='armando')){ clearInterval(LANDT); LANDT=null; if(TAB==='proyecto') pintar(); }
      else if(antes!==JSON.stringify(j.landing)&&TAB==='proyecto') pintar(); }).catch(()=>{}); },3000); }
  function scProyectoV4(){   // versión anterior (10/12): la usan todos salvo los de prueba del diseño nuevo
    const base=DIA_SEL?new Date(DIA_SEL+'T12:00:00'):new Date(); const lun=new Date(base); lun.setDate(base.getDate()-((base.getDay()+6)%7));
    const A=agenda(), sel=DIA_SEL||hoyISO();
    const dias=[...Array(7)].map((_,i)=>{ const d=new Date(lun); d.setDate(lun.getDate()+i); const iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      return `<button data-dia="${iso}" class="${iso===sel?'on':''} ${A.some(x=>x.f===iso)?'pt':''}"><span>${DIA[d.getDay()]}</span><b>${d.getDate()}</b></button>`; }).join('');
    const MESL=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'][base.getMonth()];
    const delDia=A.filter(x=>x.f>=sel).slice(0,3);
    const pend=(D.tareas||[]).filter(t=>t.estado!=='hecha'), hech=(D.tareas||[]).filter(t=>t.estado==='hecha'), verT=LS('vertodas')==='1';
    const hayVtas=!!(document.querySelector('#app .ventaBox')||(D.cliente||{}).ventas_log_on||(D.ventas_log||[]).length);
    const SK=[['Convocatorias personalizadas','estrella','Premios, becas y open calls para vos'],['Playlists para tu proyecto','musica','Curadores para tu música'],...(hayVtas?[['Cargar ventas','bolsa','Lo que vendiste en el período']]:[]),['Materiales','folder','Tus archivos de Semilla'],
      ['Lanzamientos','cohete','Landing y campaña de cada lanzamiento'],['Shows y entradas','ticket','Tus fechas con venta de entradas'],['Clips y reels','clip','Recortes de tu videoclip e ideas de reels'],['Flyers','imagen','Flyers para tus redes']];   // 10/12 (Agus): Convocatorias y Playlists arriba; Clips y Reels en una sola; Recursos pasan a Herramientas
    return `<h1>Tu proyecto</h1>
      ${metas(1)}
      <div class="tt"><h2>Tus webs</h2></div>
      <div class="box">${WEBS.length?WEBS.map(w=>`<a class="row" href="${esc(w.url)}${w.url.includes('?')?'&':'?'}editar=${encodeURIComponent(w.slug||slug)}&k=${encodeURIComponent(tok)}" target="_blank" rel="noopener"><span class="tile c">${I('web')}</span><span class="tx"><b>${esc(w.titulo||w.nombre||w.url.replace(/^https?:\/\//,'').replace(/\/$/,''))}</b><small>${esc(w.url.replace(/^https?:\/\//,'').replace(/\/$/,''))}${USOW?` · ${nf(((USOW.webs||[]).find(x=>x.id===w.id)||{}).n||0)} visitas en 30 días`:''}</small></span><span class="lk">Editá ${I('ext')}</span></a>`).join(''):`<div class="vacio">Todavía no tenés webs con Semilla.</div>`}</div>
      ${landCard()}
      <div class="tt"><h2>Tareas</h2>${pend.length>3?`<button class="lk" id="v4vt">${verT?'Ver menos':'Ver todas'} ${I('chev')}</button>`:''}</div>
      <div class="box">${pend.length?(verT?pend:pend.slice(0,3)).map(filaTarea).join(''):`<div class="vacio">No tenés tareas pendientes.</div>`}
        <button class="row" id="v4nt" style="color:var(--vino)"><span class="circ" style="border-style:dashed;border-color:var(--vino);color:var(--vino)">${I('mas')}</span><span class="tx"><b style="color:var(--vino)">Nueva tarea</b></span></button></div>
      ${hech.length?`<button class="lk" id="v4vh" style="margin-top:12px">${LS('verhechas')==='1'?'Ocultar':'Ver'} hechas (${hech.length}) ${I('chev')}</button>${LS('verhechas')==='1'?`<div class="box" style="margin-top:10px">${hech.map(filaTarea).join('')}</div>`:''}`:''}
      <div class="tt"><h2>Agenda</h2><button class="bt" id="v4fecha" style="height:46px;background:var(--salvia);border-color:transparent">${I('mas')}Agregar</button></div>
      <div class="box"><div class="mesh"><span>${MESL}</span><span><button data-sem="-7" aria-label="Semana anterior">${I('atras')}</button><button data-sem="7" aria-label="Semana siguiente">${I('chev')}</button></span></div><div class="semana">${dias}</div></div>
      <div class="box" style="margin-top:12px">${delDia.length?delDia.map(filaAgenda).join(''):`<div class="vacio">Nada agendado desde este día.</div>`}</div>
      <div class="tt"><h2>Herramientas</h2></div>
      <div class="skills">${SK.map(([t,ic,s])=>{ const vt=t==='Shows y entradas'?tkUlt():null;
        if(t==='Cargar ventas') return `<button class="sk" id="v4vtas"><span class="tile">${I(ic)}</span><b>${t}</b><small>${s}</small><span class="pie2"><span class="prox vivo">Cargar</span></span></button>`;
        if(t==='Clips y reels'&&REELS23[slug]) return `<button class="sk" onclick="location.href='/${REELS23[slug]}/reels/?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}'"><span class="tile">${I(ic)}</span><b>${t}</b><small>Videolyrics para YouTube y Reels</small><span class="pie2"><span class="prox vivo">Armar video</span></span></button>`;   // 23/12 (Agus)
        if(t==='Playlists para tu proyecto'&&(PLSget().items||[]).length) return `<button class="sk" id="v4pls"><span class="tile">${I(ic)}</span><b>${t}</b><small>Curadores para contactar</small><span class="pie2"><span class="prox vivo">${PLS.items.filter(x=>x.estado==='pendiente').length} para contactar</span></span></button>`;
        if(t==='Materiales') return `<button class="sk" id="v4mat"><span class="tile">${I(ic)}</span><b>${t}</b><small>${s}</small><span class="pie2"><span class="prox vivo">Ver</span></span></button>`;
        if(t==='Convocatorias personalizadas'&&CONV&&(CONV.top||[]).length) return `<button class="sk" data-ir="conv"><span class="tile">${I(ic)}</span><b>${t}</b><small>${s}</small><span class="pie2"><span class="prox vivo">${CONV.top.length} nuevas</span></span></button>`;
        return vt?`<button class="sk" data-ir="shows"><span class="tile">${I(ic)}</span><b>${t}</b><small>${s}</small><span class="pie2"><span class="prox vivo">${vt.nuevas_semana!=null?nf(vt.nuevas_pauta)+' vendidas esta semana':nf(vt.total_locs||vt.ventas)+' entradas vendidas'}</span></span></button>`
          :`<button class="sk" data-prox="${esc(t)}"><span class="tile">${I(ic)}</span><b>${t}</b><small>${s}</small><span class="pie2"><span class="prox">Próximamente</span></span></button>`; }).join('')}</div>`;
  }

  // ===================== SemillaIA 2.2 (12/12, Agus): rediseño con collage de grabados. Primero en Eupátridas =====================
  /* 22/12 (Agus): botón "TUS CAMPAÑAS CON SEMILLAREDES" a la página de anuncios de cada cliente */
  const ANUNCIOS={'federico-andahazi':'https://semillaredes.com/federicoandahazi/anuncios/','felipe-gonzalez':'https://semillaredes.com/rauosito/anuncios/','xoan-curiel':'https://semillaredes.com/xoancuriellanding/anuncios/','silvina':'https://semillaredes.com/msrdigitalartlanding/anuncios/','hernan-onirico':'https://semillaredes.com/hernanoniricolanding/anuncios/','maria-marta-crespo':'https://semillaredes.com/mariamartacrespopequenoformato/anuncios/'};
  const CARR29={'federico-andahazi':1};   /* 29/12 (Agus): carritos sin terminar de la tienda, página privada con el token de la app */
  const ANUNCIOS_VIVO={'semilla-redes':1,'hernan-onirico':1,'hernan-onirico-2':1,'alan-sutton':1,'andrea-guedella':1,'berco-estudio':1,'betsy-grinblat':1,'bodegon-para':1,'capilla-del-lago-vcp':1,'federico-andahazi':1,'felipe-gonzalez':1,'flor-del-valle':1,'flor-scott':1,'jimena-mercedes':1,'lara-fichera':1,'lu-glass':1,'marcos-cifuentes':1,'maria-marta-crespo':1,'miri-marchese':1,'mora':1,'piku-yoga':1,'silvina':1,'sin-fronteras-duo':1,'sin-fronteras-duo-2':1,'spam-studio':1,'xoan-curiel':1,'yamila-beraja':1};   /* 30/12 (Agus): Tus anuncios en vivo, con botón de apagar — todos los que pagan algún servicio */
  const urlAnun=()=>ANUNCIOS_VIVO[slug]?`https://vm.semillaredes.com/web/anuncios?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}`:ANUNCIOS[slug];
  const btnCamp=()=>(urlAnun()?`<a href="${urlAnun()}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:14px 0 4px;padding:18px 16px;border-radius:16px;background:#1A2456;color:#F2EDE4;text-decoration:none;font:800 15.5px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.06em;text-align:center;box-shadow:0 6px 18px rgba(26,36,86,.25)">TUS CAMPAÑAS CON SEMILLAREDES <span style="font-size:18px">↗</span></a>`:'')+(CARR29[slug]?`<a href="https://vm.semillaredes.com/web/carritos?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;padding:16px;border-radius:16px;background:#fff;color:#1A2456;border:2px solid #1A2456;text-decoration:none;font:800 15px/1.2 system-ui,-apple-system,sans-serif;letter-spacing:.06em;text-align:center">CARRITOS SIN TERMINAR <span style="font-size:18px">↗</span></a>`:'');
  let V22=false, V5=null;   // V5 (16/12): capa de diseño nuevo (app5.js), solo perfiles de prueba
  // se define en V3 (slug existe recién ahí)
  const ICS='01-tu-proyecto 02-pincelada-titulo 03-inicio 04-metricas 05-formacion 06-tu-cuenta 07-agenda 08-tus-webs 09-herramientas 10-metas-cumplidas 11-tareas 12-chat-semilla 13-reunion-con-agus 14-seguidores-instagram 15-retorno-anuncios 16-consultas 17-ventas-meta 18-visitas-web 19-alcance 20-campanas 21-cuenta-publicitaria 22-publicos 23-donde-estan-tus-seguidores 24-contactos-web 25-entradas-vendidas 26-reservas 27-oyentes-spotify 28-vistas-youtube 29-wishlists-steam 30-resumen-periodo 31-meta-generica 32-convocatorias-personalizadas 33-playlists-para-tu-proyecto 34-ventas 35-archivos-semilla 36-shows-y-entradas 37-lanzamientos 38-clips-y-reels 39-flyers 40-stock 41-tarea-material 42-tarea-pieza-artistica 43-tarea-video 44-tarea-foto 45-tarea-texto-copy 46-tarea-reunion 47-tarea-pago 48-tarea-web 49-tarea-lanzamiento 50-tarea-show 51-tarea-publicidad 52-tarea-redes 53-tarea-generica 54-web-inicio 55-web-curso 56-web-evento 57-web-tienda 58-web-disco 59-web-galeria-obra 60-web-contacto 61-web-posgrado 62-web-generica 63-clase 64-clase-completada 65-archivo 66-material-descargable 67-presentarme 68-desestimar 69-dossier 70-memoria-del-proyecto 71-requisitos-ok 72-sin-metas 73-sin-tareas 74-sin-eventos 75-sin-webs 76-sin-conexion 77-proximamente 78-meta-alcanzada 79-cargando 80-yoga-esencial 81-posgrado 82-curso-pedagogia'.split(' ');
  const ic22=(n,cls)=>{ const f=ICS.find(x=>x.slice(3)===n)||'53-tarea-generica'; /* 22/12: iconografía contemporánea (línea azul + acento coral, fichas y stickers) solo en el perfil de prueba */ return window.IC23?`<img class="i22 i23 ${cls||''}" src="/img/v23/ic-${f}.svg?v=4" alt="" decoding="async">`:`<img class="i22 ${cls||''}" src="/img/v22/ic-${f}.webp" alt="" decoding="async">`; };
  const MESL22=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'], DIAL22=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  let REU22=null;
  function cab22(tit,sub,icon){ return `<div class="c22"><div class="c22t"><h1><span>${tit}</span></h1>${sub?`<p>${sub}</p>`:''}</div>${icon?ic22(icon,'c22i'):''}</div>`; }
  function sec22(tit,sub,icon,extra){ return `<div class="s22"><div class="s22h"><h2>${tit}</h2>${extra||''}${icon?ic22(icon,'s22i'):''}</div>${sub?`<p class="s22s">${sub}</p>`:''}</div>`; }
  const fila22=(icon,tit,sub,at,der)=>`<${at&&/^href=/.test(at)?'a':'button'} class="f22" ${at||''}>${ic22(icon,'i40')}<span class="t22"><b>${tit}</b>${sub?`<small>${sub}</small>`:''}</span>${der||''}</${at&&/^href=/.test(at)?'a':'button'}>`;
  const vacio22=(icon,txt)=>`<div class="v22">${ic22(icon,'i64')}<p>${txt}</p></div>`;
  function icMeta22(m){ m=m||''; return /^ig_followers/.test(m)?'seguidores-instagram':/^ig_visitas/.test(m)?'alcance':/^sp_/.test(m)?'oyentes-spotify':/^yt_/.test(m)?'vistas-youtube':/roas/.test(m)?'retorno-anuncios':/msj_mensajes/.test(m)?'consultas':/vta_|conversiones/.test(m)?'ventas-meta':/^tk_/.test(m)?'entradas-vendidas':/web/.test(m)?'visitas-web':'meta-generica'; }
  function catTarea22(t){ const s=String((t.titulo||'')+' '+(t.detalle||t.descripcion||'')).toLowerCase();
    if(/reuni|llamad|zoom|meet|encuentro/.test(s)) return ['tarea-reunion','Reunión'];
    if(/pago|cobr|factur|precio|transfer/.test(s)) return ['tarea-pago','Pago'];
    if(/video|clip|reel|film|grabar video/.test(s)) return ['tarea-video','Video'];
    if(/foto|sesi[oó]n/.test(s)) return ['tarea-foto','Foto'];
    if(/anuncio|campa[ñn]a|pauta|publicidad|ads\b/.test(s)) return ['tarea-publicidad','Publicidad'];
    if(/lanzam|single|disco|estreno|[aá]lbum|\bep\b/.test(s)) return ['tarea-lanzamiento','Lanzamiento'];
    if(/show|fecha|gira|entrada|ticket|recital|toque/.test(s)) return ['tarea-show','Show'];
    if(/web|landing|dominio|p[aá]gina/.test(s)) return ['tarea-web','Web'];
    if(/redes|instagram|tiktok|historia|stories|posteo|publicar/.test(s)) return ['tarea-redes','Redes'];
    if(/texto|copy|bio|gacetilla|prensa|escrib/.test(s)) return ['tarea-texto-copy','Texto'];
    if(/material|mandar|enviar|subir|archivo/.test(s)) return ['tarea-material','Material'];
    if(/obra|pieza|cuadro|serie|canci[oó]n|tema|compon|grab|ensay|mezcl/.test(s)) return ['tarea-pieza-artistica','Pieza artística'];
    return ['tarea-generica','Tarea']; }
  function icWeb22(w){ const s=String((w.titulo||'')+' '+(w.nombre||'')+' '+(w.url||'')).toLowerCase();
    return /posgrado/.test(s)?'web-posgrado':/curso|clase|taller|formaci|instructorado|pedagog/.test(s)?'web-curso':/evento|festival|show|fecha|gira/.test(s)?'web-evento':/tienda|shop|cat[aá]logo|store/.test(s)?'web-tienda':/disco|[aá]lbum|single|lanzam|plutonica|\bep\b/.test(s)?'web-disco':/galer|obra|portfolio|muestra/.test(s)?'web-galeria-obra':/contacto/.test(s)?'web-contacto':/landing|inicio|home/.test(s)?'web-inicio':'web-generica'; }
  function filaTarea22(t){ const ok=t.estado==='hecha', [ic,cat]=catTarea22(t), al=t.alarma&&!ok&&(!t.alarma_enviada||t.alarma_repite);
    return `<div class="f22 tk22"><button class="cb22 ${ok?'ok':''}" data-hecha="${t.id}" data-est="${ok?'pendiente':'hecha'}" aria-label="${ok?'Marcar como pendiente':'Marcar como hecha'}">${ok?I('check'):''}</button>${ic22(ic,'i40')}<button class="t22" data-tarea="${t.id}"><b style="${ok?'text-decoration:line-through;color:#8A857A':''}">${esc(t.titulo)}</b><small>${esc(cat)}${al?' · '+fAlarma(t):''}</small></button></div>`; }

  function scInicio22(){
    const M=metricas(), tot=M.ult('ig_followers_total'), meta=META(), hoy=new Date(), pend=(D.tareas||[]).filter(t=>t.estado!=='hecha'), dr=DROPS[0];
    let h=cab22(`Hola, ${esc(SALUDO())}`,`${DIAL22[hoy.getDay()]} ${hoy.getDate()} de ${MESL22[hoy.getMonth()]}`,'inicio'); h+=btnCamp();
    if(tot!=null){ const sup=meta&&tot>=meta, pc=meta?Math.min(100,Math.round(tot*100/meta)):0;
      h+=sec22('Tu comunidad en Instagram',meta&&!sup?`Tu avance hacia los ${nf(meta)} seguidores.`:sup?`Superaste tu meta de ${nf(meta)} seguidores.`:'Seguidores totales en Instagram.')
        +`<div class="k22 com22"><div class="cr22">${ic22(sup?'meta-alcanzada':'seguidores-instagram','i56')}<div><b class="nn22">${nf(tot)}</b><small>seguidores</small></div></div>
          ${meta?`<div class="b22"><i style="width:${Math.max(3,pc)}%"></i></div><p class="m22">${sup?'Meta alcanzada':`${pc} % de tu meta · faltan ${nf(meta-tot)}`}</p>`:''}
          <button class="o22" data-ir="ia">Ver mi comunidad</button></div>`; }
    h+=bloqueObjVentas(); h+=bloqueConsultas();   // 29/12 (Agus): primero la presentación en azul, después las consultas
    const Q=[];
    // 22/12 (Agus): Planner de contenido y Tus anuncios (cada publicación/anuncio tal cual sale en Instagram, para aprobar o comentar)
    const PLAN22={'betsy-grinblat':'betsygrinblat','miri-marchese':'mirimarchese','semilla-redes':'semillaredes','piku-yoga':'pikuyoga','lu-glass':'luglass','bodegon-para':'bodegonpara','yamila-beraja':'yamilaberaja','maria-marta-crespo':'mariamartacrespo','hernan-onirico':'hernanonirico','audova':'audova','spam-studio':'spamstudio','alan-sutton':'alansutton','federico-andahazi':'federicoandahazi','mavela':'mavela','felipe-gonzalez':'felipegonzalez','andrea-guedella':'andreaguedella','flor-del-valle':'flordelvalle','sin-fronteras-duo':'sinfronterasduo','sin-fronteras-duo-2':'sinfronterasduo','berco-estudio':'bercoestudio','jimena-mercedes':'jimenamercedes'}[slug];
    if(PLAN22){ Q.push(fila22('agenda','Planner de contenido','Tus próximas publicaciones, para aprobar',`href="/${PLAN22}/planner/?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}&v=${Date.now()}"`)); }
    if((CONV&&(CONV.top||[]).length)||(CONVA&&CONVA.perfil)) Q.push(fila22('convocatorias-personalizadas','Agente de convocatorias',CONV&&(CONV.top||[]).length?`${nf((CONV.top||[]).length)} abiertas para vos`:'Activalo y te trae hasta 4 por mes','data-ir="conv"'));
    Q.push(pend.length?fila22('tareas','Revisar tareas',`${pend.length} pendiente${pend.length>1?'s':''}`,'data-ir="proyecto"'):fila22('tareas','Sumar una tarea','Anotá lo próximo que tenés que hacer','id="v4tarea"'));
    if(WEBS.length) Q.push(fila22('tus-webs',WEBS.length>1?'Editar tus webs':'Editar tu web',`${WEBS.length} ${WEBS.length>1?'páginas online':'página online'}`,'data-ir="proyecto"'));
    if(dr) Q.push(fila22('archivo','Leer el drop del viernes',esc(dr.titulo),`href="${esc(dr.url)}" target="_blank" rel="noopener"`));
    h+=sec22('Qué podés hacer ahora','Elegí por dónde seguir.')+`<div class="k22 q22">${Q.join('')}</div>`;
    h+=`${bloqueCuenta()}${bloqueContactos()}${bloqueVentasSemilla()}${bloqueEntradas()}${bloqueReservas()}${bloqueWishlist()}${bloqueCampanas()}`;
    if(REU22&&REU22.inicio){ const a=new Date(REU22.inicio), b=REU22.fin?new Date(REU22.fin):null, hh=d=>d.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Argentina/Buenos_Aires'});
      h+=sec22('Próxima reunión con Agus','Seguimiento de tu proyecto.')+`<div class="k22">${fila22('reunion-con-agus',`${DIAL22[a.getDay()]} ${a.getDate()} de ${MESL22[a.getMonth()]}`,`${hh(a)}${b?' a '+hh(b):''} · Videollamada`)}</div>`; }
    const U=CHAT.filter(m=>!m.hola).slice(-2);
    h+=sec22('Chat con Semilla',U.length?'Últimos mensajes de tu proyecto.':'Preguntá lo que necesites sobre tu proyecto.','chat-semilla')
      +`<div class="k22 ch22">${U.map(m=>`<div class="mg22 ${m.rol==='ia'?'ia':'yo'}"><span>${m.rol==='ia'?'Semilla':'Vos'}</span><p>${esc(corta(m.texto,140))}</p></div>`).join('')}
        <form id="c22f"><label for="c22i">Tu mensaje</label><input id="c22i" placeholder="Escribí a Semilla…" autocomplete="off"><button class="n22" type="submit">Enviar mensaje</button></form></div>`;
    if(STK&&(STK.items||[]).length) h+=`<div class="k22" style="margin-top:12px">${fila22('stock','Stock',stkResumen(),'data-ir="stock"')}</div>`;
    return h;
  }

  function scProyecto22(){   // 12/12 (Agus): Tu proyecto según su tríptico (metas, tareas, agenda, páginas, herramientas, próximamente)
    const base=DIA_SEL?new Date(DIA_SEL+'T12:00:00'):new Date(); const lun=new Date(base); lun.setDate(base.getDate()-((base.getDay()+6)%7));
    const A=agenda(), sel=DIA_SEL||hoyISO();
    const dias=[...Array(7)].map((_,i)=>{ const d=new Date(lun); d.setDate(lun.getDate()+i); const iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      return `<button data-dia="${iso}" class="${iso===sel?'on':''} ${A.some(x=>x.f===iso)?'pt':''}"><span>${DIA[d.getDay()]}</span><b>${d.getDate()}</b></button>`; }).join('');
    const MESA=MESL22[base.getMonth()].replace(/^./,c=>c.toUpperCase())+' '+base.getFullYear();
    const delDia=A.filter(x=>x.f>=sel).slice(0,3);
    const pend=(D.tareas||[]).filter(t=>t.estado!=='hecha'), hech=(D.tareas||[]).filter(t=>t.estado==='hecha'), verT=LS('vertodas')==='1';
    const ML=metas(0,1), act=ML.filter(x=>!x.ok), cum=ML.filter(x=>x.ok);
    const visW=w=>USOW?(((USOW.webs||[]).find(x=>x.id===w.id)||{}).n||0):null, edW=w=>`${esc(w.url)}${w.url.includes('?')?'&':'?'}editar=${encodeURIComponent(w.slug||slug)}&k=${encodeURIComponent(tok)}`, totW=USOW?WEBS.reduce((t,w)=>t+(visW(w)||0),0):null;
    const vt=tkUlt(), hayVtas=!!(document.querySelector('#app .ventaBox')||(D.cliente||{}).ventas_log_on||(D.ventas_log||[]).length);
    const nomW=w=>esc(w.titulo||w.nombre||w.url.replace(/^https?:\/\//,'').replace(/\/$/,''));
    const metaFila=x=>`<button class="m23" data-hito="${esc(x.id)}"><span class="ic">${ic22(x.ok?'metas-cumplidas':icMeta22(x.met))}</span><span class="tx"><b>${esc(x.ok?x.t:lblMeta(x))}</b><span class="ln"><span>${x.v==null?'Sin datos todavía':`${nf(x.v)} de ${nf(x.o)}`}</span><strong>${x.v==null?'—':x.pc+'%'}</strong></span><span class="b22"><i style="width:${Math.max(3,x.pc||0)}%"></i></span></span></button>`;
    let h=`<div class="c23"><div class="c23t"><h1><span>Tu proyecto</span></h1><p>${esc(SALUDO_LARGO()||'')}</p></div>${ic22('tu-proyecto','c23i')}</div>`;
    // metas
    h+=sec22('Avance de tus metas',ML.length?'Así viene tu proyecto en números.':'Elegí a dónde querés llegar.');
    h+=act.length?`<div class="l23 mt23">${act.map(metaFila).join('')}</div>`:`<div class="k22">${vacio22('sin-metas',cum.length?'Cumpliste todas tus metas. Sumá una nueva.':'Todavía no tenés metas. Sumá una: por ejemplo, a cuántos seguidores querés llegar.')}</div>`;
    h+=`<button class="o23" data-hnueva="1">${I('mas')}Agregar meta</button>`;
    if(cum.length) h+=sec22('Metas cumplidas','Lo que ya lograste.')+`<div class="l23">${cum.map(metaFila).join('')}</div>`;
    // tareas
    h+=sec22('Tareas pendientes',pend.length?'Acciones concretas para avanzar ahora.':'Todo al día.','',pend.length?`<span class="n23">${pend.length}</span>`:'');
    h+=`<div class="k23">${pend.length?(verT?pend:pend.slice(0,3)).map(t=>{ const [ic]=catTarea22(t), al=t.alarma&&(!t.alarma_enviada||t.alarma_repite);
        return `<div class="t23"><button class="cb22" data-hecha="${t.id}" data-est="hecha" aria-label="Marcar como hecha"></button>${ic22(ic,'ti')}<button class="tx" data-tarea="${t.id}"><b>${esc(t.titulo)}</b>${al?`<small>${fAlarma(t)}</small>`:''}</button></div>`; }).join('')
        :vacio22('sin-tareas','No tenés tareas pendientes.')}
      ${LS('verhechas')==='1'?hech.map(t=>{ const [ic]=catTarea22(t); return `<div class="t23 hecha"><button class="cb22 ok" data-hecha="${t.id}" data-est="pendiente" aria-label="Marcar como pendiente">${I('check')}</button>${ic22(ic,'ti')}<button class="tx" data-tarea="${t.id}"><b>${esc(t.titulo)}</b></button></div>`; }).join(''):''}
      <div class="bb23"><button class="nb23" id="v4nt">${I('mas')}Crear tarea</button>${pend.length>3?`<button class="ob23" id="v4vt">${verT?'Ver menos':`Ver las ${pend.length} tareas`}</button>`:''}</div>
      ${hech.length?`<button class="lk22" id="v4vh">${LS('verhechas')==='1'?'Ocultar':'Ver'} hechas (${hech.length})</button>`:''}</div>`;
    // agenda
    h+=sec22('Agenda del proyecto','Agendá fechas y recordatorios.','agenda');
    h+=`<div class="k23 ag23"><div class="mh"><button data-sem="-7" aria-label="Semana anterior" style="transform:scaleX(-1)">${I('chev')}</button><b>${MESA}</b><button data-sem="7" aria-label="Semana siguiente">${I('chev')}</button></div>
      <div class="wk23">${dias}</div>
      ${delDia.length?`<div class="ev23">${delDia.map(x=>{ const d=new Date(x.f+'T12:00:00'); return `<div class="e23">${ic22(x.s==='Tarea'?'tareas':'agenda','ti')}<span class="tx"><b>${esc(corta(x.t,48))}</b><small>${DIA[d.getDay()]} ${d.getDate()} de ${MESL22[d.getMonth()]} · ${esc(x.s)}${x.f===hoyISO()?' · Hoy':''}</small></span></div>`; }).join('')}</div>`
        :`<div class="va23">${ic22('sin-eventos','vi')}<p>No tenés eventos desde este día.</p></div>`}
      <button class="nb23 c" id="v4fecha">${I('mas')}Agregar evento</button></div>`;
    // páginas
    if(WEBS.length){ const L=LS('verwebs')==='1'?WEBS:WEBS.slice(0,4);
      h+=sec22(WEBS.length>1?'Páginas de tu web':'Tu página web',`${WEBS.length} ${WEBS.length>1?'publicadas':'publicada'}${totW!=null?` · ${nf(totW)} ${totW===1?'visita':'visitas'} en 30 días`:''}.`);
      h+=`<div class="k23">${L.map(w=>{ const v=visW(w); return `<div class="w23">${ic22(icWeb22(w),'ti')}<span class="tx"><b>${nomW(w)}</b><small>${v!=null?`${nf(v)} ${v===1?'visita':'visitas'}`:esc(w.url.replace(/^https?:\/\//,'').replace(/\/$/,''))}</small></span><a class="ed23" href="${edW(w)}" target="_blank" rel="noopener">Editar página</a></div>`; }).join('')}</div>
        ${WEBS.length>4?`<button class="o23" id="v4vw">${LS('verwebs')==='1'?'Ver menos':`Ver las ${WEBS.length} páginas`}</button>`:''}`; }
    h+=landCard();
    // herramientas
    const T=[
      {i:'convocatorias-personalizadas',t:'Convocatorias',s:CONV&&(CONV.top||[]).length?`${nf((CONV.top||[]).length+(CONV.resto||[]).length)} abiertas para vos.`:'',b:'Ver convocatorias',vivo:!!(CONV&&(CONV.top||[]).length),at:'data-ir="conv"',p:'Convocatorias personalizadas'},
      {i:'playlists-para-tu-proyecto',t:'Playlists',s:(PLSget().items||[]).length?'Curadores listos para que los contactes.':'',b:'Ver playlists',vivo:!!(PLSget().items||[]).length,at:'id="v4pls"',p:'Playlists para tu proyecto'},
      {i:'ventas',t:'Ventas',s:'Llevá un registro de lo que vendés.',b:'Registrar venta',vivo:hayVtas,at:'id="v4vtas"',solo:true},
      {i:'archivos-semilla',t:'Archivos de Semilla',s:'Encontrá tus plantillas y materiales.',b:'Abrir archivos',vivo:true,at:'id="v4mat"'},
      {i:'shows-y-entradas',t:'Shows y entradas',s:vt?(vt.nuevas_semana!=null?nf(vt.nuevas_pauta)+' vendidas esta semana.':nf(vt.total_locs||vt.ventas)+' entradas vendidas.'):'',b:'Ver entradas',vivo:!!vt,at:'data-ir="shows"',p:'Shows y entradas'},
      {i:'lanzamientos',t:'Lanzamientos',vivo:false,p:'Lanzamientos'},
      {i:'clips-y-reels',t:'Clips y reels',s:'Videolyrics para YouTube y Reels.',b:'Armar video',vivo:!!REELS23[slug],at:REELS23[slug]?`onclick="location.href='/${REELS23[slug]}/reels/?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}'"`:'',p:'Clips y reels'},
      {i:'flyers',t:'Flyers',vivo:false,p:'Flyers'}
    ].filter(x=>!(x.solo&&!x.vivo));
    const tv=T.filter(x=>x.vivo), tp=T.filter(x=>!x.vivo);
    if(tv.length) h+=sec22('Herramientas del proyecto','Recursos para gestionar y hacer crecer tu proyecto.')+`<div class="l23 hv23">${tv.map(x=>`<div class="h23"><span class="ic">${ic22(x.i)}</span><span class="tx"><b>${x.t}</b>${x.s?`<small>${esc(x.s)}</small>`:''}</span><button class="nb23" ${x.at}>${x.b}</button></div>`).join('')}</div>`;
    if(tp.length) h+=sec22('Próximamente','Estas herramientas todavía no están disponibles.')+`<div class="l23 px23">${tp.map(x=>`<button class="p23" data-prox="${esc(x.p)}">${ic22(x.i,'pi')}<b>${x.t}</b></button>`).join('')}</div>`;
    return h;
  }

  function scFormacion22(){
    const q=(LS('q')||'').toLowerCase(), L=DROPS.filter(x=>!q||(x.titulo+' '+(x.categoria||'')+' '+(x.resumen||'')).toLowerCase().includes(q)), d0=DROPS[0];
    let h=cab22('Formación','Método Semilla · Drops y clases','formacion');
    if(d0) h+=sec22('Seguí aprendiendo','El drop de esta semana.')+`<div class="k22">${fila22('archivo',esc(d0.titulo),`Drop #${d0.n}${d0.categoria?' · '+esc(d0.categoria):''}`)}<a class="n22" href="${esc(d0.url)}" target="_blank" rel="noopener">Leer el drop</a>${d0.audio?`<a class="o22" href="${esc(d0.audio)}" target="_blank" rel="noopener">Escuchar</a>`:''}</div>`;
    h+=sec22('Explorá el archivo','Drops de los viernes · Texto y audio.','archivo')
      +`<label class="bq22">${I('lupa')}<input id="v4q" placeholder="Buscá por tema" value="${esc(LS('q')||'')}"></label>
        <div class="k22">${L.slice(q?0:1,q?8:7).map(x=>fila22('archivo',esc(x.titulo),`Drop #${x.n}${x.categoria?' · '+esc(x.categoria):''}`,`href="${esc(x.url)}" target="_blank" rel="noopener"`)).join('')||`<p class="nada22">No encontré drops con ese tema.</p>`}
        <a class="o22" href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Ver todos los drops</a></div>`;
    h+=sec22('El programa','Modelo de negocio, comunicación y publicidad.','clase')
      +`<div class="k22"><p class="pr22"><b>13 clases</b><span>en 3 módulos, con seguimiento de Agus.</span></p>${CLASES.map(([m,ic,Lc])=>`<div class="f22 px22">${ic22('clase','i40')}<span class="t22"><b>${m}</b><small>${Lc.length} clases</small><span class="chip22">En el Aula</span></span></div>`).join('')}
        <a class="n22" href="https://vm.semillaredes.com/aula/" data-aula target="_blank" rel="noopener">Entrar al Aula</a>
        <a class="o22" href="https://semillaredes.com/formacion" target="_blank" rel="noopener">Conocé la Formación</a></div>`;
    return h;
  }

  // las demás pantallas (Métricas, Tu cuenta, Shows, Stock…) conservan su contenido y toman el estilo 2.2
  const SEC22={'Resumen del período':'resumen-periodo','Lo que está corriendo':'campanas','Tus campañas':'campanas','Tu campaña':'campanas','Evolución de tus campañas':'campanas','Evolución de tu campaña':'campanas','Seguimiento de campañas':'campanas',
    'Públicos de los anuncios':'publicos','Públicos de anuncios':'publicos','Cuenta publicitaria':'cuenta-publicitaria','Tus cuentas publicitarias':'cuenta-publicitaria','Contactos de tu web':'contactos-web','Para escribirles':'consultas',
    'Ventas':'ventas','Entradas':'entradas-vendidas','Reservas':'reservas','Dónde están tus seguidores':'donde-estan-tus-seguidores','Tus curvas de Instagram':'seguidores-instagram','Cómo creció':'seguidores-instagram',
    'Todos los números':'resumen-periodo','Cómo vienen, semana a semana':'resumen-periodo','Wishlists en Steam':'wishlists-steam','Tu curva en Steam':'wishlists-steam','Próximas fechas':'agenda','Plan y pagos':'tarea-pago',
    'Conexiones y acceso':'tu-cuenta','Tu web':'tus-webs','Tus webs':'tus-webs','Lo principal':'resumen-periodo','Ventas de Semilla':'ventas'};
  const CAB22={'Métricas':'metricas','Tu cuenta':'tu-cuenta','Shows y entradas':'shows-y-entradas','Stock':'stock','Convocatorias personalizadas':'convocatorias-personalizadas','Análisis completo':'resumen-periodo'};
  function decorar22(r){ const s=r.querySelector('.sc'); if(!s) return;
    const h1=s.querySelector('h1'); if(h1&&!h1.closest('.c22,.c23')){ const t=h1.textContent.trim(), sub=t==='Tu cuenta'?SALUDO_LARGO():t==='Métricas'?'Cómo viene tu proyecto':'';
      const d=document.createElement('div'); d.innerHTML=cab22(esc(t),esc(sub||''),CAB22[t]||'resumen-periodo'); h1.replaceWith(d.firstChild); }
    s.querySelectorAll('.tt').forEach(tt=>{ const h=tt.querySelector('h2'); if(!h||tt.querySelector('.s22i')) return; const ic=SEC22[h.textContent.trim()]; if(ic&&tt.children.length===1){ tt.insertAdjacentHTML('beforeend',ic22(ic,'s22i')); } }); }
  const CSS22=`
  body.v4.b22{background:#F7F1E6!important}
  #v4.v22{--c22:#F7F1E6;--k22:#FBF8F2;--l22:#E4DCCB;--n22:#1C3557;--o22:#7E8034;--o22d:#5F6124;--r22:#E48B7B;--g22:#5E5A52;--crema:#F7F1E6;--card:#FBF8F2;--linea:#E4DCCB;--tinta:#1F1F1F;--navy:#1C3557;--vino:#1C3557;background:var(--c22);color:#1F1F1F}
  #v4.v22 .hd{background:var(--c22);border-bottom:1px solid var(--l22);padding:calc(10px + env(safe-area-inset-top,0px)) 16px 10px}
  #v4.v22 .hd .wm{color:var(--n22);font-size:24px;letter-spacing:-.4px} #v4.v22 .hd .wm b{color:var(--n22)} 
  #v4.v22 .rd{border:0;background:transparent;color:var(--n22)} #v4.v22 .rd.av{background:var(--o22);color:#F7F1E6;font-size:15px}
  #v4.v22 .sc{padding:18px 16px 8px}
  #v4.v22 .c22{display:flex;align-items:center;gap:12px;margin:4px 0 8px}
  #v4.v22 .c22t{flex:1;min-width:0}
  #v4.v22 .c22 h1{margin:0;font:italic 800 31px/1.14 "Playfair Display",Georgia,serif;letter-spacing:-.5px;color:var(--n22)}
  #v4.v22 .c22 h1 span{background:url(/img/v22/ic-02-pincelada-titulo.webp) no-repeat 0 92%/100% 48%;padding:0 8px 2px 2px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  #v4.v22 .c22 p{margin:6px 0 0;font-size:15px;line-height:20px;color:var(--g22)}
  #v4.v22 .c22i{width:84px;height:56px;object-fit:contain;flex:none}
  #v4.v22 .s22{margin:28px 0 12px}
  #v4.v22 .s22h,#v4.v22 .tt{display:flex;align-items:center;gap:10px;min-height:40px}
  #v4.v22 .s22h h2,#v4.v22 .tt h2,#v4.v22 h2{font:600 26px/32px "Barlow Condensed",system-ui,sans-serif;letter-spacing:0;color:var(--n22);margin:0;display:flex;align-items:center;gap:10px}
  #v4.v22 .s22h h2,#v4.v22 .tt h2{align-items:flex-start}
  #v4.v22 .s22h h2::before,#v4.v22 .tt h2::before{content:"";width:18px;height:4px;margin-top:14px;border-radius:2px;background:var(--o22);flex:none}
  #v4.v22 h1:not(.c22 h1){font:italic 800 31px/1.14 "Playfair Display",Georgia,serif;color:var(--n22)}
  #v4.v22 .dia b,#v4.v22 .hero .big,#v4.v22 .drop h3,#v4.v22 .rep .big,#v4.v22 .hacer h3,#v4.v22 .ig .big,#v4.v22 .c5 .n .v,#v4.v22 .dest b,#v4.v22 .mesp b,#v4.v22 .pbig .n,#v4.v22 .pm b,#v4.v22 .forHero h3,#v4.v22 .seguir h3,#v4.v22 .apl .v,#v4.v22 .dcard h3{font-family:"Barlow Condensed",system-ui,sans-serif!important;letter-spacing:0!important;color:var(--n22)}
  #v4.v22 .tt .pill{font-size:12.5px;padding:5px 8px}
  #v4.v22 .s22i{width:48px;height:40px;object-fit:contain;margin-left:auto;flex:none}
  #v4.v22 .tt{margin:28px 0 12px;flex-wrap:wrap;row-gap:6px} #v4.v22 .tt h2{white-space:nowrap}
  #v4.v22 .s22s{margin:4px 0 0;font-size:15px;line-height:20px;color:var(--g22)}
  #v4.v22 .k22{display:block;width:100%;background:var(--k22);border:1px solid var(--l22);border-radius:14px;padding:4px 16px;text-align:left;color:inherit}
  #v4.v22 .k22+.k22{margin-top:12px}
  #v4.v22 .f22{display:flex;align-items:flex-start;gap:12px;width:100%;padding:14px 0;border:0;border-bottom:1px solid var(--l22);background:none;text-align:left;color:inherit;text-decoration:none;font:inherit}
  #v4.v22 .f22:last-child,#v4.v22 .f22.ult{border-bottom:0}
  #v4.v22 .i40{width:44px;height:44px;object-fit:contain;flex:none}
  #v4.v22 .i56{width:64px;height:64px;object-fit:contain;flex:none}
  #v4.v22 .i64{width:88px;height:88px;object-fit:contain}
  #v4.v22 .t22{flex:1;min-width:0;display:flex;flex-direction:column;padding:10px 0 0;background:none;border:0;text-align:left;color:inherit;font:inherit}
  #v4.v22 .t22 b{font:600 21px/24px "Barlow Condensed",system-ui,sans-serif;color:var(--n22)}
  #v4.v22 .t22 small{font-size:15px;line-height:20px;color:var(--g22);margin-top:3px}
  #v4.v22 .b22{display:block;height:6px;border-radius:3px;background:#DDD5C4;margin-top:10px;overflow:hidden}
  #v4.v22 .b22 i{display:block;height:100%;background:var(--o22);border-radius:3px}
  #v4.v22 .o22,#v4.v22 .n22{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;border-radius:10px;font:700 16px/20px "DM Sans",system-ui,sans-serif;text-decoration:none;margin:12px 0;padding:0 14px;text-align:center}
  #v4.v22 .o22{border:1.5px solid var(--o22);background:transparent;color:var(--o22d)}
  #v4.v22 .n22{border:1.5px solid var(--n22);background:var(--n22);color:#F7F1E6}
  #v4.v22 .n22+.o22{margin-top:-2px}
  #v4.v22 .lk22{display:block;margin:0 auto 12px;border:0;background:none;color:var(--o22d);font-weight:700;font-size:15px;text-decoration:underline;text-underline-offset:3px}
  #v4.v22 .ed22{align-self:flex-start;margin-top:12px;color:var(--o22d);font-weight:700;font-size:15px}
  #v4.v22 .com22{padding:16px}
  #v4.v22 .cr22{display:flex;align-items:center;gap:14px}
  #v4.v22 .com22 .nn22{display:block;font:700 44px/1 "Barlow Condensed",system-ui,sans-serif;color:var(--n22)}
  #v4.v22 .com22 small{font-size:16px;color:var(--g22)}
  #v4.v22 .m22{margin:8px 0 0;font-size:15px;color:var(--g22)}
  #v4.v22 .v22{text-align:center;padding:18px 0 4px}
  #v4.v22 .v22 p{margin:8px 0 0;font-size:15.5px;line-height:22px;color:var(--g22)}
  #v4.v22 .nada22{margin:14px 0;text-align:center;font-size:15.5px;color:#3E3B35}
  #v4.v22 .cb22{width:22px;height:22px;margin-top:21px;flex:none;border:2px solid var(--n22);border-radius:4px;background:#fff;display:grid;place-items:center;padding:0;color:#fff}
  #v4.v22 .cb22.ok{background:var(--o22);border-color:var(--o22)}
  #v4.v22 .cb22 .i{width:14px;height:14px}
  #v4.v22 .tk22{gap:10px}
  #v4.v22 .ag22 .mh{display:flex;align-items:center;justify-content:space-between;padding:12px 0 8px}
  #v4.v22 .ag22 .mh b{font:600 22px/26px "Barlow Condensed",system-ui,sans-serif;color:var(--n22)}
  #v4.v22 .ag22 .mh span{display:flex;gap:4px}
  #v4.v22 .ag22 .mh button{width:40px;height:40px;border:0;background:none;color:var(--n22);display:grid;place-items:center;padding:0}
  #v4.v22 .wk22{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;padding-bottom:6px;border-bottom:1px solid var(--l22)}
  #v4.v22 .wk22 button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 0 10px;border:0;border-radius:10px;background:none;color:var(--n22);position:relative}
  #v4.v22 .wk22 span{font-size:14px;color:var(--g22)} #v4.v22 .wk22 b{font-size:17px;font-weight:700}
  #v4.v22 .wk22 .on{background:var(--n22);color:#F7F1E6} #v4.v22 .wk22 .on span{color:#F7F1E6}
  #v4.v22 .wk22 .pt::after{content:"";position:absolute;bottom:3px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--r22)}
  #v4.v22 .ev22 .f22:last-child{border-bottom:1px solid var(--l22)}
  #v4.v22 .h22{padding:4px 16px} #v4.v22 .h22 .f22{border-bottom:1px solid var(--l22)}
  #v4.v22 button.h22{font:inherit;cursor:pointer}
  #v4.v22 .px22 .i22{filter:grayscale(1);opacity:.45} #v4.v22 .px22 .t22 b{color:#8A857A} #v4.v22 button.px22 .f22{border-bottom:0}
  #v4.v22 .chip22{align-self:flex-start;margin-top:8px;padding:3px 8px;border-radius:6px;background:#E9E4D8;color:#6E6A60;font-size:13.5px;font-weight:600}
  #v4.v22 .ch22{padding:14px 16px}
  #v4.v22 .mg22{border-left:3px solid var(--o22);padding:2px 0 2px 12px;margin-bottom:12px} #v4.v22 .mg22.yo{border-color:var(--r22)}
  #v4.v22 .mg22 span{font-size:14px;color:var(--g22)} #v4.v22 .mg22 p{margin:3px 0 0;font-size:16px;line-height:22px;color:#1F1F1F}
  #v4.v22 #c22f label{display:block;font-weight:700;font-size:15px;color:var(--g22);margin:4px 0 6px}
  #v4.v22 #c22f input{width:100%;height:48px;border:1px solid #CFC6B3;border-radius:10px;background:#fff;padding:0 12px;font:16px "DM Sans",system-ui,sans-serif;color:#1F1F1F}
  #v4.v22 #c22f .n22{margin:10px 0 2px}
  #v4.v22 .pr22{margin:14px 0 4px} #v4.v22 .pr22 b{display:block;font:700 30px/1.1 "Barlow Condensed",system-ui,sans-serif;color:var(--n22)} #v4.v22 .pr22 span{font-size:15px;color:var(--g22)}
  #v4.v22 .bq22{display:flex;align-items:center;gap:8px;height:48px;border:1px solid #CFC6B3;border-radius:10px;background:#fff;padding:0 12px;margin:0 0 12px;color:var(--g22)}
  #v4.v22 .bq22 input{flex:1;border:0;outline:0;background:none;font:16px "DM Sans",system-ui,sans-serif;color:#1F1F1F}
  #v4.v22 .box{background:var(--k22);border:1px solid var(--l22);border-radius:14px}
  #v4.v22 .row+.row{border-top:1px solid var(--l22)}
  #v4.v22 .tile{background:#EFEAD9;color:var(--o22d);border-radius:10px}
  #v4.v22 .lk{color:var(--o22d)}
  #v4.v22 .hero{background:var(--n22)}
  #v4.v22 .seg{background:#ECE6D8;border-radius:12px} #v4.v22 .seg button.on{background:var(--n22);color:#F7F1E6}
  #v4.v22 .drop{background:#EFE8DA;border-color:var(--l22);border-radius:14px}
  #v4.v22 .s22h h2,#v4.v22 .tt h2{font:700 29px/34px "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .s22h h2::before,#v4.v22 .tt h2::before{width:22px;height:5px;margin-top:15px;border-radius:3px}
  #v4.v22 .s22h .n23{margin-left:auto;width:36px;height:36px;border-radius:50%;background:#E9E5C9;color:var(--o22d);display:grid;place-items:center;font:700 20px/1 "Barlow Condensed",system-ui,sans-serif;flex:none}
  #v4.v22 .s22s{font-size:15px;color:#4E4A42}
  #v4.v22 .c23{display:flex;align-items:center;gap:8px;margin:2px -4px 0 -4px}
  #v4.v22 .c23t{flex:1;min-width:0}
  #v4.v22 .c23 h1{margin:0;font:italic 800 40px/1.1 "Playfair Display",Georgia,serif;letter-spacing:-.6px;color:#1B2338}
  #v4.v22 .c23 h1 span{display:inline-block;background:url(/img/v22/ic-02-pincelada-titulo.webp) no-repeat 50% 55%/100% 100%;padding:4px 18px 8px 14px}
  #v4.v22 .c23 p{margin:2px 0 0 18px;font:500 21px/24px "Barlow Condensed",system-ui,sans-serif;color:#1F1F1F}
  #v4.v22 .c23i{width:118px;height:104px;object-fit:contain;flex:none}
  #v4.v22 .l23{display:flex;flex-direction:column;gap:6px}
  #v4.v22 .m23,#v4.v22 .h23{display:flex;align-items:center;gap:12px;width:100%;background:var(--k22);border:1px solid var(--l22);border-radius:12px;padding:8px 12px 8px 8px;text-align:left;color:inherit;font:inherit}
  #v4.v22 .m23 .ic,#v4.v22 .h23 .ic{width:82px;height:64px;flex:none;display:flex;align-items:center;justify-content:center;border-right:1.5px solid #CFC6B3;padding-right:10px}
  #v4.v22 .m23 .ic img,#v4.v22 .h23 .ic img{max-width:70px;max-height:62px;object-fit:contain}
  #v4.v22 .m23 .tx,#v4.v22 .h23 .tx{flex:1;min-width:0;display:flex;flex-direction:column}
  #v4.v22 .m23 b,#v4.v22 .h23 b{font:700 20px/23px "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .m23 .ln{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-top:1px}
  #v4.v22 .m23 .ln span{font-size:15.5px;color:#3E3B35} #v4.v22 .m23 .ln strong{font:700 21px/1 "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .m23 .b22{margin-top:7px;height:7px}
  #v4.v22 .h23 small{font-size:14.5px;line-height:19px;color:#4E4A42;margin-top:2px}
  #v4.v22 .o23,#v4.v22 .ob23,#v4.v22 .nb23{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border-radius:10px;font:600 20px/1 "Barlow Condensed",system-ui,sans-serif;padding:0 14px;text-decoration:none;white-space:nowrap}
  #v4.v22 .o23{width:100%;margin:10px 0 0;border:1.8px solid var(--o22);background:var(--k22);color:var(--o22d)}
  #v4.v22 .ob23{flex:1;border:1.8px solid var(--o22);background:transparent;color:var(--o22d)}
  #v4.v22 .nb23{border:0;background:var(--n22);color:#F7F1E6}
  #v4.v22 .nb23 .i,#v4.v22 .o23 .i{width:20px;height:20px}
  #v4.v22 .k23{background:var(--k22);border:1px solid var(--l22);border-radius:14px;padding:4px 12px 12px}
  #v4.v22 .t23{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--l22)}
  #v4.v22 .t23 .cb22{margin:0}
  #v4.v22 .ti{width:60px;height:46px;object-fit:contain;flex:none}
  #v4.v22 .t23 .tx,#v4.v22 .w23 .tx,#v4.v22 .e23 .tx{flex:1;min-width:0;display:flex;flex-direction:column;background:none;border:0;padding:0;text-align:left;color:inherit;font:inherit}
  #v4.v22 .t23 b,#v4.v22 .w23 b,#v4.v22 .e23 b{font:700 20px/23px "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .t23 small,#v4.v22 .w23 small,#v4.v22 .e23 small{font-size:15px;line-height:19px;color:#4E4A42}
  #v4.v22 .t23.hecha b{text-decoration:line-through;color:#8A857A}
  #v4.v22 .bb23{display:flex;gap:10px;margin-top:12px} #v4.v22 .bb23 .nb23{flex:1}
  #v4.v22 .ag23 .mh{display:flex;align-items:center;justify-content:space-between;padding:10px 0 6px}
  #v4.v22 .ag23 .mh b{font:700 23px/28px "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .ag23 .mh button{width:40px;height:40px;border:0;background:none;color:var(--o22);display:grid;place-items:center;padding:0}
  #v4.v22 .ag23 .mh .i{width:26px;height:26px;stroke-width:2.6}
  #v4.v22 .wk23{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
  #v4.v22 .wk23 button{display:flex;flex-direction:column;align-items:center;gap:2px;border:0;background:none;padding:2px 0 6px;color:#1B2338;position:relative}
  #v4.v22 .wk23 span{font:500 17px/20px "Barlow Condensed",system-ui,sans-serif}
  #v4.v22 .wk23 b{font:700 25px/34px "Barlow Condensed",system-ui,sans-serif;min-width:40px;border-radius:9px}
  #v4.v22 .wk23 .on b{background:var(--n22);color:#F7F1E6}
  #v4.v22 .wk23 .pt::after{content:"";position:absolute;bottom:0;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:var(--r22)}
  #v4.v22 .va23{text-align:center;padding:10px 0 2px} #v4.v22 .va23 .vi{width:84px;height:62px;object-fit:contain}
  #v4.v22 .va23 p{margin:2px 0 0;font:italic 400 18px/24px "Barlow Condensed",system-ui,sans-serif;color:#3E3B35}
  #v4.v22 .ev23{margin-top:6px} #v4.v22 .e23{display:flex;align-items:center;gap:12px;padding:8px 0;border-top:1px solid var(--l22)}
  #v4.v22 .nb23.c{margin:12px auto 2px;padding:0 28px}
  #v4.v22 .w23{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--l22)} #v4.v22 .w23:last-child{border-bottom:0}
  #v4.v22 .ed23{flex:none;border:1.8px solid var(--o22);border-radius:7px;padding:6px 10px;font:600 18px/1 "Barlow Condensed",system-ui,sans-serif;color:var(--o22d);text-decoration:none;white-space:nowrap}
  #v4.v22 .h23{padding:8px 8px 8px 6px;gap:10px} #v4.v22 .h23 .ic{width:70px} #v4.v22 .h23 .ic img{max-width:58px} #v4.v22 .h23 .nb23{min-height:42px;padding:0 10px;font-size:18px;flex:none}
  #v4.v22 .p23{display:flex;align-items:center;gap:16px;width:100%;background:var(--k22);border:1px solid var(--l22);border-radius:10px;padding:6px 14px 6px 10px;text-align:left;color:inherit;font:inherit}
  #v4.v22 .p23 .pi{width:76px;height:52px;object-fit:contain;flex:none}
  #v4.v22 .p23 b{font:700 23px/28px "Barlow Condensed",system-ui,sans-serif;color:#1B2338}
  #v4.v22 .hd .beta{display:inline-block;background:#ECE6C9;color:#5F6124;border:0;border-radius:6px;padding:4px 7px 3px;font:700 12px/1 "Barlow Condensed",system-ui,sans-serif;letter-spacing:.5px;margin-left:2px}
  #v4.v22 .hd .wm{font-family:"Barlow Condensed",system-ui,sans-serif;font-weight:700;font-size:28px;letter-spacing:-.3px}

  /* ===== 12/12: 5 variantes de diseño 2.2 (?d=1..5). En todas: sin la pincelada detrás de los títulos ===== */
  #v4.v22[class*=" d"] .c22 h1 span,#v4.v22[class*=" d"] .c23 h1 span{background:none;padding:0}
  #v4.v22 .sw22{position:fixed;left:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:40;display:flex;align-items:center;gap:4px;background:#1C3557;border-radius:999px;padding:5px 6px 5px 14px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
  #v4.v22 .sw22 span{color:#F7F1E6;font:600 14px/1 "DM Sans",system-ui,sans-serif;margin-right:4px}
  #v4.v22 .sw22 button{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:#F7F1E6;font:700 15px/1 "DM Sans",system-ui,sans-serif;padding:0}
  #v4.v22 .sw22 button.on{background:#F7F1E6;color:#1C3557}
  #v4.v22 #v4fab{bottom:calc(140px + env(safe-area-inset-bottom,0px))}

  /* ---------- 1 · GALERÍA: mosaicos blancos, íconos grandes arriba ---------- */
  #v4.v22.d1{--k22:#FFFFFF;--l22:#ECE5D6}
  #v4.v22.d1 .c22 h1,#v4.v22.d1 .c23 h1{font:700 40px/1.05 "Barlow Condensed",system-ui,sans-serif;letter-spacing:0;font-style:normal;color:#1C3557}
  #v4.v22.d1 .c22 p,#v4.v22.d1 .c23 p{margin:6px 0 0;font:500 13px/1 "DM Sans",system-ui,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#7E8034}
  #v4.v22.d1 .c22i,#v4.v22.d1 .c23i{width:116px;height:96px}
  #v4.v22.d1 .k22,#v4.v22.d1 .k23,#v4.v22.d1 .m23,#v4.v22.d1 .h23,#v4.v22.d1 .p23{border:0;border-radius:20px;box-shadow:0 2px 14px rgba(28,53,87,.08)}
  #v4.v22.d1 .q22,#v4.v22.d1 .hv23,#v4.v22.d1 .px23{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:none;box-shadow:none;padding:0}
  #v4.v22.d1 .q22 .f22{flex-direction:column;gap:8px;background:#fff;border:0;border-radius:20px;box-shadow:0 2px 14px rgba(28,53,87,.08);padding:16px 14px}
  #v4.v22.d1 .q22 .i40{width:76px;height:64px} #v4.v22.d1 .q22 .t22{padding:0}
  #v4.v22.d1 .h23{flex-direction:column;align-items:flex-start;gap:8px;padding:16px 14px} #v4.v22.d1 .h23 .ic{border:0;width:76px;height:64px;padding:0;justify-content:flex-start}
  #v4.v22.d1 .h23 .ic img{max-width:76px;max-height:64px} #v4.v22.d1 .h23 .nb23{width:100%}
  #v4.v22.d1 .p23{flex-direction:column;align-items:flex-start;gap:6px;padding:14px} #v4.v22.d1 .p23 .pi{width:76px;height:58px}
  #v4.v22.d1 .p23 b::after{content:"Próximamente";display:block;margin-top:6px;font:600 12px/1 "DM Sans",system-ui,sans-serif;color:#8A857A;letter-spacing:.3px}
  #v4.v22.d1 .m23 .ic{border-right:0}
  #v4.v22.d1 nav.v4n{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));border-radius:22px;border:0;background:#fff;box-shadow:0 6px 24px rgba(28,53,87,.14);padding:6px}
  #v4.v22.d1 .sw22{bottom:calc(96px + env(safe-area-inset-bottom,0px))}

  /* ---------- 2 · EDITORIAL: revista, mucho aire, líneas finas, sin tarjetas ---------- */
  #v4.v22.d2{--c22:#FBF8F1;background:#FBF8F1}
  #v4.v22.d2 .hd{background:#FBF8F1;border-bottom:1px solid #1A1A1A}
  #v4.v22.d2 .c22,#v4.v22.d2 .c23{border-bottom:1px solid #1A1A1A;padding-bottom:14px;margin-bottom:4px}
  #v4.v22.d2 .c22 h1,#v4.v22.d2 .c23 h1{font:400 44px/1.02 "Playfair Display",Georgia,serif;font-style:normal;letter-spacing:-1px;color:#1A1A1A}
  #v4.v22.d2 .c22 p,#v4.v22.d2 .c23 p{margin:8px 0 0;font:500 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#1A1A1A}
  #v4.v22.d2 .c22i,#v4.v22.d2 .c23i{width:110px;height:100px}
  #v4.v22.d2 .s22{border-top:1px solid #1A1A1A;padding-top:14px;margin-top:34px}
  #v4.v22.d2 .s22h h2,#v4.v22.d2 .tt h2{font:600 27px/32px "Playfair Display",Georgia,serif;color:#1A1A1A}
  #v4.v22.d2 .s22h h2::before,#v4.v22.d2 .tt h2::before{display:none}
  #v4.v22.d2 .s22s{font:italic 400 15px/20px "Playfair Display",Georgia,serif;color:#5A564E}
  #v4.v22.d2 .k22,#v4.v22.d2 .k23,#v4.v22.d2 .m23,#v4.v22.d2 .h23,#v4.v22.d2 .p23{background:none;border:0;border-radius:0;box-shadow:none;padding-left:0;padding-right:0}
  #v4.v22.d2 .l23{gap:0} #v4.v22.d2 .l23>*{border-bottom:1px solid #D9D2C3!important}
  #v4.v22.d2 .m23 .ic,#v4.v22.d2 .h23 .ic{border-right:0}
  #v4.v22.d2 .t22 b,#v4.v22.d2 .m23 b,#v4.v22.d2 .h23 b,#v4.v22.d2 .t23 b,#v4.v22.d2 .w23 b,#v4.v22.d2 .p23 b{font:600 19px/24px "Playfair Display",Georgia,serif;color:#1A1A1A}
  #v4.v22.d2 .i40{width:60px;height:52px}
  #v4.v22.d2 .o22,#v4.v22.d2 .o23,#v4.v22.d2 .ob23,#v4.v22.d2 .ed23{border:1px solid #1A1A1A;border-radius:0;background:none;color:#1A1A1A;font:600 12.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:1.6px;text-transform:uppercase}
  #v4.v22.d2 .n22,#v4.v22.d2 .nb23{border-radius:0;background:#1A1A1A;border-color:#1A1A1A;color:#FBF8F1;font:600 12.5px/1 "DM Sans",system-ui,sans-serif;letter-spacing:1.6px;text-transform:uppercase}
  #v4.v22.d2 .b22 i{background:#1A1A1A} #v4.v22.d2 .b22{height:3px;border-radius:0}
  #v4.v22.d2 .com22 .nn22,#v4.v22.d2 .m23 .ln strong{font-family:"Playfair Display",Georgia,serif;font-weight:400;color:#1A1A1A}
  #v4.v22.d2 nav.v4n{background:#FBF8F1;border-top:1px solid #1A1A1A} #v4.v22.d2 nav.v4n button.on{background:none;text-decoration:underline;text-underline-offset:4px} #v4.v22.d2 nav.v4n button.on::after{display:none}

  /* ---------- 3 · NOCHE: fondo azul profundo, íconos sobre medallones crema ---------- */
  #v4.v22.d3{--c22:#14223A;--k22:#1C2D4A;--l22:#2B3E5F;--n22:#F3ECDD;--o22:#C9CD6A;--o22d:#D9DC8A;--g22:#AFA899;--card:#1C2D4A;--crema:#14223A;--linea:#2B3E5F;--tinta:#F3ECDD;--navy:#F3ECDD;background:#14223A;color:#F3ECDD}
  body.b22.bd3{background:#14223A!important}
  #v4.v22.d3 .hd{background:#14223A;border-color:#2B3E5F} #v4.v22.d3 .hd .wm,#v4.v22.d3 .hd .wm b,#v4.v22.d3 .rd{color:#F3ECDD} #v4.v22.d3 .rd.av{background:#C9CD6A;color:#14223A}
  #v4.v22.d3 .c22 h1,#v4.v22.d3 .c23 h1{font:700 42px/1.05 "Barlow Condensed",system-ui,sans-serif;font-style:normal;color:#F3ECDD}
  #v4.v22.d3 .c22 p,#v4.v22.d3 .c23 p{color:#C9CD6A;font:500 15px/20px "DM Sans",system-ui,sans-serif}
  #v4.v22.d3 .c22i,#v4.v22.d3 .c23i{width:104px;height:104px;background:#F3ECDD;border-radius:50%;padding:12px}
  #v4.v22.d3 .s22h h2,#v4.v22.d3 .tt h2,#v4.v22.d3 h2{color:#F3ECDD} #v4.v22.d3 .s22s{color:#AFA899}
  #v4.v22.d3 .s22i{background:#F3ECDD;border-radius:50%;width:46px;height:46px;padding:5px}
  #v4.v22.d3 .k22,#v4.v22.d3 .k23,#v4.v22.d3 .m23,#v4.v22.d3 .h23,#v4.v22.d3 .p23,#v4.v22.d3 .box{background:#1C2D4A;border-color:#2B3E5F}
  #v4.v22.d3 .i40,#v4.v22.d3 .ti,#v4.v22.d3 .pi,#v4.v22.d3 .i56{background:#F3ECDD;border-radius:50%;padding:6px;width:54px;height:54px}
  #v4.v22.d3 .m23 .ic,#v4.v22.d3 .h23 .ic{border-right-color:#2B3E5F} #v4.v22.d3 .m23 .ic img,#v4.v22.d3 .h23 .ic img{background:#F3ECDD;border-radius:50%;padding:7px;width:60px;height:60px}
  #v4.v22.d3 .t22 b,#v4.v22.d3 .m23 b,#v4.v22.d3 .h23 b,#v4.v22.d3 .t23 b,#v4.v22.d3 .w23 b,#v4.v22.d3 .p23 b,#v4.v22.d3 .e23 b,#v4.v22.d3 .nn22,#v4.v22.d3 .m23 .ln strong,#v4.v22.d3 .ag23 .mh b,#v4.v22.d3 .wk23 button{color:#F3ECDD}
  #v4.v22.d3 .t22 small,#v4.v22.d3 .m23 .ln span,#v4.v22.d3 small,#v4.v22.d3 .va23 p,#v4.v22.d3 .nada22,#v4.v22.d3 .v22 p{color:#AFA899}
  #v4.v22.d3 .b22{background:#2B3E5F} #v4.v22.d3 .b22 i{background:#C9CD6A}
  #v4.v22.d3 .n22,#v4.v22.d3 .nb23{background:#C9CD6A;border-color:#C9CD6A;color:#14223A}
  #v4.v22.d3 .o22,#v4.v22.d3 .o23,#v4.v22.d3 .ob23,#v4.v22.d3 .ed23{background:transparent;border-color:#C9CD6A;color:#D9DC8A}
  #v4.v22.d3 .wk23 .on b,#v4.v22.d3 .wk22 .on{background:#C9CD6A;color:#14223A}
  #v4.v22.d3 .cb22{background:transparent;border-color:#F3ECDD} #v4.v22.d3 .n23{background:#C9CD6A;color:#14223A}
  #v4.v22.d3 #c22f input,#v4.v22.d3 .bq22{background:#0F1A2E;border-color:#2B3E5F;color:#F3ECDD} #v4.v22.d3 .bq22 input{color:#F3ECDD}
  #v4.v22.d3 .mg22 p{color:#F3ECDD}
  #v4.v22.d3 nav.v4n{background:rgba(20,34,58,.97);border-color:#2B3E5F} #v4.v22.d3 nav.v4n button{color:#AFA899} #v4.v22.d3 nav.v4n button.on{background:#1C2D4A;color:#F3ECDD}
  #v4.v22.d3 .sw22{background:#F3ECDD} #v4.v22.d3 .sw22 span,#v4.v22.d3 .sw22 button{color:#14223A} #v4.v22.d3 .sw22 button.on{background:#14223A;color:#F3ECDD}

  /* ---------- 4 · STICKERS: cada sección con su color, íconos como calcomanías ---------- */
  #v4.v22.d4 .c22 h1,#v4.v22.d4 .c23 h1{font:700 44px/1 "Barlow Condensed",system-ui,sans-serif;font-style:normal;text-transform:uppercase;letter-spacing:.5px;color:#1C3557}
  #v4.v22.d4 .c22 p,#v4.v22.d4 .c23 p{display:inline-block;margin-top:8px;background:#1C3557;color:#F7F1E6;border-radius:999px;padding:5px 12px;font:600 14px/1 "DM Sans",system-ui,sans-serif}
  #v4.v22.d4 .c22i,#v4.v22.d4 .c23i{width:124px;height:110px;transform:rotate(6deg);filter:drop-shadow(0 4px 0 rgba(28,53,87,.18))}
  #v4.v22.d4 .s22h h2::before,#v4.v22.d4 .tt h2::before{width:12px;height:12px;border-radius:50%;margin-top:11px;background:#E48B7B}
  #v4.v22.d4 .s22i{transform:rotate(-6deg);filter:drop-shadow(0 3px 0 rgba(28,53,87,.18));width:56px;height:48px}
  #v4.v22.d4 .k22,#v4.v22.d4 .k23,#v4.v22.d4 .m23,#v4.v22.d4 .h23,#v4.v22.d4 .p23{border:0;border-radius:24px}
  #v4.v22.d4 .com22{background:#E9EBD3} #v4.v22.d4 .q22{background:#F6DDD5} #v4.v22.d4 .ch22{background:#DCE3EE}
  #v4.v22.d4 .m23{background:#E9EBD3} #v4.v22.d4 .k23:has(.t23){background:#F6DDD5} #v4.v22.d4 .ag23{background:#DCE3EE} #v4.v22.d4 .k23:has(.w23){background:#F1E5CC}
  #v4.v22.d4 .h23{background:#E9EBD3} #v4.v22.d4 .p23{background:#EFEAE0}
  #v4.v22.d4 .f22,#v4.v22.d4 .t23,#v4.v22.d4 .w23{border-color:rgba(28,53,87,.12)}
  #v4.v22.d4 .i40,#v4.v22.d4 .ti,#v4.v22.d4 .pi,#v4.v22.d4 .m23 .ic img,#v4.v22.d4 .h23 .ic img,#v4.v22.d4 .i56{transform:rotate(-5deg);filter:drop-shadow(0 3px 0 rgba(28,53,87,.18))}
  #v4.v22.d4 .i40{width:56px;height:50px} #v4.v22.d4 .m23 .ic,#v4.v22.d4 .h23 .ic{border-right:0}
  #v4.v22.d4 .o22,#v4.v22.d4 .o23,#v4.v22.d4 .ob23,#v4.v22.d4 .n22,#v4.v22.d4 .nb23,#v4.v22.d4 .ed23{border-radius:999px}
  #v4.v22.d4 .o22,#v4.v22.d4 .o23,#v4.v22.d4 .ob23{background:#fff;border-color:#1C3557;color:#1C3557}
  #v4.v22.d4 .b22{background:rgba(28,53,87,.12)} #v4.v22.d4 .b22 i{background:#1C3557}
  #v4.v22.d4 nav.v4n button.on{background:#F6DDD5;border-radius:999px}

  /* ---------- 5 · BENTO: grilla de bloques, número protagonista ---------- */
  #v4.v22.d5{--c22:#EFE9DD;background:#EFE9DD}
  body.b22.bd5{background:#EFE9DD!important}
  #v4.v22.d5 .hd{background:#EFE9DD}
  #v4.v22.d5 .c22 h1,#v4.v22.d5 .c23 h1{font:700 34px/1.1 "DM Sans",system-ui,sans-serif;font-style:normal;letter-spacing:-1px;color:#1C3557}
  #v4.v22.d5 .c22 p,#v4.v22.d5 .c23 p{color:#6A665C;font:500 15px/20px "DM Sans",system-ui,sans-serif}
  #v4.v22.d5 .c22i,#v4.v22.d5 .c23i{width:76px;height:76px;background:#fff;border-radius:22px;padding:8px}
  #v4.v22.d5 .s22h h2,#v4.v22.d5 .tt h2{font:700 21px/28px "DM Sans",system-ui,sans-serif;letter-spacing:-.3px}
  #v4.v22.d5 .s22h h2::before,#v4.v22.d5 .tt h2::before{display:none}
  #v4.v22.d5 .s22i{width:40px;height:36px}
  #v4.v22.d5 .k22,#v4.v22.d5 .k23,#v4.v22.d5 .m23,#v4.v22.d5 .h23,#v4.v22.d5 .p23{background:#fff;border:0;border-radius:24px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
  #v4.v22.d5 .com22{background:#1C3557;color:#F7F1E6;display:grid;grid-template-columns:1fr auto;align-items:end;padding:20px}
  #v4.v22.d5 .com22 .cr22{grid-column:1/-1;flex-direction:row-reverse;justify-content:space-between}
  #v4.v22.d5 .com22 .i56{width:104px;height:100px;background:#F7F1E6;border-radius:22px;padding:8px}
  #v4.v22.d5 .com22 .nn22{color:#F7F1E6;font:700 64px/1 "Barlow Condensed",system-ui,sans-serif} #v4.v22.d5 .com22 small{color:#C9CD6A}
  #v4.v22.d5 .com22 .o22{grid-column:1/-1;background:#F7F1E6;border-color:#F7F1E6;color:#1C3557;margin-bottom:0}
  #v4.v22.d5 .com22 .b22{grid-column:1/-1;background:rgba(255,255,255,.2)} #v4.v22.d5 .com22 .b22 i{background:#C9CD6A} #v4.v22.d5 .com22 .m22{grid-column:1/-1;color:#DCD5C4}
  #v4.v22.d5 .q22,#v4.v22.d5 .hv23,#v4.v22.d5 .px23,#v4.v22.d5 .mt23{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:none;box-shadow:none;padding:0}
  #v4.v22.d5 .q22 .f22{flex-direction:column;background:#fff;border:0;border-radius:24px;padding:16px;gap:10px}
  #v4.v22.d5 .q22 .f22:first-child{grid-column:1/-1;flex-direction:row-reverse;align-items:center;background:#E9EBD3}
  #v4.v22.d5 .q22 .i40{width:64px;height:58px;background:#F5F1E8;border-radius:16px;padding:5px} #v4.v22.d5 .q22 .f22:first-child .i40{width:88px;height:80px;background:#fff}
  #v4.v22.d5 .q22 .t22{padding:0}
  #v4.v22.d5 .mt23 .m23{flex-direction:column;align-items:stretch;padding:14px} #v4.v22.d5 .mt23 .m23 .ic{border:0;width:auto;justify-content:flex-start}
  #v4.v22.d5 .mt23 .m23 .ln{flex-direction:column-reverse;align-items:flex-start} #v4.v22.d5 .mt23 .m23 .ln strong{font-size:34px}
  #v4.v22.d5 .h23{flex-direction:column;align-items:flex-start;padding:16px} #v4.v22.d5 .h23 .ic{border:0;justify-content:flex-start;width:auto} #v4.v22.d5 .h23 .nb23{width:100%}
  #v4.v22.d5 .px23{grid-template-columns:1fr 1fr 1fr} #v4.v22.d5 .p23{flex-direction:column;gap:6px;padding:12px 6px;text-align:center}
  #v4.v22.d5 .p23 .pi{width:62px;height:52px} #v4.v22.d5 .p23 b{font:700 15px/18px "DM Sans",system-ui,sans-serif}
  #v4.v22.d5 .o22,#v4.v22.d5 .o23,#v4.v22.d5 .ob23,#v4.v22.d5 .n22,#v4.v22.d5 .nb23{border-radius:16px;font-family:"DM Sans",system-ui,sans-serif;font-size:16px;font-weight:700}
  #v4.v22.d5 .t22 b,#v4.v22.d5 .m23 b,#v4.v22.d5 .h23 b,#v4.v22.d5 .t23 b,#v4.v22.d5 .w23 b,#v4.v22.d5 .e23 b{font:700 17px/22px "DM Sans",system-ui,sans-serif}
  #v4.v22.d5 nav.v4n{left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));border-radius:26px;border:0;background:#1C3557;padding:6px} #v4.v22.d5 nav.v4n button{color:#C9C3B4} #v4.v22.d5 nav.v4n button.on{background:#F7F1E6;color:#1C3557} #v4.v22.d5 nav.v4n button.on::after{display:none}
  #v4.v22.d5 .sw22{bottom:calc(96px + env(safe-area-inset-bottom,0px))}
  #v4.v22 nav.v4n{background:rgba(247,241,230,.97);border-top:1px solid var(--l22)}
  #v4.v22 nav.v4n button{color:var(--n22);position:relative;padding:6px 0 8px;border-radius:12px;font-size:14px}
  #v4.v22 nav.v4n button span.ic{width:auto;height:28px;border-radius:0;background:none!important}
  #v4.v22 nav.v4n button.on{background:#E7E3D0;color:var(--n22);font-weight:700}
  #v4.v22 nav.v4n button.on::after{content:"";position:absolute;bottom:3px;left:50%;width:28px;height:3px;margin-left:-14px;border-radius:2px;background:var(--r22)}
  `;

  // ===================== Semilla Recap 2026 (14/12, Agus): historias tipo Wrapped con su diseño y su música. Datos: reportes + /web/recap (recap_gen.py) =====================
  const RECAP_ON=['semilla-redes','eupatridas-1','eupatridas','yamila-beraja','maria-marta-crespo','berco-estudio','felipe-gonzalez','federico-andahazi','spam-studio','flor-del-valle','piku-yoga','andrea-guedella','hernan-onirico','lu-glass','sin-fronteras-duo','alan-sutton','koino','flor-scott','lara-fichera','betsy-grinblat','silvina','jimena-mercedes','miri-marchese','xoan-curiel','emma-avila','los-soplafortune','audova','bodegon-para','capilla-del-lago-vcp','hernan-onirico-2','marcos-cifuentes','mora','tuncha'];   // 1/1/2027 (Agus): en todos   // habilitado; el resto solo con &recap=1
  const RECAP_VER=()=>/[?&]recap=1/.test(location.search)||(RECAP_ON.includes(slug)&&new Date()>=new Date('2026-12-31T00:00:00-03:00'));   // 25/12 (Agus): el Recap sale el 31/12
  let RCX=null;
  function recapDatos(){ const Y='2026', m=r=>r.metricas||{}, num=v=>{ const n=Number(v); return v!=null&&v!==''&&isFinite(n)?n:null; };
    const T=(D.reportes||[]).filter(r=>String(r.desde||'').startsWith(Y)).sort((a,b)=>String(a.desde)<String(b.desde)?-1:1);
    const U=[]; let fin=''; T.forEach(r=>{ const d=String(r.desde).slice(0,10), h=String(r.hasta||r.desde).slice(0,10); if(d>=fin){ U.push(r); fin=h; } });
    const ser=(k,L)=>(L||U).map(r=>[r,num(m(r)[k])]).filter(x=>x[1]!=null), sum=k=>ser(k).reduce((t,x)=>t+x[1],0), hay=k=>ser(k).length>0;
    const R={}, X=RCX||{};
    const ft=ser('ig_followers_total',T); const ahora=X.seguidores||(ft.length?ft[ft.length-1][1]:null);
    if(X.altas!=null&&X.seguidores){ R.igApi={altas:X.altas,bajas:X.bajas||0,neto:X.altas-(X.bajas||0),hoy:X.seguidores}; }   // 14/12: del 1/1 a hoy, por API de Instagram
    else if(ft.length&&ahora!=null){ R.ig0=ft[0][1]; R.ig1=ahora; R.igDesde=String(ft[0][0].desde).slice(0,10); }
    if(X.alcance) R.alcance=X.alcance;
    if(X.top&&X.top.alcance) R.top=X.top;
    if(X.puesto&&X.total) R.puesto={n:X.puesto,de:X.total};
    if(hay('sp_streams')) R.streams=sum('sp_streams');
    const so=ser('sp_oyentes_perfil',T).length?ser('sp_oyentes_perfil',T):ser('sp_monthly',T); if(so.length) R.spMax=Math.max(...so.map(x=>x[1]));
    if(hay('yt_views')) R.yt=sum('yt_views');
    if(X.web_visitas>=10&&WEBS.length) R.web=X.web_visitas;
    return R; }
  const fch22=f=>{ const d=new Date(f+'T12:00:00'); return d.getDate()+' de '+['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][d.getMonth()]; };
  function recapSlides(){ const R=recapDatos(), S=[], nom=SALUDO();
    S.push({c:'lgo'});
    S.push({c:'navy',tapa:1,ic:'tu-proyecto',t:`${esc(nom)}, este <em>fue tu año</em>`,s:'Tocá para ver cómo creció tu proyecto.'});
    if(R.igApi&&R.igApi.neto>0) S.push({c:'oliva',k:'Tu comunidad',ic:'seguidores-instagram',big:'+'+nf(R.igApi.neto),t:'seguidores nuevos en Instagram en 2026',s:`Del 1 de enero a hoy pasaste de ${nf(R.igApi.hoy-R.igApi.neto)} a ${nf(R.igApi.hoy)} seguidores. Te empezaron a seguir ${nf(R.igApi.altas)} personas.`});
    else if(R.ig0!=null&&R.ig1>R.ig0){ const ene=R.igDesde<='2026-01-31'; S.push({c:'oliva',k:'Tu comunidad',ic:'seguidores-instagram',big:'+'+nf(R.ig1-R.ig0),t:'personas nuevas te siguen en Instagram',s:ene?`Pasaste de ${nf(R.ig0)} a ${nf(R.ig1)} seguidores en 2026.`:`Pasaste de ${nf(R.ig0)} a ${nf(R.ig1)} seguidores desde el ${fch22(R.igDesde)}.`}); }
    if(R.alcance) S.push({c:'crema',k:'Te vieron',ic:'alcance',big:nf(R.alcance),t:'personas vieron tu contenido este año',s:'Sumando tus posteos, reels, historias y anuncios en Instagram.'});
    if(R.top) S.push({c:'coral',k:'Tu mejor contenido',img:R.top.img?`${W}/recap-img?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}`:null,ic:'meta-alcanzada',big:nf(R.top.alcance),t:'personas vieron esta publicación, la más vista de tu año',s:`${R.top.texto?'«'+esc(corta(R.top.texto,60))+'» · ':''}${R.top.fecha?fch22(R.top.fecha)+'. ':''}${R.top.pago?`Contando orgánico y anuncios.`:''}`,link:R.top.link});
    ((RCX&&RCX.extra)||[]).forEach(e=>{ if(e&&e.n>0) S.push({c:'oliva',k:esc(e.k),ic:e.ic,big:nf(e.n),t:esc(e.t),s:esc(e.s||'')}); });   // 15/12 (Agus): entradas vendidas (BERCO), wishlists (Spam Studio)
    if(R.puesto) S.push({c:'navy',k:'Tu lugar en Semilla',ic:'metas-cumplidas',big:'#'+R.puesto.n,t:`entre los ${nf(R.puesto.de)} proyectos de Semilla`,s:'Ranking por cantidad de personas que vieron tu contenido en 2026.'});
    if((R.streams||0)>=100||(R.spMax||0)>=50) S.push({c:'oliva',k:'Tu música en Spotify',ic:'oyentes-spotify',big:nf(R.streams||R.spMax),t:R.streams?'reproducciones en el año':'oyentes en tu mejor mes',s:R.streams&&R.spMax?`Hasta ${nf(R.spMax)} personas te escucharon en un mismo mes.`:''});
    if(R.yt) S.push({c:'crema',k:'Tus videos en YouTube',ic:'vistas-youtube',big:nf(R.yt),t:'vistas en el año',s:''});
    if(R.web) S.push({c:'coral',k:'Tu web',ic:'tus-webs',big:nf(R.web),t:'visitas a tus páginas',s:'Desde que empezamos a medirlas, en octubre.'});
    S.push({c:'coral',k:'Lo que viene',ic:'lanzamientos',t:'Que 2027 sea todavía <em>más</em> grande',s:'Gracias por crecer con Semilla Redes. El árbol ya está en la semilla.',fin:1});
    return S; }
  const RCU='<svg class="ul" viewBox="0 0 220 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 8 C 50 3, 120 2, 217 6" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>';
  async function recapStory(){   // 15/12 (Agus): imagen 1080x1920 para compartir el Recap en historias de Instagram
    const R=recapDatos();
    try{ await Promise.all(['900 120px Fraunces','900 96px Fraunces','800 34px Montserrat'].map(f=>document.fonts.load(f))); }catch(e){}
    const c=document.createElement('canvas'); c.width=1080; c.height=1920; const g=c.getContext('2d');
    const rr=(x,y,w,h,r)=>{ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
    g.fillStyle='#F2EFE5'; g.fillRect(0,0,1080,1920);
    const lg=new Image(); lg.src='/img/recap/logo.png'; try{ await lg.decode(); g.drawImage(lg,240,230,600,600*lg.naturalHeight/lg.naturalWidth); }catch(e){}
    g.textBaseline='alphabetic'; g.font='900 96px Fraunces';
    const a='Así fue mi ', b='2026', wa=g.measureText(a).width, wb=g.measureText(b).width, x0=540-(wa+wb)/2;
    g.textAlign='left'; g.fillStyle='#13294B'; g.fillText(a,x0,500); g.fillStyle='#E6806E'; g.fillText(b,x0+wa,500);
    g.textAlign='center'; g.fillStyle='#13294B'; g.font='800 38px Montserrat'; g.fillText(RCX&&RCX.ig?'@'+RCX.ig:SALUDO(),540,568);
    const it=[];
    if(R.igApi&&R.igApi.neto>0) it.push(['+'+nf(R.igApi.neto),'seguidores nuevos en Instagram']);
    if(R.alcance) it.push([nf(R.alcance),'personas vieron mi contenido']);
    if(R.top) it.push([nf(R.top.alcance),'vieron mi publicación más vista']);
    if(R.puesto) it.push(['#'+R.puesto.n,`entre ${nf(R.puesto.de)} proyectos de Semilla`]);
    ((RCX&&RCX.extra)||[]).forEach(e=>{ if(e&&e.n>0) it.push([nf(e.n),e.t.replace(/\btus\b/g,'mis')]); });
    if((R.streams||0)>=100) it.push([nf(R.streams),'reproducciones en Spotify']);
    const C=[['#7A7A2C','#F4ECDD'],['#13294B','#F4ECDD'],['#E6806E','#13294B'],['#FBF7EF','#13294B']];
    const L=it.slice(0,4), H=220, GAP=28; let y=650+((4-L.length)*(H+GAP))/2;
    L.forEach((t,i)=>{ const [bg,fg]=C[i]; g.fillStyle=bg; rr(80,y,920,H,44); g.fill(); if(i===3){ g.strokeStyle='#E3D9C6'; g.lineWidth=4; g.stroke(); }
      g.fillStyle=fg; let fs=120; g.font=`900 ${fs}px Fraunces`; while(g.measureText(t[0]).width>820&&fs>60){ fs-=4; g.font=`900 ${fs}px Fraunces`; }
      const an=g.measureText('0').actualBoundingBoxAscent; let fl=34; g.font=`800 ${fl}px Montserrat`; const lab=t[1].toUpperCase(); while(g.measureText(lab).width>840&&fl>22){ fl-=2; g.font=`800 ${fl}px Montserrat`; }
      const al=g.measureText('H').actualBoundingBoxAscent, top=y+(H-(an+38+al))/2;   // bloque número + etiqueta centrado en la tarjeta
      g.font=`900 ${fs}px Fraunces`; g.fillText(t[0],540,top+an); g.font=`800 ${fl}px Montserrat`; g.fillText(lab,540,top+an+38+al); y+=H+GAP; });
    g.fillStyle='#13294B'; g.font='800 28px Montserrat'; g.fillText('SEMILLA RECAP 2026 · SEMILLAREDES.COM',540,1680);
    return await new Promise(r=>c.toBlob(r,'image/png')); }
  window.__recapStory=()=>recapStory(); window.__recapPlaca=n=>{ const o=document.getElementById('rc26'); return recapPlaca(window.__rcS[n],o); };
  async function recapPlaca(x,o){   // 15/12 (Agus): cada placa del Recap como imagen 1080x1920 para historias
    try{ await Promise.all(['900 120px Fraunces','700 80px Fraunces','800 30px Montserrat','500 40px "DM Sans"'].map(f=>document.fonts.load(f))); }catch(e){}
    const COL={navy:['#13294B','#F4ECDD','#F4ECDD','#E6806E'],oliva:['#7A7A2C','#F4ECDD','#F4ECDD','#F3B07A'],coral:['#E6806E','#FBF4E8','#FBF4E8','#8E2F20'],crema:['#F1EADF','#13294B','#13294B','#E6806E']};
    let [bg,fgT,fgP,em]=COL[x.c]||COL.navy; if(x.fin){ fgT='#13294B'; fgP='#13294B'; }
    const c=document.createElement('canvas'); c.width=1080; c.height=1920; const g=c.getContext('2d'); g.textBaseline='alphabetic';
    const rr=(x0,y0,w,h,r)=>{ g.beginPath(); g.moveTo(x0+r,y0); g.arcTo(x0+w,y0,x0+w,y0+h,r); g.arcTo(x0+w,y0+h,x0,y0+h,r); g.arcTo(x0,y0+h,x0,y0,r); g.arcTo(x0,y0,x0+w,y0,r); g.closePath(); };
    const cap=f=>{ g.font=f; return g.measureText('H').actualBoundingBoxAscent; };
    const carga=src=>new Promise(r=>{ if(!src) return r(null); const im=new Image(); im.crossOrigin='anonymous'; im.onload=()=>r(im); im.onerror=()=>r(null); im.src=src; });
    const espaciado=(t,x0,y0,ls)=>{ for(const ch of t){ g.fillText(ch,x0,y0); x0+=g.measureText(ch).width+ls; } };
    const anchoEsp=(t,ls)=>[...t].reduce((a,ch)=>a+g.measureText(ch).width+ls,0)-ls;
    const segs=h=>{ const out=[]; String(h||'').replace(/<br\s*\/?>/g,' ').split(/(<em>|<\/em>)/).reduce((e,p)=>{ if(p==='<em>') return true; if(p==='</em>') return false; p.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").split(/\s+/).filter(Boolean).forEach(w=>out.push([w,e])); return e; },false); return out; };
    const lineas=(ws,f,maxw)=>{ g.font=f; const L=[]; let cur=[], w=0; const sp=g.measureText(' ').width; ws.forEach(t=>{ const tw=g.measureText(t[0]).width; if(cur.length&&w+sp+tw>maxw){ L.push(cur); cur=[]; w=0; } w+=(cur.length?sp:0)+tw; cur.push(t); }); if(cur.length) L.push(cur); return L; };
    g.fillStyle=bg; g.fillRect(0,0,1080,1920);
    const cutSrc=((o&&o.querySelector('.cut img'))||{}).src||null; const marca=await carga('/img/recap/marca.png'); const foto=x.img?await carga(x.img+(x.img.includes('?')?'&':'?')+'cv=1'):null; const ico=!x.img&&cutSrc?await carga(cutSrc):null;
    // medidas del bloque
    const fT=`700 ${x.fin||x.tapa?88:76}px Fraunces`, fP='500 40px "DM Sans"', LT=lineas(segs(x.t),fT,900), LP=x.s?lineas(segs(x.s),fP,900):[];
    const hT=x.fin||x.tapa?96:84, hPill=x.k?76:0, hBig=x.big?230:0; let hCut=foto?470:(ico?400:0);
    const suma=()=>{ const pt=[hPill,hCut,hBig,LT.length*hT,LP.length?(LP.length*54):0].filter(v=>v>0); return pt.reduce((a,b)=>a+b,0)+44*(pt.length-1)+40; };   // +40: subrayado
    if(hCut&&suma()>1240) hCut=Math.max(240,hCut-(suma()-1240));   // si no entra, se achica la imagen
    const total=suma(), k2=hCut/(foto?470:400);
    let y=Math.max(400,(400+1640-total)/2);
    // encabezado fijo
    g.fillStyle=fgT; const fH='800 28px Montserrat', aH=cap(fH); const tH='SEMILLA RECAP 2026', wH=anchoEsp(tH,4)+56; let xh=540-wH/2; if(marca){ if(x.c==='coral'){ g.beginPath(); g.arc(xh+22,300,30,0,Math.PI*2); g.fillStyle='#F4ECDD'; g.fill(); g.fillStyle=fgT; } g.drawImage(marca,xh,300-22,44,44); } espaciado(tH,xh+56,300+aH/2,4);
    if(x.k){ const fK='800 30px Montserrat', aK=cap(fK), k=String(x.k).replace(/<[^>]+>/g,'').toUpperCase(), wk=anchoEsp(k,3.5)+48+16+28+30; rr(540-wk/2,y,wk,76,38); g.fillStyle='#F4ECDD'; g.fill(); if(marca) g.drawImage(marca,540-wk/2+16,y+14,48,48); g.fillStyle='#13294B'; espaciado(k,540-wk/2+16+48+16,y+38+aK/2,3.5); y+=76+44; }
    if(foto){ const h2=hCut/2; g.save(); g.translate(540,y+h2); g.rotate(-3*Math.PI/180); g.fillStyle='#FBF6EC'; g.fillRect(-h2,-h2,hCut,hCut); const s0=Math.min(foto.naturalWidth,foto.naturalHeight), m=15*k2; g.drawImage(foto,(foto.naturalWidth-s0)/2,(foto.naturalHeight-s0)/2,s0,s0,-h2+m,-h2+m,hCut-2*m,hCut-2*m); g.restore(); y+=hCut+44; }
    else if(ico){ const r0=hCut/2; g.beginPath(); g.arc(540,y+r0,r0,0,Math.PI*2); g.fillStyle='#FBF6EC'; g.fill(); g.beginPath(); g.arc(540,y+r0,r0-12*k2,0,Math.PI*2); g.fillStyle='#F4ECDD'; g.fill(); const sc=Math.min(300*k2/ico.naturalWidth,270*k2/ico.naturalHeight); g.drawImage(ico,540-ico.naturalWidth*sc/2,y+r0-ico.naturalHeight*sc/2,ico.naturalWidth*sc,ico.naturalHeight*sc); y+=hCut+44; }
    if(x.big){ rr(90,y,900,230,40); g.fillStyle=x.c==='crema'?'#FBF7EF':'#F4ECDD'; g.fill(); let fs=150; g.font=`900 ${fs}px Fraunces`; const bt=String(x.big).replace(/<[^>]+>/g,''); while(g.measureText(bt).width>820&&fs>60){ fs-=4; g.font=`900 ${fs}px Fraunces`; } const ab=g.measureText('0').actualBoundingBoxAscent; g.fillStyle='#13294B'; g.textAlign='center'; g.fillText(bt,540,y+115+ab/2); g.textAlign='left'; y+=230+44; }
    const aT=cap(fT); LT.forEach((L,i)=>{ let xx=90; g.font=fT; const sp=g.measureText(' ').width; L.forEach(t=>{ g.fillStyle=t[1]?em:fgT; g.fillText(t[0],xx,y+aT+i*hT); xx+=g.measureText(t[0]).width+sp; }); });
    y+=LT.length*hT-(hT-aT)+22; g.strokeStyle=x.c==='coral'?'#F3B07A':'#E6806E'; g.lineWidth=10; g.lineCap='round'; g.beginPath(); g.moveTo(94,y+10); g.bezierCurveTo(180,y+2,300,y,394,y+6); g.stroke(); y+=40;
    if(LP.length){ const aP=cap(fP); g.fillStyle=fgP; LP.forEach((L,i)=>{ g.font=fP; g.fillText(L.map(t=>t[0]).join(' '),90,y+aP+i*54); }); }
    g.fillStyle=fgT; g.font='800 26px Montserrat'; g.textAlign='center'; g.fillText(((RCX&&RCX.ig)?'@'+RCX.ig+' · ':'')+'SEMILLAREDES.COM',540,1700); g.textAlign='left';
    return await new Promise(r=>c.toBlob(r,'image/png')); }
  async function recapCompartir(bl,nombre){ if(!bl) return; const f=new File([bl],nombre,{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){ try{ await navigator.share({files:[f],title:'Mi Recap 2026'}); }catch(err){} }
    else { const a=document.createElement('a'); a.href=URL.createObjectURL(bl); a.download=nombre; document.body.appendChild(a); a.click(); a.remove(); } }
  async function recapAbrir(){ if(!RCX){ try{ RCX=await fetch(W+'/recap?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok)).then(r=>r.ok?r.json():{}); }catch(e){ RCX={}; } }
    const S=recapSlides(); let i=0, tm=null, stP=null, stB=null; const plP={}, plB={}; window.__rcS=S;
    if(!document.getElementById('rcfont')){ const f=document.createElement('link'); f.id='rcfont'; f.rel='stylesheet'; f.href='https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Montserrat:wght@700;800&display=swap'; document.head.appendChild(f); }
    const o=document.createElement('div'); o.id='rc26'; document.body.appendChild(o); document.body.style.overflow='hidden';
    const mus=new Audio(new Audio().canPlayType('audio/mp4; codecs="mp4a.40.2"')?'/audio/recap-2026.m4a':'/audio/recap-2026.mp3'); mus.loop=true; mus.volume=.85; let mute=false; try{ const pr=mus.play(); if(pr&&pr.catch) pr.catch(()=>{}); }catch(e){}
    const cerrar=()=>{ clearTimeout(tm); try{ mus.pause(); }catch(e){} o.remove(); document.body.style.overflow=''; };
    const ir2=n=>{ if(n<0) n=0; if(n>=S.length){ cerrar(); return; } i=n; const x=S[i]; clearTimeout(tm);
      const pill=x.k?`<span class="pill"><img src="/img/recap/marca.png" alt="">${x.k}</span>`:'';
      const corte=x.img?`<span class="cut foto"><img src="${x.img}" alt=""></span>`:x.ic?`<span class="cut">${ic22(x.ic,'rci')}</span>`:'';
      o.className='rc26 '+x.c+(x.tapa?' tapa':'')+(x.fin?' fin':'');
      o.innerHTML=`<div class="bars">${S.map((_,k)=>`<i class="${k<i?'ok':k===i?'on':''}"><b></b></i>`).join('')}</div><button class="x" aria-label="Cerrar">×</button>${x.c!=='lgo'?`<button class="shr" aria-label="Compartir esta placa"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></button>`:''}<button class="snd" aria-label="Silenciar música">${I('auris')}${mute?'<span class="tc"></span>':''}</button>
        ${x.c==='lgo'?`<div class="in lg"><img src="/img/recap/logo.png" alt="Semilla Redes"></div>`:x.tapa?`<div class="in"><div class="mk"><img src="/img/recap/marca.png" alt=""><span>SEMILLA <i>RECAP</i> <b>2026</b></span></div>${corte}<h2 class="tt2">${x.t}</h2><p>${x.s}</p><svg class="fl" viewBox="0 0 120 30" aria-hidden="true"><path d="M4 22 C 40 10, 80 8, 112 14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M98 4 L114 14 L100 26" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`
          :`<div class="in">${pill}${corte}${x.big?`<b class="big"><span>${x.big}</span></b>`:''}<h2>${x.t}</h2>${RCU}${x.s?`<p>${x.s}</p>`:''}${x.link?`<a class="otra" href="${esc(x.link)}" target="_blank" rel="noopener">Verla en Instagram</a>`:''}${x.fin?`<button class="otra comp">Compartir en mis historias</button><button class="otra">Ver de nuevo ›</button>`:''}</div>`}
        <button class="pv" aria-label="Anterior"></button><button class="nx" aria-label="Siguiente"></button>`;
      { const bg=o.querySelector('#rc26 .big'), sp=bg&&bg.querySelector('span'); if(sp){ sp.style.whiteSpace='nowrap'; let f=72; while(f>30&&sp.offsetWidth>bg.clientWidth-24){ f-=2; bg.style.fontSize=f+'px'; } } }   // 15/12: números largos en una sola línea
      o.querySelector('.x').onclick=cerrar; o.querySelector('.pv').onclick=()=>ir2(i-1); o.querySelector('.nx').onclick=()=>ir2(i+1);
      o.querySelector('.snd').onclick=e=>{ e.stopPropagation(); mute=!mute; mus.muted=mute; if(!mute) mus.play().catch(()=>{}); o.querySelector('.snd').innerHTML=I('auris')+(mute?'<span class="tc"></span>':''); };
      const ot=o.querySelector('button.otra:not(.comp)'); if(ot) ot.onclick=e=>{ e.stopPropagation(); ir2(0); };
      if(x.c!=='lgo'){ const n0=i; if(!plP[n0]) plP[n0]=recapPlaca(x,o).then(bl=>plB[n0]=bl).catch(()=>null);
        o.querySelector('.shr').onclick=async e=>{ e.stopPropagation(); clearTimeout(tm); window.SRE&&window.SRE('recap_compartir_placa',{n:n0}); await recapCompartir(plB[n0]||await plP[n0],`mi-recap-2026-${n0}.png`); }; }
      const cp=o.querySelector('button.comp'); if(cp){ if(!stP) stP=recapStory().then(bl=>stB=bl).catch(()=>null);
        cp.onclick=async e=>{ e.stopPropagation(); window.SRE&&window.SRE('recap_compartir',{}); await recapCompartir(stB||await stP,'mi-recap-2026.png'); }; }
      if(x.fin) LS('recap_visto','1');   // 14/12 (Agus): visto completo = deja de aparecer solo; queda la tarjeta en Inicio
      if(mus.paused&&!mute) o.addEventListener('click',()=>{ if(mus.paused&&!mute) mus.play().catch(()=>{}); },{once:true});
      if(!x.fin) tm=setTimeout(()=>ir2(i+1),x.c==='lgo'?2200:6500); };
    ir2(0); window.SRE&&window.SRE('recap_abrir',{}); }
  function recapInvita(){   // 14/12 (Agus): pop up que invita a ver el Recap; aparece al abrir la app hasta que lo vea completo
    if(document.getElementById('rcpop')) return;
    if(window._rcTj||document.querySelector('.tjFondo')){ window._rcTj=1; return; }   // 24/12 (Agus): si hoy se abrió el reporte, el Recap no aparece solo en esta visita (no tapa el reporte); queda la tarjeta del Recap en Inicio
    if(!document.getElementById('rcfont')){ const f=document.createElement('link'); f.id='rcfont'; f.rel='stylesheet'; f.href='https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Montserrat:wght@700;800&display=swap'; document.head.appendChild(f); }
    const o=document.createElement('div'); o.id='rcpop';
    o.innerHTML=`<div class="cj"><div class="mk"><img src="/img/recap/marca.png" alt=""><span>SEMILLA <i>RECAP</i> <b>2026</b></span></div>
      <span class="cut">${ic22('tu-proyecto','rci')}</span>
      <h2>${esc(SALUDO())}, tu <em>2026</em> ya está listo</h2><p>Mirá cómo creció tu proyecto este año: tu comunidad, tu mejor contenido y tu lugar en Semilla.</p>
      <button class="ver">Ver mi Recap</button><button class="no">Ahora no</button></div>`;
    document.body.appendChild(o);
    const fuera=()=>o.remove();
    o.querySelector('.ver').onclick=()=>{ fuera(); recapAbrir(); }; o.querySelector('.no').onclick=fuera; o.onclick=e=>{ if(e.target===o) fuera(); };
    const mo=new MutationObserver(()=>{ if(!document.body.contains(o)){ mo.disconnect(); return; } if(document.querySelector('.tjFondo')){ mo.disconnect(); o.remove(); window._rcTj=1; } }); mo.observe(document.body,{childList:true});   // 24/12: si el reporte se abre después, el Recap se va
    window.SRE&&window.SRE('recap_invita',{}); }
  function recapCard(){ if(!RECAP_VER()) return ''; return `<button class="rcc" id="v4recap">${ic22('tu-proyecto','rcci')}<span><small>Semilla Recap</small><b>Tu 2026 en Semilla</b><em>Mirá cómo creció tu proyecto este año</em></span></button>`; }
  const CSSRC=`
  #v4 .rcc{display:flex;align-items:center;gap:14px;width:100%;margin:4px 0 18px;padding:16px;border:0;border-radius:20px;background:#1C3557;color:#F7F1E6;text-align:left;box-shadow:0 6px 18px rgba(28,53,87,.25)}
  #v4 .rcc .rcci{width:72px;height:72px;object-fit:contain;flex:none;background:#F7F1E6;border-radius:16px;padding:6px}
  #v4 .rcc span{display:flex;flex-direction:column;gap:2px} #v4 .rcc small{font:700 12px/1 "DM Sans",system-ui,sans-serif;letter-spacing:1.4px;text-transform:uppercase;color:#E8D25A}
  #v4 .rcc b{font:700 26px/1.05 Fraunces,Georgia,serif} #v4 .rcc em{font-style:normal;font-size:14.5px;color:#DCD5C4}
  #rcpop{position:fixed;inset:0;z-index:290;background:rgba(10,20,40,.62);display:flex;align-items:center;justify-content:center;padding:20px;animation:rcin .3s ease;font-family:"DM Sans",system-ui,sans-serif}
  #rcpop .cj{width:100%;max-width:380px;background:#13294B;color:#F4ECDD;border-radius:26px;padding:26px 24px 18px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,.4);
    background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1.2px);background-size:7px 7px}
  #rcpop .mk{display:flex;align-items:center;gap:10px;font:800 17px/1 Montserrat,"DM Sans",sans-serif;letter-spacing:2px} #rcpop .mk img{width:40px;height:40px;object-fit:contain} #rcpop .mk i{font-style:normal;font-weight:600} #rcpop .mk b{color:#E8D25A}
  #rcpop .cut{display:grid;place-items:center;background:#F4ECDD;padding:14px 18px;border-radius:44% 56% 50% 50%/40% 46% 54% 60%;box-shadow:0 0 0 5px #FBF6EC,0 10px 24px rgba(0,0,0,.25);transform:rotate(-2deg);margin:6px 0}
  #rcpop .cut .rci{width:150px;height:126px;object-fit:contain}
  #rcpop h2{margin:4px 0 0;font:700 32px/1.06 Fraunces,Georgia,serif;letter-spacing:-.4px;color:#F4ECDD} #rcpop h2 em{font-style:normal;color:#E6806E}
  #rcpop p{margin:0;font-size:16.5px;line-height:23px;color:#DCD5C4}
  #rcpop .ver{width:100%;margin-top:8px;height:54px;border:0;border-radius:999px;background:#E6806E;color:#13294B;font:800 18px/1 "DM Sans",system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.2)}
  #rcpop .no{border:0;background:none;color:#C9C2B2;font:600 15px/1 "DM Sans",system-ui,sans-serif;padding:12px}
  #rc26{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;justify-content:center;padding:calc(64px + env(safe-area-inset-top,0px)) 28px 48px;font-family:"DM Sans",system-ui,sans-serif;max-width:520px;margin:0 auto;animation:rcin .35s ease;overflow:hidden;
    background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1.2px),radial-gradient(rgba(0,0,0,.05) 1px,transparent 1.2px);background-size:7px 7px,11px 11px}
  @keyframes rcin{from{opacity:0;transform:scale(.98)}to{opacity:1;transform:none}}
  #rc26.navy{background-color:#13294B;color:#F4ECDD} #rc26.oliva{background-color:#7A7A2C;color:#F4ECDD} #rc26.coral{background-color:#E6806E;color:#13294B} #rc26.crema{background-color:#F1EADF;color:#13294B} #rc26.lgo{background:#F2EFE5;color:#13294B}
  #rc26.coral h2{color:#FBF4E8} #rc26.coral.rc26 .in p{color:#FBF4E8}
  #rc26 .bars{position:absolute;top:calc(14px + env(safe-area-inset-top,0px));left:16px;right:16px;display:flex;gap:5px}
  #rc26 .bars i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden} #rc26.crema .bars i,#rc26.lgo .bars i{background:rgba(19,41,75,.18)}
  #rc26 .bars b{display:block;height:100%;width:0;background:currentColor} #rc26 .bars .ok b{width:100%} #rc26 .bars .on b{animation:rcbar 6.5s linear forwards} #rc26.lgo .bars .on b{animation-duration:2.2s}
  @keyframes rcbar{to{width:100%}}
  #rc26 .x{position:absolute;top:calc(28px + env(safe-area-inset-top,0px));right:10px;z-index:5;width:46px;height:46px;border:0;background:none;color:inherit;font-size:38px;line-height:1}
  #rc26 .snd{position:absolute;top:calc(28px + env(safe-area-inset-top,0px));right:58px;z-index:5;width:46px;height:46px;border:0;background:none;color:inherit;display:grid;place-items:center;padding:0;opacity:.85}
  #rc26 .snd .i{width:24px;height:24px} #rc26 .snd .tc{position:absolute;width:28px;height:2px;background:currentColor;transform:rotate(-45deg)}
  #rc26 .pv,#rc26 .nx{position:absolute;top:80px;bottom:0;border:0;background:none;z-index:3} #rc26 .pv{left:0;width:30%} #rc26 .nx{right:0;width:70%}
  #rc26 .in{display:flex;flex-direction:column;align-items:flex-start;gap:12px;animation:rcin .45s ease;position:relative}
  #rc26 .in.lg{align-items:center} #rc26 .in.lg img{width:100%;max-width:360px}
  #rc26 .pill{align-self:center;display:inline-flex;align-items:center;gap:12px;background:#F4ECDD;color:#13294B;border-radius:999px;padding:9px 22px 9px 12px;font:800 17px/1 Montserrat,"DM Sans",sans-serif;letter-spacing:2.2px;text-transform:uppercase;box-shadow:0 3px 0 rgba(0,0,0,.12)}
  #rc26 .pill img{width:30px;height:30px;object-fit:contain}
  #rc26 .cut{align-self:center;display:grid;place-items:center;background:#F4ECDD;padding:16px;margin:4px 0;border-radius:46% 54% 42% 58% / 52% 44% 56% 48%;box-shadow:0 0 0 5px #FBF6EC,0 10px 24px rgba(0,0,0,.2);transform:rotate(-2deg)}
  #rc26 .cut .rci{width:190px;height:170px;object-fit:contain}
  #rc26 .cut.foto{padding:8px;border-radius:12px;transform:rotate(-3deg)} #rc26 .cut.foto img{width:200px;height:200px;object-fit:cover;border-radius:6px;display:block}
  #rc26 .big{align-self:stretch;text-align:center;font:900 72px/1 Fraunces,Georgia,serif;letter-spacing:-1.5px;color:#13294B;background:#F4ECDD;padding:14px 10px 18px;border-radius:30px 24px 34px 22px/26px 32px 22px 30px;box-shadow:0 4px 0 rgba(0,0,0,.1);word-break:break-word}
  #rc26.crema .big{background:#FBF7EF;box-shadow:0 0 0 2px #E3D9C6,0 4px 0 rgba(0,0,0,.06)}
  #rc26 h2{margin:4px 0 0;font:700 34px/1.08 Fraunces,Georgia,serif;letter-spacing:-.5px;color:inherit}
  #rc26 .ul{width:130px;height:12px;color:#E6806E;margin:-2px 0 0} #rc26.coral .ul{color:#F3B07A}
  #rc26 p{margin:0;font-size:19px;line-height:27px;opacity:.95}
  #rc26 .otra{position:relative;z-index:5;margin-top:10px;align-self:center;border:2px solid #13294B;background:#F4ECDD;color:#13294B;border-radius:999px;padding:14px 26px;font:700 18px/1 "DM Sans",system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 0 rgba(0,0,0,.15)}#rc26 .shr{position:absolute;top:calc(28px + env(safe-area-inset-top,0px));right:106px;z-index:5;width:46px;height:46px;border:0;background:none;color:inherit;display:grid;place-items:center;padding:0;opacity:.85}#rc26 .otra.comp{background:#13294B;color:#F4ECDD;border-color:#13294B;margin-top:22px}
  #rc26.tapa .mk{display:flex;align-items:center;gap:12px;font:800 22px/1 Montserrat,"DM Sans",sans-serif;letter-spacing:2px;margin-bottom:8px} #rc26.tapa .mk img{width:52px;height:52px;object-fit:contain} #rc26.tapa .mk i{font-style:normal;font-weight:600} #rc26.tapa .mk b{color:#E8D25A}
  #rc26.tapa .cut{border-radius:44% 56% 50% 50%/40% 46% 54% 60%;padding:22px 26px} #rc26.tapa .cut .rci{width:240px;height:200px}
  #rc26 .tt2{font:700 50px/1.02 Fraunces,Georgia,serif;margin-top:10px} #rc26 .tt2 em,#rc26 h2 em{font-style:normal;color:#E6806E} #rc26.coral h2 em{color:#8E2F20} #rc26.fin h2{color:#13294B!important;font-size:44px} #rc26.fin .in p{color:#13294B!important}
  #rc26.tapa p{font-size:21px} #rc26 .fl{width:120px;height:30px;color:#E8D25A;align-self:center;margin-top:6px}
  `;

  const P5=['piku-yoga','semilla','semillaredes','semilla-redes'];   // 10/12 (Agus): diseño nuevo de Tu proyecto solo en estos, el resto vuelve a la versión anterior
  function scProyecto(){ return V22?scProyecto22():P5.includes(slug)?scProyecto5():scProyectoV4(); }

  // 08/12 (Agus): mensajes recibidos desde la página = toques a WhatsApp (e Instagram) en la web, con cada registro (día y hora)
  function msjWeb(){ const V=USOW; if(!V||!WEBS.length) return '';
    const R=V.registros||[], CN={wa:'WhatsApp',ig:'Instagram',mail:'Mail',tel:'Llamada',spotify:'Spotify',youtube:'YouTube',steam:'Steam',otro:'Otro'};
    const hace=d=>Date.now()/1000-d*86400, deIG=r=>r.w==='instagram'||r.w==='anuncio', W=R.filter(r=>r.t==='wa');   // 08/12: WhatsApp desde la página vs. desde Instagram (link de la bio/historias)
    const pag7=W.filter(r=>!deIG(r)&&r.ts>=hace(7)).length, pag30=W.filter(r=>!deIG(r)).length, ig7=W.filter(r=>deIG(r)&&r.ts>=hace(7)).length, ig30=W.filter(r=>deIG(r)).length, hayIG=!!((D.cliente||{}).wa_ig)||ig30>0;
    const DS=['dom','lun','mar','mié','jue','vie','sáb'], fh=ts=>{ const d=new Date(ts*1000); return DS[d.getDay()]+' '+d.getDate()+' '+MES[d.getMonth()]+' · '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+' hs'; };
    // 08/12 (Agus): toda web reporta lo básico, visitas y mensajes; si tiene varias páginas, cuáles se visitaron más
    const otros7=R.filter(r=>r.t!=='wa'&&r.ts>=hace(7)).length, dv=V.semana_ant?Math.round((V.semana-V.semana_ant)*100/V.semana_ant):null;
    const top=(V.webs||[]).length>1?(V.webs||[]).slice(0,4):[], mxw=Math.max(1,...top.map(z=>z.n));
    return `<div class="c5"><div class="h"><span class="tile c">${I('web')}</span><b>Tu web</b><span class="vivo"><i></i>Online</span></div>
      <div class="n"><span class="v">${nf(V.semana||0)}</span><span class="l">visitas en 7 días</span>${dv?`<span class="d5 ${dv>0?'':'mal'}">${dv>0?'+':''}${dv}%</span>`:''}</div>
      <div class="m"><div><b>${nf(pag7+ig7)}</b><small>mensajes por WhatsApp · 7 días${hayIG?` (${nf(pag7)} de la página, ${nf(ig7)} de Instagram)`:''}</small></div>${otros7?`<div><b>${nf(otros7)}</b><small>otros contactos (mail, Instagram, etc.)</small></div>`:''}<div><b>${nf(V.mes||0)} / ${nf(pag30+ig30)}</b><small>visitas / mensajes · 30 días</small></div></div>
      ${top.length?`<div class="sub2" style="margin:12px 2px 4px">Páginas más visitadas · 30 días</div>${top.map(z=>`<div class="row"><span class="tx"><b>${esc(z.titulo)}</b><span class="pb"><i style="width:${Math.max(3,Math.round(z.n*100/mxw))}%"></i></span></span><span class="costo"><b>${nf(z.n)}</b></span></div>`).join('')}`:''}
      ${R.length?`<details class="dsp5" style="margin-top:12px"><summary>${I('lista')}<span>Ver cada consulta (${R.length})</span>${I('chev')}</summary><div class="box">${R.map(r=>`<div class="row"><span class="tile ${r.t==='wa'?'':'c'}">${I(r.t==='wa'?'chat':'camara')}</span><span class="tx"><b>${esc(CN[r.t]||r.t)} · ${deIG(r)?(r.w==='anuncio'?'desde un anuncio':'desde Instagram'):'desde la página'}</b><small>${fh(r.ts)}${!deIG(r)&&WEBS.length>1&&r.web?' · '+esc(r.web):''}</small></span></div>`).join('')}</div></details>`:`<p class="sin">Todavía nadie tocó WhatsApp desde la página este mes.</p>`}
      <p class="sin">Mensajes = cada vez que alguien toca WhatsApp en la web${hayIG?' o en el link de WhatsApp de Instagram':''}. El mensaje te llega a tu WhatsApp.</p></div>`; }
  function scMetricasViejo(){   /* 07/12: reemplazada por la versión concreta de abajo */
    const M=metricas(), tj=TJ&&TJ.hay?TJ:null;
    const per=tj?rango(tj.desde,tj.hasta):rango(M.desde,M.hasta);
    let rep='', CARD='';
    {
      const h0=tj&&tj.hero&&tj.hero[0], h1=tj&&tj.hero&&tj.hero[1], m0=tj&&tj.minis&&tj.minis[0];
      const pInt=s=>s?parseInt(String(s).replace('+',''),10):null;
      const p0=h0?pInt(h0.delta):null;
      const ancho=p0==null?60:Math.max(20,Math.min(100,Math.round(100/(1+Math.max(-0.9,p0/100))*(1+Math.max(-0.9,p0/100))>100?100:60*(1+p0/100))));
      const sub=(x,menos)=>{ if(!x) return ''; const v=String(x.valor||''); const pre=x.prefijo||(v.match(/^(USD|\$)\s/)||[])[1]||''; const num=v.replace(/^(USD|\$)\s/,'');
        const d=x.delta?`<span class="mini ${x.bien===false?'mal':''}">${esc(x.delta)}</span>`:(x.sub&&/promedio/.test(x.sub)?`<span class="mini">${(/menos/.test(x.sub)?'-':'+')+esc(x.sub.match(/\d+%/)[0])}</span>`:'');
        return `<div><div class="n">${pre?`<small>${esc(pre)}</small>`:''}${esc(num)}${d}</div><div class="sl">${esc(x.label||x.titulo||'')}</div></div>`; };
      const hall=M.inf&&(M.inf.hallazgos||[])[0], ht=hall?(typeof hall==='object'?hall.t:hall):'';
      const acc=tj&&tj.acciones&&tj.acciones[0];
      CARD=`<div class="tt" style="margin-top:4px"><h2>${SUBM==='reporte'?'Tu reporte':'Lo destacado'}</h2>${per?`<span class="pill">${I('cal')}${per}</span>`:''}</div>
        ${h0?`<div class="rep"><div class="top"><div><div class="big">${esc(h0.prefijo?h0.prefijo+' ':'')}${esc(h0.valor)}</div><div class="lab">${esc(cap(h0.label))}</div></div>
          <div style="text-align:right">${h0.delta?`<span class="chip ${h0.bien===false?'mal':''}">${I(String(h0.delta).startsWith('-')?'baja':'sube')}${esc(h0.delta)}</span>`:''}
          ${p0!=null?`<div class="cmp"><span>Este período</span><i style="width:${Math.max(18,Math.min(76,Math.round(76*Math.min(1,(100+p0)/Math.max(100,100+p0)))))}px"></i><span>Promedio</span><i class="p" style="width:${Math.max(18,Math.min(76,Math.round(76*Math.min(1,100/Math.max(100,100+p0)))))}px"></i></div>`:''}</div></div>
          <div class="sub">${sub(h1)}${sub(m0)}</div><div class="vs">Cambios vs. el promedio ${tj.cadencia&&tj.cadencia>8?'de los 4 reportes anteriores':'de las últimas 4 semanas'}</div></div>`:`<div class="box"><div class="vacio">Tu primer reporte se arma con la próxima medición.</div></div>`}`;
      if(SUBM==='reporte') rep=`${CARD}${convSteam()}${curvasIG()}
        ${ht?`<div class="tt"><h2>Qué explica el cambio</h2></div><div class="box exp"><span class="tile" style="margin-top:0">${I('foco')}</span><p>${escB(ht)}</p></div>`:''}
        ${acc?`<div class="hacer" style="margin-top:16px"><div class="kk">${I('lista')}Qué hacer ${tj.cadencia&&tj.cadencia>8?'ahora':'esta semana'}</div><h3>${esc(acc.titulo)}</h3><button class="bt n" data-agendar="${esc(acc.titulo)}">${I('cal')}Agendar esta prueba</button></div>`:''}
        <button class="bt n" data-subm="datos" style="width:100%;margin-top:16px">${I('barras')}Métricas completas</button>
        <div class="pieR"><button class="lk" id="v4an">Ver análisis completo ${I('flecha')}</button><a class="bt" href="${W}/tarjeta?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" download="reporte.jpg" target="_blank" style="height:46px">${I('bajar')}Descargar</a></div>`;
    }
    if(SUBM!=='reporte'){
      const U=M.U, tot=M.ult('ig_followers_total'), nue=U.ig_followers_nuevos, meta=META();
      const LAB={ig_followers_nuevos:['Seguidores nuevos','n'],ig_conv:['Tasa de conversión: visitas al perfil que siguieron','%'],ig_visitas:['Visitas al perfil','n'],ig_alcance:['Alcance en Instagram','n'],ig_costo_follower:['Costo por seguidor','$2'],ig_inversion:['Invertido en seguidores','$'],
        web_visitas:['Visitas a tu web','n'],web_consultas:['Consultas desde tu web','n'],web_spotify:['Clics a Spotify desde tu web','n'],web_youtube:['Clics a YouTube desde tu web','n'],frm_visitas:['Visitas a la web','n'],frm_clics:['Clics al link','n'],frm_alcance:['Alcance de la campaña web','n'],frm_mensajes:['Mensajes','n'],frm_costo_visita:['Costo por visita','$2'],frm_inversion:['Invertido en la web','$'],
        pres_gastado:['Invertido en el período','$'],ig_inversion_diaria:['Inversión diaria en seguidores','$'],tk_tickets:['Entradas vendidas por la pauta','n'],tk_costo_ticket:['Costo por entrada','$2'],tk_inversion:['Invertido en entradas','$'],tk_roas:['Retorno de lo invertido','x'],pres_diario:['Presupuesto diario','$'],sp_oyentes:['Oyentes en Spotify','n'],sp_oyentes_perfil:['Oyentes mensuales','n'],sp_seguidores:['Seguidores en Spotify','n'],sp_streams:['Reproducciones','n'],
        yt_subs:['Suscriptores en YouTube','n'],yt_subs_nuevos:['Suscriptores nuevos','n'],yt_vistas:['Vistas en YouTube','n'],vta_ventas:['Ventas','n'],vta_costo_venta:['Costo por venta','$2'],msj_mensajes:['Conversaciones','n'],msj_costo_mensaje:['Costo por conversación','$2']};
      const val=(k,t)=>{ const v=Number(U[k]); return t==='n'?nf(v):t==='%'?nf(v,1)+'%':t==='x'?nf(v,2)+'x':ESX()?XP()+nf(v,t==='$2'?2:(v<100?2:0)):'$ '+nf(v,0); };
      const grupos=[['Entradas'+(U.tk_nombre?' · '+U.tk_nombre:''),'ticket','',k=>/^tk_[a-z]+$/.test(k)&&!/^tk_p\d/.test(k)],['Instagram','camara','r',k=>/^ig_/.test(k)],['Tu web','web','c',k=>/^web_/.test(k)],['Web y Formación','web','c',k=>/^frm_/.test(k)],['Spotify','musica','',k=>/^sp_/.test(k)],['YouTube','clip','r',k=>/^yt_/.test(k)],['Ventas y mensajes','bolsa','',k=>/^(vta|msj)_/.test(k)],['Inversión','billetera','c',k=>/^pres_/.test(k)]];
      const tiles=f=>Object.keys(LAB).filter(k=>f(k)&&U[k]!=null&&k!=='ig_followers_total'&&!(k==='sp_oyentes'&&U.sp_oyentes_perfil!=null)).map(k=>{ const pp=pct(Number(U[k]),M.prom(k)), menos=/costo/.test(k);
        // 18/11 (Agus): cada métrica con su gráfica (barras de los últimos reportes; la última en azul)
        const S=M.R.slice(-8).map(r=>r.metricas[k]==null?null:Number(r.metricas[k])), ok=S.filter(x=>x!=null&&x>=0), mxS=Math.max(...ok,0);
        const gb=ok.length>=2&&mxS>0?`<div class="bars mini" aria-hidden="true">${S.map(x=>`<div><i style="height:${x==null||x<0?0:Math.max(4,Math.round(x*100/mxS))}%"></i></div>`).join('')}</div>`:'';
        return `<div class="dt"><b>${val(k,LAB[k][1])}</b><small>${LAB[k][0]}</small>${pp!=null&&!/^pres_/.test(k)?`<span class="dd ${((pp>=0)!==menos)?'':'mal'}">${pp>0?'+':''}${pp}% vs. promedio</span>`:''}${gb}</div>`; }).join('');
      const H=M.R.filter(r=>r.metricas.ig_followers_total!=null).slice(-8), mx=Math.max(...H.map(r=>Number(r.metricas.ig_followers_total))), mn=Math.min(...H.map(r=>Number(r.metricas.ig_followers_total)));
      const evo=H.length>1?`<div class="tt"><h2>Cómo creció</h2></div><div class="box evo"><div class="bars">${H.map(r=>{ const v=Number(r.metricas.ig_followers_total); return `<div><span>${nf(v/1000,1)}k</span><i style="height:${Math.round(18+82*(v-mn)/Math.max(1,mx-mn))}%"></i><small>${fCorta(r.hasta)}</small></div>`; }).join('')}</div><p class="pie3">Seguidores en Instagram al cierre de cada reporte</p></div>`:'';
      const CJ=(CTA&&CTA.conjuntos)||[], P=CTA&&CTA.pago;
      const lista=(L,n)=>{ L=L.map(z=>({...z,nombre:PA[z.nombre]||z.nombre}));  const t=Number(U.ig_followers_total)||0, m=Math.max(...L.map(z=>Number(z.seguidores)||0))||1; return `<div class="box">${L.slice(0,10).map(z=>`<div class="row"><span class="tx"><b>${esc(z.nombre)}</b><span class="pb"><i style="width:${Math.max(3,Math.round((Number(z.seguidores)||0)*100/m))}%"></i></span></span><span class="costo"><b>${z.seguidores==null?'—':nf(z.seguidores)}</b>${t&&z.seguidores?`<small>${nf(z.seguidores*100/t,1)}%</small>`:''}</span></div>`).join('')}</div>`; };
      // 30/11 (Agus): país y ciudad sintéticos; se ve el primero y se despliega la lista
      const desp=(t,L)=>{ if(!L||!L.length) return ''; L=L.map(z=>({...z,nombre:PA[z.nombre]||z.nombre})); const tt=Number(U.ig_followers_total)||0, z0=L[0];
        return `<details class="dsp"><summary class="row"><span class="tx"><b>${t}</b><small>${esc(z0.nombre)}${tt&&z0.seguidores?' · '+nf(z0.seguidores*100/tt,1)+'%':''} y ${L.length>10?'9 más':(L.length-1)+' más'}</small></span><span class="go">${I('chev')}</span></summary>${lista(L).replace(/^<div class="box">/,'<div class="dspin">')}</details>`; };
      const paises=M.R.slice().reverse().map(r=>r.metricas.ig_paises).find(x=>x&&x.length), ciudades=M.R.slice().reverse().map(r=>r.metricas.ig_ciudades||r.metricas.ig_ciudades_camp).find(x=>x&&x.length);
      rep=`${CARD}${resumenMes()}${curvasIG()}${panelPeriodo()}${bloqueCampanas('graf')}
        ${bloqueWeb()}
        ${bloqueDetalle()}
        <div class="tt"><h2>Todos los números</h2></div>
        ${grupos.map(([t,ic,c,f])=>{ const x=tiles(f); return x?`<div class="sub2">${t}</div><div class="dgrid">${x}</div>`:''; }).join('')}
        ${M.R.length>=2?`<p class="pie3" style="margin-top:10px">Las barras muestran cada métrica en los últimos ${Math.min(8,M.R.length)} reportes; la última, en azul, es la de este período.</p>`:''}
        <details class="todo4" id="v4todo"><summary>Ver todas las gráficas ${I('chev')}</summary></details>
        ${metas()}
        ${paises||ciudades?`<div class="tt"><h2>Dónde están tus seguidores</h2></div><div class="box">${desp('País',paises)}${desp('Ciudad',ciudades)}</div>`:''}
        ${CJ.length?`<div class="tt"><h2>Públicos de anuncios</h2>${CTA.act?`<a class="lk" href="https://adsmanager.facebook.com/adsmanager/manage/adsets?act=${encodeURIComponent(CTA.act)}" target="_blank" rel="noopener">Ver en Meta ${I('ext')}</a>`:''}</div>
          <div class="box">${CJ.map(z=>`<div class="row"><span class="tile ${z.resultado==='ventas'?'':'c'}">${I(z.resultado==='ventas'?'bolsa':'gente')}</span><span class="tx"><b>${esc(z.nombre)}</b><small>${nf(z.resultados)} ${esc(z.resultado||'resultados')} · ${nf(z.alcance)} de alcance · ${plata(z.diaria)} por día</small></span><span class="costo"><b>${z.costo!=null?plata(z.costo):'—'}</b><small>${esc(z.por||'')}</small></span></div>`).join('')}</div>`:''}
        ${P?`<div class="tt"><h2>Cuenta publicitaria</h2></div><div class="dgrid">
          <div class="dt"><b>${plata(P.inversion_diaria)}</b><small>Inversión por día</small></div><div class="dt"><b>${plata(P.hoy)}</b><small>Gastado hoy</small></div>
          ${P.saldo!=null?`<div class="dt"><b>${plata(P.saldo)}</b><small>A pagar en el próximo cobro</small></div>`:''}<div class="dt"><b class="ch">${esc(P.metodo||'—')}</b><small>Medio de pago</small></div></div>`:''}`;
    }
    return `<h1>Métricas</h1><div class="seg"><button data-subm="reporte" class="${SUBM==='reporte'?'on':''}">Reporte</button><button data-subm="datos" class="${SUBM==='datos'?'on':''}">Métricas completas</button></div>${rep}`;
  }
  // 07/12/2026 (Agus): Métricas nuevas, concretas y apuntadas a lo que está corriendo.
  //  Reporte = cada campaña viva con sus 3 o 4 números clave (y la web aparte, si la hay); países y ciudades se despliegan.
  //  Métricas completas = la evolución de cada campaña, semana a semana, y el detalle de la web aparte. Nada más.
  // 14/12/2026 (Agus): ventas generales de la semana (todas las campañas): ventas cargadas, costo por venta y ROAS sobre toda la inversión.
  function ventasSem(){ try{ const U=(metricas()||{}).U||{}, n=k=>U[k]==null||U[k]===''?null:Number(U[k]), CP=Array.isArray(U.camps)?U.camps:[];
      const vv=n('msj_conversiones'), ing=n('msj_ingreso'); if(vv==null||!(vv>0)||ing==null) return null;
      const mo=(CP.find(c=>c.moneda)||{}).moneda||'', inv=CP.filter(c=>(c.moneda||'')===mo).reduce((t,c)=>t+(Number(c.inversion)||0),0); if(!(inv>0)) return null;
      const pre=mo==='USD'?'USD ':mo==='EUR'?'€ ':'$ ', f=(v,d)=>pre+nf(v,d);
      return {vv,ing,inv,costo:inv/vv,roas:ing/inv,f}; }catch(e){ return null; } }
  function scMetricas(){
    const M=metricas(), U=M.U, R=M.R, A=(R[R.length-2]||{}).metricas||{}, tj=TJ&&TJ.hay?TJ:null;
    const per=tj?rango(tj.desde,tj.hasta):rango(M.desde,M.hasta);
    const N=k=>U[k]==null||U[k]===''?null:Number(U[k]);
    const dlt=(k,menos)=>{ const v=N(k), a=A[k]==null?null:Number(A[k]); if(v==null||a==null||!a) return ''; const p=Math.round((v-a)*100/Math.abs(a)); if(!p) return ''; const bien=(p>0)!==!!menos; return `<span class="d5 ${bien?'':'mal'}">${p>0?'+':''}${p}%</span>`; };
    const $=(v,d)=>v==null?'—':(ESX()?XP():'$ ')+nf(v,d!=null?d:(ESX()?(v<100?2:0):0));
    // ---- campañas vivas, a partir de lo que trae el último reporte
    const C=[];
    const seg=N('ig_inversion')>0||N('ig_costo_follower')!=null;
    if(seg) C.push({t:'Seguidores en Instagram',ic:'camara',big:[N('ig_followers_nuevos'),'seguidores nuevos','ig_followers_nuevos'],
      m:[[$(N('ig_costo_follower'),ESX()?2:0),'por seguidor','ig_costo_follower',1],[$(N('ig_inversion')),'invertido','ig_inversion',1],[N('ig_conv')!=null?nf(N('ig_conv'),1)+'%':'—','de las visitas al perfil siguió','ig_conv']]});
    else if(N('ig_followers_nuevos')!=null) C.push({t:'Instagram',ic:'camara',sin:'No hay campaña de seguidores corriendo, así que no hay costo por seguidor.',big:[N('ig_followers_nuevos'),'seguidores nuevos','ig_followers_nuevos'],
      m:[[N('ig_conv')!=null?nf(N('ig_conv'),1)+'%':'—','de las visitas al perfil siguió','ig_conv'],[N('ig_followers_total')!=null?nf(N('ig_followers_total')):'—','seguidores en total']]});
    if(N('msj_mensajes')!=null) C.push({t:U.msj_nombre?'Mensajes · '+U.msj_nombre:'Mensajes',ic:'chat',big:[N('msj_mensajes'),'conversaciones','msj_mensajes'],
      m:[[$(N('msj_costo_mensaje'),ESX()?2:0),'por conversación','msj_costo_mensaje',1],[$(N('msj_inversion')),'invertido','msj_inversion',1]]});
    if(N('vta_ventas')!=null) C.push({t:'Ventas',ic:'bolsa',big:[N('vta_ventas'),'ventas','vta_ventas'],
      m:[[$(N('vta_costo_venta')),'por venta','vta_costo_venta',1],[$(N('vta_inversion')),'invertido','vta_inversion',1]]});
    if(N('tk_tickets')!=null) C.push({t:'Entradas'+(U.tk_nombre?' · '+U.tk_nombre:''),ic:'ticket',big:[N('tk_tickets'),'entradas vendidas','tk_tickets'],
      m:[[$(N('tk_costo_ticket')),'por entrada','tk_costo_ticket',1],[$(N('tk_inversion')),'invertido','tk_inversion',1],[N('tk_roas')!=null?nf(N('tk_roas'),2)+'x':'—','retorno de lo invertido','tk_roas']]});
    // 15/12 (Agus): métricas de la web propia (contador de la app: visitas y toques a mensajes, Spotify y YouTube)
    if(N('web_visitas')!=null) C.push({t:'Tu web',ic:'web',big:[N('web_visitas'),'visitas a tu web','web_visitas'],
      m:[[nf(N('web_consultas')||0),'consultas','web_consultas'],[nf((N('web_spotify')||0)+(N('web_youtube')||0)),'clics a tu música','web_spotify']]});
    if(N('frm_visitas')!=null) C.push({t:'Tráfico a la web',ic:'web',big:[N('frm_visitas'),'visitas a la web','frm_visitas'],
      m:[[$(N('frm_costo_visita'),ESX()?2:0),'por visita','frm_costo_visita',1],[$(N('frm_inversion')),'invertido','frm_inversion',1]]});
    // 08/12 (Agus): cada campaña que corrió en el período tiene que estar, con sus números (las que no tienen tarjeta propia van acá)
    const CAMPS=Array.isArray(U.camps)?U.camps:null, nn=t=>String(t||'').toLowerCase().replace(/\s+/g,' ').trim();
    const DEST=((D&&D.campanas)||[]).filter(k=>{ const x=k.metricas||{}; return x.tipo==='destacada'&&x.estado==='activa'&&k.codigo!=='spam-seguidores'; });
    const dNom=new Set(DEST.map(k=>nn((k.metricas||{}).nombre||k.nombre)));
    if(CAMPS){ const cub=new Set(CAMPS.filter(c=>c.clave).map(c=>nn(c.nombre))); for(let i=DEST.length-1;i>=0;i--) if(cub.has(nn((DEST[i].metricas||{}).nombre||DEST[i].nombre))) DEST.splice(i,1); }   // 08/12: la de seguidores/mensajes ya tiene su tarjeta
    const MON=c=>c&&c.moneda?(c.moneda==='USD'?'USD ':c.moneda==='EUR'?'€ ':'$ '):((ESX()?XP():'$ '));
    const $c=(c,v,d)=>v==null?'—':MON(c)+nf(v,d!=null?d:(MON(c)!=='$ '?(v<100?2:0):0));
    const ICR={ventas:'bolsa',conversaciones:'chat',registros:'lista',contactos:'chat','visitas a la web':'web',clics:'web','visitas al perfil':'camara',interacciones:'megafono',reproducciones:'musica'};
    const sing=r=>({ventas:'venta',conversaciones:'conversación',registros:'registro',contactos:'contacto','visitas a la web':'visita',clics:'clic','visitas al perfil':'visita al perfil',interacciones:'interacción',reproducciones:'reproducción','personas alcanzadas':'persona alcanzada'}[r]||r);
    if(CAMPS){
      // la tarjeta de seguidores dice de qué campaña sale
      const sg=CAMPS.filter(c=>c.clave==='ig'); if(sg.length===1&&C[0]&&C[0].ic==='camara'&&!C[0].sin) C[0].sub=sg[0].nombre+(sg[0].estado==='activa'?'':' · pausada');
      CAMPS.filter(c=>!c.clave&&!dNom.has(nn(c.nombre))).forEach(c=>C.push({t:c.nombre,ic:ICR[c.resultado]||'megafono',estado:c.estado,sub:c.cuenta||'',
        big:[c.resultados,c.resultado],
        m:[[$c(c,c.costo,MON(c)!=='$ '?2:0),'por '+sing(c.resultado)],[$c(c,c.inversion),'invertido'],
           c.roas!=null?[nf(c.roas,2)+'x','retorno de lo invertido']:[nf(c.alcance),'personas alcanzadas']]}));
    }
    DEST.forEach(k=>{ const x=k.metricas||{}, S=x.ventas==null&&x.sem?x.sem:x, RES=String(x.resultado||'resultados');
      C.push(x.ventas!=null?{t:x.nombre||k.nombre||'Campaña',ic:'bolsa',big:[Number(x.ventas),'ventas'],m:[[$(x.costo_venta),'por venta'],[$(x.inversion),'invertido'],[x.roas!=null?nf(x.roas,2)+'x':'—','retorno']]}
        :{t:x.nombre||k.nombre||'Campaña',ic:'megafono',big:[Number(S.visitas),RES],m:[[$(S.costo_visita,ESX()?2:0),'por '+RES.replace(/s(\s|$)/,'$1')],[$(S.inversion),'invertido']]}); });
    // 08/12 (Agus): nada de "Otras redes": una tarjeta por plataforma (Spotify, YouTube, Facebook), solo las que tiene cada artista
    { const spk=N('sp_oyentes_perfil')!=null?'sp_oyentes_perfil':'sp_oyentes', sp=N(spk);
      if(sp!=null){ const m=[]; if(N('sp_followers')!=null) m.push([nf(N('sp_followers')),'seguidores en Spotify','sp_followers']); if(N('sp_streams')!=null) m.push([nf(N('sp_streams')),'reproducciones','sp_streams']);
        C.push({t:'Spotify',ic:'musica',otras:1,big:[sp,'oyentes mensuales',spk],m}); }
      const ytv=N('yt_views'), yts=N('yt_subs_nuevos');
      if(ytv!=null||yts!=null){ const m=[]; if(ytv!=null&&yts!=null) m.push([nf(yts),'suscriptores nuevos','yt_subs_nuevos']); if(N('yt_subs')!=null) m.push([nf(N('yt_subs')),'suscriptores en total','yt_subs']);
        C.push({t:'YouTube',ic:'play',otras:1,big:ytv!=null?[ytv,'vistas','yt_views']:[yts,'suscriptores nuevos','yt_subs_nuevos'],m}); }
      if(N('fb_nuevos')!=null) C.push({t:'Facebook',ic:'gente',otras:1,big:[N('fb_nuevos'),'seguidores nuevos','fb_nuevos'],m:[]}); }
    const tarjeta=c=>`<div class="c5"><div class="h"><span class="tile" data-ic="${c.ic}">${I(c.ic)}</span><b>${esc(c.t)}${c.sub?`<small style="display:block;font-weight:400;opacity:.65;font-size:12px;margin-top:2px">${esc(c.sub)}</small>`:''}</b>${c.sin||c.otras?'':(c.estado==='pausada'?'<span class="vivo" style="opacity:.6">Pausada</span>':'<span class="vivo"><i></i>Activa</span>')}</div>
      ${c.big?`<div class="n"><span class="v">${c.big[0]==null?'—':nf(c.big[0])}</span><span class="l">${esc(c.big[1])}</span>${c.big[2]?dlt(c.big[2]):''}</div>`:''}
      ${c.m.length?`<div class="m">${c.m.map(x=>`<div><b>${x[0]}</b><small>${esc(x[1])}</small>${x[2]?dlt(x[2],x[3]):''}</div>`).join('')}</div>`:''}
      ${c.sin?`<p class="sin">${esc(c.sin)}</p>`:''}</div>`;
    const inv=CAMPS&&CAMPS.length?CAMPS.filter(c=>!c.moneda||MON(c)===((ESX()?XP():'$ '))).reduce((s,c)=>s+(Number(c.inversion)||0),0)
      :['ig_inversion','msj_inversion','vta_inversion','tk_inversion','frm_inversion'].reduce((s,k)=>s+(N(k)||0),0);
    // 14/12/2026 (Agus): ventas generales de la semana = lo que el cliente cargó por campaña (msj_conversiones / msj_ingreso),
    //   con el costo por venta y el ROAS sobre TODA la inversión del período (todas las campañas), no solo la de mensajes.
    { const V=ventasSem(); if(V) C.unshift({t:'Ventas de la semana',ic:'bolsa',sub:'Todas las campañas juntas',big:[V.vv,V.vv===1?'venta':'ventas','msj_conversiones'],
        m:[[V.f(V.costo,2),'costo por venta'],[V.f(V.inv,2),'invertido en total'],[V.f(V.ing,2),'facturado'],[nf(V.roas,2)+'x','retorno (ROAS)']]}); }
    // ---- web aparte (ej. Instructorado): lo esencial en el reporte
    const webs=(USOD||[]).map(V=>{ const C2=V.conv||{}; return `<div class="c5"><div class="h"><span class="tile c">${I('web')}</span><b>${esc(V.titulo||V.web)}</b><span class="vivo"><i></i>Página</span></div>
      <div class="n"><span class="v">${nf(V.semana)}</span><span class="l">visitas en 7 días</span>${V.semana_ant?`<span class="d5 ${V.semana>=V.semana_ant?'':'mal'}">${V.semana>=V.semana_ant?'+':''}${Math.round((V.semana-V.semana_ant)*100/V.semana_ant)}%</span>`:''}</div>
      <div class="m"><div><b>${nf(C2.InitiateCheckout||0)}</b><small>inscripciones iniciadas</small></div><div><b>${nf(C2.Purchase||0)}</b><small>inscripciones confirmadas</small></div><div><b>${nf((V.clics||{}).wa||0)}</b><small>consultas por WhatsApp</small></div></div>
      <button class="lk5" data-subm="datos">Ver detalle y mapa de calor ${I('chev')}</button></div>`; }).join('');
    const hall=M.inf&&(M.inf.hallazgos||[])[0], ht=hall?(typeof hall==='object'?hall.t:hall):'', acc=tj&&tj.acciones&&tj.acciones[0];
    const paises=R.slice().reverse().map(r=>r.metricas.ig_paises).find(x=>x&&x.length), ciudades=R.slice().reverse().map(r=>r.metricas.ig_ciudades||r.metricas.ig_ciudades_camp).find(x=>x&&x.length);
    const lista=L=>{ const m=Math.max(...L.map(z=>Number(z.seguidores)||0))||1; return L.slice(0,10).map(z=>`<div class="row"><span class="tx"><b>${esc(PA[z.nombre]||z.nombre)}</b><span class="pb"><i style="width:${Math.max(3,Math.round((Number(z.seguidores)||0)*100/m))}%"></i></span></span><span class="costo"><b>${nf(z.seguidores)}</b></span></div>`).join(''); };
    const donde=paises||ciudades?`<details class="dsp5"><summary>${I('gente')}<span>Dónde están tus seguidores</span>${I('chev')}</summary><div class="box">${paises?`<div class="sub2" style="margin:12px 14px 4px">Países</div>${lista(paises)}`:''}${ciudades?`<div class="sub2" style="margin:12px 14px 4px">Ciudades</div>${lista(ciudades)}`:''}</div></details>`:'';
    // 17/12: impacto en la zona foco (ej. Punta del Este) y perfil de quien hace clic
    const zr=R.slice().reverse().find(r=>r.metricas.zona_foco||r.metricas.perfil_publico), ZF=zr&&zr.metricas.zona_foco, PP=(zr&&zr.metricas.perfil_publico)||[];
    const zonaP=(ZF?`<div class="tt"><h2>Impacto en ${esc(ZF.nombre)}</h2></div><div class="box"><div class="row"><span class="tile c">${I('gente')}</span><span class="tx"><b>${nf(ZF.alcance)} personas vieron tus anuncios · ${nf(ZF.clics)} hicieron clic</b><small>${nf(ZF.pct_clics,1)}% de los clics y ${nf(ZF.pct_inversion,1)}% de lo invertido (${$(ZF.inversion)})</small></span></div>${(ZF.campanas||[]).map(z=>`<div class="row"><span class="tx"><b>${esc(z.nombre)}</b><small>${nf(z.alcance)} personas · ${nf(z.clics)} clics · ${$(z.inversion)}</small></span></div>`).join('')}</div>`:'')
      +(PP.length?`<div class="tt"><h2>Quién hace clic</h2></div><div class="box">${PP.map(z=>`<div class="row"><span class="tx"><b>${esc(z.nombre)}</b><small>${nf(z.clics)} clics</small></span><span class="costo"><b>${nf(z.pct,1)}%</b></span></div>`).join('')}</div>`:'');
    let rep='';
    if(SUBM==='reporte'){
      rep=`<div class="tt" style="margin-top:4px"><h2>Lo que está corriendo</h2>${per?`<span class="pill">${I('cal')}${per}</span>`:''}</div>
        ${C.length?C.map(tarjeta).join(''):`<div class="box"><div class="vacio">Tu primer reporte se arma con la próxima medición.</div></div>`}
        ${inv>0?`<div class="inv5"><span>Invertido en el período</span><b>${$(inv)}</b></div>`:''}
        ${convSteam()}
        ${msjWeb()}
        ${webs}
        ${ht?`<div class="tt"><h2>Qué explica el cambio</h2></div><div class="box exp"><span class="tile" style="margin-top:0">${I('foco')}</span><p>${escB(ht)}</p></div>`:''}
        ${acc?`<div class="hacer" style="margin-top:16px"><div class="kk">${I('lista')}Qué hacer ${tj.cadencia&&tj.cadencia>8?'ahora':'esta semana'}</div><h3>${esc(acc.titulo)}</h3><button class="bt n" data-agendar="${esc(acc.titulo)}">${I('cal')}Agendar esta prueba</button></div>`:''}
        ${donde}
        ${zonaP}
        <div class="pieR"><button class="lk" id="v4an">Ver análisis completo ${I('flecha')}</button><a class="bt" href="${W}/tarjeta?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" download="reporte.jpg" target="_blank" style="height:46px">${I('bajar')}Descargar</a></div>`;
    } else {
      // ---- evolución: una gráfica por campaña (la cantidad en barras y, abajo, lo que costó cada una)
      const ult=R.slice(-8);
      const evo=(t,k,kc,lab,labc)=>{ const S=ult.map(r=>r.metricas[k]==null?null:Number(r.metricas[k])); if(S.filter(x=>x!=null).length<2) return '';
        const mx=Math.max(...S.filter(x=>x!=null),1);
        return `<div class="box e5"><div class="h5"><b>${esc(t)}</b><small>${esc(lab)} por semana${kc?' · abajo, '+esc(labc)+' en '+(ESX()?XP().trim():'pesos'):''}</small></div>
          <div class="bars5">${ult.map((r,i)=>{ const v=S[i], c=kc&&r.metricas[kc]!=null?Number(r.metricas[kc]):null;
            return `<div class="${i===ult.length-1?'ul':''}"><span class="v">${v==null?'':nf(v)}</span><i style="height:${v==null?0:Math.max(6,Math.round(v*100/mx))}%"></i><span class="f">${fCorta(r.hasta)}</span>${kc?`<span class="c">${c==null?'—':nf(c,ESX()?2:0)}</span>`:''}</div>`; }).join('')}</div></div>`; };
      const E=[seg?evo('Seguidores en Instagram','ig_followers_nuevos','ig_costo_follower','Seguidores nuevos','el costo por seguidor'):evo('Instagram','ig_followers_nuevos',null,'Seguidores nuevos'),
        evo('Mensajes','msj_mensajes','msj_costo_mensaje','Conversaciones','el costo por conversación'),
        evo('Ventas','vta_ventas','vta_costo_venta','Ventas','el costo por venta'),
        evo('Entradas','tk_tickets','tk_costo_ticket','Entradas vendidas','el costo por entrada'),
        evo('Tráfico a la web','frm_visitas','frm_costo_visita','Visitas','el costo por visita'),
        evo('Total de seguidores','ig_followers_total',null,'Seguidores en Instagram al cierre')].join('')
        + (CAMPS||[]).filter(c=>!c.clave&&!dNom.has(nn(c.nombre))).map(c=>{ const S=ult.map(r=>{ const z=(r.metricas.camps||[]).find(y=>nn(y.nombre)===nn(c.nombre)); return z?z:null; });
          if(S.filter(Boolean).length<2) return '';
          const mx=Math.max(...S.map(z=>z?Number(z.resultados)||0:0),1);
          return `<div class="box e5"><div class="h5"><b>${esc(c.nombre)}</b><small>${esc(cap(c.resultado))} por semana · abajo, el costo por ${esc(sing(c.resultado))}</small></div>
            <div class="bars5">${ult.map((r,i)=>{ const z=S[i], v=z?Number(z.resultados):null;
              return `<div class="${i===ult.length-1?'ul':''}"><span class="v">${v==null?'':nf(v)}</span><i style="height:${v==null?0:Math.max(6,Math.round(v*100/mx))}%"></i><span class="f">${fCorta(r.hasta)}</span><span class="c">${z&&z.costo!=null?nf(z.costo,MON(z)!=='$ '?2:0):'—'}</span></div>`; }).join('')}</div></div>`; }).join('');
      const CJ=(CTA&&CTA.conjuntos)||[];
      rep=`<div class="tt" style="margin-top:4px"><h2>Cómo vienen, semana a semana</h2>${per?`<span class="pill">${I('cal')}${per}</span>`:''}</div>
        ${E||`<div class="box"><div class="vacio">Las gráficas aparecen cuando haya al menos dos reportes.</div></div>`}
        ${bloqueDetalle()}
        ${CJ.length?`<div class="tt"><h2>Públicos de los anuncios</h2></div>
          <div class="box">${CJ.map(z=>`<div class="row"><span class="tile ${z.resultado==='ventas'?'':'c'}">${I(z.resultado==='ventas'?'bolsa':'gente')}</span><span class="tx"><b>${esc(z.nombre)}</b><small>${nf(z.resultados)} ${esc(z.resultado||'resultados')} · ${plata(z.diaria)} por día</small></span><span class="costo"><b>${z.costo!=null?plata(z.costo):'—'}</b><small>${esc(z.por||'')}</small></span></div>`).join('')}</div>`:''}`;
    }
    return `<h1>Métricas</h1><div class="seg"><button data-subm="reporte" class="${SUBM==='reporte'?'on':''}">Reporte</button><button data-subm="datos" class="${SUBM==='datos'?'on':''}">Métricas completas</button></div>${rep}`;
  }

  // 17/11: estado de la cuenta publicitaria en Inicio (clave para Agus): activa, campañas, inversión diaria, saldo y cuándo se cobra
  function bloqueCuenta(){ if(!CTA||!CTA.hay) return ''; const P5c=P5.includes(slug)||slug==='sin-fronteras-duo-2';
    const DS=['dom','lun','mar','mié','jue','vie','sáb'], fch=f=>{ const x=new Date(String(f).slice(0,10)+'T12:00:00'); return DS[x.getDay()]+' '+x.getDate()+' '+MES[x.getMonth()]; };
    const una=(c,titulo)=>{ const P=c.pago||{}, us=P.moneda==='USD'||P.moneda==='EUR', pl=v=>v==null?'—':us?(P.moneda==='EUR'?'€ ':'USD ')+nf(v,2):'$ '+nf(v,0), met=String(P.metodo||'').replace(/\s*\*+\s*/,' ••'), px=P.proximo, N=(c.nombres||[]).filter(Boolean);
      const est=c.activa?'Activa':cap(c.estado||'');
      const como=P.prepago?'Cuenta prepaga: se descuenta de los fondos cargados.':P.diario?`Se cobra todos los días${met?' a la '+esc(met):''}${P.umbral!=null?`, o antes si el saldo llega a ${pl(P.umbral)}`:''}.`
        :`Se cobra sola${met?' a la '+esc(met):''} cuando el saldo llega ${P.umbral!=null?'a '+pl(P.umbral):'al límite que fija Meta'}${P.fecha_ciclo?` o el ${fch(P.fecha_ciclo)}, lo que pase primero`:''}.`;
      return `<div class="box cta4"><div class="c1"><span class="tile ${c.activa?'':'r'}">${I('megafono')}</span><span class="tx"><b>${esc(titulo)}</b><small>${nf(c.campanas||0)} ${c.campanas===1?'campaña corriendo':'campañas corriendo'}</small></span><span class="estado ${c.activa?'':'mal'}"><i class="led"></i>${esc(est)}</span></div>
        ${N.length?`<div class="cn">${N.map(z=>`<span>${esc(z)}</span>`).join('')}</div>`:''}
        ${P5c&&!P.prepago?'':`<div class="dgrid c2">${P.inversion_diaria!=null?`<div class="dt"><b>${pl(P.inversion_diaria)}</b><small>Inversión por día</small></div>`:''}
          ${px&&!P.prepago?`<div class="dt hi"><b>${fch(px.fecha)}</b><small>Próximo cobro · ${pl(px.monto)}${px.aprox?' aprox.':''}</small></div>`:P.saldo!=null&&!P5c?`<div class="dt"><b>${pl(P.saldo)}</b><small>Saldo a pagar</small></div>`:''}</div>`}
        ${P5c&&!P.prepago?`<div class="dgrid c2"><div class="dt hi"><b>${pl(P.saldo)}</b><small>Debés hoy</small></div><div class="dt"><b>${P.inversion_diaria!=null?pl(P.inversion_diaria*7):P.promedio_diario!=null?pl(P.promedio_diario*7):'—'}</b><small>Próxima semana${P.inversion_diaria==null&&P.promedio_diario!=null?' (aprox.)':''}</small></div></div>`:''}
        ${P.saldo!=null||P.umbral!=null?`<p class="como">${P5c&&P.inversion_diaria!=null?`Invertís ${pl(P.inversion_diaria)} por día. `:''}${P.saldo!=null&&px?`Hoy el saldo es de ${pl(P.saldo)}. `:''}${como}</p>`:''}
        ${c.act?`<a class="lk" style="margin:2px 16px 16px" href="https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${encodeURIComponent(c.act)}" target="_blank" rel="noopener">Abrir en Meta ${I('ext')}</a>`:''}</div>`; };
    const L=(CTA.cuentas||[]).length>1?CTA.cuentas:[CTA];
    // 17/12 (Agus): botón de pausar campañas (solo perfiles habilitados en la VM). Solo pausa; prender, solo lo que se pausó desde acá.
    const PZ=CTA.pausa, NP=PZ&&PZ.pausadas?PZ.pausadas:[];
    const pz=!PZ||!PZ.habilitada?'':NP.length?`<div class="box" style="margin-top:12px;padding:16px"><b style="font-size:17px;color:var(--navy,#1A2456)">Tus campañas están en pausa</b><p class="como" style="margin:6px 0 12px;padding:0">Las pausaste desde la app${PZ.desde?' el '+esc(String(PZ.desde).slice(8,10)+'/'+String(PZ.desde).slice(5,7)):''}: ${NP.map(x=>esc(x.nombre)).join(', ')}. No se está invirtiendo.</p><button class="bt n" id="v4prender" style="width:100%;justify-content:center">Volver a prender</button></div>`
      :(CTA.campanas>0?`<button class="bt" id="v4pausar" style="width:100%;justify-content:center;margin-top:12px">Pausar campañas</button>`:'');
    return `<div class="tt"><h2>${L.length>1?'Tus cuentas publicitarias':'Cuenta publicitaria'}</h2></div>${L.map((c,i)=>una(c,L.length>1?(c.nombre||'Cuenta '+(i+1)):'Anuncios en Meta')).join('<div style="height:12px"></div>')}${pz}`; }
  function pausaHoja(accion){ const P=accion==='pausar', N=P?((CTA&&CTA.nombres)||[]):(((CTA&&CTA.pausa)||{}).pausadas||[]).map(x=>x.nombre);
    hoja(P?'Pausar campañas':'Volver a prender',`<p style="font-size:16px;line-height:24px;color:#4B4958;margin:0 0 14px">${P?`Se pausan todas tus campañas activas${N.length?' ('+N.map(esc).join(', ')+')':''} y dejás de invertir desde ahora. Podés volver a prenderlas cuando quieras desde acá. Al volver, pueden tardar unos días en rendir como antes.`:`Se vuelven a prender las campañas que pausaste${N.length?' ('+N.map(esc).join(', ')+')':''} y se retoma la inversión de siempre.`}</p><button class="bt n" id="v4pzok" style="width:100%;justify-content:center">${P?'Sí, pausar':'Sí, prender'}</button><p id="v4pzer" style="color:var(--vino);font-size:14px;margin:10px 0 0"></p>`,(h,c)=>{
      const ok=h.querySelector('#v4pzok'); ok.onclick=async()=>{ ok.disabled=true; ok.textContent='Un momento…'; let j=null;
        try{ j=await fetch(W+'/pausa',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:slug,k:tok,accion})}).then(x=>x.json()); }catch(e){}
        if(j&&j.ok){ try{ const n=await fetch(W+'/cuenta?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok)).then(x=>x.json()); if(n&&n.hay) CTA=n; else if(CTA) CTA.pausa=j.pausa; }catch(e){ if(CTA) CTA.pausa=j.pausa; } c(); pintar(); }
        else { ok.disabled=false; ok.textContent=P?'Sí, pausar':'Sí, prender'; h.querySelector('#v4pzer').textContent=(j&&j.error)||'No se pudo. Probá de nuevo en un rato.'; } }; }); }
  /* 18/11 (Agus): campañas corriendo en Inicio, con su detalle por público y gráficas. Salen de sub_campanas (tipo 'destacada'), que actualiza destacada.py en la VM. */
  /* 18/11 (Agus, Hernán): comparación de costo por seguidor entre dos campañas (sub_campanas tipo 'cruce', lo arma cruce_seguidores.py).
     Meta no da seguidores por campaña: los seguidores nuevos de cada día se reparten según las visitas al perfil que trajo cada una. */
  /* 18/11 (Agus, Spam Studios): wishlists de Steam por país de la semana, cuáles vienen de países con campaña y el costo por wishlist (total y por país). */
  function bloqueWishlist(){   /* 18/11: flechas para ver semanas anteriores + evolución total y por país */
    const R=((D&&D.reportes)||[]).filter(r=>r.metricas&&r.metricas.stm_wishlist!=null).sort((a,b)=>a.hasta<b.hasta?-1:1); if(!R.length) return '';
    const n=R.length; if(WL_I==null||WL_I>n-1) WL_I=n-1; if(WL_I<0) WL_I=0; const ix=WL_I;
    const U=R[ix], m=U.metricas, P=(m.stm_wl_paises||[]).slice().sort((a,b)=>b.wishlists-a.wishlists), fdm=x=>x?String(x).slice(8,10)+'/'+String(x).slice(5,7):'';
    const en=(D.cliente||{}).moneda==='USD', pl=v=>v==null?'—':(en?'USD '+nf(v,2):'$ '+nf(v,0));
    const PN={MX:'México',US:'EE. UU.',IN:'India'};
    const cp=(m.stm_wl_campana||{}).paises||P.filter(x=>x.inversion).map(x=>x.pais), enC=x=>cp.includes(x.pais);
    const wc=P.filter(enC).reduce((a,x)=>a+x.wishlists,0), wo=P.filter(x=>!enC(x)).reduce((a,x)=>a+x.wishlists,0), inv=Number(m.stm_inversion||0)||null;
    const ant=ix>0?Number(R[ix-1].metricas.stm_wishlist):null, dif=ant!=null?Number(m.stm_wishlist)-ant:null;
    const tiles=P.length?[[nf(m.stm_wishlist),'Wishlists de la semana',1],[pl(m.stm_costo_wishlist),'Costo por wishlist (total)',1],[nf(wc),'De países con campaña'],[nf(wo),'De otros países'],[pl(inv&&wc?inv/wc:null),'Costo por wishlist de países con campaña'],[pl(inv),'Invertido en la campaña']]
      :[[nf(m.stm_wishlist),'Wishlists de la semana',1],[pl(m.stm_costo_wishlist),'Costo por wishlist (total)',1],[pl(inv),'Invertido en la campaña'],[dif==null?'—':(dif>0?'+':'')+nf(dif),'Contra la semana anterior']];
    const fila=x=>`<div class="row" style="align-items:flex-start"><span class="tx"><b>${esc(x.nombre)}</b>${enC(x)?'<span class="estado" style="margin-left:8px;padding:2px 8px;font-size:12px">Campaña</span>':''}
        <small>${enC(x)?(x.inversion?`${pl(x.inversion)} invertidos`:'Con campaña'):'Sin campaña en este país'}</small></span>
        <span class="costo"><b>${nf(x.wishlists)}</b><small>${x.wishlists===1?'wishlist':'wishlists'}${x.costo!=null?'<br>'+pl(x.costo)+' c/u':''}</small></span></div>`;
    // gráfica de línea: una serie, punto de la semana elegida resaltado
    const linea=(vals,col,fmt,sel,W=320,H=160)=>{ const PX=24,PT=24,PB=26, ok=vals.map((v,i)=>[i,v]).filter(z=>z[1]!=null); if(ok.length<2) return '';
      const v=ok.map(z=>z[1]), mx=Math.max(...v,1), X=i=>PX+i*(W-PX*2)/Math.max(1,vals.length-1), Y=x=>PT+(1-x/mx)*(H-PT-PB), paso=Math.ceil(vals.length/6);
      const d=ok.map((z,k)=>(k?'L':'M')+X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)).join(' ');
      const area=d+` L${X(ok[ok.length-1][0]).toFixed(1)} ${H-PB} L${X(ok[0][0]).toFixed(1)} ${H-PB} Z`;
      return `<svg viewBox="0 0 ${W} ${H}" class="gsv" role="img"><line x1="${PX}" x2="${W-PX}" y1="${H-PB}" y2="${H-PB}" stroke="#E4DED3"/><path d="${area}" fill="${col}" opacity=".10"/><path d="${d}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>
        ${ok.map(z=>{ const s=z[0]===sel, lab=s||z[0]===vals.length-1||z[0]%paso===0; return `<circle cx="${X(z[0]).toFixed(1)}" cy="${Y(z[1]).toFixed(1)}" r="${s?5:3}" fill="${s?'var(--vino)':col}"/>${lab?`<text x="${X(z[0]).toFixed(1)}" y="${(Y(z[1])-9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${s?'#7A1F3A':col}" paint-order="stroke" stroke="#FDFBF8" stroke-width="4" stroke-linejoin="round">${fmt(z[1])}</text>`:''}`; }).join('')}
        ${vals.map((x,i)=>(i%paso===0||i===vals.length-1||i===sel)?`<text x="${X(i).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="10" fill="${i===sel?'#7A1F3A':'#8C8896'}" font-weight="${i===sel?700:400}">${fdm(R[i].hasta)}</text>`:'').join('')}</svg>`; };
    const tot=R.map(r=>Number(r.metricas.stm_wishlist)), cos=R.map(r=>r.metricas.stm_costo_wishlist!=null?Number(r.metricas.stm_costo_wishlist):null);
    // por país: semanas con detalle
    const CON=R.map((r,i)=>[i,r.metricas.stm_wl_paises||[]]).filter(z=>z[1].length), PS={};
    CON.forEach(([i,L])=>L.forEach(x=>{ (PS[x.pais]=PS[x.pais]||{nombre:x.nombre||PN[x.pais]||x.pais,v:{}}).v[i]=x.wishlists; }));
    const paises=Object.entries(PS).map(([k,o])=>({k,nombre:o.nombre,v:o.v,t:Object.values(o.v).reduce((a,b)=>a+b,0)})).sort((a,b)=>b.t-a.t);
    const spark=o=>{ const xs=CON.map(z=>o.v[z[0]]||0), W=120,H=34, mx=Math.max(1,...xs); if(xs.length<2) return '';
      const X=i=>4+i*(W-8)/(xs.length-1), Y=v=>H-4-(v/mx)*(H-10); return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="flex:none"><path d="${xs.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="#87863A" stroke-width="2" stroke-linejoin="round"/><circle cx="${X(xs.length-1).toFixed(1)}" cy="${Y(xs[xs.length-1]).toFixed(1)}" r="3" fill="#7A1F3A"/></svg>`; };
    const filaP=o=>`<div class="row" style="align-items:center"><span class="tx"><b>${esc(o.nombre)}</b>${cp.includes(o.k)?'<span class="estado" style="margin-left:8px;padding:2px 8px;font-size:12px">Campaña</span>':''}<small>${CON.length>1?CON.map(z=>nf(o.v[z[0]]||0)).join(' · '):''}</small></span>${spark(o)}<span class="costo"><b>${nf(o.t)}</b><small>en ${CON.length} ${CON.length===1?'semana':'semanas'}</small></span></div>`;
    const evo=`<details open><summary>Evolución ${I('chev')}</summary>
        <p class="gt">Wishlists por semana · total</p>${linea(tot,'#1E2350',v=>nf(v),ix)}
        <p class="gt" style="margin-top:14px">Costo por wishlist por semana</p>${linea(cos,'#87863A',v=>en?'USD '+nf(v,0):'$'+nf(v/1000,1)+'k',ix)}
        <p class="gt" style="margin-top:14px">País por país</p>
        ${paises.length?`<div class="pub" style="margin-top:0">${paises.map(filaP).join('')}</div><p class="gn">${CON.length>1?'Wishlists de cada semana con detalle por país, de la más vieja a la más nueva.':'Steam empezó a mandar el detalle por país la semana del '+fdm(R[CON[0][0]].desde)+'; cada semana nueva suma un punto a la línea de cada país.'}</p>`:'<p class="gn">Todavía no hay detalle por país.</p>'}</details>`;
    const nav=`<span style="display:flex;align-items:center;gap:6px"><button class="bt" data-wl="-1" aria-label="Semana anterior" ${ix===0?'disabled style="opacity:.35;height:38px;width:38px;padding:0"':'style="height:38px;width:38px;padding:0"'}>${I('atras')}</button><span class="pill">${I('cal')}${fdm(m.stm_periodo_desde||U.desde)} – ${fdm(m.stm_periodo_hasta||U.hasta)}</span><button class="bt" data-wl="1" aria-label="Semana siguiente" ${ix===n-1?'disabled style="opacity:.35;height:38px;width:38px;padding:0"':'style="height:38px;width:38px;padding:0"'}>${I('chev')}</button></span>`;
    return `<div class="tt" style="flex-wrap:wrap;gap:10px"><h2>Wishlists en Steam</h2>${nav}</div>
      <div class="box cmp4"><div class="dgrid c2" style="padding-top:16px">${tiles.map(([v,l,hi])=>`<div class="dt ${hi?'hi':''}"><b>${v}</b><small>${esc(l)}</small></div>`).join('')}</div>
        ${P.length?`<div class="pub"><div class="sub2">Por país</div>${P.map(fila).join('')}</div>`:`<div class="pie4" style="margin-top:12px">Esa semana no hay detalle por país.</div>`}
        ${evo}
        <div class="pie4">Wishlists según Steam${m.stm_wishlist_bajas?` (${nf(m.stm_wishlist_bajas)} ${m.stm_wishlist_bajas===1?'baja':'bajas'} en la semana)`:''}. El costo total es toda la inversión de la semana dividida todas las wishlists; el de cada país, lo invertido en ese país dividido sus wishlists.${cp.length?' Campaña activa en '+cp.map(c=>PN[c]||c).join(', ')+'.':''}</div></div>`; }
  /* 08/12 (Agus, Semilla): ventas reales de la página propia (auditorías y planes) cruzadas con lo que Meta le atribuye a la campaña de venta. Lo arma ventas_semilla.py en la VM. */
  function bloqueVentasSemilla(){
    const k=((D&&D.campanas)||[]).find(z=>(z.metricas||{}).tipo==='ventas_semilla'); if(!k) return '';
    const M=k.metricas, MS=M.meses||[], V=(M.ventas||[]).slice().reverse(), CJ=M.conjuntos||[], O=M.otras_meta||[];
    const fdm=x=>x?String(x).slice(8,10)+'/'+String(x).slice(5,7):'', us=v=>v==null?'—':'USD '+nf(v,v<100?2:0), pl=(v,mo)=>mo==='USD'?'USD '+nf(v,0):'$ '+nf(v,0);
    const mes=m=>{ const nom=cap(MES[Number(m.mes.slice(5,7))-1]||m.mes), fac=[m.ars?'$ '+nf(m.ars,0):'',m.usd?'USD '+nf(m.usd,0):''].filter(Boolean).join(' + ')||'—';
      return `<div class="pub" style="margin-top:0"><div class="sub2">${esc(nom)}</div><div class="dgrid c2">
        <div class="dt hi"><b>${nf(m.ventas)}</b><small>${m.ventas===1?'Venta cobrada':'Ventas cobradas'}</small></div>
        <div class="dt hi"><b>${fac}</b><small>Facturado</small></div>
        <div class="dt"><b>${us(m.gasto)}</b><small>Invertido en la campaña</small></div>
        <div class="dt"><b>${us(m.costo_venta)}</b><small>Costo por venta (todas)</small></div>
        <div class="dt"><b>${nf(m.atribuidas)}</b><small>Ventas que Meta le atribuye a los anuncios</small></div>
        <div class="dt"><b>${m.roas!=null?nf(m.roas,2)+'x':'—'}</b><small>Retorno: facturado ÷ invertido</small></div></div></div>`; };
    const fila=v=>`<div class="row" style="align-items:flex-start"><span class="tx"><b>${esc(v.producto)}${v.nombre?' · '+esc(v.nombre):''}</b>
        <small>${fdm(v.f)} · ${esc(v.medio)}</small>
        <small>${v.atribuida?'Meta la atribuye a: '+esc(v.conjunto||'la campaña'):(v.tipo==='plan'?'Meta no la registró como compra (corregido el 08/12)':(v.con_clic?'Vino de un clic en un anuncio, pero Meta no la atribuyó':'Sin rastro de anuncio: orgánica o link directo'))}</small></span>
        <span class="costo"><b>${pl(v.monto,v.moneda)}</b>${v.atribuida?'<small><span class="estado" style="padding:2px 8px;font-size:12px">Anuncios</span></small>':''}</span></div>`;
    const cj=c=>`<div class="row"><span class="tx"><b>${esc(c.nombre)}</b><small>${c.activo?'Activo':'Pausado'} · ${us(c.gasto)} invertidos · ${nf(c.checkouts)} ${c.checkouts===1?'inicio de pago':'inicios de pago'}</small></span><span class="costo"><b>${nf(c.compras)}</b><small>${c.compras===1?'venta':'ventas'}</small></span></div>`;
    return `<div class="tt"><h2>Ventas</h2></div><div class="box cmp4"><div class="c1"><span class="tile">${I('bolsa')}</span><span class="tx"><b>Ventas de Semilla</b><small>Auditorías y planes cobrados · campaña ${esc(M.campana||'')}</small></span><span class="estado ${M.estado==='activa'?'':'mal'}"><i class="led"></i>${M.estado==='activa'?'Activa':'Pausada'}</span></div>
      ${MS.slice().reverse().map(mes).join('')}
      <div class="pub"><div class="sub2">Venta por venta</div>${V.length?V.map(fila).join(''):'<div class="vacio">Todavía no hay ventas.</div>'}</div>
      ${O.length?`<p class="gn" style="padding:0 16px">Meta cuenta además ${O.length===1?'una compra':nf(O.length)+' compras'} (${O.map(o=>fdm(o.f)).join(', ')}) que no ${O.length===1?'está':'están'} entre las ventas de la página propia: ${O.length===1?'sería':'serían'} de Tiendup.</p>`:''}
      ${CJ.length?`<details><summary>Qué público vende ${I('chev')}</summary><div class="pub" style="margin-top:0">${CJ.map(cj).join('')}</div></details>`:''}
      <div class="pie4">Ventas cobradas por Mercado Pago y PayPal en semillaredes.com, desde el ${fdm(M.desde)}. No incluye Tiendup.${M.fx?' Pesos pasados a dólares al oficial ($ '+nf(M.fx,0)+').':''}${M.actualizado_txt?' Actualizado el '+esc(M.actualizado_txt)+' hs.':''}</div></div>`; }
  /* 08/12 (Agus, Semilla): gente para escribirle por WhatsApp: reservó la Auditoría y no pagó, o dejó el WhatsApp y no eligió horario. Datos en vivo (rpc semilla_pendientes). */
  let PEN=null;
  function bloquePendientesSemilla(){
    if(slug!=='semilla-redes') return '';
    if(PEN===null){ PEN={cargando:1}; rpc('semilla_pendientes',{p_slug:slug,p_k:tok}).then(d=>{ PEN=d&&d.ok?d:{pendientes:[]}; if(TAB==='inicio') pintar(); }).catch(()=>{ PEN={pendientes:[]}; }); return ''; }
    const L=PEN.pendientes||[]; if(!L.length) return '';
    const fdm=x=>{ const d=new Date(x); return isNaN(d)?'':String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0'); };
    const nom=x=>String(x.nombre||'').trim().split(/\s+/)[0].replace(/^(.)(.*)$/,(m,a,b)=>a.toUpperCase()+b.toLowerCase());
    const msg=x=>x.tipo==='reserva'?`Hola ${nom(x)}, soy Agus de Semilla Redes. Vi que reservaste un horario para la Auditoría y no llegó a completarse el pago. ¿Te ayudo con algo o te guardo otro horario?`
      :`Hola ${nom(x)}, soy Agus de Semilla Redes. Vi que estuviste por reservar una Auditoría y no llegaste a elegir horario. ¿Te ayudo con algo?`;
    const recPEN=()=>rpc('semilla_pendientes',{p_slug:slug,p_k:tok}).then(d=>{ if(d&&d.ok){ PEN=d; if(TAB==='inicio') pintar(); } }).catch(()=>{});
    const fila=x=>{ const ya=!!x.contactado_en, k='pen|'+x.tipo+'|'+x.id, href=`https://wa.me/${encodeURIComponent(x.telefono)}?text=${encodeURIComponent(msg(x))}`;
      CT_OPS[k]={ marcar:v=>rpc('semilla_pendiente_marcar',{p_slug:slug,p_k:tok,p_tipo:x.tipo,p_id:x.id,p_escrito:v}).then(recPEN),
        guardar:v=>rpc('semilla_pendiente_editar',{p_slug:slug,p_k:tok,p_tipo:x.tipo,p_id:x.id,p_nombre:v.nombre,p_telefono:v.telefono,p_nota:v.nota}).then(recPEN),
        borrar:()=>rpc('semilla_pendiente_borrar',{p_slug:slug,p_k:tok,p_tipo:x.tipo,p_id:x.id}).then(recPEN) };
      return ctFila(x,{k,ya,href,
        l2:`${x.tipo==='reserva'?'Reservó horario y no pagó':'Dejó el WhatsApp y no eligió horario'} · ${fdm(x.creado_en)}${x.de_anuncio?' · vino de un anuncio':''}${x.exterior?' · exterior':''}`,
        l3:ya?'Le escribiste el '+fdm(x.contactado_en):'+'+esc(x.telefono),
        det:[['WhatsApp','+'+esc(x.telefono)],['Correo',esc(x.email||'')],['País',esc(x.pais||'')],['Turno',x.turno?ctFH(x.turno):''],['Estado',esc(x.estado||'')],['Monto',x.monto?esc((x.moneda||'')+' '+nf(x.monto)):''],['Origen',x.de_anuncio?'Anuncio':'Orgánico'],['Fecha',ctFH(x.creado_en)],['Hablamos',ya?'Sí, el '+fdm(x.contactado_en):'Todavía no']],
        nota:x.nota, campos:[['nombre','Nombre',x.nombre],['telefono','WhatsApp',x.telefono],['nota','Nota',x.nota]]}); };
    const falta=L.filter(x=>!x.contactado_en).length;
    return `<div class="tt"><h2>Para escribirles</h2></div><div class="box cmp4"><div class="c1"><span class="tile">${I('gente')}</span><span class="tx"><b>${falta?nf(falta)+(falta===1?' persona sin contactar':' personas sin contactar'):'Todos contactados'}</b><small>Interesados en la Auditoría que no terminaron</small></span></div>
      <div class="pub" style="margin-top:0">${L.map(fila).join('')}</div>
      <div class="pie4">Tocá un nombre para ver todos sus datos, editarlo o borrarlo. «Escribirle» abre tu WhatsApp con el mensaje listo y lo marca como hablado. Últimos 45 días.</div></div>`; }
  function bloqueCruce(){
    const L=((D&&D.campanas)||[]).filter(k=>(k.metricas||{}).tipo==='cruce'&&(k.metricas.campanas||[]).length); if(!L.length) return '';
    const fdm=x=>x?String(x).slice(8,10)+'/'+String(x).slice(5,7):'';
    return L.map(k=>{ const M=k.metricas, C=M.campanas, en=M.en||'USD', pl=(v,d)=>v==null?'—':(en==='USD'?'USD '+nf(v,d==null?2:d):'$ '+nf(v,0));
      const COL=['#7A1F3A','#1E2350'], D2=M.dias||[];
      const val=C.map(c=>c.u7&&c.u7.costo!=null?c.u7.costo:c.costo), mejor=val.every(v=>v!=null)?val.indexOf(Math.min(...val)):-1;
      const fila=(c,i)=>`<div class="row" style="align-items:flex-start"><span class="tile" style="background:${i?'var(--celeste)':'var(--rosa)'};color:${COL[i]}">${I('gente')}</span><span class="tx"><b>${esc(c.nombre)}</b>
          <small>${c.diaria!=null?pl(c.diaria)+' por día · ':''}${nf(c.seguidores)} seguidores · ${pl(c.usd)} invertidos</small>
          <small>Últimos 7 días: ${c.u7&&c.u7.costo!=null?'<b>'+pl(c.u7.costo)+'</b> por seguidor ('+nf(c.u7.seguidores)+' seguidores)':'sin seguidores todavía'}</small>
          ${i===mejor?'<span class="estado" style="margin-top:6px">Más barata</span>':''}</span>
          <span class="costo"><b>${pl(c.costo)}</b><small>por seguidor<br>desde el ${fdm(M.desde)}</small></span></div>`;
      // gráfica: costo por seguidor acumulado de cada campaña, día por día
      const W=320,H=170,PX=30,PT=18,PB=26, ser=C.map(c=>D2.map(z=>(z[c.clave]||{}).costo_acum??null)), todos=ser.flat().filter(v=>v!=null);
      let G='';
      if(D2.length>1&&todos.length>1){ const mn=Math.min(...todos), mx=Math.max(...todos), rg=(mx-mn)||1, X=i=>PX+i*(W-PX*2)/(D2.length-1), Y=v=>PT+(1-(v-mn)/rg)*(H-PT-PB), paso=Math.ceil(D2.length/6);
        const lineas=ser.map((S,j)=>{ const ok=S.map((v,i)=>[i,v]).filter(z=>z[1]!=null); if(ok.length<1) return ''; return `<path d="${ok.map((z,q)=>(q?'L':'M')+X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)).join(' ')}" fill="none" stroke="${COL[j]}" stroke-width="2.2" stroke-linejoin="round"/>${ok.filter((z,q)=>q===ok.length-1).map(z=>`<circle cx="${X(z[0]).toFixed(1)}" cy="${Y(z[1]).toFixed(1)}" r="3.5" fill="${COL[j]}"/><text x="${(X(z[0])-4).toFixed(1)}" y="${(Y(z[1])-8).toFixed(1)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${COL[j]}" paint-order="stroke" stroke="#FDFBF8" stroke-width="4">${pl(z[1])}</text>`).join('')}`; }).join('');
        const marcas=(M.cambios||[]).map(c=>{ const i=D2.findIndex(z=>z.f===c.f); return i<0?'':`<line x1="${X(i).toFixed(1)}" x2="${X(i).toFixed(1)}" y1="${PT-6}" y2="${H-PB}" stroke="#87863A" stroke-dasharray="3 3"/>`; }).join('');
        const fechas=D2.map((z,i)=>(i%paso===0||i===D2.length-1)?`<text x="${X(i).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="10" fill="#8C8896">${fdm(z.f)}</text>`:'').join('');
        G=`<p class="gt">Costo por seguidor acumulado</p><svg viewBox="0 0 ${W} ${H}" class="gsv" role="img">${marcas}${lineas}${fechas}</svg>
          <p class="gn">${C.map((c,j)=>`<span style="color:${COL[j]};font-weight:700">●</span> ${esc(c.nombre)}`).join(' &nbsp; ')}${(M.cambios||[]).length?`<br><span style="color:#87863A;font-weight:700">┆</span> ${M.cambios.map(c=>fdm(c.f)+': '+esc(c.t)).join(' · ')}`:''}</p>`; }
      return `<div class="box cmp4"><div class="c1"><span class="tile">${I('barras')}</span><span class="tx"><b>Costo por seguidor</b><small>${C.map(c=>esc(c.nombre)).join(' vs. ')} · desde el ${fdm(M.desde)}</small></span></div>
        <div class="pub" style="margin-top:0">${C.map(fila).join('')}</div>
        ${G?`<details open><summary>Ver gráfica ${I('chev')}</summary>${G}</details>`:''}
        <div class="pie4">Instagram no dice de qué campaña viene cada seguidor: los seguidores nuevos de cada día se reparten entre las campañas según las visitas al perfil que trajo cada una.${M.actualizado_txt?' Actualizado el '+esc(M.actualizado_txt)+' hs.':''}</div></div>`; }).join('<div style="height:12px"></div>'); }
  function bloqueCampanas(modo){   /* 18/11: modo 'graf' = solo las gráficas (van en Métricas); sin modo = tarjeta de Inicio con la última semana */
    const OCULTAS={'spam-seguidores':1};
    const L=((D&&D.campanas)||[]).filter(k=>{ const M=k.metricas||{}; return M.tipo==='destacada'&&M.estado==='activa'&&!OCULTAS[k.codigo]; });
    if(!L.length) return '';
    const fdm=x=>x?String(x).slice(8,10)+'/'+String(x).slice(5,7):'';
    const graf=(P,vals,col,fmt)=>{ const W=320,H=150,PX=28,PT=22,PB=26, ok=vals.map((x,i)=>[i,x]).filter(z=>z[1]!=null); if(ok.length<2) return ''; const v=ok.map(z=>z[1]), mn=Math.min(...v), mx=Math.max(...v), rg=(mx-mn)||1;
      const X=i=>PX+i*(W-PX*2)/(vals.length-1), Y=x=>PT+(1-(x-mn)/rg)*(H-PT-PB), paso=Math.ceil(ok.length/6);
      return `<svg viewBox="0 0 ${W} ${H}" class="gsv" role="img"><path d="${ok.map((z,k)=>(k?'L':'M')+X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round"/>${ok.map((z,k)=>`<circle cx="${X(z[0]).toFixed(1)}" cy="${Y(z[1]).toFixed(1)}" r="3" fill="${col}"/>${(k%paso===0||k===ok.length-1)?`<text x="${X(z[0]).toFixed(1)}" y="${(Y(z[1])-8).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${col}" paint-order="stroke" stroke="#FDFBF8" stroke-width="4" stroke-linejoin="round">${fmt(z[1])}</text><text x="${X(z[0]).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="10" fill="#8C8896">${fdm(P[z[0]][0])}</text>`:''}`).join('')}</svg>`; };
    const una=k=>{ const M=k.metricas||{}, us=(M.moneda||SIM())==='USD', pl=(v,d)=>v==null?'—':us?'USD '+nf(v,d==null?2:d):'$ '+nf(v,0);
      const RES=String(M.resultado||'resultados'), RES1=RES.replace(/s(\s|$)/,'$1').replace(/es al /,' al ');
      const ventas=M.ventas!=null, SM=!ventas&&M.sem?M.sem:null;
      const tiles=SM?[[nf(SM.visitas),cap(RES),1],[SM.costo_visita!=null?pl(SM.costo_visita):'—','Costo por '+RES1],[pl(SM.inversion,us?2:0),'Invertido'],[nf(SM.alcance),'Personas alcanzadas'],[pl(M.diaria),'Inversión por día'],[SM.frecuencia?nf(SM.frecuencia,1):'—','Veces que lo vio cada persona']]
        :ventas?[[nf(M.ventas),M.ventas===1?'Venta':'Ventas',1],[pl(M.costo_venta),'Costo por venta'],[pl(M.ingreso),'Facturado'],[M.roas!=null?nf(M.roas,2)+'x':'—','Retorno (ROAS)'],[pl(M.inversion,us?0:0),'Invertido'],[pl(M.diaria),'Inversión por día']]
        :[[nf(M.visitas),cap(RES),1],[pl(M.costo_visita),'Costo por '+RES1],[pl(M.inversion,us?0:0),'Invertido'],[nf(M.alcance),'Personas alcanzadas'],[pl(M.diaria),'Inversión por día'],[M.frecuencia?nf(M.frecuencia,1):'—','Veces que lo vio cada persona']];
      { const CX=(((D&&D.campanas)||[]).find(z=>(z.metricas||{}).tipo==='cruce')||{}).metricas, cc=M.seg||(CX&&(CX.campanas||[]).find(c=>c.nombre===k.nombre));   // 18/11 (Hernán): costo por seguidor de la campaña · 08/12: M.seg = seguimientos reales de Meta por campaña
        if(cc&&!ventas){ const inv=M.seg&&cc.u7?[pl(cc.u7.gasto,us?2:0),'Invertido']:tiles[2]; tiles.length=0;
          const vis=cc.u7?Number(cc.u7.visitas)||0:0, sg=cc.u7?Number(cc.u7.seguidores)||0:0;   // 08/12 (Agus): invertido, seguidores, costo por seguidor y tasa de conversión de cada campaña
          tiles.push(inv,[nf(sg),'Seguidores nuevos',1],[cc.u7&&cc.u7.costo!=null?pl(cc.u7.costo):'—','Costo por seguidor',1],[vis>0?nf(sg/vis*100,1)+'%':'—','Tasa de conversión (seguidores ÷ visitas al perfil)']); } }
      let CUR='';   // 08/12 (Agus): curvas semanales de seguidores, costo por seguidor y tasa de conversión, debajo de cada campaña
      { const CXb=(((D&&D.campanas)||[]).find(z=>(z.metricas||{}).tipo==='cruce')||{}).metricas, ccb=CXb&&(CXb.campanas||[]).find(c=>c.nombre===k.nombre);
        const DS=M.seg?(M.seg.dias||[]).map(z=>({f:z[0],g:z[1],s:z[2],v:z[3]})):(ccb?(CXb.dias||[]).map(z=>{ const q=z[ccb.clave]||{}; return {f:z.f,g:Number(q.usd)||0,s:Number(q.seg_est)||0,v:Number(q.visitas)||0}; }):[]);
        if(!ventas&&DS.length){ const W={};
          DS.forEach(z=>{ const d=new Date(z.f+'T12:00:00'); d.setDate(d.getDate()+(7-d.getDay())%7); const kk=d.toISOString().slice(0,10), w=W[kk]||(W[kk]=[kk,0,0,0]); w[1]+=z.s; w[2]+=z.g; w[3]+=z.v; });
          const P=Object.values(W).sort((a,b)=>a[0]<b[0]?-1:1).slice(-12);
          if(P.length>1){ const sg=P.map(w=>Math.round(w[1])), co=P.map(w=>w[1]>=0.5?Number((w[2]/w[1]).toFixed(2)):null), ta=P.map(w=>w[3]>0?Number((w[1]/w[3]*100).toFixed(1)):null);
            CUR=`<div style="padding:0 16px 6px"><p class="gt">Seguidores nuevos por semana</p>${graf(P,sg,'#2F7A4F',x=>nf(x))}<p class="gt">Costo por seguidor por semana</p>${graf(P,co,'#7A1F3A',x=>nf(x,us?2:0))}<p class="gt">Tasa de conversión por semana</p>${graf(P,ta,'#1E2350',x=>nf(x,1)+'%')}<p class="gn">Cada punto es una semana; abajo, el domingo en que cierra (la última puede estar en curso). ${M.seg?'Seguimientos de Instagram de cada campaña según Meta.':'Seguidores estimados por visitas al perfil.'}</p></div>`; } } }
      // gráfica: ventas = acumulado diario; resto = por día (≤31 días) o por semana
      let G='';
      if(ventas&&(M.serie||[]).length>1){ const S=M.serie; G=`<p class="gt">Ventas acumuladas</p>${graf(S,S.map(z=>z[1]),'#2F7A4F',x=>nf(x))}<p class="gt">Costo por venta acumulado</p>${graf(S,S.map(z=>z[1]?z[2]/z[1]:null),'#7A1F3A',x=>nf(x,2))}<p class="gn">Al cierre de cada día, desde el inicio de la campaña.</p>`; }
      else if((M.serie_r||[]).length>1){ const SR=M.serie_r; let P, t1, t2, n;
        if(SR.length<=31){ let a=0,b=0; P=SR.map(z=>{ a+=z[1]; b+=z[2]; return [z[0],a,b]; }); t1=cap(RES)+' acumuladas'; t2='Costo por '+RES1+' acumulado'; n='Al cierre de cada día.'; }
        else { const WK={}; SR.forEach(z=>{ const d=new Date(z[0]+'T12:00:00'); d.setDate(d.getDate()+(7-d.getDay())%7); const kk=d.toISOString().slice(0,10), w=WK[kk]||(WK[kk]=[kk,0,0]); w[1]+=z[1]; w[2]+=z[2]; });
          P=Object.values(WK).sort((a,b)=>a[0]<b[0]?-1:1).slice(-12); t1=cap(RES)+' por semana'; t2='Costo por '+RES1+' por semana'; n='Cada punto es una semana; abajo, el domingo en que cierra (la última puede estar en curso).'; }
        G=`<p class="gt">${esc(t1)}</p>${graf(P,P.map(z=>z[1]),'#2F7A4F',x=>nf(x))}<p class="gt">${esc(t2)}</p>${graf(P,P.map(z=>z[1]?z[2]/z[1]:null),'#7A1F3A',x=>nf(x,2))}<p class="gn">${esc(n)} Costo = inversión ÷ ${esc(RES)}${us?', en dólares':''}.</p>`; }
      const CJ=M.conjuntos||[];
      if(modo==='graf') return G?`<div class="box cmp4"><div class="c1"><span class="tile">${I(ventas?'bolsa':'megafono')}</span><span class="tx"><b>${esc(k.nombre)}</b><small>Desde el ${fdm(M.desde)}${M.desde&&M.desde.slice(0,4)!==String(new Date().getFullYear())?'/'+M.desde.slice(2,4):''}</small></span></div><div style="padding:0 16px 14px">${G}</div></div>`:'';
      return `<div class="box cmp4"><div class="c1"><span class="tile">${I(ventas?'bolsa':'megafono')}</span><span class="tx"><b>${esc(k.nombre)}</b><small>${M.etiqueta?esc(M.etiqueta)+' · ':''}${SM?`Última semana · del ${fdm(SM.desde)} al ${fdm(SM.hasta)}`:`Desde el ${fdm(M.desde)}${M.desde&&M.desde.slice(0,4)!==String(new Date().getFullYear())?'/'+M.desde.slice(2,4):''}`}</small></span><span class="estado"><i class="led"></i>Activa</span></div>
        <div class="dgrid c2">${tiles.map(([v,l,hi])=>`<div class="dt ${hi?'hi':''}"><b>${v}</b><small>${esc(l)}</small></div>`).join('')}</div>
        ${CUR}
        ${CJ.length?`<div class="pub"><div class="sub2">${CJ.length===1?'Público activo':'Públicos activos ('+CJ.length+')'}</div>${CJ.map(c=>`<div class="row"><span class="tx"><b>${esc(c.nombre)}</b><small>${nf(c.res7||0)} ${esc(RES)} con ${pl(c.inv7!=null?c.inv7:0)}${c.diaria!=null?' · '+pl(c.diaria)+' por día':''}</small></span><span class="costo"><b>${c.costo7!=null?pl(c.costo7):'—'}</b><small>por ${esc(RES1)}</small></span></div>`).join('')}</div>`:''}
        ${G?`<button class="lk" data-ir="metricas" style="margin:4px 16px 0">Ver la evolución en Métricas ${I('chev')}</button>`:''}
        <div class="pie4">${SM?'Últimos 7 días según Meta':'Acumulado de toda la campaña según Meta'}${M.actualizado_txt?' · actualizado el '+esc(M.actualizado_txt)+' hs':''}</div></div>`; };
    if(modo==='graf'){ const X=L.map(una).filter(Boolean); return X.length?`<div class="tt"><h2>${X.length>1?'Evolución de tus campañas':'Evolución de tu campaña'}</h2></div>${X.join('<div style="height:12px"></div>')}`:''; }
    // 08/12 (Agus): con varias campañas de seguidores, arriba va el TOTAL (si no, se lee la primera campaña como si fuera todo)
    let TOT=''; { const U7=L.map(k=>((k.metricas||{}).seg||{}).u7).filter(Boolean);
      if(U7.length>1){ const sg=U7.reduce((a,u)=>a+(Number(u.seguidores)||0),0), g=U7.reduce((a,u)=>a+(Number(u.gasto)||0),0), us=(((L[0]||{}).metricas||{}).moneda||SIM())==='USD';
        TOT=`<div class="box" style="padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px"><span><b style="font-size:26px">${nf(sg)}</b> <small>seguidores nuevos en total · última semana</small></span><span style="text-align:right"><b>${sg?(us?'USD '+nf(g/sg,2):'$ '+nf(g/sg,0)):'—'}</b><br><small>por seguidor · ${U7.length} campañas</small></span></div><div style="height:12px"></div>`; } }
    return `<div class="tt"><h2>${L.length>1?'Tus campañas':'Tu campaña'}</h2></div>${TOT}${L.map(una).join('<div style="height:12px"></div>')}`; }
  /* 17/11: ticketera (Berco). La VM lee las entradas por función cada martes; María marca los invitados en una página aparte. */
  function tkUlt(){ return Object.values((D.cliente||{}).ventas||{}).filter(x=>x&&x.tipo==='ticketera'&&Array.isArray(x.funciones)&&(Date.now()-new Date(String(x.captura||x.actualizado||'').slice(0,10)+'T12:00:00'))<21*864e5)   /* 22/12: capturas de más de 3 semanas ya no se muestran */.sort((a,b)=>String(a.captura||a.actualizado)<String(b.captura||b.actualizado)?-1:1).pop()||null; }
  // 10/12 (Agus): skill Convocatorias — 3 por semana con la fecha de cierre verificada en la página oficial
  // 29/12 (Agus): «me sirve / no me sirve» en cada convocatoria. Cada respuesta le enseña a SemillaIA qué buscarle a este artista (ADN).
  function cvBot(c){ const v=((CONV||{}).votos||{})[c.titulo]||'', on='background:var(--navy);color:#fff;border-color:var(--navy)';
    return `<div class="cvv" style="margin-top:14px"><div style="font-size:13px;color:var(--mute);margin-bottom:8px">${v==='si'?'Anotado: te sirve. Te buscamos más como esta.':v==='no'?'Anotado: no te sirve. No te mostramos más de este tipo.':'¿Te sirve esta convocatoria?'}</div><div style="display:flex;gap:8px"><button class="bt" data-cv="si" data-cvt="${esc(c.titulo)}" style="flex:1;height:46px;font-size:15px;${v==='si'?on:''}">Me sirve</button><button class="bt" data-cv="no" data-cvt="${esc(c.titulo)}" style="flex:1;height:46px;font-size:15px;${v==='no'?on:''}">No me sirve</button></div></div>`; }
  if(!window.__cvOn){ window.__cvOn=1; document.addEventListener('click',ev=>{ const b=ev.target.closest&&ev.target.closest('[data-cv]'); if(!b||!CONV) return; ev.preventDefault(); ev.stopPropagation();
    const t=b.dataset.cvt, v=b.dataset.cv; CONV.votos=CONV.votos||{}; const nuevo=CONV.votos[t]===v?'':v; if(nuevo) CONV.votos[t]=nuevo; else delete CONV.votos[t];
    const c=[...(CONV.top||[]),...(CONV.resto||[])].find(x=>x.titulo===t)||{};
    fetch(W+'/aprobar',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({c:slug,k:tok,p:'Convocatorias',item:String(t).slice(0,120),decision:nuevo||'deshizo',silencio:true,nota:[c.organiza,c.premio,c.costo,c.url,c.resumen].filter(Boolean).join(' · ').slice(0,900)})}).catch(()=>{});
    const caja=b.closest('.cvv'); if(caja) caja.outerHTML=cvBot(c.titulo?c:{titulo:t}); }); }
  // 30/12 (Agus): igual que en Playlists, se facilita el contacto: presentación armada en el idioma de la convocatoria + todos los links
  function cvK(c,i){ const L=[]; if(c.bases) L.push(['Bases',c.bases]); if(c.postular) L.push(['Formulario',c.postular]); L.push(['Página oficial',c.url]); (c.links||[]).forEach(x=>{ if(x&&x.u&&x.t) L.push([String(x.t).slice(0,40),x.u]); });
    const u=new Set(), LL=L.filter(x=>x[1]&&!u.has(x[1])&&u.add(x[1])), id=c.idioma&&!/^espa/i.test(c.idioma)?c.idioma:'';
    return `${c.mensaje?`<div class="cvk"><span>Tu presentación, lista para mandar${id?' · en '+esc(id):''}</span><small>Va en el idioma de la convocatoria. Podés editarla.</small><textarea data-cm="${i}" rows="9">${esc(c.mensaje)}</textarea>${c.mensaje_es?`<details><summary>Qué dice en español</summary><p>${esc(c.mensaje_es)}</p></details>`:''}</div>`:''}
      <a class="ba" data-cp="${i}" href="${esc(c.postular||c.url)}" target="_blank" rel="noopener">${c.postular?'Postularme':'Ver la convocatoria'} ${I('ext')}</a>
      ${c.email?`<a class="bt" data-cg="${i}" href="mailto:${esc(c.email)}" target="_blank" rel="noopener" style="margin-top:8px;font-size:15px;height:48px">Escribir por Gmail</a>`:''}
      <p class="vf" id="cvm${i}" style="display:none"></p>
      <div class="cvl">${LL.map(x=>`<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])} ${I('ext')}</a>`).join('')}</div>`; }
  if(!window.__cvkOn){ window.__cvkOn=1;
    document.addEventListener('input',ev=>{ const t=ev.target; if(t&&t.dataset&&t.dataset.cm!=null&&CONV&&(CONV.top||[])[+t.dataset.cm]) CONV.top[+t.dataset.cm].mensaje=t.value; });
    document.addEventListener('click',ev=>{ const a=ev.target.closest&&ev.target.closest('[data-cp],[data-cg]'); if(!a||!CONV) return;
      const i=+(a.dataset.cp!=null?a.dataset.cp:a.dataset.cg), c=(CONV.top||[])[i]; if(!c) return; const m=document.getElementById('cvm'+i), di=x=>{ if(m){ m.style.display='block'; m.textContent=x; } };
      if(a.dataset.cg!=null){ a.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(c.email||'')+'&su='+encodeURIComponent(c.asunto||c.titulo||'')+'&body='+encodeURIComponent(c.mensaje||''); di('Se abrió Gmail con tu presentación lista. Revisala y enviá.'); }
      else if(c.mensaje){ try{ navigator.clipboard.writeText(c.mensaje).then(()=>di(c.postular?'Tu presentación quedó copiada: pegala en el formulario.':'Tu presentación quedó copiada para pegarla donde te la pidan.')).catch(()=>{}); }catch(e){} } }); }
  // 30/12 (Agus): las herramientas pasan a ser agentes que se activan con un botón, con tope por mes (convocatorias: 1 búsqueda, hasta 4)
  function agConv(){ const A=CONVA; if(!A||!A.perfil) return '';
    const fr=s=>{ const d=new Date(s+'T12:00:00'); return d.getDate()+' de '+MESL22[d.getMonth()]; };
    let cu;
    if(A.buscando) cu=`<b style="display:block;font-size:18px">Tu agente está buscando…</b><small style="display:block;margin-top:6px;color:var(--mute);font-size:14px;line-height:1.4">Tarda unos 10 minutos. Podés cerrar la app: te avisamos cuando estén.</small>`;
    else if(A.restantes>0) cu=`<b style="display:block;font-size:18px">Activá tu agente</b><small style="display:block;margin:6px 0 12px;color:var(--mute);font-size:14px;line-height:1.4">Revisa más de 100 fuentes y te trae hasta ${A.trae} convocatorias abiertas para vos. ${A.limite===1?'Tenés una búsqueda por mes.':'Te quedan '+A.restantes+' búsquedas este mes.'}</small><button id="agconv" style="width:100%;padding:15px;border:0;border-radius:14px;background:#C8502E;color:#fff;font:700 16px/1 inherit;cursor:pointer">Buscar mis convocatorias</button>`;
    else cu=`<b style="display:block;font-size:18px">Ya usaste la búsqueda de este mes</b><small style="display:block;margin-top:6px;color:var(--mute);font-size:14px;line-height:1.4">Tu agente vuelve a estar disponible el ${fr(A.renueva)}.</small>`;
    return `<div class="box" style="margin-top:14px;border:2px solid #C8502E">${cu}<p id="agconvm" style="margin:10px 0 0;font-size:14px;color:#C8502E;display:none"></p></div>`; }
  if(!window.__agcOn){ window.__agcOn=1;
    const sondeo=()=>{ fetch(W+'/convocatorias?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok)).then(r=>r.ok?r.json():null).then(j=>{ if(!j) return; CONV=j.hay?j:null; CONVA=j.agente||null; if(TAB==='conv'||document.getElementById('agconvm')) pintar(); if(CONVA&&CONVA.buscando) setTimeout(sondeo,30000); }).catch(()=>{}); };
    window.__agcSondeo=sondeo;
    document.addEventListener('click',ev=>{ const b=ev.target.closest&&ev.target.closest('#agconv'); if(!b) return; b.disabled=true; b.textContent='Activando…';
      fetch(W+'/agente',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:slug,k:tok,agente:'convocatorias'})}).then(r=>r.json()).then(r=>{
        if(r.agente) CONVA=r.agente; if(r.ok){ pintar(); setTimeout(sondeo,30000); } else { const m=document.getElementById('agconvm'); if(m){ m.style.display='block'; m.textContent=r.error||'No se pudo activar.'; } b.disabled=false; b.textContent='Buscar mis convocatorias'; } })
      .catch(()=>{ b.disabled=false; b.textContent='Probá de nuevo'; }); }); }
  function scConv(){ if(CONVA&&CONVA.buscando&&!window.__agcPoll){ window.__agcPoll=1; setTimeout(()=>{ window.__agcPoll=0; window.__agcSondeo&&window.__agcSondeo(); },30000); } const C=CONV||{top:[],resto:[]};
    const fd=s=>{ const d=new Date(s+'T12:00:00'); return d.getDate()+' '+MES[d.getMonth()]+' '+d.getFullYear(); }, fl=s=>Math.round((new Date(s+'T12:00:00')-new Date())/864e5);
    const card=(c,i)=>`<div class="cnv"><div class="nr">${i+1}</div><h3>${esc(c.titulo)}</h3><div class="og">${esc(c.organiza||'')}</div>
      <div class="cvd"><div><span>Cierra</span><b>${fd(c.cierre)}</b><small>faltan ${fl(c.cierre)} días</small></div><div><span>Premio</span><b>${esc(c.premio||'—')}</b></div><div><span>Inscripción</span><b>${esc(c.costo||'no dice')}</b></div></div>
      ${c.por_que?`<p class="pq">${esc(c.por_que)}</p>`:''}${c.preparar?`<p class="pr"><span>Qué presentar</span>${esc(c.preparar)}</p>`:''}
      ${cvK(c,i)}<p class="vf">Fecha de cierre verificada en su página</p>${cvBot(c)}</div>`;
    const mas=(C.resto||[]).slice(0,30);
    return `<button class="vol" data-ir="proyecto">${I('atras')}Volver a tu proyecto</button><h1>Tu agente de convocatorias</h1>
      <p class="sin" style="margin:6px 2px 0">Busca oportunidades abiertas que van con tu obra. Cada una viene con sus links y con tu presentación ya escrita en el idioma de la convocatoria.</p>
      ${agConv()}
      ${(C.top||[]).length?C.top.map(card).join(''):(CONVA&&CONVA.buscando?'':'<div class="box" style="margin-top:14px"><div class="vacio">Todavía no hay convocatorias. Activá tu agente y te trae hasta 4.</div></div>')}
      ${mas.length?`<details class="dsp5" style="margin-top:16px"><summary>${I('lista')}<span>Más opciones (${mas.length})</span>${I('chev')}</summary><div class="box">${mas.map(c=>`<div style="padding:4px 0 14px;border-bottom:1px solid var(--linea)"><a class="row" href="${esc(c.url)}" target="_blank" rel="noopener" style="border:0"><span class="tx"><b>${esc(c.titulo)}</b><small>Cierra ${fd(c.cierre)} · ${esc(c.costo||'no dice')}</small></span><span class="go">${I('ext')}</span></a>${cvBot(c)}</div>`).join('')}</div></details>`:''}`; }
  function scShows(){ return `<button class="vol" data-ir="proyecto">${I('atras')}Volver a tu proyecto</button><h1>Shows y entradas</h1>${tkBloque()||'<div class="box"><div class="vacio">Todavía no hay entradas para mostrar.</div></div>'}`; }
  function tkBloque(){ const VT=tkUlt();
    if(!VT) return ''; const DS=['dom','lun','mar','mié','jue','vie','sáb'], dd=f=>{ const x=new Date(f+'T12:00:00'); return DS[x.getDay()]+' '+String(x.getDate()).padStart(2,'0')+'/'+String(x.getMonth()+1).padStart(2,'0'); };
    const ars=n=>'$ '+nf(Math.round(Number(n)||0)), hoy=new Date().toISOString().slice(0,10);
    const F=VT.funciones.filter(f=>f.fecha>=hoy), P=VT.funciones.filter(f=>f.fecha<hoy);
    const fila=f=>`<div class="row"><span class="tile">${I('ticket')}</span><span class="tx"><b>${dd(f.fecha)}${f.hora?' · '+esc(String(f.hora).replace(/:00$/,''))+' hs':''}</b><small>${ars(f.importe_ars)} vendidos</small></span><span class="costo"><b>${nf(f.locs)}</b><small>${Number(f.locs)===1?'entrada':'entradas'}</small></span></div>`;
    const LR=(D.reportes||[]).filter(r=>r.metricas&&r.metricas.tk_tickets!=null).sort((x,y)=>x.hasta<y.hasta?-1:1).pop(), MT=LR&&VT.semana_hasta&&LR.hasta>=String(VT.semana_desde)?LR.metricas.tk_tickets:null;
    const inv=VT.invitadas!=null?VT.invitadas:(VT.nuevas_semana!=null?VT.nuevas_semana-VT.nuevas_pauta:null);
    return `<div class="tt"><h2>Ticketera</h2><span class="pill">${I('cal')}${dd(String(VT.captura).slice(0,10))}</span></div>
      ${VT.nuevas_semana!=null?`<div class="sub2" style="margin-top:0">${VT.obra?esc(VT.obra)+' · ':''}${VT.semana_desde?'del '+dd(VT.semana_desde).slice(4)+' al '+dd(VT.semana_hasta).slice(4):'esta semana'}</div><div class="dgrid"><div class="dt"><b>${nf(VT.nuevas_pauta)}</b><small>Vendidas</small></div><div class="dt"><b>${nf(inv)}</b><small>${inv===1?'Invitada':'Invitadas'}</small></div></div>${MT!=null?`<div class="sub2">Meta registró <b>${nf(MT)}</b> ${Number(MT)===1?'compra':'compras'} que llegaron por la publicidad${VT.pedidos_semana?', de '+nf(VT.pedidos_semana)+' compras en la ticketera':''}.</div>`:''}`:''}
      ${slug==='berco-estudio'?`<a class="bt n" style="margin-top:12px;width:100%;justify-content:center" href="https://vm.semillaredes.com/web/invitados?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" target="_blank" rel="noopener">${I('lista')}Marcar invitados de la semana</a>`:''}
      ${F.length?`<div class="sub2">Próximas funciones</div><div class="box">${F.map(fila).join('')}</div>`:''}
      ${P.length?`<div class="sub2">Funciones que ya pasaron</div><div class="box">${P.map(fila).join('')}</div>`:''}`; }
  // 18/11 (Agus): metas (hitos) con alta y baja, como en la app anterior; se ven en Proyecto y en Métricas
  const HMET={ig_followers_total:['Seguidores en Instagram','seguidores en Instagram'],ig_followers_nuevos:['Seguidores nuevos por período','seguidores nuevos en un período'],ig_visitas:['Visitas al perfil por período','visitas al perfil en un período'],
    sp_oyentes_perfil:['Oyentes mensuales en Spotify','oyentes mensuales en Spotify'],sp_followers:['Seguidores en Spotify','seguidores en Spotify'],sp_streams:['Reproducciones en Spotify por período','reproducciones en Spotify'],
    yt_subs:['Suscriptores en YouTube','suscriptores en YouTube'],yt_views:['Vistas en YouTube por período','vistas en YouTube en un período'],
    msj_mensajes:['Consultas por período','consultas'],msj_conversiones:['Ventas por período','ventas en un período'],vta_ventas:['Ventas por período','ventas en un período'],tk_tickets:['Entradas vendidas','entradas vendidas']};
  function metas(primero, datos){ const M=metricas(), H=D.hitos||[];
    const NOM={sp_monthly:'oyentes mensuales en Spotify',sp_oyentes:'oyentes mensuales en Spotify'};
    const VT=Object.values((D.cliente||{}).ventas||{}).filter(x=>x&&x.tipo==='ticketera').sort((a,b)=>String(a.captura||a.actualizado)<String(b.captura||b.actualizado)?-1:1).pop();
    const L=H.map(h=>{ let v=M.ult(h.metrica); if(/^sp_(monthly|oyentes|listeners|oyentes_perfil)$/.test(h.metrica)&&M.ult('sp_oyentes_perfil')!=null) v=M.ult('sp_oyentes_perfil');   /* 18/11: oyentes mensuales = los del perfil */
      if(h.metrica==='tk_tickets'&&/vendidas/i.test(h.titulo||'')&&VT) v=Number(VT.ventas);
      if(v==null){ const CV=Object.values((D.cliente||{}).ventas||{}).filter(x=>x&&typeof x==='object'&&x.tipo!=='ticketera').sort((a,b)=>String(a.hasta||a.actualizado)<String(b.hasta||b.actualizado)?-1:1);   /* 25/11: metas de ROAS y ventas desde las campañas con ventas cargadas */
        if(/_roas$/.test(h.metrica)){ const c=CV.filter(x=>x.roas!=null).pop(); if(c) v=Number(c.roas); }
        else if(/^(vta_ventas|msj_conversiones)$/.test(h.metrica)){ const c=CV.filter(x=>Number(x.ventas)>0).pop(); if(c) v=Number(c.ventas); } } const o=Number(h.objetivo), pc=v==null?0:Math.min(100,Math.round(v*100/o));
      const t=h.titulo&&!/^[a-z]+_[a-z_]+$/.test(h.titulo)?h.titulo:`${nf(o)} ${(HMET[h.metrica]||[])[1]||NOM[h.metrica]||h.metrica}`;
      return {ok:v!=null&&pc>=100, t, v, o, pc, met:h.metrica, id:h.id||'', h:`<button class="row" data-hito="${esc(h.id||'')}" style="cursor:pointer"><span class="tx"><b>${esc(t)}</b><span class="pb"><i style="width:${Math.max(3,pc)}%"></i></span><small>${v==null?'Sin datos todavía':`${nf(v)} de ${nf(o)}`}</small></span><span class="costo"><b>${v==null?'—':pc+'%'}</b></span></button>`}; });
    if(datos) return L;
    const act=L.filter(x=>!x.ok), cum=L.filter(x=>x.ok);   // 10/12 (Agus): las cumplidas van aparte, en «Metas cumplidas»
    return `<div class="tt"${primero?' style="margin-top:6px"':''}><h2>Tus metas</h2><button class="bt" data-hnueva="1" style="height:46px;background:var(--salvia);border-color:transparent">${I('mas')}Agregar</button></div>
      <div class="box">${act.length?act.map(x=>x.h).join(''):`<div class="vacio">${cum.length?'Cumpliste todas tus metas. Sumá una nueva.':'Todavía no tenés metas. Sumá una: por ejemplo, a cuántos seguidores querés llegar.'}</div>`}</div>
      ${cum.length?`<div class="tt"><h2>Metas cumplidas</h2></div><div class="box">${cum.map(x=>x.h).join('')}</div>`:''}`; }
  function nuevaMeta(){ const M=metricas(); const DISP=Object.keys(HMET).filter(k=>M.R.some(r=>r.metricas[k]!=null)&&!(k==='vta_ventas'&&M.R.some(r=>r.metricas.msj_conversiones!=null)));
    if(!DISP.length){ hoja('Nueva meta',`<p style="font-size:16px;line-height:24px;color:#4B4958">Las metas se arman con tus números medidos. Apenas tengas tu primer reporte vas a poder sumar una.</p>`); return; }
    hoja('Nueva meta',`<label style="display:block;font-size:14px;font-weight:700;color:#4B4958;margin:0 0 6px">¿Qué querés medir?</label><select id="v4hm">${DISP.map(k=>`<option value="${k}">${HMET[k][0]}</option>`).join('')}</select>
      <input id="v4ho" inputmode="decimal" placeholder="A qué número querés llegar"><input id="v4ht" placeholder="Nombre (opcional)"><button class="bt n" id="v4hok" style="width:100%">${I('mas')}Guardar meta</button><p class="pie3" id="v4her"></p>`,(h,c)=>{
      const q=x=>h.querySelector(x); setTimeout(()=>q('#v4ho').focus(),60);
      q('#v4hok').onclick=async()=>{ const o=parseFloat((q('#v4ho').value||'').replace(/\./g,'').replace(',','.')); if(!o||o<=0){ q('#v4her').textContent='Poné a qué número querés llegar.'; return; }
        q('#v4hok').disabled=true; window.SRE&&window.SRE('hito_nuevo',{});
        const r=await rpc('sub_hito_cliente_alta',{p_slug:slug,p_k:tok,p_metrica:q('#v4hm').value,p_objetivo:o,p_titulo:q('#v4ht').value.trim()||null}).catch(()=>null);
        if(r&&r.ok){ c(); recargar(); } else { q('#v4hok').disabled=false; q('#v4her').textContent=r&&r.error==='demasiados'?'Ya tenés 8 metas: borrá alguna primero.':'No se pudo guardar. Probá de nuevo.'; } }; }); }
  function verMeta(id){ const m=(D.hitos||[]).find(x=>String(x.id)===String(id)); if(!m) return;
    hoja('Meta',`<p style="font-size:16px;line-height:24px;color:#4B4958;margin:0 0 14px">${esc(m.titulo&&!/^[a-z]+_[a-z_]+$/.test(m.titulo)?m.titulo:nf(m.objetivo)+' '+((HMET[m.metrica]||[])[1]||''))}</p><button class="bt" id="v4hb" style="width:100%;color:var(--vino)">Borrar esta meta</button>`,(h,c)=>{
      const b=h.querySelector('#v4hb'); b.onclick=async()=>{ if(!b.dataset.seg){ b.dataset.seg='1'; b.textContent='¿Seguro? Tocá para borrar'; return; } b.disabled=true;
        const r=await rpc('sub_hito_cliente_borrar',{p_slug:slug,p_k:tok,p_id:id}).catch(()=>null); c(); if(r&&r.ok) recargar(); }; }); }
  // 17/11: panel de métricas como en la app anterior: destacado de la semana, resumen del mes y resumen del período por red
  const VINO='#7A1F3A', OLI='#87863A', ROSA='#E2767C';
  function destacado(){ const tj=TJ&&TJ.hay?TJ:null; if(!tj) return ''; const H=[...(tj.hero||[]),...(tj.minis||[])].slice(0,4); if(!H.length) return '';
    return `<div class="dest"><div class="k">${I('estrella')}Lo destacado de ${tj.cadencia&&tj.cadencia>8?'este período':'la semana'}<span>${rango(tj.desde,tj.hasta)}</span></div>
      <div class="g">${H.map(x=>{ const d=x.delta||(x.sub&&/(\d+)%/.test(x.sub)?((/menos/.test(x.sub)?'-':'+')+x.sub.match(/(\d+)%/)[1]+'%'):''); const bien=x.bien!=null?x.bien:(/costo/i.test(x.titulo||x.label||'')?String(d).startsWith('-'):!String(d).startsWith('-'));
        return `<div><b>${esc(x.prefijo?x.prefijo+' ':'')}${esc(x.valor)}</b><small>${esc(cap(x.label||x.titulo||''))}</small>${d?`<em class="${bien?'':'mal'}">${esc(d)} vs. promedio</em>`:''}</div>`; }).join('')}</div></div>`; }
  function resumenMes(){ const M=metricas(), Rr=M.R, ult=Rr[Rr.length-1]; if(!ult) return ''; const DD=x=>new Date(String(x).slice(0,10)+'T00:00:00Z'), dia=864e5;
    const fu=DD(ult.hasta), ini=new Date(Date.UTC(fu.getUTCFullYear(),fu.getUTCMonth()-1,1)), fin=new Date(Date.UTC(fu.getUTCFullYear(),fu.getUTCMonth(),1));
    const sum=fn=>{ let t=0,hay=false; Rr.forEach(r=>{ const v=fn(r.metricas||{}); if(v==null||isNaN(Number(v))) return; const d0=DD(r.desde); let d1=DD(r.hasta); if(Math.round((d1-d0)/dia)===6) d1=new Date(+d1+dia);
      const tot=Math.max(1,(d1-d0)/dia), den=Math.max(0,(Math.min(d1,fin)-Math.max(d0,ini))/dia); if(den>0){ t+=Number(v)*den/tot; hay=true; } }); return hay?t:null; };
    const ML=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'][ini.getUTCMonth()], S=ESX()?XP():'$ ', it=[];
    const vV=sum(m=>m.vta_ventas), vF=sum(m=>m.vta_ingreso!=null?m.vta_ingreso:m.vta_ingreso_pixel), vI=sum(m=>m.vta_inversion), tT=sum(m=>m.tk_tickets), sN=sum(m=>m.ig_followers_nuevos), mM=sum(m=>m.msj_mensajes), fV=sum(m=>m.frm_visitas);
    const inv=sum(m=>{ let t=0,h=false; Object.keys(m).forEach(k=>{ if(/^(ig|msj|vta|tk|frm|stm|ld|tr|spad|ytad|lan)_inversion$/.test(k)&&m[k]!=null){ t+=Number(m[k]); h=true; } }); return h?t:null; });
    if(vV!=null) it.push([nf(Math.round(vV)),'ventas']); if(vF!=null) it.push([S+nf(Math.round(vF)),'facturado']);
    if(tT!=null) it.push([nf(Math.round(tT)),'entradas vendidas']); if(sN!=null) it.push(['+'+nf(Math.round(sN)),'seguidores nuevos']);
    if(mM!=null) it.push([nf(Math.round(mM)),'consultas por mensaje']); if(fV!=null) it.push([nf(Math.round(fV)),'visitas a la web']);
    if(inv!=null) it.push([S+nf(Math.round(inv)),'invertido en publicidad']);
    if(vF!=null&&vI) it.push([nf(vF/vI,1)+'x','retorno por dólar']); else { const iI=sum(m=>m.ig_inversion); if(sN&&iI) it.push([S+nf(iI/sN,iI/sN<100?2:0),'costo por seguidor']); }
    if(it.length<2) return '';
    return `<div class="mesp"><div class="k">Resumen de ${ML}</div><div class="g">${it.slice(0,6).map(([v,l])=>`<div><b>${v}</b><small>${l}</small></div>`).join('')}</div><p>La suma de todos los reportes de ${ML}. Si un período cruza de un mes a otro, se reparte por días.</p></div>`; }
  // 19/11 (Agus): curvas de seguidores, costo por seguidor y tasa de conversión, en todas las apps, con el valor de cada período
  // 1/12 (Agus, Spam): tasa de conversión de Steam en el reporte, con link al gráfico
  function convSteam(){ const M=metricas(), L=M.R.filter(r=>r.metricas.stm_conv!=null); if(!L.length) return '';
    const c=Number(L[L.length-1].metricas.stm_conv), p=L.length>1?Number(L[L.length-2].metricas.stm_conv):null, d=p?Math.round((c-p)*100/p):null;
    return `<div class="box" style="margin-top:12px"><div style="font-size:14px;font-weight:700;color:#4B4958">Tasa de conversión en Steam</div>
      <div style="display:flex;align-items:center;gap:10px;margin-top:4px"><b style="font-size:28px;line-height:34px;color:#1E2350">${nf(c,1)}%</b>${d?`<span class="chip ${d<0?'mal':''}">${I(d<0?'baja':'sube')}${d>0?'+':''}${d}% vs. el período anterior</span>`:''}</div>
      <p style="margin:6px 0 0;font-size:14px;line-height:20px;color:#4B4958">De cada 100 personas que entraron a Steam desde los anuncios, ${nf(c,1)} agregaron el juego a su wishlist.</p>
      ${L.length>1?`<button class="lk" style="margin-top:10px;padding:0" onclick="var g=document.getElementById('v4cvSteam');if(g)g.scrollIntoView({behavior:'smooth',block:'start'})">Ver el gráfico de la tasa ${I('flecha')}</button>`:''}</div>`; }
  function curvaSteam(graf,S){ const v=S('stm_conv'); const g=graf(v,'#2F5D62',x=>nf(x,1)+'%'); if(!g) return '';
    return `<div class="tt" id="v4cvSteam" style="scroll-margin-top:80px"><h2>Tu curva en Steam</h2></div><div class="cv4"><div class="ct">Tasa de conversión en Steam</div>${g}<p>${esc('De cada 100 personas que entraron a Steam desde los anuncios, cuántas agregaron el juego a su wishlist')}</p></div>`; }
  function curvasIG(){ const M=metricas(), Rr=M.R.slice(-8); const hayIG=Rr.filter(r=>r.metricas.ig_followers_nuevos!=null).length>=2; if(!hayIG&&Rr.filter(r=>r.metricas.stm_conv!=null).length<2) return '';
    const S=k=>Rr.map(r=>{ const v=r.metricas[k]; return v==null||v===''?null:Number(v); });
    const money=v=>(ESX()?XP():'$ ')+nf(v,Math.abs(v)<100?2:0), mon2=v=>(ESX()?'':'$')+nf(v,Math.abs(v)<100?2:0);
    const graf=(vals,col,fmt)=>{ const V=vals.map((v,i)=>[i,v]).filter(x=>x[1]!=null); if(V.length<2) return '';
      const W=340,H=150,n=Math.max(1,vals.length-1),mn=Math.min(...V.map(x=>x[1])),mx=Math.max(...V.map(x=>x[1])),rg=(mx-mn)||1,X=i=>22+i*(W-44)/n,Y=v=>H-30-(v-mn)/rg*(H-62);
      return `<svg viewBox="0 0 ${W} ${H}" role="img"><line x1="10" x2="${W-10}" y1="${H-22}" y2="${H-22}" stroke="#E6DED1"/>
        <path d="${V.map((p,j)=>(j?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        ${V.map((p,j)=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${j===V.length-1?4.6:3.6}" fill="${j===V.length-1?'#1E2350':col}"/><text x="${X(p[0]).toFixed(1)}" y="${(Y(p[1])-9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" font-family="DM Sans,sans-serif" fill="#3A3848">${fmt(p[1])}</text>`).join('')}
        ${Rr.map((r,i)=>`<text x="${X(i).toFixed(1)}" y="${H-6}" text-anchor="middle" font-size="10" font-family="DM Sans,sans-serif" fill="#8C8896">${fC(r.hasta)}</text>`).join('')}</svg>`; };
    const U=M.U, C=[
      ['Seguidores nuevos por período',S('ig_followers_nuevos'),VINO,v=>nf(v),U.ig_followers_total!=null?`Hoy: ${nf(U.ig_followers_total)} seguidores en total`:''],
      ['Costo por seguidor',S('ig_costo_follower'),ROSA,mon2,U.ig_costo_follower!=null?`Este período: ${money(Number(U.ig_costo_follower))}`:''],
      ['Tasa de conversión',S('ig_conv'),OLI,v=>nf(v,v<10?1:0)+'%',S('ig_conv').some(x=>Number(x&&x.v!=null?x.v:x)>100)?'Seguidores nuevos por cada 100 visitas al perfil. Más de 100% quiere decir que mucha gente te sigue directo desde un reel o un anuncio, sin entrar al perfil':'De cada 100 personas que visitaron tu perfil, cuántas te siguieron']];   // 25/11 (Agus): mostrar también cuando hay más seguidores que visitas
    const cards=C.map(([t,v,col,fmt,pie])=>{ const g=graf(v,col,fmt); return g?`<div class="cv4"><div class="ct">${t}</div>${g}${pie?`<p>${esc(pie)}</p>`:''}</div>`:''; }).filter(Boolean);
    return (hayIG&&cards.length?`<div class="tt"><h2>Tus curvas de Instagram</h2></div>${cards.join('')}`:'')+curvaSteam(graf,S); }
  function panelPeriodo(){ const M=metricas(), Rr=M.R, U=M.U; if(!Rr.length) return '';
    const tiene=k=>Rr.slice(-4).some(r=>r.metricas[k]!=null);
    const spk=['sp_oyentes_perfil','sp_monthly','sp_oyentes','sp_listeners'].find(tiene)||'sp_oyentes';
    const RED={ig:['Instagram','ig_followers_total','seguidores',VINO,['ig_costo_follower','costo por seguidor',1,ROSA],['ig_inversion','inversión en el período',1,OLI],()=>U.ig_followers_nuevos!=null?`${U.ig_followers_nuevos>0?'+':''}${nf(U.ig_followers_nuevos)} en el período`:''],
      tk:['Entradas','tk_tickets','entradas vendidas por la pauta','#2F7A4F',['tk_costo_ticket','costo por entrada',1,ROSA],['tk_inversion','inversión en el período',1,OLI],()=>U.tk_roas!=null?`Retorno: ${nf(U.tk_roas,2)}x lo invertido`:''],
      msj:['Mensajes','msj_mensajes','mensajes recibidos','#25A35A',['msj_costo_mensaje','costo por mensaje',1,ROSA],['msj_inversion','inversión en el período',1,OLI],()=>''],
      vta:['Ventas','vta_ventas','ventas en el período','#2F7A4F',['vta_costo_venta','costo por venta',1,ROSA],['vta_inversion','inversión en el período',1,OLI],()=>''],
      frm:['Web','frm_visitas','visitas a la página','#2E3A7A',['frm_costo_visita','costo por visita',1,ROSA],['frm_inversion','inversión en el período',1,OLI],()=>U.frm_mensajes!=null?`${nf(U.frm_mensajes)} consultas en el período`:''],
      sp:['Spotify',spk,'oyentes mensuales','#1DB954',['sp_streams','reproducciones',0,'#1DB954'],['sp_followers','seguidores en Spotify',0,OLI],()=>''],
      fb:['Facebook','fb_followers','seguidores en Facebook','#1877F2',['fb_nuevos','seguidores nuevos',0,ROSA],['ig_followers_total','seguidores en Instagram',0,OLI],()=>''],   // 01/12 (Xoán Curiel): página de Facebook
      yt:['YouTube','yt_views','vistas','#FF0000',['yt_subs_nuevos','suscriptores nuevos',0,ROSA],['yt_horas','horas vistas',0,OLI],()=>U.yt_subs!=null?`${nf(U.yt_subs)} suscriptores`:'']};
    Object.keys(RED).forEach(k=>{ if(!tiene(RED[k][1])) delete RED[k]; }); const K=Object.keys(RED); if(!K.length) return '';
    let red=LS('red'); if(!RED[red]) red=K[0]; const [nom,key,lab,col,A,B,ex]=RED[red];
    const serie=k=>Rr.slice(-8).map(r=>r.metricas[k]).map(v=>v==null?null:Number(v));
    const money=(v,d)=>v==null?'—':(ESX()?XP():'$ ')+nf(v,d!=null?d:(Math.abs(v)<100?2:0));
    const linea=S=>{ const V=S.map((v,i)=>[i,v]).filter(x=>x[1]!=null); if(V.length<2) return ''; const W=200,H=96,n=S.length-1||1,mn=Math.min(...V.map(x=>x[1])),mx=Math.max(...V.map(x=>x[1])),rg=(mx-mn)||1, X=i=>8+i*(W-16)/n, Y=v=>H-10-(v-mn)/rg*(H-22);
      return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${V.map((p,j)=>(j?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${V.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.6" fill="${col}"/>`).join('')}</svg>`; };
    const barras=(S,c)=>{ const V=S.filter(v=>v!=null); if(V.length<2) return ''; const mx=Math.max(...V.map(Math.abs))||1; return `<div class="bb">${S.map((v,i)=>v==null?'<i style="height:0"></i>':`<i style="height:${Math.max(6,Math.round(Math.abs(v)*100/mx))}%;background:${c};opacity:${(0.45+0.55*i/(S.length-1)).toFixed(2)}"></i>`).join('')}</div>`; };
    const mini=c=>{ const v=U[c[0]]!=null?Number(U[c[0]]):null; return `<div class="pm"><b>${c[2]?money(v):v==null?'—':nf(v,c[0]==='yt_horas'?1:0)}</b><small>${c[1]}</small>${barras(serie(c[0]),c[3])}</div>`; };
    const v=M.ult(key), pr=M.prom(key)!=null&&key!=='ig_followers_total'?pct(Number(U[key]),M.prom(key)):(()=>{ const S=serie(key).filter(x=>x!=null); return S.length>1&&S[S.length-2]?Math.round((S[S.length-1]-S[S.length-2])*100/S[S.length-2]):null; })();
    const act=U.actualizado?String(U.actualizado):'';
    return `<div class="perh"><h2>Resumen del período</h2><span>Del ${fC(M.desde)} al ${fC(M.hasta)}</span></div>
      ${act?`<p class="pie3" style="margin:-4px 2px 12px">Números actualizados el ${fC(act.slice(0,10))}${/T\d\d:\d\d/.test(act)?' a las '+act.slice(11,16)+' hs':''}</p>`:''}
      ${K.length>1?`<div class="redes">${K.map(k=>`<button data-red="${k}" class="${k===red?'on':''}">${RED[k][0]}</button>`).join('')}</div>`:''}
      <div class="pbig"><div class="pt0"><div class="n">${nf(v,Number.isInteger(v)?0:1)}</div><small>${lab}</small>${pr!=null?`<em class="${pr<0?'mal':''}">${I(pr<0?'baja':'sube')}${pr>0?'+':''}${pr}%</em>`:''}<p>${ex()}</p></div><div class="sp">${linea(serie(key))}</div></div>
      <div class="dgrid" style="margin-top:12px">${mini(A)}${mini(B)}</div>`; }
  const fC=f=>{ if(!f) return ''; const p=String(f).slice(0,10).split('-'); return p[2]+'/'+p[1]; };
  function bloqueWeb(){ const V=USOW; if(!V||!WEBS.length) return '';
    const OR={anuncio:'Anuncios',ig:'Instagram',fb:'Facebook',meta:'Instagram / Facebook',busc:'Google y buscadores',wa:'WhatsApp',yt:'YouTube',x:'X',semilla:'Semilla',otro:'Otras páginas',directo:'Directo o link guardado'};
    const CL={wa:'WhatsApp',ig:'Instagram',mail:'Mail',tel:'Llamadas',spotify:'Spotify',youtube:'YouTube',steam:'Steam',otro:'Otros'};
    const dp=V.semana_ant?Math.round((V.semana-V.semana_ant)*100/V.semana_ant):null, mx=Math.max(1,...V.dias.map(x=>x.n));
    const fila=(t,n,tot)=>`<div class="row"><span class="tx"><b>${esc(t)}</b><span class="pb"><i style="width:${Math.max(3,Math.round(n*100/Math.max(1,tot)))}%"></i></span></span><span class="costo"><b>${nf(n)}</b>${tot?`<small>${nf(n*100/tot,0)}%</small>`:''}</span></div>`;
    const cons=Object.entries(V.clics||{}).sort((a,b)=>b[1]-a[1]);
    return `<div class="tt"><h2>Tus webs</h2><span class="pill">En vivo</span></div>
      <div class="box ig"><div class="k"><span class="tile c">${I('web')}</span>Visitas${dp!=null?`<span class="estado" style="${dp<0?'background:var(--rosa);color:var(--vino)':''}">${I(dp<0?'baja':'sube')} ${dp>0?'+':''}${dp}% vs. semana anterior</span>`:''}</div>
        <div class="big">${nf(V.semana)}<small>en los últimos 7 días</small></div>
        <div class="bars mini">${V.dias.map(x=>`<div><i style="height:${x.n?Math.max(8,Math.round(x.n*100/mx)):3}%;${x.n?'':'background:#ECE6DB'}"></i></div>`).join('')}</div>
        <div class="falt"><span>Últimos 14 días · ${nf(V.mes)} visitas en 30 días</span></div>
        ${V.mes<20?`<p class="pie3" style="margin-top:8px">Medimos las visitas desde el 16/11. Los números se completan solos a medida que entra gente.</p>`:''}</div>
      ${(V.webs||[]).length>1?`<div class="sub2">Por página</div><div class="box">${V.webs.map(x=>fila(x.titulo,x.n,V.mes)).join('')}</div>`:''}
      ${(V.origen||[]).length?`<div class="sub2">De dónde llegan</div><div class="box">${V.origen.map(x=>fila(OR[x.o]||x.o,x.n,V.mes)).join('')}</div>`:''}
      ${(V.paises||[]).length?`<div class="sub2">Desde qué país</div><div class="box">${V.paises.map(x=>fila(PA[x.p]||x.p,x.n,V.mes)).join('')}</div>`:''}
      <div class="sub2">Consultas desde tus webs · 30 días</div>
      ${cons.length?`<div class="dgrid">${cons.map(([t,n])=>`<div class="dt"><b>${nf(n)}</b><small>Toques a ${CL[t]||t}</small></div>`).join('')}</div>`:`<div class="box"><div class="vacio">Todavía nadie tocó WhatsApp, mail o Instagram desde tus webs este mes.</div></div>`}`; }
  // 07/12: webs que van aparte (ej. el Instructorado de Piku): visitas, de dónde llegan, conversiones (también por servidor) y mapa de calor
  function bloqueDetalle(){ if(!USOD||!USOD.length) return '';
    const OR={anuncio:'Anuncios',ig:'Instagram',fb:'Facebook',meta:'Instagram / Facebook',busc:'Google y buscadores',wa:'WhatsApp',yt:'YouTube',x:'X',semilla:'Semilla',otro:'Otras páginas',directo:'Directo o link guardado'};
    const fila=(t,n,tot)=>`<div class="row"><span class="tx"><b>${esc(t)}</b><span class="pb"><i style="width:${Math.max(3,Math.round(n*100/Math.max(1,tot)))}%"></i></span></span><span class="costo"><b>${nf(n)}</b>${tot?`<small>${nf(n*100/tot,0)}%</small>`:''}</span></div>`;
    return USOD.map(V=>{ const dp=V.semana_ant?Math.round((V.semana-V.semana_ant)*100/V.semana_ant):null, mx=Math.max(1,...V.dias.map(x=>x.n)), C=V.conv||{}, K=V.calor;
      const conv=[[C.InitiateCheckout,'Inscripciones iniciadas'],[C.Purchase,'Inscripciones confirmadas'],[(V.clics||{}).wa,'Consultas por WhatsApp']].map(([n,t])=>`<div class="dt"><b>${nf(n||0)}</b><small>${t}</small></div>`).join('');
      return `<div class="tt"><h2>${esc(V.titulo||V.web)}</h2><span class="pill">Aparte</span></div>
      <div class="box ig"><div class="k"><span class="tile c">${I('web')}</span>Visitas a la página${dp!=null?`<span class="estado" style="${dp<0?'background:var(--rosa);color:var(--vino)':''}">${I(dp<0?'baja':'sube')} ${dp>0?'+':''}${dp}% vs. semana anterior</span>`:''}</div>
        <div class="big">${nf(V.semana)}<small>en los últimos 7 días</small></div>
        <div class="bars mini">${V.dias.map(x=>`<div><i style="height:${x.n?Math.max(8,Math.round(x.n*100/mx)):3}%;${x.n?'':'background:#ECE6DB'}"></i></div>`).join('')}</div>
        <div class="falt"><span>Últimos 14 días · ${nf(V.mes)} visitas en 30 días</span>${V.url?`<a href="${esc(V.url)}" target="_blank" rel="noopener" style="white-space:nowrap;margin-left:10px">Ver página</a>`:''}</div></div>
      ${(V.origen||[]).length?`<div class="sub2">De dónde llegan</div><div class="box">${V.origen.map(x=>fila(OR[x.o]||x.o,x.n,V.mes)).join('')}</div>`:''}
      <div class="sub2">Resultados · 30 días</div><div class="dgrid">${conv}</div>
      <p class="pie3" style="margin-top:8px">Desde el 07/12 cada resultado se manda también desde nuestro servidor a Meta, así se cuentan los de iPhone que el píxel solo no ve${V.conv_ios?` (${nf(V.conv_ios)} de iPhone este mes)`:''}.</p>
      ${K?`<details class="dsp5"><summary>${I('web')}<span>Mapa de calor de la página</span>${I('chev')}</summary><div class="box" style="padding:14px"><p class="pie3" style="margin:0 0 8px"><b>Cómo se lee:</b> es la página como se ve en el celular. Lo rojo es donde más toca la gente; las líneas marrones marcan hasta dónde baja (por ejemplo, «Llega el 50%» = la mitad de las personas llegó hasta ahí).</p>
        <p class="pie3" style="margin:0 0 10px">${K.sesiones?`Con ${nf(K.sesiones)} visitas de celular de los últimos 30 días. Las manchas muestran dónde toca la gente (más rojo, más toques) y las líneas, hasta dónde baja: ${[75,50,25].filter(p=>K.llega&&K.llega[p]!=null).map(p=>`el ${p}% llega al ${nf(K.llega[p]*100,0)}% de la página`).join(', ')}.`:'Empezamos a medir el 07/12. El mapa se completa solo a medida que entra gente (se actualiza cada 6 horas).'}</p>
        <div style="max-height:460px;overflow:auto;border-radius:12px;border:1px solid #ECE6DB"><img src="${esc(K.img)}" alt="Mapa de calor" style="width:100%;display:block"></div>
        <div class="falt"><span>Actualizado ${esc(K.actualizado||'')}</span><a href="${esc(K.img)}" target="_blank" rel="noopener" style="white-space:nowrap;margin-left:10px">Abrir grande</a></div></div></details>`:''}`; }).join(''); }
  const cap=s=>{ s=String(s||''); return s.charAt(0).toUpperCase()+s.slice(1); };

  function scAnalisis(){
    const M=metricas(), inf=M.inf||{}, H=inf.hallazgos||[];
    const icoH=(h,i)=>{ const t=(typeof h==='object'?(h.titulo+' '+h.t):h).toLowerCase(); if((h.tipo||'')==='mal'||/baj|menos|cay|no hubo/.test(t)) return ['baja','r']; if(/seguidor/.test(t)) return ['sube','']; if(/visita|página|clic/.test(t)) return ['cursor','c']; return ['sube','']; };
    const RC=((D.recomendaciones||{}).recomendaciones||[]).slice(0,3);
    const sinT=x=>String(x||'').replace(/<[^>]+>/g,''); const RT=(RC.length?RC.map(r=>({t:r.titulo,s:r.texto})):(inf.recomendaciones||[]).slice(0,3).map((r,i)=>({t:(inf.recos_titulos||[])[i]||corta(sinT(r),40),s:r}))).map(x=>({t:sinT(x.t),s:sinT(x.s)}));
    return `<button class="vol" data-ir="metricas">${I('atras')}Volver al reporte</button><h1 style="margin-bottom:10px">Análisis completo</h1>
      ${M.desde?`<span class="pill">${I('cal')}${rango(M.desde,M.hasta)}</span>`:''}
      <div class="tt"><h2>Lo principal</h2></div>
      <div class="box">${H.length?H.map((h,i)=>{ const [ic,c]=icoH(h,i); const o=typeof h==='object'?h:{t:h};
        return `<div class="hall"><span class="tile ${c}">${I(ic)}</span><span>${o.titulo?`<b>${esc(o.titulo.replace(/\.$/,''))}</b>`:''}<p>${escB(o.t)}</p></span></div>`; }).join(''):`<div class="vacio">Todavía no hay análisis para este período.</div>`}</div>
      <div class="tt"><h2>Qué podés hacer ahora</h2></div>
      <div class="box">${RT.map((r,i)=>`<button class="row" data-agendar="${esc(r.t)}"><span class="tile ${['','r','c'][i%3]}">${I(['bolsa','megafono','lista'][i%3])}</span><span class="tx"><b>${esc(corta(r.t,60))}</b><small>${esc(corta(r.s,90))}</small></span><span class="go">${I('flecha')}</span></button>`).join('')||`<div class="vacio">Sin recomendaciones por ahora.</div>`}</div>
      <a class="bt" style="display:inline-flex;margin-top:18px" href="${W}/tarjeta?c=${encodeURIComponent(slug)}&k=${encodeURIComponent(tok)}" target="_blank" download="reporte.jpg">${I('bajar')}Descargar reporte</a>`;
  }

  function scFormacion(){ if(V22) return scFormacion22();
    const H=hechas(), n=TODAS.filter(c=>H.includes(c.id)).length;
    let cont='';
    if(SUBF==='clases'){
      cont=`<div class="forHero"><img class="decor" src="/assets/marca-semilla.png" alt=""><h3>Formación Semilla</h3><p style="margin:10px 0 16px;font-size:16px;line-height:23px;opacity:.92">Un grupo reducido con Agus para ordenar tu proyecto con el Método Semilla: modelo de negocio, comunicación y publicidad, con seguimiento semanal.</p><a class="bt" href="https://vm.semillaredes.com/aula/" data-aula target="_blank" rel="noopener" style="display:inline-flex;background:#fff;border-color:#fff;color:#3F4526">Entrar al Aula ${I('ext')}</a> <a class="bt" href="https://semillaredes.com/formacion" target="_blank" rel="noopener" style="display:inline-flex;background:transparent;border-color:#fff;color:#fff;margin-top:8px">Conocé la Formación</a></div>
        <div class="tt"><h2>El programa</h2><span class="pill">13 clases</span></div>
        <div class="box">${CLASES.map(([m,ic,L],k)=>`<div class="row"><span class="tile ${['','r','c'][k]}">${I(ic)}</span><span class="tx"><b>${m}</b><small>${L.length} clases</small></span><span class="prox vivo">En el Aula</span></div>`).join('')}</div>`;
    } else {
      const q=(LS('q')||'').toLowerCase(); const L=DROPS.filter(x=>!q||(x.titulo+' '+(x.categoria||'')+' '+(x.resumen||'')).toLowerCase().includes(q));
      const d0=L[0];
      cont=`<label class="buscar">${I('lupa')}<input id="v4q" placeholder="Buscá por tema" value="${esc(LS('q')||'')}"></label>
        ${d0?`<div class="dcard"><img src="/drops/img/drop-foto-${(d0.n%3)+1}.jpg" alt=""><div class="tx"><div class="kk">Drop #${d0.n} · ${esc(d0.categoria||'')}</div><h3>${esc(d0.titulo)}</h3>
          <div class="bts"><a class="bt n" href="${esc(d0.url)}" target="_blank" rel="noopener">${I('libro')}Leer</a>${d0.audio?`<a class="bt" href="${esc(d0.audio)}" target="_blank" rel="noopener">${I('auris')}Escuchar</a>`:''}</div></div></div>`:`<div class="box"><div class="vacio">No encontré drops con ese tema.</div></div>`}
        ${L.length>1?`<div class="box" style="margin-top:14px">${L.slice(1,6).map(x=>`<a class="row" href="${esc(x.url)}" target="_blank" rel="noopener"><span class="tile">${I('libro')}</span><span class="tx"><b>${esc(x.titulo)}</b><small>Drop #${x.n} · ${esc(x.categoria||'')}</small></span><span class="go">${I('chev')}</span></a>`).join('')}</div>`:''}
        <div class="tt"><h2>Explorá el archivo</h2><a class="lk" href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Ver todos ${I('chev')}</a></div>
        <div class="chips"><a href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Modelo de negocio</a><a href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Comunicación</a><a href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Publicidad</a><a href="https://semillaredes.com/drops/" target="_blank" rel="noopener">Estrategia</a></div>`;
    }
    return `<h1>Formación</h1><div class="seg"><button data-subf="drops" class="${SUBF==='drops'?'on':''}">Drops del viernes</button><button data-subf="clases" class="${SUBF==='clases'?'on':''}">Clases</button></div>${cont}`;
  }

  function scClase(id){
    const c=TODAS.find(x=>x.id===id)||TODAS[0], M=metricas(), U=M.U, H=hechas();
    const p=M.prom('ig_costo_follower'), v=U.ig_costo_follower, d=pct(v,p);
    return `<button class="vol" data-ir="formacion">${I('atras')}Volver a las clases</button>
      <div style="font-size:12.5px;font-weight:700;letter-spacing:1.3px;color:#4B4E25;text-transform:uppercase;margin-top:4px">${esc(c.m)} · Clase ${c.n} de ${TODAS.length}</div>
      <h1 style="margin-top:8px">${esc(c.t)}</h1>
      <div class="video" id="v4vid"><img src="https://img.youtube.com/vi/${c.id}/hqdefault.jpg" alt=""><button id="v4play" aria-label="Ver la clase">${I('play')}</button></div>
      <div class="tres"><button class="bt" data-prox="Resumen de la clase">${I('doc')}Resumen</button><button class="bt" data-prox="Ejercicio">${I('lista')}Ejercicio</button><button class="bt" data-prox="Plantilla">${I('grilla')}Plantilla</button></div>
      ${v!=null?`<div class="apl"><div class="kk">${I('barras')}APLICALO A TU PROYECTO</div><div class="row0"><div><div class="v"><small>${SIM()}</small>${nf(v,2)}</div><div class="l">Costo por seguidor</div></div>${d!=null?`<span class="chip ${d<=0?'':'mal'}">${I(d<=0?'baja':'sube')}${d>0?'+':''}${d}% vs. promedio</span>`:''}</div>
        <div class="pie"><span>Meta Ads · ${rango(M.desde,M.hasta)}</span>${CTA&&CTA.act?`<a href="https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${encodeURIComponent(CTA.act)}" target="_blank" rel="noopener">Ver mis campañas ${I('ext')}</a>`:''}</div></div>`:''}
      <button class="bt n" id="v4hecha" data-id="${c.id}" style="width:100%;margin-top:14px">${I('check')}${H.includes(c.id)?'Hecha · desmarcar':'Marcar como hecha'}</button>`;
  }

  function scCuenta(){
    const ini=INI();
    return `<button class="vol" data-ir="inicio">${I('atras')}Volver a Inicio</button><h1>Tu cuenta</h1>
      <div class="box perfil"><span class="avg">${esc(ini)}</span><span><b>${esc(SALUDO_LARGO())}</b><small>${esc((D.cliente||{}).nombre||'')}</small></span></div>
      <div class="tt"><h2>Plan y pagos</h2></div>
      <div class="box"><button class="row" data-prox="Tu plan"><span class="tile">${I('gorro')}</span><span class="tx"><b>Tu plan</b><small>Gestioná tu suscripción</small></span><span class="prox">Próximamente</span></button>
        <button class="row" data-prox="Historial de pagos"><span class="tile c">${I('billetera')}</span><span class="tx"><b>Historial de pagos</b><small>Mercado Pago</small></span><span class="go">${I('chev')}</span></button></div>
      <div class="tt"><h2>Conexiones y acceso</h2></div>
      <div class="box"><a class="row" href="/meta/?c=${encodeURIComponent(slug)}" target="_blank" rel="noopener"><span class="tile">${I('megafono')}</span><span class="tx"><b>Compartir tu publicidad de Meta</b><small>Para que tus anuncios entren solos al reporte</small></span><span class="go">${I('ext')}</span></a>
        <button class="row" id="v4cx"><span class="tile r">${I('link')}</span><span class="tx"><b>Redes conectadas</b><small>Instagram, Spotify, YouTube y Meta Ads</small></span><span class="go">${I('chev')}</span></button>
        <button class="row" data-prox="Datos de acceso"><span class="tile c">${I('persona')}</span><span class="tx"><b>Datos de acceso</b><small>Editá tus datos</small></span><span class="go">${I('chev')}</span></button>
        <button class="row" data-prox="Notificaciones"><span class="tile">${I('campana')}</span><span class="tx"><b>Notificaciones</b><small>Elegí qué avisos recibir</small></span><span class="go">${I('chev')}</span></button></div>
      <a class="salir" href="https://semillaredes.com/">Salir de la app ${I('salir')}</a>
      <p class="nota" style="text-align:left;margin-top:22px">SemillaIA · versión ${V22?'2.2':VER}</p>`;
  }
  const VER='4.0';
  const PERS={'semilla-redes':['Agus','AC','Agus Calcagno'],'berco-estudio':['María','MV','María Valiente'],'abel-maldonado':['Abel','AM','Abel Maldonado'],'alan-sutton':['Manu','ME','Manu Etchegaray'],
    'andrea-guedella':['Andrea','AG','Andrea Guedella'],'animales-del-rock':['Mariana','MT','Mariana Tavella'],'mavela':['Mariana','MT','Mariana Tavella'],'betsy-grinblat':['Betsy','BG','Betsy Grinblat'],
    'federico-andahazi':['Federico','FA','Federico Andahazi'],'felipe-gonzalez':['Felipe','FG','Felipe González'],'flor-del-valle':['Flor','FL','Flor Lanusse'],'flor-scott':['Flor','FS','Flor Scott'],
    'hernan-onirico':['Hernán','HO','Hernán Onírico'],'jimena-mercedes':['Jimena','JP','Jimena Pesado'],'koino':['Jeremías','KO','Koino'],'lara-fichera':['Lara','LF','Lara Fichera'],'lu-glass':['Lucila','LG','Lu Glass'],
    'maria-marta-crespo':['María Marta','MC','María Marta Crespo'],'silvina':['Silvina','SI','Silvina'],'sin-fronteras-duo':['Santiago','SE','Santiago Echeverria'],'spam-studio':['Lean','LP','Leandro Polack'],'yamila-beraja':['Yamila','YB','Yamila Beraja']};
  const NOMB=()=>String((D.cliente||{}).nombre||'').split('|')[0].trim();
  const INI=()=>{ if(PERS[slug]) return PERS[slug][1]; const w=NOMB().split(/\s+/).filter(x=>/^\p{L}/u.test(x)); return (w.length>1?w[0][0]+w[1][0]:(w[0]||'?').slice(0,2)).toUpperCase(); };
  const SALUDO=()=>{ if(PERS[slug]) return PERS[slug][0]; const n=NOMB(); return n===n.toUpperCase()?n.toLowerCase().replace(/(^|\s)\S/g,x=>x.toUpperCase()):n; };
  const SALUDO_LARGO=()=>PERS[slug]?PERS[slug][2]:NOMB();

  // ---------- armado ----------
  function pintar(){
    let r=$('#v4'); if(!r){ r=document.createElement('div'); r.id='v4'; document.body.appendChild(r); }
    const s5=V5&&!TAB.startsWith('clase:')?V5.sc(TAB):null;
    const sc=s5!=null?s5:TAB.startsWith('clase:')?scClase(TAB.slice(6)):TAB==='analisis'?scAnalisis():TAB==='cuenta'?scCuenta():TAB==='proyecto'?scProyecto():TAB==='metricas'?scMetricas():TAB==='formacion'?scFormacion():TAB==='shows'?scShows():TAB==='conv'?scConv():TAB==='stock'?scStock():scInicio();
    const nb=(V5&&V5.nav(TAB))||(TAB.startsWith('clase:')?'formacion':TAB==='analisis'?'metricas':TAB);
    const N=[['inicio','casa','Inicio'],['proyecto','carpeta','Proyecto'],['metricas','barras','Métricas'],['formacion',V22?'libro':'gorro','Formación']];
    const spl=document.getElementById('v4splash'); if(spl) spl.remove();
    const app=document.getElementById('app'), wr=document.querySelector('.wrap'); if(app&&wr&&!wr.contains(app)) wr.appendChild(app);   // 18/11: el panel completo vuelve a su lugar antes de reescribir
    const HJ=[].slice.call(r.children).filter(x=>x.classList&&x.classList.contains('hoja'));   // 02/12/2026: las hojas abiertas (el chat, un formulario) sobreviven al repintado; antes se cerraban solas cuando llegaban datos
    r.innerHTML=(V5?V5.hd():hd())+`<div class="sc on">${sc}</div>`+`<nav class="v4n" id="v3nav">${N.map(([k,ic,t])=>`<button data-ir="${k==='metricas'?'ia':k}" class="${nb===k?'on':''}"><span class="ic">${I(ic)}</span>${t}</button>`).join('')}</nav>`;
    HJ.forEach(x=>r.appendChild(x));
    if(V22){ const dd='1';   // 12/12 (Agus): Eupátridas queda con la opción 1 (Galería)
      r.className='v22 d'+dd; document.body.classList.add('b22'); ['1','2','3','4','5'].forEach(n=>document.body.classList.toggle('bd'+n,n===dd)); decorar22(r);
}
    eventos(r); if(V5) V5.eventos(r);
    if(TAB==='inicio'&&RECAP_VER()){ const sc=r.querySelector('.sc'); if(sc&&sc.firstElementChild){ sc.firstElementChild.insertAdjacentHTML('afterend',recapCard()); const b=r.querySelector('#v4recap'); if(b) b.onclick=recapAbrir; } }
    { const cf=r.querySelector('#c22f'); if(cf) cf.onsubmit=e=>{ e.preventDefault(); const t=cf.querySelector('#c22i').value.trim(); chat(); if(t) setTimeout(()=>{ const i=document.getElementById('v4ci'), f=document.getElementById('v4cf'); if(i&&f){ i.value=t; f.requestSubmit(); } },80); }; }
    const td=r.querySelector('#v4todo'); if(app&&td){ td.appendChild(app); app.classList.remove('oculto'); if(LS('todo')==='1') td.open=true; td.ontoggle=()=>LS('todo',td.open?'1':'0'); }   // 18/11 (Agus): las gráficas de antes (panel completo, como en la app 3)
  }
  function ir(t){ if(t==='ia') t='metricas'; TAB=t; if(!t.startsWith('clase:')) LS('tab',t); pintar(); window.scrollTo(0,0); window.SRE&&window.SRE('v4_'+t.split(':')[0],{}); }
  function hoja(titulo,html,al){ const h=document.createElement('div'); h.className='hoja'; h.innerHTML=`<div class="cj"><button class="cerrar" aria-label="Cerrar">×</button><h2>${titulo}</h2>${html}</div>`;
    $('#v4').appendChild(h); const c=()=>h.remove(); h.querySelector('.cerrar').onclick=c; h.onclick=e=>{ if(e.target===h) c(); }; if(al) al(h,c); return h; }
  function prox(t){ hoja(esc(t),`<p style="font-size:16px;line-height:24px;color:#4B4958">Esto está en camino. Va a aparecer acá apenas esté listo.</p><span class="prox">Próximamente</span>`); }
  async function recargar(){ const d=await rpc('sub_get',{p_slug:slug,p_k:tok}).catch(()=>null); if(d&&d.cliente){ D=d; window.__D=d; pintar(); } }

  function eventos(r){ { const bp=r.querySelector('#v4pausar'), bq=r.querySelector('#v4prender'); if(bp) bp.onclick=()=>pausaHoja('pausar'); if(bq) bq.onclick=()=>pausaHoja('prender'); }
    r.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>ir(b.dataset.ir));
    r.querySelectorAll('[data-prox]').forEach(b=>b.onclick=()=>prox(b.dataset.prox));
    { const lb=r.querySelector('#v4land'); if(lb) lb.onclick=async()=>{ lb.disabled=true; lb.textContent='Arrancando…'; window.SRE&&window.SRE('landing_crear',{}); let j=null;
        try{ j=await fetch(W+'/crear-landing',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:slug,k:tok})}).then(x=>x.json()); }catch(e){}
        WINFO.landing=(j&&j.ok)?(j.landing&&j.landing.estado?j.landing:{estado:'armando'}):{estado:'error',error:(j&&j.error)||'No pudimos arrancar. Probá de nuevo.'}; pintar(); };
      if((WINFO.landing||{}).estado==='armando') landSeguir(); }
    r.querySelectorAll('[data-red]').forEach(b=>b.onclick=()=>{ LS('red',b.dataset.red); pintar(); });
    r.querySelectorAll('[data-subm]').forEach(b=>b.onclick=()=>{ SUBM=b.dataset.subm; LS('subm',SUBM); pintar(); window.scrollTo(0,0); });
    r.querySelectorAll('[data-aula]').forEach(a=>a.onclick=()=>{ a.href=urlAula(); try{ window.SRE&&window.SRE('aula',{}); }catch(e){} });   // 31/12: entra al Aula con su sesión de la app
    r.querySelectorAll('[data-subf]').forEach(b=>b.onclick=()=>{ SUBF=b.dataset.subf; LS('subf2',SUBF); TAB='formacion'; LS('tab','formacion'); pintar(); window.scrollTo(0,0); });
    r.querySelectorAll('[data-clase]').forEach(b=>b.onclick=()=>ir('clase:'+b.dataset.clase));
    r.querySelectorAll('[data-mod]').forEach(b=>b.onclick=()=>{ LS('mod',LS('mod')===b.dataset.mod?'':b.dataset.mod); pintar(); });
    r.querySelectorAll('[data-dia]').forEach(b=>b.onclick=()=>{ DIA_SEL=b.dataset.dia; pintar(); });
    r.querySelectorAll('[data-sem]').forEach(b=>b.onclick=()=>{ const d=new Date((DIA_SEL||hoyISO())+'T12:00:00'); d.setDate(d.getDate()+Number(b.dataset.sem)); DIA_SEL=d.toISOString().slice(0,10); pintar(); });
    r.querySelectorAll('[data-hecha]').forEach(b=>b.onclick=async()=>{ const e=b.dataset.est; b.classList.toggle('ok',e==='hecha'); b.innerHTML=e==='hecha'?I('check'):''; const t=(D.tareas||[]).find(x=>x.id===b.dataset.hecha); if(t) t.estado=e;
      const x=await rpc('sub_tarea_cliente',{p_slug:slug,p_k:tok,p_id:b.dataset.hecha,p_estado:e}).catch(()=>null); setTimeout(x&&x.ok?recargar:pintar,450); });
    r.querySelectorAll('[data-tarea]').forEach(b=>b.onclick=()=>editarTarea(b.dataset.tarea));
    r.querySelectorAll('[data-agendar]').forEach(b=>b.onclick=()=>nuevaTarea(b.dataset.agendar));
    r.querySelectorAll('[data-wl]').forEach(b=>b.onclick=()=>{ if(b.disabled) return; WL_I=(WL_I==null?0:WL_I)+Number(b.dataset.wl); pintar(); });
    r.querySelectorAll('[data-hnueva]').forEach(b=>b.onclick=nuevaMeta); r.querySelectorAll('[data-hito]').forEach(b=>b.onclick=()=>verMeta(b.dataset.hito));
    const on=(id,f)=>{ const e=r.querySelector('#'+id); if(e) e.onclick=f; };
    on('v4an',()=>ir('analisis')); on('v4tarea',()=>nuevaTarea('')); on('v4chat',chat); on('v4fecha',nuevaFecha); on('v4bell',avisos); on('v4rep',()=>{ const x=document.querySelector('#v4rep .pt'); if(x) x.remove(); if(window.SR_REP) window.SR_REP.abrir(); }); on('v4cx',conexiones); on('v4mat',materiales); on('v4pls',playlistsSug); on('v4vtas',ventas); on('v4resv',reservas); on('v4stkg',guardarStock);
    on('v4nt',()=>nuevaTarea('')); on('v4vw',()=>{ LS('verwebs',LS('verwebs')==='1'?'0':'1'); pintar(); }); on('v4vh',()=>{ LS('verhechas',LS('verhechas')==='1'?'0':'1'); pintar(); });
    on('v4vt',()=>{ LS('vertodas',LS('vertodas')==='1'?'0':'1'); pintar(); });
    on('v4play',()=>{ const v=r.querySelector('#v4vid'); const id=TAB.slice(6); v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; });
    on('v4hecha',()=>{ const id=r.querySelector('#v4hecha').dataset.id, H=hechas(); const i=H.indexOf(id); if(i<0) H.push(id); else H.splice(i,1); LS('hechas',JSON.stringify(H)); pintar(); });
    const q=r.querySelector('#v4q'); if(q){ q.oninput=()=>{ LS('q',q.value); clearTimeout(q._t); q._t=setTimeout(()=>{ pintar(); const n=$('#v4q'); n.focus(); n.setSelectionRange(n.value.length,n.value.length); },350); }; }
  }
  // 26/11: recordatorio por WhatsApp (fecha, hora y repetición). Lo manda alarmas.py en la VM (WhatsApp + notificación).
  function bloqueAlarma(t){ const a=t&&t.alarma?hAR(t.alarma):null, r=(t&&t.alarma_repite)||'';
    return `<div class="alm"><p class="lb">${I('campana')}Recordatorio por WhatsApp</p><div class="g2"><input id="v4ad" type="date" aria-label="Día" value="${a?a.f:''}"><input id="v4ah" type="time" aria-label="Hora" value="${a?a.h:'10:00'}"></div>
      <select id="v4ar" aria-label="Repetir">${Object.keys(REPITE).map(k=>`<option value="${k}"${k===r?' selected':''}>${REPITE[k]}</option>`).join('')}</select>${a?'<button type="button" class="sac" id="v4as">Sacar recordatorio</button>':''}</div>`; }
  function leerAlarma(h){ const f=h.querySelector('#v4ad').value, hh=h.querySelector('#v4ah').value||'10:00'; return {al:f?f+'T'+hh+':00-03:00':null, rep:f?(h.querySelector('#v4ar').value||null):null}; }
  async function guardarAlarma(id,h,t){ const n=leerAlarma(h), prev=t&&t.alarma?new Date(t.alarma).getTime():null, now=n.al?new Date(n.al).getTime():null;
    if(prev===now&&((t&&t.alarma_repite)||null)===n.rep) return; await rpc('sub_tarea_alarma',{p_slug:slug,p_k:tok,p_id:id,p_alarma:n.al,p_repite:n.rep}).catch(()=>null); }
  function sacarAlarma(h){ const b=h.querySelector('#v4as'); if(b) b.onclick=()=>{ h.querySelector('#v4ad').value=''; b.remove(); }; }
  function nuevaTarea(t){ hoja('Nueva tarea',`<input id="v4tt" placeholder="¿Qué tenés que hacer?" value="${esc(t)}">${bloqueAlarma(null)}<button class="bt n" id="v4ok" style="width:100%">${I('mas')}Agregar a mis tareas</button>`,(h,c)=>{
      const i=h.querySelector('#v4tt'); setTimeout(()=>i.focus(),60);
      h.querySelector('#v4ok').onclick=async()=>{ const v=i.value.trim(); if(!v) return; h.querySelector('#v4ok').disabled=true; const x=await rpc('sub_tarea_cliente_alta',{p_slug:slug,p_k:tok,p_titulo:v}).catch(()=>null); if(x&&x.ok&&x.id) await guardarAlarma(x.id,h,null); c(); if(x&&x.ok){ recargar(); } }; }); }
  function editarTarea(id){ const t=(D.tareas||[]).find(x=>x.id===id); if(!t) return; const ok=t.estado==='hecha';
    hoja('Tarea',`<textarea id="v4et" rows="3">${esc(t.titulo)}</textarea>
      ${bloqueAlarma(t)}
      <button class="bt n" id="v4eg" style="width:100%">${I('check')}Guardar cambios</button>
      <div class="dos" style="margin-top:10px"><button class="bt" id="v4ee">${ok?'Marcar pendiente':'Marcar hecha'}</button><button class="bt" id="v4eb" style="color:var(--vino)">Borrar</button></div>`,(h,c)=>{
      const q=s=>h.querySelector(s); const fin=async()=>{ c(); await recargar(); }; sacarAlarma(h);
      q('#v4eg').onclick=async()=>{ const v=q('#v4et').value.trim(); if(!v) return; q('#v4eg').disabled=true;
        if(v!==t.titulo) await rpc('sub_tarea_editar',{p_slug:slug,p_k:tok,p_id:id,p_titulo:v}).catch(()=>null);
        await guardarAlarma(id,h,t);
        fin(); };
      q('#v4ee').onclick=async()=>{ q('#v4ee').disabled=true; await rpc('sub_tarea_cliente',{p_slug:slug,p_k:tok,p_id:id,p_estado:ok?'pendiente':'hecha'}).catch(()=>null); fin(); };
      q('#v4eb').onclick=async()=>{ const b=q('#v4eb'); if(!b.dataset.seg){ b.dataset.seg='1'; b.textContent='¿Seguro? Tocá para borrar'; return; } b.disabled=true; await rpc('sub_tarea_borrar',{p_slug:slug,p_k:tok,p_id:id}).catch(()=>null); fin(); }; }); }
  function nuevaFecha(){ hoja('Nueva fecha',`<input id="v4ff" type="date" value="${DIA_SEL||hoyISO()}"><input id="v4ft" placeholder="Qué pasa ese día (show, lanzamiento, clase…)"><button class="bt n" id="v4ok" style="width:100%">${I('cal')}Guardar en la agenda</button>`,(h,c)=>{
      h.querySelector('#v4ok').onclick=async()=>{ const f=h.querySelector('#v4ff').value, t=h.querySelector('#v4ft').value.trim(); if(!f||!t) return; h.querySelector('#v4ok').disabled=true;
        const x=await rpc('sub_fecha_guardar',{p_slug:slug,p_k:tok,p_fecha:f,p_titulo:t,p_url:null}).catch(()=>null); c(); if(x&&x.ok){ await cargarFechas(); pintar(); } }; }); }
  // 17/11: la carga de ventas sigue siendo la del panel clásico: se muestra dentro de una hoja y vuelve a su lugar al cerrar
  function ventas(){ const B=[...document.querySelectorAll('#app .ventaBox')], LOG=(D.cliente||{}).ventas_log_on||(D.ventas_log||[]).length; if(!B.length&&!LOG) return;
    const lugar=B.map(b=>{ const m=document.createComment('v4v'); b.parentNode.insertBefore(m,b); return m; });
    const mon=v=>v==null||v===''?'':(((D.cliente||{}).moneda||'USD')==='ARS'?'$ ':'USD ')+Number(v).toLocaleString('es-AR',{maximumFractionDigits:2});
    const lista=()=>{ const VL=D.ventas_log||[], tot=VL.reduce((s,x)=>s+Number(x.monto||0),0);
      return VL.length?`<p class="pie3" style="margin:0 2px 10px"><b>${VL.length}</b> ${VL.length===1?'venta':'ventas'}${tot?` · <b>${mon(tot)}</b>`:''}</p><div class="box">${VL.map(x=>`<div class="row"><span class="dia" style="background:var(--salvia);color:#4B4E25"><b style="color:#4B4E25;font-size:16px">${fC(x.fecha)}</b></span><span class="tx"><b>${esc(x.detalle||'Venta')}</b><small>${mon(x.monto)}</small></span><button class="go" data-bv="${x.id}" style="background:none;border:0;padding:6px;color:var(--vino);font-size:13px;font-weight:700">Borrar</button></div>`).join('')}</div>`
        :`<div class="box"><div class="vacio">Todavía no hay ventas anotadas. Sumá la primera acá abajo.</div></div>`; };
    const h=hoja('Tus ventas',`${LOG?`<div id="v4vl">${lista()}</div><div class="sub2">Agregar venta</div><input id="v4vf" type="date" value="${hoyISO()}"><input id="v4vd" placeholder="Qué se vendió (y a quién, si querés)"><input id="v4vm" inputmode="decimal" placeholder="Monto"><button class="bt n" id="v4vok" style="width:100%">${I('mas')}Agregar venta</button><p class="pie3" id="v4ver"></p>`:''}<div id="v4vb" class="v4clasico" style="margin-top:14px"></div>`);
    const c=h.querySelector('#v4vb'); B.forEach(b=>c.appendChild(b)); const q=x=>h.querySelector(x);
    const enl=()=>h.querySelectorAll('[data-bv]').forEach(b=>b.onclick=async()=>{ if(!b.dataset.seg){ b.dataset.seg='1'; b.textContent='¿Seguro?'; return; } b.disabled=true;
      const r=await rpc('sub_vlog_borrar',{p_slug:slug,p_k:tok,p_id:b.dataset.bv}).catch(()=>null); if(r&&r.ok){ D.ventas_log=(D.ventas_log||[]).filter(x=>String(x.id)!==b.dataset.bv); q('#v4vl').innerHTML=lista(); enl(); } });
    if(LOG){ enl(); q('#v4vok').onclick=async()=>{ const det=q('#v4vd').value.trim(), mt=q('#v4vm').value.trim().replace(/\./g,'').replace(',','.'); if(!det&&!mt){ q('#v4ver').textContent='Contanos qué se vendió o el monto.'; return; }
      q('#v4vok').disabled=true; const r=await rpc('sub_vlog_alta',{p_slug:slug,p_k:tok,p_fecha:q('#v4vf').value||null,p_detalle:det,p_monto:mt===''?null:Number(mt)}).catch(()=>null); q('#v4vok').disabled=false;
      if(!r||!r.ok){ q('#v4ver').textContent='No se pudo guardar. Probá de nuevo.'; return; }
      const d=await rpc('sub_get',{p_slug:slug,p_k:tok}).catch(()=>null); if(d&&d.cliente){ D.ventas_log=d.ventas_log; }
      q('#v4vd').value=''; q('#v4vm').value=''; q('#v4ver').textContent='Venta agregada ✓'; q('#v4vl').innerHTML=lista(); enl(); }; }
    const volver=()=>{ B.forEach((b,i)=>{ if(lugar[i].parentNode) lugar[i].parentNode.replaceChild(b,lugar[i]); }); };
    const ob=new MutationObserver(()=>{ if(!document.body.contains(h)){ volver(); ob.disconnect(); } }); ob.observe(h.parentNode,{childList:true}); }
  function playlistsSug(){ const it=(PLSget().items||[]);
    const card=(x,i)=>{ const ok=x.estado!=='pendiente'; return `<div class="box" style="margin-bottom:12px;padding:14px${ok?';opacity:.8':''}"><b>${esc(x.nombre)}</b>${x.estado==='aceptada'?' <span style="font-size:12px;color:#3d6b2e;font-weight:700">🎉 Te agregaron</span>':x.estado==='rechazada'?' <span style="font-size:12px;color:#7A1F3A;font-weight:700">Dijo que no</span>':ok?' <span style="font-size:12px;color:#3d6b2e;font-weight:700">✓ Contactada</span>':''}<small style="display:block;opacity:.7;margin:2px 0 6px">${esc(x.curador||'')}${x.seguidores?' · '+nf(x.seguidores)+' seguidores':''}</small>${x.motivo?`<p style="font-size:13px;margin:6px 0">${esc(x.motivo)}</p>`:''}<div style="font-size:12px;opacity:.65;margin:8px 0 4px">Mensaje (podés editarlo):</div><textarea data-pm="${i}" rows="6" style="width:100%;box-sizing:border-box;font:inherit;font-size:14px;line-height:1.4;padding:10px 12px;background:#F4F1EA;border:1px solid #ddd6c8;border-radius:10px;resize:vertical">${esc(x.mensaje)}</textarea><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="bt" href="${esc(x.link)}" target="_blank" rel="noopener" style="text-decoration:none">Escuchar</a><button class="bt n" data-pc="${i}">${x.email?'Contactar por Gmail':'Contactar por DM de Instagram'}</button></div><div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">${x.estado==='pendiente'?`<button class="bt" data-pe="${i}" data-v="contactada">Ya la contacté</button><button class="bt" data-pe="${i}" data-v="descartada" style="opacity:.7">No me sirve</button>`:x.estado==='contactada'?`<button class="bt n" data-pe="${i}" data-v="aceptada">Me agregaron 🎉</button><button class="bt" data-pe="${i}" data-v="rechazada">Dijo que no</button><button class="bt" data-pe="${i}" data-v="pendiente" style="opacity:.7">Deshacer</button>`:`<button class="bt" data-pe="${i}" data-v="contactada" style="opacity:.8">Volver a "contactada"</button><button class="bt" data-pe="${i}" data-v="pendiente" style="opacity:.7">Deshacer</button>`}</div><p class="pie3" id="pcm${i}"></p></div>`; };
    hoja('Playlists para vos',`<p style="font-size:14px;margin:0 0 12px">Estos curadores encajan con tu música. Tocá <b>Contactar</b>, mandá el mensaje y después marcá <b>Ya la contacté</b>. Si te agregan, tocá <b>Me agregaron</b>. Si alguna no va con vos, tocá <b>No me sirve</b>: así aprendemos qué buscarte.</p><div id="v4pll"></div>`,(h)=>{
      const L=h.querySelector('#v4pll');
      const pinta=()=>{ L.innerHTML=it.filter(x=>x.estado!=='descartada').length?it.map((x,i)=>x.estado==='descartada'?'':card(x,i)).join(''):'<div class="box"><div class="vacio">Por ahora no hay playlists nuevas. Te avisamos cuando haya.</div></div>'; enlaza(); };
      const enlaza=()=>{
        L.querySelectorAll('[data-pm]').forEach(t=>t.oninput=()=>{ it[+t.dataset.pm].mensaje=t.value; });
        L.querySelectorAll('[data-pc]').forEach(b=>b.onclick=async()=>{ const i=+b.dataset.pc, x=it[i], m=L.querySelector('#pcm'+i), msg=x.mensaje;
          if(x.email){ window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(x.email)+'&su='+encodeURIComponent(x.asunto||'')+'&body='+encodeURIComponent(msg),'_blank'); m.textContent='Se abrió Gmail con el mensaje listo. Cuando lo mandes, tocá "Ya la contacté".'; }
          else { let ok=false; try{ await navigator.clipboard.writeText(msg); ok=true; }catch(e){}
            window.open('https://ig.me/m/'+String(x.instagram||'').replace('@',''),'_blank'); m.textContent=ok?'Se abrió el DM y el mensaje está copiado: pegalo y enviá. Después tocá "Ya la contacté".':'Se abrió el DM: copiá el mensaje de arriba y pegalo.'; } });
        L.querySelectorAll('[data-pe]').forEach(b=>b.onclick=async()=>{ const i=+b.dataset.pe, v=b.dataset.v; it[i].estado=v; pinta();
          rpc('sub_playlist_marcar',{p_slug:slug,p_k:tok,p_id:it[i].id,p_estado:v}).catch(()=>null);
          fetch(W+'/aprobar',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({c:slug,k:tok,p:'Playlists',item:String(it[i].nombre||'').slice(0,120),decision:v==='contactada'?'si':v==='descartada'?'no':'deshizo',silencio:true,nota:[it[i].curador,it[i].seguidores?it[i].seguidores+' seguidores':'',it[i].motivo].filter(Boolean).join(' · ').slice(0,900)})}).catch(()=>{}); }); };
      pinta(); }); }
  function materiales(){ const href=u=>{ u=String(u||'').trim(); return !u?'#':/^https?:\/\//i.test(u)?u:'https://'+u; };
    const lista=()=>{ const A=D.activos||[]; return A.length?`<div class="box">${A.map(a=>`<div class="row"><span class="tile">${I(a.tipo==='link'||a.url?'link':'folder')}</span><a class="tx" href="${esc(href(a.url))}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><b>${esc(a.titulo||'Material')}</b><small>${esc(a.descripcion||String(a.url||'').replace(/^https?:\/\//,''))}</small></a><button class="go" data-borra="${a.id}" aria-label="Borrar" style="background:none;border:0;padding:6px;color:var(--vino);font-size:13px;font-weight:700">Borrar</button></div>`).join('')}</div>`:`<div class="box"><div class="vacio">Todavía no hay materiales. Sumá links a tus fotos, logos, planillas o carpetas de Drive.</div></div>`; };
    hoja('Materiales',`<div id="v4ml">${lista()}</div>
      <div class="sub2">Agregar material</div>
      <input id="v4mt" placeholder="Nombre (ej.: Fotos de prensa)"><input id="v4mu" placeholder="Link (Drive, Dropbox, web…)" inputmode="url" autocapitalize="off"><input id="v4md" placeholder="Nota (opcional)">
      <button class="bt n" id="v4mok" style="width:100%">${I('mas')}Agregar material</button><p class="pie3" id="v4mer"></p>`,(h)=>{
      const q=x=>h.querySelector(x);
      const enlazar=()=>h.querySelectorAll('[data-borra]').forEach(b=>b.onclick=async()=>{ if(!b.dataset.seg){ b.dataset.seg='1'; b.textContent='¿Seguro?'; return; } b.disabled=true;
        await rpc('sub_activo_cliente_borrar',{p_slug:slug,p_k:tok,p_id:b.dataset.borra}).catch(()=>null); D.activos=(D.activos||[]).filter(a=>a.id!==b.dataset.borra); q('#v4ml').innerHTML=lista(); enlazar(); });
      enlazar();
      q('#v4mok').onclick=async()=>{ const t=q('#v4mt').value.trim(), u=q('#v4mu').value.trim(), de=q('#v4md').value.trim(); if(!t){ q('#v4mer').textContent='Ponele un nombre.'; return; }
        q('#v4mok').disabled=true; const r=await rpc('sub_activo_cliente_alta',{p_slug:slug,p_k:tok,p_titulo:t,p_url:u?href(u):null,p_descripcion:de||null}).catch(()=>null);
        q('#v4mok').disabled=false; if(!r||r.error){ q('#v4mer').textContent='No se pudo guardar. Probá de nuevo.'; return; }
        const d=await rpc('sub_get',{p_slug:slug,p_k:tok}).catch(()=>null); if(d&&d.cliente){ D=d; window.__D=d; }
        q('#v4mt').value=''; q('#v4mu').value=''; q('#v4md').value=''; q('#v4mer').textContent='Agregado ✓'; q('#v4ml').innerHTML=lista(); enlazar(); };
    }); }
  function avisos(){ hoja('Avisos',NOT.length?`<div class="box">${NOT.slice(0,12).map(n=>`<div class="row"><span class="tile">${I('campana')}</span><span class="tx"><b>${esc(n.titulo||'')}</b><small>${esc(n.texto||'')}</small></span></div>`).join('')}</div>`:`<div class="box"><div class="vacio">No tenés avisos nuevos.</div></div>`);
    if(NOT.some(n=>!n.leida)) rpc('sub_notifs_leer',{p_slug:slug,p_k:tok}).then(()=>{ NOT.forEach(n=>n.leida=true); }).catch(()=>{}); }
  function conexiones(){ hoja('Redes conectadas','<div id="v4cxm"></div>',h=>{ const ir=()=>window.SRConexiones.montar(h.querySelector('#v4cxm'),{slug,k:tok,plegado:false});
      if(window.SRConexiones) ir(); else { const s=document.createElement('script'); s.src='/conexiones.js?v='+(window.SR_VER||Date.now()); s.onload=ir; document.head.appendChild(s); } }); }
  // 18/11: burbuja flotante de SemillaIA (se puede arrastrar; tocarla abre el chat). Vive fuera de #v4 para no perderse al repintar.
  // 02/12/2026: links tocables en el chat; la vista previa de un cambio de web se muestra como botón
  function v4lk(t){ return t.replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)]/g,u=>{ const prev=/\/web\/prev\//.test(u), pag=!prev, ed=pag&&!!v4web(u); let h=u; try{ h=new URL(u.replace(/&amp;/g,'&')).hostname.replace(/^www\./,'')+(new URL(u.replace(/&amp;/g,'&')).pathname.length>1?'/…':''); }catch(e){}
    return `<a href="${u}" target="_blank" rel="noopener" class="${prev||pag?'v4prev':'v4a'}">${prev?'Ver cómo queda ↗':ed?'Abrir y editar la página ↗':'Abrir '+h+' ↗'}</a>`; }); }
  function burbuja(){ if(document.getElementById('v4fab')) return; const b=document.createElement('button'); b.id='v4fab'; b.setAttribute('aria-label','Hablar con SemillaIA');
    b.innerHTML='<img src="/assets/icono-semillaia-192.png" alt="">';
    const st=document.createElement('style'); st.textContent=`#v4fab{position:fixed;z-index:40;width:60px;height:60px;border-radius:50%;border:3px solid #fff;padding:0;background:#1E2350;box-shadow:0 6px 18px rgba(30,35,80,.28);cursor:grab;touch-action:none;overflow:hidden;right:16px;bottom:calc(104px + env(safe-area-inset-bottom,0px))}
      #v4fab img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}#v4fab.mov{cursor:grabbing;transform:scale(1.06)}
      /* 02/12/2026 (pedido Agus): botones de SemillaIA animados */
      @keyframes v4lat{0%,100%{box-shadow:0 6px 18px rgba(30,35,80,.28),0 0 0 0 rgba(233,107,160,.6)}65%{box-shadow:0 6px 18px rgba(30,35,80,.28),0 0 0 14px rgba(233,107,160,0)}}
      @keyframes v4flo{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
      @keyframes v4sal{0%,78%,100%{transform:rotate(0) scale(1)}84%{transform:rotate(-12deg) scale(1.15)}92%{transform:rotate(10deg) scale(1.15)}}
      @keyframes v4pun{0%,70%,100%{opacity:.25;transform:translateY(0)}35%{opacity:1;transform:translateY(-3px)}}
      #v4fab{animation:v4lat 2.6s ease-out infinite,v4flo 3.4s ease-in-out infinite}#v4fab.mov{animation:none}
      #v4chat svg{animation:v4sal 3.2s ease-in-out infinite;transform-origin:50% 80%}
      .v4esp{display:inline-flex;gap:5px;align-items:center}.v4esp i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:v4pun 1.1s ease-in-out infinite}.v4esp i:nth-child(2){animation-delay:.18s}.v4esp i:nth-child(3){animation-delay:.36s}
      #v4ver{position:fixed;inset:0;z-index:90;background:#F4EFEA;display:flex;flex-direction:column}#v4ver .b{padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px;background:#1E2350;display:flex;align-items:center;gap:12px}#v4ver .b span{color:#fff;font-size:12.5px;line-height:16px;opacity:.9}body.v4enweb #v4fab{z-index:94}body.v4enweb #v4 .hoja{z-index:95}#v4ver .b button{flex:none}#v4ver .b button{border:0;background:#fff;color:#1E2350;font:600 15px/1 inherit;padding:11px 16px;border-radius:12px}#v4ver iframe{flex:1;width:100%;border:0;background:#fff}
      #v4 .chatf button.adj{width:48px;background:#fff;color:#1E2350;border:1px solid #E3DCD2}
      #v4 .adjs{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 8px}#v4 .adjs:empty{display:none}#v4 .adjs .aj{position:relative;width:58px;height:58px;border-radius:12px;overflow:hidden;background:#EDE7DF;display:grid;place-items:center;color:#1E2350}
      #v4 .adjs .aj img{width:100%;height:100%;object-fit:cover;display:block}#v4 .adjs .aj button{position:absolute;top:2px;right:2px;width:22px;height:22px;border-radius:50%;border:0;background:rgba(30,35,80,.85);color:#fff;font:700 14px/1 inherit;padding:0}
      #v4 .adjs .av{font-size:13px;color:#8A3B4A;flex-basis:100%}.msg .mf{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px}.msg .mf img{width:84px;height:84px;object-fit:cover;border-radius:10px;display:block}
      .msg .cw{display:block;font-size:11px;letter-spacing:.04em;text-transform:uppercase;opacity:.55;margin-bottom:3px}.msg a.v4a{color:inherit;text-decoration:underline}.msg a.v4prev{display:inline-block;margin:8px 0 2px;padding:10px 16px;border-radius:12px;background:#1E2350;color:#fff;font-weight:600;text-decoration:none}
      @media (prefers-reduced-motion:reduce){#v4fab,#v4chat svg,.v4esp i{animation:none}}`; document.head.appendChild(st);
    document.body.appendChild(b);
    const lim=(x,y)=>[Math.max(8,Math.min(innerWidth-68,x)),Math.max(70,Math.min(innerHeight-150,y))];
    const poner=(x,y)=>{ [x,y]=lim(x,y); b.style.left=x+'px'; b.style.top=y+'px'; b.style.right='auto'; b.style.bottom='auto'; };
    try{ const g=JSON.parse(LS('fab')||'null'); if(g) poner(g[0]*innerWidth,g[1]*innerHeight); }catch(e){}
    let d=null;
    b.addEventListener('pointerdown',e=>{ const r=b.getBoundingClientRect(); d={x:e.clientX,y:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,m:false}; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove',e=>{ if(!d) return; if(!d.m&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<8) return; d.m=true; b.classList.add('mov'); poner(e.clientX-d.ox,e.clientY-d.oy); });
    b.addEventListener('pointerup',e=>{ if(!d) return; const m=d.m; d=null; b.classList.remove('mov');
      if(m){ const r=b.getBoundingClientRect(); const x=r.left+30<innerWidth/2?12:innerWidth-72; poner(x,r.top); LS('fab',JSON.stringify([x/innerWidth,r.top/innerHeight])); } else chat(); });
    b.addEventListener('pointercancel',()=>{ d=null; b.classList.remove('mov'); });
    addEventListener('resize',()=>{ const r=b.getBoundingClientRect(); if(b.style.left) poner(r.left,r.top); }); }
  // 02/12/2026: el chat no se pierde si la app se recarga (se guarda 12 h) y los links se abren ADENTRO de la app, sin salir del chat
  function chatGuardar(){ LS('chat',JSON.stringify({t:Date.now(),m:CHAT.slice(-40)})); }
  function chatCargar(){ try{ const j=JSON.parse(LS('chat')||'null'); if(j&&Date.now()-j.t<12*3600e3&&Array.isArray(j.m)&&j.m.length) CHAT=j.m; }catch(e){} }
  // 02/12/2026 (pedido Agus): las páginas del proyecto se abren en MODO EDICIÓN adentro de la app (se tocan los textos y las fotos como en un documento), con «Volver al chat» siempre a mano.
  // Al volver al chat la página queda abierta por detrás: no se pierden los cambios sin publicar.
  const v4n=u=>String(u||'').replace(/&amp;/g,'&').split('#')[0].split('?')[0].replace(/^https?:\/\/(www\.)?/,'').replace(/\/(index\.html)?$/,'').toLowerCase();
  function v4web(u){ const n=v4n(u); return (WEBS||[]).find(w=>w.url&&v4n(w.url)===n)||null; }
  // 02/12/2026 (pedido Agus): UN SOLO CHAT. Con la página abierta en edición, el chat sigue siendo este (la burbuja queda encima) y los cambios que arma se aplican en la página abierta.
  const visor=()=>{ const o=document.getElementById('v4ver'); return o&&o.style.display!=='none'?o:null; };
  const cerrarChat=()=>{ const m=document.getElementById('v4ms'); if(m){ const h=m.closest('.hoja'); if(h) h.remove(); } };
  function visorVer(o,si){ o.style.display=si?'':'none'; document.body.classList.toggle('v4enweb',!!si); }
  function alVisor(msg,espera){ const o=visor(), f=o&&o._w&&o.querySelector('iframe'); if(!f) return Promise.resolve(null);
    return new Promise(ok=>{ const id='m'+Date.now()+Math.random().toString(36).slice(2,6); let t=null;
      const fn=e=>{ if(e.source===f.contentWindow&&e.data&&e.data.id===id){ removeEventListener('message',fn); clearTimeout(t); ok(e.data); } };
      addEventListener('message',fn); t=setTimeout(()=>{ removeEventListener('message',fn); ok(null); },espera||1800);
      try{ f.contentWindow.postMessage(Object.assign({id},msg),new URL(f.src).origin); }catch(e){ removeEventListener('message',fn); clearTimeout(t); ok(null); } }); }
  function v4ver(u){ u=String(u).replace(/&amp;/g,'&'); const w=v4web(u), clave=w?('web:'+w.url):u; let o=document.getElementById('v4ver'); cerrarChat();
    if(o&&o.dataset.u===clave){ visorVer(o,true); return; } if(o) o.remove();
    const src=w?(w.url+(w.url.includes('?')?'&':'?')+'editar='+encodeURIComponent(w.slug||slug)+'&k='+encodeURIComponent(tok)+'&app=1'):u;
    o=document.createElement('div'); o.id='v4ver'; o.dataset.u=clave; o._w=w||null;
    o.innerHTML=`<div class="b"><button type="button">← Volver</button>${w?'<span>Tocá un texto o una foto para cambiarlo, o pedíselo a SemillaIA</span>':''}</div><iframe src="${esc(src)}" allow="microphone; clipboard-read; clipboard-write"></iframe>`;
    o.querySelector('button').onclick=()=>{ visorVer(o,false); chat(); }; document.body.appendChild(o); visorVer(o,true); }
  // 02/12/2026 (pedido Agus): la conversación vive en el servidor: es la misma en cualquier dispositivo y la misma que el WhatsApp de Semilla.
  let CHAT_T=0, chatPintar=null, CHAT_OCU=false;
  async function chatServidor(){ if(CHAT_OCU) return; try{ const j=await fetch(W+'/chat-hist?c='+encodeURIComponent(slug)+'&k='+encodeURIComponent(tok),{cache:'no-store'}).then(r=>r.ok?r.json():null);
      if(!CHAT_OCU&&j&&Array.isArray(j.mensajes)&&j.mensajes.length){ const hola=CHAT[0]&&CHAT[0].hola?CHAT[0]:{rol:'ia',hola:1,texto:`Hola ${SALUDO()}, soy SemillaIA. ¿En qué te ayudo?`};
        CHAT=[hola].concat(j.mensajes.map(m=>({rol:m.rol==='ia'?'ia':'yo',texto:m.texto,fotos:m.fotos,canal:m.canal}))); CHAT_T=Date.now(); chatGuardar(); if(chatPintar) chatPintar(); } }catch(e){} }
  function chat(){ if(document.getElementById('v4ms')) return; if(!CHAT.length) chatCargar(); if(!CHAT.length) CHAT.push({rol:'ia',hola:1,texto:`Hola ${SALUDO()}, soy SemillaIA. ¿En qué te ayudo?`});
    hoja('SemillaIA',`<div class="msgs" id="v4ms"></div><div class="adjs" id="v4cft"></div><form class="chatf" id="v4cf"><input type="file" id="v4cfi" accept="image/*" multiple hidden><button type="button" class="adj" id="v4cfb" aria-label="Adjuntar imagen">${I('imagen')}</button><input id="v4ci" placeholder="Preguntame lo que quieras" autocomplete="off"><button aria-label="Enviar">${I('flecha')}</button></form>`,h=>{
      const ms=h.querySelector('#v4ms'); let esp=false;
      const p=()=>{ ms.innerHTML=CHAT.map(m=>`<div class="msg ${m.rol==='ia'?'ia':'yo'}">${m.canal==='wa'?'<span class="cw">por WhatsApp</span>':''}${(m.fotos||[]).length?`<span class="mf">${m.fotos.map(f=>`<img src="${W}/foto/${encodeURIComponent(slug)}/${encodeURIComponent(f)}" alt="">`).join('')}</span>`:''}${v4lk(esc(m.texto))}</div>`).join('')+(esp?'<div class="msg ia"><span class="v4esp"><i></i><i></i><i></i></span></div>':''); ms.scrollTop=ms.scrollHeight; }; p(); LS('chatAb',String(Date.now())); chatPintar=()=>{ if(document.body.contains(ms)&&!esp) p(); }; if(Date.now()-CHAT_T>8000) chatServidor();
      ms.onclick=e=>{ const a=e.target.closest('a'); if(a){ e.preventDefault(); v4ver(a.href); } };
      h.querySelector('.cerrar').addEventListener('click',()=>LS('chatAb','0')); h.addEventListener('click',e=>{ if(e.target===h) LS('chatAb','0'); });
      // 02/12/2026 (pedido Agus): imágenes adjuntas en el chat (hasta 4 por mensaje; se achican antes de subir)
      let ADJ=[], subiendo=0; const tira=h.querySelector('#v4cft'), fi=h.querySelector('#v4cfi');
      const achicar=(f,max)=>new Promise((ok,mal)=>{ const im=new Image(); im.onload=()=>{ let w=im.naturalWidth,hh=im.naturalHeight; const k=Math.min(1,max/Math.max(w,hh)); w=Math.round(w*k); hh=Math.round(hh*k);
        const cv=document.createElement('canvas'); cv.width=w; cv.height=hh; cv.getContext('2d').drawImage(im,0,0,w,hh); URL.revokeObjectURL(im.src); ok(cv.toDataURL('image/jpeg',.85)); }; im.onerror=mal; im.src=URL.createObjectURL(f); });
      const pintarAdj=(aviso)=>{ tira.innerHTML=ADJ.map((a,n)=>`<span class="aj"><img src="${a.url}" alt=""><button type="button" data-q="${n}" aria-label="Quitar">×</button></span>`).join('')+(subiendo?'<span class="aj sub"><span class="v4esp"><i></i><i></i><i></i></span></span>':'')+(aviso?`<span class="av">${esc(aviso)}</span>`:'');
        tira.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ ADJ.splice(+b.dataset.q,1); pintarAdj(); }); };
      h.querySelector('#v4cfb').onclick=()=>fi.click();
      fi.onchange=async()=>{ const fs=[].slice.call(fi.files||[]).filter(f=>/^image\//.test(f.type)||/\.(heic|heif|jpe?g|png|webp)$/i.test(f.name)); fi.value=''; let aviso='';
        for(const f of fs){ if(ADJ.length+subiendo>=4){ aviso='Hasta 4 imágenes por mensaje.'; break; } subiendo++; pintarAdj();
          try{ const b64=await achicar(f,1600); const r=await fetch(W+'/foto',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({c:slug,k:tok,nombre:f.name,b64})}).then(x=>x.json());
            if(r&&r.ok) ADJ.push({foto:r.foto,url:r.url}); else aviso='No pude subir una imagen. Probá de nuevo.'; }catch(er){ aviso='No pude leer esa imagen. Probá con otra o con una captura.'; }
          subiendo--; pintarAdj(aviso); } };
      h.querySelector('#v4cf').onsubmit=async e=>{ e.preventDefault(); const i=h.querySelector('#v4ci'), t=i.value.trim(); if((!t&&!ADJ.length)||esp||subiendo) return; i.value=''; const fts=ADJ.map(a=>a.foto); ADJ=[]; pintarAdj(); CHAT_OCU=true; CHAT.push(fts.length?{rol:'yo',texto:t||'(te mando esta imagen)',fotos:fts}:{rol:'yo',texto:t}); chatGuardar(); LS('chatAb',String(Date.now())); esp=true; p();
        const ov=visor(), wab=ov&&ov._w?ov._w:null, pg=wab?await alVisor({sr:'pagina'}):null;
        let x=null; try{ x=await fetch(W+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({c:slug,k:tok,mensajes:CHAT.slice(1)},wab?{web_abierta:wab.id,pagina:(pg&&pg.pagina)||'',extras:(pg&&pg.extras)||{}}:{}))}).then(r=>r.json()); }catch(er){}
        if(x&&x.cambios&&x.cambios.length&&visor()&&visor()._w&&visor()._w.id===x.web){ alVisor({sr:'aplicar',cambios:x.cambios},2500).then(r=>{ if(r&&r.n) setTimeout(cerrarChat,2600); }); }
        esp=false; CHAT.push({rol:'ia',texto:(x&&x.respuesta)||'Ahora no pude responder. Probá de nuevo en un ratito.'}); CHAT_OCU=false; CHAT_T=Date.now(); chatGuardar(); p(); }; }); }

  async function cargarFechas(){ const r=await rpc('sub_fechas_get',{p_slug:slug,p_k:tok}).catch(()=>null); FECHAS=(r&&r.fechas)||[]; }
  function cargarResto(){
    const k=encodeURIComponent(tok), c=encodeURIComponent(slug);
    Promise.all([
      fetch('/drops/ultimos.json?v='+new Date().toISOString().slice(0,13)).then(r=>r.ok?r.json():null).then(j=>{ DROPS=(j&&j.drops)||[]; }).catch(()=>{}),
      fetch(W+'/tarjeta.json?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ TJ=j; }).catch(()=>{}),
      fetch(W+'/cuenta?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ CTA=j; }).catch(()=>{}),
      fetch(W+'/estado?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ WINFO=j||{}; WEBS=((j&&j.webs)||[]).filter(w=>!w.externa); }).catch(()=>{}),
      rpc('sub_notifs_get',{p_slug:slug,p_k:tok}).then(j=>{ NOT=(j&&j.notifs)||[]; }).catch(()=>{}),
      fetch(W+'/stock?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ STK=j; }).catch(()=>{}),
      fetch(W+'/contactos?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ CONT=j; }).catch(()=>{}),
      fetch(W+'/convocatorias?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ CONV=j&&j.hay?j:null; CONVA=(j&&j.agente)||null; }).catch(()=>{}),   // 10/12: skill Convocatorias (en prueba)
      fetch(W+'/uso?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ USOW=j&&j.web; USOD=(j&&j.detalle)||[]; }).catch(()=>{}),
      V22?fetch(W+'/reunion?c='+c+'&k='+k).then(r=>r.ok?r.json():null).then(j=>{ REU22=(j&&j.proxima)||null; }).catch(()=>{}):null,
      cargarFechas()
    ]).then(pintar);
  }

  window.V3=function(d){
    D=d; V22=['eupatridas','eupatridas-1','sin-fronteras-duo-2'].includes(slug);
    if(slug==='sin-fronteras-duo-2') window.IC23=1;
    if(!V5&&window.V5F&&slug==='sin-fronteras-duo-2'){ try{ V5=window.V5F({get D(){return D;},get FECHAS(){return FECHAS;},get NOT(){return NOT;},get WEBS(){return WEBS;},get REU(){return REU22;},slug,metas,icMeta22,catTarea22,ir,metricas,nf,esc,I,ic22,LS,INI,hoyISO,pintar,conexiones,scProyecto,scMetricas,scFormacion,bloqueCuenta}); }catch(e){ V5=null; } }
    if(!document.getElementById('v4css')){ const st=document.createElement('style'); st.id='v4css'; st.textContent=CSS+CSSRC; if(RECAP_VER()){ const f3=document.createElement('link'); f3.rel='stylesheet'; f3.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&display=swap'; document.head.appendChild(f3); } document.head.appendChild(st);
      const f=document.createElement('link'); f.rel='stylesheet'; f.href='https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Playfair+Display:wght@700&display=swap'; document.head.appendChild(f);
      if(V22){ const s2=document.createElement('style'); s2.id='v22css'; s2.textContent=CSS22; document.head.appendChild(s2); const f2=document.createElement('link'); f2.rel='stylesheet'; f2.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Playfair+Display:ital,wght@1,800&display=swap'; document.head.appendChild(f2); } }
    if(V5&&!document.getElementById('v5css')){ const s5=document.createElement('style'); s5.id='v5css'; s5.textContent=V5.css; document.head.appendChild(s5); const f5=document.createElement('link'); f5.rel='stylesheet'; f5.href='https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,700;0,800;1,800&family=Inter:ital,wght@0,400;0,600;0,800;1,800&display=swap'; document.head.appendChild(f5); const m5=document.createElement('link'); m5.rel='stylesheet'; m5.href='/assets/marca/marca.css?v=1'; document.head.insertBefore(m5,s5); }
    document.body.classList.add('v4');
    if(!(V5&&V5.ok(TAB))&&['inicio','proyecto','metricas','formacion','cuenta','analisis','stock'].indexOf(TAB)<0) TAB='inicio';
    pintar(); cargarResto(); burbuja();
    if(!window.__rcAuto){ window.__rcAuto=1; setTimeout(()=>{ try{ if(RECAP_VER()&&LS('recap_visto')!=='1'&&!document.getElementById('rc26')&&!document.querySelector('.tjFondo,.repFondo:not(.oculto)')) recapInvita();   /* 25/12: no tapa el reporte */ }catch(e){} },2500); }   // 14/12: el Recap se abre solo al entrar hasta que lo vea completo try{ const ab=+LS('chatAb')||0; if(location.hash==='#chat'||(ab&&Date.now()-ab<15*60e3)) setTimeout(chat,400); }catch(e){}
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&document.getElementById('v4ms')) chatServidor(); });
    if(location.hash==='#ventas'&&!window.__v4v){ window.__v4v=1; setTimeout(()=>{ TAB='proyecto'; pintar(); ventas(); },1200); }
  };
})();
