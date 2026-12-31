/* Navegación responsive, scroll-spy determinista y botón copiar email */

function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");

  function setMenuOpen(open) {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", open);
    menuToggle.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    document.body.classList.toggle("nav-open", open);
    if (navBackdrop) {
      navBackdrop.classList.toggle("is-visible", open);
    }
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(!primaryNav.classList.contains("is-open"));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    if (navBackdrop) {
      navBackdrop.addEventListener("click", () => setMenuOpen(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 768 && primaryNav.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      },
      { passive: true }
    );
  }

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if (sections.length < 2) return;

  function setActiveSection(activeId) {
    navLinks.forEach((link) => {
      const isCurrent = link.dataset.section === activeId;
      link.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function syncActiveSection() {
    if (window.scrollY < 80) {
      setActiveSection(sections[0].id);
      return;
    }
    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom) {
      setActiveSection(sections[sections.length - 1].id);
      return;
    }

    const refY = window.innerHeight * 0.35;
    let current = sections[0].id;
    for (let i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= refY) {
        current = sections[i].id;
      } else {
        break;
      }
    }
    setActiveSection(current);
  }

  syncActiveSection();
  window.addEventListener("scroll", syncActiveSection, { passive: true });
  window.addEventListener("resize", syncActiveSection, { passive: true });
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (!copyBtn || !feedback) return;

  const originalLabel = copyBtn.textContent.trim();

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email || "";
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = `Correo copiado: ${email}`;
      copyBtn.classList.add("is-copied");
      copyBtn.textContent = "Copiado ✓";
      window.setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        copyBtn.textContent = originalLabel;
      }, 2200);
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
