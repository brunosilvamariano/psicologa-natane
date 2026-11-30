"use client";
import { personalContent as copy } from "./personal-content";
import DesktopMenu from "./DesktopMenu";
import { useEffect, useRef, useState } from "react";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (open) firstLink.current?.focus();
  }, [open]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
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
              alt="Dante Voss"
              src="/images/dante/logo-light.svg"
              loading="lazy"
              className="site-logo-icon black"
            />
            <img
              width="165"
              height="22"
              alt="Dante Voss"
              src="/images/dante/logo-dark.svg"
              loading="lazy"
              className="site-logo-icon white"
            />
          </a>
          <nav
            id="personal-navigation"
            role="navigation"
            className="nav-link-wrapper w-nav-menu"
          >
            <a
              ref={firstLink}
              onClick={() => setOpen(false)}
              href="#about"
              className="nav-link w-inline-block"
            >
              <div className="text-size-16 text-weight-medium text-color-light-gray nav-number">
                {"01"}
              </div>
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
            <a
              onClick={() => setOpen(false)}
              href="#services"
              className="nav-link w-inline-block"
            >
              <div className="text-size-16 text-weight-medium text-color-light-gray nav-number">
                {"02"}
              </div>
              <div className="nav-link-txt">Treinamento</div>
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
              href="#process"
              className="nav-link w-inline-block"
            >
              <div className="text-size-16 text-weight-medium text-color-light-gray nav-number">
                {"03"}
              </div>
              <div className="nav-link-txt">Método</div>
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
              href="#work"
              className="nav-link w-inline-block"
            >
              <div className="text-size-16 text-weight-medium text-color-light-gray nav-number">
                {"04"}
              </div>
              <div className="nav-link-txt">Resultados</div>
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
              href="#testimonials"
              className="nav-link w-inline-block"
            >
              <div className="text-size-16 text-weight-medium text-color-light-gray nav-number">
                {"05"}
              </div>
              <div className="nav-link-txt">Avaliações</div>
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
