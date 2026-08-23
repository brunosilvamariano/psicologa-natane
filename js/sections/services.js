/**
 * 03 / SERVIÇOS — Interações v12.2
 * O preview agora vive em uma coluna reservada da própria linha.
 * Nenhuma imagem flutua sobre textos ou informações.
 */
(() => {
  const section = document.querySelector("[data-services-editorial]");
  if (!section) return;

  const items = [...section.querySelectorAll("[data-service-item]")];
  const ghost = section.querySelector("[data-services-ghost]");
  if (!items.length) return;

  function setActive(item) {
    items.forEach((el) => el.classList.toggle("is-active", el === item));
    if (ghost) ghost.textContent = item.dataset.serviceGhost || "";
  }

  items.forEach((item) => {
    item.addEventListener("mouseenter", () => setActive(item));
    item.addEventListener("focusin", () => setActive(item));
    item.addEventListener("click", (event) => {
      if (event.target.closest(".services-editorial__arrow")) return;
      setActive(item);
    });
  });

  setActive(items[0]);
})();
