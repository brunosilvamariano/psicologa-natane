/**
 * =========================================================
 * 04 / PROJETOS — LIGHTBOX V13.1
 * ---------------------------------------------------------
 * Correção:
 * - inicializa somente depois que o DOM está disponível;
 * - card inteiro abre a imagem;
 * - seta abre a imagem sem conflito com smooth-scroll;
 * - ← / → navegam;
 * - ×, ESC e clique no backdrop fecham;
 * - bloqueia scroll do fundo enquanto aberto.
 * =========================================================
 */

(function () {
  "use strict";

  function initProjectLightbox() {
    const projects = [
      {
        title: "Acolhimento",
        category: "Segurança · Conforto",
        image: "assets/images/projects/project-01.webp",
      },
      {
        title: "Espaço Lúdico",
        category: "Brincar · Explorar",
        image: "assets/images/projects/project-02.webp",
      },
      {
        title: "Expressão",
        category: "Sentimentos · Comunicação",
        image: "assets/images/projects/project-03.webp",
      },
      {
        title: "Atividades",
        category: "Jogos · Brincadeiras",
        image: "assets/images/projects/project-04.webp",
      },
      {
        title: "Um lugar para ser",
        category: "Leveza · Afeto",
        image: "assets/images/projects/project-05.webp",
      },
    ];

    const modal = document.querySelector("[data-project-lightbox]");
    const cards = [...document.querySelectorAll("[data-project-card]")];

    if (!modal || !cards.length) return;

    const image = modal.querySelector("[data-project-lightbox-image]");
    const title = modal.querySelector("[data-project-lightbox-title]");
    const category = modal.querySelector("[data-project-lightbox-category]");
    const counter = modal.querySelector("[data-project-lightbox-counter]");
    const closeButtons = [...modal.querySelectorAll("[data-project-lightbox-close]")];
    const prev = modal.querySelector("[data-project-lightbox-prev]");
    const next = modal.querySelector("[data-project-lightbox-next]");

    let activeIndex = 0;
    let lastFocused = null;

    function render(index, animate = true) {
      activeIndex = (index + projects.length) % projects.length;
      const project = projects[activeIndex];

      const update = () => {
        image.src = project.image;
        image.alt = project.title;
        title.textContent = project.title;
        category.textContent = project.category;
        counter.textContent =
          `${String(activeIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

        requestAnimationFrame(() => {
          image.classList.remove("is-changing");
        });
      };

      if (animate) {
        image.classList.add("is-changing");
        window.setTimeout(update, 90);
      } else {
        update();
      }
    }

    function open(index) {
      lastFocused = document.activeElement;
      render(index, false);

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");

      document.documentElement.classList.add("project-lightbox-open");
      document.body.classList.add("project-lightbox-open");

      window.setTimeout(() => {
        modal.querySelector(".project-lightbox__close")?.focus();
      }, 30);
    }

    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");

      document.documentElement.classList.remove("project-lightbox-open");
      document.body.classList.remove("project-lightbox-open");

      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    cards.forEach((card, fallbackIndex) => {
      const getIndex = () =>
        Number.parseInt(card.dataset.projectIndex ?? fallbackIndex, 10);

      card.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        open(getIndex());
      });

      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(getIndex());
        }
      });

      const arrow = card.querySelector("[data-project-lightbox-open]");
      arrow?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        open(getIndex());
      });
    });

    closeButtons.forEach((button) => {
      button.addEventListener("click", (event) => {
        event.preventDefault();
        close();
      });
    });

    prev?.addEventListener("click", () => render(activeIndex - 1));
    next?.addEventListener("click", () => render(activeIndex + 1));

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key === "ArrowLeft") {
        render(activeIndex - 1);
        return;
      }

      if (event.key === "ArrowRight") {
        render(activeIndex + 1);
        return;
      }

      if (event.key === "Tab") {
        const focusable = [
          ...modal.querySelectorAll(
            'button:not([disabled]), [href]:not([tabindex="-1"])'
          ),
        ];

        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProjectLightbox, {
      once: true,
    });
  } else {
    initProjectLightbox();
  }
})();
