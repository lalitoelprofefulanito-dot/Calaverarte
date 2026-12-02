/**
 * Genera la app compilada en un único archivo (JS y CSS incrustados) para
 * abrirla sin servidor ni internet:
 *  - dist-single/calaverarte.html (copia local)
 *  - dist/calaverarte-sin-conexion.html (se publica junto con el sitio y se
 *    descarga desde «Autoría y créditos»)
 * Así el sitio y la versión de un solo archivo salen siempre de la misma
 * compilación y no pueden desfasarse.
 * Se omite la CSP porque los scripts en línea no la cumplirían; el código
 * sigue sin hacer peticiones de red.
 */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
let html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\s*/, '');
html = html.replace(/<script type="module" crossorigin src="\.\/assets\/[^"]+\.js"><\/script>\s*/, '').replace(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/, (_, file) => `<style>${fs.readFileSync(path.join(dist, file), 'utf8')}</style>`);

const jsFiles = fs.readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.js'));
if (jsFiles.length !== 1) throw new Error(`Se esperaba un solo archivo JS en dist/assets y hay ${jsFiles.length}.`);
const [jsFile] = jsFiles;
const code = fs.readFileSync(path.join(dist, 'assets', jsFile), 'utf8').replace(/<\/script/gi, '<\\/script');
html = html.replace('</body>', `<script type="module">${code}</script>\n</body>`);

const favicon = fs.readFileSync(path.join(dist, 'favicon.svg'), 'utf8');
html = html.replace(/<link rel="icon"[^>]*>/, `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(favicon)}">`);
html = html.replace(/<link rel="manifest"[^>]*>\s*/, '');

fs.mkdirSync('dist-single', { recursive: true });
fs.writeFileSync('dist-single/calaverarte.html', html);
fs.writeFileSync(path.join(dist, 'calaverarte-sin-conexion.html'), html);
const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(`dist-single/calaverarte.html y dist/calaverarte-sin-conexion.html (${kb} KB)`);
