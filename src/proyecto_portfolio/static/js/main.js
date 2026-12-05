/* Orquestador de interacciones globales: menú móvil fluido, scroll-spy, rail lateral y copiar email */

function initNavigation() {
  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navBackdrop = document.getElementById("nav-backdrop");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sectionRail = document.getElementById("section-rail");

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
      const nextOpen = !primaryNav.classList.contains("is-open");
      setMenuOpen(nextOpen);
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
  const railDots = [];

  // Rail vertical de navegación rápida en escritorio (estilo flagship Samsung/Apple)
  if (sectionRail && sections.length >= 3) {
    const labelMap = {
      "sobre-mi": "Sobre mí",
      proyectos: "AI-licia y Proyectos",
      stack: "Stack",
      trayectoria: "Perfil y Certificados",
      contacto: "Contacto",
    };

    const fragment = document.createDocumentFragment();
    sections.forEach((section, index) => {
      const id = section.id;
      const label = labelMap[id] || id;
      const dot = document.createElement("a");
      dot.href = `#${id}`;
      dot.className = `rail-dot${index === 0 ? " is-active" : ""}`;
      dot.dataset.section = id;
      dot.setAttribute("aria-label", `Ir a ${label}`);
      dot.innerHTML = `<span class="rail-dot-label">${label}</span><span class="rail-dot-pip" aria-hidden="true"></span>`;
      fragment.appendChild(dot);
      railDots.push(dot);
    });
    sectionRail.appendChild(fragment);
    sectionRail.hidden = false;
  }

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

    railDots.forEach((dot) => {
      const isCurrent = dot.dataset.section === activeId;
      dot.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-32% 0px -52% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Asegura detección precisa en extremo superior e inferior de la página
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 80) {
        setActiveSection(sections[0].id);
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );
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
