/** Documentos del proyecto: enlaces externos (Drive) o archivos estáticos en public/. */
export const DOCUMENTS = {
  // El instructivo vive en Google Drive: así se actualiza sin volver a publicar la app.
  instructivo: {
    href: 'https://drive.google.com/file/d/1ClMbu0ezm5DUkYiqJOFGwl8I9KV_FO4w/view?usp=sharing',
    external: true,
    title: 'Instructivo para familias',
    detail: 'PDF ilustrado · se abre en Google Drive, desde ahí se puede descargar',
  },
  resumen: {
    href: './resumen-ejecutivo-calaveritas.docx',
    download: 'Resumen-ejecutivo-calaveritas.docx',
    title: 'Resumen ejecutivo: análisis de las calaveritas literarias',
    detail: 'Documento de Word · investigación de base del proyecto',
  },
  sinConexion: {
    href: './calaverarte-sin-conexion.html',
    download: 'CalaverArte-sin-conexion.html',
    title: 'CalaverArte para usar sin internet',
    detail: 'Toda la app en un solo archivo HTML · guárdalo en la computadora o en una USB y ábrelo con el navegador',
    // Dentro de la propia copia sin conexión el enlace no tendría a dónde apuntar.
    onlineOnly: true,
  },
};
