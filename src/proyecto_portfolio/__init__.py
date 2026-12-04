"""Paquete principal de proyecto_portfolio."""

import sys

__version__ = "0.1.0"


def init_portfolio() -> str:
    """Inicializa el portfolio y devuelve el mensaje de estado."""
    message = "Portfolio initialized"
    print(message)
    return message


def main(argv: list[str] | None = None) -> None:
    """Punto de entrada CLI ligero (validate, build, serve o init por defecto)."""
    args = argv if argv is not None else sys.argv[1:]
    command = args[0] if args else None

    if command == "build":
        from proyecto_portfolio.builder import main as build_main

        build_main()
    elif command == "serve":
        from proyecto_portfolio.app import run_server

        run_server()
    elif command == "validate":
        from proyecto_portfolio.loader import load_portfolio

        portfolio = load_portfolio()
        print(
            f"YAML válido: {portfolio.profile.name} "
            f"({len(portfolio.projects)} proyectos)."
        )
    else:
        init_portfolio()
