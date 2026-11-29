// Empaqueta toda la carpeta app/ en un solo archivo HTML que funciona con doble clic.
// Uso: node empaquetar.js [archivo-de-salida.html]
// Cada pantalla se guarda completa (con styles.css y sus scripts en línea) y se muestra
// dentro de un marco; los enlaces y redirecciones entre pantallas se resuelven aquí.
const fs = require('fs');
const path = require('path');

const app = path.join(__dirname, 'app');
const salida = process.argv[2] || path.join(__dirname, 'PanControlPro_app_completa.html');
const css = fs.readFileSync(path.join(app, 'styles.css'), 'utf8');
const leerJs = nombre => fs.readFileSync(path.join(app, 'js', nombre), 'utf8')
  // navegación entre pantallas -> la resuelve el contenedor
  .replace(/window\.location\.href\s*=\s*([^;]+);/g, '__ir($1);')
  .replace(/window\.location\.replace\(/g, '__ir(')
  .replace(/\blocation\.search\b/g, '__busqueda');

const sinCierre = t => t.replace(/<\/script/gi, '<\\/script');

// Se ejecuta dentro de cada pantalla: enlaces internos -> contenedor
const puente = `
window.__ir = function (url) { parent.__abrir(url); };
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.hasAttribute('download')) return;
  var h = a.getAttribute('href');
  if (/^(mailto:|tel:|https?:|blob:|#)/.test(h)) return;
  e.preventDefault();
  __ir(h);
});`;

const paginas = {};
for (const archivo of fs.readdirSync(app).filter(f => f.endsWith('.html') && f !== 'plantilla.html')) {
  let html = fs.readFileSync(path.join(app, archivo), 'utf8');
  const scripts = [];
  html = html.replace(/\s*<script src="js\/([\w-]+\.js)"[^>]*><\/script>/g, (_, js) => { scripts.push(js); return ''; });
  // datos.js no toca la página: va primero; app.js y el de la pantalla, al final del body (como "defer")
  const enCabeza = scripts.filter(s => s === 'datos.js');
  const alFinal = scripts.filter(s => s !== 'datos.js');
  html = html
    // (funciones como reemplazo: el código tiene "$" que replace() interpretaría)
    .replace('<link rel="stylesheet" href="styles.css">',
      () => `<style>\n${css}\n</style>\n  <script>/*__BUSQUEDA__*/${puente}\n${enCabeza.map(leerJs).join('\n')}</script>`)
    .replace('</body>', () => `<script>\n${alFinal.map(leerJs).join('\n')}\n</script>\n</body>`);
  if (!html.includes('/*__BUSQUEDA__*/')) throw new Error('No se pudo insertar el estilo en ' + archivo);
  paginas[archivo] = html;
}

const contenedor = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>PanControl Pro</title>
  <style>html, body { margin: 0; height: 100%; background: #0D1B3E; } iframe { border: 0; width: 100%; height: 100%; display: block; background: #FBF8F2; }</style>
</head>
<body>
  <!-- PanControl Pro · aplicación completa en un solo archivo (generado por empaquetar.js) -->
  <noscript><p style="color:#fff;font-family:sans-serif;padding:24px">Este sistema necesita JavaScript. Abra el archivo con doble clic en Chrome o Edge.</p></noscript>
  <iframe id="vista" title="PanControl Pro"></iframe>
  <script id="paginas" type="application/json">${sinCierre(JSON.stringify(paginas))}</script>
  <script>
    const PAGINAS = JSON.parse(document.getElementById('paginas').textContent);
    const vista = document.getElementById('vista');
    window.__abrir = function (url) {
      const [archivo, consulta] = String(url).split('?');
      const nombre = PAGINAS[archivo] ? archivo : 'index.html';
      const busqueda = consulta ? '?' + consulta : '';
      vista.srcdoc = PAGINAS[nombre].replace('/*__BUSQUEDA__*/', () => 'var __busqueda = ' + JSON.stringify(busqueda) + ';');
      history.replaceState(null, '', '#' + nombre + busqueda);
    };
    vista.addEventListener('load', () => { document.title = vista.contentDocument ? vista.contentDocument.title : 'PanControl Pro'; });
    __abrir(decodeURIComponent(location.hash.slice(1)) || 'index.html');
  </script>
</body>
</html>
`;
fs.writeFileSync(salida, contenedor);
console.log(`Listo: ${Object.keys(paginas).length} pantallas en ${salida} (${Math.round(contenedor.length / 1024)} KB)`);
