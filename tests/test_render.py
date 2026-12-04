"""Tests de renderizado HTML y rutas de navegación con FastAPI TestClient."""

from fastapi.testclient import TestClient

from proyecto_portfolio.app import create_app
from proyecto_portfolio.loader import load_portfolio
from proyecto_portfolio.models import Experience


def test_index_renders_about_first_ailicia_showcase_and_dark_theme() -> None:
    """Verifica HTTP 200, tema oscuro nativo, Sobre mí primero, AI-licia y resto de bloques."""
    client = TestClient(create_app())
    response = client.get("/")

    assert response.status_code == 200
    html = response.text

    # Tema oscuro nativo y navegación
    assert '<meta name="color-scheme" content="dark">' in html
    assert 'aria-label="Navegación principal"' in html
    assert 'id="inicio"' in html
    assert 'href="#sobre-mi"' in html
    assert 'href="#proyectos"' in html

    # Orden: primer apartado Sobre mí -> Escaparate AI-licia -> Proyectos menores -> Trayectoria
    pos_about = html.index('id="sobre-mi"')
    pos_ailicia = html.index('id="ai-licia"')
    pos_minor_grid = html.index('id="projects-grid"')
    pos_stack = html.index('id="stack"')
    pos_profile = html.index('id="trayectoria"')
    assert pos_about < pos_ailicia < pos_minor_grid < pos_stack < pos_profile

    # Contenido escaparate AI-licia, demos, ambiciones y certificaciones
    assert "AI-licia" in html
    assert "demo-tabs" in html
    assert 'id="ambiciones"' in html
    assert 'id="certificaciones"' in html
    assert "Obtenidas" in html
    assert "En curso y pendientes" in html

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


def test_mobile_navigation_and_scroll_motion_hooks_present() -> None:
    """Verifica elementos de fluidez al scroll y navegación móvil responsive (DEV-02)."""
    client = TestClient(create_app())
    html = client.get("/").text

    assert 'id="ambient-glow"' in html
    assert 'id="scroll-progress"' in html
    assert 'id="nav-backdrop"' in html
    assert 'id="section-rail"' in html
    assert 'id="back-to-top"' in html
    assert 'id="scroll-cue"' in html
    assert 'class="menu-toggle-icon"' in html
