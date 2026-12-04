"""Tests de carga y validación de data/portfolio.yaml."""

from pathlib import Path

import pytest

from proyecto_portfolio.loader import PortfolioDataError, load_portfolio


def test_load_real_portfolio_yaml() -> None:
    """Verifica que el archivo data/portfolio.yaml del repositorio es válido."""
    portfolio = load_portfolio()
    assert portfolio.profile.name
    assert len(portfolio.projects) >= 1
    assert len(portfolio.skills) >= 1
    assert len(portfolio.education) >= 1


def test_load_missing_file_raises_error(tmp_path: Path) -> None:
    missing = tmp_path / "no-existe.yaml"
    with pytest.raises(PortfolioDataError, match="No se encontró"):
        load_portfolio(missing)


def test_load_malformed_yaml_raises_error(tmp_path: Path) -> None:
    broken = tmp_path / "broken.yaml"
    broken.write_text("profile: [sin cerrar", encoding="utf-8")
    with pytest.raises(PortfolioDataError, match="Error al leer YAML"):
        load_portfolio(broken)


def test_load_invalid_schema_raises_error(tmp_path: Path) -> None:
    invalid = tmp_path / "invalid.yaml"
    invalid.write_text("profile:\n  name: A\n", encoding="utf-8")
    with pytest.raises(PortfolioDataError, match="Error de validación"):
        load_portfolio(invalid)
