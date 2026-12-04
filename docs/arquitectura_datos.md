# Arquitectura de Datos y Esquemas Pydantic — `proyecto_portfolio`

> **Estado:** Aprobado (v1.0)  
> **Fuente de verdad:** `data/portfolio.yaml`  
> **Motor de validación:** Pydantic v2 (`pydantic>=2.10`, `email-validator`, `PyYAML`)  
> **Implementación destino:** `src/proyecto_portfolio/models.py` y `src/proyecto_portfolio/loader.py`

---

## 1. Principios de la Arquitectura de Datos

El portfolio sigue una arquitectura **Data-Driven SSG** sin base de datos externa (coste 0 €). Toda la información mostrada en la interfaz vive en un único archivo declarativo (`data/portfolio.yaml`) que atraviesa una tubería estricta de tipado y validación antes de renderizar o compilar el sitio estático:

```mermaid
flowchart LR
    A["data/portfolio.yaml"] --> B["loader.py (PyYAML safe_load)"]
    B --> C["models.py (Pydantic v2 Validation)"]
    C -->|Válido| D["app.py / builder.py (Jinja2 + SSG)"]
    C -->|Error de tipos o reglas| E["ValidationError (Bloquea build / CI)"]
```

### Reglas estructurales globales (`ConfigDict`)
- **`extra="forbid"`**: cualquier clave desconocida o mal escrita en `portfolio.yaml` provoca un error inmediato de validación en lugar de ignorarse silenciosamente.
- **`str_strip_whitespace=True`**: elimina espacios accidentales al inicio o final de textos editados manualmente en YAML.
- **Inmutabilidad lógica en renderizado**: el objeto `PortfolioData` validado se pasa como contexto tipado de solo lectura a las plantillas Jinja2.
- **Prioridad *Project-First* (RF-02 y RF-10)**: `projects` requiere al menos un elemento (`min_length=1`), mientras que `experience` es opcional (`default_factory=list`) y la vista omite la sección automáticamente cuando la lista está vacía.

---

## 2. Diagrama de Entidades

```mermaid
classDiagram
    class PortfolioData {
        +SiteMetadata | None site
        +Profile profile
        +list~Project~ projects
        +list~SkillCategory~ skills
        +list~Education~ education
        +list~Experience~ experience
        +has_experience() bool
        +available_categories() list~str~
    }
    class Profile {
        +str name
        +str headline
        +str subheadline
        +str bio
        +str location
        +str availability
        +EmailStr email
        +str | None avatar_path
        +str | None cv_url
        +str | None og_image
        +SocialLinks socials
    }
    class SocialLinks {
        +HttpUrl github
        +HttpUrl | None linkedin
        +HttpUrl | None website
        +dict~str, HttpUrl~ other
    }
    class Project {
        +str id
        +str title
        +str tagline
        +str description
        +str | None problem
        +str | None solution
        +bool featured
        +ProjectCategory category
        +list~str~ tech_stack
        +list~str~ highlights
        +HttpUrl repo_url
        +HttpUrl | None demo_url
        +str | None image
        +str date
        +int order
    }
    class Experience {
        +str id
        +str role
        +str organization
        +str | None location
        +str start_date
        +str | None end_date
        +str summary
        +list~str~ highlights
        +list~str~ tech_stack
        +HttpUrl | None organization_url
    }
    class SkillCategory {
        +str name
        +list~str~ items
    }
    class Education {
        +str institution
        +str degree
        +str | None specialty
        +int start_year
        +int expected_graduation
        +str | None thesis_title
        +str | None thesis_summary
        +list~str~ highlights
    }

    PortfolioData "1" *-- "1" Profile
    Profile "1" *-- "1" SocialLinks
    PortfolioData "1" *-- "1..*" Project
    PortfolioData "1" *-- "1..*" SkillCategory
    PortfolioData "1" *-- "1..*" Education
    PortfolioData "1" *-- "0..*" Experience
```

---

## 3. Esquemas Pydantic v2 Definidos

### 3.1 Base común y enumeraciones

```python
from enum import StrEnum
from pydantic import BaseModel, ConfigDict, EmailStr, Field, HttpUrl, field_validator, model_validator


class StrictModel(BaseModel):
    """Modelo base con validación estricta para todas las entidades del portfolio."""

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)


class ProjectCategory(StrEnum):
    """Categorías normalizadas para clasificación y filtrado de proyectos."""

    IA = "IA"
    WEB = "Web"
    SISTEMAS = "Sistemas"
    TFG = "TFG"
    DATOS = "Datos"
    DEVOPS = "DevOps"
    HERRAMIENTAS = "Herramientas"
```

### 3.2 Esquema de Proyectos (`Project`) — Entidad Prioritaria

```python
class Project(StrictModel):
    """Esquema validado de un proyecto técnico del portfolio (RF-02, RF-03, RF-04, RF-05)."""

    id: str = Field(..., pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$", description="Slug único del proyecto")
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

    @field_validator("tech_stack")
    @classmethod
    def validate_unique_tech_stack(cls, values: list[str]) -> list[str]:
        cleaned = [item.strip() for item in values if item.strip()]
        if not cleaned:
            raise ValueError("tech_stack debe contener al menos una tecnología no vacía")
        if len({item.lower() for item in cleaned}) != len(cleaned):
            raise ValueError("tech_stack no debe contener tecnologías duplicadas")
        return cleaned
```

### 3.3 Esquema de Experiencia (`Experience`) — Opcional y Secundaria

```python
class Experience(StrictModel):
    """Esquema validado de experiencia laboral, prácticas o colaboración (RF-10)."""

    id: str = Field(..., pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$", description="Slug único de la experiencia")
    role: str = Field(..., min_length=2, max_length=100)
    organization: str = Field(..., min_length=2, max_length=120)
    location: str | None = Field(default=None, max_length=100)
    start_date: str = Field(..., pattern=r"^\d{4}-(?:0[1-9]|1[0-2])$")
    end_date: str | None = Field(default=None, pattern=r"^\d{4}-(?:0[1-9]|1[0-2])$")
    summary: str = Field(..., min_length=10, max_length=800)
    highlights: list[str] = Field(default_factory=list, max_length=5)
    tech_stack: list[str] = Field(default_factory=list, max_length=12)
    organization_url: HttpUrl | None = None

    @model_validator(mode="after")
    def validate_date_range(self) -> "Experience":
        if self.end_date is not None and self.end_date < self.start_date:
            raise ValueError("end_date no puede ser anterior a start_date")
        return self
```

### 3.4 Resto de Entidades (`Profile`, `SkillCategory`, `Education`, `SiteMetadata`, `PortfolioData`)

```python
class SocialLinks(StrictModel):
    github: HttpUrl
    linkedin: HttpUrl | None = None
    website: HttpUrl | None = None
    other: dict[str, HttpUrl] = Field(default_factory=dict)


class Profile(StrictModel):
    name: str = Field(..., min_length=2, max_length=100)
    headline: str = Field(..., min_length=5, max_length=140)
    subheadline: str = Field(..., min_length=10, max_length=280)
    bio: str = Field(..., min_length=20, max_length=1200)
    location: str = Field(..., min_length=2, max_length=100)
    availability: str = Field(..., min_length=3, max_length=120)
    email: EmailStr
    avatar_path: str | None = Field(default=None, max_length=255)
    cv_url: str | None = Field(default=None, max_length=255)
    og_image: str | None = Field(default=None, max_length=255)
    socials: SocialLinks


class SkillCategory(StrictModel):
    name: str = Field(..., min_length=2, max_length=60)
    items: list[str] = Field(..., min_length=1, max_length=20)


class Education(StrictModel):
    institution: str = Field(..., min_length=2, max_length=120)
    degree: str = Field(..., min_length=3, max_length=140)
    specialty: str | None = Field(default=None, max_length=120)
    start_year: int = Field(..., ge=2000, le=2100)
    expected_graduation: int = Field(..., ge=2000, le=2100)
    thesis_title: str | None = Field(default=None, max_length=200)
    thesis_summary: str | None = Field(default=None, max_length=600)
    highlights: list[str] = Field(default_factory=list, max_length=6)

    @model_validator(mode="after")
    def validate_years(self) -> "Education":
        if self.expected_graduation < self.start_year:
            raise ValueError("expected_graduation no puede ser anterior a start_year")
        return self


class SiteMetadata(StrictModel):
    title: str = Field(..., min_length=3, max_length=120)
    description: str = Field(..., min_length=10, max_length=200)
    lang: str = Field(default="es", pattern=r"^[a-z]{2}(?:-[A-Z]{2})?$")
    base_url: HttpUrl | None = None


class PortfolioData(StrictModel):
    site: SiteMetadata | None = None
    profile: Profile
    projects: list[Project] = Field(..., min_length=1)
    skills: list[SkillCategory] = Field(..., min_length=1)
    education: list[Education] = Field(..., min_length=1)
    experience: list[Experience] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_unique_ids(self) -> "PortfolioData":
        project_ids = [p.id for p in self.projects]
        if len(set(project_ids)) != len(project_ids):
            raise ValueError("Los IDs de projects deben ser únicos")
        exp_ids = [e.id for e in self.experience]
        if len(set(exp_ids)) != len(exp_ids):
            raise ValueError("Los IDs de experience deben ser únicos")
        return self

    @property
    def has_experience(self) -> bool:
        return len(self.experience) > 0
```

---

## 4. Matriz de Validación de Tipos de Datos

| Entidad | Campo | Tipo Python / Pydantic | Obligatorio | Regla de validación |
| :--- | :--- | :--- | :---: | :--- |
| **Project** | `id` | `str` (slug) | Sí | Regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, único en `projects` |
| **Project** | `title` | `str` | Sí | Longitud entre 2 y 100 caracteres |
| **Project** | `tagline` | `str` | Sí | Longitud entre 5 y 160 caracteres |
| **Project** | `description` | `str` | Sí | Longitud entre 20 y 2000 caracteres |
| **Project** | `problem` / `solution` | `str \| None` | No | Máximo 1000 / 1200 caracteres (para vista detalle RF-05) |
| **Project** | `featured` | `bool` | No (`False`) | Controla destaque visual en Bento Grid |
| **Project** | `category` | `ProjectCategory` (`StrEnum`) | Sí | Valores permitidos: `IA`, `Web`, `Sistemas`, `TFG`, `Datos`, `DevOps`, `Herramientas` |
| **Project** | `tech_stack` | `list[str]` | Sí | 1..15 ítems, sin vacíos ni duplicados (case-insensitive) |
| **Project** | `highlights` | `list[str]` | No (`[]`) | Máximo 6 logros/métricas |
| **Project** | `repo_url` | `HttpUrl` | Sí | URL válida `http://` o `https://` |
| **Project** | `demo_url` | `HttpUrl \| None` | No | URL válida `http://` o `https://` si se informa |
| **Project** | `image` | `str \| None` | No | Ruta relativa bajo `static/images/` o URL (máx. 255) |
| **Project** | `date` | `str` | Sí | Formato `YYYY` o `YYYY-MM` |
| **Project** | `order` | `int` | No (`0`) | Entero `>= 0` para prioridad de visualización |
| **Experience** | `id` | `str` (slug) | Sí | Regex `^[a-z0-9]+(?:-[a-z0-9]+)*$`, único en `experience` |
| **Experience** | `role` | `str` | Sí | Longitud entre 2 y 100 caracteres |
| **Experience** | `organization` | `str` | Sí | Longitud entre 2 y 120 caracteres |
| **Experience** | `location` | `str \| None` | No | Máximo 100 caracteres |
| **Experience** | `start_date` | `str` | Sí | Formato estricto `YYYY-MM` |
| **Experience** | `end_date` | `str \| None` | No (`None`) | Formato `YYYY-MM` y `>= start_date` (`None` = *"Actualidad"*) |
| **Experience** | `summary` | `str` | Sí | Longitud entre 10 y 800 caracteres |
| **Experience** | `highlights` | `list[str]` | No (`[]`) | Máximo 5 logros clave |
| **Experience** | `tech_stack` | `list[str]` | No (`[]`) | Máximo 12 tecnologías |
| **Experience** | `organization_url` | `HttpUrl \| None` | No | URL válida `http://` o `https://` |
| **Profile** | `email` | `EmailStr` | Sí | Formato RFC de correo electrónico |
| **Profile** | `socials.github` | `HttpUrl` | Sí | URL válida de GitHub |
| **Education** | `start_year` / `expected_graduation` | `int` | Sí | Rango `2000..2100` y `expected_graduation >= start_year` |
| **PortfolioData** | `projects` / `skills` / `education` | `list[...]` | Sí | `min_length=1` en los tres bloques |
| **PortfolioData** | `experience` | `list[Experience]` | No (`[]`) | Puede estar vacío; oculta la sección en UI (RF-10) |
