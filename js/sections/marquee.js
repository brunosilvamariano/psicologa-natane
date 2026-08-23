/**
 * =========================================================
 * MARQUEE EDITORIAL — Direção vinculada ao scroll
 * ---------------------------------------------------------
 * Regras:
 * - scroll para baixo  -> marquee segue para a esquerda;
 * - scroll para cima   -> marquee inverte para a direita;
 * - ao parar o scroll, mantém a última direção em velocidade base;
 * - GSAP é local (vendor/gsap), sem CDN;
 * - fallback CSS continua funcionando caso GSAP não esteja disponível.
 * =========================================================
 */

(function initEditorialMarquee() {
  "use strict";

  const marquee = document.querySelector("[data-marquee-editorial]");
  const track = marquee?.querySelector(".marquee-editorial__track");

  if (!marquee || !track) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const MIN_SCROLL_DELTA = 1.5;
  const BASE_TIME_SCALE = 0.72;
  const ACTIVE_TIME_SCALE = 1.45;
  const SETTLE_DELAY = 140;

  let lastScrollY = window.scrollY;
  let lastDirection = 1; // 1 = esquerda / -1 = direita
  let settleTimer = 0;

  marquee.dataset.marqueeReady = "true";

  /*
   * Quando GSAP existe, ele assume o movimento do track por completo.
   * Isso evita o "tranco" que ocorre ao trocar animation-direction
   * em uma animação CSS já em andamento.
   */
  if (window.gsap) {
    track.style.animation = "none";

    const loop = window.gsap.to(track, {
      xPercent: -50,
      duration: 38,
      ease: "none",
      repeat: -1,
      paused: false,
    });

    // Começa no meio do ciclo para permitir reversão imediata.
    loop.progress(0.5);
    loop.timeScale(BASE_TIME_SCALE);

    function settle() {
      window.gsap.to(loop, {
        timeScale: lastDirection * BASE_TIME_SCALE,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true,
      });
    }

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (Math.abs(delta) < MIN_SCROLL_DELTA) return;

      lastDirection = delta > 0 ? 1 : -1;

      window.gsap.to(loop, {
        timeScale: lastDirection * ACTIVE_TIME_SCALE,
        duration: 0.28,
        ease: "power2.out",
        overwrite: true,
      });

      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, SETTLE_DELAY);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return;
  }

  /*
   * Fallback sem GSAP: troca a direção da animação CSS.
   * Pode ser menos suave, mas preserva o comportamento funcional.
   */
  function handleScrollFallback() {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;
    lastScrollY = currentScrollY;

    if (Math.abs(delta) < MIN_SCROLL_DELTA) return;

    lastDirection = delta > 0 ? 1 : -1;
    track.style.animationDirection = lastDirection === 1 ? "normal" : "reverse";
    track.style.animationDuration = "23s";

    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      track.style.animationDuration = "38s";
    }, SETTLE_DELAY);
  }

  window.addEventListener("scroll", handleScrollFallback, { passive: true });
})();
