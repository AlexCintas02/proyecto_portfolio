/* Micro-interacciones sutiles: acordeón de certificaciones, progreso de lectura y volver arriba */

function initCertAccordions() {
  const certSplits = document.querySelectorAll("[data-cert-split]");
  certSplits.forEach((item) => {
    const btn = item.querySelector(".js-cert-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = !item.classList.contains("is-open");
      item.classList.toggle("is-open", next);
      btn.setAttribute("aria-expanded", String(next));
    });
  });
}

function initAnimations() {
  initCertAccordions();

  const progressBar = document.getElementById("scroll-progress");
  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("back-to-top");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 12);
    }

    if (backToTop) {
      const showTop = scrollY > 480;
      if (showTop) {
        backToTop.hidden = false;
        requestAnimationFrame(() => backToTop.classList.add("is-visible"));
      } else {
        backToTop.classList.remove("is-visible");
        window.setTimeout(() => {
          if (window.scrollY <= 480) backToTop.hidden = true;
        }, 200);
      }
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    });
  }

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", updateScrollUI, { passive: true });
}

window.initAnimations = initAnimations;
