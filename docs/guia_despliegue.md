# Guía Rápida de Despliegue Gratuito ($0/mes)

El proyecto genera un sitio estático puro en `dist/` listo para publicar sin servidor ni coste.

## 1. Generación y prueba en local

```bash
# Ejecutar validaciones y tests
uv run pytest

# Compilar sitio estático en dist/
uv run build-static

# Previsualizar el servidor FastAPI en local
uv run serve-portfolio
```

También puedes abrir `dist/index.html` directamente en tu navegador o servir `dist/` con `python3 -m http.server -d dist 8080`.

## 2. Despliegue automático en GitHub Pages (recomendado para empezar ya)

El repositorio ya incluye el workflow `.github/workflows/ci-deploy.yml`:

1. Sube tus cambios a la rama `main` de GitHub.
2. En el repositorio de GitHub, ve a **Settings → Pages**.
3. En **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada `push` a `main` ejecutará `ruff`, `pytest`, `builder.py` y publicará `dist/` automáticamente en `https://<tu-usuario>.github.io/<nombre-repo>/`.

## 3. Alternativa: Cloudflare Pages

1. Conecta tu repositorio en Cloudflare Pages.
2. Configura:
   - **Build command:** `uv run python -m proyecto_portfolio.builder` (o publica el contenido de `dist`).
   - **Build output directory:** `dist`
3. Actualiza `site.base_url` en `data/portfolio.yaml` con tu URL pública final (`https://<proyecto>.pages.dev`).
