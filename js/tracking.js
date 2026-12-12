/* ====================================================
   Oliver's Garden Hotel — Medición (Meta Pixel + GA4)
   ----------------------------------------------------
   Solo cambia los dos IDs de abajo. Si un ID se deja
   vacío (''), esa herramienta no se carga.
   ==================================================== */

var META_PIXEL_ID = '';   // ej: '123456789012345'  (Meta Events Manager)
var GA4_ID        = 'G-HQ1X9RHND8';   // ej: 'G-ABC123XYZ9'     (Google Analytics > Flujos de datos)

/* ─── Meta Pixel ─── */
if (META_PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

/* ─── Google Analytics 4 ─── */
if (GA4_ID) {
  (function () {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
  })();
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA4_ID);
}

/* ─── Clics a WhatsApp = conversión ───
   Cada botón de WhatsApp tiene data-wa="..." (nav, hero, flotante, etc.)
   para saber cuál convierte mejor. */
document.addEventListener('click', function (e) {
  var link = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!link) return;

  var ubicacion = link.getAttribute('data-wa') || 'otro';
  var numero = (link.getAttribute('href').match(/wa\.me\/(\d+)/) || [])[1] || '';

  if (window.fbq) {
    fbq('track', 'Contact', { content_name: 'WhatsApp - ' + ubicacion });
  }
  if (window.gtag && GA4_ID) {
    gtag('event', 'generate_lead', {
      method: 'whatsapp',
      boton: ubicacion,
      numero: numero
    });
  }
});
