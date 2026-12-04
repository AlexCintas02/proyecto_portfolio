# Documentación Técnica y de Producto — Portfolio Web de Ingeniería Informática

> **Proyecto:** `proyecto_portfolio`  
> **Perfil objetivo:** Estudiante de último año de Ingeniería Informática  
> **Prioridad de contenido:** Proyectos técnicos por encima de experiencia laboral  
> **Restricción clave:** Desarrollo, mantenimiento y despliegue **100 % gratuitos**

---

## 1. Resumen Ejecutivo

Este documento recoge la investigación de referentes de portfolios web para perfiles técnicos junior / estudiantes de último año de Ingeniería Informática, la definición del **stack tecnológico**, el **alcance (scope)** de la aplicación y los **requisitos funcionales y no funcionales** derivados de las necesidades del proyecto.

El objetivo es construir un **portfolio web visualmente atractivo, dinámico al hacer scroll y memorable**, accesible mediante un enlace limpio desde el currículum vitae (CV), centrado en **demostrar capacidad de ingeniería a través de proyectos reales**, y diseñado para que **actualizar cualquier dato personal o añadir un nuevo proyecto sea trivial** (sin tocar código de maquetación) y con **coste 0 €** de desarrollo y mantenimiento.

---

## 2. Investigación y Ejemplos de Webs-Portfolio

### 2.1 Qué funciona para un estudiante de último año de Ingeniería Informática

Cuando un recruiter o responsable técnico hace clic en el enlace del CV de un estudiante de último año, dedica de media **entre 10 y 30 segundos** a formarse una primera impresión. A diferencia de perfiles senior, un estudiante suele tener poca o ninguna experiencia laboral formal; por ello, el portfolio debe actuar como **evidencia tangible de ingeniería**:

1. **Proyectos como eje central (*Project-First*):** Los proyectos ocupan el lugar protagonista justo después de la presentación inicial (Hero), mostrando el *problema resuelto*, la *arquitectura/stack* y *enlaces directos* a código (GitHub) y demostración en vivo.
2. **Calidad sobre cantidad:** Es preferible destacar **3 a 6 proyectos sólidos y bien explicados** (TFG, proyectos de IA/sistemas/web, herramientas open source) que una lista larga de clones de tutoriales.
3. **Dinamismo elegante sin sacrificar rendimiento:** Las animaciones al hacer scroll (*scroll-triggered reveals*, transiciones fluidas, micro-interacciones en tarjetas) transmiten dominio técnico y cuidado por el detalle, siempre que la web cargue en **< 1,5 s** en móvil y respete la accesibilidad (`prefers-reduced-motion`).
4. **Identidad propia sin fricción:** Un enlace corto, limpio y con vista previa profesional (OpenGraph) cuando se comparte desde el CV o LinkedIn.

### 2.2 Análisis de Referentes Reales

| Referente | URL | Estilo / Arquetipo | Fortalezas clave | Qué adoptamos | Qué descartamos |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Brittany Chiang** | `brittanychiang.com` | Minimalista oscuro + navegación fija (*scroll-spy*) | Paleta sobria (fondo oscuro + 1 color de acento), excelente legibilidad, navegación siempre visible y escaneable por recruiters. | Cohesión cromática, navegación fija con indicador de sección activa y jerarquía tipográfica clara. | Centrar la narrativa en una línea temporal de experiencia laboral (en nuestro caso el protagonismo es de los **proyectos**). |
| **Rauno Freiberg** | `rauno.me` | Interfaz moderna / Bento + micro-interacciones | Atención obsesiva al detalle de interacción, físicas suaves, tarjetas limpias que reaccionan al cursor y transiciones fluidas. | Layout tipo **Bento Grid** para proyectos/skills y micro-interacciones sutiles en hover/foco. | Metáforas complejas tipo escritorio/sistema operativo completo que pueden desorientar en móvil. |
| **Josh Comeau** | `joshwcomeau.com` | Contenido técnico + micro-detalles con personalidad | Explica decisiones técnicas con claridad, prioriza pocos proyectos excelentes y añade detalles memorables sin sobrecargar. | Fichas de proyecto tipo *caso de estudio* breve (problema, solución, stack, impacto) y pequeños gestos interactivos. | Blog técnico extenso en la primera versión (v1). |
| **Tamal Sen** | `tamalsen.dev` | Estética desarrollador / estructurada | Badges de tecnologías muy claros, acceso inmediato a repositorios y demos en vivo, enfoque directo a pruebas de trabajo. | Etiquetas de stack claras, filtros por categoría/tecnología y botones visibles de **Código** y **Demo**. | Estética excesivamente rígida tipo IDE que puede restar atractivo visual a perfiles no técnicos (RR. HH.). |
| **Bruno Simon** | `bruno-simon.com` | Experiencia 3D gamificada (Three.js / WebGL) | Demostración máxima de creatividad e ingeniería gráfica; inolvidable. | Inspiración de *dinamismo y personalidad* como factor diferenciador. | Escenas 3D pesadas en WebGL/Blender: alto tiempo de desarrollo, carga lenta en móviles y dificultad para escanear información rápida desde un CV. |

### 2.3 Patrones Modernos de Dinamismo al Hacer Scroll

De la investigación se concluye que la combinación con mejor relación **impacto visual / rendimiento / mantenibilidad** para un portfolio estudiantil es:

- **Scroll inercial suave (*Smooth Scroll*):** Con **Lenis**, evitando saltos bruscos del scroll nativo y manteniendo compatibilidad móvil.
- **Animaciones vinculadas al scroll:** Con **GSAP + ScrollTrigger** para entradas escalonadas (*stagger*), revelado progresivo de secciones, barra de progreso de lectura y transiciones sutiles de profundidad (*parallax* ligero).
- **Micro-interacciones basadas en GPU:** Animar exclusivamente `transform` y `opacity` para garantizar **60 FPS** sin provocar recalculos de layout (*reflows*), con degradación automática si el usuario activa `prefers-reduced-motion: reduce`.

---

## 3. Stack Tecnológico Seleccionado (100 % Gratuito)

El stack se ha diseñado combinando los requisitos del prompt (dinamismo visual, facilidad extrema de actualización, coste 0 €) con una arquitectura limpia en Python compatible con el entorno del repositorio (`uv`, `pytest`, validación tipada y tests automatizados).

### 3.1 Arquitectura General: *Data-Driven Python SSG + Frontend Animado*

En lugar de mezclar datos personales dentro de código HTML o depender de bases de datos de pago, el portfolio separa estrictamente **datos**, **plantillas/componentes** y **despliegue estático**:

```text
[ data/portfolio.yaml ]  ──(1) Editas tus datos/proyectos
           │
           ▼
[ Pydantic v2 Schemas ]  ──(2) Valida tipos, URLs y campos obligatorios
           │
           ▼
[ FastAPI + Jinja2 ]     ──(3) Renderizado local (dev) y generación estática (dist/)
  + Tailwind CSS
  + Lenis + GSAP ScrollTrigger
           │
           ▼
[ GitHub Actions CI ]    ──(4) Ejecuta `uv run pytest` y compila el sitio estático
           │
           ▼
[ Cloudflare Pages /     ──(5) Publicación global con HTTPS gratis (URL para tu CV)
  GitHub Pages ]
```

### 3.2 Detalle de Herramientas por Capa

| Capa | Tecnología | Rol y Justificación | Coste |
| :--- | :--- | :--- | :--- |
| **Lenguaje y gestor de entorno** | **Python 3.11+** + **uv** | Gestión ultrarrápida de dependencias, entornos virtuales reproducibles (`uv.lock`) y ejecución uniforme de scripts y tests. | Gratis (Open Source) |
| **Fuente de datos (CMS ligero)** | **YAML / JSON (`data/portfolio.yaml`)** | Un único archivo legible por humanos donde viven tu bio, formación, habilidades y lista de proyectos. Se puede editar en local o directamente desde la web de GitHub. | Gratis |
| **Validación de datos** | **Pydantic v2** + **PyYAML** | Garantiza que ningún cambio manual en `portfolio.yaml` rompa la web (valida URLs, campos requeridos, formatos y estructura de proyectos). | Gratis (Open Source) |
| **Motor web y plantillas** | **FastAPI** + **Jinja2** + **Uvicorn** | Permite desarrollo local con recarga rápida, modularización por componentes/parciales (`hero`, `projects`, `skills`, `about`, `contact`) y pruebas de renderizado con `TestClient`. | Gratis (Open Source) |
| **Exportación estática (SSG)** | **Script Python (`build_static`)** | Compila las rutas de la aplicación a HTML/CSS/JS estático en `dist/`, eliminando la necesidad de pagar por un servidor Python 24/7 y evitando *cold starts* en planes gratuitos. | Gratis |
| **Estilos y diseño visual** | **Tailwind CSS** + **Google Fonts** (`Inter`, `JetBrains Mono`) | Diseño moderno, responsive, modo oscuro/claro, *Bento Grid* y excelente tipografía técnica sin escribir CSS monolítico. | Gratis |
| **Scroll y animaciones** | **GSAP + ScrollTrigger** + **Lenis** + **CSS Transitions** | Scroll inercial suave, animaciones sincronizadas con el desplazamiento, filtrado interactivo fluido en cliente y micro-interacciones a 60 FPS. | Gratis (licencia estándar gratuita de GSAP + Lenis MIT) |
| **Testing y calidad** | **pytest** + **httpx** + **Ruff** | Tests de humo, validación de modelos Pydantic, tests de renderizado de vistas/rutas y linting automático. | Gratis (Open Source) |
| **Control de versiones y CI/CD** | **GitHub** + **GitHub Actions** | Alojamiento de código, ejecución automática de `uv run pytest` y despliegue continuo en cada `push` a `main`. | Gratis (2.000 min/mes en repos privados, ilimitado en públicos) |
| **Hosting y CDN** | **Cloudflare Pages** (recomendado) o **GitHub Pages** | Alojamiento estático global con HTTPS/SSL automático, despliegues en < 30 s y **ancho de banda ilimitado** en Cloudflare Pages. | Gratis ($0/mes) |
| **Dominio / Enlace para CV** | `https://<usuario>.github.io` o `https://<nombre>.pages.dev` *(opcional: dominio `.me`/`.tech` 1 año gratis con GitHub Student Developer Pack)* | URL limpia, profesional y permanente con HTTPS lista para incrustar como hipervínculo o código QR en el CV. | Gratis |

### 3.3 Alternativas Evaluadas (Comparativa Técnica)

- **Astro + JSON/YAML + Cloudflare Pages:** Excelente alternativa 100 % JavaScript/TypeScript con rendimiento estático sobresaliente. Se prioriza **Python + FastAPI/Jinja2 + Pydantic + SSG** para mantener un único lenguaje principal alineado con el ecosistema del proyecto (`uv`, `pytest`, validación Pydantic) y facilitar la futura demostración de proyectos de IA/Python en el mismo stack.
- **Next.js + Framer Motion + Vercel:** Muy potente para aplicaciones SPA/SSR complejas, pero introduce mayor sobrecarga de dependencias Node/React innecesaria para un portfolio centrado en contenido estructurado y velocidad de carga.
- **Headless CMS visual (Decap CMS / TinaCMS):** Se descarta para la v1 para evitar configuración OAuth innecesaria, pero **es 100 % compatible como evolución futura** sobre el mismo archivo `data/portfolio.yaml` en GitHub sin cambiar la arquitectura ni pagar hosting.

---

## 4. Estructura del Proyecto y Modelo de Datos

### 4.1 Estructura de Directorios Objetivo

```text
proyecto_portfolio/
├── pyproject.toml                       # Configuración del proyecto y dependencias gestionadas con uv
├── .env.example                         # Plantilla de variables de entorno
├── documentacion.md                     # Investigación, stack, scope, requisitos y validación de tipos
├── bitacora.md                          # Bitácora técnica, justificación del stack y plan archivo por archivo
├── .github/
│   └── workflows/
│       └── ci-deploy.yml                # Pipeline CI/CD gratuito (pytest, Ruff, build_static, Pages)
├── data/
│   └── portfolio.yaml                   # Fuente única de verdad (perfil, proyectos, skills, formación, experiencia)
├── docs/                                # Documentación técnica complementaria y guías
│   ├── README.md
│   ├── arquitectura_datos.md            # Documento de arquitectura de datos y esquemas Pydantic v2
│   ├── guia_contenido.md                # Guía rápida de edición de data/portfolio.yaml
│   └── guia_despliegue.md               # Guía de despliegue gratuito en GitHub Pages / Cloudflare Pages
├── src/
│   ├── main.py                          # Punto de entrada principal / arranque
│   └── proyecto_portfolio/
│       ├── __init__.py
│       ├── config.py                    # Carga de configuración desde variables de entorno
│       ├── models.py                    # Esquemas Pydantic v2 (Profile, Project, Experience, SkillCategory, Education...)
│       ├── loader.py                    # Carga y validación de data/portfolio.yaml
│       ├── app.py                       # Aplicación FastAPI y rutas de renderizado
│       ├── builder.py                   # Exportador a sitio estático (dist/)
│       ├── templates/                   # Plantillas Jinja2 modularizadas
│       │   ├── base.html
│       │   ├── index.html
│       │   └── partials/
│       │       ├── navbar.html
│       │       ├── hero.html
│       │       ├── projects.html
│       │       ├── project_modal.html
│       │       ├── skills.html
│       │       ├── about.html
│       │       ├── contact.html
│       │       └── footer.html
│       └── static/                      # CSS, JS (Lenis + GSAP), imágenes optimizadas, CV PDF
│           ├── css/
│           │   └── styles.css
│           ├── js/
│           │   ├── main.js
│           │   ├── animations.js
│           │   ├── projects.js
│           │   └── theme.js
│           ├── images/
│           │   └── .gitkeep
│           └── assets/
│               └── .gitkeep
└── tests/
    ├── test_smoke.py                    # Test de humo inicial (verificación del entorno y arranque)
    ├── test_models.py                   # Validación de esquemas Pydantic y reglas de tipos
    ├── test_loader.py                   # Tests de lectura YAML y gestión de errores
    ├── test_render.py                   # Verificación de rutas y renderizado HTML
    └── test_builder.py                  # Verificación de generación estática (dist/)
```

### 4.2 Modelo de Datos y Validación de Tipos (`data/portfolio.yaml`)

Para que actualizar cualquier dato lleve menos de 2 minutos sin riesgo de romper la web, toda la información visible del sitio se alimenta de un esquema validado con **Pydantic v2** (`ConfigDict(extra="forbid", str_strip_whitespace=True)`). La especificación completa de la arquitectura de datos reside en [`docs/arquitectura_datos.md`](docs/arquitectura_datos.md).

#### Resumen de Entidades
- **`profile`** (`Profile`, obligatorio): nombre, titular (*"Estudiante de último año de Ingeniería Informática"*), subtítulo orientado a valor, bio, ubicación, disponibilidad, correo (`EmailStr`), avatar, enlace al CV en PDF, imagen OpenGraph y `socials` (`SocialLinks` con `github: HttpUrl` obligatorio).
- **`projects`** (`list[Project]`, obligatorio, `min_length=1`, *entidad prioritaria*): lista ordenada de proyectos con `id` (slug único), `title`, `tagline`, `description`, `problem` y `solution` (opcionales para vista detallada), `featured` (`bool`), `category` (`ProjectCategory`), `tech_stack` (lista única no vacía), `highlights`, `repo_url` (`HttpUrl`), `demo_url` (`HttpUrl | None`), `image`, `date` (`YYYY` o `YYYY-MM`) y `order` (`int >= 0`).
- **`skills`** (`list[SkillCategory]`, obligatorio, `min_length=1`): categorías agrupadas (`name`, `items`) sin barras de porcentaje subjetivas.
- **`education`** (`list[Education]`, obligatorio, `min_length=1`): institución, grado, especialidad opcional, años (`start_year <= expected_graduation`), título/resumen de TFG y logros.
- **`experience`** (`list[Experience]`, opcional, `default=[]`): sección oculta automáticamente si la lista está vacía (RF-10), respetando la prioridad absoluta de proyectos.

#### Validación de Tipos de Datos — Esquemas Clave (`Project` y `Experience`)

| Entidad | Campo | Tipo Pydantic v2 | Obligatorio | Restricciones y Validación |
| :--- | :--- | :--- | :---: | :--- |
| **`Project`** | `id` | `str` | Sí | Slug único (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) |
| **`Project`** | `title` | `str` | Sí | `min_length=2`, `max_length=100` |
| **`Project`** | `tagline` | `str` | Sí | `min_length=5`, `max_length=160` |
| **`Project`** | `description` | `str` | Sí | `min_length=20`, `max_length=2000` |
| **`Project`** | `problem` / `solution` | `str \| None` | No | `max_length=1000` / `max_length=1200` |
| **`Project`** | `featured` | `bool` | No (`False`) | Bandera booleana para destaque en Bento Grid |
| **`Project`** | `category` | `ProjectCategory` (`StrEnum`) | Sí | `IA`, `Web`, `Sistemas`, `TFG`, `Datos`, `DevOps`, `Herramientas` |
| **`Project`** | `tech_stack` | `list[str]` | Sí | `min_length=1`, `max_length=15`, sin elementos vacíos ni duplicados |
| **`Project`** | `highlights` | `list[str]` | No (`[]`) | `max_length=6` |
| **`Project`** | `repo_url` | `HttpUrl` | Sí | URL HTTP/HTTPS válida hacia el repositorio |
| **`Project`** | `demo_url` | `HttpUrl \| None` | No | URL HTTP/HTTPS válida si está presente |
| **`Project`** | `image` | `str \| None` | No | Ruta relativa bajo `static/images/` o URL (`max_length=255`) |
| **`Project`** | `date` | `str` | Sí | Patrón `^\d{4}(?:-(?:0[1-9]|1[0-2]))?$` (`YYYY` o `YYYY-MM`) |
| **`Project`** | `order` | `int` | No (`0`) | Entero `>= 0` |
| **`Experience`** | `id` | `str` | Sí | Slug único (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) |
| **`Experience`** | `role` | `str` | Sí | `min_length=2`, `max_length=100` |
| **`Experience`** | `organization` | `str` | Sí | `min_length=2`, `max_length=120` |
| **`Experience`** | `location` | `str \| None` | No | `max_length=100` |
| **`Experience`** | `start_date` | `str` | Sí | Patrón estricto `^\d{4}-(?:0[1-9]|1[0-2])$` (`YYYY-MM`) |
| **`Experience`** | `end_date` | `str \| None` | No (`None`) | Patrón `YYYY-MM` y `end_date >= start_date` (`None` = Actualidad) |
| **`Experience`** | `summary` | `str` | Sí | `min_length=10`, `max_length=800` |
| **`Experience`** | `highlights` | `list[str]` | No (`[]`) | `max_length=5` |
| **`Experience`** | `tech_stack` | `list[str]` | No (`[]`) | `max_length=12` |
| **`Experience`** | `organization_url` | `HttpUrl \| None` | No | URL HTTP/HTTPS válida si está presente |

#### Esquemas Pydantic v2 de Referencia (`Project` y `Experience`)

```python
class ProjectCategory(StrEnum):
    IA = "IA"
    WEB = "Web"
    SISTEMAS = "Sistemas"
    TFG = "TFG"
    DATOS = "Datos"
    DEVOPS = "DevOps"
    HERRAMIENTAS = "Herramientas"


class Project(StrictModel):
    id: str = Field(..., pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    title: str = Field(..., min_length=2, max_length=100)
    tagline: str = Field(..., min_length=5, max_length=160)
    description: str = Field(..., min_length=20, max_length=2000)
    problem: str | None = Field(default=None, max_length=1000)
    solution: str | None = Field(default=None, max_length=1200)
    featured: bool = False
    category: ProjectCategory
    tech_stack: list[str] = Field(..., min_length=1, max_length=15)
    highlights: list[str] = Field(default_factory=list, max_length=6)
    repo_url: HttpUrl
    demo_url: HttpUrl | None = None
    image: str | None = Field(default=None, max_length=255)
    date: str = Field(..., pattern=r"^\d{4}(?:-(?:0[1-9]|1[0-2]))?$")
    order: int = Field(default=0, ge=0)


class Experience(StrictModel):
    id: str = Field(..., pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    role: str = Field(..., min_length=2, max_length=100)
    organization: str = Field(..., min_length=2, max_length=120)
    location: str | None = Field(default=None, max_length=100)
    start_date: str = Field(..., pattern=r"^\d{4}-(?:0[1-9]|1[0-2])$")
    end_date: str | None = Field(default=None, pattern=r"^\d{4}-(?:0[1-9]|1[0-2])$")
    summary: str = Field(..., min_length=10, max_length=800)
    highlights: list[str] = Field(default_factory=list, max_length=5)
    tech_stack: list[str] = Field(default_factory=list, max_length=12)
    organization_url: HttpUrl | None = None
```

---

## 5. Scope de la Aplicación (Alcance)

### 5.1 Dentro del Alcance (In-Scope — v1.0)

1. **Presentación / Hero Section de alto impacto:**
   - Nombre, perfil académico (estudiante de último año de Ingeniería Informática) y propuesta de valor clara en el primer pantallazo.
   - Animación de entrada fluida y botones de acción directos: **Ver Proyectos**, **Descargar CV / Volver al CV** y **Contacto / GitHub**.
2. **Sección de Proyectos (Protagonista Principal):**
   - Presentación visual en formato *Bento Grid* o tarjetas destacadas con animaciones al hacer scroll.
   - **Filtrado interactivo** por categoría o tecnología sin recargar la página.
   - Vista detallada (modal o panel desplegable/página de proyecto) explicando: *problema*, *arquitectura/solución*, *tecnologías usadas*, y enlaces directos a **GitHub** y **Demo en vivo**.
3. **Sección de Stack Técnico y Habilidades:**
   - Organización limpia por áreas técnicas con micro-interacciones en etiquetas.
4. **Sección Sobre Mí y Formación:**
   - Resumen conciso del perfil universitario, intereses técnicos (p. ej., IA, ingeniería de software) y mención al TFG.
   - Bloque de experiencia laboral **opcional**: solo se renderiza si existen entradas en el archivo de datos, manteniendo siempre los proyectos por delante.
5. **Navegación y Experiencia de Scroll Dinámica:**
   - Barra de navegación fija (*sticky*) con indicador de sección activa (*scroll-spy*) y barra de progreso de scroll.
   - Scroll inercial suave (Lenis) + animaciones vinculadas al scroll (GSAP ScrollTrigger).
   - Selector de tema Claro/Oscuro (con autodetección de preferencia del sistema).
6. **Contacto y Accesibilidad desde el CV:**
   - Enlaces directos a GitHub, LinkedIn y correo electrónico con botón de **"Copiar email"** (con confirmación visual).
   - Metadatos SEO y **OpenGraph** para que al compartir o abrir el enlace desde un CV digital/LinkedIn se muestre título, descripción e imagen profesional.
7. **Gestión Dinámica por Datos y Despliegue Gratuito:**
   - Actualización completa de textos, proyectos y enlaces editando únicamente `data/portfolio.yaml`.
   - Generación estática automatizada + pipeline CI/CD gratuito en GitHub Actions hacia Cloudflare Pages o GitHub Pages.

### 5.2 Fuera del Alcance (Out-of-Scope en v1.0)

- Escenas 3D interactivas pesadas (WebGL/Blender) que degraden la carga móvil.
- Panel de administración con base de datos SQL/NoSQL y sistema de login propio.
- Blog completo con editor WYSIWYG o sistema de comentarios de terceros.
- Backend de envío de correos SMTP propio (en v1 se usa `mailto:` + copiar correo; opcionalmente en v2 un endpoint gratuito serverless tipo Web3Forms/Formspree).
- Analítica intrusiva que requiera banners complejos de cookies (si se añade analítica en v2, será *privacy-first* y gratuita como Cloudflare Web Analytics).

### 5.3 Fases de Desarrollo (Roadmap)

| Fase | Objetivo | Entregables principales |
| :--- | :--- | :--- |
| **Fase 0 — Investigación y Bootstrap** | Sentar bases técnicas y documentales. | Investigación, `documentacion.md`, inicialización con `uv`, estructura `src/`, `tests/`, `docs/`, `.env.example` y test de humo pasando. |
| **Fase 1 — Modelo de Datos y Layout Base** | Validar datos y construir la estructura modular. | Esquemas Pydantic (`models.py`), `data/portfolio.yaml` de ejemplo, navegación, Hero, sección Proyectos y tests unitarios/renderizado. |
| **Fase 2 — Dinamismo Visual e Interactividad** | Dotar al sitio de personalidad y fluidez al hacer scroll. | Diseño *Bento Grid* con Tailwind CSS, filtrado de proyectos, modal de detalle, integración de Lenis + GSAP ScrollTrigger, modo claro/oscuro. |
| **Fase 3 — Pulido, Accesibilidad y Despliegue** | Llevar el portfolio a producción gratuita lista para el CV. | Optimización de imágenes y Lighthouse >= 90, `prefers-reduced-motion`, OpenGraph, `build_static`, GitHub Actions y publicación en Cloudflare Pages / GitHub Pages. |

---

## 6. Requisitos del Sistema

### 6.1 Requisitos Funcionales (RF)

| ID | Requisito | Descripción | Prioridad |
| :--- | :--- | :--- | :--- |
| **RF-01** | **Presentación de perfil académico** | La web debe mostrar de forma inmediata el nombre, condición de estudiante de último año de Ingeniería Informática, especialidad/intereses y un resumen breve en la sección Hero. | Crítica |
| **RF-02** | **Prioridad visual a proyectos** | La sección de Proyectos debe aparecer inmediatamente después de la presentación inicial y ocupar el mayor peso visual de la aplicación, por delante de cualquier información laboral. | Crítica |
| **RF-03** | **Ficha completa de proyecto** | Cada proyecto debe mostrar título, descripción concisa, tecnologías utilizadas, categoría, imagen/previsualización opcional y enlaces clicables a repositorio (GitHub) y demo en vivo (si existe). | Crítica |
| **RF-04** | **Filtrado interactivo de proyectos** | El visitante debe poder filtrar los proyectos por categoría o tecnología (ej. *Todos*, *IA*, *Web*, *Sistemas*) con transición fluida sin recargar la página. | Alta |
| **RF-05** | **Detalle ampliado de proyecto** | Al seleccionar un proyecto, se debe poder consultar información ampliada (problema resuelto, arquitectura/decisiones técnicas y resultados) mediante modal o vista de detalle. | Alta |
| **RF-06** | **Actualización fácil mediante archivo de datos** | Todos los datos personales, formación, habilidades, enlaces y proyectos deben leerse desde un archivo estructurado (`data/portfolio.yaml`) sin necesidad de modificar HTML, CSS ni código Python. | Crítica |
| **RF-07** | **Validación automática de datos** | El sistema debe validar el archivo de datos con Pydantic antes de renderizar o compilar el sitio, reportando errores claros si falta un campo obligatorio o una URL es inválida. | Alta |
| **RF-08** | **Dinamismo y animaciones al hacer scroll** | La interfaz debe incorporar scroll suave, animaciones de aparición progresiva al desplazarse, indicador de progreso de lectura y micro-interacciones en tarjetas y botones. | Crítica |
| **RF-09** | **Navegación fluida entre secciones** | Debe existir una barra de navegación fija con enlaces a `Inicio`, `Proyectos`, `Stack`, `Sobre mí` y `Contacto`, resaltando la sección visible (*scroll-spy*). | Alta |
| **RF-10** | **Experiencia laboral opcional** | Si no se definen entradas de experiencia laboral en el archivo de datos, dicha sección no debe renderizarse ni dejar huecos vacíos en la interfaz. | Alta |
| **RF-11** | **Acceso directo desde el CV y contacto rápido** | El portfolio debe publicarse en una URL pública, estable y limpia apta para incluir en un CV, ofrecer enlaces a GitHub/LinkedIn, acción de copiar email y descarga opcional del CV en PDF. | Crítica |
| **RF-12** | **Exportación estática reproducible** | Un comando único debe compilar el portfolio completo en archivos estáticos (`dist/`) listos para desplegarse en cualquier hosting estático gratuito. | Crítica |

### 6.2 Requisitos No Funcionales (RNF)

| ID | Categoría | Requisito y Criterio Medible |
| :--- | :--- | :--- |
| **RNF-01** | **Coste cero** | El 100 % de las herramientas, librerías, CI/CD, hosting y certificado SSL deben ser gratuitos ($0/mes), sin requerir tarjeta de crédito obligatoria. |
| **RNF-02** | **Rendimiento** | Puntuación **>= 90** en Google Lighthouse (Performance), First Contentful Paint (FCP) **< 1,5 s** en móvil y animaciones ejecutadas a 60 FPS usando únicamente propiedades GPU (`transform`, `opacity`). |
| **RNF-03** | **Diseño Responsive** | Visualización y navegación sin desbordamientos horizontales desde **360 px** (móvil) hasta **1920 px+** (escritorio). |
| **RNF-04** | **Accesibilidad** | Cumplimiento de pautas **WCAG 2.1 nivel AA** (contraste >= 4.5:1, etiquetas semánticas HTML5, navegación por teclado y desactivación/reducción automática de animaciones bajo `prefers-reduced-motion: reduce`). |
| **RNF-05** | **Mantenibilidad** | Añadir un nuevo proyecto o modificar un dato personal debe requerir editar **un único archivo** (`data/portfolio.yaml`) en **< 2 minutos**, seguido de un `git push` que publique automáticamente los cambios en **< 2 minutos**. |
| **RNF-06** | **Calidad y Fiabilidad** | Arquitectura modular en `src/`, variables sensibles o de entorno gestionadas mediante `.env` (documentadas en `.env.example`) y validación automática mediante `uv run pytest` antes de cada despliegue. |
| **RNF-07** | **SEO y Previsualización Social** | Etiquetas `<meta>` semánticas, `OpenGraph` y `Twitter Cards` configuradas dinámicamente para que el enlace del CV genere una vista previa profesional al compartirse. |
| **RNF-08** | **Seguridad y Privacidad** | Servicio exclusivamente por **HTTPS**, sin exposición de claves privadas en el repositorio ni rastreadores invasivos de terceros. |

---

## 7. Matriz de Trazabilidad (Prompt → Solución)

| Necesidad expresada en el Prompt | Requisitos asociados | Solución técnica adoptada |
| :--- | :--- | :--- |
| *Presentación de perfil de estudiante de último año de Ingeniería Informática* | RF-01, RF-10 | Hero orientado a perfil académico/técnico + bloque de formación/TFG + experiencia laboral opcional. |
| *Priorizar proyectos en lugar de experiencia laboral* | RF-02, RF-03, RF-04, RF-05 | Proyectos como sección principal tipo *Bento Grid* con filtros por stack, casos de estudio y enlaces directos a GitHub/Demo. |
| *Visualmente agradable, dinamismo al hacer scroll y animaciones* | RF-08, RF-09, RNF-02, RNF-04 | Tailwind CSS + Lenis (smooth scroll) + GSAP ScrollTrigger + micro-interacciones GPU respetando `prefers-reduced-motion`. |
| *Accesible desde un enlace en el currículum* | RF-11, RNF-03, RNF-07, RNF-08 | URL limpia con HTTPS en Cloudflare Pages / GitHub Pages, diseño mobile-first y metadatos OpenGraph. |
| *Actualizar con facilidad si cambia algún dato* | RF-06, RF-07, RNF-05 | Fuente única `data/portfolio.yaml` validada con Pydantic v2 + redespliegue automático al hacer `push` (o editar en GitHub web). |
| *Desarrollar y mantener de forma gratuita* | RF-12, RNF-01 | Stack 100 % Open Source (Python, uv, FastAPI, Jinja2, Tailwind, GSAP, Lenis) + GitHub Actions + Cloudflare/GitHub Pages ($0/mes). |
