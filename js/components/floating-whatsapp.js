/**
 * =========================================================
 * WHATSAPP FLUTUANTE — Visibilidade inteligente
 * ---------------------------------------------------------
 * CSS já observa body.sidebar-open criado pelo Sidebar.
 * Este módulo adiciona body.contact-in-view quando o CTA final
 * entra na tela, evitando dois botões de WhatsApp simultâneos.
 * =========================================================
 */
(function () {
  "use strict";

  function initFloatingWhatsapp() {
    const button = document.querySelector("[data-floating-whatsapp]");
    const contact = document.querySelector("[data-contact-editorial]");

    if (!button) return;

    if (!contact || !("IntersectionObserver" in window)) {
      document.body.classList.remove("contact-in-view");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle(
          "contact-in-view",
          entry.isIntersecting && entry.intersectionRatio >= 0.12
        );
      },
      {
        threshold: [0, 0.12, 0.3],
      }
    );

    observer.observe(contact);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFloatingWhatsapp, {
      once: true,
    });
  } else {
    initFloatingWhatsapp();
  }
})();
