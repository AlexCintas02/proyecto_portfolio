/* Motor creativo de fondo panal+binario, tarjetas 3D giratorias, paneles divisibles y scroll cinético */

function initBackgroundCanvas(isReducedMotion, finePointer) {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let hexRadius = 38;
  let rafId = null;

  const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
  const binaryTokens = [];
  const ambientPulses = [];
  const glyphs = ["0", "1", "01", "10", "11", "00"];

  function seedParticles() {
    binaryTokens.length = 0;
    const count = width < 640 ? 18 : 34;
    for (let i = 0; i < count; i += 1) {
      binaryTokens.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(0.14 + Math.random() * 0.28),
        vx: (Math.random() - 0.5) * 0.08,
        text: glyphs[i % glyphs.length],
        phase: Math.random() * Math.PI * 2,
        baseAlpha: 0.06 + Math.random() * 0.1,
      });
    }

    ambientPulses.length = 0;
    const pulseCount = width < 640 ? 3 : 5;
    for (let i = 0; i < pulseCount; i += 1) {
      ambientPulses.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.25,
        radius: width < 640 ? 130 : 185,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    hexRadius = width < 640 ? 30 : 40;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }

  function drawHexagon(cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      const hx = cx + r * Math.cos(angle);
      const hy = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
  }

  function renderFrame(timeMs) {
    const t = timeMs * 0.001;
    const isLight = document.documentElement.classList.contains("light");
    const scrollOffset = (window.scrollY * 0.16) % (hexRadius * 3);

    ctx.clearRect(0, 0, width, height);

    if (pointer.active) {
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;
    }

    // Actualizar pulsos ambientales suaves (activos también en móvil)
    ambientPulses.forEach((pulse) => {
      if (!isReducedMotion()) {
        pulse.x += pulse.vx;
        pulse.y += pulse.vy;
        if (pulse.x < -120) pulse.x = width + 120;
        if (pulse.x > width + 120) pulse.x = -120;
        if (pulse.y < -120) pulse.y = height + 120;
        if (pulse.y > height + 120) pulse.y = -120;
      }
    });

    // Celdas hexagonales iluminadas dinámicamente cerca del cursor o pulsos
    const hexW = Math.sqrt(3) * hexRadius;
    const rowStep = hexRadius * 1.5;
    const cols = Math.ceil(width / hexW) + 2;
    const rows = Math.ceil(height / rowStep) + 4;
    const cursorRange = 210;

    for (let row = -2; row < rows; row += 1) {
      const cy = row * rowStep - scrollOffset;
      const rowOffsetX = (Math.abs(row) % 2 === 1) ? hexW * 0.5 : 0;

      for (let col = -1; col < cols; col += 1) {
        const cx = col * hexW + rowOffsetX;

        let energy = 0;

        if (pointer.active) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorRange * cursorRange) {
            const dist = Math.sqrt(distSq);
            energy = Math.max(energy, (1 - dist / cursorRange) * 0.95);
          }
        }

        for (let p = 0; p < ambientPulses.length; p += 1) {
          const pulse = ambientPulses[p];
          const dx = cx - pulse.x;
          const dy = cy - pulse.y;
          const maxR = pulse.radius;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxR * maxR) {
            const dist = Math.sqrt(distSq);
            const breathe = 0.45 + 0.55 * Math.sin(t * 0.9 + pulse.phase);
            energy = Math.max(energy, (1 - dist / maxR) * 0.42 * breathe);
          }
        }

        if (energy > 0.05) {
          drawHexagon(cx, cy, hexRadius - 1.5);
          const strokeAlpha = isLight ? energy * 0.24 : energy * 0.42;
          const fillAlpha = isLight ? energy * 0.045 : energy * 0.095;
          ctx.fillStyle = `rgba(229, 9, 20, ${fillAlpha.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(229, 9, 20, ${strokeAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    // Glifos binarios sutiles flotando sobre la malla
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let i = 0; i < binaryTokens.length; i += 1) {
      const token = binaryTokens[i];
      if (!isReducedMotion()) {
        token.y += token.vy;
        token.x += token.vx;
        if (token.y < -16) {
          token.y = height + 16;
          token.x = Math.random() * width;
        }
        if (token.x < -20) token.x = width + 20;
        if (token.x > width + 20) token.x = -20;
      }

      const twinkle = 0.55 + 0.45 * Math.sin(t * 1.4 + token.phase);
      let boost = 0;
      if (pointer.active) {
        const dx = token.x - pointer.x;
        const dy = token.y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < 180) boost = (1 - d / 180) * 0.45;
      }

      const alpha = Math.min(0.65, token.baseAlpha * twinkle + boost);
      if (boost > 0.08) {
        ctx.fillStyle = `rgba(255, 58, 68, ${alpha.toFixed(3)})`;
      } else if (isLight) {
        ctx.fillStyle = `rgba(24, 24, 27, ${(alpha * 0.75).toFixed(3)})`;
      } else {
        ctx.fillStyle = `rgba(228, 228, 231, ${alpha.toFixed(3)})`;
      }
      ctx.fillText(token.text, token.x, token.y);
    }

    if (!isReducedMotion() && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  if (finePointer) {
    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.tx = event.clientX;
        pointer.ty = event.clientY;
        if (!pointer.active) {
          pointer.x = event.clientX;
          pointer.y = event.clientY;
          pointer.active = true;
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !isReducedMotion() && rafId === null) {
      rafId = requestAnimationFrame(renderFrame);
    }
  });

  if (isReducedMotion()) {
    renderFrame(0);
  } else {
    rafId = requestAnimationFrame(renderFrame);
  }
}

function decodeKicker(el) {
  if (!el || el.dataset.decoded === "1") return;
  const target = el.textContent || "";
  if (target.length < 4) return;
  el.dataset.decoded = "1";

  const charset = "01/#_";
  const duration = 380;
  const start = performance.now();

  function step(now) {
    const progress = Math.min(1, (now - start) / duration);
    const revealedCount = Math.floor(progress * target.length);
    let output = "";

    for (let i = 0; i < target.length; i += 1) {
      const ch = target[i];
      if (i < revealedCount || ch === " " || ch === "·" || ch === "/") {
        output += ch;
      } else {
        output += charset[(i + Math.floor(now / 36)) % charset.length];
      }
    }

    el.textContent = output;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

function initInteractiveBoards() {
  // 1. Tarjetas giratorias 3D (Hero panel y fichas de proyectos secundarios)
  const flipCards = document.querySelectorAll(".flip-card");

  function setFlipped(card, flipped) {
    card.classList.toggle("is-flipped", flipped);
    if (flipped) {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    }

    const frontFace = card.querySelector(".flip-face--front");
    const backFace = card.querySelector(".flip-face--back");
    if (frontFace) frontFace.setAttribute("aria-hidden", String(flipped));
    if (backFace) backFace.setAttribute("aria-hidden", String(!flipped));

    const triggers = card.querySelectorAll(".js-flip-trigger");
    triggers.forEach((btn) => {
      btn.setAttribute("aria-expanded", String(flipped));
    });
  }

  flipCards.forEach((card) => {
    const triggers = card.querySelectorAll(".js-flip-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        setFlipped(card, !card.classList.contains("is-flipped"));
      });
    });

    // En fichas de proyecto, pulsar la superficie libre también gira la tarjeta
    if (card.classList.contains("project-card")) {
      card.addEventListener("click", (event) => {
        if (event.target.closest("a, button")) return;
        setFlipped(card, !card.classList.contains("is-flipped"));
      });
    }
  });

  // 2. Tableros divisibles del Stack Tecnológico (desglose en mosaico)
  const splitCards = document.querySelectorAll("[data-split-card]");
  splitCards.forEach((card) => {
    const toggleBtn = card.querySelector(".js-split-toggle");

    function toggleSplit() {
      const next = !card.classList.contains("is-expanded");
      card.classList.toggle("is-expanded", next);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", String(next));
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleSplit();
      });
    }

    card.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) return;
      toggleSplit();
    });
  });

  // 3. Certificaciones divisibles / desplegables con transición fluida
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

  // 4. Tarjetas de ambiciones con foco táctil interactivo
  const ambitionCards = document.querySelectorAll(".ambition-card");
  ambitionCards.forEach((card) => {
    card.addEventListener("click", () => {
      card.classList.toggle("is-focused");
    });
  });
}

function initAnimations() {
  const progressBar = document.getElementById("scroll-progress");
  const header = document.querySelector(".site-header");
  const scrollCue = document.getElementById("scroll-cue");
  const backToTop = document.getElementById("back-to-top");
  const ambientGlow = document.getElementById("ambient-glow");
  const hexPattern = document.querySelector(".bg-hex-pattern");
  const heroSection = document.querySelector(".hero");
  const flagshipCard = document.querySelector(".flagship-card");
  const contactCard = document.querySelector(".contact-card");

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const isReducedMotion = () => reducedMotionQuery.matches;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  // Inicializar tableros interactivos (siempre activos, incluso en reduced-motion)
  initInteractiveBoards();
  initBackgroundCanvas(isReducedMotion, finePointerQuery.matches);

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

  if (isReducedMotion()) {
    updateStaticScrollUI(window.scrollY);
    window.addEventListener("scroll", () => updateStaticScrollUI(window.scrollY), {
      passive: true,
    });
    return;
  }

  document.documentElement.classList.add("js-motion");

  // 1. Revelados variados por sección (no solo subir desde abajo)
  const revealTargets = [];

  function registerReveal(elements, variantResolver) {
    Array.from(elements).forEach((el, index) => {
      const variant =
        typeof variantResolver === "function"
          ? variantResolver(el, index)
          : variantResolver;
      el.classList.add("reveal-item");
      el.dataset.reveal = variant;
      el.style.setProperty("--stagger-i", String(Math.min(index, 6)));

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add("is-visible");
      }
      revealTargets.push(el);
    });
  }

  registerReveal(document.querySelectorAll(".section-header"), "mask");
  registerReveal(document.querySelectorAll(".subsection-header"), "slide-left");
  registerReveal(document.querySelectorAll(".flagship-card"), "aperture");
  registerReveal(document.querySelectorAll(".project-card"), "tilt-fan");
  registerReveal(document.querySelectorAll(".skill-card"), (_el, i) =>
    i % 2 === 0 ? "slide-left" : "slide-right"
  );
  registerReveal(document.querySelectorAll(".ambition-card"), "curtain");
  registerReveal(
    document.querySelectorAll("#certificaciones .two-col-grid > .card"),
    (_el, i) => (i % 2 === 0 ? "slide-left" : "slide-right")
  );
  registerReveal(
    document.querySelectorAll("#formacion .card, #experiencia .card"),
    "zoom-depth"
  );
  registerReveal(document.querySelectorAll(".contact-card"), "aperture");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          const kicker = entry.target.querySelector(".section-kicker");
          if (kicker) decodeKicker(kicker);
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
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

  // Decodificar el kicker del hero en la entrada inicial
  const heroKicker = document.querySelector(".hero .section-kicker");
  if (heroKicker) {
    window.setTimeout(() => decodeKicker(heroKicker), 140);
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

    if (ambientGlow) {
      const glowY = pageProgress * 22;
      const glowScale = 1 + Math.sin(pageProgress * Math.PI) * 0.14;
      ambientGlow.style.transform = `translate3d(0, ${glowY.toFixed(2)}vh, 0) scale(${glowScale.toFixed(3)})`;
    }

    if (hexPattern) {
      const patternShift = -(currentY * 0.08) % 96;
      hexPattern.style.transform = `translate3d(0, ${patternShift.toFixed(2)}px, 0)`;
    }

    if (heroSection) {
      const heroHeight = Math.max(heroSection.offsetHeight, vh * 0.7);
      const heroExit = clamp(currentY / (heroHeight * 0.88), 0, 1);
      heroSection.style.setProperty("--hero-exit", heroExit.toFixed(4));
      heroSection.style.setProperty(
        "--hero-shift",
        `${(-heroExit * (isMobile ? 14 : 34)).toFixed(2)}px`
      );
      heroSection.style.setProperty(
        "--hero-panel-shift",
        `${(-heroExit * (isMobile ? 6 : 16)).toFixed(2)}px`
      );
    }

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

  // 3. Foco OLED, micro-inclinación 3D y botones magnéticos (solo escritorio)
  if (finePointerQuery.matches) {
    const spotlightTargets = document.querySelectorAll(
      ".flagship-card, .project-card .flip-face, .skill-card, .ambition-card, .hero-panel-face, .contact-card"
    );

    spotlightTargets.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mx", `${x.toFixed(1)}%`);
        card.style.setProperty("--my", `${y.toFixed(1)}%`);
      });
    });

    const tiltCards = document.querySelectorAll(".project-card, .skill-card, .ambition-card");
    tiltCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        if (card.classList.contains("is-flipped")) return;
        const rect = card.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-y", `${(nx * 6).toFixed(2)}deg`);
        card.style.setProperty("--tilt-x", `${(-ny * 5).toFixed(2)}deg`);
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });

    const magneticButtons = document.querySelectorAll(".btn-primary");
    magneticButtons.forEach((btn) => {
      btn.addEventListener("pointermove", (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
        const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
        btn.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      });
    });
  }
}

window.initAnimations = initAnimations;
