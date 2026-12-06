"use client";

import { useEffect, useRef, type ReactNode } from "react";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => value * value * (3 - 2 * value);

/** O espaço da cena e a animação usam a mesma distância, sem atraso no scroll. */
export default function ServiceStack({ children }: { children: ReactNode }) {
 const sceneRef = useRef<HTMLDivElement>(null);
 useEffect(() => {
  const scene = sceneRef.current;
  const stage = scene?.querySelector<HTMLElement>(".service-stage");
  if (!scene || !stage) return;
  const cards = Array.from(stage.querySelectorAll<HTMLElement>(".service-card"));
  const media = window.matchMedia("(max-width: 767px) and (prefers-reduced-motion: no-preference)");
  let cleanup = () => {};
  const setup = () => {
   cleanup();
   if (!media.matches || cards.length < 2) return;
   let frame = 0;
   let start = 0;
   let step = 0;
   let travel = 0;
   let stop = 80;
   let previousWidth = window.innerWidth;
   let active = -1;
   scene.classList.add("service-deck");
   const render = () => {
    frame = 0;
    const distance = Math.max(0, Math.min(travel, window.scrollY - start));
    const progress = distance / step;
    const nextActive = Math.min(cards.length - 1, Math.floor(progress));
    const stageHeight = stage.offsetHeight;
    cards.forEach((card, index) => {
     // Cada intervalo começa com leitura e termina com a troca completa.
     const entrance = index === 0 ? 1 : ease(clamp((progress - index + .82) / .82));
     const exit = index === cards.length - 1 ? 0 : ease(clamp((progress - index - .18) / .82));
     const depth = Math.max(0, progress - index - 1);
     const scale = 1 - exit * .07 - Math.min(depth, 1) * .025;
     const y = (1 - entrance) * (stageHeight + 24) - exit * 14;
     card.style.transform = `translate3d(0,${y}px,0) scale(${scale})`;
     card.style.filter = `brightness(${1 - exit * .09})`;
     card.style.opacity = String(1 - clamp(depth));
     card.style.zIndex = String(index + 1);
     if (active !== nextActive) card.toggleAttribute("inert", index !== nextActive);
    });
    active = nextActive;
   };
   const measure = () => {
    stop = Math.max(80, 80 + (window.innerHeight - 80 - stage.offsetHeight) / 2);
    // Não recalcular a distância quando a barra do navegador muda de altura.
    step = Math.max(window.innerHeight * .65, stage.offsetHeight);
    travel = step * (cards.length - 1 + .18);
    scene.style.height = `${stage.offsetHeight + travel}px`;
    scene.style.setProperty("--deck-top", `${stop}px`);
    start = scene.getBoundingClientRect().top + window.scrollY - stop;
    render();
   };
   const scroll = () => { if (!frame) frame = requestAnimationFrame(render); };
   const resize = () => {
    if (previousWidth === window.innerWidth) return;
    previousWidth = window.innerWidth;
    measure();
   };
   measure();
   window.addEventListener("scroll", scroll, { passive: true });
   window.addEventListener("resize", resize);
   // Fontes/imagens anteriores podem alterar a posição, mas não a duração da cena.
   const observer = new ResizeObserver(() => {
    start = scene.getBoundingClientRect().top + window.scrollY - stop;
    const height = stage.offsetHeight + travel;
    if (Math.abs(scene.offsetHeight - height) > 1) scene.style.height = `${height}px`;
    scroll();
   });
   observer.observe(scene.closest("main") || scene);
   observer.observe(stage);
   cleanup = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", scroll);
    window.removeEventListener("resize", resize);
    observer.disconnect();
    scene.classList.remove("service-deck");
    scene.style.removeProperty("height");
    scene.style.removeProperty("--deck-top");
    cards.forEach(card => {
     ["transform", "filter", "opacity", "z-index"].forEach(property => card.style.removeProperty(property));
     card.removeAttribute("inert");
    });
   };
  };
  setup();
  media.addEventListener("change", setup);
  return () => { cleanup(); media.removeEventListener("change", setup); };
 }, []);
 return <div className="service-scroll-scene" ref={sceneRef}><div className="service-stage">{children}</div></div>;
}
