"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WhatsAppIcon from "./WhatsAppIcon";

const steps = [
 { title: "Entendemos seu momento", description: "Você conta o que precisa resolver e como funciona seu negócio. O primeiro passo é ouvir." },
 { title: "Definimos o caminho", description: "Apresentamos o escopo, os próximos passos e as condições do atendimento, com clareza para decidir." },
 { title: "Organizamos o início", description: "Orientamos a documentação e combinamos a transição, quando necessária. Você sabe por onde começar." },
 { title: "Seguimos com você", description: "Começa o acompanhamento, com responsabilidades e canais de contato definidos para o dia a dia." },
];

export default function HowItWorks({ contactUrl }: { contactUrl: string }) {
 const section=useRef<HTMLElement>(null);
 useEffect(()=>{
  const root=section.current;if(!root)return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ignoreMobileResize:true});
  const media=gsap.matchMedia();
  media.add({motion:"(prefers-reduced-motion: no-preference)",mobile:"(max-width: 767px)"},context=>{
   const viewportHeight=window.innerHeight;
   if(!context.conditions?.motion||viewportHeight<640)return;
   const mobile=Boolean(context.conditions.mobile);
   root.classList.add("is-scroll-scene");
   if(root.offsetHeight>viewportHeight-100){root.classList.remove("is-scroll-scene");return}
   const region=root.parentElement!;
   const offset=Math.max(96,96+(viewportHeight-96-root.offsetHeight)/2);
   const travel=viewportHeight*(mobile?1.6:1.15);
   const padding=Number.parseFloat(getComputedStyle(region).paddingTop)||0;
   if(mobile){
    region.style.minHeight=`${padding+root.offsetHeight+travel}px`;
    root.classList.add("is-native-process");
    root.style.setProperty("--process-stop",`${offset}px`);
   }
   const nodes=Array.from(root.querySelectorAll<HTMLElement>(mobile?".process-mobile-rail .process-number":".process-list .process-number"));
   const slides=Array.from(root.querySelectorAll<HTMLElement>(".process-step"));
   const state={progress:0};
   const update=()=>{
    root.style.setProperty("--process-progress",String(state.progress));
    const active=Math.min(3,Math.floor(state.progress*3+.025));
    nodes.forEach((node,index)=>node.classList.toggle("is-reached",state.progress*3>=index-.01));
    if(mobile)slides.forEach((slide,index)=>slide.toggleAttribute("inert",index!==active));
   };
   const sync=(progress:number)=>{state.progress=Math.max(0,Math.min(1,(progress*3.7-.3)/3));update()};
   const sequence=gsap.timeline({scrollTrigger:{trigger:mobile?region:root,start:()=>`top ${mobile?offset-padding:Math.max(96,96+(window.innerHeight-96-root.offsetHeight)/2)}px`,end:mobile?`+=${travel}`:()=>`+=${window.innerHeight*1.15}`,pin:!mobile,scrub:.25,refreshPriority:-1,invalidateOnRefresh:true,onUpdate:self=>sync(self.progress),onRefresh:self=>sync(self.progress)}});
   sequence.to({}, {duration:.3}).to({}, {duration:3});
   if(mobile){
    gsap.set(slides.slice(1),{autoAlpha:0});
    slides.slice(1).forEach((slide,index)=>{
     const at=.3+index+1;
     sequence.to(slides[index],{autoAlpha:0,duration:.12},at-.14);
     sequence.to(slide,{autoAlpha:1,duration:.18},at-.02);
    });
   }
   sequence.to({}, {duration:.4},3.3);update();
   const refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
   return()=>{cancelAnimationFrame(refreshFrame);if(mobile)region.style.removeProperty("min-height");root.classList.remove("is-scroll-scene","is-native-process");root.style.removeProperty("--process-stop");root.style.removeProperty("--process-progress");nodes.forEach(node=>node.classList.remove("is-reached"));slides.forEach(slide=>slide.removeAttribute("inert"))};
  },root);
  return()=>media.revert();
 },[]);
 return <section id="como-funciona" className="process section wrap" ref={section} aria-labelledby="process-title">
  <div className="process-heading">
   <div data-reveal><p className="eyebrow">COMO FUNCIONA</p><h2 id="process-title">Seu próximo passo,<br/><em>com tudo no lugar.</em></h2></div>
   <div className="process-intro" data-reveal><p>Da primeira conversa ao acompanhamento: um início organizado, sem deixar você no escuro.</p><a className="button primary process-cta" href={contactUrl}>Vamos dar o primeiro passo <span><WhatsAppIcon size={18}/></span></a></div>
  </div>
  <div className="process-journey">
  <div className="process-mobile-rail" aria-hidden="true">{steps.map((step,index)=><span className="process-number" key={step.title}>{index+1}</span>)}</div>

  <ol className="process-list">
   {steps.map((step,index)=><li className="process-step" key={step.title}>
    <span className="process-number" aria-hidden="true">{index+1}</span>
    <div className="process-step-copy" data-reveal><h3>{step.title}</h3><p>{step.description}</p></div>
   </li>)}
  </ol>
  </div>
 </section>;
}

