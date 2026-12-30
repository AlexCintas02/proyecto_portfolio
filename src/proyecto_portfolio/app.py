"""Aplicación FastAPI para previsualización local con recarga en caliente."""

import os
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

import uvicorn
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from proyecto_portfolio import __version__
from proyecto_portfolio.loader import load_portfolio
from proyecto_portfolio.models import PortfolioData

PACKAGE_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = PACKAGE_DIR / "templates"
STATIC_DIR = PACKAGE_DIR / "static"


def serialize_projects(portfolio: PortfolioData) -> list[dict[str, Any]]:
    """Serializa los proyectos a JSON para el modal de detalle."""
    return [
        {
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "problem": p.problem,
            "solution": p.solution,
            "category": p.category.value,
            "tech_stack": p.tech_stack,
            "highlights": p.highlights,
            "repo_url": str(p.repo_url) if p.repo_url else None,
            "demo_url": str(p.demo_url) if p.demo_url else None,
            "date": p.date,
        }
        for p in portfolio.sorted_projects
    ]


def build_template_context(
    portfolio: PortfolioData,
    *,
    static_prefix: str = "/static",
) -> dict[str, Any]:
    """Construye el contexto compartido para FastAPI y el exportador estático."""
    site = portfolio.site
    return {
        "profile": portfolio.profile,
        "projects": portfolio.sorted_projects,
        "flagship_projects": portfolio.flagship_projects,
        "flagship_project": portfolio.flagship_project,
        "secondary_projects": portfolio.secondary_projects,
        "categories": portfolio.available_categories,
        "projects_json": serialize_projects(portfolio),
        "skills": portfolio.skills,
        "education": portfolio.education,
        "obtained_certifications": portfolio.obtained_certifications,
        "pending_certifications": portfolio.pending_certifications,
        "has_certifications": portfolio.has_certifications,
        "experience": portfolio.experience,
        "has_experience": portfolio.has_experience,
        "site_title": site.title if site else portfolio.profile.name,
        "site_description": site.description if site else portfolio.profile.subheadline,
        "site_lang": site.lang if site else "es",
        "site_base_url": str(site.base_url).rstrip("/") if site and site.base_url else "",
        "static_prefix": static_prefix.rstrip("/"),
        "current_year": datetime.now(tz=UTC).year,
    }


def create_app() -> FastAPI:
    templates = Jinja2Templates(directory=str(TEMPLATES_DIR))
    application = FastAPI(title="Portfolio", version=__version__)
    application.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

    @application.get("/", response_class=HTMLResponse)
    async def index(request: Request) -> HTMLResponse:
        context = build_template_context(load_portfolio(), static_prefix="/static")
        return templates.TemplateResponse(request=request, name="index.html", context=context)

    return application


app = create_app()


def run_server() -> None:
    """Arranca el servidor local de previsualización (`uv run serve`)."""
    uvicorn.run(
        "proyecto_portfolio.app:app",
        host=os.getenv("APP_HOST", "127.0.0.1"),
        port=int(os.getenv("APP_PORT", "8000")),
        reload=True,
    )
