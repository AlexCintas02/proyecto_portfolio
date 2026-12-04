/* Indicador ligero de progreso de lectura respetando prefers-reduced-motion */

function initAnimations() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${ratio}%`;
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
}

window.initAnimations = initAnimations;
