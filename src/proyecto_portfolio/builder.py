"""Exportador estático (SSG) para generar el sitio desplegable en dist/."""

import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from proyecto_portfolio.app import STATIC_DIR, TEMPLATES_DIR, build_template_context
from proyecto_portfolio.loader import DEFAULT_OUTPUT_DIR, load_portfolio


def build_static(
    output_dir: Path | str | None = None,
    data_path: Path | str | None = None,
) -> Path:
    """Compila el portfolio en HTML/CSS/JS estáticos listos para GitHub Pages."""
    target_dir = Path(output_dir) if output_dir is not None else DEFAULT_OUTPUT_DIR
    portfolio = load_portfolio(data_path)

    env = Environment(
        loader=FileSystemLoader(str(TEMPLATES_DIR)),
        autoescape=select_autoescape(["html", "xml"]),
    )
    html = env.get_template("index.html").render(
        **build_template_context(portfolio, static_prefix="./static")
    )

    if target_dir.exists():
        shutil.rmtree(target_dir)
    target_dir.mkdir(parents=True, exist_ok=True)

    (target_dir / "index.html").write_text(html, encoding="utf-8")
    (target_dir / ".nojekyll").write_text("", encoding="utf-8")
    shutil.copytree(
        STATIC_DIR,
        target_dir / "static",
        ignore=shutil.ignore_patterns(".gitkeep"),
    )
    return target_dir


def main() -> None:
    output = build_static()
    print(f"Sitio estático generado correctamente en: {output}")


if __name__ == "__main__":
    main()
