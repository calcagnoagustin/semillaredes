/* Semilla IA 2.2 · capa de diseño nuevo (16/12/2026, Agus + ChatGPT): collage, hitos con presencia y campañas navegables
   (campaña -> contenidos y públicos -> anuncio). Por ahora SOLO en el perfil de prueba sin-fronteras-duo-2.
   La carga app4.js (window.V5F) y le pasa sus funciones; los datos de campañas salen de sub_campanas tipo 'v5' (v5_campanas.py en la VM). */
window.V5F=function(A){
  const nf=A.nf, esc=A.esc, I=A.I, ic22=A.ic22;
  const S={per:A.LS('v5per')||'u30', pau:false};
  const PER={u7:'7 días',u30:'30 días',total:'Desde el inicio'}, PERL={u7:'últimos 7 días',u30:'últimos 30 días',total:'desde el inicio'};
  const V=()=>{ const k=((A.D&&A.D.campanas)||[]).find(z=>(z.metricas||{}).tipo==='v5'); return k&&(k.metricas.campanas||[]).length?k.metricas:null; };
  const mon=()=>((V()||{}).moneda||'USD')==='USD'?'USD ':'$ ';
  const pl=(v,d)=>v==null?'—':mon()+nf(v,d!=null?d:(Math.abs(v)>=100?0:2));
  const cap=s=>String(s||'').charAt(0).toUpperCase()+String(s||'').slice(1);
  const fdm=x=>x?String(x).slice(8,10)+'/'+String(x).slice(5,7):'';
  const MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const fLarga=x=>{ if(!x) return ''; const d=new Date(String(x).slice(0,10)+'T12:00:00'); return d.getDate()+' de '+MESL[d.getMonth()]+(d.getFullYear()!==new Date().getFullYear()?' de '+d.getFullYear():''); };
  const camp=id=>((V()||{}).campanas||[]).find(c=>c.id===id);
  const plural=(n,s,p)=>nf(n)+' '+(n===1?s:(p||s+'s'));

  // ---------- piezas ----------
  const ESTR=c=>`<svg class="es5" viewBox="0 0 200 200" aria-hidden="true"><polygon fill="${c||'#E9806E'}" points="100,0 116,62 168,22 136,78 200,82 140,106 190,150 128,132 138,198 100,142 62,198 72,132 10,150 60,106 0,82 64,78 32,22 84,62"/></svg>`;
  /* 23/12 (Agus): los recortes son los de la lámina «Sistema visual cultural · Opción 3», tal cual (img/lam3) */
  const L3='/img/lam3/', V3='?v=1';
  const LAM3={'tu-proyecto':'proyecto','metricas':'metricas','campanas':'campanas','metas-cumplidas':'crecimiento','formacion':'notas','ventas-meta':'campanas','consultas':'campanas','seguidores-instagram':'audiencia','shows-y-entradas':'shows'};
  const arte3=art=>art==='estatua'?`<div class="ar5 co"><img src="${L3}h-bowie.webp${V3}" alt=""></div>`:art==='reunion-con-agus'?`<div class="ar5 co mg"><img src="${L3}h-magritte.webp${V3}" alt=""></div>`:LAM3[art]?`<div class="ar5 tira"><img src="${L3}g-${LAM3[art]}.webp${V3}" alt=""></div>`:`<div class="ar5 ic">${ESTR()}<i class="mo5"></i>${ic22(art,'ai5')}</div>`;
  const IC12={folder:'<path d="M3 7.5a2 2 0 0 1 2-2h4.2l2 2.2H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',bars:'<path d="M6 20v-6M12 20V9M18 20V4"/>',users:'<circle cx="9" cy="8" r="3.4"/><path d="M2.6 20c0-3.5 2.8-5.8 6.4-5.8s6.4 2.3 6.4 5.8"/><path d="M15.6 4.9a3.2 3.2 0 0 1 0 6.2M17.8 14.5c2.2.6 3.7 2.4 3.7 5.1"/>',music:'<path d="M9 18V5.5l11-2.2v12.4"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="15.8" r="2.5"/>',mega:'<path d="M3 10v4a1 1 0 0 0 1 1h2.5L14 19V5L6.5 9H4a1 1 0 0 0-1 1z"/><path d="M17.5 9.2a4 4 0 0 1 0 5.6M7 15v3a2 2 0 0 0 2 2h1.2"/>',pen:'<path d="M4 20l1-4.2L16.4 4.4a2.2 2.2 0 0 1 3.2 3.2L8.2 19z"/><path d="M14.5 6.5l3 3"/>',share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.3M8.3 13.3l7.4 4.3"/>',ticket:'<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14.5 6.5v2M14.5 11v2M14.5 15.5v2"/>',video:'<rect x="2.5" y="6" width="13.5" height="12" rx="2.5"/><path d="M16 10.6l5.5-3v8.8l-5.5-3z"/>',note:'<path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M8 9h4M8 13h3M8 17h6"/><path d="M13 12.2l.6-2.6 6-6a1.5 1.5 0 0 1 2.1 2.1l-6 6z"/>',cursor:'<path d="M5 3.5l14 7.4-6 1.9 3.5 6.3-2.7 1.4-3.4-6.6L6 17.5z"/>',sprout:'<g stroke="#5F7A1F"><path d="M12 21v-8.5"/><path d="M12 13c0-4-2.6-6.6-7.6-6.6C4.4 10.6 7 13 12 13z" fill="#B9C76A"/><path d="M12 11c0-3.6 2.3-6.2 7.6-6.2 0 4.2-2.6 6.2-7.6 6.2z" fill="#B9C76A"/></g>'};
  const F12=[['proyecto','Proyecto','proyecto','folder'],['metricas','Métricas','metricas','bars'],['audiencia','Audiencia','metricas','users'],['playlists','Playlists','proyecto','music'],['campanas','Campañas','campanas','mega'],['inspiracion','Inspiración','formacion','pen'],['redes','Redes','metricas','share'],['shows','Shows','proyecto','ticket'],['reels','Reels','proyecto','video'],['notas','Notas / Ideas','proyecto','note'],['web','Tu web','proyecto','cursor'],['crecimiento','Crecimiento','hitos','sprout']];
  const grilla12=()=>`<div class="g12">${F12.map(x=>`<button data-ir="${x[2]}"><span class="im"><img src="${L3}g-${x[0]}.webp${V3}" alt="" decoding="async"></span><span class="lb"><svg viewBox="0 0 24 24" fill="none" stroke="#1C3557" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC12[x[3]]}</svg><b>${x[1]}</b></span></button>`).join('')}</div>`;
  const cierre12=()=>`<div class="bn12"><img src="${L3}banner.webp${V3}" alt="" decoding="async" loading="lazy"><div class="t5 sm"><span>Una app para crear,<br>gestionar y hacer crecer</span><em>tu proyecto artístico.</em></div></div>`;
  function hero(l1,hl,sub,art,atras){
    const a=arte3(art);
    return `<div class="h5 ${art==='estatua'?'gr':''}">${a}<div class="tx5">${atras?`<button class="vo5" data-ir="${atras[0]}">${I('atras')}${esc(atras[1])}</button>`:''}
      <div class="t5">${l1?`<span>${l1}</span>`:''}<em>${hl}</em></div>${sub?`<p>${sub}</p>`:''}</div></div>`; }
  const pill=on=>`<span class="pi5 ${on?'on':''}"><i></i>${on?'Activa':'Pausada'}</span>`;
  const pillo=on=>`<span class="pi5 ${on?'on':''}"><i></i>${on?'Activo':'Pausado'}</span>`;
  const tiles=L=>`<div class="tl5 n${L.length}">${L.map(([l,v,hi])=>`<div class="${hi?'hi':''}"><small>${esc(l)}</small><b>${v}</b></div>`).join('')}</div>`;
  const perSel=()=>`<div class="ps5" role="tablist">${Object.keys(PER).map(k=>`<button data-v5per="${k}" class="${S.per===k?'on':''}">${PER[k]}</button>`).join('')}</div>`;
  const sec=(t,der)=>`<div class="s5"><h2>${t}</h2>${der||''}</div>`;
  function curva(P,vals,col,fmt,area,libre){ const W=328,H=132,PX=22,PT=24,PB=24, ok=vals.map((x,i)=>[i,x]).filter(z=>z[1]!=null); if(ok.length<2) return '';
    const v=ok.map(z=>z[1]), mx=Math.max(...v), mn=libre?Math.min(...v)-(mx-Math.min(...v))*.35:Math.min(...v,0), rg=(mx-mn)||1, X=i=>PX+i*(W-PX*2)/(vals.length-1), Y=x=>PT+(1-(x-mn)/rg)*(H-PT-PB), paso=Math.ceil(ok.length/5);
    const d=ok.map((z,k)=>(k?'L':'M')+X(z[0]).toFixed(1)+' '+Y(z[1]).toFixed(1)).join(' ');
    return `<svg viewBox="0 0 ${W} ${H}" class="cv5" role="img">${area?`<path d="${d} L${X(ok[ok.length-1][0]).toFixed(1)} ${H-PB} L${X(ok[0][0]).toFixed(1)} ${H-PB} Z" fill="${col}" opacity=".16"/>`:''}<path d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
      ${ok.map((z,k)=>{ const kM=v.indexOf(mx), m=(k===kM||k===ok.length-1||(k%paso===0&&Math.abs(k-kM)>1&&ok.length-1-k>1)||(k===0)); return `<circle cx="${X(z[0]).toFixed(1)}" cy="${Y(z[1]).toFixed(1)}" r="${m?3.4:2.2}" fill="${col}"/>${m?`<text x="${X(z[0]).toFixed(1)}" y="${(Y(z[1])-9).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1C3557" paint-order="stroke" stroke="#FBF8F2" stroke-width="4" stroke-linejoin="round">${fmt(z[1])}</text><text x="${X(z[0]).toFixed(1)}" y="${H-7}" text-anchor="middle" font-size="10" fill="#8A857A">${fdm(P[z[0]][0])}</text>`:''}`; }).join('')}</svg>`; }
  function curvas(sem,c){ const P=(sem||[]).slice(-12); if(P.length<2) return '';
    const rs=P.map(w=>w[2]), co=P.map(w=>w[2]>0?Number((w[1]/w[2]).toFixed(2)):null);
    return `<div class="k5 gr5"><p class="gt5">${c.res==='seguidores'?'Seguidores que trajo la publicidad, por semana':cap(c.res)+' por semana'}</p>${curva(P,rs,'#7E8034',x=>nf(x),1)}<p class="gt5">Costo por ${esc(c.res1)} por semana</p>${curva(P,co,'#D9705E',x=>nf(x,2))}<p class="gn5">Cada punto es una semana; abajo, el domingo en que cierra. La última está en curso, por eso se ve más baja.${c.res==='seguidores'?' Son los seguimientos que Meta le atribuye a los anuncios; el total de seguidores nuevos del perfil (con los que llegan solos) está en Inicio.':''}</p></div>`; }
  const RED={ig:`<svg viewBox="0 0 24 24" aria-label="Instagram"><defs><linearGradient id="ig5" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#F9CE34"/><stop offset=".5" stop-color="#EE2A7B"/><stop offset="1" stop-color="#6228D7"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig5)"/><rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.6" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16" cy="8" r="1" fill="#fff"/></svg>`,
    yt:`<svg viewBox="0 0 24 24" aria-label="YouTube"><rect x="1.5" y="5" width="21" height="14" rx="4.5" fill="#F00"/><path d="M10 9v6l5.2-3z" fill="#fff"/></svg>`,
    sp:`<svg viewBox="0 0 24 24" aria-label="Spotify"><circle cx="12" cy="12" r="10.5" fill="#1ED760"/><path d="M7 9.6c3.6-1 7.2-.7 10.2 1M7.6 12.6c3-.8 5.8-.5 8.3.9M8.2 15.4c2.3-.6 4.3-.4 6.2.7" fill="none" stroke="#12331C" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    fb:`<svg viewBox="0 0 24 24" aria-label="Facebook"><circle cx="12" cy="12" r="10.5" fill="#1877F2"/><path d="M13.3 20v-6.4h2.2l.4-2.6h-2.6V9.4c0-.8.3-1.3 1.4-1.3h1.3V5.8c-.5-.1-1.2-.2-2-.2-2.1 0-3.4 1.2-3.4 3.5V11H8.4v2.6h2.2V20z" fill="#fff"/></svg>`,
    tt:`<svg viewBox="0 0 24 24" aria-label="TikTok"><rect x="2" y="2" width="20" height="20" rx="6" fill="#111"/><path d="M13 6v8.2a2.4 2.4 0 1 1-2.4-2.4M13 6c.3 1.9 1.6 3.2 3.6 3.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    meta:`<svg viewBox="0 0 30 24" aria-label="Meta"><path d="M15 12c-2-3.6-4-5.5-6.5-5.5C5.5 6.5 3 9 3 12s2.5 5.5 5.5 5.5c2.5 0 4.5-1.9 6.5-5.5zm0 0c2 3.6 4 5.5 6.5 5.5 3 0 5.5-2.5 5.5-5.5s-2.5-5.5-5.5-5.5c-2.5 0-4.5 1.9-6.5 5.5z" fill="none" stroke="#0668E1" stroke-width="2.6" stroke-linejoin="round"/></svg>`};

  // ---------- hitos: la línea de tiempo de lo que vamos haciendo (sale sola de los datos) ----------
  // 17/12 (Agus): los objetivos tienen que ser posibles y cercanos: como máximo falta un 30 %. Si el cargado queda más lejos, se muestra el escalón cercano.
  const SUF5={ig_followers_total:'seguidores en Instagram',ig_followers_nuevos:'seguidores nuevos en un período',ig_visitas:'visitas al perfil en un período',sp_oyentes_perfil:'oyentes mensuales en Spotify',sp_monthly:'oyentes mensuales en Spotify',sp_oyentes:'oyentes mensuales en Spotify',sp_followers:'seguidores en Spotify',sp_streams:'reproducciones en Spotify',yt_subs:'suscriptores en YouTube',yt_views:'vistas en YouTube en un período',msj_mensajes:'consultas',msj_conversiones:'ventas en un período',vta_ventas:'ventas en un período',tk_tickets:'entradas vendidas'};
  function cerca5(x){ const v=Number(x.v), o=Number(x.o); if(x.ok||x.v==null||!(v>0)||!(o>0)||v/o>=.7||!SUF5[x.met]) return x;
    const e=Math.pow(10,Math.floor(Math.log10(v))); let n=10*e; for(const m of [1,1.2,1.5,2,2.5,3,4,5,6,7.5,8,10]){ if(m*e>v*1.005){ n=Math.round(m*e); break; } }
    if(n>=o) return x; const c=n>=10000&&n%1000===0?(n/1000)+' mil':nf(n);
    return Object.assign({},x,{o:n,pc:Math.min(99,Math.round(v*100/n)),t:c+' '+SUF5[x.met]}); }
  const paso5=v=>{ const e=Math.pow(10,Math.floor(Math.log10(v))); for(const m of [1,1.2,1.5,2,2.5,3,4,5,6,7.5,8,10]){ if(m*e>v*1.005) return Math.round(m*e); } return 10*e; };
  const corto5=n=>n>=10000&&n%1000===0?(n/1000)+' mil':nf(n);
  function metas5(){ const L=(A.metas(0,1)||[]).map(cerca5), AUTO=['ig_followers_total','sp_followers','yt_subs'], N=[];
    AUTO.forEach(k=>{ const cum=L.filter(x=>x.met===k&&x.ok); if(!cum.length||L.some(x=>x.met===k&&!x.ok)) return; const v=Number(cum[0].v); if(!(v>0)) return; const n=paso5(v);
      N.push({ok:false,t:corto5(n)+' '+SUF5[k],v,o:n,pc:Math.min(99,Math.round(v*100/n)),met:k,id:''}); });
    return N.concat(L); }
  function hitos(){ const M=A.metricas(), R=M.R, v=V(), H=[], PX=[], hoy=A.hoyISO(), D=A.D;
    if(R.length) H.push({f:R[0].desde,t:'Arrancamos a trabajar juntos',s:'Primer reporte de tu proyecto',ic:'tu-proyecto'});
    const obj=new Set();
    const ML=metas5()||[];   // mismo criterio que la lista de objetivos (qué está cumplido y cuánto falta)
    (D.hitos||[]).forEach(h=>{ const o=Number(h.objetivo), x=ML.find(z=>String(z.id)===String(h.id))||{}, ks=[h.metrica].concat(/^sp_(monthly|oyentes|listeners|oyentes_perfil)$/.test(h.metrica)?['sp_oyentes_perfil']:[]);
      const r=R.find(q=>ks.some(k=>Number((q.metricas||{})[k])>=o));
      if(x.ok||(!('ok' in x)&&r)){ H.push({f:(r||R[R.length-1]).hasta,t:'Objetivo cumplido',s:x.t||h.titulo,ic:'meta-alcanzada',hi:1}); if(h.metrica==='ig_followers_total') obj.add(o); }
      else PX.push({t:x.t||h.titulo,s:x.v!=null?`Vas por ${nf(x.v)} · ${x.pc} %`:'Objetivo en marcha',ic:A.icMeta22(h.metrica),pc:x.pc||0,ir:'hitos'}); });
    { const tot=M.ult('ig_followers_total')||0, paso=tot>=20000?5000:tot>=5000?1000:500; let ant=null;
      R.forEach(r=>{ const x=Number((r.metricas||{}).ig_followers_total); if(!x) return; if(ant!=null){ for(let n=Math.floor(ant/paso)*paso+paso;n<=x;n+=paso){ if(!obj.has(n)) H.push({f:r.hasta,t:`Pasaste los ${nf(n)} seguidores`,s:'Tu comunidad en Instagram sigue creciendo',ic:'seguidores-instagram'}); } } ant=x; }); }
    if(v) v.campanas.forEach(c=>{ if(c.desde) H.push({f:c.desde,t:'Campaña lanzada',s:`${c.nombre} · ${c.objetivo.toLowerCase()}`,ic:'campanas',ir:'camp:'+c.id});
      (c.publicos||[]).forEach(p=>{ if(p.inicio&&c.desde&&(new Date(p.inicio)-new Date(c.desde))>5*864e5) H.push({f:p.inicio,t:'Sumamos un público nuevo',s:`${p.nombre} · ${p.donde}`,ic:'publicos',ir:'camp:'+c.id+':p'}); }); });
    (A.FECHAS||[]).forEach(x=>{ const f=String(x.fecha||x.f||'').slice(0,10), t=x.titulo||x.t||''; if(!f) return; if(f<hoy) H.push({f,t:'Show',s:t,ic:'shows-y-entradas'}); else PX.unshift({f,t:'Show: '+t,s:fLarga(f),ic:'shows-y-entradas',ir:'proyecto'}); });
    if(R.length>1) H.push({f:R[R.length-1].hasta,t:'Reporte semanal enviado',s:`Ya van ${R.length} reportes de tu proyecto`,ic:'resumen-periodo',ir:'metricas'});
    H.sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:(b.hi||0)-(a.hi||0)); PX.sort((a,b)=>(a.f||'9')<(b.f||'9')?-1:1);
    return {H,PX}; }
  const filaH=(h,prox)=>`<${h.ir?'button data-ir="'+h.ir+'"':'div'} class="fh5 ${h.hi?'hi':''} ${prox?'px':''}"><span class="pt5"></span>${ic22(h.ic,'ih5')}<span class="th5">${h.f?`<small>${prox?'':fLarga(h.f)}</small>`:''}<b>${esc(h.t)}</b><span>${esc(h.s||'')}</span>${h.pc!=null?`<i class="ba5"><i style="width:${Math.max(4,h.pc)}%"></i></i>`:''}</span>${h.ir?I('chev','ch5'):''}</${h.ir?'button':'div'}>`;
  function cardHitos(){ const {H,PX}=hitos(), u=H[0], p=PX.find(x=>x.f)||PX[0], o=metas5().filter(x=>!x.ok&&x.v!=null)[0]; if(!u&&!p&&!o) return '';
    return `<button class="k5 hc5" data-ir="hitos"><div class="s5 in"><h2>Objetivos</h2><span class="lk5">Ver todos ${I('chev')}</span></div>
      <div class="hg5">${o?`<div><small>Tu próximo objetivo · ${o.pc} %</small><span class="hx5">${ic22(A.icMeta22(o.met),'ih5')}<span><b>${esc(o.t)}</b><span>Vas por ${nf(o.v)} · te faltan ${nf(Math.max(0,o.o-o.v))}</span><i class="ba5" style="display:block;margin-top:6px"><i style="width:${Math.max(4,o.pc||0)}%"></i></i></span></span></div>`:''}${u?`<div><small>Último logro · ${fLarga(u.f)}</small><span class="hx5">${ic22(u.ic,'ih5')}<span><b>${esc(u.t)}</b><span>${esc(u.s||'')}</span></span></span></div>`:''}${p?`<div class="px"><small>Lo que viene${p.f?' · '+fLarga(p.f):''}</small><span class="hx5">${ic22(p.ic,'ih5')}<span><b>${esc(p.t)}</b><span>${esc(p.s||'')}</span></span></span></div>`:''}</div></button>`; }
  function filaObj(x){ return `<button class="fb5" data-hito="${esc(x.id)}">${ic22(A.icMeta22(x.met),'ih5')}<span><b>${esc(x.t)}</b><small>${x.v==null?'Sin datos todavía':`${nf(x.v)} de ${nf(x.o)}`}</small><i class="ba5"><i style="width:${Math.max(4,x.pc||0)}%"></i></i></span><strong>${x.v==null?'—':x.pc+'%'}</strong></button>`; }
  function enMarcha(){ const ML=metas5(), act=ML.filter(x=>!x.ok), cum=ML.filter(x=>x.ok);
    return `<div class="k5 ob5">${act.length?act.map(filaObj).join(''):`<p class="gn5" style="margin:6px 0 10px">${cum.length?'Cumpliste todos tus objetivos. Sumá uno nuevo.':'Todavía no tenés objetivos. Sumá uno: por ejemplo, a cuántos seguidores querés llegar.'}</p>`}<button class="bt5 ol" data-hnueva="1">${I('mas')}Agregar objetivo</button></div>`; }
  function bloqueObj(){ const {H}=hitos(), u=H[0];
    return sec('Objetivos',`<button class="lk5" data-ir="hitos">Ver todo ${I('chev')}</button>`)+enMarcha()
      +(u?`<button class="k5 ul5" data-ir="hitos">${ic22(u.ic,'ih5')}<span><small>Último logro · ${fLarga(u.f)}</small><b>${esc(u.t)}</b><span>${esc(u.s||'')}</span></span><em>${nf(H.length)} logros ${I('chev')}</em></button>`:''); }
  function scHitos(){ const {H,PX}=hitos(); const porAnio={}; H.forEach(h=>{ (porAnio[h.f.slice(0,4)]=porAnio[h.f.slice(0,4)]||[]).push(h); }); const SH=PX.filter(h=>h.pc==null);
    return hero('Tus','objetivos','A dónde querés llegar y todo lo que ya logramos en tu proyecto.','metas-cumplidas',['proyecto','Tu proyecto'])
      +tiles([['Logros',nf(H.length),1],['Objetivos cumplidos',nf(H.filter(h=>h.hi).length)],['En marcha',nf(metas5().filter(x=>!x.ok).length)]])
      +sec('En marcha')+enMarcha()
      +(SH.length?sec('Lo que viene')+`<div class="k5 lh5 px">${SH.map(h=>filaH(h,1)).join('')}</div>`:'')
      +sec('Lo que ya logramos')+Object.keys(porAnio).sort().reverse().map(a=>`<div class="an5">${a}</div><div class="k5 lh5">${porAnio[a].map(h=>filaH(h)).join('')}</div>`).join(''); }
  // ---------- playlists: la planilla de cada artista (16/12, Agus) ----------
  const GS=id=>'https://docs.google.com/spreadsheets/d/'+id+'/edit';
  const PL={'sin-fronteras-duo':[['Playlists de Sin Fronteras Duo','1o0sUYrXkk8szolEzpBN9TpfrEy047MaI7TwtLjhaAFo']],
    'lu-glass':[['Playlists de Lu Glass','1nenufnydg13VlTjFn17PCeZh97Ef5ajp9P_m7SFgbOM'],['Playlists · ronda 2','1lGcBiZVV3Z7nHxke_gIpF960HW0XZozIfXAiEgf6cTk']],
    'hernan-onirico':[['Playlists de Hernán Onírico','1brvC3aCOifyQSLeY9DywtpPXy8A45--tbAwBfNHFUhk'],['Playlists de artistas relacionados','1YbcBb4P1M1Q9Xve9p5XWJD4ZmzErqGVMpmtxY2dpIag']],
    'felipe-gonzalez':[['Playlists de RÁU','1NlDvMrdqyJd28onswTAFPdNOl_vJ188E8MSG-L0dtRU'],['Playlists · lista ampliada','1S06DHG8AQh_HpjkakmdXHiOCkU3-O96tiIcGF1YGPV8']],
    'flor-del-valle':[['Playlists de Flor del Valle','1iQR9jFmVeHZlfX-kA_XLIVd6tIajnv1FPRQLLWyAXTM']],
    'marcos-cifuentes':[['Playlists de Marcos Cifuentes','1DJ_ehjxTU-EjkMYhM6g8bUzhD1VzoLjLLdmKAd_ucpY']]};
  function cardPlaylists(){ const L=PL[String(A.slug||'').replace(/-\d+$/,'')]; if(!L) return '';
    return sec('Playlists')+`<div class="k5 py5"><div class="ci5a">${ic22('playlists-para-tu-proyecto','im5c')}<div><b class="ti5">Tus playlists</b><small>La planilla con las playlists y los curadores para mover tu música.</small></div></div>${L.map(([t,id])=>`<a class="fy5" href="${GS(id)}" target="_blank" rel="noopener"><span><b>${esc(t)}</b><small>Planilla de Google · se abre aparte</small></span><i>Abrir ${I('ext')}</i></a>`).join('')}</div>`; }
  // en las pantallas de siempre: «meta» pasa a «objetivo» (meta se confunde con Facebook)
  const RX=[[/Tareas pendientes/g,'Recomendaciones'],[/Acciones concretas para avanzar ahora\./g,'Basadas en la inteligencia colectiva de los artistas y la IA.'],[/No tenés tareas pendientes\./g,'No tenés recomendaciones pendientes.'],[/Ver las (\d+) tareas/g,'Ver las $1 recomendaciones'],[/Nueva meta/g,'Nuevo objetivo'],[/Guardar meta/g,'Guardar objetivo'],[/Agregar meta/g,'Agregar objetivo'],[/Borrar esta meta/g,'Borrar este objetivo'],[/Las metas se arman/g,'Los objetivos se arman'],[/sumar una\./g,'sumar uno.'],[/Sumá una nueva/g,'Sumá uno nuevo'],[/Sumá una:/g,'Sumá uno:'],[/borrá alguna/g,'borrá alguno'],[/todas tus metas/g,'todos tus objetivos'],
    [/Metas cumplidas/g,'Objetivos cumplidos'],[/Meta cumplida/g,'Objetivo cumplido'],[/Meta alcanzada/g,'Objetivo alcanzado'],[/Meta de /g,'Objetivo de '],[/^Meta$/,'Objetivo'],[/\bmetas\b/g,'objetivos'],[/\bmeta\b/g,'objetivo']];
  function objTxt(el){ if(!el) return; const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n; while((n=w.nextNode())){ let t=n.nodeValue; if(!/meta|tarea|Acciones concretas/i.test(t)) continue; RX.forEach(([a,b])=>{ t=t.replace(a,b); }); if(t!==n.nodeValue) n.nodeValue=t; } }
  function seccion(or,rx){ const hd=[...or.children].find(e=>e.classList.contains('s22')&&rx.test((e.querySelector('h2')||{}).textContent||'')); if(!hd) return []; const L=[hd]; let e=hd.nextElementSibling; while(e&&!e.classList.contains('s22')){ L.push(e); e=e.nextElementSibling; } return L; }

  // ---------- campañas ----------
  const activas=()=>((V()||{}).campanas||[]).filter(c=>c.estado==='activa');
  function totales(L,k){ const g=L.reduce((a,c)=>a+(c[k].gasto||0),0), r=L.reduce((a,c)=>a+(c[k].res||0),0), al=L.reduce((a,c)=>a+(c[k].alcance||0),0); return {gasto:g,res:r,alcance:al,costo:r?g/r:null}; }
  function semanasTot(L){ const W={}; L.forEach(c=>(c.semanas||[]).forEach(w=>{ const x=W[w[0]]||(W[w[0]]=[w[0],0,0,0]); x[1]+=w[1]; x[2]+=w[2]; x[3]+=w[3]; })); return Object.keys(W).sort().map(k=>W[k]); }
  function avisos(){ const out=[]; activas().forEach(c=>{ const AN=(c.anuncios||[]).filter(a=>a.estado==='activo'), m=AN.find(a=>a.mejor)||(c.anuncios||[]).find(a=>a.mejor), mp=(c.publicos||[]).find(p=>p.mejor);
      if(m) out.push({ic:'meta-alcanzada',t:`«${m.nombre}» es el contenido que mejor rinde`,s:`Cada ${c.res1} te cuesta ${pl(m.u30.costo)}. Conviene tener más contenidos como ese.`,ir:'ad:'+c.id+':'+m.id});
      if(mp) out.push({ic:'publicos',t:`El público «${mp.nombre}» es el que más rinde`,s:`${nf(mp.u30.res)} ${c.res} a ${pl(mp.u30.costo)} cada uno en los últimos 30 días.`,ir:'camp:'+c.id+':p'});
      const caro=AN.filter(a=>m&&a!==m&&a.u30.costo&&m.u30.costo&&a.u30.gasto>=5&&a.u30.costo>=m.u30.costo*2.5).sort((x,y)=>y.u30.costo-x.u30.costo)[0];
      if(caro) out.push({ic:'retorno-anuncios',al:1,t:`«${caro.nombre}» está saliendo más caro`,s:`${pl(caro.u30.costo)} por ${c.res1}, contra ${pl(m.u30.costo)} del mejor. Lo estamos mirando.`,ir:'ad:'+c.id+':'+caro.id}); });
    return out.slice(0,3); }
  const cardAvisos=()=>{ const L=avisos(); return L.length?sec('Qué está pasando')+`<div class="k5 av5">${L.map(x=>`<button class="fa5 ${x.al?'al':''}" data-ir="${x.ir}">${ic22(x.ic,'ih5')}<span><b>${esc(x.t)}</b><span>${esc(x.s)}</span></span>${I('chev','ch5')}</button>`).join('')}</div>`:''; };
  function numsCamp(c,k){ const x=c[k], L=[['Invertido',pl(x.gasto)],[cap(c.res),nf(x.res),1],['Costo por '+c.res1,pl(x.costo),1]]; if(c.res==='ventas'&&x.roas!=null) L.push(['Retorno (ROAS)',nf(x.roas,2)+'x']); return L; }
  function cardCamp(c){ const on=c.estado==='activa', np=(c.publicos||[]).filter(p=>p.estado==='activo').length, na=(c.anuncios||[]).filter(a=>a.estado==='activo').length, th=(c.anuncios||[]).filter(a=>a.img).slice(0,4);
    return `<button class="k5 cc5 ${on?'':'off'}" data-ir="camp:${c.id}"><div class="ct5">${ic22(c.res==='ventas'?'ventas-meta':c.res==='conversaciones'?'consultas':'campanas','ic5')}<span class="tt5"><b>${esc(c.nombre)}</b><small>${esc(c.objetivo)} · ${esc(c.red)}</small></span>${pill(on)}</div>
      ${tiles(numsCamp(c,S.per))}
      <div class="cf5"><span class="th5s">${th.map(a=>`<img src="${esc(a.img)}" alt="" loading="lazy">`).join('')}</span><span class="cn5">${on?`${plural(na,'contenido')} · ${plural(np,'público')}`:`${plural((c.anuncios||[]).length,'contenido')} · en pausa`}</span><span class="go5">Ver ${I('flecha')}</span></div></button>`; }
  function comparar(){ const L=(V()||{}).campanas||[]; if(L.length<2) return ''; const G={}; L.forEach(c=>(G[c.res]=G[c.res]||[]).push(c)); const g=Object.values(G).find(x=>x.length>1); if(!g) return '';
    const cs=g.map(c=>c[S.per].costo).filter(x=>x!=null), mx=Math.max(...cs,0.0001), mn=Math.min(...cs);
    return sec('Comparación')+`<div class="k5 cm5"><p class="gt5">Costo por ${esc(g[0].res1)} · ${PERL[S.per]}</p>${g.map(c=>{ const x=c[S.per].costo; return `<button class="fc5" data-ir="camp:${c.id}"><span class="nm5"><b>${esc(c.nombre)}</b><small>${c.estado==='activa'?'Activa':'Pausada'} · ${nf(c[S.per].res)} ${esc(c.res)} con ${pl(c[S.per].gasto)}</small></span><span class="br5"><i class="${x===mn?'bu':''}" style="width:${x!=null?Math.max(6,Math.round(x*100/mx)):0}%"></i></span><b class="vl5">${pl(x)}</b></button>`; }).join('')}<p class="gn5">Cuanto más corta la barra, más barato sale cada ${esc(g[0].res1)}.</p></div>`; }
  function scCampanas(){ const v=V(); if(!v) return hero('Tus','campañas','Cuando haya publicidad corriendo, la vas a ver acá.','campanas',['metricas','Métricas'])+`<div class="k5 va5">${ic22('sin-conexion','i64')}<p>Todavía no hay campañas para mostrar.</p></div>`;
    const AC=activas(), T=totales(AC.length?AC:v.campanas,S.per), sem=semanasTot(AC.length?AC:v.campanas), c0=(AC[0]||v.campanas[0]), mixto=new Set((AC.length?AC:v.campanas).map(c=>c.res)).size>1;
    return hero('Tus','campañas','Qué está corriendo, cuánto se invirtió y qué generó.','campanas',['metricas','Métricas'])
      +`<div class="k5 rs5"><div class="rh5"><span class="dot5"></span><b>${AC.length?plural(AC.length,'campaña activa','campañas activas'):'Sin campañas activas'}</b><small>${esc([...new Set(v.campanas.map(c=>c.red))].join(' · '))}</small></div>
        ${perSel()}${tiles(mixto?[['Invertido',pl(T.gasto)],['Personas alcanzadas',nf(T.alcance),1]]:[['Invertido',pl(T.gasto)],[cap(c0.res),nf(T.res),1],['Costo por '+c0.res1,pl(T.costo),1]])}
        <p class="gn5">${cap(PERL[S.per])}${v.rangos&&v.rangos[S.per]?` · del ${fdm(v.rangos[S.per][0])} al ${fdm(v.rangos[S.per][1])}`:''} · según Meta · actualizado el ${esc(v.actualizado_txt||'')} hs</p></div>`
      +(mixto?'':curvas(sem,c0))
      +cardAvisos()
      +sec(AC.length?'Corriendo ahora':'Tus campañas')+(AC.length?AC:v.campanas).map(cardCamp).join('')
      +(AC.length&&v.campanas.length>AC.length?sec('En pausa')+v.campanas.filter(c=>c.estado!=='activa').map(cardCamp).join(''):'')
      +comparar(); }
  const subTabs=(c,sel)=>`<div class="st5">${[['','Resumen'],[':c',`Contenidos (${(c.anuncios||[]).filter(a=>a.estado==='activo').length})`],[':p',`Públicos (${(c.publicos||[]).filter(p=>p.estado==='activo').length})`]].map(([k,t])=>`<button data-ir="camp:${c.id}${k}" class="${sel===k?'on':''}">${t}</button>`).join('')}</div>`;
  const cabCamp=(c,sel)=>hero('',esc(c.nombre),`${esc(c.objetivo)} · ${esc(c.red)}`,c.res==='ventas'?'ventas-meta':c.res==='conversaciones'?'consultas':'campanas',['campanas','Campañas']).replace('class="h5 ','class="h5 ch ')+`<div class="ep5">${pill(c.estado==='activa')}<span>${c.estado==='activa'?`Corriendo desde el ${fLarga(c.desde)}`:'En pausa'}</span></div>`+subTabs(c,sel);
  function filaAd(c,a){ const x=a[S.per], on=a.estado==='activo';
    return `<button class="k5 ad5 ${on?'':'off'}" data-ir="ad:${c.id}:${a.id}"><span class="mi5">${a.img?`<img src="${esc(a.img)}" alt="" loading="lazy">`:''}${a.formato==='Reel'?`<i class="pl5">${I('play')}</i>`:''}</span>
      <span class="bd5"><span class="l1"><b>${esc(a.nombre)}</b>${a.mejor?'<em class="mj5">El que mejor rinde</em>':''}</span><small>${esc(a.formato)} · ${on?'Activo':'Pausado'} · en ${plural(a.en.filter(f=>on?f.estado==='activo':true).length,'público')}</small>
      <span class="mn5"><span><small>Invertido</small><b>${pl(x.gasto)}</b></span><span class="hi"><small>${cap(c.res)}</small><b>${nf(x.res)}</b></span><span class="hi"><small>Costo</small><b>${pl(x.costo)}</b></span></span></span></button>`; }
  function listaAds(c){ const ON=(c.anuncios||[]).filter(a=>a.estado==='activo'), OFF=(c.anuncios||[]).filter(a=>a.estado!=='activo'&&a[S.per].gasto>0), OFF0=(c.anuncios||[]).filter(a=>a.estado!=='activo'&&!(a[S.per].gasto>0));
    return (ON.length?sec('Corriendo ahora',`<span class="nn5">${ON.length}</span>`)+ON.map(a=>filaAd(c,a)).join(''):`<div class="k5 va5"><p>No hay contenidos corriendo en este momento.</p></div>`)
      +(OFF.length?`<details class="dt5"${S.pau?' open':''}><summary>Pausados con resultados en este período (${OFF.length}) ${I('chev')}</summary>${OFF.map(a=>filaAd(c,a)).join('')}</details>`:'')
      +(OFF0.length?`<p class="gn5" style="margin:10px 4px 0">Hay ${plural(OFF0.length,'contenido')} más en pausa que no ${OFF0.length===1?'corrió':'corrieron'} en este período.</p>`:''); }
  function cardPub(c,p){ const x=p[S.per], on=p.estado==='activo', ads=(c.anuncios||[]).filter(a=>a.en.some(f=>f.publico_id===p.id&&f.estado==='activo'));
    const chips=[...(p.trabajos||[]),...(p.gustos||[]).map(g=>g.replace(/\s*\(.*?\)/,''))];
    return `<div class="k5 pb5 ${on?'':'off'}"><div class="ct5">${ic22('publicos','ic5')}<span class="tt5"><b>${esc(p.nombre)}</b><small>${esc(p.tipo)}${p.diaria!=null&&on?' · '+pl(p.diaria)+' por día':''}</small></span>${pillo(on)}</div>
      ${p.mejor?'<em class="mj5 bl">El público que mejor rinde</em>':''}
      <div class="dq5"><div><small>Dónde</small><b>${esc(p.donde)}</b></div><div><small>Edades</small><b>${esc(p.edad)}</b></div><div><small>Red</small><b>${esc(p.red)}</b></div><div><small>Desde</small><b>${fLarga(p.inicio)}</b></div></div>
      ${chips.length?`<div class="aq5"><small>A quién le llega</small><div>${chips.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>`:''}
      ${(p.excluye||[]).length?`<p class="ex5">No se le muestra a quienes ya te siguen.</p>`:''}
      ${tiles([['Invertido',pl(x.gasto)],[cap(c.res),nf(x.res),1],['Costo por '+c.res1,pl(x.costo),1]])}
      ${ads.length?`<div class="pa5"><small>Contenidos que corren acá</small><div>${ads.map(a=>`<button data-ir="ad:${c.id}:${a.id}" aria-label="${esc(a.nombre)}">${a.img?`<img src="${esc(a.img)}" alt="" loading="lazy">`:''}<span>${esc(a.nombre)}</span></button>`).join('')}</div></div>`:''}</div>`; }
  function scCamp(id,sub){ const c=camp(id); if(!c) return scCampanas(); const x=c[S.per], on=c.estado==='activa', PON=(c.publicos||[]).filter(p=>p.estado==='activo'), AON=(c.anuncios||[]).filter(a=>a.estado==='activo');
    if(sub==='c') return cabCamp(c,':c')+perSel()+listaAds(c);
    if(sub==='p') return cabCamp(c,':p')+perSel()+(c.publicos||[]).map(p=>cardPub(c,p)).join('')+((c.publicos||[]).length>1?`<p class="gn5" style="margin:12px 4px 0">${cap(PERL[S.per])}. Cada público tiene su propio presupuesto y sus contenidos.</p>`:'');
    const T=numsCamp(c,S.per); if(c.res==='seguidores'){ T.push(['Visitas al perfil',nf(x.visitas||0)]); if(x.tasa!=null) T.push(['Tasa de conversión',nf(x.tasa,1)+' %']); } T.push(['Personas alcanzadas',nf(x.alcance)]);
    const donde=[...new Set((PON.length?PON:c.publicos||[]).map(p=>p.donde))].join(' · ');
    return cabCamp(c,'')+perSel()+tiles(T)
      +`<div class="dq5 k5"><div><small>Objetivo</small><b>${esc(c.objetivo)}</b></div><div><small>Inversión</small><b>${c.diaria?pl(c.diaria)+' por día':'—'}</b></div><div><small>Hasta cuándo</small><b>${c.hasta?fLarga(c.hasta):'Sin fecha de cierre'}</b></div><div><small>Red</small><b>${esc(c.red)}</b></div><div class="w2"><small>Dónde</small><b>${esc(donde||'—')}</b></div><div class="w2"><small>A dónde lleva el anuncio</small><b>${esc(c.destino)}</b></div></div>`
      +sec('Contenidos',`<button class="lk5" data-ir="camp:${c.id}:c">Ver todos ${I('chev')}</button>`)
      +`<button class="k5 pv5" data-ir="camp:${c.id}:c"><span class="tr5">${(AON.length?AON:c.anuncios||[]).filter(a=>a.img).slice(0,4).map(a=>`<span><img src="${esc(a.img)}" alt="" loading="lazy">${a.mejor?'<i>Mejor</i>':''}</span>`).join('')}</span><span class="pt5x"><b>${AON.length?plural(AON.length,'contenido corriendo','contenidos corriendo'):'Sin contenidos corriendo'}</b><small>Tocá para ver cuánto se invirtió en cada uno y qué generó.</small></span></button>`
      +sec('Públicos',`<button class="lk5" data-ir="camp:${c.id}:p">Ver todos ${I('chev')}</button>`)
      +`<div class="k5 lp5">${(PON.length?PON:c.publicos||[]).map(p=>`<button class="fp5" data-ir="camp:${c.id}:p">${ic22('donde-estan-tus-seguidores','ih5')}<span><b>${esc(p.nombre)}</b><small>${esc(p.donde)} · ${esc(p.edad)}</small></span><span class="vp5"><b>${pl(p[S.per].costo)}</b><small>por ${esc(c.res1)}</small></span></button>`).join('')}</div>`
      +sec('Evolución')+curvas(c.semanas,c)
      +`<p class="gn5" style="margin:10px 4px 0">${c.res==='seguidores'?'Seguidores = «Seguimientos de Instagram» de la campaña según Meta. ':''}Actualizado el ${esc((V()||{}).actualizado_txt||'')} hs.</p>`; }
  function scAd(cid,aid){ const c=camp(cid), a=c&&(c.anuncios||[]).find(z=>z.id===aid); if(!a) return scCamp(cid,'c'); const x=a[S.per], on=a.estado==='activo';
    const T=[['Invertido',pl(x.gasto)],[cap(c.res),nf(x.res),1],['Costo por '+c.res1,pl(x.costo),1],['Personas alcanzadas',nf(x.alcance)]]; if(c.res==='seguidores'){ T.push(['Visitas al perfil',nf(x.visitas||0)]); }
    return `<button class="vo5 sl" data-ir="camp:${c.id}:c">${I('atras')}Contenidos</button>
      <div class="ag5"><div class="ai5x">${a.img?`<img src="${esc(a.img)}" alt="">`:''}${a.formato==='Reel'?`<i class="pl5">${I('play')}</i>`:''}</div>
        <div class="at5"><div class="t5 sm"><em>${esc(a.nombre)}</em></div><p>${esc(a.formato)} · ${esc(c.nombre)}</p>${pillo(on)}${a.mejor?'<em class="mj5 bl">El que mejor rinde</em>':''}
        ${a.link?`<a class="bt5" href="${esc(a.link)}" target="_blank" rel="noopener">Ver en Instagram ${I('ext')}</a>`:''}</div></div>
      ${perSel()}${tiles(T)}
      ${a.texto?`<div class="k5 tx5b"><small>Texto del anuncio</small><p>${esc(a.texto)}</p></div>`:''}
      ${sec('En qué públicos corre')}<div class="k5 lp5">${a.en.filter(f=>f.estado==='activo'||f[S.per].gasto>0).map(f=>`<button class="fp5 ${f.estado==='activo'?'':'off'}" data-ir="camp:${c.id}:p">${ic22('publicos','ih5')}<span><b>${esc(f.publico)}</b><small>${f.estado==='activo'?'Activo':'Pausado'} · ${nf(f[S.per].res)} ${esc(c.res)} con ${pl(f[S.per].gasto)}</small></span><span class="vp5"><b>${pl(f[S.per].costo)}</b><small>por ${esc(c.res1)}</small></span></button>`).join('')}</div>
      <p class="gn5" style="margin:10px 4px 0">${cap(PERL[S.per])} · según Meta.</p>`; }

  // ---------- inicio ----------
  /* PORTADA (16/12, Agus): va cambiando sola. Sirve para saludar, informar y vender. Arriba siempre «SemillaIA — Tu app de artista».
     Para sumar o cambiar una placa: agregar un objeto a la lista L (l1 = línea de arriba, hl = lo destacado, sub = bajada, cta = [texto, destino], art = ícono). */
  function portadas(){ const M=A.metricas(), U=M.U, v=V(), L=[], h=new Date().getHours(), sal=h<6?'Hola':h<13?'Buen día':h<20?'Buenas tardes':'Buenas noches', hoy=A.hoyISO();
    const nuevos=U.ig_followers_nuevos!=null?Number(U.ig_followers_nuevos):null;
    L.push({l1:`${sal},<br>tu proyecto está`,hl:nuevos==null||nuevos>0?'creciendo':'en marcha',art:'estatua'});
    // 17/12 (Agus): un solo número de seguidores de la semana, el del reporte; si vino con costo por seguidor, es el de la publicidad y va en una sola placa
    const cf=U.ig_costo_follower!=null?Number(U.ig_costo_follower):null, unaSola=nuevos>0&&cf>0;
    if(nuevos>0) L.push(unaSola?{l1:'Esta semana sumaste',hl:`+${nf(nuevos)} seguidores`,sub:`Llegaron por tu publicidad, a ${pl(cf)} cada uno${M.desde?` (del ${fdm(M.desde)} al ${fdm(M.hasta)})`:''}.`,cta:['Ver campañas','campanas'],art:'campanas'}
      :{l1:'Esta semana sumaste',hl:`+${nf(nuevos)} seguidores`,sub:'Mirá de dónde vienen y cómo viene cada red.',cta:['Ver métricas','ia'],art:'seguidores-instagram'});
    const AC=activas(); if(!unaSola&&v&&AC.length&&new Set(AC.map(c=>c.res)).size===1){ const T=totales(AC,'u7'); if(T.res>0) L.push({l1:'Tu publicidad trajo',hl:`${nf(T.res)} ${esc(AC[0].res)}`,sub:`A ${pl(T.costo)} cada uno en los últimos 7 días.`,cta:['Ver campañas','campanas'],art:'campanas'}); }
    const px=(A.FECHAS||[]).map(x=>({f:String(x.fecha||x.f||'').slice(0,10),t:x.titulo||x.t||''})).filter(x=>x.f>=hoy).sort((a,b)=>a.f<b.f?-1:1)[0];
    if(px) L.push({l1:'Lo que viene',hl:fLarga(px.f),sub:esc(px.t),cta:['Ver agenda','proyecto'],art:'shows-y-entradas'});
    // 17/12 (Agus): la placa de venta de la reunión solo para quien no tiene una agendada; el resto ve su próxima reunión
    const reu=A.REU&&A.REU.inicio&&new Date(A.REU.inicio)>new Date()?new Date(A.REU.inicio):null;
    if(reu){ const TZ='America/Argentina/Buenos_Aires', dia=reu.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',timeZone:TZ}), hora=reu.toLocaleTimeString('es-AR',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:TZ});
      L.push({l1:'Próxima reunión',hl:esc(dia),sub:`A las ${hora} hs (hora de Argentina), con Agus.`,art:'reunion-con-agus'}); }
    else L.push({l1:'¿Querés ir más lejos?',hl:'Reunión con Agus',sub:'Revisamos tu proyecto juntos y definimos los próximos pasos.',cta:['Agendar','https://semillaredes.com/auditoria-agus/'],art:'reunion-con-agus'});
    return L; }
  function portada(){ const L=portadas(); if(S.hi==null||S.hi>=L.length) S.hi=0;
    return `<div class="h5 gr po5" id="v5port"><div class="ss5">${L.map((x,i)=>`<div class="sl5 ${i===S.hi?'on':''}">${arte3(x.art)}
      <div class="tx5"><div class="t5"><span>${x.l1}</span><em>${x.hl}</em></div>${x.sub?`<p>${x.sub}</p>`:''}${x.cta?(/^https?:/.test(x.cta[1])?`<a class="bp5" href="${x.cta[1]}" target="_blank" rel="noopener">${x.cta[0]} ${I('flecha')}</a>`:`<button class="bp5" data-ir="${x.cta[1]}">${x.cta[0]} ${I('flecha')}</button>`):''}</div></div>`).join('')}</div>
      ${L.length>1?`<div class="dp5">${L.map((x,i)=>`<button data-v5p="${i}" class="${i===S.hi?'on':''}" aria-label="Placa ${i+1}"></button>`).join('')}</div>`:''}</div>`; }
  function cardCampInicio(){ const v=V(); if(!v) return ''; const AC=activas(), L=AC.length?AC:v.campanas, T=totales(L,'u7'), c0=L[0], mixto=new Set(L.map(c=>c.res)).size>1;
    return `<div class="k5 ci5"><div class="ci5a">${ic22('campanas','im5c')}<div><b class="ti5"><span class="dot5"></span>${AC.length?plural(AC.length,'campaña activa','campañas activas'):'Campañas en pausa'}</b><small>Publicidad en ${esc(L[0].red.replace('Solo ',''))} · ${v.rangos&&v.rangos.u7?`del ${fdm(v.rangos.u7[0])} al ${fdm(v.rangos.u7[1])}`:'últimos 7 días'}</small></div></div>
      ${tiles(mixto?[['Inversión',pl(T.gasto)],['Alcance',nf(T.alcance),1]]:[['Inversión',pl(T.gasto)],[cap(c0.res),nf(T.res),1],['Costo por '+c0.res1,pl(T.costo),1]])}
      <button class="bt5 ol" data-ir="campanas">Ver campañas ${I('flecha')}</button></div>`; }
  function scInicio(){ const M=A.metricas(), U=M.U, R=M.R, D=A.D, h=new Date().getHours(), sal=h<6?'Hola':h<13?'Buen día':h<20?'Buenas tardes':'Buenas noches';
    const tot=M.ult('ig_followers_total'), nuevos=U.ig_followers_nuevos!=null?Number(U.ig_followers_nuevos):null, crece=nuevos!=null?nuevos>0:true;
    const redes=[]; const K=Object.keys(U); if(K.some(k=>/^ig_/.test(k))) redes.push('ig'); if(K.some(k=>/^fb_/.test(k))) redes.push('fb'); if(K.some(k=>/^tt_/.test(k))) redes.push('tt'); if(K.some(k=>/^yt_/.test(k))) redes.push('yt'); if(K.some(k=>/^sp_/.test(k))) redes.push('sp');
    const T=[]; if(tot!=null) T.push(['Seguidores en Instagram',nf(tot)]); if(nuevos!=null) T.push(['Nuevos seguidores esta semana',(nuevos>0?'+':'')+nf(nuevos),1]); if(U.ig_visitas!=null) T.push(['Visitas al perfil esta semana',nf(U.ig_visitas)]);
    if(U.sp_listeners!=null) T.push(['Oyentes en Spotify esta semana',nf(U.sp_listeners)]); else if(U.yt_views!=null) T.push(['Vistas en YouTube esta semana',nf(U.yt_views)]);
    const P=R.slice(-12).filter(r=>r.metricas.ig_followers_total!=null).map(r=>[r.hasta,Number(r.metricas.ig_followers_total)]), pc=P.length>1&&P[0][1]?Math.round((P[P.length-1][1]-P[0][1])*1000/P[0][1])/10:null;
    const pendT=(D.tareas||[]).filter(t=>t.estado!=='hecha'), pend=pendT.slice(0,3);   // las mismas 3 y en el mismo orden que en Tu proyecto
    return portada()
      +`<button class="k5 rd5" id="v5redes"><b>${plural(redes.length,'red<br>conectada','redes<br>conectadas')}</b><span class="rl5">${redes.map(r=>RED[r]).join('')}</span>${V()?`<span class="ma5">${RED.meta}<span><b>Meta Ads</b><small>Conectada</small></span></span>`:''}${I('chev','ch5')}</button>`
      +grilla12()   /* 23/12: las 12 funciones de la lámina Opción 3, cada una con su recorte */
      +(A.bloqueCuenta?`<div class="cta5">${A.bloqueCuenta()}</div>`:'')
      +(T.length?`<div class="k5 nm5k">${tiles(T.slice(0,4)).replace(/tl5 n\d/,"tl5 g22")}${P.length>1?`<div class="sp5"><p class="gt5">Tus seguidores en Instagram${pc!=null?`<span class="chp5">${I(pc>=0?'sube':'baja')}${pc>0?'+':''}${nf(pc,1)}%</span>`:''}</p>${curva(P,P.map(z=>z[1]),'#7E8034',x=>nf(x),1,1)}<p class="gn5">Últimas ${P.length} semanas${M.desde?` · «esta semana» va del ${fdm(M.desde)} al ${fdm(M.hasta)}`:''}</p></div>`:''}</div>`:'')
      +cardCampInicio()+cardHitos()
      +`<div class="k5 ta5"><div class="s5 in"><h2>Recomendaciones</h2><button class="lk5" data-v5t="1">${pendT.length>3?`Ver las ${pendT.length}`:'Ver todas'} ${I('chev')}</button></div><p class="gn5" style="margin:-2px 0 8px">Basadas en la inteligencia colectiva de los artistas y la IA.</p>${pend.length?`<div class="k23 kt5">${pend.map(t=>`<div class="t23"><button class="cb22" data-hecha="${t.id}" data-est="hecha" aria-label="Marcar como hecha"></button>${ic22(A.catTarea22(t)[0],'ti')}<button class="tx" data-tarea="${t.id}"><b>${esc(t.titulo)}</b></button></div>`).join('')}</div>`:'<p class="gn5">No tenés recomendaciones pendientes.</p>'}</div>`
      +`<button class="k5 fo5" data-ir="formacion">${ic22('formacion','im5c')}<span><b class="ti5">Formación</b><small>Estrategia, contenido, anuncios y más para tu proyecto.</small></span><span class="bt5 co">Seguir aprendiendo ${I('flecha')}</span></button>`+cierre12(); }

  const TABS=t=>t==='inicio'||t==='hitos'||t==='campanas'||/^camp:/.test(t)||/^ad:/.test(t);
  return {
    ok:TABS,
    nav:t=>t==='hitos'?'proyecto':(t==='campanas'||/^camp:|^ad:/.test(t))?'metricas':null,
    hd:()=>{ const NOT=A.NOT||[]; return `<div class="hd"><button class="marca" data-ir="inicio" aria-label="Inicio"><span class="sm-logo ia" aria-label="Semilla IA, tu app de artista. Beta 2.2"><svg aria-hidden="true" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#C97080" stroke-width="1.5"><line x1="22" y1="22" x2="4" y2="22"/><line x1="22" y1="22" x2="40" y2="22"/><line x1="22" y1="22" x2="22" y2="4"/><line x1="22" y1="22" x2="22" y2="40"/><line x1="22" y1="22" x2="8" y2="8"/><line x1="22" y1="22" x2="36" y2="36"/><line x1="22" y1="22" x2="36" y2="8"/><line x1="22" y1="22" x2="8" y2="36"/></g><path d="M22,10 C26,14 28,18 28,22 C28,26 26,30 22,34 C18,30 16,26 16,22 C16,18 18,14 22,10Z" fill="#7A8A42"/><line x1="22" y1="11" x2="22" y2="33" stroke="white" stroke-width="0.8" opacity="0.6"/><g fill="#C97080"><circle cx="4" cy="22" r="2.5"/><circle cx="40" cy="22" r="2.5"/><circle cx="22" cy="4" r="2.5"/><circle cx="22" cy="40" r="2.5"/><circle cx="8" cy="8" r="2.5"/><circle cx="36" cy="36" r="2.5"/><circle cx="36" cy="8" r="2.5"/><circle cx="8" cy="36" r="2.5"/></g></svg><span><b>SEMILLA <i>IA</i></b><small class="baj5">Tu app de artista</small></span><em><u>BETA</u><s>2.2</s></em></span></button>
      <button class="rd" id="v4bell" aria-label="Avisos">${I('campana')}${NOT.some(n=>!n.leida)?'<span class="pt"></span>':''}</button><button class="rd av" data-ir="cuenta" aria-label="Tu cuenta">${esc(A.INI())}</button></div>`; },
    sc:t=>{ try{
      if(t==='inicio') return scInicio(); if(t==='hitos') return scHitos(); if(t==='campanas') return scCampanas();
      if(/^camp:/.test(t)){ const p=t.split(':'); return scCamp(p[1],p[2]||''); }
      if(/^ad:/.test(t)){ const p=t.split(':'); return scAd(p[1],p[2]); }
      if(t==='proyecto') return hero('Tu','proyecto','Todo lo que construís, en un solo lugar.','tu-proyecto')+`<div id="v5webs"></div>`+bloqueObj()+cardPlaylists()+`<div class="or5 pr">${A.scProyecto()}</div>`;
      if(t==='metricas') return hero('Tus','métricas','Cómo vienen tus redes, tus contenidos y tus campañas.','metricas')+cardCampInicio()+`<div class="or5">${A.scMetricas()}</div>`;
      if(t==='formacion') return hero('Tu','formación','Clases, drops y materiales para tu proyecto.','formacion')+`<div class="or5">${A.scFormacion()}</div>`;
    }catch(e){ console.error('V5',e); } return null; },
    eventos:r=>{ r.classList.add('v5');
      clearInterval(S.tm); { const po=r.querySelector('#v5port'), SL=po?[...po.querySelectorAll('.sl5')]:[], DT=po?[...po.querySelectorAll('[data-v5p]')]:[];
        if(SL.length>1){ const ir=i=>{ S.hi=(i+SL.length)%SL.length; SL.forEach((e,k)=>e.classList.toggle('on',k===S.hi)); DT.forEach((e,k)=>e.classList.toggle('on',k===S.hi)); }, rel=()=>{ clearInterval(S.tm); S.tm=setInterval(()=>{ if(!document.hidden&&document.body.contains(po)) ir(S.hi+1); },6500); };
          DT.forEach(b=>b.onclick=()=>{ ir(Number(b.dataset.v5p)); rel(); }); let x0=null; po.ontouchstart=e=>{ x0=e.touches[0].clientX; }; po.ontouchend=e=>{ if(x0==null) return; const dx=e.changedTouches[0].clientX-x0; x0=null; if(Math.abs(dx)>45){ ir(S.hi+(dx<0?1:-1)); rel(); } }; rel(); } }
      const or=r.querySelector('.or5');
      if(or&&or.classList.contains('pr')){ seccion(or,/Avance de tus metas/i).concat(seccion(or,/Metas cumplidas/i)).forEach(e=>e.remove());   // los objetivos ya van arriba, unificados
        const W=seccion(or,/P[aá]ginas de tu web|Tu p[aá]gina web/i), dst=r.querySelector('#v5webs');   // Tus webs: bien arriba
        if(W.length&&dst){ const h=W[0].querySelector('h2'); if(h) h.textContent=(A.WEBS||[]).length>1?'Tus webs':'Tu web'; W.forEach(e=>dst.appendChild(e)); }
        if(r.querySelector('.py5')) or.querySelectorAll('[data-prox^="Playlists"]').forEach(e=>e.remove()); }
      objTxt(or);
      if(or){ const RD={camara:'ig',musica:'sp',play:'yt',gente:'fb'};   // 16/12 (Agus): el logo de cada red en Métricas
        or.querySelectorAll('.c5 .tile[data-ic]').forEach(t=>{ const k=RD[t.dataset.ic]; if(k){ t.innerHTML=RED[k]; t.classList.add('rt5'); } });
        or.querySelectorAll('.e5 .h5').forEach(h=>{ if(h.querySelector('.rl5i')) return; const x=h.textContent, k=/spotify|oyentes|reproducciones/i.test(x)?'sp':/youtube|vistas|suscriptor/i.test(x)?'yt':/facebook/i.test(x)?'fb':/tiktok/i.test(x)?'tt':/instagram|seguidor|visitas al perfil/i.test(x)?'ig':null; if(k){ h.insertAdjacentHTML('afterbegin',`<span class="rl5i">${RED[k]}</span>`); h.classList.add('cr5'); } }); }
      if(!r._v5mo){ r._v5mo=new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.classList&&n.classList.contains('hoja')&&/meta/i.test((n.querySelector('h2')||{}).textContent||'')){ objTxt(n); n.querySelectorAll('[placeholder]').forEach(i=>{ i.placeholder=i.placeholder.replace(/\bmeta\b/g,'objetivo'); }); } }))); r._v5mo.observe(r,{childList:true}); }
      r.querySelectorAll('[data-v5per]').forEach(b=>b.onclick=()=>{ S.per=b.dataset.v5per; A.LS('v5per',S.per); const y=window.scrollY; A.pintar(); window.scrollTo(0,y); });
      r.querySelectorAll('[data-v5t]').forEach(b=>b.onclick=()=>{ A.ir('proyecto'); setTimeout(()=>{ const h=[...document.querySelectorAll('#v4 .or5 .s22 h2')].find(x=>/Tareas|Recomendaciones/i.test(x.textContent)); if(h){ h.scrollIntoView({block:'start'}); window.scrollBy(0,-84); } },60); });
      const d=r.querySelector('.dt5'); if(d) d.ontoggle=()=>{ S.pau=d.open; };
      const rd=r.querySelector('#v5redes'); if(rd) rd.onclick=()=>A.conexiones&&A.conexiones(); },
    css:`
  #v4.v5{--n5:#1C3557;--o5:#7E8034;--o5d:#5F6124;--o5l:#DADCA6;--c5:#E9806E;--c5d:#C95B48;--k5:#FBF8F2;--l5:#E4DCCB;--g5:#5E5A52;--cr5:#F7F1E6}
  #v4.v5 .hd{background:var(--cr5)} #v4.v5 .hd .lg5{height:38px;width:auto;display:block}
  #v4.v5 .g12{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0 10px}
  #v4.v5 .g12 button{border:1px solid #E7DAC0;background:#FCF4E6;border-radius:16px;padding:0;overflow:hidden;display:flex;flex-direction:column;text-align:left;color:var(--n5);box-shadow:0 2px 0 rgba(28,53,87,.07)}
  #v4.v5 .g12 .im{display:block;aspect-ratio:3.5/1;background:#FBF2E3;border-bottom:1.5px solid #D2C8B2;overflow:hidden}
  #v4.v5 .g12 .im img{width:100%;height:100%;object-fit:cover;display:block}
  #v4.v5 .g12 .lb{display:flex;align-items:center;gap:8px;padding:9px 10px 10px;min-width:0}
  #v4.v5 .g12 .lb svg{width:27px;height:27px;flex:none}
  #v4.v5 .g12 .lb b{font:italic 800 22px/22px "Barlow Condensed",system-ui,sans-serif;letter-spacing:.2px;white-space:nowrap}
  #v4.v5 .ar5.co{right:-16px;top:auto;bottom:-34px;transform:none;width:172px;height:auto} #v4.v5 .sl5 .ar5.co{right:-16px}
  #v4.v5 .ar5.co img{display:block;width:100%;height:auto}
  #v4.v5 .ar5.co.mg{width:186px}
  #v4.v5 .ar5.tira,#v4.v5 .sl5 .ar5.tira{width:204px;height:auto;right:-24px;transform:translateY(-50%) rotate(-4deg);filter:drop-shadow(0 3px 0 rgba(28,53,87,.12))}
  #v4.v5 .ar5.tira img{display:block;width:100%;height:auto;border-radius:2px}
  #v4.v5 .bn12{margin:22px -16px 6px;text-align:left} #v4.v5 .bn12 img{display:block;width:100%;height:auto} #v4.v5 .bn12 .t5{padding:10px 16px 0;font-size:30px} #v4.v5 .bn12 .t5 em{font-size:32px}
  #v4.v5 .ac6{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 10px;margin:16px 2px 6px} #v4.v5 .ac6 button{border:0;background:none;padding:0;display:flex;flex-direction:column;align-items:center;gap:5px;font:800 17px/20px "Barlow Condensed",sans-serif;color:var(--n5);letter-spacing:.2px} #v4.v5 .ac6 img{width:76px;height:76px;display:block}
  #v4.v5 .hd .marca{gap:8px} #v4.v5 .hd .sm-logo{font-size:14px} #v4.v5 .hd .sm-logo small{color:inherit;text-transform:none} #v4.v5 .hd .sm-logo{font-size:16px} #v4.v5 .hd .sm-logo.ia b{font-weight:900} #v4.v5 .hd .sm-logo.ia b i{color:#E2604E} #v4.v5 .hd .sm-logo.ia small.baj5{position:relative;display:inline-block;font-size:.86em;font-style:italic;font-weight:800;letter-spacing:0;margin-top:.22em;padding-bottom:.34em;color:#1A2456} #v4.v5 .hd .sm-logo.ia small.baj5::after{content:"";position:absolute;left:-.15em;right:-.35em;bottom:0;height:.3em;border-top:.13em solid #E2604E;border-radius:50%/100% 100% 0 0} #v4.v5 .hd .sm-logo.ia svg g[stroke]{stroke:#E2604E} #v4.v5 .hd .sm-logo.ia svg g[fill]{fill:#E2604E} #v4.v5 .hd .sm-logo.ia em u{border-color:#E2604E;color:#E2604E} #v4.v5 .bv5{font:700 11px/14px "DM Sans",system-ui,sans-serif;letter-spacing:.4px;text-transform:uppercase;color:var(--o5d);background:var(--o5l);border-radius:999px;padding:3px 8px;white-space:nowrap}
  #v4.v5 .tl5.g22{grid-template-columns:1fr 1fr;gap:12px 0} #v4.v5 .tl5.g22>div{border-left:1px solid var(--l5);padding:2px 10px} #v4.v5 .tl5.g22>div:nth-child(odd){border-left:0;padding-left:0} #v4.v5 .tl5.g22 small{font-size:11px;letter-spacing:.3px} #v4.v5 .tl5.g22 b{font-size:30px;line-height:32px}
  #v4.v5 .tile.rt5{background:none!important;border:0!important;padding:0} #v4.v5 .tile.rt5 svg{width:34px;height:34px;stroke:none;fill:initial}
  #v4.v5 .h5.cr5{position:relative;padding-left:40px} #v4.v5 .rl5i{position:absolute;left:0;top:2px;width:30px;height:30px} #v4.v5 .rl5i svg{width:30px;height:30px;display:block}
  #v4.v5 .kt5{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important}
  #v4.v5 .h5.gr.po5{display:block;min-height:0;padding:14px 16px 12px}
  #v4.v5 .kk5{position:relative;z-index:3;font:600 14px/18px "DM Sans",system-ui,sans-serif;letter-spacing:.2px;color:var(--o5d);margin:0 0 6px} #v4.v5 .kk5 b{font-weight:800;color:var(--n5)}
  #v4.v5 .ss5{display:grid} #v4.v5 .sl5{grid-area:1/1;position:relative;min-height:176px;display:flex;align-items:center;opacity:0;visibility:hidden;transform:translateX(14px);transition:opacity .45s ease,transform .45s ease,visibility 0s .45s} #v4.v5 .sl5.on{opacity:1;visibility:visible;transform:none;transition:opacity .45s ease,transform .45s ease}
  #v4.v5 .sl5 .ar5{right:-30px} #v4.v5 .sl5 .ar5.est{right:-38px} #v4.v5 .sl5 .ar5.ic{width:170px;height:160px} #v4.v5 .sl5 .ar5.ic .ai5{width:150px;height:150px;right:10px;top:2px} #v4.v5 .sl5 .ar5.ic .es5{width:128px;height:128px} #v4.v5 .sl5 .ar5.ic .mo5{width:118px;height:88px}
  #v4.v5 .h5.gr.po5 .sl5 .t5 em{font-size:38px} #v4.v5 .h5.gr.po5 .tx5{max-width:60%} #v4.v5 .sl5 p{margin:10px 0 0;font-size:14.5px;line-height:19px}
  #v4.v5 .bp5{display:inline-flex;align-items:center;gap:6px;margin-top:10px;border:0;border-radius:10px;background:var(--n5);color:#F7F1E6;padding:9px 14px;font:800 16px/18px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.6px;text-decoration:none} #v4.v5 .bp5 svg{width:16px;height:16px}
  #v4.v5 .dp5{position:relative;z-index:3;display:flex;gap:6px;margin-top:8px} #v4.v5 .dp5 button{width:8px;height:8px;border-radius:50%;border:0;padding:0;background:#D8D0BD;transition:width .25s} #v4.v5 .dp5 button.on{width:22px;border-radius:4px;background:var(--o5)}
  #v4.v5 #v5webs:empty{display:none} #v4.v5 #v5webs{margin:0 0 4px}
  #v4.v5 .ob5{padding:4px 14px 14px} #v4.v5 .fb5{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid var(--l5);background:none;text-align:left;font:inherit;color:inherit;padding:12px 0} #v4.v5 .fb5>span{flex:1;min-width:0} #v4.v5 .fb5 b{display:block;font:800 20px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .fb5 small{display:block;font-size:13.5px;line-height:18px;color:var(--g5)} #v4.v5 .fb5 strong{font:800 24px/26px "Barlow Condensed",sans-serif;color:var(--o5d);flex:none}
  #v4.v5 .ul5{display:flex;align-items:center;gap:10px} #v4.v5 .ul5>span{flex:1;min-width:0} #v4.v5 .ul5 small{display:block;font:700 11px/15px "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:.5px;color:var(--o5d)} #v4.v5 .ul5 b{display:block;font:800 20px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .ul5 span span{display:block;font-size:13.5px;line-height:18px;color:var(--g5)} #v4.v5 .ul5 em{font-style:normal;display:inline-flex;align-items:center;gap:2px;font:700 13px/18px "DM Sans",sans-serif;color:var(--o5d);white-space:nowrap} #v4.v5 .ul5 em svg{width:16px;height:16px}
  #v4.v5 .py5 .ci5a{margin-bottom:2px} #v4.v5 .fy5{display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid var(--l5);text-decoration:none;color:inherit} #v4.v5 .fy5:last-child{border-bottom:0;padding-bottom:2px} #v4.v5 .fy5>span{flex:1;min-width:0} #v4.v5 .fy5 b{display:block;font-size:15.5px;line-height:20px;color:var(--n5)} #v4.v5 .fy5 small{display:block;font-size:13px;color:var(--g5)} #v4.v5 .fy5 i{font-style:normal;display:inline-flex;align-items:center;gap:5px;background:var(--o5);color:#fff;border-radius:10px;padding:8px 12px;font:800 16px/18px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.5px} #v4.v5 .fy5 i svg{width:15px;height:15px}
  #v4.v5 .sc{padding:0 16px 8px}
  #v4.v5 .h5{position:relative;margin:0 -16px 14px;padding:22px 16px 16px;min-height:132px;overflow:hidden;display:flex;align-items:flex-end}
  #v4.v5 .h5.gr{min-height:206px;align-items:center}
  #v4.v5 .h5.ch{min-height:112px;margin-bottom:6px}
  #v4.v5 .h5 .tx5{position:relative;z-index:2;max-width:66%}
  #v4.v5 .h5.gr .tx5{max-width:62%}
  #v4.v5 .t5{font:800 40px/.96 "Barlow Condensed",system-ui,sans-serif;text-transform:uppercase;color:var(--n5);letter-spacing:.2px}
  #v4.v5 .t5 span{display:block}
  #v4.v5 .t5 em{display:inline-block;font-style:italic;color:var(--o5d);margin:4px 0 0 -6px;padding:1px 14px 3px 8px;background:var(--o5l);border-radius:5px 14px 6px 12px/10px 5px 12px 6px;transform:rotate(-1.4deg);-webkit-box-decoration-break:clone;box-decoration-break:clone}
  #v4.v5 .h5.gr .t5{font-size:32px} #v4.v5 .h5.gr .t5 em{font-size:46px;margin-top:6px}
  #v4.v5 .h5.ch .t5 em{font-size:31px;line-height:1.02;font-style:normal;color:var(--n5);background:none;padding:0;margin:0;transform:none;display:block}
  #v4.v5 .t5.sm em{font-size:30px;line-height:1.02}
  #v4.v5 .h5 p{margin:10px 0 0;font-size:15px;line-height:20px;color:var(--g5)}
  #v4.v5 .ar5{position:absolute;right:-14px;top:50%;width:150px;height:140px;transform:translateY(-50%);z-index:1}
  #v4.v5 .ar5 .es5{position:absolute;left:-6px;top:-4px;width:112px;height:112px;transform:rotate(8deg)}
  #v4.v5 .ar5 .mo5{position:absolute;right:0;bottom:2px;width:104px;height:78px;background:var(--o5);border-radius:62% 38% 44% 56%/58% 46% 54% 42%;transform:rotate(-8deg)}
  #v4.v5 .ar5 .ai5{position:absolute;right:16px;top:6px;width:128px;height:128px;object-fit:contain;filter:drop-shadow(0 4px 8px rgba(28,53,87,.18))}
  #v4.v5 .ar5.est{width:196px;height:196px;right:-22px}
  #v4.v5 .ar5.est .es5{width:150px;height:150px;left:-10px;top:-6px}
  #v4.v5 .ar5.est .mo5{width:120px;height:92px;right:-6px;bottom:0}
  #v4.v5 .ar5.est img{position:absolute;right:20px;top:22px;width:150px;height:150px;object-fit:cover;object-position:62% 40%;border-radius:54% 46% 40% 60%/52% 44% 56% 48%;transform:rotate(-3deg);box-shadow:0 8px 20px rgba(28,53,87,.22)}
  #v4.v5 .vo5{display:inline-flex;align-items:center;gap:6px;border:0;background:none;padding:0 0 8px;font:700 14px/20px "DM Sans",system-ui,sans-serif;color:var(--o5d)} #v4.v5 .vo5 svg{width:18px;height:18px}
  #v4.v5 .vo5.sl{padding:16px 0 4px}
  #v4.v5 .k5{display:block;width:100%;background:var(--k5);border:1px solid var(--l5);border-radius:16px;padding:14px;margin:0 0 12px;text-align:left;color:inherit;font:inherit;box-shadow:0 1px 0 rgba(28,53,87,.04)}
  #v4.v5 .s5{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:20px 2px 10px} #v4.v5 .s5.in{margin:0 0 10px}
  #v4.v5 .s5 h2,#v4.v5 .ti5{font:800 24px/26px "Barlow Condensed",system-ui,sans-serif;text-transform:uppercase;color:var(--n5);margin:0;letter-spacing:.2px;display:flex;align-items:center;gap:8px}
  #v4.v5 .s5 h2::before{display:none}
  #v4.v5 .lk5{display:inline-flex;align-items:center;gap:2px;border:0;background:none;padding:0;font:700 14px/20px "DM Sans",system-ui,sans-serif;color:var(--o5d);white-space:nowrap} #v4.v5 .lk5 svg{width:16px;height:16px}
  #v4.v5 .nn5{min-width:30px;height:30px;border-radius:15px;background:var(--o5l);color:var(--o5d);display:grid;place-items:center;font:800 18px/1 "Barlow Condensed",sans-serif;padding:0 8px}
  #v4.v5 .tl5{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:2px 0}
  #v4.v5 .tl5.n2{grid-template-columns:repeat(2,1fr)} #v4.v5 .tl5.n4{grid-template-columns:repeat(4,1fr)}
  #v4.v5 .tl5>div{padding:6px 8px;border-left:1px solid var(--l5);min-width:0} #v4.v5 .tl5>div:first-child,#v4.v5 .tl5.n3>div:nth-child(3n+1),#v4.v5 .tl5.n5>div:nth-child(3n+1),#v4.v5 .tl5.n6>div:nth-child(3n+1),#v4.v5 .tl5.n7>div:nth-child(3n+1){border-left:0;padding-left:0}
  #v4.v5 .tl5.n5>div:nth-child(n+4),#v4.v5 .tl5.n6>div:nth-child(n+4),#v4.v5 .tl5.n7>div:nth-child(n+4){margin-top:10px;padding-top:10px;border-top:1px solid var(--l5)}
  #v4.v5 .tl5 small{display:block;font:700 11px/14px "DM Sans",system-ui,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:var(--g5)}
  #v4.v5 .tl5 b{display:block;font:800 27px/30px "Barlow Condensed",system-ui,sans-serif;color:var(--n5);white-space:nowrap;margin-top:2px}
  #v4.v5 .tl5 .hi b{color:var(--o5d)}
  #v4.v5 .tl5.n4 b{font-size:24px} #v4.v5 .tl5.n4 small{font-size:10px;letter-spacing:.2px}
  #v4.v5 .sc>.tl5{background:var(--k5);border:1px solid var(--l5);border-radius:16px;padding:12px 14px;margin:0 0 12px}
  #v4.v5 .gn5{margin:8px 0 0;font-size:12.5px;line-height:17px;color:#8A857A} #v4.v5 .gt5{margin:6px 0 0;font:700 13px/18px "DM Sans",sans-serif;color:var(--n5);text-transform:uppercase;letter-spacing:.4px}
  #v4.v5 .cv5{display:block;width:100%;height:auto;margin:2px 0 0}
  #v4.v5 .chp5{float:right;display:inline-flex;align-items:center;gap:3px;background:var(--o5l);color:var(--o5d);font-weight:700;border-radius:8px;padding:2px 8px;margin-top:-2px;text-transform:none;letter-spacing:0} #v4.v5 .chp5 svg{width:14px;height:14px}
  #v4.v5 .dot5{width:10px;height:10px;border-radius:50%;background:var(--o5);flex:none;display:inline-block}
  #v4.v5 .pi5{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:4px 10px;font:700 12px/16px "DM Sans",sans-serif;background:#ECE7DA;color:var(--g5);white-space:nowrap;flex:none} #v4.v5 .pi5 i{width:7px;height:7px;border-radius:50%;background:#A39D8E}
  #v4.v5 .pi5.on{background:var(--o5l);color:var(--o5d)} #v4.v5 .pi5.on i{background:var(--o5)}
  #v4.v5 .bt5{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:12px;border:0;background:var(--n5);color:#F7F1E6;font:800 18px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.6px;text-decoration:none;padding:0 16px;margin-top:12px;width:100%} #v4.v5 .bt5 svg{width:18px;height:18px}
  #v4.v5 .bt5.ol{background:var(--o5)} #v4.v5 .bt5.co{background:var(--c5d);width:auto;min-height:40px;font-size:16px;margin:0;white-space:nowrap}
  #v4.v5 .ps5{display:flex;gap:6px;background:#EFE9DC;border-radius:12px;padding:4px;margin:0 0 12px}
  #v4.v5 .ps5 button{flex:1;border:0;background:none;border-radius:9px;min-height:36px;font:700 13.5px/18px "DM Sans",sans-serif;color:var(--g5);padding:0 4px} #v4.v5 .ps5 button.on{background:var(--n5);color:#F7F1E6}
  #v4.v5 .st5{display:flex;gap:0;border-bottom:2px solid var(--l5);margin:4px 0 14px} #v4.v5 .st5 button{flex:1;border:0;background:none;padding:10px 2px;font:800 18px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.3px;color:#8A857A;margin-bottom:-2px;border-bottom:3px solid transparent} #v4.v5 .st5 button.on{color:var(--n5);border-bottom-color:var(--o5)}
  #v4.v5 .ep5{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:14px;color:var(--g5)}
  #v4.v5 .rd5{display:flex;align-items:center;gap:12px;padding:12px 14px} #v4.v5 .rd5>b{font:800 17px/17px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5);padding-right:12px;border-right:1px solid var(--l5)}
  #v4.v5 .rl5{display:flex;gap:8px;flex:1} #v4.v5 .rl5 svg{width:28px;height:28px} #v4.v5 .ma5{display:flex;align-items:center;gap:6px;padding-left:12px;border-left:1px solid var(--l5)} #v4.v5 .ma5 svg{width:30px;height:24px} #v4.v5 .ma5 b{display:block;font-size:13px;line-height:15px;color:var(--n5)} #v4.v5 .ma5 small{display:block;font-size:11.5px;line-height:14px;color:var(--o5d)}
  #v4.v5 .ch5{width:18px;height:18px;color:#A39D8E;flex:none;margin-left:auto}
  #v4.v5 .sp5{margin-top:8px;padding-top:6px;border-top:1px solid var(--l5)}
  #v4.v5 .ci5a,#v4.v5 .fo5{display:flex;align-items:center;gap:12px} #v4.v5 .ci5a{margin-bottom:10px;padding-bottom:10px;border-bottom:1px solid var(--l5)}
  #v4.v5 .im5c{width:76px;height:76px;object-fit:contain;flex:none} #v4.v5 .ci5a small,#v4.v5 .fo5 small{display:block;font-size:13.5px;line-height:18px;color:var(--g5);margin-top:2px}
  #v4.v5 .fo5{flex-wrap:wrap} #v4.v5 .fo5>span:nth-child(2){flex:1;min-width:150px} #v4.v5 .fo5 .bt5{margin-left:auto}
  #v4.v5 .hg5{display:grid;gap:10px} #v4.v5 .hg5>div{border-left:4px solid var(--o5);padding:2px 0 2px 12px} #v4.v5 .hg5>div.px{border-left-color:var(--c5)}
  #v4.v5 .hg5 small{display:block;font:700 11px/15px "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:.5px;color:var(--g5);margin-bottom:4px}
  #v4.v5 .hx5{display:flex;align-items:center;gap:10px} #v4.v5 .hx5 b{display:block;font:800 21px/23px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .hx5 span span{display:block;font-size:14px;line-height:19px;color:var(--g5)}
  #v4.v5 .ih5{width:46px;height:46px;object-fit:contain;flex:none}
  #v4.v5 .ft5{display:flex;align-items:flex-start;gap:10px;width:100%;border:0;border-top:1px solid var(--l5);background:none;padding:10px 0;text-align:left;font:inherit;color:inherit} #v4.v5 .ft5 i{width:18px;height:18px;border:2px solid var(--n5);border-radius:5px;flex:none;margin-top:2px} #v4.v5 .ft5 span{font-size:15px;line-height:20px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  #v4.v5 .an5{font:800 22px/26px "Barlow Condensed",sans-serif;color:var(--o5d);margin:14px 4px 6px}
  #v4.v5 .lh5{padding:4px 14px;position:relative}
  #v4.v5 .fh5{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;text-align:left;font:inherit;color:inherit;padding:12px 0 12px 22px;position:relative;border-bottom:1px solid var(--l5)} #v4.v5 .fh5:last-child{border-bottom:0}
  #v4.v5 .fh5::before{content:"";position:absolute;left:5px;top:0;bottom:0;width:2px;background:var(--o5l)} #v4.v5 .fh5:first-child::before{top:50%} #v4.v5 .fh5:last-child::before{bottom:50%}
  #v4.v5 .fh5 .pt5{position:absolute;left:0;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:var(--o5);border:2px solid var(--k5);z-index:1}
  #v4.v5 .fh5.hi .pt5{width:16px;height:16px;left:-2px;margin-top:-8px;background:var(--c5)} #v4.v5 .lh5.px .fh5 .pt5{background:var(--k5);border:2px solid var(--c5)} #v4.v5 .lh5.px .fh5::before{background:repeating-linear-gradient(var(--c5) 0 4px,transparent 4px 8px);opacity:.6}
  #v4.v5 .th5{flex:1;min-width:0} #v4.v5 .th5 small{display:block;font:700 11px/15px "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:.5px;color:var(--o5d)} #v4.v5 .th5 b{display:block;font:800 20px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .th5>span{display:block;font-size:14px;line-height:19px;color:var(--g5)}
  #v4.v5 .fh5.hi .th5 b{color:var(--c5d)}
  #v4.v5 .ba5{display:block;height:7px;border-radius:4px;background:#ECE7DA;margin-top:6px;overflow:hidden} #v4.v5 .ba5 i{display:block;height:100%;background:var(--o5);border-radius:4px}
  #v4.v5 .rh5{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px} #v4.v5 .rh5 b{font:800 24px/26px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .rh5 small{font-size:13.5px;color:var(--g5);margin-left:auto}
  #v4.v5 .fa5,#v4.v5 .fp5{display:flex;align-items:center;gap:10px;width:100%;border:0;border-bottom:1px solid var(--l5);background:none;text-align:left;font:inherit;color:inherit;padding:12px 0} #v4.v5 .fa5:last-child,#v4.v5 .fp5:last-child{border-bottom:0}
  #v4.v5 .av5,#v4.v5 .lp5{padding:2px 14px} #v4.v5 .fa5 span,#v4.v5 .fp5>span:nth-of-type(1){flex:1;min-width:0} #v4.v5 .fa5 b,#v4.v5 .fp5 b{display:block;font-size:15.5px;line-height:20px;color:var(--n5)} #v4.v5 .fa5 span span,#v4.v5 .fp5 small{display:block;font-size:13.5px;line-height:18px;color:var(--g5)}
  #v4.v5 .fa5.al b{color:var(--c5d)} #v4.v5 .fp5.off{opacity:.62}
  #v4.v5 .vp5{text-align:right;flex:none} #v4.v5 .vp5 b{font:800 22px/24px "Barlow Condensed",sans-serif;color:var(--o5d)}
  #v4.v5 .ct5{display:flex;align-items:center;gap:10px;margin-bottom:10px} #v4.v5 .ic5{width:58px;height:58px;object-fit:contain;flex:none} #v4.v5 .tt5{flex:1;min-width:0} #v4.v5 .tt5 b{display:block;font:800 22px/23px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .tt5 small{display:block;font-size:13px;line-height:17px;color:var(--g5);margin-top:2px}
  #v4.v5 .cc5 .tl5,#v4.v5 .pb5 .tl5{background:#F3EEE2;border-radius:12px;padding:10px 12px} #v4.v5 .cc5.off,#v4.v5 .ad5.off,#v4.v5 .pb5.off{background:#F3EEE3}
  #v4.v5 .cf5{display:flex;align-items:center;gap:10px;margin-top:10px} #v4.v5 .th5s{display:flex} #v4.v5 .th5s img{width:30px;height:38px;object-fit:cover;border-radius:6px;border:2px solid var(--k5);margin-left:-8px} #v4.v5 .th5s img:first-child{margin-left:0}
  #v4.v5 .cn5{flex:1;font-size:13.5px;color:var(--g5)} #v4.v5 .go5{display:inline-flex;align-items:center;gap:4px;background:var(--o5);color:#fff;border-radius:10px;padding:7px 12px;font:800 16px/18px "Barlow Condensed",sans-serif;text-transform:uppercase;letter-spacing:.5px} #v4.v5 .go5 svg{width:16px;height:16px}
  #v4.v5 .cm5 .fc5{display:grid;grid-template-columns:1fr auto;gap:4px 10px;align-items:center;width:100%;border:0;border-top:1px solid var(--l5);background:none;text-align:left;font:inherit;color:inherit;padding:10px 0} #v4.v5 .fc5 .nm5 b{display:block;font-size:15px;line-height:19px;color:var(--n5)} #v4.v5 .fc5 .nm5 small{display:block;font-size:13px;color:var(--g5)}
  #v4.v5 .fc5 .br5{grid-column:1;height:10px;border-radius:5px;background:#ECE7DA;overflow:hidden} #v4.v5 .fc5 .br5 i{display:block;height:100%;background:var(--c5);border-radius:5px} #v4.v5 .fc5 .br5 i.bu{background:var(--o5)} #v4.v5 .fc5 .vl5{grid-row:1/3;grid-column:2;font:800 24px/26px "Barlow Condensed",sans-serif;color:var(--n5)}
  #v4.v5 .dq5{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px} #v4.v5 .k5.dq5{padding:10px} #v4.v5 .dq5>div{background:#F3EEE2;border-radius:10px;padding:8px 10px;min-width:0} #v4.v5 .dq5 .w2{grid-column:1/3}
  #v4.v5 .dq5 small,#v4.v5 .aq5 small,#v4.v5 .pa5 small,#v4.v5 .tx5b small{display:block;font:700 10.5px/14px "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:.6px;color:var(--g5)} #v4.v5 .dq5 b{display:block;font-size:15px;line-height:19px;color:var(--n5);margin-top:2px}
  #v4.v5 .aq5{margin:0 0 12px} #v4.v5 .aq5 div{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px} #v4.v5 .aq5 span{background:var(--o5l);color:var(--o5d);border-radius:999px;padding:4px 10px;font-size:13px;font-weight:600}
  #v4.v5 .ex5{margin:-4px 0 12px;font-size:13px;color:var(--g5)}
  #v4.v5 .mj5{display:inline-block;font:800 13px/16px "Barlow Condensed",sans-serif;font-style:normal;text-transform:uppercase;letter-spacing:.6px;background:var(--c5);color:#fff;border-radius:6px;padding:3px 8px;transform:rotate(-1.5deg)} #v4.v5 .mj5.bl{margin:0 0 10px}
  #v4.v5 .pa5{margin-top:12px} #v4.v5 .pa5 div{display:flex;gap:8px;overflow-x:auto;margin-top:6px;padding-bottom:2px} #v4.v5 .pa5 button{flex:none;width:76px;border:0;background:none;padding:0;text-align:left;font:inherit;color:inherit} #v4.v5 .pa5 img{width:76px;height:95px;object-fit:cover;border-radius:10px;display:block;background:#E4DCCB} #v4.v5 .pa5 span{display:block;font-size:11.5px;line-height:14px;margin-top:4px;color:var(--g5);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  #v4.v5 .ad5{display:flex;gap:12px;padding:10px} #v4.v5 .mi5{position:relative;width:86px;height:108px;border-radius:12px;overflow:hidden;background:#E4DCCB;flex:none} #v4.v5 .mi5 img,#v4.v5 .ai5x img{width:100%;height:100%;object-fit:cover;display:block}
  #v4.v5 .pl5{position:absolute;left:6px;bottom:6px;width:24px;height:24px;border-radius:50%;background:rgba(28,53,87,.82);color:#fff;display:grid;place-items:center} #v4.v5 .pl5 svg{width:12px;height:12px;fill:#fff;stroke:none}
  #v4.v5 .bd5{flex:1;min-width:0;display:flex;flex-direction:column} #v4.v5 .bd5 .l1{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center} #v4.v5 .bd5 .l1 b{font:800 21px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .bd5>small{font-size:13px;line-height:17px;color:var(--g5);margin-top:2px}
  #v4.v5 .mn5{display:grid;grid-template-columns:repeat(3,auto);gap:8px;margin-top:auto;padding-top:8px;justify-content:space-between} #v4.v5 .mn5 small{display:block;font:700 10px/13px "DM Sans",sans-serif;text-transform:uppercase;letter-spacing:.4px;color:var(--g5)} #v4.v5 .mn5 b{display:block;font:800 21px/23px "Barlow Condensed",sans-serif;color:var(--n5);white-space:nowrap} #v4.v5 .mn5 .hi b{color:var(--o5d)}
  #v4.v5 .dt5{margin:4px 0 0} #v4.v5 .dt5 summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px 4px;font:800 19px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5);cursor:pointer} #v4.v5 .dt5 summary::-webkit-details-marker{display:none} #v4.v5 .dt5 summary svg{width:18px;height:18px;transition:transform .15s} #v4.v5 .dt5[open] summary svg{transform:rotate(90deg)}
  #v4.v5 .pv5{display:flex;flex-direction:column;align-items:stretch;gap:10px} #v4.v5 .tr5{display:grid;grid-template-columns:repeat(4,1fr);gap:8px} #v4.v5 .tr5 span{position:relative;aspect-ratio:4/5;border-radius:9px;overflow:hidden;background:#E4DCCB} #v4.v5 .tr5 img{width:100%;height:100%;object-fit:cover;display:block} #v4.v5 .tr5 i{position:absolute;left:0;right:0;bottom:0;background:var(--c5);color:#fff;font:800 11px/15px "Barlow Condensed",sans-serif;font-style:normal;text-transform:uppercase;text-align:center}
  #v4.v5 .pt5x{flex:1;min-width:0} #v4.v5 .pt5x b{display:block;font:800 20px/22px "Barlow Condensed",sans-serif;text-transform:uppercase;color:var(--n5)} #v4.v5 .pt5x small{display:block;font-size:13px;line-height:17px;color:var(--g5);margin-top:2px}
  #v4.v5 .ag5{display:flex;gap:14px;margin:6px 0 14px;align-items:flex-start} #v4.v5 .ai5x{position:relative;width:46%;max-width:210px;aspect-ratio:4/5;border-radius:16px;overflow:hidden;background:#E4DCCB;flex:none;box-shadow:0 8px 22px rgba(28,53,87,.18);transform:rotate(-1.2deg)}
  #v4.v5 .at5{flex:1;min-width:0} #v4.v5 .at5 p{margin:8px 0;font-size:14px;line-height:19px;color:var(--g5)} #v4.v5 .at5 .mj5{display:block;width:max-content;margin-top:8px} #v4.v5 .at5 .bt5{font-size:16px;min-height:42px;padding:0 10px}
  #v4.v5 .tx5b p{margin:4px 0 0;font-size:14.5px;line-height:20px}
  #v4.v5 .va5{text-align:center;color:var(--g5);padding:22px 14px}
  #v4.v5 .or5>.c22:first-child,#v4.v5 .or5>div>.c22:first-child,#v4.v5 .or5>.c23:first-child,#v4.v5 .or5>div>.c23:first-child{display:none}
  #v4.v5 nav.v4n button.on{background:var(--o5)!important;color:#fff!important;border-radius:16px} #v4.v5 nav.v4n button.on span.ic{background:none!important;color:#fff} #v4.v5 nav.v4n button.on::after{display:none!important}
  `};
};
