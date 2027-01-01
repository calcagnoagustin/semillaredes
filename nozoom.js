/* 1/1/2027 (Agus): las apps no se agrandan ni se achican con los dedos como una web (se deformaban y quedaba poco pro).
   Se carga desde todas las apps y sus pantallas. Un elemento con data-zoom-ok sigue aceptando el gesto de dos dedos. */
(function(){
  if(window.__nozoom) return; window.__nozoom=1;
  try{
    var m=document.querySelector('meta[name=viewport]');
    if(!m){ m=document.createElement('meta'); m.name='viewport'; (document.head||document.documentElement).appendChild(m); }
    var c=m.getAttribute('content')||'width=device-width, initial-scale=1';
    if(!/user-scalable/.test(c)) c+=', maximum-scale=1, user-scalable=no';
    m.setAttribute('content',c);
    var st=document.createElement('style');
    st.textContent='html{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%;text-size-adjust:100%}body{touch-action:pan-x pan-y}a,button,input,select,textarea,label,[role=button]{touch-action:manipulation}';
    (document.head||document.documentElement).appendChild(st);
  }catch(e){}
  function ok(e){ try{ return !!(e.target&&e.target.closest&&e.target.closest('[data-zoom-ok]')); }catch(_){ return false; } }
  function no(e){ if(!ok(e)) e.preventDefault(); }
  ['gesturestart','gesturechange','gestureend'].forEach(function(n){ document.addEventListener(n,no,{passive:false}); });
  document.addEventListener('touchmove',function(e){ if(e.touches&&e.touches.length>1&&!ok(e)) e.preventDefault(); },{passive:false});
  document.addEventListener('wheel',function(e){ if(e.ctrlKey&&!ok(e)) e.preventDefault(); },{passive:false});
})();

/* 1/1/2027 (Agus: «se apaga la pantalla del celular y la app se reinicia: tiene que seguir vivo»).
   La app (la pantalla de inicio de cada cliente) carga todo adentro de un marco. Antes, al volver después de 5 minutos o cuando el teléfono
   cerraba la app, el marco volvía al inicio y se perdía el planner con el cambio en curso (el trabajo seguía en el servidor, pero no se veía).
   Ahora: mientras estás en el planner queda anotado dónde estás (qué planner y qué publicación); al volver, la app no recarga nada si el planner
   sigue abierto, y si el teléfono la había cerrado, vuelve a abrir el planner en la misma publicación. Salir con «Volver a la app» lo olvida. */
(function(){
  try{
    var K='pl_aca', P=location.pathname, arriba=(window.top===window);
    function lee(){ try{ var o=JSON.parse(localStorage.getItem(K)||'null'); return (o&&o.p&&Date.now()-o.t<60*60*1000)?o:null; }catch(e){ return null; } }
    function olvida(){ try{ localStorage.removeItem(K); }catch(e){} }
    if(/^\/[a-z0-9_-]+\/planner\/(index\.html)?$/i.test(P)){            /* estoy en un planner: anoto dónde */
      var cual=function(){ try{ var F=document.getElementById('feed'); if(!F||!F.classList.contains('on')) return ''; var L=F.querySelectorAll('.it[data-id]');
        for(var i=0;i<L.length;i++){ var r=L[i].getBoundingClientRect(); if(r.height>0&&r.bottom>170) return L[i].getAttribute('data-id'); } }catch(e){} return ''; };
      var h0=''; try{ var mh=(location.hash||'').match(/pl=([^&]+)/); if(mh) h0=decodeURIComponent(mh[1]); }catch(e){}   /* recién reabierto: todavía vale la publicación con la que volvió */
      var graba=function(){ try{ var c=cual(); if(c) h0=''; localStorage.setItem(K, JSON.stringify({p:P, q:location.search, id:c||h0, t:Date.now()})); }catch(e){} };
      var salio=false;
      graba(); setInterval(function(){ if(!document.hidden&&!salio) graba(); }, 8000);
      document.addEventListener('visibilitychange', function(){ if(document.hidden&&!salio) graba(); });
      document.addEventListener('click', function(e){ var a=e.target&&e.target.closest&&e.target.closest('a.vapp,a.vol'); if(!a) return; salio=true; olvida();
        try{ if(!arriba && typeof window.parent.__semillaInicio==='function'){ e.preventDefault(); e.stopPropagation(); window.parent.__semillaInicio(); } }catch(_){}   /* adentro de la app: vuelve al inicio de la app */
      }, true);
      return;
    }
    if(!arriba){ olvida(); return; }                                    /* otra pantalla de la app, adentro del marco: ya no está en el planner */
    var s=P.match(/^\/([a-z0-9_-]+)\/(index\.html)?$/i); if(!s) return;   /* la pantalla de inicio de la app de un cliente */
    var o=lee(), vale=!!(o && /^\/[a-z0-9_-]+\/planner\/(index\.html)?$/i.test(o.p) && o.p.toLowerCase().indexOf('/'+s[1].toLowerCase()+'/planner/')===0 && /^(\?[^#]*)?$/.test(o.q||''));
    document.addEventListener('DOMContentLoaded', function(){
      var f=document.getElementById('marco'); if(!f) return;
      if(vale) f.src=o.p+(o.q||'')+(o.id?'#pl='+encodeURIComponent(o.id):'');   /* el teléfono había cerrado la app: vuelve al planner, a la misma publicación */
      var orig=window.cargar;
      if(typeof orig==='function') window.__semillaInicio=function(){ orig(); };
      if(typeof orig==='function') window.cargar=function(){                 /* con el planner abierto no se recarga nada al volver */
        var enPlanner=false; try{ enPlanner=/\/planner\//.test(f.contentWindow.location.pathname); }catch(e){}
        if(enPlanner) return; return orig.apply(this, arguments); };
    });
  }catch(e){}
})();
