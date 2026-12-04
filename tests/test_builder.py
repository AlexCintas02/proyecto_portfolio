"""Tests del generador estático (SSG) para despliegue gratuito."""

from pathlib import Path

from proyecto_portfolio.builder import build_static


def test_build_static_generates_deployable_site(tmp_path: Path) -> None:
    """Comprueba que dist/ contiene HTML, subrutas, .nojekyll y activos relativos."""
    output_dir = tmp_path / "dist"
    built_path = build_static(output_dir=output_dir)

    assert built_path == output_dir
    index_file = output_dir / "index.html"
    projects_file = output_dir / "proyectos" / "index.html"
    about_file = output_dir / "sobre-mi" / "index.html"

    assert index_file.is_file()
    assert projects_file.is_file()
    assert about_file.is_file()
    assert (output_dir / ".nojekyll").is_file()

    assert (output_dir / "static" / "css" / "styles.css").is_file()
    assert (output_dir / "static" / "js" / "main.js").is_file()
    assert (output_dir / "static" / "js" / "projects.js").is_file()
    assert (output_dir / "static" / "js" / "theme.js").is_file()
    assert (output_dir / "static" / "js" / "animations.js").is_file()

    index_html = index_file.read_text(encoding="utf-8")
    assert './static/css/styles.css' in index_html
    assert 'href="/static/' not in index_html

    projects_html = projects_file.read_text(encoding="utf-8")
    assert '../static/css/styles.css' in projects_html
    assert 'id="proyectos"' in projects_html

    about_html = about_file.read_text(encoding="utf-8")
    assert '../static/css/styles.css' in about_html
    assert 'id="sobre-mi"' in about_html
