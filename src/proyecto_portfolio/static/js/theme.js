/* Alternador de tema: claro editorial por defecto, variante oscura editorial mate */

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    const isDark = root.classList.contains("dark");
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Modo claro" : "Modo oscuro";
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#131416" : "#F7F5F0");
    }
  }

  syncThemeUI();

  toggleBtn.addEventListener("click", () => {
    const switchingToDark = !root.classList.contains("dark");
    root.classList.toggle("dark", switchingToDark);
    root.classList.toggle("light", !switchingToDark);
    localStorage.setItem("portfolio-theme", switchingToDark ? "dark" : "light");
    syncThemeUI();
  });
}

window.initThemeToggle = initThemeToggle;
