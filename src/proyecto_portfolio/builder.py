"""Exportador estático (SSG) para generar el sitio desplegable en dist/."""

import shutil
from pathlib import Path

from jinja2 import Environment, FileSystemLoader, select_autoescape

from proyecto_portfolio.app import STATIC_DIR, TEMPLATES_DIR, build_template_context
from proyecto_portfolio.loader import DEFAULT_OUTPUT_DIR, load_portfolio
from proyecto_portfolio.models import PortfolioData


def _referenced_asset_names(portfolio: PortfolioData) -> set[str]:
    """Recopila los nombres de archivo en static/assets/ referenciados por el portfolio."""
    candidates: list[str | None] = [
        portfolio.profile.cv_url,
        portfolio.profile.og_image,
    ]
    for project in portfolio.projects:
        for demo in project.demos:
            candidates.extend([demo.src, demo.poster])

    asset_names: set[str] = set()
    for raw in candidates:
        if not raw or raw.startswith("http"):
            continue
        normalized = raw.removeprefix("./").removeprefix("/").removeprefix("static/")
        if normalized.startswith("assets/"):
            asset_names.add(Path(normalized).name)
    return asset_names


def build_static(
    output_dir: Path | str | None = None,
    data_path: Path | str | None = None,
) -> Path:
    """Compila el portfolio en HTML/CSS/JS estáticos listos para GitHub Pages."""
    target_dir = Path(output_dir) if output_dir is not None else DEFAULT_OUTPUT_DIR
    portfolio = load_portfolio(data_path)
    referenced_assets = _referenced_asset_names(portfolio)
    assets_dir = (STATIC_DIR / "assets").resolve()

    def ignore_static(directory: str, entries: list[str]) -> set[str]:
        ignored = {name for name in entries if name == ".gitkeep"}
        if Path(directory).resolve() == assets_dir:
            for name in entries:
                if name not in referenced_assets:
                    ignored.add(name)
        return ignored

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
        ignore=ignore_static,
    )
    return target_dir


def main() -> None:
    output = build_static()
    print(f"Sitio estático generado correctamente en: {output}")


if __name__ == "__main__":
    main()
