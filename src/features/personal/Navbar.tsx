"use client";
import { stautContent as copy } from "./staut-content";
import DesktopMenu from "./DesktopMenu";
import { useEffect, useRef, useState } from "react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (open) firstLink.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && toggle.current?.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const media = matchMedia("(min-width:992px)");
    const resize = () => {
      if (media.matches) setOpen(false);
    };
    document.addEventListener("keydown", close);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      media.removeEventListener("change", resize);
    };
  }, []);
  return (
    <div
      className={"navbar w-nav" + (open ? " personal-menu-open" : "")}
      data-animation="default"
      data-collapse="medium"
      data-duration="400"
      data-easing="ease"
      data-easing2="ease"
      role="banner"
      lang="pt-BR"
    >
      <div className="container w-container">
        <div className="nav-element">
          <a
            onClick={() => setOpen(false)}
            href="#home"
            className="site-logo-block w-nav-brand w--current"
          >
            <img
              width="165"
              height="22"
              alt="Andressa Staut — Psicologia"
              src="/images/staut/logo-dark.svg"
              loading="lazy"
              className="site-logo-icon black"
            />
            <img
              width="165"
              height="22"
              alt="Andressa Staut — Psicologia"
              src="/images/staut/logo-light.svg"
              loading="lazy"
              className="site-logo-icon white"
            />
          </a>
          <button type="button" className="mobile-menu-backdrop" aria-label="Fechar menu de navegação" tabIndex={-1} data-open={open} onClick={() => setOpen(false)} />
          <nav
            id="personal-navigation"
            role="navigation"
            className="nav-link-wrapper w-nav-menu"
          >
            <a
              ref={firstLink}
              onClick={() => setOpen(false)}
              href="#home"
              className="nav-link w-inline-block"
            >
              <div className="nav-link-txt">Início</div>
              <div className="nav-bg"></div>
              <div className="nav-icon-block">
                <img
                  width="44"
                  height="22"
                  alt=""
                  src="/ui/navigation-arrow-light.webp"
                  loading="lazy"
                  className="nav-icon white"
                />
                <img
                  width="44"
                  height="52"
                  alt=""
                  src="/ui/navigation-arrow-dark.webp"
                  loading="lazy"
                  className="nav-icon green"
                />
              </div>
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#care"
              className="nav-link w-inline-block"
            >
              <div className="nav-link-txt">Meu trabalho</div>
              <div className="nav-bg"></div>
              <div className="nav-icon-block">
                <img
                  width="44"
                  height="22"
                  alt=""
                  src="/ui/navigation-arrow-light.webp"
                  loading="lazy"
                  className="nav-icon white"
                />
                <img
                  width="44"
                  height="52"
                  alt=""
                  src="/ui/navigation-arrow-dark.webp"
                  loading="lazy"
                  className="nav-icon green"
                />
              </div>
            </a>
            <a
              onClick={() => setOpen(false)}
              href="#about"
              className="nav-link w-inline-block"
            >
              <div className="nav-link-txt">Sobre mim</div>
              <div className="nav-bg"></div>
              <div className="nav-icon-block">
                <img
                  width="44"
                  height="22"
                  alt=""
                  src="/ui/navigation-arrow-light.webp"
                  loading="lazy"
                  className="nav-icon white"
                />
                <img
                  width="44"
                  height="52"
                  alt=""
                  src="/ui/navigation-arrow-dark.webp"
                  loading="lazy"
                  className="nav-icon green"
                />
              </div>
            </a>
          </nav>
          <div className="nav-actions">
          <DesktopMenu />
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? copy.closeMenu : copy.openMenu}
            aria-expanded={open}
            aria-controls="personal-navigation"
            className="nav-menu-btn w-nav-button"
          >
            <img
              width="40"
              height="22"
              alt=""
              src="/ui/menu-open.webp"
              loading="lazy"
              className="nav-menu-icon open"
            />
            <img
              width="40"
              height="22"
              alt=""
              src="/ui/menu-close.webp"
              loading="lazy"
              className="nav-menu-icon close"
            />
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}
