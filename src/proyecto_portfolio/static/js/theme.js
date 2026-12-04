/* Alternador de tema claro / oscuro con persistencia en localStorage */

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const root = document.documentElement;

  function syncButton() {
    const isDark = root.classList.contains("dark");
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Claro" : "Oscuro";
  }

  syncButton();

  toggleBtn.addEventListener("click", () => {
    const isDark = root.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    syncButton();
  });
}

window.initThemeToggle = initThemeToggle;
