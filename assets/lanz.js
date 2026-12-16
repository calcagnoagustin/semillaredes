/* Medición de landings de lanzamiento · Semilla Redes (16/12/2026)
   Cuenta visitas (una por sesión, con su origen) y a qué red fue cada persona:
   Spotify, YouTube, Apple Music, Deezer, Instagram, TikTok, etc., también si tocó un reproductor incrustado.
   No guarda nada del visitante. Uso: <script src="https://semillaredes.com/assets/lanz.js" data-p="nombre-del-lanzamiento" defer></script> */
(function(){try{
var S=document.currentScript,P=(S&&S.getAttribute('data-p'))||'',U='https://vm.semillaredes.com/web/',YO=0;
if(!/^[a-z0-9-]{2,40}$/.test(P))return;
try{YO=localStorage.getItem('sr_yo')==='1'?1:0}catch(e){}
var pag=encodeURIComponent(location.href.split('?')[0].split('#')[0]);
function env(u){try{fetch(u,{mode:'no-cors',keepalive:true,cache:'no-store'})}catch(x){new Image().src=u}}
function red(h){h=h||'';
 if(/wa\.me\/|api\.whatsapp\.com|whatsapp:/i.test(h))return'wa';if(/^mailto:/i.test(h))return'mail';if(/^tel:/i.test(h))return'tel';
 if(/spotify\.com|spotify:/i.test(h))return'spotify';if(/music\.apple\.com|itunes\.apple\.com/i.test(h))return'apple';
 if(/youtube\.com|youtu\.be/i.test(h))return'youtube';if(/deezer\.com|deezer\.page\.link/i.test(h))return'deezer';
 if(/tidal\.com/i.test(h))return'tidal';if(/music\.amazon|amazon\.[a-z.]+\/music/i.test(h))return'amazon';
 if(/bandcamp\.com/i.test(h))return'bandcamp';if(/soundcloud\.com/i.test(h))return'soundcloud';
 if(/instagram\.com/i.test(h))return'ig';if(/tiktok\.com/i.test(h))return'tiktok';
 if(/facebook\.com|fb\.com|fb\.me/i.test(h))return'fb';if(/(^|\/\/|\.)(x\.com|twitter\.com)\//i.test(h))return'x';
 if(/steampowered\.com/i.test(h))return'steam';return''}
function clic(t,p){if(YO)return;env(U+'clic?t='+t+'&p='+p+'&u='+pag);try{fbq('trackCustom','IrARed',{red:t,lanzamiento:P})}catch(_){}}
if(!YO){var kv='sr_v_'+location.pathname;if(!sessionStorage.getItem(kv)){sessionStorage.setItem(kv,'1');
 var rf='';try{rf=document.referrer?new URL(document.referrer).hostname.toLowerCase():''}catch(x){}if(rf===location.hostname)rf='';
 var sp=new URLSearchParams(location.search),um=(sp.get('utm_medium')||'').toLowerCase(),o;
 if(/paid|cpc|ads|anuncio/.test(um))o='anuncio';else if(/instagram/.test(rf))o='ig';else if(/facebook|fb\.com|fb\.me/.test(rf))o='fb';else if(sp.get('fbclid'))o='meta';
 else if(/google|bing|duckduckgo|yahoo|ecosia/.test(rf))o='busc';else if(/whatsapp|wa\.me/.test(rf))o='wa';else if(/youtube/.test(rf))o='yt';
 else if(/(^|\.)(t\.co|twitter\.com|x\.com)$/.test(rf))o='x';else if(/semillaredes|semillaia/.test(rf))o='semilla';else o=rf?'otro':'directo';
 env(U+'vista?o='+o+'&p='+P+'&u='+pag)}}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var t=a.getAttribute('data-red')||red(a.getAttribute('href'));if(t)clic(t,P)},true);
/* reproductores incrustados: al tocar adentro la página pierde el foco y queda en el iframe (una vez por reproductor y visita) */
var visto={};window.addEventListener('blur',function(){setTimeout(function(){var f=document.activeElement;if(!f||f.tagName!=='IFRAME')return;
 var t=red(f.getAttribute('src')||'');if(!t||visto[t])return;visto[t]=1;clic(t,P+'-reproductor');setTimeout(function(){try{window.focus()}catch(_){}},400)},0)});
}catch(e){}})();
