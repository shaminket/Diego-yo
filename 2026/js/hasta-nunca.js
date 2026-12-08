/* ==========================================================================
   HASTA NUNCA 2026 — Motor interactivo de galería y diario personal
   Soporta navegación por tarjetas, rutas #gelsy/#yolo/#luciana y teclado.
   ========================================================================== */

(() => {
  "use strict";

  const stories = window.HASTA_NUNCA_STORIES || [];
  if (!stories.length) return;

  const byId = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function makeSvgIcon(motif) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "20");
    svg.setAttribute("height", "20");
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

  const galleryView = byId("galleryView");
  const storyView = byId("storyView");
  const coversGrid = byId("coversGrid");
  const backToGalleryTop = byId("backToGalleryTop");

  /* Render Gallery Cards (3 Instagram-style clickable covers) */
  function renderGallery() {
    if (!coversGrid) return;
    coversGrid.replaceChildren();

    stories.forEach((story) => {
      const card = el("button", "cover-card");
      card.type = "button";
      card.dataset.theme = story.id;
      card.setAttribute("aria-label", "Abrir la historia de " + story.name);

      const media = el("div", "cover-card__media");
      const img = el("img", "cover-card__img");
      img.src = story.cover;
      img.alt = story.coverAlt;
      img.loading = "eager";

      const badge = el("span", "cover-card__index mono", "HISTORIA " + story.index);
      media.append(img, badge);

      const body = el("div", "cover-card__body");
      const meta = el("div", "cover-card__meta mono");
      meta.append(
        el("span", "", story.relation),
        el("span", "", story.period)
      );

      const name = el("h2", "cover-card__name", story.name);
      const teaser = el("p", "cover-card__teaser", story.teaser);
      const openCue = el("span", "cover-card__open", "Abrir recuerdo →");

      body.append(meta, name, teaser, openCue);
      card.append(media, body);
      card.addEventListener("click", () => openStory(story.id, true));
      coversGrid.appendChild(card);
    });
  }

  /* Render Individual Story Diary */
  function openStory(storyId, pushHash) {
    const story = stories.find((s) => s.id === storyId);
    if (!story || !storyView || !galleryView) return;

    storyView.dataset.story = story.id;
    storyView.replaceChildren();

    /* 1. Story Hero */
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
    const badges = el("div", "story-badges mono");
    badges.append(
      el("span", "story-badge", "HISTORIA " + story.index),
      el("span", "story-badge", story.relation),
      el("span", "story-badge", story.period)
    );

    const nameEl = el("h1", "story-name", story.name);
    const moodEl = el("p", "story-mood-note", story.direction);

    const quoteBox = el("blockquote", "memory-quote");
    quoteBox.append(
      el("span", "memory-quote__label mono", "FRASE QUE QUEDÓ EN MI MEMORIA"),
      el("p", "memory-quote__text", story.quote),
      el("p", "memory-quote__note", story.quoteNote)
    );

    copy.append(badges, nameEl, moodEl, quoteBox);
    heroGrid.append(poster, copy);
    heroContainer.appendChild(heroGrid);
    hero.appendChild(heroContainer);

    /* 2. Chapters */
    const chaptersWrap = el("div", "container story-chapters fade-in");
    const grid = el("div", "chapter-grid");

    /* Card: Lo que aprendí */
    const lessonCard = el("article", "chapter-card chapter-card--accent");
    const lessonHead = el("div", "chapter-head");
    lessonHead.append(
      el("span", "chapter-kicker mono", "01 · APRENDIZAJE"),
      el("span", "chapter-icon")
    );
    lessonHead.lastChild.appendChild(makeSvgIcon(story.motif));
    lessonCard.append(
      lessonHead,
      el("h2", "chapter-title", story.lessonTitle),
      el("p", "chapter-body", story.lesson)
    );

    /* Card: La mejor anécdota */
    const anecdoteCard = el("article", "chapter-card");
    const anecdoteHead = el("div", "chapter-head");
    anecdoteHead.append(el("span", "chapter-kicker mono", "02 · EL MEJOR DÍA"));
    anecdoteCard.append(
      anecdoteHead,
      el("h2", "chapter-title", story.anecdoteTitle),
      el("p", "chapter-body", story.anecdote)
    );

    /* Card: Una primera vez + datos clave */
    const firstCard = el("article", "chapter-card chapter-card--full");
    const firstHead = el("div", "chapter-head");
    firstHead.append(el("span", "chapter-kicker mono", "03 · UNA PRIMERA VEZ"));
    const stampsRow = el("div", "memory-stamp-row");
    story.stamps.forEach((st) => {
      const box = el("div", "memory-stamp");
      box.append(el("span", "mono", st.label), el("strong", "", st.value));
      stampsRow.appendChild(box);
    });
    firstCard.append(
      firstHead,
      el("h2", "chapter-title", story.firstTimeTitle),
      el("p", "chapter-body", story.firstTime),
      stampsRow
    );

    grid.append(lessonCard, anecdoteCard, firstCard);

    /* 3. Interactive Timeline: Principio y Final */
    const arcSec = el("section", "arc-section");
    arcSec.append(
      el("span", "chapter-kicker mono", "04 · PRINCIPIO Y FINAL"),
      el("h2", "chapter-title", "Nuestra primera y última vez")
    );

    const arcSwitch = el("div", "arc-switch");
    arcSwitch.setAttribute("role", "tablist");
    const tabAll = el("button", "arc-tab is-active", "Ver ambos");
    tabAll.type = "button";
    const tabStart = el("button", "arc-tab", "El principio");
    tabStart.type = "button";
    const tabEnd = el("button", "arc-tab", "El final");
    tabEnd.type = "button";
    arcSwitch.append(tabAll, tabStart, tabEnd);

    const arcPanels = el("div", "arc-panels");
    const startBox = el("article", "arc-box is-highlighted");
    startBox.append(
      el("span", "arc-box__label mono", story.beginningLabel),
      el("p", "", story.beginning)
    );
    const endBox = el("article", "arc-box");
    endBox.append(
      el("span", "arc-box__label mono", story.endingLabel),
      el("p", "", story.ending)
    );
    arcPanels.append(startBox, endBox);

    function setArcFocus(mode) {
      [tabAll, tabStart, tabEnd].forEach((b) => b.classList.remove("is-active"));
      if (mode === "start") {
        tabStart.classList.add("is-active");
        startBox.hidden = false;
        endBox.hidden = true;
        startBox.classList.add("is-highlighted");
      } else if (mode === "end") {
        tabEnd.classList.add("is-active");
        startBox.hidden = true;
        endBox.hidden = false;
        endBox.classList.add("is-highlighted");
      } else {
        tabAll.classList.add("is-active");
        startBox.hidden = false;
        endBox.hidden = false;
        startBox.classList.add("is-highlighted");
        endBox.classList.remove("is-highlighted");
      }
    }

    tabAll.addEventListener("click", () => setArcFocus("all"));
    tabStart.addEventListener("click", () => setArcFocus("start"));
    tabEnd.addEventListener("click", () => setArcFocus("end"));

    arcSec.append(arcSwitch, arcPanels);

    /* 4. Despedida Final */
    const farewell = el("section", "farewell-box");
    farewell.append(
      el("span", "mono", "05 · DESPEDIDA"),
      el("h2", "farewell-box__title", story.farewellTitle),
      el("p", "farewell-box__text", story.farewell),
      el("p", "farewell-box__sig", "— Diego · Hasta Nunca 2026")
    );

    /* 5. Bottom Navigation (regresar a galería + otras historias sin orden forzado) */
    const footerNav = el("nav", "story-footer-nav");
    footerNav.setAttribute("aria-label", "Navegación entre historias");

    const backBtn = el("button", "hn-pill-btn hn-pill-btn--primary", "← Volver a las tres historias");
    backBtn.type = "button";
    backBtn.addEventListener("click", () => showGallery(true));

    const othersWrap = el("div", "other-stories");
    stories
      .filter((s) => s.id !== story.id)
      .forEach((other) => {
        const btn = el("button", "hn-pill-btn", "Leer: " + other.shortName + " →");
        btn.type = "button";
        btn.addEventListener("click", () => openStory(other.id, true));
        othersWrap.appendChild(btn);
      });

    footerNav.append(backBtn, othersWrap);
    chaptersWrap.append(grid, arcSec, farewell, footerNav);

    storyView.append(hero, chaptersWrap);

    galleryView.hidden = true;
    storyView.hidden = false;
    if (backToGalleryTop) backToGalleryTop.hidden = false;

    if (pushHash) {
      history.pushState({ storyId: story.id }, "", "#" + story.id);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showGallery(pushHash) {
    if (!galleryView || !storyView) return;
    storyView.hidden = true;
    galleryView.hidden = false;
    if (backToGalleryTop) backToGalleryTop.hidden = true;

    if (pushHash && window.location.hash) {
      history.pushState({}, "", window.location.pathname);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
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
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  window.addEventListener("popstate", syncFromHash);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && storyView && !storyView.hidden) {
      showGallery(true);
    }
  });

  renderGallery();
  syncFromHash();
})();
