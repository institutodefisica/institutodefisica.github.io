# Posgrados del Instituto de Física

Este repositorio tiene el sitio [fisica.udea.edu.co](https://fisica.udea.edu.co). Está hecho con [Jekyll](https://jekyllrb.com): las páginas se escriben en Markdown y Jekyll arma el HTML. Cuando un cambio llega a la rama `production`, GitHub Actions arma el sitio y lo publica en AWS (S3 y CloudFront). La infraestructura vive en `fcen_infra`.

## Publicar una noticia

1. Copie `_drafts/plantilla-noticia.md` en `_posts/` con el nombre `AAAA-MM-DD-titulo-corto.md`. La fecha del nombre es la fecha de la noticia y arma su dirección, así que no la repita con `date:` adentro: dos noticias con la misma fecha y el mismo nombre se pisan.
2. Cambie el título y el texto. Lo que queda antes de `<!-- more -->` es lo que aparece en la portada.
3. Guarde el cambio en la rama `develop`. Se puede hacer desde la página de GitHub con «Add file» o con el lápiz de editar, y luego «Commit changes».

## Cambiar una página

Las páginas están en `_pages/`. El campo `categories` decide en qué recuadro del menú lateral aparece: `pregrado`, `posgrado`, `personal`, `curso`, `grupos`, `servicio` o `egresados`. El campo `permalink` es su dirección; si se cambia, los enlaces viejos dejan de funcionar.

Los PDF y las imágenes van en `pdf/` e `images/`.

## Ver el sitio antes de publicarlo

Con Docker basta con `docker compose up` y abrir http://localhost:4000. Cada vez que se guarda un archivo, el sitio se vuelve a armar solo.

Sin Docker, se necesita Ruby 3.3: `bundle install` y después `bundle exec jekyll serve`.

## Publicar

Cuando lo de `develop` esté listo, se abre un pull request de `develop` a `production`. Al fusionarlo, el sitio queda publicado en unos minutos. Cada cambio pasa antes por una revisión automática que arma el sitio y busca enlaces internos rotos.

El sitio no carga nada de otros servidores: Font Awesome y la fuente Open Sans están en `assets/`, y el único JavaScript es `js/site.js` (el menú del celular) más `js/prettify.js`. Los scripts van en archivos `.js` y los estilos en `_sass/`, nunca dentro del HTML, porque la política de seguridad del sitio bloquea los que estén escritos en la página.
