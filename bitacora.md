# Bitácora Técnica y Plan de Desarrollo — `proyecto_portfolio`

> **Proyecto:** Portfolio Web de Ingeniería Informática (*Project-First*, 100 % gratuito)  
> **Referencia principal:** [`documentacion.md`](documentacion.md)  
> **Arquitectura de datos:** [`docs/arquitectura_datos.md`](docs/arquitectura_datos.md)  
> **Última actualización:** 2026-12-04

---

## 1. Registro de Hitos

| Fecha | Hito | Estado | Notas |
| :--- | :--- | :---: | :--- |
| 2026-12-04 | Lectura y análisis de `documentacion.md` | Completado | Revisión de referentes, stack, alcance, RF/RNF y fases. |
| 2026-12-04 | Creación de estructura completa y archivos vacíos | Completado | Creados directorios `data/`, `src/proyecto_portfolio/{templates,static}`, `tests/`, `docs/` y `.github/workflows/` con todos los archivos base vacíos. |
| 2026-12-04 | Definición de arquitectura de datos y validación de tipos | Completado | Creado `docs/arquitectura_datos.md` y actualizada la sección 4.2 de `documentacion.md` con esquemas Pydantic v2 para `Project`, `Experience`, `Profile`, `SkillCategory`, `Education` y `PortfolioData`. |
| 2026-12-04 | Plan de desarrollo archivo por archivo (`bitacora.md`) | Completado | Documentación de justificación tecnológica y guía de implementación por archivo. |

---

## 2. Tecnologías Seleccionadas y el Porqué

El stack sigue el patrón **Data-Driven Python SSG + Frontend Animado**: separa completamente los datos personales/proyectos de la presentación y genera un sitio estático puro para lograr **coste 0 €**, rendimiento alto (**Lighthouse >= 90**) y edición trivial en menos de 2 minutos.

### 2.1 Backend, Datos y Calidad (Python)

| Tecnología | Por qué se elige | Qué problema resuelve / Alternativa descartada |
| :--- | :--- | :--- |
| **Python 3.11+ y `uv`** | Gestión determinista y ultrarrápida de dependencias (`uv.lock`), unificación del lenguaje en todo el repositorio y excelente sintonía con proyectos de IA/datos de un estudiante de Ingeniería Informática. | Evita mantener dos ecosistemas pesados (Node/React + Python). Se descarta `pip`/`poetry` por velocidad y ergonomía de `uv`. |
| **YAML (`data/portfolio.yaml`) + `PyYAML`** | Formato declarativo, limpio y legible por humanos; permite añadir un proyecto o editar el perfil en < 2 min incluso desde la interfaz web de GitHub. | Sustituye una base de datos SQL/NoSQL o un CMS con autenticación (Decap/TinaCMS se dejan como evolución opcional v2). |
| **Pydantic v2 (`pydantic[email]`)** | Validación estricta en tiempo de carga (`extra="forbid"`, `HttpUrl`, `EmailStr`, `StrEnum`, validadores cruzados de fechas y slugs). Garantiza que ningún cambio manual en YAML rompa la web. | Elimina errores silenciosos en producción y bloquea el CI si falta un campo obligatorio o una URL está mal formada (RF-07). |
| **`pydantic-settings` / `python-dotenv`** | Carga tipada de variables de entorno desde `.env` (documentadas en `.env.example`) para separar configuración de desarrollo y producción (URL base, rutas, host/puerto). | Evita hardcodear URLs públicas o rutas de salida (RNF-06). |
| **FastAPI + Uvicorn + Jinja2** | Desarrollo local con recarga rápida, plantillas HTML modularizadas por secciones (`partials/`) y testing directo con `TestClient`. | Permite previsualizar cambios en local y reutilizar exactamente las mismas plantillas para compilar el sitio estático, sin la sobrecarga SPA de Next.js. |
| **Exportador SSG propio (`builder.py`)** | Compila las vistas renderizadas por Jinja2 junto con `static/` dentro de `dist/`. | Elimina el coste y los *cold starts* de un servidor Python 24/7 (RF-12, RNF-01). |
| **`pytest` + `httpx` + `Ruff`** | Suite rápida para validar esquemas Pydantic, carga YAML, renderizado HTML y generación estática, más linting/formateo unificado. | Garantiza calidad automatizada antes de cada despliegue (RNF-06). |

### 2.2 Frontend, Dinamismo y Despliegue (Coste 0 €)

| Tecnología | Por qué se elige | Qué problema resuelve / Alternativa descartada |
| :--- | :--- | :--- |
| **Tailwind CSS + Google Fonts (`Inter`, `JetBrains Mono`)** | Maquetación *mobile-first* rápida (360 px a 1920 px+), layout **Bento Grid**, modo claro/oscuro nativo y tipografía técnica limpia sin CSS monolítico difícil de mantener. | Agiliza consistencia visual y contraste WCAG 2.1 AA (RNF-03, RNF-04). |
| **Lenis (Smooth Scroll)** | Aporta scroll inercial suave y moderno sin secuestrar la accesibilidad ni romper el comportamiento en móviles. Licencia MIT gratuita. | Mejora la sensación visual respecto al scroll nativo por saltos (RF-08). |
| **GSAP + ScrollTrigger** | Estándar de la industria para animaciones vinculadas al scroll (*stagger*, revelados progresivos, barra de progreso y *parallax* sutil) animando solo propiedades GPU (`transform`, `opacity`) a 60 FPS. | Se descarta WebGL/Three.js (como Bruno Simon) por peso, tiempo de desarrollo y penalización en móviles (RNF-02). Se desactiva/simplifica con `prefers-reduced-motion` (RNF-04). |
| **JavaScript Vanilla modular (ES Modules)** | Cero dependencias extra de build para el cliente: filtrado de proyectos, modal accesible, *scroll-spy*, tema claro/oscuro y botón de copiar email. | Mantiene el peso del bundle mínimo (FCP < 1,5 s) y evita introducir React/Webpack. |
| **GitHub Actions + Cloudflare Pages / GitHub Pages** | CI/CD automático en cada `push` a `main` (`uv run pytest` + `ruff` + `build_static`) y publicación global por HTTPS con ancho de banda ilimitado en Cloudflare Pages o hosting directo en GitHub Pages. | Cumple 100 % el requisito de coste 0 € y enlace limpio/permanente para el CV (RF-11, RNF-01, RNF-08). |

---

## 3. Resumen de Arquitectura de Datos (Contratos Pydantic v2)

Antes de escribir lógica de renderizado, todos los datos se rigen por el contrato definido en [`docs/arquitectura_datos.md`](docs/arquitectura_datos.md) y validado en [`documentacion.md`](documentacion.md#42-modelo-de-datos-y-validaci%C3%B3n-de-tipos-dataportfolioyaml):

- **`PortfolioData`**: raíz estricta (`extra="forbid"`, `str_strip_whitespace=True`) con `profile`, `projects` (`min_length=1`), `skills` (`min_length=1`), `education` (`min_length=1`), `experience` (`default=[]`, opcional) y `site` opcional. Valida unicidad de `id` en proyectos y experiencia.
- **`Project`** *(prioritario)*: slug `id`, `title`, `tagline`, `description`, `problem`, `solution`, `featured`, `category` (`ProjectCategory`), `tech_stack` (sin vacíos ni duplicados), `highlights`, `repo_url` (`HttpUrl`), `demo_url`, `image`, `date` (`YYYY` o `YYYY-MM`) y `order`.
- **`Experience`** *(opcional/secundario)*: slug `id`, `role`, `organization`, `location`, `start_date` (`YYYY-MM`), `end_date` (`YYYY-MM` opcional y `>= start_date`), `summary`, `highlights`, `tech_stack`, `organization_url`. Si `experience` está vacío, la sección no se renderiza (RF-10).

---

## 4. Cómo Abordar el Desarrollo de Cada Archivo

### 4.1 Configuración, Dependencias y Datos

- **`pyproject.toml`** *(archivo existente a ampliar en Fase 1)*
  - **Objetivo:** Declarar dependencias de producción (`fastapi`, `uvicorn`, `jinja2`, `pydantic[email]`, `pydantic-settings`, `pyyaml`) y de desarrollo (`pytest`, `httpx`, `ruff`).
  - **Cómo abordarlo:** Añadir los paquetes con `uv add` / `uv add --dev` y exponer scripts de entrada claros (p. ej. arranque local y exportación estática `build-static`).
- **`data/portfolio.yaml`** *(creado vacío)*
  - **Objetivo:** Fuente única de verdad del portfolio (RF-06).
  - **Cómo abordarlo:** Poblar con datos realistas de un estudiante de último año de Ingeniería Informática siguiendo estrictamente los campos de `docs/arquitectura_datos.md`: bloque `profile`, entre 4 y 6 `projects` variados (`IA`, `Web`, `Sistemas`, `TFG`) con `problem`, `solution`, `highlights` y `repo_url`, categorías de `skills` sin porcentajes, `education` (con TFG) y `experience` opcional (probar tanto lista vacía como con ejemplo).

### 4.2 Paquete Python (`src/proyecto_portfolio/`)

- **`src/proyecto_portfolio/config.py`** *(creado vacío)*
  - **Objetivo:** Cargar y validar variables de entorno definidas en `.env.example`.
  - **Cómo abordarlo:** Crear una clase `Settings(BaseSettings)` con valores por defecto seguros (`APP_ENV`, `APP_HOST`, `APP_PORT`, `SITE_TITLE`, `SITE_BASE_URL`, `PORTFOLIO_DATA_PATH`, `OUTPUT_DIR`, `GITHUB_USERNAME`, `CONTACT_EMAIL`) y una función `get_settings()` cacheada (`@lru_cache`). Resolver rutas relativas respecto a la raíz del proyecto.
- **`src/proyecto_portfolio/models.py`** *(creado vacío)*
  - **Objetivo:** Implementar todos los esquemas Pydantic v2 documentados en `docs/arquitectura_datos.md`.
  - **Cómo abordarlo:** Definir `StrictModel`, `ProjectCategory`, `SocialLinks`, `Profile`, `Project`, `SkillCategory`, `Education`, `Experience`, `SiteMetadata` y `PortfolioData`. Incluir `@field_validator` para `tech_stack` (sin vacíos/duplicados) y `@model_validator` para coherencia de fechas (`Experience`, `Education`) y unicidad de slugs `id`. Exponer propiedades auxiliares (`has_experience`, `sorted_projects`, `available_categories`).
- **`src/proyecto_portfolio/loader.py`** *(creado vacío)*
  - **Objetivo:** Leer `data/portfolio.yaml` de forma segura y devolver un `PortfolioData` validado (RF-07).
  - **Cómo abordarlo:** Usar `yaml.safe_load` sobre el `Path` configurado, validar con `PortfolioData.model_validate(raw_data)` y lanzar excepciones personalizadas legibles (`PortfolioDataError`) cuando el archivo no exista, el YAML esté mal formado o Pydantic detecte errores de esquema.
- **`src/proyecto_portfolio/app.py`** *(creado vacío)*
  - **Objetivo:** Aplicación FastAPI para desarrollo local, previsualización y testing con `TestClient`.
  - **Cómo abordarlo:** Implementar factoría `create_app(settings: Settings | None = None) -> FastAPI`, montar `StaticFiles` en `/static`, configurar `Jinja2Templates` apuntando a `templates/`, definir ruta `GET /` que inyecta `portfolio`, `settings`, categorías únicas y JSON serializado de proyectos (para el modal), más un endpoint `GET /health` para verificaciones rápidas.
- **`src/proyecto_portfolio/builder.py`** *(creado vacío)*
  - **Objetivo:** Exportador SSG que compila el portfolio a HTML/CSS/JS estático en `dist/` (RF-12).
  - **Cómo abordarlo:** Cargar `Settings` y `PortfolioData`, renderizar `index.html` con Jinja2 ajustando rutas relativas de estáticos (`./static/...`) para compatibilidad tanto en subrutas de GitHub Pages como en raíz de Cloudflare Pages, copiar `static/` dentro de `dist/static/`, generar `dist/404.html` o `.nojekyll` si aplica, y exponer función `build_static()` invocable por CLI.
- **`src/main.py` y `src/proyecto_portfolio/__init__.py`** *(archivos existentes)*
  - **Objetivo:** Mantener compatibilidad con el test de humo (`init_portfolio()`) y ofrecer arranque rápido del servidor Uvicorn o del compilador estático (`--build`).
  - **Cómo abordarlo:** Conservar `init_portfolio()` intacto y añadir subcomandos/flags CLI ligeros (`serve`, `build`, `validate`) delegando en `app.py`, `builder.py` y `loader.py`.

### 4.3 Plantillas Jinja2 (`src/proyecto_portfolio/templates/`)

- **`templates/base.html`** *(creado vacío)*
  - **Objetivo:** Layout HTML5 semántico maestro con SEO, OpenGraph, fuentes y scripts.
  - **Cómo abordarlo:** Incluir `<meta>` dinámicos (`description`, `og:title`, `og:description`, `og:image`, `og:url`, `twitter:card`), carga optimizada de Google Fonts (`Inter`, `JetBrains Mono`), Tailwind CSS, script inline mínimo antes de pintar para evitar parpadeo de tema claro/oscuro (FOUC), barra de progreso de lectura superior, `{% block content %}` y carga diferida (`defer`) de Lenis, GSAP + ScrollTrigger y los módulos JS propios.
- **`templates/index.html`** *(creado vacío)*
  - **Objetivo:** Ensamblar la landing page en orden **Project-First** (RF-02).
  - **Cómo abordarlo:** Extender `base.html` e incluir los parciales en el orden exacto: `navbar` → `hero` → `projects` (+ `project_modal`) → `skills` → `about` (formación + experiencia opcional) → `contact` → `footer`.
- **`templates/partials/navbar.html`** *(creado vacío)*
  - **Objetivo:** Barra de navegación fija (*sticky*) con *scroll-spy*, selector de tema y menú móvil accesible (RF-09).
  - **Cómo abordarlo:** Enlaces con `href="#inicio"`, `#proyectos`, `#stack`, `#sobre-mi`, `#contacto`, atributos `aria-current`, botón de cambio de tema con `aria-label` y menú hamburguesa colapsable para móvil (`< 768 px`).
- **`templates/partials/hero.html`** *(creado vacío)*
  - **Objetivo:** Primer pantallazo memorable orientado a recruiters (RF-01).
  - **Cómo abordarlo:** Mostrar badge de disponibilidad, nombre, titular académico, propuesta de valor y 3 acciones claras: **Ver Proyectos** (CTA principal), **Descargar CV** (si `cv_url` existe) y **GitHub / Contacto**. Añadir atributos `data-animate` para animación de entrada fluida.
- **`templates/partials/projects.html`** *(creado vacío)*
  - **Objetivo:** Sección protagonista tipo **Bento Grid** con filtrado sin recarga (RF-02, RF-03, RF-04).
  - **Cómo abordarlo:** Renderizar barra de filtros (`Todos` + categorías disponibles) con `aria-pressed`, rejilla responsiva donde los proyectos `featured=True` ocupan mayor peso visual, badges de `tech_stack`, enlaces visibles a **Código (GitHub)** y **Demo**, y botón **"Ver detalles"** que abre el modal usando `data-project-id`.
- **`templates/partials/project_modal.html`** *(creado vacío)*
  - **Objetivo:** Ficha ampliada tipo caso de estudio (RF-05).
  - **Cómo abordarlo:** Usar `<dialog>` nativo o modal con `role="dialog"`, `aria-modal="true"`, cierre con `Escape` y clic fuera; mostrar título, categoría, fecha, descripción, bloques de **Problema** y **Arquitectura / Solución**, lista de **Logros (`highlights`)**, stack completo y enlaces externos seguros (`rel="noopener noreferrer"`).
- **`templates/partials/skills.html`** *(creado vacío)*
  - **Objetivo:** Presentación clara del stack técnico agrupado por áreas sin barras de porcentaje subjetivas.
  - **Cómo abordarlo:** Tarjetas limpias por cada `SkillCategory` con etiquetas interactivas al hover/foco y contraste AA.
- **`templates/partials/about.html`** *(creado vacío)*
  - **Objetivo:** Perfil universitario, TFG y bloque opcional de experiencia laboral (RF-10).
  - **Cómo abordarlo:** Renderizar `profile.bio`, tarjetas de `education` destacando grado, especialidad y TFG, y envolver el bloque de experiencia en `{% if portfolio.has_experience %}` para no dejar ningún hueco vacío cuando la lista esté vacía.
- **`templates/partials/contact.html`** *(creado vacío)*
  - **Objetivo:** Contacto sin fricción desde el CV (RF-11).
  - **Cómo abordarlo:** Enlaces destacados a GitHub y LinkedIn, botón de **"Copiar email"** con confirmación visual accesible (`aria-live="polite"`), enlace `mailto:` de respaldo y botón de descarga del CV PDF.
- **`templates/partials/footer.html`** *(creado vacío)*
  - **Objetivo:** Cierre limpio y enlace de retorno al inicio.
  - **Cómo abordarlo:** Mostrar nombre, año actual, mención discreta al stack y botón accesible de volver arriba.

### 4.4 Archivos Estáticos (`src/proyecto_portfolio/static/`)

- **`static/css/styles.css`** *(creado vacío)*
  - **Objetivo:** Estilos complementarios a Tailwind, variables CSS de paleta clara/oscura y utilidades de animación GPU.
  - **Cómo abordarlo:** Definir custom properties (`--bg`, `--surface`, `--text`, `--accent`), efectos sutiles de hover en tarjetas Bento (`transform`, `opacity` únicamente), barra de progreso de scroll y regla `@media (prefers-reduced-motion: reduce)` que elimine transiciones/animaciones bruscas (RNF-02, RNF-04).
- **`static/js/theme.js`** *(creado vacío)*
  - **Objetivo:** Control del tema Claro/Oscuro.
  - **Cómo abordarlo:** Leer preferencia en `localStorage`, caer en `window.matchMedia('(prefers-color-scheme: dark)')`, alternar la clase `dark` en `<html>` y actualizar iconos/atributos `aria-pressed` del botón.
- **`static/js/animations.js`** *(creado vacío)*
  - **Objetivo:** Integración de **Lenis** + **GSAP ScrollTrigger** a 60 FPS (RF-08, RNF-02, RNF-04).
  - **Cómo abordarlo:** Comprobar primero `window.matchMedia('(prefers-reduced-motion: reduce)').matches`; si está activo, mostrar todo el contenido inmediatamente sin animaciones. Si no, inicializar Lenis sincronizado con `gsap.ticker`, animar revelados escalonados (`stagger`) de tarjetas y secciones usando únicamente `transform` y `opacity`, y enlazar la barra de progreso superior con `ScrollTrigger`.
- **`static/js/projects.js`** *(creado vacío)*
  - **Objetivo:** Filtrado dinámico de proyectos y lógica del modal de detalle (RF-04, RF-05).
  - **Cómo abordarlo:** Filtrar tarjetas por `data-category` (y opcionalmente tecnología) con transición suave y recálculo de `ScrollTrigger.refresh()`, gestionar la apertura del modal cargando los datos del proyecto desde un `<script type="application/json" id="projects-data">` embebido de forma segura, atrapar el foco en el modal y restaurarlo al cerrar.
- **`static/js/main.js`** *(creado vacío)*
  - **Objetivo:** Orquestador de interacciones globales (RF-09, RF-11).
  - **Cómo abordarlo:** Implementar `IntersectionObserver` para *scroll-spy* en la barra de navegación, menú móvil accesible, acción de copiar email mediante `navigator.clipboard.writeText` con fallback y mensaje temporal de confirmación, e invocar la inicialización de los demás módulos.
- **`static/images/.gitkeep` y `static/assets/.gitkeep`** *(creados vacíos)*
  - **Objetivo:** Mantener en Git los directorios de medios optimizados (WebP/AVIF para previews y `og-image.png`) y activos descargables (`cv.pdf`, `favicon.svg`).
  - **Cómo abordarlo:** Reemplazar o acompañar los `.gitkeep` con imágenes comprimidas (< 150 KB por preview) y el CV en PDF cuando se complete el contenido real.

### 4.5 Tests Automatizados (`tests/`)

- **`tests/test_models.py`** *(creado vacío)*
  - **Objetivo:** Verificar todos los contratos Pydantic v2 de `models.py`.
  - **Cómo abordarlo:** Escribir tests parametrizados para casos válidos e inválidos: URLs mal formadas en `repo_url`/`demo_url`, email inválido, `tech_stack` vacío o duplicado, categoría fuera de `ProjectCategory`, `end_date < start_date` en `Experience`, `expected_graduation < start_year` en `Education`, campos extra prohibidos (`extra="forbid"`) e IDs duplicados.
- **`tests/test_loader.py`** *(creado vacío)*
  - **Objetivo:** Verificar la carga de `data/portfolio.yaml` y el manejo de errores.
  - **Cómo abordarlo:** Probar lectura del `data/portfolio.yaml` real del repositorio, archivos inexistentes, YAML sintácticamente roto y YAML con campos inválidos usando `tmp_path` de `pytest`.
- **`tests/test_render.py`** *(creado vacío)*
  - **Objetivo:** Validar el renderizado HTML de FastAPI + Jinja2 con `TestClient`.
  - **Cómo abordarlo:** Comprobar HTTP `200`, presencia de metadatos OpenGraph, aparición de proyectos antes que experiencia, renderizado de botones de GitHub/Demo y verificar explícitamente **RF-10** (con `experience=[]` la sección de experiencia no aparece en el HTML; con entradas sí aparece).
- **`tests/test_builder.py`** *(creado vacío)*
  - **Objetivo:** Garantizar que la exportación estática (`dist/`) es reproducible y autocontenida (RF-12).
  - **Cómo abordarlo:** Ejecutar `build_static()` sobre un directorio temporal `tmp_path`, verificar existencia de `index.html`, copia de `static/css/styles.css` y scripts JS, y ausencia de rutas absolutas rotas que fallen en GitHub Pages / Cloudflare Pages.

### 4.6 CI/CD y Documentación Complementaria

- **`.github/workflows/ci-deploy.yml`** *(creado vacío)*
  - **Objetivo:** Pipeline gratuito de verificación y despliegue continuo en cada `push` a `main` (RNF-01, RNF-05, RNF-06).
  - **Cómo abordarlo:** Configurar un job `ci` (`actions/checkout`, `astral-sh/setup-uv`, `uv sync`, `uv run ruff check`, `uv run pytest`, `uv run python -m proyecto_portfolio.builder`) y un job `deploy` (dependiente de `ci` solo en `main`) que publique el artefacto `dist/` en GitHub Pages (`actions/deploy-pages`) o Cloudflare Pages.
- **`docs/guia_contenido.md`** *(creado vacío)*
  - **Objetivo:** Manual de < 1 página para actualizar perfil o añadir un proyecto en < 2 minutos (RNF-05).
  - **Cómo abordarlo:** Documentar plantilla copy-paste de un nuevo proyecto YAML, cómo añadir una imagen optimizada y cómo validar localmente con `uv run pytest` antes de hacer `git push`.
- **`docs/guia_despliegue.md`** *(creado vacío)*
  - **Objetivo:** Paso a paso para publicar a coste 0 € y obtener la URL limpia para el CV (RF-11).
  - **Cómo abordarlo:** Incluir instrucciones para activar GitHub Pages o conectar el repositorio en Cloudflare Pages (directorio de salida `dist`), configuración de `SITE_BASE_URL` y comprobación de OpenGraph.

---

## 5. Orden Recomendado de Implementación

1. **Bloque 1 — Datos y Validación (Fase 1a):** Actualizar `pyproject.toml` → implementar `config.py`, `models.py`, `loader.py` → rellenar `data/portfolio.yaml` → escribir y pasar `test_models.py` y `test_loader.py`.
2. **Bloque 2 — Aplicación Web y Plantillas Base (Fase 1b):** Implementar `app.py` → construir `base.html`, `index.html` y los parciales (`navbar`, `hero`, `projects`, `project_modal`, `skills`, `about`, `contact`, `footer`) → escribir y pasar `test_render.py`.
3. **Bloque 3 — Diseño Bento, Scroll Dinámico e Interactividad (Fase 2):** Completar `styles.css`, `theme.js`, `animations.js` (Lenis + GSAP), `projects.js` y `main.js` verificando accesibilidad (`prefers-reduced-motion`, foco de teclado) y responsive (360 px–1920 px).
4. **Bloque 4 — Exportación Estática, CI/CD y Guías (Fase 3):** Implementar `builder.py` y `test_builder.py` → configurar `.github/workflows/ci-deploy.yml` → completar `docs/guia_contenido.md` y `docs/guia_despliegue.md` → auditar rendimiento (Lighthouse >= 90) y OpenGraph.
