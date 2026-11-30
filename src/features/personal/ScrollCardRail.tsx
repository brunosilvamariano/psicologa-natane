'use client';

import { Children, useEffect, useRef, type ReactNode } from 'react';

/** Native page scroll drives a pinned horizontal rail, without cancelling touch gestures. */
export default function ScrollCardRail({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  useEffect(() => {
    const node = root.current;
    const rail = track.current;
    if (!node || !rail) return;
    const mobile = matchMedia('(max-width: 767px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let distance = 0;
    let step = 0;
    const paint = () => {
      frame = 0;
      if (node.dataset.pinned !== 'true') return;
      const offset = Math.max(0, -node.getBoundingClientRect().top + parseFloat(getComputedStyle(node.querySelector(".audience-scroll-pin")!).top));
      const progress = Math.min(1, offset / Math.max(1, distance));
      rail.style.transform = `translate3d(${-progress * step * (count - 1)}px,0,0)`;
      const active = Math.round(progress * (count - 1));
      node.querySelectorAll<HTMLButtonElement>('[data-rail-dot]').forEach((dot, i) => {
        dot.setAttribute('aria-current', String(i === active));
      });
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const measure = () => {
      const enabled = mobile.matches && !reduced.matches && innerHeight >= 450;
      node.dataset.pinned = String(enabled);
      if (enabled) {
        const card = rail.firstElementChild as HTMLElement | null;
        step = (card?.offsetWidth || 0) + 20;
        distance = Math.max(360, innerHeight * .65) * (count - 1);
        node.style.height = `${innerHeight - (document.querySelector(".navbar")?.getBoundingClientRect().height || 0) - 32 + distance + innerHeight * .2}px`;
      } else {
        node.style.removeProperty('height');
        rail.style.removeProperty('transform');
      }
      update();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    mobile.addEventListener('change', measure);
    reduced.addEventListener('change', measure);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
      mobile.removeEventListener('change', measure);
      reduced.removeEventListener('change', measure);
    };
  }, [count]);
  const goTo = (index: number) => {
    const node = root.current;
    if (!node || node.dataset.pinned !== 'true') return;
    const travel = Math.max(360, innerHeight * .65) * (count - 1);
    window.scrollTo({ top: scrollY + node.getBoundingClientRect().top - (document.querySelector(".navbar")?.getBoundingClientRect().height || 0) - 16 + travel * index / Math.max(1, count - 1), behavior: 'smooth' });
  };
  return <div ref={root} className="audience-scroll-scene">
    <div className="audience-scroll-pin">
      <div className="audience-scroll-window">
        <div ref={track} className="team-wrapper" onFocusCapture={event => {
          const card = (event.target as HTMLElement).closest('.team-block');
          if (card && track.current) goTo(Array.from(track.current.children).indexOf(card));
        }}>{children}</div>
      </div>
      <div className="audience-rail-navigation" aria-label="Perfis de acompanhamento">
        <span>Continue rolando para explorar</span>
        <div>{Array.from({ length: count }, (_, index) => <button type="button" key={index} data-rail-dot="" aria-label={`Ver perfil ${index + 1}`} aria-current={index === 0} onClick={() => goTo(index)} />)}</div>
      </div>
    </div>
  </div>;
}
