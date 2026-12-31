/* Motor visual y scrollytelling continuo 60fps:
 * - Campo interactivo de cintas de flujo / curvas topográficas en Canvas 2D HiDPI
 *   con bandas de volumen translúcidas, física elástica de ratón e interpolación
 *   RGB + morfología continua ligada al scroll
 * - Hero sticky progresivo, capítulos AI-licia / Project Concord, cabeceras scrubbed y revelados seguros
 */

const FLOW_CHAPTERS = {
  // Hero: curvas amplias, elegantes y en diagonal ascendente
  hero: {
    light: {
      primary: [29, 78, 216], // #1D4ED8 cobalto editorial
      secondary: [79, 70, 229], // #4F46E5 índigo suave
      accent: [217, 119, 6], // #D97706 piedra/ámbar sutil (solo 2 curvas secundarias)
    },
    dark: {
      primary: [59, 130, 246], // #3B82F6 zafiro luminoso
      secondary: [96, 165, 250], // #60A5FA azul hielo
      accent: [245, 158, 11], // #F59E0B destello ámbar tenue
    },
    geom: {
      tilt: -0.34,
      spread: 0.44,
      fan: 0.26,
      centerY: 0.52,
      amp1: 58,
      freq1: 0.92,
      amp2: 20,
      freq2: 1.85,
      amp3: 9,
      freq3: 3.1,
      phaseSpread: 1.55,
      speed: 1.0,
      accentScale: 0.84,
      thirdAccentMix: 0.0,
    },
  },

  // AI-licia: mayor tensión y precisión técnica (frecuencia más compacta y paralela)
  "ai-licia": {
    light: {
      primary: [30, 64, 175], // #1E40AF zafiro profundo
      secondary: [2, 132, 199], // #0284C7 cian técnico
      accent: [71, 85, 105], // #475569 gris pizarra
    },
    dark: {
      primary: [37, 99, 235], // #2563EB azul eléctrico refinado
      secondary: [56, 189, 248], // #38BDF8 cian glacial
      accent: [148, 163, 184], // #94A3B8 pizarra luminosa
    },
    geom: {
      tilt: -0.09,
      spread: 0.34,
      fan: -0.05,
      centerY: 0.5,
      amp1: 28,
      freq1: 1.82,
      amp2: 13,
      freq2: 3.15,
      amp3: 5,
      freq3: 4.9,
      phaseSpread: 0.62,
      speed: 1.18,
      accentScale: 0.96,
      thirdAccentMix: 0.5,
    },
  },

  // Project Concord: ondas abiertas y sinuosas evocando curvas de nivel cartográficas y horizonte
  "project-concord": {
    light: {
      primary: [3, 105, 161], // #0369A1 azul mediterráneo
      secondary: [37, 99, 235], // #2563EB cobalto claro
      accent: [234, 88, 12], // #EA580C terracota/arena cálido a baja opacidad (2-3 curvas)
    },
    dark: {
      primary: [14, 165, 233], // #0EA5E9 celeste profundo
      secondary: [99, 102, 241], // #6366F1 índigo luminoso
      accent: [251, 146, 60], // #FB923C cobre suave
    },
    geom: {
      tilt: 0.15,
      spread: 0.48,
      fan: 0.34,
      centerY: 0.53,
      amp1: 72,
      freq1: 0.76,
      amp2: 29,
      freq2: 1.62,
      amp3: 11,
      freq3: 2.75,
      phaseSpread: 2.35,
      speed: 0.88,
      accentScale: 0.76,
      thirdAccentMix: 0.85,
    },
  },

  // Investigación, Stack, Trayectoria y Contacto: retorno sereno a cobalto editorial + grafito suave
  investigacion: {
    light: {
      primary: [29, 78, 216], // #1D4ED8
      secondary: [59, 94, 158],
      accent: [71, 85, 105], // #475569
    },
    dark: {
      primary: [59, 130, 246], // #3B82F6
      secondary: [96, 165, 250],
      accent: [148, 163, 184], // #94A3B8
    },
    geom: {
      tilt: 0.04,
      spread: 0.41,
      fan: 0.15,
      centerY: 0.51,
      amp1: 48,
      freq1: 1.12,
      amp2: 18,
      freq2: 2.15,
      amp3: 7,
      freq3: 3.4,
      phaseSpread: 1.4,
      speed: 0.92,
      accentScale: 0.9,
      thirdAccentMix: 0.55,
    },
  },

  stack: {
    light: {
      primary: [30, 64, 175], // #1E40AF
      secondary: [71, 85, 105], // #475569
      accent: [100, 116, 139], // #64748B
    },
    dark: {
      primary: [37, 99, 235], // #2563EB
      secondary: [96, 165, 250],
      accent: [148, 163, 184],
    },
    geom: {
      tilt: -0.06,
      spread: 0.38,
      fan: 0.08,
      centerY: 0.5,
      amp1: 40,
      freq1: 1.24,
      amp2: 15,
      freq2: 2.35,
      amp3: 6,
      freq3: 3.6,
      phaseSpread: 1.12,
      speed: 0.9,
      accentScale: 0.92,
      thirdAccentMix: 0.5,
    },
  },

  trayectoria: {
    light: {
      primary: [29, 78, 216], // #1D4ED8
      secondary: [71, 85, 105], // #475569
      accent: [100, 116, 139], // #64748B
    },
    dark: {
      primary: [59, 130, 246],
      secondary: [96, 165, 250],
      accent: [148, 163, 184],
    },
    geom: {
      tilt: -0.14,
      spread: 0.4,
      fan: 0.16,
      centerY: 0.5,
      amp1: 44,
      freq1: 0.96,
      amp2: 16,
      freq2: 1.95,
      amp3: 7,
      freq3: 3.1,
      phaseSpread: 1.28,
      speed: 0.86,
      accentScale: 0.92,
      thirdAccentMix: 0.45,
    },
  },

  contacto: {
    light: {
      primary: [29, 78, 216], // #1D4ED8
      secondary: [51, 65, 85], // #334155 grafito editorial
      accent: [100, 116, 139], // #64748B grafito suave
    },
    dark: {
      primary: [59, 130, 246], // #3B82F6
      secondary: [96, 165, 250], // #60A5FA
      accent: [148, 163, 184], // #94A3B8
    },
    geom: {
      tilt: -0.2,
      spread: 0.43,
      fan: 0.22,
      centerY: 0.51,
      amp1: 48,
      freq1: 0.86,
      amp2: 18,
      freq2: 1.75,
      amp3: 7,
      freq3: 2.9,
      phaseSpread: 1.42,
      speed: 0.82,
      accentScale: 0.92,
      thirdAccentMix: 0.45,
    },
  },
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function lerp(start, end, t) {
  return start + (end - start) * t;
}

function smoothstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
}

function easeOutCubic(t) {
  const inv = 1 - clamp(t, 0, 1);
  return 1 - inv * inv * inv;
}

function easeInOutQuad(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function lerpRgb(a, b, t) {
  return [
    Math.round(lerp(a[0], b[0], t)),
    Math.round(lerp(a[1], b[1], t)),
    Math.round(lerp(a[2], b[2], t)),
  ];
}

function rgbaStr(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${clamp(alpha, 0, 1).toFixed(3)})`;
}

function buildCurveSpecs(count) {
  const isMobile = count <= 12;
  const protagonistSet = isMobile ? new Set([2, 5, 8, 10]) : new Set([3, 8, 13, 18]);
  const accentSet = isMobile ? new Set([3, 9]) : new Set([5, 16]);
  const thirdAccentIdx = isMobile ? 6 : 11;

  const specs = [];
  for (let i = 0; i < count; i += 1) {
    const u = count > 1 ? i / (count - 1) : 0.5;
    const archBell = Math.sin(u * Math.PI);

    let role = "support";
    let lineWidth = 0.92 + archBell * 0.38;
    let alphaLight = 0.165 + archBell * 0.105;
    let alphaDark = 0.205 + archBell * 0.135;
    let colorMix = u;

    if (protagonistSet.has(i)) {
      role = "protagonist";
      const rank = isMobile
        ? [2, 5, 8, 10].indexOf(i)
        : [3, 8, 13, 18].indexOf(i);
      lineWidth = [1.62, 1.8, 1.74, 1.58][rank] || 1.7;
      alphaLight = [0.34, 0.38, 0.36, 0.33][rank] || 0.36;
      alphaDark = [0.42, 0.46, 0.44, 0.41][rank] || 0.44;
      colorMix = rank % 2 === 0 ? 0.12 : 0.88;
    } else if (accentSet.has(i)) {
      role = "accent";
      lineWidth = i < count * 0.5 ? 1.18 : 1.12;
      alphaLight = 0.27;
      alphaDark = 0.33;
      colorMix = 1;
    } else if (i === thirdAccentIdx) {
      role = "third-accent";
      lineWidth = 1.06;
      alphaLight = 0.22;
      alphaDark = 0.28;
      colorMix = 0.65;
    }

    specs.push({
      index: i,
      u,
      s: (u - 0.5) * 2,
      role,
      lineWidth,
      alphaLight,
      alphaDark,
      colorMix,
      driftPhase: i * 0.63,
    });
  }
  return specs;
}

function getRibbonPairs(count) {
  if (count <= 12) {
    return [
      { top: 0, bottom: 2, from: "primary", to: "secondary", lPeak: 0.115, lMid: 0.072, dPeak: 0.15, dMid: 0.102 },
      { top: 3, bottom: 5, from: "secondary", to: "primary", lPeak: 0.135, lMid: 0.08, dPeak: 0.175, dMid: 0.115 },
      { top: 6, bottom: 8, from: "primary", to: "accent", lPeak: 0.105, lMid: 0.07, dPeak: 0.135, dMid: 0.1 },
      { top: 9, bottom: 11, from: "secondary", to: "primary", lPeak: 0.125, lMid: 0.075, dPeak: 0.16, dMid: 0.108 },
    ];
  }
  return [
    { top: 2, bottom: 5, from: "primary", to: "secondary", lPeak: 0.118, lMid: 0.072, dPeak: 0.152, dMid: 0.102 },
    { top: 7, bottom: 10, from: "secondary", to: "primary", lPeak: 0.138, lMid: 0.082, dPeak: 0.178, dMid: 0.118 },
    { top: 12, bottom: 15, from: "primary", to: "accent", lPeak: 0.104, lMid: 0.07, dPeak: 0.136, dMid: 0.1 },
    { top: 17, bottom: 20, from: "secondary", to: "primary", lPeak: 0.126, lMid: 0.076, dPeak: 0.162, dMid: 0.108 },
  ];
}

function createFlowField({ canvas, stopNodes, reducedMotionQuery, finePointerQuery }) {
  if (!canvas) {
    return {
      syncScroll: () => {},
      refreshAnchors: () => {},
      refreshTheme: () => {},
      handleResize: () => {},
      handleMotionChange: () => {},
    };
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) {
    return {
      syncScroll: () => {},
      refreshAnchors: () => {},
      refreshTheme: () => {},
      handleResize: () => {},
      handleMotionChange: () => {},
    };
  }

  const root = document.documentElement;
  const INFLUENCE_RADIUS = 260;
  const SIGMA = 114;
  const INV_TWO_SIGMA2 = 1 / (2 * SIGMA * SIGMA);
  const CUTOFF_DIST2 = (INFLUENCE_RADIUS * 1.32) ** 2;
  const MOUSE_LERP = 0.08;

  let vw = window.innerWidth || 1280;
  let vh = window.innerHeight || 800;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let curveCount = vw < 768 ? 12 : 22;
  let steps = vw < 768 ? 42 : 76;
  let curveSpecs = buildCurveSpecs(curveCount);
  let ribbonPairs = getRibbonPairs(curveCount);

  // Buffers reutilizables (sin alocaciones por frame)
  let curveXs = [];
  let curveYs = [];

  function allocateBuffers() {
    const pointCount = steps + 1;
    curveXs = Array.from({ length: curveCount }, () => new Float32Array(pointCount));
    curveYs = Array.from({ length: curveCount }, () => new Float32Array(pointCount));
  }

  allocateBuffers();

  // Estado continuo interpolado por scroll (RGB + morfología)
  let stopAnchors = [];
  let currentScrollY = window.scrollY;
  let isDark = root.classList.contains("dark");
  const chapterState = {
    primary: [...FLOW_CHAPTERS.hero.light.primary],
    secondary: [...FLOW_CHAPTERS.hero.light.secondary],
    accent: [...FLOW_CHAPTERS.hero.light.accent],
    geom: { ...FLOW_CHAPTERS.hero.geom },
  };

  // Física de cursor con suavizado elástico (solo escritorio)
  const mouse = {
    tx: vw * 0.5,
    ty: vh * 0.5,
    x: vw * 0.5,
    y: vh * 0.5,
    vx: 0,
    vy: 0,
    strength: 0,
    targetStrength: 0,
    initialized: false,
  };

  let simTime = 1.65;
  let lastTimestamp = null;
  let animRafId = null;

  function resizeCanvas() {
    vw = window.innerWidth || 1280;
    vh = window.innerHeight || 800;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.floor(vw * dpr));
    canvas.height = Math.max(1, Math.floor(vh * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const nextCount = vw < 768 ? 12 : 22;
    const nextSteps = vw < 768 ? 42 : 76;
    if (nextCount !== curveCount || nextSteps !== steps) {
      curveCount = nextCount;
      steps = nextSteps;
      curveSpecs = buildCurveSpecs(curveCount);
      ribbonPairs = getRibbonPairs(curveCount);
      allocateBuffers();
    }
  }

  function refreshAnchors() {
    if (!stopNodes.length) {
      stopAnchors = [];
      return;
    }
    const scrollY = window.scrollY;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    stopAnchors = stopNodes.map((node, index) => {
      const key = node.dataset.stop || "hero";
      const top = node.getBoundingClientRect().top + scrollY;
      let anchorY = top;
      if (index === 0) anchorY = 0;
      if (index === stopNodes.length - 1) anchorY = Math.max(top, docHeight);
      return { key, anchorY };
    });
  }

  function computeChapterState(scrollY, viewportH, docHeight) {
    isDark = root.classList.contains("dark");
    const themeKey = isDark ? "dark" : "light";
    currentScrollY = scrollY;

    if (!stopAnchors.length) {
      const fallback = FLOW_CHAPTERS.hero;
      chapterState.primary = [...fallback[themeKey].primary];
      chapterState.secondary = [...fallback[themeKey].secondary];
      chapterState.accent = [...fallback[themeKey].accent];
      chapterState.geom = { ...fallback.geom };
      return;
    }

    const lastAnchor = stopAnchors[stopAnchors.length - 1].anchorY;
    const probeY =
      scrollY <= 2
        ? 0
        : scrollY >= docHeight - 2
          ? lastAnchor
          : scrollY + viewportH * 0.4;

    let fromKey = stopAnchors[0].key;
    let toKey = stopAnchors[0].key;
    let t = 0;

    for (let i = 0; i < stopAnchors.length - 1; i += 1) {
      const a = stopAnchors[i];
      const b = stopAnchors[i + 1];
      if (probeY >= a.anchorY && probeY <= b.anchorY) {
        fromKey = a.key;
        toKey = b.key;
        const dist = Math.max(1, b.anchorY - a.anchorY);
        t = smoothstep((probeY - a.anchorY) / dist);
        break;
      }
      if (probeY > b.anchorY) {
        fromKey = b.key;
        toKey = b.key;
        t = 0;
      }
    }

    const fromCh = FLOW_CHAPTERS[fromKey] || FLOW_CHAPTERS.hero;
    const toCh = FLOW_CHAPTERS[toKey] || FLOW_CHAPTERS.hero;

    chapterState.primary = lerpRgb(fromCh[themeKey].primary, toCh[themeKey].primary, t);
    chapterState.secondary = lerpRgb(fromCh[themeKey].secondary, toCh[themeKey].secondary, t);
    chapterState.accent = lerpRgb(fromCh[themeKey].accent, toCh[themeKey].accent, t);

    const gA = fromCh.geom;
    const gB = toCh.geom;
    chapterState.geom.tilt = lerp(gA.tilt, gB.tilt, t);
    chapterState.geom.spread = lerp(gA.spread, gB.spread, t);
    chapterState.geom.fan = lerp(gA.fan, gB.fan, t);
    chapterState.geom.centerY = lerp(gA.centerY, gB.centerY, t);
    chapterState.geom.amp1 = lerp(gA.amp1, gB.amp1, t);
    chapterState.geom.freq1 = lerp(gA.freq1, gB.freq1, t);
    chapterState.geom.amp2 = lerp(gA.amp2, gB.amp2, t);
    chapterState.geom.freq2 = lerp(gA.freq2, gB.freq2, t);
    chapterState.geom.amp3 = lerp(gA.amp3, gB.amp3, t);
    chapterState.geom.freq3 = lerp(gA.freq3, gB.freq3, t);
    chapterState.geom.phaseSpread = lerp(gA.phaseSpread, gB.phaseSpread, t);
    chapterState.geom.speed = lerp(gA.speed, gB.speed, t);
    chapterState.geom.accentScale = lerp(gA.accentScale, gB.accentScale, t);
    chapterState.geom.thirdAccentMix = lerp(gA.thirdAccentMix, gB.thirdAccentMix, t);
  }

  function resolveCurveColor(spec) {
    if (spec.role === "accent") {
      return chapterState.accent;
    }
    if (spec.role === "third-accent") {
      const base = lerpRgb(chapterState.primary, chapterState.secondary, spec.colorMix);
      return lerpRgb(base, chapterState.accent, chapterState.geom.thirdAccentMix);
    }
    return lerpRgb(chapterState.primary, chapterState.secondary, spec.colorMix);
  }

  function computeVertices(time, allowMouse) {
    const g = chapterState.geom;
    const bleed = 54;
    const spanX = vw + bleed * 2;
    const ampScale = clamp((vw / 1080) * 0.72 + 0.34, 0.58, 1.06);
    const bandHalfH = vh * g.spread;
    const baseY = vh * g.centerY;
    const scrollPhase = allowMouse ? currentScrollY * 0.0005 : 0;
    const useMouse = allowMouse && mouse.strength > 0.004;
    const pointCount = steps + 1;
    const twoPi = Math.PI * 2;

    for (let c = 0; c < curveCount; c += 1) {
      const spec = curveSpecs[c];
      const xs = curveXs[c];
      const ys = curveYs[c];
      const phaseShift = spec.u * g.phaseSpread;
      const curveEnv = 0.76 + 0.24 * Math.cos(spec.s * Math.PI * 0.65);
      const breathShift = Math.sin(time * 0.22 + spec.driftPhase) * 6.5;

      for (let j = 0; j < pointCount; j += 1) {
        const frac = j / steps;
        const rawX = -bleed + frac * spanX;
        const nx = rawX / vw;

        const slopeY = (nx - 0.5) * vh * g.tilt;
        const ribbonY = spec.s * bandHalfH * (1 + g.fan * (nx - 0.5));

        const w1 =
          Math.sin(nx * twoPi * g.freq1 + time * 0.36 + phaseShift + scrollPhase) *
          g.amp1;
        const w2 =
          Math.sin(nx * twoPi * g.freq2 - time * 0.24 + phaseShift * 1.42 + 1.25) *
          g.amp2;
        const w3 =
          Math.cos(nx * twoPi * g.freq3 + time * 0.16 - phaseShift * 0.85 + 2.65) *
          g.amp3;

        let px = rawX;
        let py = baseY + slopeY + ribbonY + breathShift + (w1 + w2 + w3) * curveEnv * ampScale;

        if (useMouse) {
          const dx = px - mouse.x;
          const dy = py - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < CUTOFF_DIST2) {
            const falloff = Math.exp(-dist2 * INV_TWO_SIGMA2) * mouse.strength;
            const dist = Math.sqrt(dist2) + 0.001;
            const pushY = Math.tanh(dy / 58) * 30 * falloff;
            const liftY = -10 * falloff;
            const wakeY = mouse.vy * 0.72 * falloff;
            const pushX = (dx / dist) * 12 * falloff + mouse.vx * 0.42 * falloff;

            px += pushX;
            py += pushY + liftY + wakeY;
          }
        }

        xs[j] = px;
        ys[j] = py;
      }
    }
  }

  function traceCurveForward(xs, ys, startIdx, endIdx) {
    ctx.moveTo(xs[startIdx], ys[startIdx]);
    for (let j = startIdx + 1; j < endIdx; j += 1) {
      const xc = (xs[j] + xs[j + 1]) * 0.5;
      const yc = (ys[j] + ys[j + 1]) * 0.5;
      ctx.quadraticCurveTo(xs[j], ys[j], xc, yc);
    }
    ctx.lineTo(xs[endIdx], ys[endIdx]);
  }

  function drawSilkRibbons() {
    const pointCount = steps + 1;
    const colorMap = {
      primary: chapterState.primary,
      secondary: chapterState.secondary,
      accent: chapterState.accent,
    };

    for (let r = 0; r < ribbonPairs.length; r += 1) {
      const pair = ribbonPairs[r];
      const topXs = curveXs[pair.top];
      const topYs = curveYs[pair.top];
      const botXs = curveXs[pair.bottom];
      const botYs = curveYs[pair.bottom];
      if (!topXs || !botXs) continue;

      const cFrom = colorMap[pair.from] || chapterState.primary;
      const cTo = colorMap[pair.to] || chapterState.secondary;
      const cMid = lerpRgb(cFrom, cTo, 0.5);

      const peakAlpha = isDark ? pair.dPeak : pair.lPeak;
      const midAlpha = isDark ? pair.dMid : pair.lMid;
      const edgeAlpha = peakAlpha * 0.88;

      const grad = ctx.createLinearGradient(0, topYs[0], vw, botYs[pointCount - 1]);
      grad.addColorStop(0.0, rgbaStr(cFrom, edgeAlpha));
      grad.addColorStop(0.2, rgbaStr(cFrom, peakAlpha));
      grad.addColorStop(0.5, rgbaStr(cMid, midAlpha));
      grad.addColorStop(0.8, rgbaStr(cTo, peakAlpha));
      grad.addColorStop(1.0, rgbaStr(cTo, edgeAlpha));

      ctx.beginPath();
      traceCurveForward(topXs, topYs, 0, pointCount - 1);
      ctx.lineTo(botXs[pointCount - 1], botYs[pointCount - 1]);
      for (let j = pointCount - 2; j > 0; j -= 1) {
        const xc = (botXs[j] + botXs[j - 1]) * 0.5;
        const yc = (botYs[j] + botYs[j - 1]) * 0.5;
        ctx.quadraticCurveTo(botXs[j], botYs[j], xc, yc);
      }
      ctx.lineTo(botXs[0], botYs[0]);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
    }
  }

  function drawCurveStrokes(allowMouse) {
    const pointCount = steps + 1;
    const useHighlight = allowMouse && mouse.strength > 0.01;
    const centerAttenuation = isDark ? 0.68 : 0.64;
    const edgeAttenuation = 0.84;

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let c = 0; c < curveCount; c += 1) {
      const spec = curveSpecs[c];
      const xs = curveXs[c];
      const ys = curveYs[c];
      const rgb = resolveCurveColor(spec);

      let peakAlpha = isDark ? spec.alphaDark : spec.alphaLight;
      if (spec.role === "accent") {
        peakAlpha *= chapterState.geom.accentScale;
      } else if (spec.role === "third-accent") {
        peakAlpha *= lerp(1, chapterState.geom.accentScale * 0.88, chapterState.geom.thirdAccentMix);
      }

      // Zona de respiro tipográfico: intensidad completa en márgenes/diagonales y atenuación suave en tercio central
      const strokeGrad = ctx.createLinearGradient(0, 0, vw, 0);
      strokeGrad.addColorStop(0.0, rgbaStr(rgb, peakAlpha * edgeAttenuation));
      strokeGrad.addColorStop(0.17, rgbaStr(rgb, peakAlpha));
      strokeGrad.addColorStop(0.35, rgbaStr(rgb, peakAlpha * 0.82));
      strokeGrad.addColorStop(0.5, rgbaStr(rgb, peakAlpha * centerAttenuation));
      strokeGrad.addColorStop(0.65, rgbaStr(rgb, peakAlpha * 0.82));
      strokeGrad.addColorStop(0.83, rgbaStr(rgb, peakAlpha));
      strokeGrad.addColorStop(1.0, rgbaStr(rgb, peakAlpha * edgeAttenuation));

      ctx.beginPath();
      traceCurveForward(xs, ys, 0, pointCount - 1);
      ctx.strokeStyle = strokeGrad;
      ctx.lineWidth = spec.lineWidth;
      ctx.stroke();

      // Resalte local táctil (+0.18 opacidad) dentro del radio del cursor
      if (useHighlight) {
        const minX = mouse.x - (INFLUENCE_RADIUS + 48);
        const maxX = mouse.x + (INFLUENCE_RADIUS + 48);
        let jStart = -1;
        let jEnd = -1;
        let minDy = Infinity;

        for (let j = 0; j < pointCount; j += 1) {
          const px = xs[j];
          if (px >= minX && px <= maxX) {
            if (jStart === -1) jStart = Math.max(0, j - 1);
            jEnd = Math.min(pointCount - 1, j + 1);
            const ady = Math.abs(ys[j] - mouse.y);
            if (ady < minDy) minDy = ady;
          }
        }

        if (jStart !== -1 && jEnd > jStart + 1 && minDy < INFLUENCE_RADIUS + 40) {
          const boost = 0.18 * mouse.strength;
          const radial = ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            INFLUENCE_RADIUS
          );
          radial.addColorStop(0.0, rgbaStr(rgb, boost));
          radial.addColorStop(0.45, rgbaStr(rgb, boost * 0.56));
          radial.addColorStop(1.0, rgbaStr(rgb, 0));

          ctx.beginPath();
          traceCurveForward(xs, ys, jStart, jEnd);
          ctx.strokeStyle = radial;
          ctx.lineWidth = spec.lineWidth + 0.35;
          ctx.stroke();
        }
      }
    }
  }

  function drawFrame(time, allowMouse) {
    ctx.clearRect(0, 0, vw, vh);
    computeVertices(time, allowMouse);
    drawSilkRibbons();
    drawCurveStrokes(allowMouse);
  }

  function updateMousePhysics() {
    if (!finePointerQuery.matches) return;
    if (mouse.initialized) {
      const prevX = mouse.x;
      const prevY = mouse.y;
      mouse.x += (mouse.tx - mouse.x) * MOUSE_LERP;
      mouse.y += (mouse.ty - mouse.y) * MOUSE_LERP;
      const targetVx = clamp((mouse.x - prevX) * 1.35, -22, 22);
      const targetVy = clamp((mouse.y - prevY) * 1.35, -22, 22);
      mouse.vx += (targetVx - mouse.vx) * 0.14;
      mouse.vy += (targetVy - mouse.vy) * 0.14;
    }
    const ease = mouse.targetStrength > mouse.strength ? MOUSE_LERP : 0.05;
    mouse.strength += (mouse.targetStrength - mouse.strength) * ease;
    if (mouse.strength < 0.001 && mouse.targetStrength === 0) {
      mouse.strength = 0;
      mouse.vx = 0;
      mouse.vy = 0;
    }
  }

  function tick(timestamp) {
    animRafId = null;
    if (document.visibilityState === "hidden" || reducedMotionQuery.matches) {
      return;
    }

    if (lastTimestamp === null) {
      lastTimestamp = timestamp;
    }
    const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
    lastTimestamp = timestamp;
    simTime += dt * chapterState.geom.speed;

    updateMousePhysics();
    drawFrame(simTime, finePointerQuery.matches);

    animRafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (reducedMotionQuery.matches || document.visibilityState === "hidden") {
      return;
    }
    if (animRafId === null) {
      lastTimestamp = null;
      animRafId = requestAnimationFrame(tick);
    }
  }

  function stopLoop() {
    if (animRafId !== null) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
    lastTimestamp = null;
  }

  function renderStaticFrame() {
    mouse.strength = 0;
    mouse.targetStrength = 0;
    drawFrame(1.65, false);
  }

  // Interacción con ratón en escritorio (física elástica)
  window.addEventListener(
    "pointermove",
    (event) => {
      if (reducedMotionQuery.matches || !finePointerQuery.matches) return;
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      mouse.tx = event.clientX;
      mouse.ty = event.clientY;
      if (!mouse.initialized) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
        mouse.initialized = true;
      }
      mouse.targetStrength = 1;
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    mouse.targetStrength = 0;
  });

  window.addEventListener("blur", () => {
    mouse.targetStrength = 0;
  });

  // Pausa automática cuando la pestaña está oculta
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      stopLoop();
    } else if (!reducedMotionQuery.matches) {
      startLoop();
    }
  });

  // Observa cambios de altura del documento (acordeones / filtros) para mantener los stops precisos
  if ("ResizeObserver" in window && document.body) {
    const bodyObserver = new ResizeObserver(() => {
      refreshAnchors();
      const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
      computeChapterState(window.scrollY, vh, docHeight);
      if (reducedMotionQuery.matches) {
        renderStaticFrame();
      }
    });
    bodyObserver.observe(document.body);
  }

  // Inicialización
  resizeCanvas();
  refreshAnchors();
  computeChapterState(
    window.scrollY,
    vh,
    Math.max(1, document.documentElement.scrollHeight - vh)
  );

  if (reducedMotionQuery.matches) {
    renderStaticFrame();
  } else {
    drawFrame(simTime, false);
    startLoop();
  }

  return {
    syncScroll(scrollY, viewportH, docHeight) {
      computeChapterState(scrollY, viewportH, docHeight);
    },
    refreshAnchors() {
      refreshAnchors();
    },
    refreshTheme() {
      const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
      computeChapterState(window.scrollY, vh, docHeight);
      if (reducedMotionQuery.matches) {
        renderStaticFrame();
      } else {
        drawFrame(simTime, finePointerQuery.matches);
      }
    },
    handleResize() {
      resizeCanvas();
      refreshAnchors();
      const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
      computeChapterState(window.scrollY, vh, docHeight);
      if (reducedMotionQuery.matches) {
        renderStaticFrame();
      } else {
        drawFrame(simTime, finePointerQuery.matches);
      }
    },
    handleMotionChange() {
      if (reducedMotionQuery.matches) {
        stopLoop();
        renderStaticFrame();
      } else {
        startLoop();
      }
    },
  };
}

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

  const root = document.documentElement;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const progressBar = document.getElementById("scroll-progress");
  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("back-to-top");
  const flowCanvas = document.getElementById("bg-flow-canvas");

  // Hero sticky elements
  const heroChapter = document.querySelector(".hero-chapter");
  const heroStage = document.getElementById("hero-stage");
  const heroMasthead = document.getElementById("hero-masthead");
  const heroInitialBar = document.getElementById("hero-initial-bar");
  const heroNarrative = document.getElementById("hero-narrative");
  const heroDossier = document.getElementById("hero-dossier");
  const focusItems = Array.from(document.querySelectorAll("[data-focus-item]"));

  // Capítulos escaparate (AI-licia y Project Concord)
  const chapters = Array.from(document.querySelectorAll("[data-chapter]")).map((chapter) => ({
    el: chapter,
    intro: chapter.querySelector("[data-chapter-intro]"),
    title: chapter.querySelector("[data-chapter-title]"),
    stage: chapter.querySelector("[data-chapter-stage]"),
    demoFrame: chapter.querySelector(".demo-frame"),
  }));

  // Cabeceras scrubbed del resto de secciones
  const scrubHeaders = Array.from(document.querySelectorAll("[data-scrub-header]")).map((el) => ({
    el,
    rule: el.querySelector(".chapter-rule"),
  }));

  const stopNodes = Array.from(document.querySelectorAll("[data-stop]"));
  const revealNodes = Array.from(document.querySelectorAll(".reveal"));

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const isReducedMotion = () => reducedMotionQuery.matches;

  const flowField = createFlowField({
    canvas: flowCanvas,
    stopNodes,
    reducedMotionQuery,
    finePointerQuery,
  });

  function syncThemeMeta() {
    if (!themeMeta) return;
    const isDark = root.classList.contains("dark");
    themeMeta.setAttribute("content", isDark ? "#090C12" : "#FAF9F7");
  }

  function updateStaticChrome(scrollY, docHeight) {
    const ratio = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;

    if (progressBar) {
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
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
        behavior: isReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  const heroScrollBtn = document.getElementById("hero-scroll-btn");
  if (heroScrollBtn && heroChapter) {
    heroScrollBtn.addEventListener("click", () => {
      const span = Math.max(0, heroChapter.offsetHeight - window.innerHeight);
      const targetY = span > 60 ? Math.round(span * 0.76) : Math.round(window.innerHeight * 0.5);
      window.scrollTo({
        top: targetY,
        behavior: isReducedMotion() ? "auto" : "smooth",
      });
    });
  }

  // Revelado escalonado seguro de tarjetas (con fallback en scroll)
  if (!isReducedMotion() && revealNodes.length && "IntersectionObserver" in window) {
    root.classList.add("has-reveal");
    const vhNow = window.innerHeight || 800;

    revealNodes.forEach((node) => {
      if (node.getBoundingClientRect().top < vhNow * 0.92) {
        node.classList.add("is-revealed");
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );

    revealNodes.forEach((node) => {
      if (!node.classList.contains("is-revealed")) {
        revealObserver.observe(node);
      }
    });
  }

  function resetHeroStyles() {
    if (heroStage) {
      heroStage.style.removeProperty("--hero-exit-y");
      heroStage.style.removeProperty("--hero-exit-opacity");
    }
    if (heroMasthead) {
      heroMasthead.style.removeProperty("--mast-y");
      heroMasthead.style.removeProperty("--mast-scale");
    }
    if (heroInitialBar) {
      heroInitialBar.style.removeProperty("--init-y");
      heroInitialBar.style.removeProperty("--init-opacity");
      heroInitialBar.style.pointerEvents = "";
    }
    if (heroNarrative) {
      heroNarrative.style.removeProperty("--narr-y");
      heroNarrative.style.removeProperty("--narr-opacity");
      heroNarrative.style.pointerEvents = "";
    }
    if (heroDossier) {
      heroDossier.style.removeProperty("--dossier-y");
      heroDossier.style.removeProperty("--dossier-scale");
      heroDossier.style.removeProperty("--dossier-opacity");
      heroDossier.style.pointerEvents = "";
    }
    focusItems.forEach((item) => {
      item.style.removeProperty("--fi-y");
      item.style.removeProperty("--fi-opacity");
    });
  }

  let rafId = null;

  function renderScrollFrame() {
    rafId = null;

    // 1. Fase de lecturas de layout agrupadas
    const scrollY = window.scrollY;
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1280;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);
    const isMobile = vw <= 768;
    const isCompactHero = vw <= 960;
    const reduced = isReducedMotion();

    const heroRect = heroChapter && !reduced && !isCompactHero ? heroChapter.getBoundingClientRect() : null;

    const chapterMeasurements = reduced
      ? []
      : chapters.map((ch) => ({
          ch,
          introRect: ch.intro ? ch.intro.getBoundingClientRect() : null,
          stageRect: ch.stage ? ch.stage.getBoundingClientRect() : null,
        }));

    const headerMeasurements = reduced
      ? []
      : scrubHeaders.map((item) => ({
          item,
          rect: item.el.getBoundingClientRect(),
        }));

    const unrevealedInView = [];
    if (!reduced && root.classList.contains("has-reveal")) {
      for (let i = 0; i < revealNodes.length; i += 1) {
        const node = revealNodes[i];
        if (!node.classList.contains("is-revealed") && !node.hidden) {
          if (node.getBoundingClientRect().top < vh * 0.96) {
            unrevealedInView.push(node);
          }
        }
      }
    }

    // 2. Fase de escrituras (Canvas topográfico continuo + coreografía de capítulos)
    syncThemeMeta();
    flowField.syncScroll(scrollY, vh, docHeight);
    updateStaticChrome(scrollY, docHeight);
    unrevealedInView.forEach((node) => node.classList.add("is-revealed"));

    if (reduced) {
      resetHeroStyles();
      return;
    }

    // Hero sticky progresivo (escritorio > 960px)
    if (heroRect && heroStage && heroMasthead) {
      const heroSpan = Math.max(1, heroRect.height - vh);
      const heroP = clamp(-heroRect.top / heroSpan, 0, 1);
      heroChapter.style.setProperty("--hero-p", heroP.toFixed(4));

      if (heroInitialBar) {
        const initFade = easeOutCubic(clamp((heroP - 0.03) / 0.2, 0, 1));
        const initOp = 1 - initFade;
        heroInitialBar.style.setProperty("--init-opacity", initOp.toFixed(3));
        heroInitialBar.style.setProperty("--init-y", `${(-initFade * 12).toFixed(2)}px`);
        heroInitialBar.style.pointerEvents = initOp < 0.15 ? "none" : "auto";
      }

      const mastT = easeOutCubic(clamp((heroP - 0.08) / 0.48, 0, 1));
      const mastStartOffset = Math.min(135, vh * 0.16);
      const mastY = lerp(mastStartOffset, 0, mastT);
      const mastScale = lerp(1, 0.86, mastT);
      heroMasthead.style.setProperty("--mast-y", `${mastY.toFixed(2)}px`);
      heroMasthead.style.setProperty("--mast-scale", mastScale.toFixed(4));

      if (heroNarrative) {
        const narrT = easeOutCubic(clamp((heroP - 0.16) / 0.42, 0, 1));
        heroNarrative.style.setProperty("--narr-opacity", narrT.toFixed(3));
        heroNarrative.style.setProperty("--narr-y", `${lerp(36, 0, narrT).toFixed(2)}px`);
        heroNarrative.style.pointerEvents = narrT < 0.2 ? "none" : "auto";
      }

      if (heroDossier) {
        const dossierT = easeOutCubic(clamp((heroP - 0.26) / 0.44, 0, 1));
        heroDossier.style.setProperty("--dossier-opacity", dossierT.toFixed(3));
        heroDossier.style.setProperty("--dossier-y", `${lerp(42, 0, dossierT).toFixed(2)}px`);
        heroDossier.style.setProperty("--dossier-scale", lerp(0.965, 1, dossierT).toFixed(4));
        heroDossier.style.pointerEvents = dossierT < 0.2 ? "none" : "auto";
      }

      focusItems.forEach((item, idx) => {
        const start = 0.34 + idx * 0.07;
        const fiT = easeOutCubic(clamp((heroP - start) / 0.2, 0, 1));
        item.style.setProperty("--fi-opacity", fiT.toFixed(3));
        item.style.setProperty("--fi-y", `${lerp(14, 0, fiT).toFixed(2)}px`);
      });

      const exitT = easeInOutQuad(clamp((heroP - 0.8) / 0.2, 0, 1));
      heroStage.style.setProperty("--hero-exit-y", `${(-exitT * 26).toFixed(2)}px`);
      heroStage.style.setProperty("--hero-exit-opacity", lerp(1, 0.84, exitT).toFixed(3));
    } else {
      resetHeroStyles();
    }

    // Capítulos AI-licia y Project Concord
    chapterMeasurements.forEach(({ ch, introRect, stageRect }) => {
      if (ch.title && introRect) {
        const stickyH = isMobile ? vh * 0.62 : vh;
        const startTop = vh * (isMobile ? 0.72 : 0.62);
        const endTop = -Math.max(vh * (isMobile ? 0.12 : 0.26), introRect.height - stickyH);
        const span = Math.max(1, startTop - endTop);
        const p = clamp((startTop - introRect.top) / span, 0, 1);

        let titleScale = 1;
        let titleY = 0;
        let titleOpacity = 1;

        if (p < 0.42) {
          const t = easeOutCubic(p / 0.42);
          titleScale = lerp(0.93, 1, t);
          titleY = lerp(isMobile ? 16 : 24, 0, t);
          titleOpacity = lerp(0.25, 1, t);
        } else if (p > 0.56) {
          const t = easeInOutQuad((p - 0.56) / 0.44);
          titleScale = lerp(1, 0.94, t);
          titleY = lerp(0, isMobile ? -34 : -84, t);
          titleOpacity = lerp(1, isMobile ? 0.2 : 0.12, t);
        }

        ch.title.style.setProperty("--title-scale", titleScale.toFixed(4));
        ch.title.style.setProperty("--title-y", `${titleY.toFixed(2)}px`);
        ch.title.style.setProperty("--title-opacity", titleOpacity.toFixed(3));
      }

      if (ch.stage && stageRect) {
        const enterStart = vh * 1.05;
        const enterSpan = vh * (isMobile ? 0.38 : 0.48);
        const enter = easeOutCubic(clamp((enterStart - stageRect.top) / enterSpan, 0, 1));

        const stageScale = lerp(isMobile ? 0.975 : 0.96, 1, enter);
        const stageY = lerp(isMobile ? 12 : 26, 0, enter);
        const stageOpacity = lerp(0.45, 1, enter);

        ch.stage.style.setProperty("--stage-scale", stageScale.toFixed(4));
        ch.stage.style.setProperty("--stage-y", `${stageY.toFixed(2)}px`);
        ch.stage.style.setProperty("--stage-opacity", stageOpacity.toFixed(3));

        if (ch.demoFrame) {
          const frameLift = lerp(isMobile ? 5 : 12, 0, enter);
          ch.demoFrame.style.setProperty("--frame-lift", `${frameLift.toFixed(2)}px`);
        }
      }
    });

    // Cabeceras scrubbed del resto de secciones y cierre "¿Hablamos?"
    headerMeasurements.forEach(({ item, rect }) => {
      const start = vh * 0.96;
      const span = vh * (isMobile ? 0.28 : 0.36);
      const t = easeOutCubic(clamp((start - rect.top) / span, 0, 1));

      item.el.style.setProperty("--hdr-y", `${lerp(isMobile ? 12 : 20, 0, t).toFixed(2)}px`);
      item.el.style.setProperty("--hdr-scale", lerp(0.968, 1, t).toFixed(4));
      item.el.style.setProperty("--hdr-opacity", lerp(0.32, 1, t).toFixed(3));

      if (item.rule) {
        item.rule.style.setProperty("--rule-scale", lerp(0.18, 1, t).toFixed(4));
      }
    });
  }

  function scheduleRender() {
    if (rafId === null) {
      rafId = requestAnimationFrame(renderScrollFrame);
    }
  }

  window.refreshScrollPalette = () => {
    syncThemeMeta();
    flowField.refreshTheme();
  };

  renderScrollFrame();

  window.addEventListener("scroll", scheduleRender, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      flowField.handleResize();
      scheduleRender();
    },
    { passive: true }
  );

  if (typeof reducedMotionQuery.addEventListener === "function") {
    reducedMotionQuery.addEventListener("change", () => {
      flowField.handleMotionChange();
      scheduleRender();
    });
  }
}

window.initAnimations = initAnimations;
