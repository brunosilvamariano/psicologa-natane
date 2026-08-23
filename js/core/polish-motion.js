/** v13.6 — Polish & Motion: acabamento progressivo e acessível. */
(function initPolishMotion() {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const selectors = [
    ".about-editorial__topline", ".about-editorial__title", ".about-editorial__copy", ".about-editorial__metrics",
    ".services-editorial__topline", ".services-editorial__intro", ".services-editorial__list",
    ".projects-editorial__topline", ".projects-editorial__intro", ".projects-editorial__grid",
    ".faq-editorial__intro", ".faq-editorial__list",
    ".contact-editorial__eyebrow", ".contact-editorial__title", ".contact-editorial__copy", ".contact-editorial__actions"
  ];
  const nodes = Array.from(document.querySelectorAll(selectors.join(",")));
  nodes.forEach((node) => node.setAttribute("data-polish-reveal", ""));
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-revealed"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-revealed");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
  nodes.forEach((node) => observer.observe(node));
})();
