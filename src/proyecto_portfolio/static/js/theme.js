/* Alternador de tema: claro editorial por defecto, variante oscura editorial mate */

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const root = document.documentElement;
  let switchTimer = null;

  function syncThemeUI() {
    const isDark = root.classList.contains("dark");
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Modo claro" : "Modo oscuro";
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#090C12" : "#FAF9F7");
    }
    if (typeof window.refreshScrollPalette === "function") {
      window.refreshScrollPalette();
    }
  }

  syncThemeUI();

  toggleBtn.addEventListener("click", () => {
    root.classList.add("is-theme-switching");
    if (switchTimer !== null) window.clearTimeout(switchTimer);

    const switchingToDark = !root.classList.contains("dark");
    root.classList.toggle("dark", switchingToDark);
    root.classList.toggle("light", !switchingToDark);
    localStorage.setItem("portfolio-theme", switchingToDark ? "dark" : "light");
    syncThemeUI();

    switchTimer = window.setTimeout(() => {
      root.classList.remove("is-theme-switching");
      switchTimer = null;
    }, 300);
  });
}

window.initThemeToggle = initThemeToggle;
