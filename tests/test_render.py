"""Tests de renderizado HTML y rutas de navegación con FastAPI TestClient."""

from fastapi.testclient import TestClient

from proyecto_portfolio.app import create_app
from proyecto_portfolio.loader import load_portfolio
from proyecto_portfolio.models import Experience


def test_index_renders_navbar_hero_projects_and_about() -> None:
    """Verifica HTTP 200, navbar, hero, orden Project-First y enlaces clave."""
    client = TestClient(create_app())
    response = client.get("/")

    assert response.status_code == 200
    html = response.text

    # Navegación y Hero
    assert 'aria-label="Navegación principal"' in html
    assert 'id="inicio"' in html
    assert 'href="#proyectos"' in html
    assert 'href="#sobre-mi"' in html

    # Prioridad Project-First: proyectos antes que sobre-mi
    pos_projects = html.index('id="proyectos"')
    pos_about = html.index('id="sobre-mi"')
    assert pos_projects < pos_about

    # Metadatos OpenGraph y datos de modal
    assert 'property="og:title"' in html
    assert 'id="projects-data"' in html
    assert "Código (GitHub)" in html


def test_proyectos_and_sobre_mi_routes_work() -> None:
    """Verifica las rutas dedicadas /proyectos y /sobre-mi."""
    client = TestClient(create_app())

    resp_projects = client.get("/proyectos")
    assert resp_projects.status_code == 200
    assert 'id="proyectos"' in resp_projects.text
    assert 'aria-label="Navegación principal"' in resp_projects.text

    resp_about = client.get("/sobre-mi")
    assert resp_about.status_code == 200
    assert 'id="sobre-mi"' in resp_about.text
    assert "Formación académica" in resp_about.text


def test_experience_section_hidden_when_empty_and_shown_when_present() -> None:
    """Verifica RF-10: experiencia opcional oculta si está vacía y visible si tiene datos."""
    base_data = load_portfolio()

    # Sin experiencia
    data_without_exp = base_data.model_copy(update={"experience": []})
    client_no_exp = TestClient(create_app(portfolio_override=data_without_exp))
    html_no_exp = client_no_exp.get("/").text
    assert 'id="experiencia"' not in html_no_exp

    # Con experiencia
    sample_exp = Experience(
        id="practicas-test",
        role="Desarrollador Python en Prácticas",
        organization="Laboratorio Software",
        start_date="2026-01",
        end_date=None,
        summary="Desarrollo de servicios backend y pruebas unitarias.",
    )
    data_with_exp = base_data.model_copy(update={"experience": [sample_exp]})
    client_with_exp = TestClient(create_app(portfolio_override=data_with_exp))
    html_with_exp = client_with_exp.get("/").text
    assert 'id="experiencia"' in html_with_exp
    assert "Desarrollador Python en Prácticas" in html_with_exp
    assert "Actualidad" in html_with_exp


def test_health_endpoint() -> None:
    client = TestClient(create_app())
    response = client.get("/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["projects"] >= 1
