# CalaverArte

**Generador, editor, evaluador y taller de calaveritas literarias mexicanas.**
*«La Catrina pone la idea; tú pones la historia».*

CalaverArte crea calaveritas con rima a partir de los datos de un protagonista, permite editarlas verso por verso, revisarlas con comprobaciones automáticas, darles formato para imprimir y convertirlas en actividades escolares. Funciona por completo en el navegador: **no usa inteligencia artificial, no necesita conexión y no envía tus textos a ningún servidor.**

## Cómo funciona el generador

El motor es local y está basado en reglas y plantillas, no en un modelo de lenguaje:

1. Reparte seis etapas narrativas entre los versos: presentación, rasgo, llegada de la Muerte, conflicto, resolución y remate.
2. Elige un **hilo conductor** entre los datos del protagonista (gusto, oficio, escenario o anécdota). Ese dato se presenta una sola vez al principio y se reserva para que regrese en el conflicto, la resolución o el remate: si Doña Lupe hace tamales, la Muerte termina aprendiendo a hacerlos. Si se indica qué haría el protagonista frente a la Muerte, esa acción protagoniza el conflicto.
3. Para cada grupo de versos que deben rimar elige una **familia de rima** (‑ía, ‑ón, ‑ente…) con versos escritos para esa etapa (`src/data/rhyme-families.json`).
4. Rellena los huecos con los datos del protagonista, con concordancia de género.
5. Evita repeticiones, respeta el desenlace elegido y las palabras prohibidas. Si no hay una rima natural, deja el verso sin rimar y lo avisa en lugar de forzarla.

**Medida y datos guiados.** El motor prefiere versos de ocho sílabas (octosílabos) contando cada candidato con el contador de la app, sin sacrificar el hilo conductor ni los datos del protagonista. El formulario revisa que el gusto empiece con un verbo en infinitivo y que la defensa esté en pasado, limita la longitud de cada dato y propone una corrección («el futbol» → «jugar futbol») que se acepta con un toque o se descarta con «Dejarlo así». El editor muestra las sílabas de cada verso mientras se escribe.

El **Taller literario** incluye «La fórmula de la calaverita»: los seis pasos con su propósito, preguntas guía y consejos, las reglas de oro y una calaverita modelo anotada (octosílabos, rima ABAB). El editor muestra la guía de la etapa que corresponde a cada estrofa.

La rima se comprueba por sonido aproximado (separación silábica, acento y equivalencias b/v, s/z/c, h muda). Consulta [las limitaciones](docs/limitaciones.md).

## Requisitos

- Node.js 20 o superior (probado con 22.22) y npm.

## Instalación y uso

El archivo `.npmrc` activa `legacy-peer-deps` para evitar un fallo de npm 10.9 con las dependencias opcionales de Vitest 4.

```bash
npm install
npm run dev          # servidor de desarrollo en http://localhost:5173
npm run build        # compilación de producción en dist/
npm run preview      # sirve dist/ en http://localhost:4173
npm run build:single # compila y además crea la versión de un solo archivo
                     # (dist/calaverarte-sin-conexion.html y dist-single/calaverarte.html)
```

## Pruebas

```bash
npm run lint         # ESLint: código sin uso, eval prohibido, innerHTML restringido
npm test             # Vitest: pruebas unitarias, de integración y 30 casos literarios
npx playwright install chromium firefox webkit   # solo la primera vez
npm run test:e2e     # Playwright: Chrome, Android, Firefox, Safari (WebKit) e iPhone
```

En GitHub Actions, la tarea **navegadores** corre las pruebas de extremo a extremo en los cinco perfiles. Para revisar un iPhone o iPad real, usa la [lista de prueba manual](docs/lista-prueba-dispositivos.md).

`npm test` reescribe `docs/informe-casos-literarios.md` con los 30 poemas de prueba y sus métricas. Resultados de la última ejecución: [docs/informe-de-pruebas.md](docs/informe-de-pruebas.md).

## Documentos del proyecto

- **Instructivo para familias (PDF):** vive en Google Drive (https://drive.google.com/file/d/1ClMbu0ezm5DUkYiqJOFGwl8I9KV_FO4w/view). El aviso destacado al inicio de la portada y el pie de página lo abren en una pestaña nueva. Para actualizarlo sin cambiar el enlace, en Drive usa *Administrar versiones → Subir nueva versión*.
- `public/resumen-ejecutivo-calaveritas.docx`: resumen ejecutivo de la investigación de base (versión corregida). Es la **única copia** en el repositorio y se descarga en *Autoría y créditos*.
- **CalaverArte para usar sin internet:** la app en un solo archivo HTML. Se genera en cada publicación y se descarga en *Autoría y créditos*.
- La sección *Autoría y créditos* (`#/creditos`) se enlaza desde el pie de página, la portada y Configuración; no aparece en el menú principal para que coincida con el instructivo.

## Publicación

La carpeta `dist/` es un sitio estático: sirve en cualquier hosting con HTTPS (GitHub Pages, Netlify, Cloudflare Pages). La base relativa (`base: './'`) permite publicarla en una subcarpeta.

**Una sola fuente de publicación.** El sitio se publica solo con GitHub Actions (*Settings → Pages → Source: GitHub Actions*). En cada `push` a `main`, el flujo `.github/workflows/deploy.yml` ejecuta `npm run build:single`, que compila el sitio y, en la misma pasada, la versión de un solo archivo (`calaverarte-sin-conexion.html`). Por eso las dos versiones ya no pueden desfasarse y ya no existe la copia manual `docs/index.html`. Las tareas **pruebas** y **navegadores** corren aparte: avisan si algo falla, pero no impiden publicar. Después de cada publicación, abre la dirección publicada y crea una calaverita para verificarla.

La compilación incluye una política de seguridad (`connect-src 'none'`) que impide cualquier conexión de red desde la app.

## Estructura

```
src/
  core/            modelo de datos, normalización, validación, DOM seguro, ids, errores
  storage/         IndexedDB: apertura, migraciones y repositorio único
  data/            familias de rima, vocabulario, patrones narrativos, perfiles educativos
  adapters/        contrato de proveedores de generación (solo el local)
  modules/
    literary-engine/  motor de rimas, métrica, plantillas, constructor narrativo y de estrofas
    generator/        formulario, esquema y servicio de generación
    editor/           sesión con deshacer/rehacer, versiones, vista
    evaluator/        comprobaciones de estructura, rima, ritmo, repetición y contenido
    education/        perfiles y 10 tipos de actividad imprimible
    library/          búsqueda y vista de la biblioteca
    designer/         7 estilos gráficos y hoja de impresión
    export/           JSON (respaldo e importación) e impresión
    settings/         preferencias (localStorage) y vista
    workshop/         buscador de rimas y contador de sílabas
    home/             inicio
tests/  unit/  integration/  e2e/
docs/   modelo de datos, limitaciones, informe de pruebas, casos literarios, lista de prueba manual
```

## Privacidad

- Las obras se guardan en IndexedDB y las preferencias en localStorage, **solo en este navegador**.
- El almacenamiento **no está cifrado** y se pierde si se borran los datos del navegador: usa *Biblioteca → Descargar respaldo completo*.
- **Recordatorio de respaldo:** el Inicio y la Biblioteca muestran un aviso cuando hay calaveritas sin respaldar y no hay ningún respaldo, cuando pasaron 7 días desde el último o cuando hay 5 o más obras pendientes. «Recordármelo después» lo pospone 3 días. Al guardar la primera obra, la app pide al navegador almacenamiento persistente.
- Sin cuentas, sin servidor, sin telemetría, sin dependencias en tiempo de ejecución.

## Integración futura con IA

`src/adapters/generation-provider.js` define el contrato que tendría que cumplir otro proveedor. No se incluye ninguno; añadirlo requiere pedir consentimiento explícito antes de enviar texto y ampliar `connect-src` en `vite.config.js`.

## Licencia

MIT. Las ilustraciones (papel picado, calaverita, cempasúchil) son SVG originales del proyecto. Las tipografías son las del sistema; no se descargan fuentes externas.
