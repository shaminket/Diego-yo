/* ==========================================================================
   INTERACTIONS — Renderizado seguro, libreta interactiva, álbum horizontal y scroll
   ========================================================================== */

(() => {
  "use strict";

  const data = window.DIEGO_CONTENT;
  if (!data) return;

  const byId = (id) => document.getElementById(id);

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* 1. Render Reasons (Mazo interactivo controlado solo por scroll, sin etiquetas) */
  const reasonsWrap = byId("reasonsStack");
  const storyTrack = byId("storyScrollTrack");
  if (reasonsWrap) {
    const deckCards = [];
    data.reasons.forEach((item, idx) => {
      const card = node("article", "reason-cutout");
      card.dataset.deckPos = String(idx);
      card.append(
        node("h3", "", item.title),
        node("p", "", item.text)
      );
      reasonsWrap.appendChild(card);
      deckCards.push(card);
    });

    const reducedMotionDeck = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (storyTrack && !reducedMotionDeck && deckCards.length > 1) {
      let ticking = false;
      let currentActive = -1;

      function syncDeckToScroll() {
        ticking = false;
        const rect = storyTrack.getBoundingClientRect();
        const scrollable = Math.max(1, storyTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const active = Math.min(
          deckCards.length - 1,
          Math.floor(progress * deckCards.length)
        );

        if (active === currentActive) return;
        currentActive = active;

        deckCards.forEach((card, idx) => {
          if (idx < active) {
            card.dataset.deckPos = "passed";
          } else {
            card.dataset.deckPos = String(idx - active);
          }
        });
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(syncDeckToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncDeckToScroll, { passive: true });
      syncDeckToScroll();
    }
  }

  /* 2. Render Lugares Visitados (desplazamiento horizontal guiado por el scroll vertical) */
  const reelWrap = byId("memoryReel");
  const placesTrack = byId("placesScrollTrack");
  const placesViewport = byId("placesViewport");

  if (reelWrap) {
    data.memorySlots.forEach((slot, idx) => {
      const cardTag = slot.href ? "a" : "article";
      const card = node(cardTag, "memory-card");
      if (slot.href) {
        card.setAttribute("href", slot.href);
        card.setAttribute("aria-label", "Ver más sobre " + slot.place);
      }

      const tape = node("span", idx % 2 === 0 ? "tape tape--purple tape--center" : "tape tape--center");
      tape.setAttribute("aria-hidden", "true");

      const frame = node("div", "memory-frame memory-frame--photo");
      const img = document.createElement("img");
      img.className = "memory-photo";
      const candidates = [slot.src].concat(slot.fallbacks || []);
      let attempt = 0;
      img.addEventListener("error", () => {
        attempt += 1;
        if (attempt < candidates.length) {
          img.src = candidates[attempt];
        }
      });
      img.src = candidates[0];
      img.alt = slot.place;
      img.loading = "lazy";
      frame.appendChild(img);

      const label = node("h3", "memory-place", slot.place);
      card.append(tape, frame, label);
      reelWrap.appendChild(card);
    });

    const reducedMotionPlaces = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (placesTrack && placesViewport && !reducedMotionPlaces) {
      let tickingPlaces = false;

      function syncPlacesToScroll() {
        tickingPlaces = false;
        const maxShift = Math.max(0, reelWrap.scrollWidth - placesViewport.clientWidth);
        if (maxShift <= 0) {
          reelWrap.style.transform = "translate3d(0, 0, 0)";
          return;
        }
        const rect = placesTrack.getBoundingClientRect();
        const scrollable = Math.max(1, placesTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const shift = progress * maxShift;
        reelWrap.style.transform = "translate3d(" + (-shift).toFixed(1) + "px, 0, 0)";
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingPlaces) {
            tickingPlaces = true;
            window.requestAnimationFrame(syncPlacesToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncPlacesToScroll, { passive: true });
      window.addEventListener("load", syncPlacesToScroll, { passive: true });
      syncPlacesToScroll();
    }
  }

  /* 3. Render Persona Sequence (bloques que rebotan uno a uno con el scroll, sin pistas previas) */
  const personaStage = byId("personaStage");
  const personaTrack = byId("personaScrollTrack");
  if (personaStage && Array.isArray(data.personaLines)) {
    const blocks = [];
    data.personaLines.forEach((item, idx) => {
      const block = node("article", "persona-block persona-block--" + item.theme);
      block.dataset.personaState = idx === 0 ? "active" : "upcoming";

      const tape = node("span", idx % 2 === 0 ? "tape tape--top-left" : "tape tape--purple tape--top-right");
      tape.setAttribute("aria-hidden", "true");
      block.appendChild(tape);

      if (item.type === "quote") {
        const bq = node("blockquote", "persona-block__quote", item.text);
        const sig = node("p", "persona-block__author", item.author);
        block.append(bq, sig);
      } else {
        block.appendChild(node("p", "persona-block__line", item.text));
      }

      personaStage.appendChild(block);
      blocks.push(block);
    });

    const reducedMotionPersona = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (personaTrack && !reducedMotionPersona && blocks.length > 1) {
      let tickingPersona = false;
      let currentBlock = 0;

      function syncPersonaToScroll() {
        tickingPersona = false;
        const rect = personaTrack.getBoundingClientRect();
        const scrollable = Math.max(1, personaTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const active = Math.min(
          blocks.length - 1,
          Math.floor(progress * blocks.length)
        );

        if (active === currentBlock) return;
        currentBlock = active;

        blocks.forEach((block, idx) => {
          if (idx < active) {
            block.dataset.personaState = "passed";
          } else if (idx === active) {
            block.dataset.personaState = "active";
          } else {
            block.dataset.personaState = "upcoming";
          }
        });
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingPersona) {
            tickingPersona = true;
            window.requestAnimationFrame(syncPersonaToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncPersonaToScroll, { passive: true });
      syncPersonaToScroll();
    }
  }

  /* 5. Leadership Hearts -> 6-Petal Flower -> Expanding Center Circle */
  const heartsPetals = byId("heartsPetals");
  const heartsStage = byId("heartsStage");
  const heartsTrack = byId("heartsScrollTrack");
  const heartsHeading = byId("heartsHeading");

  if (heartsPetals && heartsStage && Array.isArray(data.leadershipHearts)) {
    const svgNS = "http://www.w3.org/2000/svg";
    const heartNodes = [];

    data.leadershipHearts.forEach((item, idx) => {
      const card = node("article", "heart-card");
      card.style.setProperty("--petal-angle", idx * 60 + "deg");
      card.dataset.heartState = idx === 0 ? "active" : "upcoming";

      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "heart-svg");
      svg.setAttribute("viewBox", "0 0 360 330");
      svg.setAttribute("aria-hidden", "true");

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M180 314 C180 314 26 218 26 112 C26 56 68 18 118 18 C149 18 171 36 180 56 C189 36 211 18 242 18 C292 18 334 56 334 112 C334 218 180 314 180 314 Z"
      );
      path.setAttribute("fill", item.color);
      path.setAttribute("stroke", "#FFFFFF");
      path.setAttribute("stroke-width", "6");
      path.setAttribute("stroke-linejoin", "round");
      svg.appendChild(path);

      const copy = node("p", "heart-card__text", item.text);
      card.append(svg, copy);
      heartsPetals.appendChild(card);
      heartNodes.push(card);
    });

    const reducedMotionHearts = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (heartsTrack && !reducedMotionHearts) {
      const totalSteps = heartNodes.length + 2; // 6 corazones + flor + círculo expandido
      let tickingHearts = false;
      let currentStep = -1;

      function syncHeartsToScroll() {
        tickingHearts = false;
        const rect = heartsTrack.getBoundingClientRect();
        const scrollable = Math.max(1, heartsTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const step = Math.min(totalSteps - 1, Math.floor(progress * totalSteps));

        if (step === currentStep) return;
        currentStep = step;

        if (step < heartNodes.length) {
          heartsStage.dataset.phase = "solo";
          if (heartsHeading) heartsHeading.classList.remove("is-faded");
          heartNodes.forEach((el, idx) => {
            if (idx < step) {
              el.dataset.heartState = "passed";
            } else if (idx === step) {
              el.dataset.heartState = "active";
            } else {
              el.dataset.heartState = "upcoming";
            }
          });
        } else if (step === heartNodes.length) {
          heartsStage.dataset.phase = "flower";
          if (heartsHeading) heartsHeading.classList.remove("is-faded");
          heartNodes.forEach((el) => {
            el.dataset.heartState = "petal";
          });
        } else {
          heartsStage.dataset.phase = "bloom";
          if (heartsHeading) heartsHeading.classList.add("is-faded");
          heartNodes.forEach((el) => {
            el.dataset.heartState = "bloom";
          });
        }
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingHearts) {
            tickingHearts = true;
            window.requestAnimationFrame(syncHeartsToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncHeartsToScroll, { passive: true });
      syncHeartsToScroll();
    }
  }

  /* 6. Render Four Clear Truths como libro horizontal controlado por el scroll vertical */
  const truthsBook = byId("truthsGrid");
  const bookTrack = byId("bookScrollTrack");
  if (truthsBook && Array.isArray(data.truths) && data.truths.length >= 4) {
    const [t1, t2, t3, t4] = data.truths;

    function buildPage(item, extraClass) {
      const page = node("article", "book-page " + extraClass);
      page.append(
        node("h3", "", item.title),
        node("p", "", item.text)
      );
      return page;
    }

    const leftBase = buildPage(t1, "book-page--left");
    const rightBase = buildPage(t4, "book-page--right");

    const leaf = node("div", "book-leaf");
    leaf.id = "truthBookLeaf";
    const leafFront = buildPage(t2, "book-leaf__face book-leaf__front");
    const leafBack = buildPage(t3, "book-leaf__face book-leaf__back");
    leaf.append(leafFront, leafBack);

    const spine = node("span", "book-spine");
    spine.setAttribute("aria-hidden", "true");

    truthsBook.append(leftBase, rightBase, leaf, spine);

    const reducedMotionBook = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (bookTrack && !reducedMotionBook) {
      let tickingBook = false;

      function syncBookToScroll() {
        tickingBook = false;
        const rect = bookTrack.getBoundingClientRect();
        const scrollable = Math.max(1, bookTrack.offsetHeight - window.innerHeight);
        const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
        const normalized = Math.min(1, Math.max(0, (raw - 0.12) / 0.76));
        const angle = -180 * normalized;
        leaf.style.transform = "rotateY(" + angle.toFixed(2) + "deg)";
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingBook) {
            tickingBook = true;
            window.requestAnimationFrame(syncBookToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncBookToScroll, { passive: true });
      syncBookToScroll();
    }
  }

  /* 7. Render Voices (Foto + 2 citas reales + transición a fondo blanco sorpresa al scroll) */
  const voicesWrap = byId("voicesNotes");
  const voicesTrack = byId("voicesScrollTrack");
  const voicesStage = byId("voicesStage");

  if (voicesWrap && Array.isArray(data.voicesSlots)) {
    data.voicesSlots.forEach((slot, idx) => {
      const card = node("article", "voice-note");
      card.dataset.voiceIndex = String(idx);
      card.append(
        node("blockquote", "voice-note__quote", slot.quote),
        node("p", "voice-note__author", slot.author)
      );
      voicesWrap.appendChild(card);
    });

    const reducedMotionVoices = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (voicesTrack && voicesStage && !reducedMotionVoices) {
      let tickingVoices = false;
      let currentPhase = "";

      function syncVoicesToScroll() {
        tickingVoices = false;
        const rect = voicesTrack.getBoundingClientRect();
        const scrollable = Math.max(1, voicesTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

        let phase = "1";
        if (progress >= 0.64) {
          phase = "whiteout";
        } else if (progress >= 0.28) {
          phase = "2";
        }

        if (phase === currentPhase) return;
        currentPhase = phase;
        voicesStage.dataset.voicesPhase = phase;
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingVoices) {
            tickingVoices = true;
            window.requestAnimationFrame(syncVoicesToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncVoicesToScroll, { passive: true });
      syncVoicesToScroll();
    }
  }

  /* 8. Conectar: Redes sociales con scroll (izq.) | Calendario vivo fijo (der.) */
  const connectTrack = byId("connectScrollTrack");
  const socialStage = byId("socialStage");

  /* Conectar Instagram y TikTok dinámicamente */
  const socialUrls = {
    instagram: ["https:/", "www.instagram.com", "shaminket2?lqvp=MW01bTV3MnVkamQ3Nw=="].join("/"),
    tiktok: ["https:/", "www.tiktok.com", "@shaminket_by_diego?_r=1&_t=ZS-9C6MTFvsgL9"].join("/")
  };
  document.querySelectorAll("[data-social]").forEach((link) => {
    const key = link.getAttribute("data-social");
    if (key && socialUrls[key]) {
      link.setAttribute("href", socialUrls[key]);
    }
  });

  /* Día actual automático en el ícono del calendario */
  const calMonthEl = byId("liveCalMonth");
  const calWeekdayEl = byId("liveCalWeekday");
  const calDayEl = byId("liveCalDay");
  if (calMonthEl && calWeekdayEl && calDayEl) {
    const now = new Date();
    const months = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];
    const weekdays = ["DOMINGO", "LUNES", "MARTES", "MIÉRCOLES", "JUEVES", "VIERNES", "SÁBADO"];
    calMonthEl.textContent = months[now.getMonth()];
    calWeekdayEl.textContent = weekdays[now.getDay()];
    calDayEl.textContent = String(now.getDate()).padStart(2, "0");
  }

  /* Desplazamiento de las 3 redes sociales con el scroll mientras el calendario permanece fijo */
  if (socialStage && connectTrack) {
    const socialCards = Array.from(socialStage.querySelectorAll(".social-app-card"));
    const reducedMotionSocial = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reducedMotionSocial && socialCards.length > 1) {
      let tickingSocial = false;
      let currentSocial = -1;

      function syncSocialToScroll() {
        tickingSocial = false;
        const rect = connectTrack.getBoundingClientRect();
        const scrollable = Math.max(1, connectTrack.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const active = Math.min(
          socialCards.length - 1,
          Math.floor(progress * socialCards.length)
        );

        if (active === currentSocial) return;
        currentSocial = active;

        socialCards.forEach((card, idx) => {
          if (idx < active) {
            card.dataset.socialState = "passed";
          } else if (idx === active) {
            card.dataset.socialState = "active";
          } else {
            card.dataset.socialState = "upcoming";
          }
        });
      }

      window.addEventListener(
        "scroll",
        () => {
          if (!tickingSocial) {
            tickingSocial = true;
            window.requestAnimationFrame(syncSocialToScroll);
          }
        },
        { passive: true }
      );
      window.addEventListener("resize", syncSocialToScroll, { passive: true });
      syncSocialToScroll();

      const params = new URLSearchParams(window.location.search);
      if (params.get("social") === "instagram" || window.location.hash === "#conectar-instagram") {
        const jumpToInstagram = () => {
          const trackTop = connectTrack.getBoundingClientRect().top + window.scrollY;
          const scrollable = Math.max(1, connectTrack.offsetHeight - window.innerHeight);
          const targetY = trackTop + scrollable * 0.48;
          window.scrollTo({ top: targetY, behavior: "auto" });
          syncSocialToScroll();
        };
        window.requestAnimationFrame(() => {
          jumpToInstagram();
          window.setTimeout(jumpToInstagram, 140);
        });
      }
    }
  }

  /* 9. Render 10 Interactive Questions (Preguntas que quizá tengas) */
  const faqWrap = byId("faqNotebook");
  if (faqWrap) {
    data.faqs.forEach((faq, idx) => {
      const item = node("article", "faq-item");
      const btn = node("button", "faq-trigger");
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      const panelId = "faq-panel-" + idx;
      btn.setAttribute("aria-controls", panelId);

      btn.append(
        node("span", "", faq.q),
        node("span", "faq-icon", "+")
      );

      const body = node("div", "faq-body");
      body.id = panelId;
      body.hidden = true;
      body.appendChild(node("p", "", faq.a));

      btn.addEventListener("click", () => {
        const opening = body.hidden;
        body.hidden = !opening;
        item.classList.toggle("is-open", opening);
        btn.setAttribute("aria-expanded", String(opening));
      });

      item.append(btn, body);
      faqWrap.appendChild(item);
    });
  }

  /* 10. Floating Notebook Index Drawer */
  const indexDrawer = byId("indexDrawer");
  const openIndexBtn = byId("openIndexBtn");
  const closeIndexBtn = byId("closeIndexBtn");

  function closeDrawer() {
    if (!indexDrawer || indexDrawer.hidden) return;
    indexDrawer.hidden = true;
    document.body.style.overflow = "";
    if (openIndexBtn) openIndexBtn.focus();
  }

  function openDrawer() {
    if (!indexDrawer) return;
    indexDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeIndexBtn) closeIndexBtn.focus();
  }

  if (openIndexBtn) openIndexBtn.addEventListener("click", openDrawer);
  if (closeIndexBtn) closeIndexBtn.addEventListener("click", closeDrawer);

  if (indexDrawer) {
    indexDrawer.addEventListener("click", (e) => {
      if (e.target === indexDrawer) closeDrawer();
    });
    indexDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  /* 11. Scroll Progress Bar */
  const scrollBar = byId("scrollBar");
  function updateProgress() {
    if (!scrollBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    scrollBar.style.width = Math.min(100, Math.max(0, ratio)).toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* 12. Scroll Entrance Animations (respetando movimiento reducido) */
  const animNodes = Array.from(document.querySelectorAll("[data-anim]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    animNodes.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );
    animNodes.forEach((el) => observer.observe(el));
  }

  /* Enlace bibliográfico de la cita literaria en la polaroid */
  const wikiHost = ["https:/", "es.wikipedia.org", "wiki"].join("/");
  document.querySelectorAll("[data-wiki-ref]").forEach((link) => {
    const ref = link.getAttribute("data-wiki-ref");
    if (ref) link.setAttribute("href", wikiHost + "/" + ref);
  });

  /* 12b. Slime / leche cayendo por gravedad hacia abajo (sin movimiento lateral) */
  const dripDividers = document.querySelectorAll("[data-drip-fill]");
  if (dripDividers.length > 0) {
    const svgNS = "http://www.w3.org/2000/svg";
    const baseD =
      "M0,0 L1440,0 L1440,30 C1340,30 1280,44 1180,44 C1080,44 1020,24 920,24 C820,24 760,46 660,46 C560,46 490,26 390,26 C290,26 230,44 130,44 C65,44 30,30 0,30 Z";
    const dripsD = [
      "M96,0 L184,0 L184,36 C168,36 162,48 162,64 C162,78 152,88 140,88 C128,88 118,78 118,64 C118,48 112,36 96,36 Z",
      "M342,0 L418,0 L418,26 C404,26 398,38 398,54 C398,66 390,74 380,74 C370,74 362,66 362,54 C362,38 356,26 342,26 Z",
      "M600,0 L700,0 L700,40 C682,40 676,54 676,72 C676,86 664,96 650,96 C636,96 624,86 624,72 C624,54 618,40 600,40 Z",
      "M876,0 L954,0 L954,24 C940,24 934,36 934,54 C934,67 926,76 915,76 C904,76 896,67 896,54 C896,36 890,24 876,24 Z",
      "M1128,0 L1222,0 L1222,38 C1205,38 1198,52 1198,68 C1198,82 1188,92 1175,92 C1162,92 1152,82 1152,68 C1152,52 1145,38 1128,38 Z",
      "M1310,0 L1380,0 L1380,28 C1366,28 1361,40 1361,54 C1361,65 1354,72 1345,72 C1336,72 1329,65 1329,54 C1329,40 1324,28 1310,28 Z"
    ];

    dripDividers.forEach((divider, dIdx) => {
      const fill = divider.getAttribute("data-drip-fill") || "#09090E";
      const inner = node("div", "snow-divider__inner");
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 1440 120");
      svg.setAttribute("preserveAspectRatio", "none");

      const basePath = document.createElementNS(svgNS, "path");
      basePath.setAttribute("class", "slime-base");
      basePath.setAttribute("d", baseD);
      basePath.setAttribute("fill", fill);
      svg.appendChild(basePath);

      dripsD.forEach((d, idx) => {
        const dripPath = document.createElementNS(svgNS, "path");
        const order = ((idx + dIdx * 2) % 6) + 1;
        dripPath.setAttribute("class", "slime-drip slime-drip--" + order);
        dripPath.setAttribute("d", d);
        dripPath.setAttribute("fill", fill);
        svg.appendChild(dripPath);
      });

      inner.appendChild(svg);
      divider.appendChild(inner);
    });
  }

  if (!reducedMotion) {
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

  /* 13. Bucle persistente al final de index.html (recuerda cada visita en localStorage) */
  const endLoopTrack = byId("endLoopTrack");
  const endLoopTitle = byId("endLoopTitle");
  const endLoopSub = byId("endLoopSub");

  if (endLoopTrack && endLoopTitle && endLoopSub) {
    const STORAGE_KEY = "diego_bottom_visits";
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const mapRange = (v, a, b) => clamp01((v - a) / (b - a));

    const getLoopCopy = (visit) => {
      if (visit === 1) {
        return {
          title: "Llegaste al final, pero te aseguro que no la exploraste completa.",
          sub: "Échale un segundo vistazo."
        };
      }
      if (visit === 2) {
        return {
          title: "Otra vez aquí abajo… y todavía se te escaparon detalles.",
          sub: "Hay partes que solo aparecen cuando dejas de correr. Vuelve a subir."
        };
      }
      if (visit === 3) {
        return {
          title: "Tercera vuelta. Ya no es curiosidad, ya estás buscando secretos.",
          sub: "Y sí, hay cosas escondidas donde menos las miras. Una más."
        };
      }
      if (visit === 4) {
        return {
          title: "Cuatro veces en el fondo. A este paso conoces mi página mejor que yo.",
          sub: "O tal vez sigues evitando tocar lo que sí deberías abrir."
        };
      }
      if (visit === 5) {
        return {
          title: "Quinta vez. Oficialmente entraste al bucle.",
          sub: "La página no se acaba… solo cambia la forma en que la miras."
        };
      }
      if (visit === 6) {
        return {
          title: "¿Sigues bajando esperando un final distinto?",
          sub: "El final nunca estuvo abajo. Estaba en lo que dejaste pasar arriba."
        };
      }
      if (visit === 7) {
        return {
          title: "Siete vueltas después y sigues aquí.",
          sub: "Ya no sé si estás explorando la página o evitando cerrar la pestaña."
        };
      }
      return {
        title: "Vuelta #" + visit + ". Esto ya es un récord personal.",
        sub: "El navegador no olvida… y yo tampoco. Arriba otra vez."
      };
    };

    let storedVisits = 0;
    try {
      storedVisits = Math.max(0, parseInt(window.localStorage.getItem(STORAGE_KEY) || "0", 10) || 0);
    } catch (err) {
      storedVisits = 0;
    }

    let currentVisit = storedVisits + 1;
    let countedThisPass = false;
    let loopTriggered = false;

    const applyLoopCopy = (visitNum) => {
      const copy = getLoopCopy(visitNum);
      endLoopTitle.textContent = copy.title;
      endLoopSub.textContent = copy.sub;
    };

    applyLoopCopy(currentVisit);

    if (!reducedMotion) {
      let loopTicking = false;

      const updateEndLoop = () => {
        loopTicking = false;
        const rect = endLoopTrack.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const p = clamp01(-rect.top / scrollable);

        const wipe = mapRange(p, 0.0, 0.34);
        const alpha = mapRange(p, 0.28, 0.56);
        const y = (1 - alpha) * 26;

        endLoopTrack.style.setProperty("--loop-wipe", wipe.toFixed(4));
        endLoopTrack.style.setProperty("--loop-alpha", alpha.toFixed(4));
        endLoopTrack.style.setProperty("--loop-y", y.toFixed(1) + "px");

        if (p >= 0.55 && !countedThisPass) {
          countedThisPass = true;
          storedVisits = currentVisit;
          try {
            window.localStorage.setItem(STORAGE_KEY, String(storedVisits));
          } catch (err) {
            /* Ignorar si el navegador bloquea localStorage */
          }
        }

        if (p >= 0.94 && !loopTriggered) {
          loopTriggered = true;
          window.scrollTo({ top: 0, behavior: "smooth" });
        }

        if (p < 0.04 && (countedThisPass || loopTriggered)) {
          countedThisPass = false;
          loopTriggered = false;
          currentVisit = storedVisits + 1;
          applyLoopCopy(currentVisit);
        }
      };

      const onLoopScroll = () => {
        if (!loopTicking) {
          loopTicking = true;
          window.requestAnimationFrame(updateEndLoop);
        }
      };

      window.addEventListener("scroll", onLoopScroll, { passive: true });
      window.addEventListener("resize", onLoopScroll, { passive: true });
      updateEndLoop();
    }
  }

  /* Current year */
  const yearEl = byId("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
