/* ==========================================================================
   YEAR 2026 DATA & VERTICAL ALTERNATING TIMELINE
   Línea del tiempo central vertical (Enero | / | Febrero / Marzo | / | Abril...)
   Lista para recibir la historia real de cada mes sin inventar contenido.
   ========================================================================== */

window.YEAR_2026_ARCHIVE = {
  months: [
    { id: "enero", name: "Enero", num: "01", title: "", story: "", dateNote: "" },
    { id: "febrero", name: "Febrero", num: "02", title: "", story: "", dateNote: "" },
    { id: "marzo", name: "Marzo", num: "03", title: "", story: "", dateNote: "" },
    { id: "abril", name: "Abril", num: "04", title: "", story: "", dateNote: "" },
    { id: "mayo", name: "Mayo", num: "05", title: "", story: "", dateNote: "" },
    { id: "junio", name: "Junio", num: "06", title: "", story: "", dateNote: "" },
    { id: "julio", name: "Julio", num: "07", title: "", story: "", dateNote: "" },
    { id: "agosto", name: "Agosto", num: "08", title: "", story: "", dateNote: "" },
    { id: "septiembre", name: "Septiembre", num: "09", title: "", story: "", dateNote: "" },
    { id: "octubre", name: "Octubre", num: "10", title: "", story: "", dateNote: "" },
    { id: "noviembre", name: "Noviembre", num: "11", title: "", story: "", dateNote: "" },
    { id: "diciembre", name: "Diciembre", num: "12", title: "", story: "", dateNote: "" }
  ],

  /* Cuando quieras sumar fotos reales de 2026, agrega objetos:
     { src: "../assets/tu-foto.jpg", caption: "Título breve", date: "Mes 2026" } */
  photos: []
};

(() => {
  "use strict";

  const archive = window.YEAR_2026_ARCHIVE;
  if (!archive) return;

  const byId = (id) => document.getElementById(id);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* 1. Renderizar Línea del Tiempo Vertical Alternada (Enero | ... | Febrero) */
  const timelineWrap = byId("verticalTimeline");
  if (timelineWrap) {
    timelineWrap.replaceChildren();

    archive.months.forEach((month, idx) => {
      const side = idx % 2 === 0 ? "left" : "right";
      const row = el("article", "v-item v-item--" + side);
      row.dataset.month = month.id;

      const dot = el("span", "v-dot");
      dot.setAttribute("aria-hidden", "true");

      const card = el("div", "v-card");
      const head = el("div", "v-card__head");
      head.append(el("span", "v-card__month", month.name));

      const body = el("div", "v-card__story");
      if (month.story) {
        if (month.title) body.appendChild(el("h3", "v-card__title", month.title));
        body.appendChild(el("p", "v-card__text", month.story));
        if (month.dateNote) body.appendChild(el("span", "mono v-card__date", month.dateNote));
      } else {
        body.appendChild(
          el("p", "v-card__pending", "Historia de " + month.name + " preparada para incorporarse.")
        );
      }

      card.append(head, body);
      row.append(dot, card);
      timelineWrap.appendChild(row);
    });

    /* Revelado progresivo de la línea central y cada mes al hacer scroll */
    const items = Array.from(timelineWrap.querySelectorAll(".v-item"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      timelineWrap.style.setProperty("--timeline-progress", "1");
      items.forEach((item) => item.classList.add("is-shown"));
    } else {
      let ticking = false;

      const updateTimelineReveal = () => {
        ticking = false;
        const rect = timelineWrap.getBoundingClientRect();
        const anchorY = window.innerHeight * 0.62;
        const progress = rect.height > 0 ? Math.min(1, Math.max(0, (anchorY - rect.top) / rect.height)) : 0;
        timelineWrap.style.setProperty("--timeline-progress", progress.toFixed(4));

        items.forEach((item) => {
          const itemRect = item.getBoundingClientRect();
          if (itemRect.top <= anchorY + 36) {
            item.classList.add("is-shown");
          }
        });
      };

      const onTimelineScroll = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateTimelineReveal);
        }
      };

      window.addEventListener("scroll", onTimelineScroll, { passive: true });
      window.addEventListener("resize", onTimelineScroll, { passive: true });
      updateTimelineReveal();
    }
  }

  /* 2. Barra discreta de progreso de lectura */
  const progressBar = byId("yearScrollBar");
  function updateProgress() {
    if (!progressBar) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progressBar.style.width = Math.min(100, Math.max(0, pct)).toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
})();
