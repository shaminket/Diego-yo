(() => {
  "use strict";

  const CONTRASTS = [
    {
      pair: "Ambicioso / Protege lo que importa",
      axis: "PRIORIDADES",
      title: "Querer llegar lejos sin perder el camino ni a la gente.",
      text: "Me importa crecer y construir cosas con nivel, pero nunca a cambio de descuidar mi tiempo, mis relaciones o los momentos que le dan sentido al esfuerzo.",
      leftLabel: "AMBICIÓN",
      leftText: "Metas altas, exigencia propia y ganas de crear algo que destaque.",
      rightLabel: "LO QUE IMPORTA",
      rightText: "Personas, recuerdos y bienestar por encima de cualquier cifra."
    },
    {
      pair: "Perfeccionista / Experimental",
      axis: "CREACIÓN",
      title: "Cuidar cada detalle sin cerrarle la puerta a probar algo nuevo.",
      text: "Me fijo en los acabados que casi nadie ve a primera vista, pero también disfruto explorar ideas distintas antes de encerrarlas en una fórmula.",
      leftLabel: "PRECISIÓN",
      leftText: "Orden, criterio visual y atención a lo pequeño.",
      rightLabel: "EXPLORACIÓN",
      rightText: "Curiosidad para experimentar y descubrir caminos propios."
    },
    {
      pair: "Racional / Emocional",
      axis: "DECISIONES Y MEMORIA",
      title: "Cabeza fría para decidir, memoria viva para sentir.",
      text: "Cuando toca analizar una decisión busco lógica y claridad; cuando se trata de personas, canciones o recuerdos, le doy su lugar real a lo que se siente.",
      leftLabel: "RAZÓN",
      leftText: "Criterio claro, análisis directo y pasos conscientes.",
      rightLabel: "EMOCIÓN",
      rightText: "Vínculos genuinos, nostalgia y experiencias que dejan huella."
    },
    {
      pair: "Independiente / Valora la compañía",
      axis: "PRESENCIA",
      title: "Disfrutar mi propio espacio sin dejar de valorar con quién caminar.",
      text: "Puedo avanzar solo y sostener mis propios proyectos, pero los mejores momentos siempre ganan cuando se comparten con las personas correctas.",
      leftLabel: "AUTONOMÍA",
      leftText: "Criterio propio, calma en soledad e iniciativa.",
      rightLabel: "COMPAÑÍA",
      rightText: "Conversaciones honestas, planes sencillos y lealtad."
    }
  ];

  const SOUND_MODES = [
    {
      id: "noche",
      label: "Noche en CDMX",
      tag: "AUDÍFONOS PUESTOS · NOCHE",
      title: "Luces bajas, trayecto largo y mente en calma.",
      desc: "Ese tipo de canciones que convierten cualquier recorrido nocturno en un momento propio, sin prisa y con espacio para pensar.",
      tempo: "PULSO SERENO",
      speedMs: 650,
      pattern: [24, 42, 34, 58, 48, 72, 62, 46, 68, 54, 38, 60, 44, 32, 48, 28]
    },
    {
      id: "recuerdos",
      label: "Recuerdos",
      tag: "PLAYLIST CON HISTORIA",
      title: "Melodías que guardan exactamente una etapa.",
      desc: "Hay canciones que no se escuchan solo por el ritmo, sino porque te devuelven a una conversación, a un lugar o a alguien específico.",
      tempo: "PULSO NOSTÁLGICO",
      speedMs: 820,
      pattern: [30, 38, 52, 44, 62, 54, 40, 56, 66, 48, 36, 50, 42, 34, 28, 22]
    },
    {
      id: "enfoque",
      label: "Enfoque",
      tag: "MODO CREACIÓN",
      title: "Ritmo constante para perder la noción del tiempo creando.",
      desc: "Cuando el ruido externo se apaga y solo queda la pantalla, los audífonos y la idea tomando forma poco a poco.",
      tempo: "PULSO CONSTANTE",
      speedMs: 420,
      pattern: [40, 66, 52, 80, 62, 88, 70, 58, 84, 74, 60, 78, 64, 50, 68, 44]
    }
  ];

  const bySel = (sel, ctx = document) => ctx.querySelector(sel);
  const allSel = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function makeNode(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const yearLabel = bySel("#yearLabel");
  if (yearLabel) {
    yearLabel.textContent = String(new Date().getFullYear());
  }

  // Lighting mood switcher (strictly black / blue / purple)
  allSel("[data-set-mood]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mood = btn.dataset.setMood || "midnight";
      document.documentElement.setAttribute("data-mood", mood);
      allSel("[data-set-mood]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  // Contrasts explorer
  const contrastTabs = bySel("#contrastTabs");
  const contrastNumber = bySel("#contrastNumber");
  const contrastAxis = bySel("#contrastAxis");
  const contrastTitle = bySel("#contrastTitle");
  const contrastText = bySel("#contrastText");
  const poleLeftLabel = bySel("#poleLeftLabel");
  const poleLeftText = bySel("#poleLeftText");
  const poleRightLabel = bySel("#poleRightLabel");
  const poleRightText = bySel("#poleRightText");

  function selectContrast(index) {
    const item = CONTRASTS[index];
    if (!item) return;

    allSel(".contrast-tab", contrastTabs).forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    contrastNumber.textContent = "0" + (index + 1) + " / 0" + CONTRASTS.length;
    contrastAxis.textContent = item.axis;
    contrastTitle.textContent = item.title;
    contrastText.textContent = item.text;
    poleLeftLabel.textContent = item.leftLabel;
    poleLeftText.textContent = item.leftText;
    poleRightLabel.textContent = item.rightLabel;
    poleRightText.textContent = item.rightText;
  }

  if (contrastTabs) {
    CONTRASTS.forEach((c, idx) => {
      const btn = makeNode("button", "contrast-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.append(
        makeNode("span", "contrast-tab__title", c.pair),
        makeNode("span", "mono", "0" + (idx + 1))
      );
      btn.addEventListener("click", () => selectContrast(idx));
      contrastTabs.appendChild(btn);
    });
    selectContrast(0);
  }

  // Interactive Sound Atmosphere Deck
  const soundModesWrap = bySel("#soundModes");
  const soundTag = bySel("#soundTag");
  const soundTitle = bySel("#soundTitle");
  const soundDesc = bySel("#soundDesc");
  const soundTempo = bySel("#soundTempo");
  const eqBarsWrap = bySel("#eqBars");
  const toggleWaveBtn = bySel("#toggleWaveBtn");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentSound = SOUND_MODES[0];
  let wavePaused = prefersReducedMotion;
  let waveTimer = null;
  let barNodes = [];

  if (eqBarsWrap) {
    for (let i = 0; i < 16; i += 1) {
      const bar = makeNode("span", "eq-bar");
      eqBarsWrap.appendChild(bar);
      barNodes.push(bar);
    }
  }

  function paintWave(jitter) {
    barNodes.forEach((bar, idx) => {
      const base = currentSound.pattern[idx % currentSound.pattern.length];
      const delta = jitter ? Math.round((Math.random() - 0.5) * 26) : 0;
      const height = Math.max(14, Math.min(96, base + delta));
      bar.style.height = height + "%";
    });
  }

  function startWave() {
    if (waveTimer) clearInterval(waveTimer);
    paintWave(false);
    if (!wavePaused) {
      waveTimer = setInterval(() => paintWave(true), currentSound.speedMs);
    }
  }

  function selectSound(modeId) {
    const found = SOUND_MODES.find((m) => m.id === modeId) || SOUND_MODES[0];
    currentSound = found;
    soundTag.textContent = found.tag;
    soundTitle.textContent = found.title;
    soundDesc.textContent = found.desc;
    soundTempo.textContent = found.tempo;

    allSel(".sound-pill", soundModesWrap).forEach((pill) => {
      const active = pill.dataset.soundId === found.id;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });

    startWave();
  }

  if (soundModesWrap) {
    SOUND_MODES.forEach((mode, idx) => {
      const btn = makeNode("button", "sound-pill", mode.label);
      btn.type = "button";
      btn.dataset.soundId = mode.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.addEventListener("click", () => selectSound(mode.id));
      soundModesWrap.appendChild(btn);
    });
    selectSound(SOUND_MODES[0].id);
  }

  if (toggleWaveBtn) {
    toggleWaveBtn.textContent = wavePaused ? "ACTIVAR ONDA" : "PAUSAR ONDA";
    toggleWaveBtn.addEventListener("click", () => {
      wavePaused = !wavePaused;
      toggleWaveBtn.textContent = wavePaused ? "ACTIVAR ONDA" : "PAUSAR ONDA";
      startWave();
    });
  }

  // Subtle 3D tilt on the prism card + ambient pointer aura
  const prismCard = bySel("#prismCard");
  const pointerAura = bySel("#pointerAura");
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (finePointer && !prefersReducedMotion) {
    if (prismCard) {
      prismCard.addEventListener("pointermove", (e) => {
        const rect = prismCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        prismCard.style.transform =
          "rotateY(" + (x * 9).toFixed(2) + "deg) rotateX(" + (-y * 9).toFixed(2) + "deg)";
      });

      prismCard.addEventListener("pointerleave", () => {
        prismCard.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    if (pointerAura) {
      let rafId = null;
      let px = -999;
      let py = -999;

      const moveAura = () => {
        pointerAura.style.left = px + "px";
        pointerAura.style.top = py + "px";
        rafId = null;
      };

      window.addEventListener(
        "pointermove",
        (e) => {
          px = e.clientX;
          py = e.clientY;
          pointerAura.classList.add("is-active");
          if (!rafId) rafId = requestAnimationFrame(moveAura);
        },
        { passive: true }
      );

      document.addEventListener("pointerleave", () => {
        pointerAura.classList.remove("is-active");
      });
    }
  }

  // Scroll reveal
  const revealNodes = allSel("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((n) => n.classList.add("is-revealed"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealNodes.forEach((n) => observer.observe(n));
  }
})();
