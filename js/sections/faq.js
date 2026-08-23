/**
 * =========================================================
 * 05 / FAQ — Accordion
 * - Uma resposta aberta por vez
 * - Estado ARIA sincronizado
 * - Sem dependências externas
 * =========================================================
 */
(function () {
  "use strict";

  function initFaq() {
    const section = document.querySelector("[data-faq-editorial]");
    if (!section) return;

    const items = [...section.querySelectorAll("[data-faq-item]")];

    function setOpen(targetItem) {
      items.forEach((item) => {
        const trigger = item.querySelector("[data-faq-trigger]");
        const open = item === targetItem;

        item.classList.toggle("is-open", open);
        trigger?.setAttribute("aria-expanded", String(open));
      });
    }

    items.forEach((item) => {
      const trigger = item.querySelector("[data-faq-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", () => {
        const alreadyOpen = item.classList.contains("is-open");

        // Mantém pelo menos uma pergunta aberta.
        if (!alreadyOpen) setOpen(item);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFaq, { once: true });
  } else {
    initFaq();
  }
})();
