# Portfolio — Guía rápida de contenido y despliegue

Todo el contenido de la web vive en un único archivo: **`data/portfolio.yaml`**.

---

## 1. Previsualizar y compilar en local

```bash
# Instalar dependencias (solo la primera vez)
uv sync

# Previsualizar en vivo en http://127.0.0.1:8000
uv run serve

# Generar el sitio estático listo para publicar en dist/
uv run build-static
```

---

## 2. Cómo añadir fotos, vídeos y nuevo contenido

### Fotos y vídeos para las demos de AI-licia
1. Guarda tus archivos multimedia en:
   - **Imágenes** (`.webp`, `.png`, `.jpg`): `src/proyecto_portfolio/static/images/`
   - **Vídeos** (`.mp4`, `.webm`): `src/proyecto_portfolio/static/assets/`
2. En `data/portfolio.yaml`, dentro de `projects` → `ai-licia` → `demos`, cambia `media_type` de `"placeholder"` a `"image"` o `"video"`:

```yaml
    demos:
      - title: "De nota de voz en Telegram a tablero Kanvas"
        tag: "Gestión Ágil"
        media_type: "video"
        src: "static/assets/ailicia-kanvas.mp4"
        poster: "static/images/ailicia-poster.webp" # Opcional (miniatura del vídeo)
        caption: "Envío de nota de voz en Telegram y creación automática de tarjetas."

      - title: "Despacho de agentes en worktrees"
        tag: "Multi-Agente"
        media_type: "image"
        src: "static/images/ailicia-worktrees.webp"
        caption: "Captura del flujo de delegación controlada."
```

### CV en PDF e imagen de vista previa (OpenGraph)
- **CV**: copia tu PDF a `src/proyecto_portfolio/static/assets/cv.pdf` y pon `cv_url: "static/assets/cv.pdf"` (o una URL externa) en `profile`.
- **Imagen OpenGraph** (miniatura al compartir el enlace): guárdala en `src/proyecto_portfolio/static/images/og.png` y pon `og_image: "static/images/og.png"`.

### Otros contenidos editables en `data/portfolio.yaml`
- **Proyectos**: añade bloques en `projects:` (categorías válidas: `IA`, `Web`, `Sistemas`, `TFG`, `Datos`, `DevOps`, `Herramientas`). Solo un proyecto puede tener `is_flagship: true`.
- **Stack, educación y certificaciones**: edita `skills:`, `education:` y `certifications:` (`status`: `"Obtenido"`, `"En curso"` o `"Pendiente"`).
- **Experiencia laboral (opcional)**: si `experience: []` está vacío la sección se oculta automáticamente. Para mostrarla, añade entradas con `id`, `role`, `organization`, `start_date` (`YYYY-MM`), `end_date` (`YYYY-MM` o `null`) y `summary`.

---

## 3. Cómo desplegar gratis en GitHub Pages

El repositorio ya incluye el flujo automático en `.github/workflows/ci-deploy.yml`.

1. **Comprueba `base_url`** en `data/portfolio.yaml`:
   ```yaml
   site:
     base_url: "https://<TU-USUARIO>.github.io/<NOMBRE-DEL-REPO>"
   ```
2. **Sube tu código a la rama `main`** de tu repositorio en GitHub:
   ```bash
   git add .
   git commit -m "Versión lista para producción"
   git push origin main
   ```
3. **Activa GitHub Pages** (solo la primera vez):
   - Entra en tu repositorio en GitHub → **Settings** → **Pages**.
   - En **Build and deployment → Source**, elige **GitHub Actions**.
4. **Listo**: cada `git push` a `main` ejecuta automáticamente `uv run build-static` y publica `dist/` en `https://<TU-USUARIO>.github.io/<NOMBRE-DEL-REPO>/` (también puedes lanzarlo a mano desde la pestaña **Actions → Despliegue a GitHub Pages → Run workflow**).
