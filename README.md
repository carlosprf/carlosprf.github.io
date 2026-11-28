# carlosprf.github.io

Blog personal y CV — Jekyll + CSS/JS vanilla, publicado con GitHub Pages. Para escribir un post, lee `ESCRIBIR-POSTS.md`.

## Estructura

Blog con Jekyll (integrado en GitHub Pages, sin build manual).

```
.
├── _config.yml          # Título, URL, plugins
├── _layouts/            # default, post, page
├── _posts/              # Un .md por post (AAAA-MM-DD-titulo.md)
├── index.html           # Portada: intro + lista de posts
├── sobre-mi.html        # Antigua web de CV (bilingüe ES/EN)
├── css/ · js/ · assets/
└── ESCRIBIR-POSTS.md    # Guía para publicar un post
```

## Cómo desplegar en GitHub Pages (cuenta `carlosprf`)

Este repo se llama `carlosprf.github.io`, que es el nombre especial que GitHub
reserva para las **páginas de usuario**: todo lo que subas a la rama por
defecto se publica automáticamente en `https://carlosprf.github.io`, sin
configuración adicional de Pages.

1. **Crear el repositorio remoto** (si no existe todavía) usando la cuenta `carlosprf`:
   ```bash
   gh repo create carlosprf/carlosprf.github.io --public --source=. --remote=origin
   ```
   (ejecútalo desde dentro de esta carpeta; si tienes varias cuentas de `gh`
   autenticadas, comprueba antes con `gh auth status` que `carlosprf` es la
   cuenta activa, o añade `GH_TOKEN`/`gh auth switch --user carlosprf`).

2. **Primer commit y push**:
   ```bash
   git init
   git add .
   git commit -m "Primera versión del portfolio"
   git branch -M main
   git push -u origin main
   ```

3. Espera 1-2 minutos. La web estará publicada en:
   **https://carlosprf.github.io**

4. Cambios futuros: simplemente `git add`, `commit` y `push` — GitHub Pages
   redepliega automáticamente en cada push a `main`.

## Desarrollo local

No hace falta ningún servidor especial, pero para evitar problemas de rutas
relativas usa un servidor estático simple:

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## Contenido pendiente de completar

Revisa **`CONTENIDO-PENDIENTE.md`** — ahí está la lista de datos que faltan
(URL de LinkedIn, privacidad del CV descargable, ajustes al texto de
"Sobre mí").

## Notas técnicas

- **Bilingüe (ES/EN)**: el español vive directamente en el HTML (mejor para
  SEO); el inglés vive en `js/content.js` como diccionario `data-i18n` → texto.
  El botón de idioma alterna entre ambos y recuerda la preferencia en
  `localStorage`.
- **Tema claro/oscuro**: respeta `prefers-color-scheme` del sistema por
  defecto, y el toggle manual se guarda en `localStorage`.
- **Sin frameworks**: no hay paso de build, todo es HTML/CSS/JS estático —
  compatible con GitHub Pages tal cual.
- **Accesibilidad**: skip-link, landmarks semánticos, `aria-label`/`aria-expanded`
  en los controles, respeta `prefers-reduced-motion`.
