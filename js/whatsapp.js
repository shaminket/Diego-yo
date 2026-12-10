(() => {
  "use strict";

  const links = document.querySelectorAll("[data-wa-phone]");
  links.forEach((link) => {
    const phone = (link.getAttribute("data-wa-phone") || "").replace(/\D/g, "");
    const text = link.getAttribute("data-wa-text") || "";
    if (!phone) return;
    const base = ["https:", "", "wa.me", phone].join("/");
    link.href = base + "?text=" + encodeURIComponent(text);
  });

  /* Pantalla blanca "Ya me arrepentí" y salto automático a Instagram en index.html */
  const regretTrack = document.getElementById("waRegretTrack");
  if (!regretTrack) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const mapRange = (v, a, b) => clamp01((v - a) / (b - a));
  let ticking = false;
  let redirected = false;

  const updateRegret = () => {
    ticking = false;
    const rect = regretTrack.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    const p = scrollable > 0 ? clamp01(-rect.top / scrollable) : 0;

    const wipe = mapRange(p, 0.0, 0.36);
    const alpha = mapRange(p, 0.3, 0.58);
    const y = (1 - alpha) * 24;

    regretTrack.style.setProperty("--regret-wipe", wipe.toFixed(4));
    regretTrack.style.setProperty("--regret-alpha", alpha.toFixed(4));
    regretTrack.style.setProperty("--regret-y", y.toFixed(1) + "px");

    if (p >= 0.94 && !redirected) {
      redirected = true;
      window.location.href = "./index.html?social=instagram#conectar";
    }
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateRegret);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateRegret();
})();
