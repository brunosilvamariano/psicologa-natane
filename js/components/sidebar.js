/**
 * =========================================================
 * SIDEBAR — comportamento do componente Fluid
 * - Recolher/expandir no desktop
 * - Abrir/fechar como drawer no mobile
 * - Estado ativo dos links
 * - Escape fecha o menu mobile
 * Sem dependência externa obrigatória.
 * =========================================================
 */

(function initSidebarComponent() {
  "use strict";

  const body = document.body;
  const sidebar = document.querySelector("[data-sidebar]");
  const collapseButton = document.querySelector("[data-sidebar-collapse]");
  const mobileButton = document.querySelector("[data-sidebar-mobile-toggle]");
  const backdrop = document.querySelector("[data-sidebar-backdrop]");
  const mobileIcon = document.querySelector("[data-sidebar-mobile-icon]");
  const links = Array.from(document.querySelectorAll("[data-sidebar-link]"));
  const mobileBreakpoint = 1024;

  if (!sidebar) return;

  function isMobile() {
    return window.innerWidth < mobileBreakpoint;
  }

  function setMobileOpen(open) {
    body.classList.toggle("sidebar-open", open);
    mobileButton?.setAttribute("aria-expanded", String(open));
    mobileButton?.setAttribute(
      "aria-label",
      open ? "Fechar menu lateral" : "Abrir menu lateral"
    );

    // O mesmo botão alterna visualmente entre menu e fechar (X).
    if (mobileIcon) {
      mobileIcon.src = open
        ? "assets/icons/sidebar/x.svg"
        : "assets/icons/sidebar/menu.svg";
    }

    sidebar.setAttribute("aria-hidden", String(isMobile() && !open));
  }

  function setCollapsed(collapsed) {
    if (isMobile()) return;

    body.classList.toggle("sidebar-collapsed", collapsed);
    collapseButton?.setAttribute("aria-expanded", String(!collapsed));
    collapseButton?.setAttribute(
      "aria-label",
      collapsed ? "Expandir menu lateral" : "Recolher menu lateral"
    );
  }

  function activateLink(selectedLink) {
    links.forEach((link) => {
      const active = link === selectedLink;
      link.classList.toggle("is-active", active);

      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  collapseButton?.addEventListener("click", () => {
    setCollapsed(!body.classList.contains("sidebar-collapsed"));
  });

  mobileButton?.addEventListener("click", () => {
    setMobileOpen(!body.classList.contains("sidebar-open"));
  });

  backdrop?.addEventListener("click", () => setMobileOpen(false));

  links.forEach((link) => {
    link.addEventListener("click", () => {
      activateLink(link);
      if (isMobile()) setMobileOpen(false);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && body.classList.contains("sidebar-open")) {
      setMobileOpen(false);
      mobileButton?.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobile()) {
      setMobileOpen(false);
      sidebar.removeAttribute("aria-hidden");
    } else {
      body.classList.remove("sidebar-collapsed");
      sidebar.setAttribute("aria-hidden", String(!body.classList.contains("sidebar-open")));
    }
  });

  sidebar.setAttribute("aria-hidden", String(isMobile()));
})();
