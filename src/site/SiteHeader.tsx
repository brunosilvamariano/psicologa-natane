'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import brand from './brand.json'
import { whatsappHref } from './contact'

const socialLinks = [
  ['instagram', 'Instagram', 'fa-instagram'],
  ['linkedin', 'LinkedIn', 'fa-linkedin-in'],
  ['facebook', 'Facebook', 'fa-facebook-f'],
  ['whatsapp', 'WhatsApp', 'fa-whatsapp'],
] as const

function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <nav className={`header-socials ${className}`} aria-label="Redes sociais">
      {socialLinks.map(([key, label, icon]) => {
        const href = key === 'whatsapp' ? whatsappHref('general') : brand.social[key]
        if (!href) return null
        return (
          <a
            key={key}
            className={`header-social header-social--${key}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
          >
            <img className="site-icon" src={`/icons/${icon}.svg`} alt="" width="18" height="18" />
            <span className="header-social-label" aria-hidden="true">{label}</span>
          </a>
        )
      })}
    </nav>
  )
}

function HeaderInfo({
  icon,
  label,
  value,
}: {
  icon: string
  label: string
  value: string
}) {
  return (
    <div className="header-info d-flex justify-content-end">
      <div className="header-info-icon flex-shrink-0 btn-square bg-primary">
        <img className="site-icon" src={`/icons/${icon}.svg`} alt="" width="19" height="19" />
      </div>
      <div className="header-info-copy">
        <p className="h6 header-info-label text-primary mb-0">{label}</p>
        <span className="header-info-value text-white">{value}</span>
      </div>
    </div>
  )
}

export function SiteHeader() {
  const header = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const root = header.current
    const navBar = root?.querySelector<HTMLElement>('.nav-bar')
    const navWrap = navBar?.parentElement
    if (!root || !navBar || !navWrap) return

    let frame = 0
    let topbarHeight = 0

    const paint = () => {
      frame = 0
      const progress = Math.min(1, Math.max(0, (window.scrollY - Math.max(0, topbarHeight - 60)) / 120))
      const eased = progress * progress * (3 - 2 * progress)
      navBar.style.setProperty('--nav-expand', eased.toFixed(4))
      navBar.classList.toggle('has-compact-brand', progress > 0)
      const compactBrand = navBar.querySelector<HTMLAnchorElement>('.carol-mobile-brand')
      if (compactBrand) {
        const hidden = progress === 0 && window.innerWidth < 992
        compactBrand.inert = hidden
        compactBrand.setAttribute('aria-hidden', String(hidden))
      }
    }

    const measure = () => {
      topbarHeight = Math.max(0, root.offsetHeight - navWrap.offsetHeight)
      root.style.setProperty('--header-topbar-offset', `${topbarHeight}px`)
      document.documentElement.style.setProperty('--section-anchor-offset', `${navBar.offsetHeight}px`)
      paint()
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(root)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    measure()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('carol-menu-open', menuOpen)
    if (!menuOpen) return

    const panel = header.current?.querySelector<HTMLElement>('#navbarCollapse')
    const nav = header.current?.querySelector<HTMLElement>('.navbar')
    const measureMenu = () => {
      if (panel && nav) {
        panel.style.setProperty('--menu-available', `${Math.max(160, window.innerHeight - nav.getBoundingClientRect().bottom - 14)}px`)
      }
    }
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const closeOnDesktop = () => {
      if (window.innerWidth >= 992) setMenuOpen(false)
      measureMenu()
    }

    measureMenu()
    window.addEventListener('resize', closeOnDesktop)
    window.addEventListener('scroll', measureMenu, { passive: true })
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.classList.remove('carol-menu-open')
      window.removeEventListener('resize', closeOnDesktop)
      window.removeEventListener('scroll', measureMenu)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header ref={header}>
        <div data-section="topbar" className="container-fluid bg-secondary top-bar">
          <div className="row align-items-center h-100">
            <div className="col-lg-4 text-center text-lg-start">
              <Link href="/" className="site-brand site-brand--wordmark" aria-label="Carol Durando">
                <img src={brand.headerLogo} alt="Carol Durando" width="235" height="68" />
              </Link>
              <div className="mobile-languages d-lg-none">
                <div className="header-tools"><SocialLinks /></div>
              </div>
            </div>
            <div className="col-lg-8 d-none d-lg-block">
              <div className="row">
                <div className="col-lg-4">
                  <HeaderInfo icon="carol-registration" label="CRP" value="12/11078" />
                </div>
                <div className="col-lg-4">
                  <HeaderInfo icon="fa-users" label="Público atendido" value="Adultos, casais e crianças" />
                </div>
                <div className="col-lg-4">
                  <HeaderInfo icon="carol-session" label="Atendimento" value="Presencial e online" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div data-section="navbar" className="container-fluid bg-secondary px-0">
          <div className="nav-bar">
            <nav className="navbar navbar-expand-lg bg-primary navbar-dark px-4 py-lg-0" aria-label="Navegação principal">
              <a className="carol-mobile-brand d-lg-none" href="#inicio" aria-label="Carol Durando — início" inert>
                <img src="/brand/carol-durando/carol-symbol-oficial.png" alt="" width="30" height="42" />
              </a>
              <button
                type="button"
                className="navbar-toggler me-0"
                aria-controls="navbarCollapse"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
                onClick={() => setMenuOpen(value => !value)}
              >
                <svg className="carol-menu-icon" viewBox="0 0 64 44" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="butt" aria-hidden="true">
                  <path className="carol-menu-icon__top" d="M8 17h48" />
                  <path className="carol-menu-icon__bottom" d="M8 26h24" />
                </svg>
              </button>
              <div id="navbarCollapse" className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}>
                <div className="navbar-nav me-auto">
                  <Link href="/" className="nav-item nav-link" onClick={closeMenu}>Início</Link>
                  <Link href="/sobre-nos" className="nav-item nav-link" onClick={closeMenu}>Sobre mim</Link>
                  <Link href="/servicos" className="nav-item nav-link" onClick={closeMenu}>Atendimento</Link>
                  <Link href="/intervencoes" className="nav-item nav-link" onClick={closeMenu}>Palestras</Link>
                  <Link href="/contato" className="nav-item nav-link" onClick={closeMenu}>Contato</Link>
                </div>
                <div className="navbar-end d-none d-lg-flex">
                  <SocialLinks />
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>
      {menuOpen && <button className="carol-menu-backdrop" type="button" aria-label="Fechar menu" onClick={closeMenu} />}
    </>
  )
}
