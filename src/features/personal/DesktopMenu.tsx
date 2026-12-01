'use client';
import { useRef } from 'react';
export default function DesktopMenu() {
 const dialog = useRef<HTMLDialogElement>(null);
 const closing = useRef(false);
 const close = () => {
  const node = dialog.current;
  if (!node || closing.current) return;
  closing.current = true;
  node.dataset.closing = "true";
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animation = node.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX(470px)',opacity:0}],{duration:reduced?0:500,easing:'cubic-bezier(.455,.03,.515,.955)'});
  animation.finished.then(() => { node.close(); delete node.dataset.closing; closing.current = false; });
 };
 return <div className="desktop-menu-control">
  <button type="button" className="desktop-menu-toggle" aria-label="Abrir informações de contato" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}><span/><span/><span/></button>
  <dialog ref={dialog} className="desktop-menu-dialog" aria-labelledby="desktop-menu-title" onCancel={event=>{event.preventDefault();close();}} onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();}}}>
   <div className="desktop-contact-content"><div className="desktop-menu-top"><img src="/images/staut/logo-light.svg" width="210" height="60" alt="Andressa Staut — Psicologia"/><button type="button" onClick={close} className="desktop-menu-close" aria-label="Fechar informações de contato">×</button></div>

   <h2 id="desktop-menu-title" className="site-sr-only">Informações de contato</h2>
   <div className="desktop-contact-details">
    <div className="desktop-contact-item">
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
     <h3>Atendimento</h3><address>Psicoterapia online<br/>Para adultos neurodivergentes</address>
    </div>
    <div className="desktop-contact-item">
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="m8 3 3 5-3 3c1 2 3 4 5 5l3-3 5 3c-1 4-3 6-7 4C8 18 3 13 2 7c0-3 3-5 6-4Z"/></svg>
     <h3>Telefone</h3><p>(41) 99246-1984</p>
    </div>
    <div className="desktop-contact-item">
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
     <h3>E-mail</h3><p>andressa.staut@gmail.com</p>
    </div>
   </div>
   </div>
   <p className="desktop-contact-demo">Andressa Staut · Psicologia e neurodiversidade</p>
  </dialog>
 </div>;
}

