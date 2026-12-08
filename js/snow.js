/* ==========================================================================
   SNOW — Copos de nieve discretos en colores sólidos (blanco y azul claro)
   Respeta prefers-reduced-motion y permite pausar manualmente.
   ========================================================================== */

(() => {
  "use strict";

  const canvas = document.getElementById("snowCanvas");
  const toggleBtn = document.getElementById("snowToggleBtn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let running = !reducedMotion;
  let rafId = null;
  let flakes = [];

  const COLORS = ["#FFFFFF", "#EEF0F9", "#6D9BFF", "#B999FF"];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(46, Math.max(18, Math.floor(window.innerWidth / 34)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 2 + Math.random() * 3.2,
      speedY: 0.35 + Math.random() * 0.75,
      driftX: (Math.random() - 0.5) * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      isStar: Math.random() > 0.55
    }));
  }

  function drawFlake(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.angle);
    ctx.strokeStyle = f.color;
    ctx.fillStyle = f.color;

    if (f.isStar) {
      ctx.lineWidth = 1.3;
      const r = f.size * 1.45;
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.moveTo(0, -r);
      ctx.lineTo(0, r);
      ctx.moveTo(-r * 0.7, -r * 0.7);
      ctx.lineTo(r * 0.7, r * 0.7);
      ctx.moveTo(r * 0.7, -r * 0.7);
      ctx.lineTo(-r * 0.7, r * 0.7);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, f.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function step() {
    if (!running) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < flakes.length; i += 1) {
      const f = flakes[i];
      f.y += f.speedY;
      f.x += f.driftX;
      f.angle += f.spin;

      if (f.y > canvas.height + 12) {
        f.y = -10;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 12) f.x = -10;
      if (f.x < -12) f.x = canvas.width + 10;

      drawFlake(f);
    }

    rafId = requestAnimationFrame(step);
  }

  function updateToggleLabel() {
    if (!toggleBtn) return;
    toggleBtn.textContent = running ? "❄ Pausar nieve" : "❄ Activar nieve";
    toggleBtn.setAttribute("aria-pressed", String(running));
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      running = !running;
      if (running) {
        step();
      } else {
        if (rafId) cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      updateToggleLabel();
    });
  }

  window.addEventListener("resize", resize);
  resize();
  updateToggleLabel();
  if (running) step();
})();
