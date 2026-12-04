# Guía Rápida de Contenido (`data/portfolio.yaml`)

Toda la información visible del portfolio (perfil, proyectos, habilidades, formación y experiencia opcional) se edita en un único archivo: `data/portfolio.yaml`.

## 1. Añadir un nuevo proyecto

Copia y pega este bloque dentro de `projects:` en `data/portfolio.yaml`:

```yaml
  - id: "mi-nuevo-proyecto"
    title: "Nombre del Proyecto"
    tagline: "Resumen breve en una sola frase."
    description: "Descripción clara de qué hace el proyecto y para quién está pensado."
    problem: "Problema que resuelve (opcional)."
    solution: "Enfoque técnico o arquitectura elegida (opcional)."
    featured: false
    category: "Web" # Opciones: IA, Web, Sistemas, TFG, Datos, DevOps, Herramientas
    tech_stack:
      - "Python"
      - "FastAPI"
    highlights:
      - "Logro o métrica destacable."
    repo_url: "https://github.com/tu-usuario/mi-nuevo-proyecto"
    demo_url: "https://mi-demo.pages.dev" # Opcional (puedes omitir esta línea)
    date: "2026-06"
    order: 5
```

## 2. Validar y previsualizar cambios en local

```bash
# Validar YAML contra Pydantic y ejecutar tests
uv run pytest

# Levantar servidor local en http://127.0.0.1:8000
uv run serve-portfolio

# Generar el sitio estático en dist/
uv run build-static
```

## 3. Añadir fotos o vídeos a las demos de AI-licia

Guarda tus capturas en `src/proyecto_portfolio/static/images/` o tus vídeos cortos en `src/proyecto_portfolio/static/assets/` y actualiza el bloque `demos:` del proyecto `ai-licia` en `data/portfolio.yaml`:

```yaml
    demos:
      - title: "Orquestación de agentes Antigravity"
        tag: "Multi-Agente"
        media_type: "video" # "image" | "video" | "placeholder"
        src: "static/assets/ailicia-agentes.mp4"
        poster: "static/images/ailicia-poster.webp" # Opcional para vídeos
        caption: "Demostración del lanzamiento de agentes en worktrees aislados."
```

## 4. Experiencia laboral opcional

Si `experience: []` está vacío, la sección de experiencia se oculta automáticamente en la web. Cuando quieras añadir prácticas o empleo, añade una entrada con `id`, `role`, `organization`, `start_date` (`YYYY-MM`), `end_date` (`YYYY-MM` o `null`) y `summary`.
