"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
const networks = [
 {name:"Facebook",icon:<path fill="currentColor" stroke="none" d="M14 21v-8h3l.5-4H14V7c0-1.2.5-2 2-2h2V1.5C17.3 1.2 16.2 1 15 1c-3 0-5 1.8-5 5v3H7v4h3v8h4Z"/>},
 {name:"Instagram",icon:<><defs><linearGradient id="elo-instagram-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#f9ce34"/><stop offset="50%" stopColor="#ee2a7b"/><stop offset="100%" stopColor="#6228d7"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#elo-instagram-gradient)"/><circle cx="12" cy="12" r="4" stroke="url(#elo-instagram-gradient)"/><circle cx="17.5" cy="6.5" r=".8" fill="url(#elo-instagram-gradient)" stroke="none"/></>},
 {name:"YouTube",icon:<><path d="M21 7c-.2-1-1-2-2-2.2a43 43 0 0 0-14 0C4 5 3.2 6 3 7a28 28 0 0 0 0 10c.2 1 1 2 2 2.2a43 43 0 0 0 14 0c1-.2 1.8-1.2 2-2.2a28 28 0 0 0 0-10Z"/><path d="m10 9 5 3-5 3V9Z"/></>},
];
export default function SocialLinks(){
 const [active,setActive]=useState<string|null>(null);
 const root=useRef<HTMLDivElement>(null);
 const selected=networks.find(network=>network.name===active);
 useEffect(()=>{
  const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setActive(null)};
  const escape=(event:KeyboardEvent)=>{if(event.key==="Escape")setActive(null)};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
 },[]);
 return <div ref={root} className="hero-social-block social-rail" style={{"--social-index":Math.max(0,networks.findIndex(n=>n.name===active))} as CSSProperties} onPointerLeave={event=>{if(event.pointerType==="mouse")setActive(null)}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setActive(null)}}>
  <nav className="hero-socials" aria-label="Redes sociais">{networks.map(({name,icon})=><button type="button" className="social-trigger" key={name} aria-label={`Mostrar perfil do ${name}`} aria-expanded={active===name} aria-controls="hero-social-profile" onPointerEnter={event=>{if(event.pointerType==="mouse")setActive(name)}} onFocus={()=>setActive(name)} onClick={()=>setActive(name)}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{icon}</svg></button>)}</nav>
  <div className="social-profile-card" id="hero-social-profile" hidden={!selected}>{selected&&<><span>{selected.name}</span><a href="#" aria-label={`Abrir perfil no ${selected.name}`}>@seuperfil <span aria-hidden="true">↗</span></a></>}</div>
 </div>
}
