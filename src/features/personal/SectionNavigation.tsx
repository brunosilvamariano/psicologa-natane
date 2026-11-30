'use client';
import { useEffect } from 'react';

/** Keep every local section link aligned below the actual, responsive header. */
export default function SectionNavigation() {
 useEffect(() => {
  const header = document.querySelector<HTMLElement>('.navbar');
  let frame = 0;
  let initialFrame = 0;
  const measure = () => document.documentElement.style.setProperty('--header-height', `${header?.getBoundingClientRect().height || 0}px`);
  const align = (hash: string, smooth = true) => {
   let id: string;
   try { id = decodeURIComponent(hash.slice(1)); } catch { return; }
   const target = document.getElementById(id);
   if (!target) return;
   cancelAnimationFrame(frame);
   frame = requestAnimationFrame(() => requestAnimationFrame(() => {
    measure();
    const headerHeight = header?.getBoundingClientRect().height || 0;
    const top = id === 'home' ? 0 : scrollY + target.getBoundingClientRect().top - headerHeight - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
    if (id === 'personal-content') target.focus({ preventScroll: true });
   }));
  };
  const click = (event: MouseEvent) => {
   if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
   const hash = link?.getAttribute('href');
   if (!hash || hash === '#' || !document.getElementById(decodeURIComponent(hash.slice(1)))) return;
   event.preventDefault();
   if (location.hash !== hash) history.pushState(null, '', hash);
   align(hash);
  };
  const restore = () => { if (location.hash) align(location.hash); };
  const initial = () => {
   initialFrame = requestAnimationFrame(() => { if (location.hash) align(location.hash, false); });
  };
  const resize = new ResizeObserver(measure);
  if (header) resize.observe(header);
  measure();
  document.addEventListener('click', click);
  window.addEventListener('popstate', restore);
  window.addEventListener('hashchange', restore);
  window.addEventListener('load', initial, { once: true });
  void document.fonts.ready.then(initial);
  return () => {
   cancelAnimationFrame(frame); cancelAnimationFrame(initialFrame); resize.disconnect();
   document.removeEventListener('click', click);
   window.removeEventListener('popstate', restore);
   window.removeEventListener('hashchange', restore);
   window.removeEventListener('load', initial);
  };
 }, []);
 return null;
}
