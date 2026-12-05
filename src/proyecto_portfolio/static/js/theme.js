/* Alternador de tema (oscuro negro/rojo por defecto, con opción clara) */

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const root = document.documentElement;

  function syncButton() {
    const isLight = root.classList.contains("light");
    toggleBtn.setAttribute("aria-pressed", String(!isLight));
    toggleBtn.textContent = isLight ? "Modo oscuro" : "Modo claro";
  }

  syncButton();

  toggleBtn.addEventListener("click", () => {
    const switchingToLight = !root.classList.contains("light");
    root.classList.toggle("light", switchingToLight);
    root.classList.toggle("dark", !switchingToLight);
    localStorage.setItem("portfolio-theme", switchingToLight ? "light" : "dark");
    syncButton();
  });
}

window.initThemeToggle = initThemeToggle;
