"""Paquete principal de proyecto_portfolio."""

__version__ = "0.1.0"


def init_portfolio() -> str:
    """Inicializa el portfolio y devuelve el mensaje de estado."""
    message = "Portfolio initialized"
    print(message)
    return message


def main() -> None:
    """Punto de entrada CLI del proyecto."""
    init_portfolio()
