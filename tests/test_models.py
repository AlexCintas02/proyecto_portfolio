"""Tests unitarios de los esquemas Pydantic v2 del portfolio."""

import pytest
from pydantic import ValidationError

from proyecto_portfolio.models import (
    Education,
    Experience,
    PortfolioData,
    Profile,
    Project,
    ProjectCategory,
    SkillCategory,
    SocialLinks,
)


def _valid_project(**overrides) -> dict:
    base = {
        "id": "proyecto-demo",
        "title": "Proyecto Demo",
        "tagline": "Resumen técnico conciso del proyecto.",
        "description": "Descripción suficientemente detallada del proyecto para cumplir la validación.",
        "category": ProjectCategory.WEB,
        "tech_stack": ["Python", "FastAPI"],
        "repo_url": "https://github.com/usuario/proyecto-demo",
        "date": "2026-04",
    }
    base.update(overrides)
    return base


def _valid_portfolio_dict(**overrides) -> dict:
    base = {
        "profile": {
            "name": "Alex Navarro",
            "headline": "Estudiante de Ingeniería Informática",
            "subheadline": "Construyo software fiable, APIs rápidas y herramientas prácticas.",
            "bio": "Estudiante de último curso enfocado en ingeniería de software e inteligencia artificial.",
            "location": "Madrid, España",
            "availability": "Disponible para prácticas",
            "email": "alex@ejemplo.com",
            "socials": {"github": "https://github.com/alex"},
        },
        "projects": [_valid_project()],
        "skills": [{"name": "Lenguajes", "items": ["Python", "SQL"]}],
        "education": [
            {
                "institution": "Universidad Politécnica",
                "degree": "Grado en Ingeniería Informática",
                "start_year": 2022,
                "expected_graduation": 2026,
            }
        ],
        "experience": [],
    }
    base.update(overrides)
    return base


def test_project_valid_creation() -> None:
    project = Project.model_validate(_valid_project(featured=True))
    assert project.id == "proyecto-demo"
    assert project.featured is True
    assert project.category == ProjectCategory.WEB


def test_project_rejects_invalid_slug_and_url() -> None:
    with pytest.raises(ValidationError):
        Project.model_validate(_valid_project(id="Slug Invalido!"))

    with pytest.raises(ValidationError):
        Project.model_validate(_valid_project(repo_url="no-es-una-url"))


def test_project_rejects_duplicate_or_empty_tech_stack() -> None:
    with pytest.raises(ValidationError):
        Project.model_validate(_valid_project(tech_stack=["Python", "python"]))

    with pytest.raises(ValidationError):
        Project.model_validate(_valid_project(tech_stack=["   "]))


def test_project_rejects_extra_fields() -> None:
    with pytest.raises(ValidationError):
        Project.model_validate(_valid_project(campo_desconocido="boom"))


def test_experience_validates_date_range() -> None:
    exp = Experience(
        id="practicas-backend",
        role="Backend Intern",
        organization="Tech Lab",
        start_date="2025-06",
        end_date="2025-09",
        summary="Desarrollo de endpoints REST y pruebas automatizadas.",
    )
    assert exp.end_date == "2025-09"

    with pytest.raises(ValidationError):
        Experience(
            id="practicas-invalidas",
            role="Backend Intern",
            organization="Tech Lab",
            start_date="2025-09",
            end_date="2025-06",
            summary="Fechas invertidas deben fallar la validación.",
        )


def test_education_validates_years() -> None:
    edu = Education(
        institution="UPM",
        degree="Grado en Ingeniería Informática",
        start_year=2022,
        expected_graduation=2026,
    )
    assert edu.expected_graduation == 2026

    with pytest.raises(ValidationError):
        Education(
            institution="UPM",
            degree="Grado en Ingeniería Informática",
            start_year=2026,
            expected_graduation=2022,
        )


def test_profile_validates_email_and_socials() -> None:
    with pytest.raises(ValidationError):
        Profile(
            name="Alex",
            headline="Estudiante de Informática",
            subheadline="Subtitular suficientemente largo para pasar.",
            bio="Biografía suficientemente larga para pasar la validación.",
            location="Madrid",
            availability="Disponible",
            email="correo-invalido",
            socials=SocialLinks(github="https://github.com/alex"),
        )


def test_portfolio_rejects_duplicate_project_ids() -> None:
    data = _valid_portfolio_dict(
        projects=[_valid_project(id="dup"), _valid_project(id="dup")]
    )
    with pytest.raises(ValidationError):
        PortfolioData.model_validate(data)


def test_portfolio_properties_and_skill_validation() -> None:
    portfolio = PortfolioData.model_validate(_valid_portfolio_dict())
    assert portfolio.has_experience is False
    assert portfolio.available_categories == ["Web"]

    with pytest.raises(ValidationError):
        SkillCategory(name="Vacío", items=["   "])
