"""Tests de humo iniciales para verificar la estructura y arranque del proyecto."""

from pathlib import Path

from proyecto_portfolio import __version__, init_portfolio

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def test_portfolio_init_smoke(capsys) -> None:
    """Verifica que la función de inicialización del portfolio se ejecuta correctamente."""
    result = init_portfolio()
    captured = capsys.readouterr()

    assert result == "Portfolio initialized"
    assert "Portfolio initialized" in captured.out
    assert __version__ == "0.1.0"


def test_project_structure_and_docs_present() -> None:
    """Verifica que existen las carpetas base, .env.example y documentacion.md."""
    assert (PROJECT_ROOT / "src").is_dir()
    assert (PROJECT_ROOT / "tests").is_dir()
    assert (PROJECT_ROOT / "docs").is_dir()
    assert (PROJECT_ROOT / ".env.example").is_file()
    assert (PROJECT_ROOT / "documentacion.md").is_file()
