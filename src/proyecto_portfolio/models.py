"""Esquemas Pydantic v2 para validación estricta de data/portfolio.yaml."""

from enum import StrEnum

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field,
    HttpUrl,
    field_validator,
    model_validator,
)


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


class DemoMediaType(StrEnum):
    """Tipos de soporte visual admitidos para demos de proyectos."""

    IMAGE = "image"
    VIDEO = "video"
    PLACEHOLDER = "placeholder"


class CertificationStatus(StrEnum):
    """Estado de una certificación técnica o académica."""

    OBTENIDO = "Obtenido"
    EN_CURSO = "En curso"
    PENDIENTE = "Pendiente"


class ProjectDemo(StrictModel):
    """Elemento visual de demostración (foto, vídeo o placeholder) de un proyecto."""

    title: str = Field(..., min_length=2, max_length=100)
    caption: str = Field(..., min_length=5, max_length=320)
    media_type: DemoMediaType = DemoMediaType.PLACEHOLDER
    src: str | None = Field(default=None, max_length=255)
    poster: str | None = Field(default=None, max_length=255)
    tag: str | None = Field(default=None, max_length=40)

    @model_validator(mode="after")
    def validate_media_src(self) -> ProjectDemo:
        """Exige ruta o URL cuando el tipo de demo es imagen o vídeo."""
        if self.media_type in (DemoMediaType.IMAGE, DemoMediaType.VIDEO) and not self.src:
            raise ValueError("src es obligatorio cuando media_type es 'image' o 'video'")
        return self


class Certification(StrictModel):
    """Certificación obtenida, en curso o pendiente."""

    name: str = Field(..., min_length=2, max_length=140)
    issuer: str = Field(..., min_length=2, max_length=100)
    status: CertificationStatus
    date: str | None = Field(default=None, max_length=40)
    credential_url: HttpUrl | None = None
    notes: str | None = Field(default=None, max_length=240)


class SocialLinks(StrictModel):
    """Enlaces públicos del perfil."""

    github: HttpUrl
    linkedin: HttpUrl | None = None
    website: HttpUrl | None = None
    other: dict[str, HttpUrl] = Field(default_factory=dict)


class Profile(StrictModel):
    """Datos principales del estudiante / desarrollador."""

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
    focus_areas: list[str] = Field(default_factory=list, max_length=6)
    ambitions: list[str] = Field(default_factory=list, max_length=6)
    socials: SocialLinks


class Project(StrictModel):
    """Esquema validado de un proyecto técnico del portfolio (entidad prioritaria)."""

    id: str = Field(
        ...,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
        description="Slug único del proyecto",
    )
    title: str = Field(..., min_length=2, max_length=100)
    tagline: str = Field(..., min_length=5, max_length=160)
    description: str = Field(..., min_length=20, max_length=2000)
    problem: str | None = Field(default=None, max_length=1000)
    solution: str | None = Field(default=None, max_length=1200)
    featured: bool = False
    is_flagship: bool = False
    category: ProjectCategory
    tech_stack: list[str] = Field(..., min_length=1, max_length=15)
    highlights: list[str] = Field(default_factory=list, max_length=6)
    demos: list[ProjectDemo] = Field(default_factory=list, max_length=8)
    repo_url: HttpUrl
    demo_url: HttpUrl | None = None
    image: str | None = Field(default=None, max_length=255)
    date: str = Field(..., pattern=r"^\d{4}(?:-(?:0[1-9]|1[0-2]))?$")
    order: int = Field(default=0, ge=0)

    @field_validator("tech_stack")
    @classmethod
    def validate_unique_tech_stack(cls, values: list[str]) -> list[str]:
        """Evita cadenas vacías y tecnologías duplicadas (insensible a mayúsculas)."""
        cleaned = [item.strip() for item in values if item.strip()]
        if not cleaned:
            raise ValueError("tech_stack debe contener al menos una tecnología no vacía")
        if len({item.lower() for item in cleaned}) != len(cleaned):
            raise ValueError("tech_stack no debe contener tecnologías duplicadas")
        return cleaned


class Experience(StrictModel):
    """Esquema validado de experiencia laboral, prácticas o colaboración (opcional)."""

    id: str = Field(
        ...,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
        description="Slug único de la experiencia",
    )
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
    def validate_date_range(self) -> Experience:
        """Comprueba que la fecha de fin no sea anterior a la de inicio."""
        if self.end_date is not None and self.end_date < self.start_date:
            raise ValueError("end_date no puede ser anterior a start_date")
        return self


class SkillCategory(StrictModel):
    """Agrupación de habilidades técnicas por área."""

    name: str = Field(..., min_length=2, max_length=60)
    items: list[str] = Field(..., min_length=1, max_length=20)

    @field_validator("items")
    @classmethod
    def validate_items(cls, values: list[str]) -> list[str]:
        cleaned = [item.strip() for item in values if item.strip()]
        if not cleaned:
            raise ValueError("items debe contener al menos una habilidad no vacía")
        return cleaned


class Education(StrictModel):
    """Formación académica y Trabajo de Fin de Grado (TFG)."""

    institution: str = Field(..., min_length=2, max_length=120)
    degree: str = Field(..., min_length=3, max_length=140)
    specialty: str | None = Field(default=None, max_length=120)
    start_year: int = Field(..., ge=2000, le=2100)
    expected_graduation: int = Field(..., ge=2000, le=2100)
    thesis_title: str | None = Field(default=None, max_length=200)
    thesis_summary: str | None = Field(default=None, max_length=600)
    highlights: list[str] = Field(default_factory=list, max_length=6)

    @model_validator(mode="after")
    def validate_years(self) -> Education:
        """Comprueba que el año previsto de graduación sea >= año de inicio."""
        if self.expected_graduation < self.start_year:
            raise ValueError("expected_graduation no puede ser anterior a start_year")
        return self


class SiteMetadata(StrictModel):
    """Metadatos generales del sitio para SEO y OpenGraph."""

    title: str = Field(..., min_length=3, max_length=120)
    description: str = Field(..., min_length=10, max_length=200)
    lang: str = Field(default="es", pattern=r"^[a-z]{2}(?:-[A-Z]{2})?$")
    base_url: HttpUrl | None = None


class PortfolioData(StrictModel):
    """Modelo raíz del archivo data/portfolio.yaml."""

    site: SiteMetadata | None = None
    profile: Profile
    projects: list[Project] = Field(..., min_length=1)
    skills: list[SkillCategory] = Field(..., min_length=1)
    education: list[Education] = Field(..., min_length=1)
    certifications: list[Certification] = Field(default_factory=list)
    experience: list[Experience] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_unique_ids(self) -> PortfolioData:
        """Garantiza unicidad de slugs en projects y experience."""
        project_ids = [project.id for project in self.projects]
        if len(set(project_ids)) != len(project_ids):
            raise ValueError("Los IDs de projects deben ser únicos")
        experience_ids = [entry.id for entry in self.experience]
        if len(set(experience_ids)) != len(experience_ids):
            raise ValueError("Los IDs de experience deben ser únicos")
        flagship_count = sum(1 for project in self.projects if project.is_flagship)
        if flagship_count > 1:
            raise ValueError("Solo puede existir un proyecto principal (is_flagship=True)")
        return self

    @property
    def has_experience(self) -> bool:
        """Indica si existen entradas de experiencia laboral para renderizar."""
        return len(self.experience) > 0

    @property
    def has_certifications(self) -> bool:
        """Indica si existen certificaciones configuradas."""
        return len(self.certifications) > 0

    @property
    def obtained_certifications(self) -> list[Certification]:
        """Certificaciones ya obtenidas."""
        return [
            cert
            for cert in self.certifications
            if cert.status == CertificationStatus.OBTENIDO
        ]

    @property
    def pending_certifications(self) -> list[Certification]:
        """Certificaciones en curso o pendientes."""
        return [
            cert
            for cert in self.certifications
            if cert.status != CertificationStatus.OBTENIDO
        ]

    @property
    def sorted_projects(self) -> list[Project]:
        """Devuelve los proyectos ordenados por flagship, order ascendente y featured."""
        return sorted(
            self.projects,
            key=lambda p: (not p.is_flagship, p.order, not p.featured, p.title.lower()),
        )

    @property
    def flagship_project(self) -> Project | None:
        """Devuelve el proyecto escaparate principal si está definido."""
        for project in self.sorted_projects:
            if project.is_flagship:
                return project
        return None

    @property
    def secondary_projects(self) -> list[Project]:
        """Devuelve los proyectos menores / secundarios debajo del escaparate."""
        return [project for project in self.sorted_projects if not project.is_flagship]

    @property
    def available_categories(self) -> list[str]:
        """Categorías únicas presentes en los proyectos secundarios (o todos si no hay escaparate)."""
        source = self.secondary_projects if self.flagship_project else self.sorted_projects
        seen: list[str] = []
        for project in source:
            cat = project.category.value
            if cat not in seen:
                seen.append(cat)
        return seen
