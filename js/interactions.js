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

  /* 1. Render Reasons (Beneficios traducidos a razones personales) */
  const reasonsWrap = byId("reasonsStack");
  if (reasonsWrap) {
    data.reasons.forEach((item) => {
      const card = node("article", "reason-cutout");
      card.append(
        node("span", "mono-tag", item.tag),
        node("h3", "", item.title),
        node("p", "", item.text)
      );
      reasonsWrap.appendChild(card);
    });
  }

  /* 2. Render Horizontal Memory Reel (Imágenes y videos) */
  const reelWrap = byId("memoryReel");
  if (reelWrap) {
    data.memorySlots.forEach((slot, idx) => {
      const card = node("article", "memory-card");

      const tape = node("span", idx % 2 === 0 ? "tape tape--purple tape--center" : "tape tape--center");
      tape.setAttribute("aria-hidden", "true");

      const frame = node("div", "memory-frame");
      frame.append(
        node("span", "mono-tag", slot.type),
        node("span", "hand-note", slot.label)
      );

      card.append(
        tape,
        frame,
        node("h3", "", slot.title),
        node("p", "", slot.note)
      );
      reelWrap.appendChild(card);
    });
  }

  const reelPrev = byId("reelPrev");
  const reelNext = byId("reelNext");
  if (reelWrap && reelPrev && reelNext) {
    reelPrev.addEventListener("click", () => {
      reelWrap.scrollBy({ left: -340, behavior: "smooth" });
    });
    reelNext.addEventListener("click", () => {
      reelWrap.scrollBy({ left: 340, behavior: "smooth" });
    });
  }

  /* 3. Render Facets (Características integradas) */
  const facetsWrap = byId("facetsBoard");
  if (facetsWrap) {
    data.facets.forEach((facet) => {
      const card = node("article", "facet-card");
      card.append(
        node("span", "mono-tag", facet.tag),
        node("h3", "", facet.title),
        node("p", "", facet.text)
      );
      facetsWrap.appendChild(card);
    });
  }

  /* 4. Interactive "Una mirada a mi mundo" drawer */
  const worldBtn = byId("worldToggleBtn");
  const worldBox = byId("worldRevealBox");
  if (worldBtn && worldBox) {
    worldBtn.addEventListener("click", () => {
      const isOpen = !worldBox.hidden;
      worldBox.hidden = isOpen;
      worldBtn.setAttribute("aria-expanded", String(!isOpen));
      worldBtn.textContent = isOpen ? "Abrir una mirada a mi mundo →" : "Cerrar mirada a mi mundo ↑";
    });
  }

  /* 5. Leadership Notebook Tabs (Liderar también es saber escuchar) */
  const leaderTabs = byId("leaderTabs");
  const leaderTag = byId("leaderTag");
  const leaderTitle = byId("leaderTitle");
  const leaderText = byId("leaderText");

  function selectLeader(index) {
    const item = data.leadership[index];
    if (!item || !leaderTabs) return;
    Array.from(leaderTabs.children).forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    leaderTag.textContent = item.tag;
    leaderTitle.textContent = item.title;
    leaderText.textContent = item.text;
  }

  if (leaderTabs) {
    data.leadership.forEach((item, idx) => {
      const btn = node("button", "leader-tab");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.append(
        node("span", "", item.title),
        node("span", "mono-tag", "0" + (idx + 1))
      );
      btn.addEventListener("click", () => selectLeader(idx));
      leaderTabs.appendChild(btn);
    });
    selectLeader(0);
  }

  /* 6. Render Four Clear Truths (Objeciones traducidas) */
  const truthsWrap = byId("truthsGrid");
  if (truthsWrap) {
    data.truths.forEach((item) => {
      const card = node("article", "truth-card");
      card.append(
        node("span", "mono-tag", item.tag),
        node("h3", "", item.title),
        node("p", "", item.text)
      );
      truthsWrap.appendChild(card);
    });
  }

  /* 7. Render Voices Slots (Prueba social preparada sin inventar citas) */
  const voicesWrap = byId("voicesNotes");
  if (voicesWrap) {
    data.voicesSlots.forEach((slot) => {
      const card = node("article", "voice-note");
      card.append(
        node("span", "mono-tag", slot.tag),
        node("p", "", slot.text)
      );
      voicesWrap.appendChild(card);
    });
  }

  /* 8. Render 5-Step Exploration Path */
  const stepsWrap = byId("stepsPath");
  if (stepsWrap) {
    data.steps.forEach((step) => {
      const li = node("li", "step-card");
      li.append(
        node("span", "step-num", step.num),
        node("h3", "", step.title),
        node("p", "", step.text)
      );
      stepsWrap.appendChild(li);
    });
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

  /* Current year */
  const yearEl = byId("footerYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
