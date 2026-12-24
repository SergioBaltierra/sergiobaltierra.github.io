# Sitio académico de Sergio Baltierra

Sitio estático construido únicamente con HTML, CSS y JavaScript. No requiere
Python, Django, base de datos, compilación ni dependencias.

## Vista local

Abre `index.html` en un navegador o inicia un servidor estático local:

```sh
python3 -m http.server 8000
```

Visita <http://127.0.0.1:8000/>.

## Archivos del sitio

- `index.html`: contenido y secciones.
- `styles.css`: estilos y temas claro/oscuro.
- `script.js`: selector de idioma, selector de tema y filtro de publicaciones.

Los controles de idioma y tema guardan su preferencia localmente en el
navegador. `portafolio/` se conserva como la versión estática preparada
previamente para GitHub Pages.

## Actualizar el CV

Reemplaza `media/cv/CV_full_SergioBaltierra.pdf` para mantener una copia de
referencia. El PDF no se enlaza ni se publica desde el sitio. Actualiza
manualmente los datos resumidos en `index.html` cuando cambies de CV.

## GitHub Pages

El workflow `.github/workflows/deploy-portfolio.yml` publica los tres archivos
del sitio principal desde la raíz y excluye la carpeta del CV. En GitHub,
habilita Pages con **GitHub Actions** como origen de despliegue. La carpeta
`portafolio/` se conserva para el portafolio independiente solicitado antes.
