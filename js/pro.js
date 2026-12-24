/* ==========================================================================
   DIEGO PERIAÑEZ — INTERACCIONES PROFESIONALES
   Contadores vivos, Modo Aniversario del 20 de mayo, enlaces oficiales y menú.
   ========================================================================== */

(() => {
  "use strict";

  const cfg = window.DIEGO_SITE_CONFIG || {};
  const links = cfg.links || {};

  /* 1. Enlaces externos oficiales desde configuración centralizada */
  document.querySelectorAll("[data-ext-link]").forEach((el) => {
    const key = el.getAttribute("data-ext-link");
    if (key && links[key]) {
      el.setAttribute("href", links[key]);
    }
  });

  /* 2. Cálculo exacto de años transcurridos desde una fecha YYYY-MM-DD */
  function yearsSince(isoDate) {
    const parts = (isoDate || "").split("-").map(Number);
    if (parts.length !== 3) return 0;
    const [y, m, d] = parts;
    const now = new Date();
    let years = now.getFullYear() - y;
    const monthDiff = now.getMonth() + 1 - m;
    if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < d)) {
      years -= 1;
    }
    return Math.max(0, years);
  }

  const dates = cfg.dates || {};
  const ageEl = document.getElementById("metricAge");
  const shamynketEl = document.getElementById("metricShamynket");
  const aiEl = document.getElementById("metricAi");
  const ageInlineEl = document.getElementById("aboutAgeInline");
  const yearEl = document.getElementById("footerYear");

  const age = yearsSince(dates.birth || "2011-02-12");
  const shamynketYears = yearsSince(dates.shamynketOrigin || "2021-05-20");
  const aiYears = yearsSince(dates.aiDailyStart || "2022-11-30");

  if (ageEl) ageEl.textContent = String(age);
  if (shamynketEl) shamynketEl.textContent = String(shamynketYears);
  if (aiEl) aiEl.textContent = String(aiYears);
  if (ageInlineEl) ageInlineEl.textContent = String(age);
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 3. Modo Aniversario automático el 20 de mayo (o vista previa ?aniversario=1) */
  const anniversaryBar = document.getElementById("anniversaryBar");
  if (anniversaryBar) {
    const now = new Date();
    const params = new URLSearchParams(window.location.search);
    const ann = cfg.anniversary || { month: 5, day: 20 };
    const isMay20 = now.getMonth() + 1 === ann.month && now.getDate() === ann.day;
    const forcePreview = params.get("aniversario") === "1";

    if (isMay20 || forcePreview) {
      anniversaryBar.hidden = false;
    }
  }

  /* 4. Navegación móvil */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });
  }

  /* 5. Aparición sutil al hacer scroll */
  const revealNodes = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((n) => n.classList.add("is-visible"));
  } else if (revealNodes.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -24px 0px" }
    );
    revealNodes.forEach((n) => observer.observe(n));
  }

  /* 6. Modal interactivo: Luchynk en desarrollo */
  const luchynkModal = document.getElementById("luchynkModal");
  const luchynkCard = document.getElementById("luchynkCard");
  if (luchynkModal) {
    const closeModal = () => {
      luchynkModal.hidden = true;
      document.body.style.overflow = "";
    };

    const openModal = () => {
      if (luchynkCard) luchynkCard.classList.add("is-active");
      luchynkModal.hidden = false;
      document.body.style.overflow = "hidden";
    };

    document.querySelectorAll("[data-open-luchynk]").forEach((btn) => {
      btn.addEventListener("click", openModal);
    });

    luchynkModal.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !luchynkModal.hidden) closeModal();
    });
  }
})();
