"use client";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type TransitionEvent } from "react";
import { ArrowUpRight, Navigation, Star } from "lucide-react";

const source = "https://wanderlog.com/pt/list/geoCategory/106041";
const maps = "https://www.google.com/maps/place/@-26.303637,-48.848978,17z/data=!4m10!3m9!1s0x94deb047df2b28ef:0xbf208682735a91d!5m2!4m1!1i2!8m2!3d-26.303637!4d-48.848978!9m1!1b1";
const directions = "https://www.google.com/maps/dir/?api=1&destination=Shopping+Mueller+Rua+Visconde+de+Taunay+235+Joinville+SC&travelmode=driving";
const reviews = [
 { tone: "blue", text: "Destaca a organização, a limpeza e a variedade de lojas, além das opções de cinema e alimentação.", author: "Visitante", topic: "Organização e variedade" },
 { tone: "green", text: "Considera o shopping uma boa opção para as necessidades do dia a dia, com diferentes lojas e praça de alimentação.", author: "Visitante", topic: "Praticidade no dia a dia" },
 { tone: "yellow", text: "Valoriza a localização central, as opções para comer e o charme do espaço, incluindo feiras e exposições.", author: "Visitante", topic: "Localização e experiência" },
];

export function GoogleMark({ size = 24 }: { size?: number }) {
 return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.05 46.98 31.88 46.98 24.55Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.77 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>;
}

export default function GoogleReviews() {
 const total = reviews.length;
 // Três cópias da lista permitem um carrossel contínuo: ao chegar na segunda cópia,
 // a trilha volta para a primeira sem animação, e a troca não aparece.
 const slides = [...reviews, ...reviews, ...reviews];
 const [index, setIndex] = useState(0);
 const [animate, setAnimate] = useState(true);
 const [step, setStep] = useState(0);
 const [reduced, setReduced] = useState(false);
 const viewport = useRef<HTMLDivElement>(null);
 const track = useRef<HTMLDivElement>(null);
 // Arraste: o trilho acompanha o mouse/dedo e decide a troca ao soltar.
 const drag = useRef<{ id: number; x: number; y: number; active: boolean; moved: boolean } | null>(null);
 const suppressClick = useRef(false);
 const [dragOffset, setDragOffset] = useState(0);
 const [dragging, setDragging] = useState(false);
 const [perView, setPerView] = useState(3);

 const measure = useCallback(() => {
  const list = track.current; const card = list?.firstElementChild as HTMLElement | null;
  if (!list || !card) return;
  const size = card.offsetWidth + (parseFloat(getComputedStyle(list).columnGap) || 0);
  setStep(size);
  setPerView(Math.max(1, Math.round((list.clientWidth + 16) / size)));
 }, []);

 useEffect(() => {
  measure();
  const resize = new ResizeObserver(measure); if (viewport.current) resize.observe(viewport.current);
  const media = matchMedia("(prefers-reduced-motion: reduce)"); const sync = () => setReduced(media.matches); sync(); media.addEventListener("change", sync);
  return () => { resize.disconnect(); media.removeEventListener("change", sync); };
 }, [measure]);

 const indexRef = useRef(0);
 indexRef.current = index;
 const reducedRef = useRef(false);
 reducedRef.current = reduced;
 const go = useCallback((direction: 1 | -1) => {
  const current = indexRef.current;
  // Sem animação (movimento reduzido) não há fim de transição: troca direto, em volta.
  if (reducedRef.current) { setAnimate(false); setIndex((current % total + direction + total) % total); return; }
  if (direction === -1 && current === 0) {
   // Volta sem animação para a cópia do meio e então anima um passo para trás.
   setAnimate(false); setIndex(total);
   requestAnimationFrame(() => requestAnimationFrame(() => { setAnimate(true); setIndex(total - 1); }));
   return;
  }
  if (current >= total * 2) return;
  setAnimate(true); setIndex(current + direction);
 }, [total]);

 const goTo = (target: number) => { setAnimate(true); setIndex(target); };

 // Ao terminar a transição na cópia, volta para a posição equivalente sem animação.
 const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
  if (event.target !== track.current) return;
  if (index >= total) { setAnimate(false); setIndex(index - total); }
 };

 const active = index % total;
 const trackStyle = { transform: `translate3d(${-index * step + dragOffset}px,0,0)`, transition: animate && !reduced && !dragging ? undefined : "none" } as CSSProperties;

 const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false, moved: false };
 };
 const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
  const state = drag.current; if (!state || state.id !== event.pointerId) return;
  const dx = event.clientX - state.x; const dy = event.clientY - state.y;
  if (!state.active) {
   if (Math.abs(dx) < 6) return;
   // No toque, um gesto mais vertical que horizontal é rolagem da página.
   if (event.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; }
   state.active = true; state.moved = true; setDragging(true);
   event.currentTarget.setPointerCapture(event.pointerId);
  }
  // Nas pontas a trilha resiste um pouco, como num app.
  setDragOffset(Math.max(-step, Math.min(step, dx)));
 };
 const endDrag = (event: PointerEvent<HTMLDivElement>) => {
  const state = drag.current; if (!state || state.id !== event.pointerId) return;
  drag.current = null;
  if (!state.active) return;
  const dx = event.clientX - state.x;
  const threshold = Math.min(80, step * .18);
  setDragging(false); setDragOffset(0);
  if (Math.abs(dx) > threshold) go(dx < 0 ? 1 : -1);
  suppressClick.current = state.moved;
  window.setTimeout(() => { suppressClick.current = false; }, 0);
 };
 const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
  if (event.key === "ArrowRight") { event.preventDefault(); go(1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); go(-1); }
 };

 return <section id="avaliacoes" className="google-reviews section" aria-labelledby="google-title">
  <div className="wrap">
   <div className="google-heading google-heading--center" data-reveal>
    <p className="google-eyebrow"><GoogleMark size={20}/> AVALIAÇÕES NO GOOGLE</p>
    <h2 id="google-title">Experiências que<br/>merecem <em>ser compartilhadas.</em></h2>
    <p>Uma boa escolha começa com a experiência de quem já esteve lá.</p>
   </div>
   <div className="google-board">
    <div className="google-summary" data-reveal>
     <div className="google-wordmark" aria-label="Google"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></div>
     <span className="google-place-label">Shopping Mueller · Joinville</span>
     <div className="google-rating"><strong>4,5</strong><div><div className="google-stars" aria-label="Nota 4,5 de 5"><span aria-hidden="true">★★★★★</span></div><span>Mais de 37 mil avaliações</span></div></div>
     <p>Histórias, opiniões e detalhes que fazem a diferença.</p>
     <a className="google-action" href={maps} target="_blank" rel="noopener noreferrer">Deixar uma avaliação <Star size={17}/></a>
     <a className="google-all" href={directions} target="_blank" rel="noopener noreferrer">Traçar minha rota <Navigation size={14}/></a>
    </div>
    {/* Sem troca automática: a pessoa troca pelos pontos ou arrastando os cards. */}
    <div className="google-carousel" role="region" aria-roledescription="carrossel" aria-label="Avaliações de visitantes. Use as setas do teclado para trocar." tabIndex={0} onKeyDown={onKeyDown}>
     <p className="google-sr" aria-live="polite">Avaliação {active + 1} de {total}</p>
     <div className={`google-viewport${dragging ? " is-dragging" : ""}`} ref={viewport}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={endDrag} onPointerCancel={endDrag}
      onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); } }}
      onDragStart={event => event.preventDefault()}>
      <div className="google-review-list" ref={track} style={trackStyle} onTransitionEnd={onTransitionEnd}>
       {slides.map((review, position) => {
        const offset = position - index;
        const state = offset < 0 ? " is-past" : offset > perView - 1 ? " is-next" : "";
        const hidden = offset < 0 || offset > perView - 1;
        return <article className={`google-review ${review.tone}${state}`} key={`${review.topic}-${position}`} aria-hidden={hidden || undefined} inert={hidden || undefined}>
         <div className="google-review-top"><span className="google-avatar" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="3.5"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/></svg></span><div><h3>{review.author}</h3><span>Identidade preservada</span></div><GoogleMark size={19}/></div>
         <span className="google-review-topic">{review.topic}</span><p>{review.text}</p>
         <a href={`${source}#shopping-mueller`} target="_blank" rel="noopener noreferrer" aria-label={`Consultar a fonte do relato ${(position % total) + 1}`}>Resumo do relato original <ArrowUpRight size={14}/></a>
        </article>;
       })}
      </div>
     </div>
     <div className="google-controls">
      <div className="google-dots">{reviews.map((review, dot) => <button type="button" key={review.topic} aria-label={`Ver avaliação ${dot + 1}`} aria-current={active === dot || undefined} onClick={() => goTo(dot)}><span/></button>)}</div>
     </div>
    </div>
   </div>
  </div>
 </section>;
}
