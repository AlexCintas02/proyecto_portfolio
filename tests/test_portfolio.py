"""Tests de validación de datos, escaparate dual y exportación estática."""

import tempfile
import unittest
from pathlib import Path

from proyecto_portfolio.app import STATIC_DIR, build_template_context
from proyecto_portfolio.builder import build_static
from proyecto_portfolio.loader import load_portfolio


class PortfolioPhase1Tests(unittest.TestCase):
    def setUp(self) -> None:
        self.portfolio = load_portfolio()

    def test_dual_flagship_projects_loaded(self) -> None:
        flagship_ids = [p.id for p in self.portfolio.flagship_projects]
        self.assertEqual(flagship_ids, ["ai-licia", "project-concord"])

        secondary_ids = [p.id for p in self.portfolio.secondary_projects]
        self.assertNotIn("ai-licia", secondary_ids)
        self.assertNotIn("project-concord", secondary_ids)
        self.assertIn("tfg-agentes-llm", secondary_ids)

    def test_project_concord_urls_and_demos(self) -> None:
        concord = next(p for p in self.portfolio.flagship_projects if p.id == "project-concord")
        self.assertEqual(str(concord.demo_url), "https://project-concord-umber.vercel.app/")
        self.assertIsNone(concord.repo_url)
        self.assertEqual(len(concord.demos), 3)
        for demo in concord.demos:
            self.assertIsNotNone(demo.src)
            rel = demo.src.removeprefix("static/")
            asset_file = STATIC_DIR / rel
            self.assertTrue(asset_file.is_file(), f"Falta archivo de demo: {asset_file}")
            # Asegura peso razonable (< 1.5 MB por clip optimizado)
            self.assertLess(asset_file.stat().st_size, 1_500_000)

    def test_cv_asset_exists_and_configured(self) -> None:
        self.assertEqual(self.portfolio.profile.cv_url, "static/assets/Alejandro_cv.pdf")
        cv_file = STATIC_DIR / "assets" / "Alejandro_cv.pdf"
        self.assertTrue(cv_file.is_file())

    def test_all_local_media_references_exist(self) -> None:
        for project in self.portfolio.projects:
            for demo in project.demos:
                if demo.src and not demo.src.startswith("http"):
                    target = STATIC_DIR / demo.src.removeprefix("static/")
                    self.assertTrue(target.is_file(), f"Recurso inexistente: {target}")

    def test_build_static_renders_dual_showcase_and_excludes_unused_assets(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out = build_static(output_dir=Path(tmp))
            html = (out / "index.html").read_text(encoding="utf-8")

            self.assertIn('id="ai-licia"', html)
            self.assertIn('id="project-concord"', html)
            self.assertIn("https://project-concord-umber.vercel.app", html)
            self.assertNotIn("projectconcord.com", html)
            self.assertIn("Descargar CV", html)
            self.assertIn("./static/assets/Alejandro_cv.pdf", html)
            self.assertIn("./static/assets/concord_atlas.mp4", html)
            self.assertIn("./static/assets/concord_calculadora.mp4", html)
            self.assertIn("./static/assets/concord_pasaporte.mp4", html)

            exported_assets = {p.name for p in (out / "static" / "assets").iterdir()}
            self.assertEqual(
                exported_assets,
                {
                    "Alejandro_cv.pdf",
                    "Video1.mp4",
                    "Video2.mp4",
                    "concord_atlas.mp4",
                    "concord_calculadora.mp4",
                    "concord_pasaporte.mp4",
                },
            )

    def test_template_context_handles_optional_repo_url(self) -> None:
        ctx = build_template_context(self.portfolio)
        by_id = {item["id"]: item for item in ctx["projects_json"]}
        self.assertIsNone(by_id["project-concord"]["repo_url"])
        self.assertEqual(by_id["ai-licia"]["repo_url"], "https://github.com/alexcintas02/ai-licia")

    def test_editorial_redesign_has_no_ai_slop_and_clean_video_attributes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out = build_static(output_dir=Path(tmp))
            html = (out / "index.html").read_text(encoding="utf-8")

            self.assertIn('<html lang="es" class="light">', html)
            for forbidden in (
                "bg-hex-pattern",
                "bg-canvas",
                "ambient-glow",
                "flip-card",
                "// 01",
                "// 02",
                "// 03",
                "// 04",
                "// 05",
            ):
                self.assertNotIn(forbidden, html)

            self.assertIn("autoplay", html)
            self.assertIn("loop", html)
            self.assertIn("muted", html)
            self.assertIn("playsinline", html)
            self.assertIn("controls", html)
            self.assertIn("Visitar web en vivo", html)

    def test_scrollytelling_chapters_and_continuous_stops_present(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out = build_static(output_dir=Path(tmp))
            html = (out / "index.html").read_text(encoding="utf-8")
            css = (out / "static" / "css" / "styles.css").read_text(encoding="utf-8")

            self.assertIn('id="bg-flow-canvas"', html)
            self.assertNotIn('id="mesh-slot-1"', html)
            self.assertNotIn('id="scene-arch"', html)
            self.assertIn('class="scene-grain"', html)
            for stop in (
                'data-stop="hero"',
                'data-stop="ai-licia"',
                'data-stop="project-concord"',
                'data-stop="investigacion"',
                'data-stop="stack"',
                'data-stop="trayectoria"',
                'data-stop="contacto"',
            ):
                self.assertIn(stop, html)

            self.assertIn("hero-sticky", html)
            self.assertIn("Desliza para explorar", html)
            self.assertIn("01 · ORQUESTACIÓN LOCAL", html)
            self.assertIn("02 · PRODUCTO DIGITAL", html)
            self.assertIn("chapter-sticky", html)
            self.assertIn("data-scrub-header", html)
            self.assertIn("contact-title", html)
            self.assertIn("#faf9f7", css)
            self.assertIn("#090c12", css)
            self.assertIn("backdrop-filter: blur(12px)", css)
            self.assertIn("feTurbulence", css)
            self.assertIn("position: sticky", css)
            self.assertIn("overflow-x: clip", css)


if __name__ == "__main__":
    unittest.main()
