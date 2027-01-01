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
