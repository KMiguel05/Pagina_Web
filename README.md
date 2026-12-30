# Kevin Cacarin Cumbal · CV bilingüe

## Publicar en GitHub Pages

El sitio funciona con HTML, CSS y JavaScript sin compilación ni dependencias remotas. Descomprime el ZIP y coloca el contenido en la carpeta que ya publica GitHub Pages en el repositorio Pagina_Web. El archivo index.html debe quedar al mismo nivel que assets, images, Kevin-ES.pdf y Kevin-EN.pdf. Respeta las mayúsculas de las rutas. Para conservar la versión anterior, guarda una copia o crea una rama antes del cambio.

## Mantenimiento

- **Contenido.** Edita index.html en ambos idiomas. Cada bloque traducible contiene un elemento con lang="es" y otro con lang="en".
- **Diseño.** Modifica assets/css/cv.css. Las variables al principio controlan la paleta y los márgenes. Los archivos locales de DM Sans y Newsreader se distribuyen con sus respectivas licencias en assets/fonts.
- **Interacción.** El menú, el idioma, los filtros, la galería y la impresión están en assets/js/cv.js. El navegador recuerda el último idioma en el dispositivo. El primer acceso se muestra en español.
- **Proyectos.** Duplica un article de la colección y actualiza su imagen, textos e informe. Usa data-group="1" para diseño, "2" para simulación o "3" para sistemas. Los tres primeros se muestran de inicio.
- **PDF.** Reemplaza los archivos conservando sus nombres. El botón de impresión genera un resumen a partir del sitio. Las descargas son documentos independientes de una página que deben actualizarse por separado.
- **Imágenes.** Las ilustraciones técnicas provienen del portafolio original. La portada del puente es una imagen conceptual generada para la web. No representa una obra atribuida a Kevin.
- **Enlaces.** Si cambia la dirección del sitio, actualiza og:image en index.html y los enlaces al portafolio de los dos PDF.

Este paquete contiene solo la versión nueva. No hace falta publicar los archivos originales de la plantilla ni los documentos personales de respaldo.
