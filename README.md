# carlosprf.github.io

Blog personal minimalista: Jekyll + CSS/JS vanilla, publicado con GitHub Pages.
Para escribir un post, lee [`ESCRIBIR-POSTS.md`](ESCRIBIR-POSTS.md).

## Estructura

```
.
├── _config.yml        # Título, URL, plugins
├── _layouts/          # default (cabecera/pie) y post
├── _posts/            # Un .md por post (AAAA-MM-DD-titulo.md)
├── index.html         # Portada: lista de posts
├── css/styles.css     # Estilos, tema claro/oscuro
├── js/main.js         # Toggle de tema y año del footer
└── ESCRIBIR-POSTS.md  # Guía para publicar
```

## Publicación

Cada push a `main` se publica solo en GitHub Pages (1-2 minutos).

## Previsualizar en local (opcional)

```bash
export PATH=/opt/homebrew/opt/ruby/bin:$PATH
bundle install
bundle exec jekyll serve   # http://localhost:4000
```
