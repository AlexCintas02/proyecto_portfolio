# Bitácora Técnica y Estado Actual — `proyecto_portfolio`

> **Proyecto:** Portfolio Web de Ingeniería Informática e IA Local (100 % gratuito)  
> **Referencia principal:** [`documentacion.md`](documentacion.md)  
> **Arquitectura de datos:** [`docs/arquitectura_datos.md`](docs/arquitectura_datos.md)  
> **Guía de despliegue:** [`docs/guia_despliegue.md`](docs/guia_despliegue.md)  
> **Última actualización:** 2026-12-04

---

## 1. Registro de Hitos y Estado Actual

| Fecha | Hito | Estado | Notas |
| :--- | :--- | :---: | :--- |
| 2026-12-04 | Investigación, requisitos y documentación base | Completado | Revisión de referentes, stack, alcance, RF/RNF y roadmap en `documentacion.md`. |
| 2026-12-04 | Estructura base y arquitectura de datos Pydantic v2 | Completado | Creada estructura completa (`data/`, `src/`, `tests/`, `docs/`, `.github/workflows/`) y especificación de contratos en `docs/arquitectura_datos.md`. |
| 2026-12-04 | Implementación núcleo Python + FastAPI + Jinja2 + SSG | Completado | Implementados `config.py`, `models.py`, `loader.py`, `app.py`, `builder.py`, CLI en `src/proyecto_portfolio/__init__.py` y `pyproject.toml` con scripts (`serve-portfolio`, `build-static`, `proyecto-portfolio`). |
| 2026-12-04 | Plantillas modulares, interactividad cliente y CI/CD | Completado | Parciales Jinja2 (`navbar`, `hero`, `projects`, `project_modal`, `skills`, `about`, `contact`, `footer`), JS modular (filtrado, modal, scroll-spy, progreso, copiar email, tema) y workflow `.github/workflows/ci-deploy.yml`. |
| 2026-12-04 | Rediseño visual oscuro (negro, rojo y blanco) | Completado | Paleta nativa en modo oscuro (`#050505` negro profundo, acentos rojo carmesí `#e50914`, texto blanco `#ffffff`, `<meta name="color-scheme" content="dark">`) para mimetizarse con el modo oscuro de cualquier navegador. |
| 2026-12-04 | Nueva estructura: Sobre mí, Escaparate AI-licia y Perfil ampliado | Completado | Primer apartado **Sobre mí** con datos placeholder editables; escaparate principal para **AI-licia** con selector interactivo de demos visuales (soporta `image`, `video` y `placeholder`); debajo, proyectos menores placeholder, stack tecnológico, ambiciones, certificaciones obtenidas/pendientes y formación. |
| 2026-12-04 | Validación automatizada (`pytest` + `ruff` + `build-static`) | Completado | Suite de 22 tests pasando (`test_smoke`, `test_models`, `test_loader`, `test_render`, `test_builder`), `ruff check` limpio y compilación estática en `dist/` verificada. |

---

## 2. Resumen Rápido: Cómo Desplegar y Ver la Web

### 2.1 Ver la web en local (desarrollo con recarga)

```bash
# 1. Instalar / sincronizar dependencias (solo la primera vez o tras cambios)
uv sync

# 2. Validar que data/portfolio.yaml cumple los esquemas Pydantic y pasar tests
uv run proyecto-portfolio validate
uv run pytest

# 3. Levantar el servidor local FastAPI en http://127.0.0.1:8000
uv run serve-portfolio
```

Abre **`http://127.0.0.1:8000`** en tu navegador. También están disponibles las rutas dedicadas `/proyectos`, `/sobre-mi` y `/health`.

### 2.2 Compilar y ver el sitio estático (`dist/`)

```bash
# Generar el HTML/CSS/JS estático autocontenido en dist/
uv run build-static

# Servir la carpeta dist/ en local para probar exactamente lo que se publica
python3 -m http.server -d dist 8080
```

Abre **`http://127.0.0.1:8080`** (o directamente `dist/index.html`).

### 2.3 Despliegue público gratuito ($0/mes)

- **GitHub Pages (automático, ya configurado en `.github/workflows/ci-deploy.yml`):**
  1. Haz `git push` a la rama `main`.
  2. En GitHub ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
  3. El pipeline ejecuta `ruff`, `pytest`, compila `dist/` y publica automáticamente la web con HTTPS.
- **Cloudflare Pages (alternativa):**
  1. Conecta el repositorio en Cloudflare Pages.
  2. Configura **Build command:** `uv run python -m proyecto_portfolio.builder` y **Build output directory:** `dist`.
  3. Actualiza `site.base_url` en `data/portfolio.yaml` con tu URL pública final.

> Más detalle en [`docs/guia_despliegue.md`](docs/guia_despliegue.md).

---

## 3. Tecnologías Seleccionadas y el Porqué

El stack sigue el patrón **Data-Driven Python SSG + Frontend Modular**: separa los datos personales y proyectos (`data/portfolio.yaml`) de la presentación y genera un sitio estático puro para lograr **coste 0 €**, rendimiento alto y edición en menos de 2 minutos.

### 3.1 Backend, Datos y Calidad (Python)

| Tecnología | Por qué se elige | Qué problema resuelve |
| :--- | :--- | :--- |
| **Python + `uv`** | Gestión determinista y ultrarrápida (`uv.lock`), unificación de lenguaje con proyectos de IA. | Evita mantener un doble ecosistema pesado (Node + Python). |
| **YAML (`data/portfolio.yaml`) + `PyYAML`** | Formato legible y declarativo para editar textos, demos de AI-licia, proyectos, stack o certificaciones sin tocar HTML. | Sustituye bases de datos o CMS complejos en v1. |
| **Pydantic v2 (`pydantic[email]`)** | Validación estricta (`extra="forbid"`, `HttpUrl`, `EmailStr`, `StrEnum`, validadores de fechas, slugs y medios). | Impide publicar errores silenciosos o enlaces rotos en CI. |
| **`pydantic-settings`** | Carga tipada de variables de entorno desde `.env` (`.env.example`). | Evita hardcodear URLs públicas, puertos o rutas de salida. |
| **FastAPI + Uvicorn + Jinja2** | Previsualización local con recarga, parciales modulares y testing con `TestClient`. | Mismas plantillas para desarrollo local y exportación estática. |
| **Exportador SSG (`builder.py`)** | Compila `index.html`, `/proyectos/`, `/sobre-mi/`, `.nojekyll` y `static/` dentro de `dist/`. | Elimina coste de servidor y *cold starts* (coste 0 €). |
| **`pytest` + `httpx` + `Ruff`** | Validación automática de modelos, YAML, renderizado HTML, SSG y estilo de código. | Calidad garantizada antes de cada despliegue. |

### 3.2 Frontend y Visualización

| Tecnología | Por qué se elige | Detalles implementados |
| :--- | :--- | :--- |
| **CSS Modular con Custom Properties** | Cero dependencias externas obligatorias, carga instantánea y control exacto de paleta. | Paleta **negro profundo (`#050505`) + rojo carmesí (`#e50914`) + texto blanco (`#ffffff`)**, `color-scheme: dark` nativo y soporte `prefers-reduced-motion`. |
| **JavaScript Vanilla modular** | Peso mínimo y cero paso de compilación JS. | Selector interactivo de demos visuales de AI-licia, filtrado por categoría, modal nativo `<dialog>`, *scroll-spy*, barra de progreso y copiar email. |
| **GitHub Actions + GitHub/Cloudflare Pages** | CI/CD automático y HTTPS gratuito. | Workflow listo en `.github/workflows/ci-deploy.yml`. |

---

## 4. Arquitectura de Datos Actual (`models.py` + `data/portfolio.yaml`)

Todos los modelos heredan de `StrictModel` (`extra="forbid"`, `str_strip_whitespace=True`):

- **`Profile`**: datos personales, `bio`, `location`, `availability`, `email`, `focus_areas` (enfoque actual), `ambitions` (metas y ambiciones) y `socials`.
- **`Project`**: soporta `is_flagship: bool` (máximo un proyecto escaparate principal, actualmente **AI-licia**), `featured`, `category` (`ProjectCategory`), `tech_stack`, `highlights`, `problem`, `solution`, `repo_url`, `demo_url` y **`demos: list[ProjectDemo]`**.
- **`ProjectDemo`**: permite adjuntar demos visuales a cualquier proyecto con `title`, `caption`, `tag`, `media_type` (`image`, `video` o `placeholder`), `src` (obligatorio para `image`/`video`) y `poster` opcional.
- **`SkillCategory`**: bloques del stack tecnológico sin barras de porcentaje subjetivas.
- **`Certification`**: certificaciones con `name`, `issuer`, `status` (`Obtenido`, `En curso`, `Pendiente`), `date`, `credential_url` y `notes`. `PortfolioData` expone `obtained_certifications` y `pending_certifications`.
- **`Education`**: formación universitaria y TFG.
- **`Experience`**: opcional (`default=[]`); si está vacía, la sección se oculta automáticamente (RF-10).

---

## 5. Estado Archivo por Archivo

### 5.1 Configuración, Datos y CI/CD

| Archivo | Estado | Función |
| :--- | :---: | :--- |
| `pyproject.toml` | Implementado | Dependencias (`fastapi`, `uvicorn`, `jinja2`, `pydantic[email]`, `pydantic-settings`, `pyyaml`, dev: `pytest`, `httpx`, `ruff`) y scripts CLI (`serve-portfolio`, `build-static`, `proyecto-portfolio`). |
| `.env.example` | Implementado | Plantilla documentada de variables de entorno. |
| `data/portfolio.yaml` | Implementado | Datos placeholder de perfil, **AI-licia** (escaparate con 3 espacios de demo visual), 4 proyectos menores, stack, formación, ambiciones y certificaciones obtenidas/pendientes. |
| `.github/workflows/ci-deploy.yml` | Implementado | Pipeline CI (`ruff`, `pytest`, `builder`) + despliegue automático a GitHub Pages. |

### 5.2 Paquete Python (`src/proyecto_portfolio/`)

| Archivo | Estado | Función |
| :--- | :---: | :--- |
| `config.py` | Implementado | Clase `Settings(BaseSettings)` y resolución absoluta de rutas. |
| `models.py` | Implementado | Esquemas Pydantic v2 estrictos (`PortfolioData`, `Profile`, `Project`, `ProjectDemo`, `Certification`, `SkillCategory`, `Education`, `Experience`). |
| `loader.py` | Implementado | Lectura segura con `yaml.safe_load` y validación con mensajes claros (`PortfolioDataError`). |
| `app.py` | Implementado | Factoría `create_app()`, rutas `/`, `/proyectos`, `/sobre-mi`, `/health` y contexto compartido para plantillas. |
| `builder.py` | Implementado | Compilador estático SSG hacia `dist/` con rutas relativas y `.nojekyll`. |
| `__init__.py` y `src/main.py` | Implementado | Conserva `init_portfolio()` y ofrece subcomandos CLI (`serve`, `build`, `validate`). |

### 5.3 Plantillas y Estáticos (`templates/` y `static/`)

| Archivo | Estado | Función |
| :--- | :---: | :--- |
| `templates/base.html` | Implementado | Layout HTML5 con `<meta name="color-scheme" content="dark">`, SEO/OpenGraph y modo oscuro por defecto sin parpadeo. |
| `templates/index.html` | Implementado | Ensambla la landing en orden: **Sobre mí (`hero`) → Escaparate AI-licia y Proyectos menores (`projects` + `project_modal`) → Stack (`skills`) → Perfil, Ambiciones, Certificaciones y Formación (`about`) → Contacto (`contact`)**. |
| `templates/partials/*.html` | Implementado | 8 parciales modulares (`navbar`, `hero`, `projects`, `project_modal`, `skills`, `about`, `contact`, `footer`). |
| `static/css/styles.css` | Implementado | Diseño negro/rojo/blanco nativo para modo oscuro, escaparate AI-licia, marco 16:9 para fotos/vídeos/placeholders, tarjetas Bento y responsive completo. |
| `static/js/*.js` | Implementado | `projects.js` (pestañas de demos visuales + filtrado + modal), `theme.js` (oscuro por defecto + toggle opcional), `animations.js` (progreso de scroll) y `main.js` (menú móvil, scroll-spy, copiar email). |

### 5.4 Tests y Documentación Complementaria

| Archivo | Estado | Cobertura |
| :--- | :---: | :--- |
| `tests/test_smoke.py` | Implementado (2 tests) | Arranque básico y presencia de estructura/documentos. |
| `tests/test_models.py` | Implementado (11 tests) | Validación estricta de `Project`, `ProjectDemo`, `is_flagship`, `Certification`, `Experience`, `Education`, `Profile`, `SkillCategory` y `PortfolioData`. |
| `tests/test_loader.py` | Implementado (4 tests) | Carga de `data/portfolio.yaml` real y manejo de archivo ausente, YAML roto o esquema inválido. |
| `tests/test_render.py` | Implementado (4 tests) | Renderizado de `/`, tema oscuro nativo, orden Sobre mí → AI-licia → proyectos menores, `/proyectos`, `/sobre-mi`, RF-10 y `/health`. |
| `tests/test_builder.py` | Implementado (1 test) | Generación estática completa en `dist/` con rutas relativas y activos copiados. |
| `docs/arquitectura_datos.md`, `docs/guia_contenido.md`, `docs/guia_despliegue.md` | Implementado | Referencia de modelos, edición rápida de contenido y despliegue gratuito. |

---

## 6. Próximos Pasos Sugeridos

1. **Sustituir datos placeholder en `data/portfolio.yaml`:** nombre real, bio definitiva, enlaces reales de GitHub/LinkedIn, email, formación y certificaciones reales.
2. **Añadir demos reales de AI-licia:** guardar capturas (`.webp`/`.png`) en `src/proyecto_portfolio/static/images/` o vídeos cortos (`.mp4`/`.webm`) en `src/proyecto_portfolio/static/assets/` y cambiar `media_type` de `"placeholder"` a `"image"` o `"video"` indicando `src` en `data/portfolio.yaml`.
3. **Publicar en GitHub Pages / Cloudflare Pages:** activar GitHub Actions en el repositorio y configurar `site.base_url` con la URL definitiva para el CV.
