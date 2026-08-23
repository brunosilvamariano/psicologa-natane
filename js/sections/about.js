/**
 * =========================================================
 * ABOUT / QUEM SOMOS
 * - Slider editorial com autoplay e dots acessíveis
 * - Pausa em hover/foco
 * - Contadores animados com GSAP local quando disponível
 * - Entrada tipográfica discreta
 * - Sincroniza a navegação ao entrar na seção
 * =========================================================
 */

(function initAboutSection() {
  "use strict";

  const section = document.querySelector("[data-about-editorial]");
  if (!section) return;

  const slides = Array.from(section.querySelectorAll("[data-about-slide]"));
  const dots = Array.from(section.querySelectorAll("[data-about-dot]"));
  const nextButton = section.querySelector("[data-about-next]");
  const counters = Array.from(section.querySelectorAll("[data-about-counter]"));
  const titleLines = Array.from(section.querySelectorAll("[data-about-line]"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentIndex = 0;
  let autoplayId = null;
  let countersPlayed = false;
  const autoplayDelay = 5600;

  function showSlide(index, userInitiated = false) {
    if (!slides.length) return;

    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === currentIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentIndex;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
      dot.setAttribute("tabindex", active ? "0" : "-1");
    });

    if (userInitiated) restartAutoplay();
  }

  function startAutoplay() {
    if (prefersReducedMotion || slides.length < 2 || autoplayId) return;
    autoplayId = window.setInterval(() => showSlide(currentIndex + 1), autoplayDelay);
  }

  function stopAutoplay() {
    if (!autoplayId) return;
    window.clearInterval(autoplayId);
    autoplayId = null;
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  function animateCounters() {
    if (countersPlayed) return;
    countersPlayed = true;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.aboutCounter || 0);
      if (!Number.isFinite(target)) return;

      if (prefersReducedMotion || !window.gsap) {
        counter.textContent = String(target).padStart(target < 10 ? 2 : 1, "0");
        return;
      }

      const state = { value: 0 };
      window.gsap.to(state, {
        value: target,
        duration: 1.45,
        ease: "power3.out",
        onUpdate: () => {
          const value = Math.round(state.value);
          counter.textContent = String(value).padStart(target < 10 ? 2 : 1, "0");
        }
      });
    });
  }

  function animateTitle() {
    if (prefersReducedMotion || !window.gsap || !titleLines.length) return;

    window.gsap.fromTo(
      titleLines,
      { yPercent: 28, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: window.ScrollTrigger
          ? {
              trigger: section,
              start: "top 72%",
              once: true
            }
          : undefined
      }
    );
  }

  function syncNavigation(active) {
    if (!active) return;

    const links = Array.from(document.querySelectorAll("[data-sidebar-link]"));
    const aboutLink = links.find((link) => link.getAttribute("href") === "#sobre");
    if (!aboutLink) return;

    links.forEach((link) => {
      const isActive = link === aboutLink;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    const topbarIndex = document.querySelector("[data-topbar-index]");
    const topbarLabel = document.querySelector("[data-topbar-label]");
    if (topbarIndex) topbarIndex.textContent = "02";
    if (topbarLabel) topbarLabel.textContent = "Sobre";
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index, true));
  });

  nextButton?.addEventListener("click", () => showSlide(currentIndex + 1, true));

  section.addEventListener("mouseenter", stopAutoplay);
  section.addEventListener("mouseleave", startAutoplay);
  section.addEventListener("focusin", stopAutoplay);
  section.addEventListener("focusout", (event) => {
    if (!section.contains(event.relatedTarget)) startAutoplay();
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            syncNavigation(true);
          }
        });
      },
      { threshold: 0.38 }
    );

    observer.observe(section);
  } else {
    animateCounters();
  }

  showSlide(0);
  animateTitle();
  startAutoplay();
})();
