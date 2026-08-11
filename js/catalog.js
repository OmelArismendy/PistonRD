// PISTÓN RD — Catálogo dinámico (XML transformado con XSLT)
//
// Flujo:
// 1. Se descarga data/datos.xml (los repuestos) y data/catalogo.xslt (la plantilla).
// 2. XSLTProcessor aplica la plantilla sobre el XML -> genera un documento HTML.
// 3. Se toma el <div class="catalogo-grid"> resultante y se inserta en la página.
//
// Nota importante: por seguridad, los navegadores bloquean fetch() sobre
// archivos abiertos con file://. Para probar en localhost hay que servir la
// carpeta con un servidor (ver instrucciones del proyecto), y en GitHub
// Pages funciona directamente porque el sitio se sirve por HTTPS.

(function () {
  var container = document.getElementById('catalogo-container');
  var status = document.getElementById('catalog-status');
  if (!container) return;

  function setStatus(text, state) {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state || '';
  }

  function renderCatalogo(xmlText, xslText) {
    var parser = new DOMParser();
    var xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    var xslDoc = parser.parseFromString(xslText, 'application/xml');

    if (xmlDoc.querySelector('parsererror') || xslDoc.querySelector('parsererror')) {
      throw new Error('El XML o el XSLT no se pudo interpretar (parsererror).');
    }

    var processor = new XSLTProcessor();
    processor.importStylesheet(xslDoc);
    var resultDoc = processor.transformToDocument(xmlDoc);

    var grid = resultDoc.querySelector('.catalogo-grid');
    if (!grid) throw new Error('La transformación XSLT no produjo el bloque .catalogo-grid.');

    container.innerHTML = '';
    container.appendChild(document.importNode(grid, true));

    var total = grid.querySelectorAll('.repuesto-card').length;
    setStatus('Catálogo generado dinámicamente desde datos.xml \u2014 ' + total + ' repuestos.', 'ok');
  }

  setStatus('Cargando catálogo desde datos.xml\u2026', 'cargando');

  Promise.all([
    fetch('data/datos.xml').then(function (r) {
      if (!r.ok) throw new Error('No se pudo cargar data/datos.xml (' + r.status + ')');
      return r.text();
    }),
    fetch('data/catalogo.xslt').then(function (r) {
      if (!r.ok) throw new Error('No se pudo cargar data/catalogo.xslt (' + r.status + ')');
      return r.text();
    })
  ])
    .then(function (results) {
      renderCatalogo(results[0], results[1]);
    })
    .catch(function (err) {
      console.error(err);
      setStatus(
        'No se pudo generar el catálogo automáticamente (' + err.message + '). ' +
        'Si estás abriendo el archivo con file://, ejecuta un servidor local o visita el sitio publicado en GitHub Pages.',
        'error'
      );
    });
})();
