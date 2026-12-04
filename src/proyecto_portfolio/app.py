"""Aplicación FastAPI para desarrollo local, previsualización y testing."""

from datetime import UTC, datetime
from pathlib import Path
from typing import Any

import uvicorn
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from proyecto_portfolio import __version__
from proyecto_portfolio.config import Settings, get_settings
from proyecto_portfolio.loader import load_portfolio
from proyecto_portfolio.models import PortfolioData

PACKAGE_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = PACKAGE_DIR / "templates"
STATIC_DIR = PACKAGE_DIR / "static"


def serialize_projects(portfolio: PortfolioData) -> list[dict[str, Any]]:
    """Serializa proyectos a diccionarios simples para inyectar en JSON (modal)."""
    return [
        {
            "id": project.id,
            "title": project.title,
            "tagline": project.tagline,
            "description": project.description,
            "problem": project.problem,
            "solution": project.solution,
            "featured": project.featured,
            "is_flagship": project.is_flagship,
            "category": project.category.value,
            "tech_stack": project.tech_stack,
            "highlights": project.highlights,
            "demos": [
                {
                    "title": demo.title,
                    "caption": demo.caption,
                    "media_type": demo.media_type.value,
                    "src": demo.src,
                    "poster": demo.poster,
                    "tag": demo.tag,
                }
                for demo in project.demos
            ],
            "repo_url": str(project.repo_url),
            "demo_url": str(project.demo_url) if project.demo_url else None,
            "image": project.image,
            "date": project.date,
        }
        for project in portfolio.sorted_projects
    ]


def build_template_context(
    portfolio: PortfolioData,
    settings: Settings,
    *,
    static_prefix: str = "/static",
    home_prefix: str = "",
    active_section: str = "inicio",
) -> dict[str, Any]:
    """Construye el contexto común para el renderizado en FastAPI y el SSG."""
    site_title = portfolio.site.title if portfolio.site else settings.site_title
    site_description = (
        portfolio.site.description
        if portfolio.site
        else portfolio.profile.subheadline
    )
    site_lang = portfolio.site.lang if portfolio.site else "es"
    site_base_url = (
        str(portfolio.site.base_url).rstrip("/")
        if portfolio.site and portfolio.site.base_url
        else settings.site_base_url.rstrip("/")
    )

    return {
        "portfolio": portfolio,
        "profile": portfolio.profile,
        "projects": portfolio.sorted_projects,
        "flagship_project": portfolio.flagship_project,
        "secondary_projects": portfolio.secondary_projects,
        "categories": portfolio.available_categories,
        "projects_json": serialize_projects(portfolio),
        "skills": portfolio.skills,
        "education": portfolio.education,
        "certifications": portfolio.certifications,
        "obtained_certifications": portfolio.obtained_certifications,
        "pending_certifications": portfolio.pending_certifications,
        "has_certifications": portfolio.has_certifications,
        "experience": portfolio.experience,
        "has_experience": portfolio.has_experience,
        "settings": settings,
        "site_title": site_title,
        "site_description": site_description,
        "site_lang": site_lang,
        "site_base_url": site_base_url,
        "static_prefix": static_prefix.rstrip("/"),
        "home_prefix": home_prefix,
        "active_section": active_section,
        "current_year": datetime.now(tz=UTC).year,
    }


def create_app(
    settings: Settings | None = None,
    portfolio_override: PortfolioData | None = None,
) -> FastAPI:
    """Factoría de la aplicación FastAPI del portfolio."""
    app_settings = settings or get_settings()
    templates = Jinja2Templates(directory=str(TEMPLATES_DIR))

    application = FastAPI(
        title=app_settings.site_title,
        version=__version__,
    )
    application.mount(
        "/static",
        StaticFiles(directory=str(STATIC_DIR)),
        name="static",
    )

    def _get_portfolio() -> PortfolioData:
        if portfolio_override is not None:
            return portfolio_override
        return load_portfolio(app_settings.resolved_data_path)

    @application.get("/", response_class=HTMLResponse)
    async def index(request: Request) -> HTMLResponse:
        portfolio = _get_portfolio()
        context = build_template_context(
            portfolio,
            app_settings,
            static_prefix="/static",
            home_prefix="",
            active_section="inicio",
        )
        return templates.TemplateResponse(
            request=request,
            name="index.html",
            context=context,
        )

    @application.get("/proyectos", response_class=HTMLResponse)
    async def proyectos_page(request: Request) -> HTMLResponse:
        portfolio = _get_portfolio()
        context = build_template_context(
            portfolio,
            app_settings,
            static_prefix="/static",
            home_prefix="/",
            active_section="proyectos",
        )
        context["only_section"] = "proyectos"
        return templates.TemplateResponse(
            request=request,
            name="index.html",
            context=context,
        )

    @application.get("/sobre-mi", response_class=HTMLResponse)
    async def sobre_mi_page(request: Request) -> HTMLResponse:
        portfolio = _get_portfolio()
        context = build_template_context(
            portfolio,
            app_settings,
            static_prefix="/static",
            home_prefix="/",
            active_section="sobre-mi",
        )
        context["only_section"] = "sobre-mi"
        return templates.TemplateResponse(
            request=request,
            name="index.html",
            context=context,
        )

    @application.get("/health")
    async def health() -> dict[str, Any]:
        portfolio = _get_portfolio()
        return {
            "status": "ok",
            "version": __version__,
            "projects": len(portfolio.projects),
        }

    return application


app = create_app()


def run_server() -> None:
    """Arranca el servidor Uvicorn local con los valores de configuración."""
    settings = get_settings()
    uvicorn.run(
        "proyecto_portfolio.app:app",
        host=settings.app_host,
        port=settings.app_port,
        reload=settings.app_env == "development",
    )
