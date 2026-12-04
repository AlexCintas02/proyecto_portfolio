"""Configuración de la aplicación cargada desde variables de entorno."""

from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent


class Settings(BaseSettings):
    """Variables de entorno y rutas base del portfolio."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_env: str = "development"
    app_host: str = "127.0.0.1"
    app_port: int = 8000

    site_title: str = "Portfolio | Ingeniería Informática"
    site_base_url: str = "https://tu-usuario.github.io/proyecto_portfolio"

    portfolio_data_path: Path = Path("data/portfolio.yaml")
    output_dir: Path = Path("dist")

    github_username: str = "tu-usuario"
    contact_email: str = "tu-email@ejemplo.com"

    @property
    def resolved_data_path(self) -> Path:
        """Devuelve la ruta absoluta al archivo de datos YAML."""
        if self.portfolio_data_path.is_absolute():
            return self.portfolio_data_path
        return PROJECT_ROOT / self.portfolio_data_path

    @property
    def resolved_output_dir(self) -> Path:
        """Devuelve la ruta absoluta al directorio de salida estática."""
        if self.output_dir.is_absolute():
            return self.output_dir
        return PROJECT_ROOT / self.output_dir


@lru_cache
def get_settings() -> Settings:
    """Devuelve una instancia cacheada de Settings."""
    return Settings()
