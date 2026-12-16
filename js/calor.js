/* Mapa de calor de Semilla Redes (16/12/2026). Una sola línea en la web del cliente, antes de </body>:
   <script src="https://semillaredes.com/js/calor.js" data-k="CLAVE" defer></script>
   Guarda dónde toca la gente y hasta dónde baja. Sin cookies ni datos personales. */
(function () {
  var s = document.currentScript || {}, K = (s.dataset || {}).k; if (!K) return;
  var API = 'https://vm.semillaredes.com/web/calor', T = [], maxS = 0, enviado = false;
  var alto = function () { return Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0); };
  var mide = function () { var v = (window.scrollY + window.innerHeight) / alto(); if (v > maxS) maxS = v; };
  window.addEventListener('scroll', mide, { passive: true }); setTimeout(mide, 1500);
  document.addEventListener('click', function (e) { if (T.length < 60) T.push([+(e.clientX / window.innerWidth).toFixed(4), Math.round(e.pageY)]); mide(); }, true);
  var fin = function () { if (enviado) return; enviado = true; mide();
    try { var b = JSON.stringify({ k: K, u: location.href, vw: window.innerWidth, h: alto(), sc: +maxS.toFixed(3), c: T });
      if (!(navigator.sendBeacon && navigator.sendBeacon(API, b))) fetch(API, { method: 'POST', body: b, keepalive: true }); } catch (e) {} };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') fin(); });
  window.addEventListener('pagehide', fin);
})();
