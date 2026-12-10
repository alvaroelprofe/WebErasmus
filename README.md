# WebErasmus — videoteca de alfabetización digital

Primera versión con siete tutoriales reales. Nombre visual y categorías provisionales. El tutorial sobre InfoJobs no se incorpora hasta disponer de su enlace.

## Archivos

- `index.html`: estructura y contenido.
- `videoteca.css`: estilos encapsulados bajo la clase `.vi`.
- `videoteca.js`: filtros y reproductor; cada tarjeta abre el vídeo directamente.
- `videos.js`: catálogo de títulos, categorías, descripciones e identificadores de YouTube.

## Prueba local

Descarga los archivos y abre index.html en un navegador moderno. El catálogo no necesita servidor ni dependencias. Los vídeos requieren Internet y permisos de inserción; se proporciona un enlace alternativo a YouTube. El reproductor se carga al pulsar la miniatura o tarjeta, reemplaza la miniatura y solicita reproducción automática. Utiliza youtube-nocookie.com. Solo se mantiene un reproductor activo a la vez; se ofrece un enlace alternativo a YouTube. La reproducción real debe verificarse desde la página servida por HTTP(S).

## Actualización

Añadir al catálogo únicamente el título, descripción, categoría, símbolo e identificador del vídeo. No guardar nombres, listas de alumnos ni el documento interno de preparación. Revisar las autorizaciones y el contenido de los propios vídeos (incluidos nombres, imagen y canal de YouTube) antes de publicar.

## Integración

La web es estática y no requiere framework. Para integrarla en otro sitio, adaptar el fragmento main y cargar los recursos en el orden indicado; alternativamente puede usarse un iframe si la plataforma lo permite. Pendiente conocer el CMS, identidad visual y políticas de privacidad/accesibilidad del instituto. El sitio se publica en GitHub Pages.

## Idiomas

El selector Español / English traduce la interfaz y el catálogo, conserva la categoría activa y recuerda la preferencia en el navegador cuando está disponible. Cada vídeo debe tener una propiedad `en` con `title`, `description` y `category` en inglés. Los vídeos conservan su audio original; en inglés se solicita a YouTube subtítulos en inglés si están disponibles.
