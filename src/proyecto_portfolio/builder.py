"""Exportador estático (SSG) para generar el sitio desplegable en dist/."""

import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from proyecto_portfolio.app import (
    STATIC_DIR,
    TEMPLATES_DIR,
    build_template_context,
)
from proyecto_portfolio.config import Settings, get_settings
from proyecto_portfolio.loader import load_portfolio


def build_static(
    output_dir: Path | str | None = None,
    data_path: Path | str | None = None,
    settings: Settings | None = None,
) -> Path:
    """Compila el portfolio en archivos HTML/CSS/JS estáticos listos para publicar."""
    app_settings = settings or get_settings()
    target_dir = (
        Path(output_dir) if output_dir is not None else app_settings.resolved_output_dir
    )
    resolved_data = (
        Path(data_path) if data_path is not None else app_settings.resolved_data_path
    )

    portfolio = load_portfolio(resolved_data)

    env = Environment(
        loader=FileSystemLoader(str(TEMPLATES_DIR)),
        autoescape=select_autoescape(["html", "xml"]),
    )
    template = env.get_template("index.html")

    if target_dir.exists():
        shutil.rmtree(target_dir)
    target_dir.mkdir(parents=True, exist_ok=True)

    # Página principal (landing Project-First)
    index_context = build_template_context(
        portfolio,
        app_settings,
        static_prefix="./static",
        home_prefix="",
        active_section="inicio",
    )
    index_html = template.render(**index_context)
    (target_dir / "index.html").write_text(index_html, encoding="utf-8")

    # Rutas dedicadas estáticas para /proyectos y /sobre-mi
    for route_name in ("proyectos", "sobre-mi"):
        route_dir = target_dir / route_name
        route_dir.mkdir(parents=True, exist_ok=True)
        route_context = build_template_context(
            portfolio,
            app_settings,
            static_prefix="../static",
            home_prefix="../",
            active_section=route_name,
        )
        route_context["only_section"] = route_name
        route_html = template.render(**route_context)
        (route_dir / "index.html").write_text(route_html, encoding="utf-8")

    # Archivo .nojekyll para compatibilidad directa con GitHub Pages
    (target_dir / ".nojekyll").write_text("", encoding="utf-8")

    # Copia de activos estáticos
    shutil.copytree(
        STATIC_DIR,
        target_dir / "static",
        ignore=shutil.ignore_patterns(".gitkeep"),
    )

    return target_dir


def main() -> None:
    """Punto de entrada CLI para exportar el sitio estático."""
    output = build_static()
    print(f"Sitio estático generado correctamente en: {output}")


if __name__ == "__main__":
    main()
