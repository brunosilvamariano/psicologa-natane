"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUp, Clock3, MapPin } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";

const whatsapp = "https://wa.me/5547991597258";
const helloUrl = `${whatsapp}?text=${encodeURIComponent("Olá! Conheci a Elo e gostaria de conversar.")}`;
const clockFormat = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" });

/** Fechamento da página: convite em destaque e uma prévia da conversa no WhatsApp.
 *  As mensagens aparecem em sequência quando a seção entra na tela (uma vez só). */
export default function Contact() {
 const root = useRef<HTMLElement>(null);
 const [live, setLive] = useState(false);
 const [time, setTime] = useState<string | null>(null);

 useEffect(() => {
  const node = root.current;
  if (!node) return;
  const observer = new IntersectionObserver(entries => {
   if (entries.some(entry => entry.isIntersecting)) { setLive(true); observer.disconnect(); }
  }, { threshold: .35 });
  observer.observe(node);
  return () => observer.disconnect();
 }, []);

 // Hora de Joinville, atualizada na virada de cada minuto.
 useEffect(() => {
  let timer = 0;
  const tick = () => { setTime(clockFormat.format(new Date())); timer = window.setTimeout(tick, 60000 - (Date.now() % 60000) + 50); };
  tick();
  return () => window.clearTimeout(timer);
 }, []);

 return <section id="contato" ref={root} className={`closing shell${live ? " is-live" : ""}`} aria-labelledby="closing-title">
  <div className="closing-copy">
   <p className="closing-eyebrow"><span className="closing-pulse" aria-hidden="true"/>Abertos a novas conversas</p>
   <h2 id="closing-title">Tem algo em mente?<br/>Vamos dar <em>o primeiro olá.</em></h2>
   <p className="closing-lead">Uma ideia, uma dúvida ou um novo começo. Tem espaço para a sua história aqui, sem formulários longos: de pessoa para pessoa.</p>
   <div className="closing-actions">
    <a className="button closing-cta" href={helloUrl}>Conversar pelo WhatsApp <span><WhatsAppIcon size={18}/></span></a>
    <a className="closing-ghost" href="#duvidas">Ver dúvidas frequentes <ArrowDownRight size={16} strokeWidth={1.6}/></a>
   </div>
   <ul className="closing-facts">
    <li><MapPin size={17} strokeWidth={1.6} aria-hidden="true"/><span><b>Joinville, SC</b>Presencial e online</span></li>
    <li><Clock3 size={17} strokeWidth={1.6} aria-hidden="true"/><span><b><time suppressHydrationWarning>{time ?? "--:--"}</time> em Joinville</b>Horário de Brasília</span></li>
    <li><WhatsAppIcon size={17}/><span><b>(47) 99159-7258</b>WhatsApp</span></li>
   </ul>
  </div>

  <div className="closing-stage">
   <span className="closing-ring" aria-hidden="true"/>
   
   <a className="closing-chat" href={helloUrl} aria-label="Abrir uma conversa com a Elo no WhatsApp">
    <span className="chat-head">
     <span className="chat-avatar" aria-hidden="true"/>
     <span className="chat-who"><b>Elo</b><small>Conversa pelo WhatsApp</small></span>
     <span className="chat-brand" aria-hidden="true"><WhatsAppIcon size={18}/></span>
    </span>
    <span className="chat-body" aria-hidden="true">
     <span className="chat-day">Hoje</span>
     <span className="chat-msg is-in">Oi! Que bom ter você por aqui</span>
     <span className="chat-msg is-in">Me conta: o que você tem em mente?</span>
     <span className="chat-msg is-out">Quero organizar a contabilidade da minha empresa.</span>
     <span className="chat-msg is-in chat-typing"><i/><i/><i/></span>
    </span>
    <span className="chat-input" aria-hidden="true"><span>Escreva sua mensagem…</span><span className="chat-send"><ArrowUp size={17} strokeWidth={2}/></span></span>
   </a>
   <span className="closing-caption" aria-hidden="true">Toda conexão começa assim.</span>
  </div>
 </section>;
}
