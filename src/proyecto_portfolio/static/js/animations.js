/* Motor de animaciones vinculadas al scroll (estilo Apple/Samsung) y micro-interacciones */

function initAnimations() {
  const progressBar = document.getElementById("scroll-progress");
  const header = document.querySelector(".site-header");
  const scrollCue = document.getElementById("scroll-cue");
  const backToTop = document.getElementById("back-to-top");
  const ambientGlow = document.getElementById("ambient-glow");
  const heroSection = document.querySelector(".hero");
  const flagshipCard = document.querySelector(".flagship-card");
  const contactCard = document.querySelector(".contact-card");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const isReducedMotion = () => reducedMotionQuery.matches;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function updateStaticScrollUI(scrollY) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio})`;
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (scrollCue) {
      const cueOpacity = clamp(1 - scrollY / 140, 0, 1);
      scrollCue.style.opacity = String(cueOpacity);
      scrollCue.style.pointerEvents = cueOpacity < 0.08 ? "none" : "";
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
        }, 220);
      }
    }
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: isReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  // Modo accesible sin animaciones de desplazamiento
  if (isReducedMotion()) {
    updateStaticScrollUI(window.scrollY);
    window.addEventListener("scroll", () => updateStaticScrollUI(window.scrollY), {
      passive: true,
    });
    return;
  }

  document.documentElement.classList.add("js-motion");

  // 1. Revelado coreografiado por sección y tarjetas con IntersectionObserver
  const revealSelectors = [
    ".section-header",
    ".subsection-header",
    ".flagship-card",
    ".project-card",
    ".skill-card",
    ".ambition-card",
    "#certificaciones .card",
    "#formacion .card",
    "#experiencia .card",
    ".contact-card",
  ];

  const revealTargets = Array.from(
    document.querySelectorAll(revealSelectors.join(", "))
  );

  // Asignar índices de escalonamiento por contenedor padre
  const parentCounts = new WeakMap();
  revealTargets.forEach((el) => {
    const parent = el.parentElement || document.body;
    const index = parentCounts.get(parent) || 0;
    parentCounts.set(parent, index + 1);
    el.classList.add("reveal-item");
    el.style.setProperty("--stagger-i", String(Math.min(index, 6)));

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      el.classList.add("is-visible");
    }
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -44px 0px",
      }
    );

    revealTargets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // 2. Motor cinético continuo vinculado al scroll (lerp suave + 0% CPU en reposo)
  let smoothY = window.scrollY;
  let targetY = window.scrollY;
  let rafId = null;

  function applyScrollKinematics(currentY) {
    const vh = window.innerHeight || 800;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const pageProgress = clamp(currentY / docHeight, 0, 1);
    const isMobile = window.innerWidth <= 768;

    updateStaticScrollUI(currentY);

    // Resplandor ambiental rojo OLED que acompaña el recorrido
    if (ambientGlow) {
      const glowY = pageProgress * 22;
      const glowScale = 1 + Math.sin(pageProgress * Math.PI) * 0.12;
      ambientGlow.style.transform = `translate3d(0, ${glowY.toFixed(2)}vh, 0) scale(${glowScale.toFixed(3)})`;
    }

    // Profundidad paralaje en el Hero al deslizar hacia abajo
    if (heroSection) {
      const heroHeight = Math.max(heroSection.offsetHeight, vh * 0.7);
      const heroExit = clamp(currentY / (heroHeight * 0.88), 0, 1);
      heroSection.style.setProperty("--hero-exit", heroExit.toFixed(4));
      heroSection.style.setProperty(
        "--hero-shift",
        `${(-heroExit * (isMobile ? 16 : 36)).toFixed(2)}px`
      );
      heroSection.style.setProperty(
        "--hero-panel-shift",
        `${(-heroExit * (isMobile ? 8 : 16)).toFixed(2)}px`
      );
    }

    // Escaparate AI-licia: escala cinética, barrido de haz rojo y paralaje interno
    if (flagshipCard) {
      const rect = flagshipCard.getBoundingClientRect();
      const cardCenter = rect.top + rect.height * 0.5;
      const viewportCenter = vh * 0.52;
      const normalized = clamp((cardCenter - viewportCenter) / (vh * 0.85), -1, 1);
      const focus = clamp(1 - Math.abs(normalized), 0, 1);
      const stageScale = 1 - (1 - focus) * (isMobile ? 0.025 : 0.045);
      const infoShift = normalized * (isMobile ? 6 : 16);
      const demoShift = normalized * (isMobile ? -4 : -14);
      const beamProgress = ((1 - normalized) * 50).toFixed(2);

      flagshipCard.style.setProperty("--stage-scale", stageScale.toFixed(4));
      flagshipCard.style.setProperty("--stage-focus", focus.toFixed(4));
      flagshipCard.style.setProperty("--info-shift", `${infoShift.toFixed(2)}px`);
      flagshipCard.style.setProperty("--demo-shift", `${demoShift.toFixed(2)}px`);
      flagshipCard.style.setProperty("--beam-x", `${beamProgress}%`);
    }

    // Sutil empuje cinético en la tarjeta final de contacto
    if (contactCard) {
      const rect = contactCard.getBoundingClientRect();
      const progress = clamp((vh - rect.top) / (vh * 0.75), 0, 1);
      const scale = 0.96 + progress * 0.04;
      contactCard.style.setProperty("--contact-scale", scale.toFixed(4));
    }
  }

  function tick() {
    const delta = targetY - smoothY;
    if (Math.abs(delta) > 0.35) {
      smoothY += delta * 0.16;
      applyScrollKinematics(smoothY);
      rafId = requestAnimationFrame(tick);
    } else {
      smoothY = targetY;
      applyScrollKinematics(smoothY);
      rafId = null;
    }
  }

  function requestTick() {
    targetY = window.scrollY;
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  applyScrollKinematics(window.scrollY);
  window.addEventListener("scroll", requestTick, { passive: true });
  window.addEventListener("resize", () => applyScrollKinematics(window.scrollY), {
    passive: true,
  });

  // 3. Foco radial rojo interactivo bajo el cursor (solo escritorio con puntero preciso)
  if (finePointerQuery.matches) {
    const spotlightCards = document.querySelectorAll(
      ".flagship-card, .project-card, .skill-card, .ambition-card, .hero-panel, .contact-card"
    );

    spotlightCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });
  }
}

window.initAnimations = initAnimations;
