/* ==========================================================================
   BOTÓN FLOTANTE TEMPORAL: ÁRBOL 2026 (activo hasta el 24 de diciembre 2026)
   Inicialmente muestra solo el ícono de árbol; al hacer scroll se expande
   a "Deja un regalo en mi árbol". Se puede cerrar con un toque.
   ========================================================================== */

(() => {
  "use strict";

  const END_DATE = new Date(2026, 11, 24, 23, 59, 59);
  if (new Date() > END_DATE) return;

  const DISMISS_KEY = "diego_arbol2026_dismissed";
  try {
    if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;
  } catch (err) {
    /* Ignorar si sessionStorage está restringido */
  }

  const currentScript =
    document.currentScript ||
    document.querySelector('script[src*="arbol-fab.js"]');
  const targetHref =
    (currentScript && currentScript.getAttribute("data-arbol-href")) ||
    "./arbol2026/";

  const style = document.createElement("style");
  style.textContent = [
    ".arbol-fab{position:fixed;right:20px;bottom:20px;z-index:9990;display:inline-flex;align-items:center;font-family:var(--font-display,system-ui,-apple-system,sans-serif);}",
    ".arbol-fab__link{display:inline-flex;align-items:center;justify-content:center;height:52px;padding:0 15px;border-radius:999px;background:#7A3DF2;border:2.5px solid #FFFFFF;box-shadow:5px 5px 0 #2457E5;color:#FFFFFF;text-decoration:none;font-weight:700;font-size:0.94rem;line-height:1;transition:transform 0.22s ease,background-color 0.2s ease,padding 0.3s ease;}",
    ".arbol-fab__link:hover,.arbol-fab__link:focus-visible{transform:translateY(-2px);background:#2457E5;box-shadow:5px 5px 0 #7A3DF2;}",
    ".arbol-fab__icon{width:22px;height:22px;flex:0 0 22px;display:block;}",
    ".arbol-fab__label{display:inline-block;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;margin-left:0;transition:max-width 0.36s cubic-bezier(0.22,1,0.36,1),opacity 0.26s ease,margin-left 0.3s ease;}",
    ".arbol-fab.is-expanded .arbol-fab__link{padding:0 18px 0 15px;}",
    ".arbol-fab.is-expanded .arbol-fab__label{max-width:240px;opacity:1;margin-left:9px;}",
    ".arbol-fab__close{position:absolute;top:-7px;right:-7px;width:22px;height:22px;padding:0;border-radius:50%;border:2px solid #FFFFFF;background:#09090E;color:#FFFFFF;font-size:13px;line-height:1;font-weight:700;cursor:pointer;display:grid;place-items:center;transition:transform 0.18s ease,background-color 0.18s ease;}",
    ".arbol-fab__close:hover,.arbol-fab__close:focus-visible{background:#2457E5;transform:scale(1.08);}",
    "@media (max-width:600px){.arbol-fab{right:14px;bottom:14px;}.arbol-fab__link{height:48px;padding:0 13px;font-size:0.86rem;}}",
    "@media (prefers-reduced-motion:reduce){.arbol-fab__link,.arbol-fab__label,.arbol-fab__close{transition:none;}}"
  ].join("");
  document.head.appendChild(style);

  const wrap = document.createElement("div");
  wrap.className = "arbol-fab";
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", "Árbol 2026");

  const link = document.createElement("a");
  link.className = "arbol-fab__link";
  link.href = targetHref;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Deja un regalo en mi árbol");

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "arbol-fab__icon");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");

  const treePath = document.createElementNS(svgNS, "path");
  treePath.setAttribute(
    "d",
    "M12 2.5L6.5 10h2.8L5 16.5h4.5V21h5v-4.5H19L14.7 10h2.8L12 2.5Z"
  );
  treePath.setAttribute("fill", "#FFFFFF");
  svg.appendChild(treePath);

  const label = document.createElement("span");
  label.className = "arbol-fab__label";
  label.textContent = "Deja un regalo en mi árbol";

  link.append(svg, label);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "arbol-fab__close";
  closeBtn.setAttribute("aria-label", "Cerrar botón del árbol");
  closeBtn.textContent = "×";
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    wrap.remove();
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch (err) {
      /* Ignorar */
    }
  });

  wrap.append(link, closeBtn);
  document.body.appendChild(wrap);

  let ticking = false;
  let expanded = false;

  const syncScroll = () => {
    ticking = false;
    const y = window.scrollY;
    if (!expanded && y > 120) {
      expanded = true;
      wrap.classList.add("is-expanded");
    } else if (expanded && y <= 80) {
      expanded = false;
      wrap.classList.remove("is-expanded");
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncScroll);
      }
    },
    { passive: true }
  );
  syncScroll();
})();
