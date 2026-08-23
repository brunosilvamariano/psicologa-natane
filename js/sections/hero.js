/**
 * =========================================================
 * HERO — EDITORIAL BÉZIER V8
 * ---------------------------------------------------------
 * A geometria da curva não é animada por JavaScript.
 * Isso é proposital: o SVG mantém a ondulação exatamente
 * alinhada com o clipPath em qualquer resolução desktop.
 *
 * O JS cuida apenas da entrada e do parallax da fotografia.
 * GSAP / ScrollTrigger são carregados localmente pelo projeto.
 * =========================================================
 */
(function initEditorialHero() {
  "use strict";

  const hero = document.querySelector("[data-hero-editorial]");
  if (!hero) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !window.gsap) return;

  const contentItems = hero.querySelectorAll("[data-hero-reveal]");
  const image = hero.querySelector("[data-hero-image]");
  const edge = hero.querySelector(".hero-editorial__fluid-edge");

  const intro = window.gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from(contentItems, {
      y: 24,
      opacity: 0,
      duration: 0.72,
      stagger: 0.075,
      clearProps: "transform,opacity"
    })
    .from(
      image,
      {
        scale: 1.09,
        opacity: 0.72,
        duration: 1.15,
        clearProps: "opacity"
      },
      "<0.05"
    );

  if (edge) {
    intro.from(
      edge,
      {
        opacity: 0,
        duration: 0.8,
        clearProps: "opacity"
      },
      "<0.35"
    );
  }

  if (window.ScrollTrigger && image) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.fromTo(
      image,
      { yPercent: -1.5 },
      {
        yPercent: 3,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top+=80",
          end: "bottom top",
          scrub: true
        }
      }
    );
  }
})();
