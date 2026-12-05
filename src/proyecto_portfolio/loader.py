"""Cargador y validador del archivo data/portfolio.yaml."""

from pathlib import Path

import yaml
from pydantic import ValidationError

from proyecto_portfolio.models import PortfolioData

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
DEFAULT_DATA_PATH = PROJECT_ROOT / "data" / "portfolio.yaml"
DEFAULT_OUTPUT_DIR = PROJECT_ROOT / "dist"


class PortfolioDataError(Exception):
    """Error producido al leer o validar data/portfolio.yaml."""


def load_portfolio(path: Path | str | None = None) -> PortfolioData:
    """Lee el archivo YAML del portfolio y devuelve una instancia validada."""
    data_path = Path(path) if path is not None else DEFAULT_DATA_PATH

    if not data_path.is_file():
        raise PortfolioDataError(f"No se encontró el archivo de datos: {data_path}")

    try:
        raw_data = yaml.safe_load(data_path.read_text(encoding="utf-8"))
    except (OSError, yaml.YAMLError) as exc:
        raise PortfolioDataError(f"Error al leer YAML en {data_path}: {exc}") from exc

    if not isinstance(raw_data, dict):
        raise PortfolioDataError(f"{data_path} debe contener un objeto YAML válido en la raíz.")

    try:
        return PortfolioData.model_validate(raw_data)
    except ValidationError as exc:
        raise PortfolioDataError(f"Error de validación en {data_path}:\n{exc}") from exc
