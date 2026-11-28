# Cómo escribir un post

Cada post es un archivo de texto en la carpeta `_posts/`. Al subirlo, GitHub
Pages lo publica solo en 1-2 minutos.

## 1. El nombre del archivo

`AAAA-MM-DD-titulo-con-guiones.md`

Ejemplo: `2026-12-05-que-aprendi-en-malasia.md`

La fecha del nombre es la fecha de publicación. Una fecha futura no se publica
hasta que llegue ese día.

## 2. El contenido

```markdown
---
layout: post
title: "Qué aprendí en Malasia"
---

Aquí empieza el texto. Una línea en blanco separa los párrafos.

## Un subtítulo

Puedes usar **negrita**, *cursiva* y [enlaces](https://ejemplo.com).

- listas
- con guiones

![Descripción de la imagen](/assets/images/mi-foto.jpg)
```

Las tres líneas entre `---` son obligatorias. Las imágenes van en `assets/images/`.

## 3. Cómo publicarlo

**Desde GitHub (sin instalar nada, también desde el móvil):**
1. Entra en github.com/carlosprf/carlosprf.github.io y abre la carpeta `_posts`.
2. Pulsa **Add file → Create new file**.
3. Escribe el nombre del archivo y el contenido.
4. Pulsa **Commit changes**.

**Desde tu ordenador:** guarda el `.md` en `_posts/` y haz `git add`, `git commit` y `git push`.

**Con Claude:** pásale el texto y dile que lo publique.

## Previsualizar en local (opcional)

```bash
export PATH=/opt/homebrew/opt/ruby/bin:$PATH
bundle exec jekyll serve
# abre http://localhost:4000
```

## Borrar o editar un post

Edita o borra el archivo en `_posts/`. El borrador de ejemplo es
`2026-11-28-hola-mundo.md`.
