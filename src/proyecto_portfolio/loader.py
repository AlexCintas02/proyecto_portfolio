"""Cargador y validador del archivo YAML del portfolio."""

from pathlib import Path

import yaml
from pydantic import ValidationError

from proyecto_portfolio.config import get_settings
from proyecto_portfolio.models import PortfolioData


class PortfolioDataError(Exception):
    """Error producido al leer o validar los datos del portfolio."""


def load_portfolio(path: Path | str | None = None) -> PortfolioData:
    """Lee un archivo YAML y devuelve una instancia validada de PortfolioData."""
    data_path = Path(path) if path is not None else get_settings().resolved_data_path

    if not data_path.is_file():
        raise PortfolioDataError(f"No se encontró el archivo de datos: {data_path}")

    try:
        raw_content = data_path.read_text(encoding="utf-8")
        raw_data = yaml.safe_load(raw_content)
    except (OSError, yaml.YAMLError) as exc:
        raise PortfolioDataError(f"Error al leer YAML en {data_path}: {exc}") from exc

    if not isinstance(raw_data, dict):
        raise PortfolioDataError(
            f"El archivo {data_path} debe contener un objeto YAML válido en la raíz."
        )

    try:
        return PortfolioData.model_validate(raw_data)
    except ValidationError as exc:
        raise PortfolioDataError(
            f"Error de validación en {data_path}:\n{exc}"
        ) from exc
