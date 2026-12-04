/* Orquestador de interacciones globales: menú móvil, scroll-spy y copiar email */

function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  if (!("IntersectionObserver" in window) || sections.length < 2) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link) => {
          const isCurrent = link.dataset.section === activeId;
          link.classList.toggle("is-active", isCurrent);
          if (isCurrent) {
            link.setAttribute("aria-current", "page");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (!copyBtn || !feedback) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = `Correo copiado: ${email}`;
    } catch {
      feedback.textContent = `No se pudo copiar automáticamente. Correo: ${email}`;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.initThemeToggle === "function") window.initThemeToggle();
  if (typeof window.initProjects === "function") window.initProjects();
  if (typeof window.initAnimations === "function") window.initAnimations();
  initNavigation();
  initCopyEmail();
});
