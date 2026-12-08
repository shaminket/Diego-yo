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
})();
