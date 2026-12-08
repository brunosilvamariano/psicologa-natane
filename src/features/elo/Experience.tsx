"use client";
import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Experience({children}:{children:ReactNode}) {
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current;if(!el)return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
  // Desenha as curvas do "Sobre" só quando o texto entra na tela.
  const aboutCopy=el.querySelector<HTMLElement>(".about-copy");
  const squiggleObserver=aboutCopy?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-inview");squiggleObserver?.disconnect()}})},{threshold:.35}):null;
  if(aboutCopy)squiggleObserver?.observe(aboutCopy);
  const media=gsap.matchMedia();
  media.add({motion:"(prefers-reduced-motion: no-preference)",stack:"(max-width: 767px)"},context=>{
   if(!context.conditions?.motion)return;
   const stack=Boolean(context.conditions.stack);
   gsap.utils.toArray<HTMLElement>("[data-reveal]",el).forEach(item=>{
    if(stack&&item.classList.contains("service-card"))return;
    gsap.from(item,{y:30,opacity:0,duration:.85,ease:"power3.out",scrollTrigger:{trigger:item,start:"top 92%",once:true},clearProps:"all"});
   });
  },el);
  const toggle=el.querySelector<HTMLButtonElement>(".menu-toggle");const menu=el.querySelector<HTMLElement>(".mobile-menu");
  const setOpen=(open:boolean)=>{toggle?.setAttribute("aria-expanded",String(open));toggle?.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");menu?.toggleAttribute("inert",!open);el.classList.toggle("menu-open",open)};
  const click=()=>setOpen(toggle?.getAttribute("aria-expanded")!=="true");
  const close=(event:Event)=>{if((event.target as Element).closest("a"))setOpen(false)};
  const keyboard=(event:KeyboardEvent)=>{if(event.key==="Escape"&&toggle?.getAttribute("aria-expanded")==="true"){setOpen(false);toggle.focus()}};
  const outside=(event:PointerEvent)=>{if(!(event.target as Element).closest(".header"))setOpen(false)};
  toggle?.addEventListener("click",click);menu?.addEventListener("click",close);document.addEventListener("keydown",keyboard);document.addEventListener("pointerdown",outside);
  const floating=el.querySelector(".floating-contact");const contact=el.querySelector("#contato");
  const observer=new IntersectionObserver(entries=>{const hidden=entries[0].isIntersecting;floating?.classList.toggle("is-hidden",hidden);floating?.toggleAttribute("inert",hidden)},{threshold:.15});if(contact)observer.observe(contact);
  const hero=el.querySelector<HTMLElement>("#inicio");
  const header=el.querySelector<HTMLElement>(".header");
  const headerOffset=Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||100;
  const syncHeader=()=>{if(hero&&header)header.classList.toggle("is-docked",window.matchMedia("(max-width: 767px)").matches?window.scrollY>20:hero.getBoundingClientRect().bottom<=headerOffset+1)};
  const heroObserver=new IntersectionObserver(syncHeader,{threshold:0,rootMargin:`-${headerOffset}px 0px 0px 0px`});
  if(hero)heroObserver.observe(hero);
  const syncHeaderWidth=()=>{if(hero&&header){const bounds=hero.getBoundingClientRect();header.style.setProperty("--measured-hero-width",`${bounds.width}px`);header.style.setProperty("--measured-hero-center",`${bounds.left+bounds.width/2}px`)}};
  const heroResize=new ResizeObserver(syncHeaderWidth);
  if(hero)heroResize.observe(hero);
  let headerFrame=0;
  const onHeaderScroll=()=>{if(!headerFrame)headerFrame=requestAnimationFrame(()=>{headerFrame=0;syncHeader()})};
  window.addEventListener("scroll",onHeaderScroll,{passive:true});
  syncHeaderWidth();
  syncHeader();
  // Usa o começo real da seção, inclusive quando o conteúdo está fixado.
  const navigateSection=(event:MouseEvent)=>{
   if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const link=(event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
   const id=link?.getAttribute("href")?.slice(1);
   if(!id)return;
   const target=document.getElementById(id);if(!target)return;
   event.preventDefault();setOpen(false);
   const anchor=id==="como-funciona"?target.closest<HTMLElement>(".process-region")||target:target;
   // Inclui a faixa de status abaixo do header na altura que deve ficar livre.
   const headerHeight=Math.max(header?.offsetHeight||0,(header?.querySelector(".header-status")?.getBoundingClientRect().bottom||0)+8);
   const top=id==="inicio"||id==="main"?0:Math.max(0,window.scrollY+anchor.getBoundingClientRect().top-headerHeight);
   window.history.pushState(null,"",`#${id}`);
   window.scrollTo({top,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
  };
  el.addEventListener("click",navigateSection);
  return()=>{el.removeEventListener("click",navigateSection);media.revert();squiggleObserver?.disconnect();observer.disconnect();heroObserver.disconnect();heroResize.disconnect();window.removeEventListener("scroll",onHeaderScroll);cancelAnimationFrame(headerFrame);toggle?.removeEventListener("click",click);menu?.removeEventListener("click",close);document.removeEventListener("keydown",keyboard);document.removeEventListener("pointerdown",outside)};
 },[]);
 return <div ref={root} className="elo-site">{children}</div>
}



