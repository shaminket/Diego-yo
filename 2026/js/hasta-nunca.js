/* ==========================================================================
   HASTA NUNCA 2026 — Motor interactivo de galería y diario personal
   Soporta navegación por tarjetas, rutas #gelsy/#yolo/#luciana y teclado.
   ========================================================================== */

(() => {
  "use strict";

  const stories = window.HASTA_NUNCA_STORIES || [];
  if (!stories.length) return;

  const byId = (id) => document.getElementById(id);
  const reducedMotionYear = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const mapRange = (v, a, b) => clamp01((v - a) / (b - a));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeSvgIcon(motif) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.9");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    if (motif === "park") {
      path.setAttribute("d", "M12 3C8.7 3 6 5.7 6 9c0 3.8 4.4 6.7 6 8.5 1.6-1.8 6-4.7 6-8.5 0-3.3-2.7-6-6-6zm0 14.5V21");
    } else if (motif === "water") {
      path.setAttribute("d", "M12 3.5C12 3.5 6.5 10.2 6.5 14.5a5.5 5.5 0 0 0 11 0C17.5 10.2 12 3.5 12 3.5z");
    } else {
      path.setAttribute("d", "M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z");
    }

    svg.appendChild(path);
    return svg;
  }

  /* Generador compartido de transiciones verticales por gravedad (slime / nieve) */
  const DRIP_BASE_D =
    "M0,0 L1440,0 L1440,30 C1340,30 1280,44 1180,44 C1080,44 1020,24 920,24 C820,24 760,46 660,46 C560,46 490,26 390,26 C290,26 230,44 130,44 C65,44 30,30 0,30 Z";
  const DRIP_PATHS_D = [
    "M96,0 L184,0 L184,36 C168,36 162,48 162,64 C162,78 152,88 140,88 C128,88 118,78 118,64 C118,48 112,36 96,36 Z",
    "M342,0 L418,0 L418,26 C404,26 398,38 398,54 C398,66 390,74 380,74 C370,74 362,66 362,54 C362,38 356,26 342,26 Z",
    "M600,0 L700,0 L700,40 C682,40 676,54 676,72 C676,86 664,96 650,96 C636,96 624,86 624,72 C624,54 618,40 600,40 Z",
    "M876,0 L954,0 L954,24 C940,24 934,36 934,54 C934,67 926,76 915,76 C904,76 896,67 896,54 C896,36 890,24 876,24 Z",
    "M1128,0 L1222,0 L1222,38 C1205,38 1198,52 1198,68 C1198,82 1188,92 1175,92 C1162,92 1152,82 1152,68 C1152,52 1145,38 1128,38 Z",
    "M1310,0 L1380,0 L1380,28 C1366,28 1361,40 1361,54 C1361,65 1354,72 1345,72 C1336,72 1329,65 1329,54 C1329,40 1324,28 1310,28 Z"
  ];

  function populateDripDivider(divider, fill, dIdx) {
    const svgNS = "http://www.w3.org/2000/svg";
    const inner = el("div", "snow-divider__inner");
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 1440 120");
    svg.setAttribute("preserveAspectRatio", "none");

    const basePath = document.createElementNS(svgNS, "path");
    basePath.setAttribute("class", "slime-base");
    basePath.setAttribute("d", DRIP_BASE_D);
    basePath.setAttribute("fill", fill);
    svg.appendChild(basePath);

    DRIP_PATHS_D.forEach((d, idx) => {
      const dripPath = document.createElementNS(svgNS, "path");
      const order = ((idx + dIdx * 2) % 6) + 1;
      dripPath.setAttribute("class", "slime-drip slime-drip--" + order);
      dripPath.setAttribute("d", d);
      dripPath.setAttribute("fill", fill);
      svg.appendChild(dripPath);
    });

    inner.appendChild(svg);
    divider.appendChild(inner);
  }

  function makeDripDivider(fill, bgClass, dIdx) {
    const divider = el("div", "snow-divider " + bgClass);
    divider.setAttribute("aria-hidden", "true");
    populateDripDivider(divider, fill, dIdx);
    return divider;
  }

  const galleryView = byId("galleryView");
  const storyView = byId("storyView");
  const coversGrid = byId("coversGrid");
  const backToGalleryTop = byId("backToGalleryTop");

  let activeStoryCleanup = null;
  function cleanupStoryScroll() {
    if (typeof activeStoryCleanup === "function") {
      activeStoryCleanup();
      activeStoryCleanup = null;
    }
  }

  /* Render Gallery Cards (portada + únicamente el nombre, clicable en toda el área) */
  function renderGallery() {
    if (!coversGrid) return;
    coversGrid.replaceChildren();

    stories.forEach((story) => {
      const card = el("button", "cover-card");
      card.type = "button";
      card.dataset.theme = story.id;
      card.setAttribute("aria-label", "Abrir el recuerdo de " + story.name);

      const media = el("div", "cover-card__media");
      const img = el("img", "cover-card__img");
      img.src = story.cover;
      img.alt = story.coverAlt;
      img.loading = "eager";
      media.append(img);

      const body = el("div", "cover-card__body");
      const name = el("h2", "cover-card__name", story.name);
      body.append(name);

      card.append(media, body);
      card.addEventListener("click", () => openStory(story.id, true));
      coversGrid.appendChild(card);
    });
  }

  /* Paleta de bandas por persona (siempre dentro de negro, azul, morado y blanco) */
  const STORY_BANDS = {
    gelsy: {
      deckBgClass: "story-band--ephemeral",
      deckDripBg: "drip-divider--to-ephemeral",
      deckFill: "#261052",
      arcBgClass: "story-band--blue",
      arcDripBg: "drip-divider--to-blue",
      arcFill: "#0F1B42"
    },
    yolo: {
      deckBgClass: "story-band--blue",
      deckDripBg: "drip-divider--to-blue",
      deckFill: "#0F1B42",
      arcBgClass: "story-band--purple",
      arcDripBg: "drip-divider--to-purple",
      arcFill: "#1F0D40"
    },
    luciana: {
      deckBgClass: "story-band--purple",
      deckDripBg: "drip-divider--to-purple",
      deckFill: "#1F0D40",
      arcBgClass: "story-band--blue",
      arcDripBg: "drip-divider--to-blue",
      arcFill: "#0F1B42"
    }
  };

  /* Render Individual Story Diary — Limpio, inmersivo y guiado por scroll */
  function openStory(storyId, pushHash) {
    const story = stories.find((s) => s.id === storyId);
    if (!story || !storyView || !galleryView) return;

    cleanupStoryScroll();
    storyView.dataset.story = story.id;
    storyView.replaceChildren();

    const palette = STORY_BANDS[story.id] || STORY_BANDS.gelsy;

    /* 1. PORTADA + FRASE (Sobre fondo oscuro con copos de ilusión óptica, sin etiquetas ni ruido) */
    const hero = el("section", "story-hero fade-in");
    const heroContainer = el("div", "container");
    const heroGrid = el("div", "story-hero__grid");

    const poster = el("figure", "story-poster");
    poster.style.margin = "0";
    const posterImg = el("img");
    posterImg.src = story.cover;
    posterImg.alt = story.coverAlt;
    poster.appendChild(posterImg);

    const copy = el("div", "story-header-copy");
    const metaLine = el("p", "story-meta-line", story.relation + " · " + story.period);
    const nameEl = el("h1", "story-name", story.name);

    const quoteBox = el("blockquote", "memory-quote");
    quoteBox.append(el("p", "memory-quote__text", story.quote));

    copy.append(metaLine, nameEl, quoteBox);
    heroGrid.append(poster, copy);
    heroContainer.appendChild(heroGrid);
    hero.appendChild(heroContainer);

    /* Transición por gravedad hacia el mazo de recuerdos */
    const dripToDeck = makeDripDivider("#09090E", palette.deckDripBg, 1);

    /* 2. MAZO INTERACTIVO CON SCROLL (3 recuerdos que se descubren uno a uno al bajar) */
    const deckTrack = el("section", "story-deck-track " + palette.deckBgClass);
    deckTrack.setAttribute("aria-label", "Recuerdos de " + story.shortName);

    const deckSticky = el("div", "story-deck-sticky");
    const deckContainer = el("div", "container story-deck-container");
    const deckStage = el("div", "story-deck-stage");

    const deckCards = [];

    /* Tarjeta 1: Lo que me enseñó */
    const cardLesson = el("article", "story-deck-card story-deck-card--accent");
    cardLesson.dataset.deckPos = "0";
    const lessonTop = el("div", "story-deck-card__top");
    lessonTop.append(el("h2", "story-deck-card__title", story.lessonTitle));
    const iconBadge = el("span", "chapter-icon");
    iconBadge.appendChild(makeSvgIcon(story.motif));
    lessonTop.append(iconBadge);
    cardLesson.append(lessonTop, el("p", "story-deck-card__body story-deck-card__body--lead", story.lesson));
    deckCards.push(cardLesson);

    /* Tarjeta 2: El mejor día */
    const cardAnecdote = el("article", "story-deck-card");
    cardAnecdote.dataset.deckPos = "1";
    cardAnecdote.append(
      el("h2", "story-deck-card__title", story.anecdoteTitle),
      el("p", "story-deck-card__body", story.anecdote)
    );
    deckCards.push(cardAnecdote);

    /* Tarjeta 3: Una primera vez + datos clave reales (sin repetir relación) */
    const cardFirst = el("article", "story-deck-card");
    cardFirst.dataset.deckPos = "2";
    const filteredStamps = (story.stamps || []).filter(
      (st) => st.label.toUpperCase() !== "¿QUÉ FUIMOS?"
    );
    const stampsRow = el("div", "memory-stamp-row");
    filteredStamps.forEach((st) => {
      const box = el("div", "memory-stamp");
      box.append(el("span", "mono", st.label), el("strong", "", st.value));
      stampsRow.appendChild(box);
    });
    cardFirst.append(
      el("h2", "story-deck-card__title", story.firstTimeTitle),
      el("p", "story-deck-card__body", story.firstTime),
      stampsRow
    );
    deckCards.push(cardFirst);

    deckCards.forEach((c) => deckStage.appendChild(c));
    deckContainer.appendChild(deckStage);
    deckSticky.appendChild(deckContainer);
    deckTrack.appendChild(deckSticky);

    /* Transición por gravedad hacia Principio y Final */
    const dripToArc = makeDripDivider(palette.deckFill, palette.arcDripBg, 2);

    /* 3. PRINCIPIO Y FINAL (Línea central vertical que se revela con el scroll, sin botones ni pestañas) */
    const arcBand = el("section", "story-arc-band " + palette.arcBgClass);
    arcBand.setAttribute("aria-label", "Principio y final");
    const arcContainer = el("div", "container");
    arcContainer.appendChild(el("h2", "story-arc-heading", "Principio y final"));

    const arcTimeline = el("div", "v-timeline story-arc-timeline");

    const startRow = el("article", "v-item v-item--left");
    const startDot = el("span", "v-dot");
    startDot.setAttribute("aria-hidden", "true");
    const startCard = el("div", "v-card");
    const startHead = el("div", "v-card__head");
    startHead.append(el("span", "v-card__month", "El principio"));
    const startBody = el("div", "v-card__story");
    startBody.append(el("p", "v-card__text", story.beginning));
    startCard.append(startHead, startBody);
    startRow.append(startDot, startCard);

    const endRow = el("article", "v-item v-item--right");
    const endDot = el("span", "v-dot");
    endDot.setAttribute("aria-hidden", "true");
    const endCard = el("div", "v-card");
    const endHead = el("div", "v-card__head");
    endHead.append(el("span", "v-card__month", "El final"));
    const endBody = el("div", "v-card__story");
    endBody.append(el("p", "v-card__text", story.ending));
    endCard.append(endHead, endBody);
    endRow.append(endDot, endCard);

    arcTimeline.append(startRow, endRow);
    arcContainer.appendChild(arcTimeline);
    arcBand.appendChild(arcContainer);

    /* 4. CIERRE BLANCO SORPRESA CON SCROLL: DESPEDIDA + "Volver a Hasta Nunca" */
    const finaleTrack = el("section", "story-finale-track " + palette.arcBgClass);
    finaleTrack.setAttribute("aria-label", "Despedida");

    const finaleStage = el("div", "story-finale-stage");
    const finaleWipe = el("div", "story-finale-wipe");
    finaleWipe.setAttribute("aria-hidden", "true");

    const finaleContent = el("div", "story-finale-content");
    const finaleTitle = el("h2", "story-finale-title", story.farewellTitle);
    const finaleText = el("p", "story-finale-text", story.farewell);
    const backBtn = el("button", "story-return-btn", "Volver a Hasta Nunca");
    backBtn.type = "button";
    backBtn.addEventListener("click", () => showGallery(true));

    finaleContent.append(finaleTitle, finaleText, backBtn);
    finaleStage.append(finaleWipe, finaleContent);
    finaleTrack.appendChild(finaleStage);

    storyView.append(hero, dripToDeck, deckTrack, dripToArc, arcBand, finaleTrack);

    galleryView.hidden = true;
    storyView.hidden = false;
    if (backToGalleryTop) backToGalleryTop.hidden = false;
    const quickNav = byId("yearQuickNav");
    if (quickNav) quickNav.hidden = true;

    if (pushHash) {
      history.pushState({ storyId: story.id }, "", "#" + story.id);
    }

    window.scrollTo({ top: 0, behavior: "auto" });

    /* Motor de scroll para las 3 dinámicas de la historia */
    const arcItems = [startRow, endRow];

    if (reducedMotionYear) {
      arcTimeline.style.setProperty("--timeline-progress", "1");
      arcItems.forEach((item) => item.classList.add("is-shown"));
      finaleTrack.style.setProperty("--story-wipe", "1");
      finaleTrack.style.setProperty("--story-farewell-alpha", "1");
      finaleTrack.style.setProperty("--story-farewell-y", "0px");
      backBtn.classList.add("is-ready");
    } else {
      let tickingStory = false;
      let currentDeckIdx = 0;

      const syncStoryScroll = () => {
        tickingStory = false;
        if (storyView.hidden) return;

        /* A. Mazo de 3 recuerdos */
        const dRect = deckTrack.getBoundingClientRect();
        const dScrollable = Math.max(1, deckTrack.offsetHeight - window.innerHeight);
        const dProgress = clamp01(-dRect.top / dScrollable);
        const activeIdx = Math.min(deckCards.length - 1, Math.floor(dProgress * deckCards.length));

        if (activeIdx !== currentDeckIdx) {
          currentDeckIdx = activeIdx;
          deckCards.forEach((card, idx) => {
            if (idx < activeIdx) {
              card.dataset.deckPos = "passed";
            } else {
              card.dataset.deckPos = String(idx - activeIdx);
            }
          });
        }

        /* B. Línea central revelada en Principio y Final */
        const aRect = arcTimeline.getBoundingClientRect();
        const anchorY = window.innerHeight * 0.62;
        const aProgress = aRect.height > 0 ? clamp01((anchorY - aRect.top) / aRect.height) : 0;
        arcTimeline.style.setProperty("--timeline-progress", aProgress.toFixed(4));

        arcItems.forEach((item) => {
          const iRect = item.getBoundingClientRect();
          if (iRect.top <= anchorY + 40) {
            item.classList.add("is-shown");
          }
        });

        /* C. Pantalla blanca de despedida */
        const fRect = finaleTrack.getBoundingClientRect();
        const fScrollable = Math.max(1, finaleTrack.offsetHeight - window.innerHeight);
        const fProgress = clamp01(-fRect.top / fScrollable);

        const wipe = mapRange(fProgress, 0.0, 0.36);
        const fAlpha = mapRange(fProgress, 0.28, 0.62);
        const fY = (1 - fAlpha) * 26;

        finaleTrack.style.setProperty("--story-wipe", wipe.toFixed(4));
        finaleTrack.style.setProperty("--story-farewell-alpha", fAlpha.toFixed(4));
        finaleTrack.style.setProperty("--story-farewell-y", fY.toFixed(1) + "px");
        backBtn.classList.toggle("is-ready", fAlpha > 0.25);
      };

      const onStoryScroll = () => {
        if (!tickingStory) {
          tickingStory = true;
          window.requestAnimationFrame(syncStoryScroll);
        }
      };

      window.addEventListener("scroll", onStoryScroll, { passive: true });
      window.addEventListener("resize", onStoryScroll, { passive: true });
      window.requestAnimationFrame(syncStoryScroll);

      activeStoryCleanup = () => {
        window.removeEventListener("scroll", onStoryScroll);
        window.removeEventListener("resize", onStoryScroll);
      };
    }
  }

  function showGallery(pushHash) {
    if (!galleryView || !storyView) return;
    cleanupStoryScroll();
    storyView.hidden = true;
    galleryView.hidden = false;
    if (backToGalleryTop) backToGalleryTop.hidden = true;
    const quickNav = byId("yearQuickNav");
    if (quickNav) quickNav.hidden = false;

    if (pushHash && window.location.hash) {
      history.pushState({}, "", window.location.pathname);
    }

    const hnSection = byId("hasta-nunca");
    if (pushHash && hnSection) {
      hnSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  if (backToGalleryTop) {
    backToGalleryTop.addEventListener("click", () => showGallery(true));
  }

  function syncFromHash() {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (stories.some((s) => s.id === hash)) {
      openStory(hash, false);
    } else {
      showGallery(false);
      if (hash === "hasta-nunca") {
        const target = byId("hasta-nunca");
        if (target) {
          window.requestAnimationFrame(() => {
            target.scrollIntoView({ behavior: "auto" });
          });
        }
      }
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  window.addEventListener("popstate", syncFromHash);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && storyView && !storyView.hidden) {
      showGallery(true);
    }
  });

  /* Transiciones orgánicas tipo slime / nieve cayendo por gravedad en la vista principal */
  const dripDividers = document.querySelectorAll("[data-drip-fill]");
  dripDividers.forEach((divider, dIdx) => {
    const fill = divider.getAttribute("data-drip-fill") || "#09090E";
    populateDripDivider(divider, fill, dIdx);
  });

  if (!reducedMotionYear) {
    let lastY = window.scrollY;
    let slimeTimer = 0;
    const rootStyle = document.documentElement.style;

    window.addEventListener(
      "scroll",
      () => {
        const delta = window.scrollY - lastY;
        lastY = window.scrollY;
        const pull = delta > 0 ? Math.min(0.14, delta * 0.0028) : 0;
        rootStyle.setProperty("--slime-stretch", (1 + pull).toFixed(3));
        window.clearTimeout(slimeTimer);
        slimeTimer = window.setTimeout(() => {
          rootStyle.setProperty("--slime-stretch", "1");
        }, 160);
      },
      { passive: true }
    );
  }

  /* Video resumen 2026: fotograma inicial en "2026" (2.8s) y reproducción automática al entrar en vista */
  const summaryVideo = byId("yearSummaryVideo");
  if (summaryVideo) {
    const PREVIEW_TIME = 2.8;
    let isVisible = false;
    let userPaused = false;

    const setPreviewFrame = () => {
      if (summaryVideo.readyState >= 1 && summaryVideo.currentTime < 0.2) {
        try {
          summaryVideo.currentTime = PREVIEW_TIME;
        } catch (err) {
          /* Algunos navegadores bloquean seek antes de decodificar; #t=2.8 actúa como respaldo */
        }
      }
    };

    summaryVideo.addEventListener("loadedmetadata", setPreviewFrame, { once: true });
    if (summaryVideo.readyState >= 1) setPreviewFrame();

    summaryVideo.addEventListener("pause", () => {
      if (isVisible) userPaused = true;
    });
    summaryVideo.addEventListener("play", () => {
      userPaused = false;
    });

    if (!reducedMotionYear && "IntersectionObserver" in window) {
      const videoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              if (!userPaused) {
                summaryVideo.muted = true;
                summaryVideo.play().catch(() => {});
              }
            } else if (!summaryVideo.paused) {
              summaryVideo.pause();
            }
          });
        },
        { threshold: 0.35 }
      );
      videoObserver.observe(summaryVideo);
    }
  }

  /* Cierre interactivo con scroll: pantalla blanca -> corazón -> se rompe -> Hasta Nunca + Volver al presente */
  const finaleTrack = byId("hastaNuncaFinale");
  const returnBtn = byId("hnReturnBtn");
  if (finaleTrack) {
    if (reducedMotionYear) {
      finaleTrack.style.setProperty("--wipe", "1");
      finaleTrack.style.setProperty("--heart-alpha", "1");
      finaleTrack.style.setProperty("--heart-scale", "1");
      finaleTrack.style.setProperty("--heart-split", "1");
      finaleTrack.style.setProperty("--phrase-alpha", "1");
      finaleTrack.style.setProperty("--phrase-y", "0px");
      finaleTrack.style.setProperty("--btn-alpha", "1");
      if (returnBtn) returnBtn.classList.add("is-ready");
    } else {
      let finaleTicking = false;

      const updateFinale = () => {
        finaleTicking = false;
        if (galleryView && galleryView.hidden) return;
        const rect = finaleTrack.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        const p = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;

        const wipe = mapRange(p, 0.0, 0.28);
        const heartAlpha = mapRange(p, 0.22, 0.36);
        const heartScale = 0.72 + mapRange(p, 0.22, 0.42) * 0.28;
        const heartSplit = mapRange(p, 0.46, 0.76);
        const phraseAlpha = mapRange(p, 0.68, 0.86);
        const phraseY = (1 - phraseAlpha) * 24;
        const btnAlpha = mapRange(p, 0.82, 0.96);

        finaleTrack.style.setProperty("--wipe", wipe.toFixed(4));
        finaleTrack.style.setProperty("--heart-alpha", heartAlpha.toFixed(4));
        finaleTrack.style.setProperty("--heart-scale", heartScale.toFixed(4));
        finaleTrack.style.setProperty("--heart-split", heartSplit.toFixed(4));
        finaleTrack.style.setProperty("--phrase-alpha", phraseAlpha.toFixed(4));
        finaleTrack.style.setProperty("--phrase-y", phraseY.toFixed(1) + "px");
        finaleTrack.style.setProperty("--btn-alpha", btnAlpha.toFixed(4));

        if (returnBtn) {
          returnBtn.classList.toggle("is-ready", btnAlpha > 0.25);
        }
      };

      const onFinaleScroll = () => {
        if (!finaleTicking) {
          finaleTicking = true;
          window.requestAnimationFrame(updateFinale);
        }
      };

      window.addEventListener("scroll", onFinaleScroll, { passive: true });
      window.addEventListener("resize", onFinaleScroll, { passive: true });
      updateFinale();
    }
  }

  renderGallery();
  syncFromHash();
})();
