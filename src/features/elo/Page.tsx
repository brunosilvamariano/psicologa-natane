import BrandLogo from "./BrandLogo";
import Image from "next/image";
import { ArrowUpRight, Check, Plus, Layers3, Brain, HeartHandshake, Sprout } from "lucide-react";
import Experience from "./Experience";
import WhatsAppIcon from "./WhatsAppIcon";
import HeaderStatus from "./HeaderStatus";
import FaceTravel from "./FaceTravel";
import { HERO_PORTRAIT, ABOUT_PORTRAIT } from "./portraits";
import Marquee from "./Marquee";
import LoopMarquee from "./LoopMarquee";
import HowItWorks from "./HowItWorks";

import GoogleReviews from "./GoogleReviews";
import ParallaxImage from "./ParallaxImage";

const whatsapp = "https://wa.me/5547996322523";
const contactUrl = `${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de conversar com a psicóloga. Poderia me orientar sobre o atendimento?")}`;
/* Possibilidades de cuidado, sem promessas de resultado. */
const benefits = [
 { title: "Autoconhecimento", icon: Brain, description: "Compreenda suas emoções, perceba padrões de pensamento e desenvolva uma relação mais cuidadosa consigo." },
 { title: "Acolhimento", icon: HeartHandshake, description: "Converse sobre ansiedade, medo e outros sentimentos, com escuta e respeito ao seu momento." },
 { title: "Novos caminhos", icon: Sprout, description: "Explore escolhas, relações e mudanças, desenvolvendo recursos para lidar com o cotidiano." },
];
const faqs = [
  ["Como começo a terapia?", "Entre em contato pelo WhatsApp. Você pode contar brevemente o que procura e tirar dúvidas sobre o atendimento antes de combinar sua primeira sessão."],
  ["Preciso saber o que dizer na sessão?", "Não é preciso preparar um roteiro. Você pode começar pelo que sente ou pelo que tem sido difícil. A conversa ajuda a encontrar espaço para suas questões."],
  ["A psicoterapia pode ser online?", "Sim. Atendo adultos online, inclusive brasileiros que vivem no exterior. Você participa de onde estiver, com privacidade e sem precisar se deslocar."],
  ["Quanto tempo dura cada sessão?", "As sessões têm duração de 50 minutos. Para conhecer os valores, os horários disponíveis e os detalhes do acompanhamento, entre em contato diretamente pelo WhatsApp."],
  ["Para quem é o atendimento?", "O atendimento é voltado para adultos que buscam cuidar das emoções, compreender suas dificuldades e trabalhar questões como ansiedade, autoestima e relacionamentos."],
];
export default function EloPage() {
 return <Experience>
  <a className="skip" href="#main">Pular para o conteúdo</a>
  <header className="header"><div className="header-inner"><a className="brand" href="#inicio" aria-label="Flávia Oliveira, início"><BrandLogo/></a><nav aria-label="Navegação principal"><a href="#servicos">Psicoterapia</a><a href="#sobre">Sobre mim</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a></nav><a className="header-cta" href={contactUrl}>Vamos conversar <span className="cta-whatsapp"><WhatsAppIcon size={17}/></span></a><button className="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu"><span/><span/></button><nav id="mobile-menu" className="mobile-menu" aria-label="Navegação mobile" inert><a href="#servicos">Psicoterapia</a><a href="#sobre">Sobre mim</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a><a href={contactUrl}>Vamos conversar <WhatsAppIcon size={18}/></a><small>Boas conexões começam por uma conversa.</small></nav></div><HeaderStatus/></header>
  <FaceTravel/>
  <main id="main">
   <section id="inicio" className="hero shell">
    <div className="hero-copy"><p className="eyebrow hero-enter"><span className="status-dot"/> PSICOTERAPIA PARA ADULTOS</p><div className="hero-lockup hero-enter"><h1>Psicóloga Flávia<br/>{" "}Oliveira: <em>um espaço</em><br/>{" "}para cuidar de você.</h1><p className="hero-description">Psicoterapia online para adultos, com escuta e acolhimento. Sou especialista em Terapia Cognitivo-Comportamental e te acompanho no cuidado com a saúde mental.</p></div><div className="hero-actions hero-enter"><a className="button primary" href={contactUrl}>Conversar com a psicóloga <span><WhatsAppIcon size={18}/></span></a><a className="services-discovery" href="#servicos"><span>Como a terapia pode ajudar</span><span className="services-discovery-icon" aria-hidden="true"><Layers3 size={18} strokeWidth={1.5}/></span></a></div></div>
    <div className="hero-visual"><Image className="hero-person" src={HERO_PORTRAIT.src} alt="Flávia Oliveira, psicóloga clínica em Joinville e online" fill sizes="(max-width: 767px) 100vw, 50vw" priority/></div><LoopMarquee className="hero-marquee" decorative items={["Escuta e cuidado","Psicoterapia","TCC","Flávia Oliveira","Joinville","Atendimento online"]}/>
   </section>
   <section id="servicos" className="services section" aria-labelledby="benefits-title"><div className="wrap">
    <div className="section-head" data-reveal><div><p className="eyebrow">UM ESPAÇO PARA VOCÊ</p><h2 id="benefits-title">Como a psicoterapia<br/>pode <em>te ajudar.</em></h2></div><p>Cada pessoa tem sua história.<br className="desktop-break"/> O cuidado começa por escutar a sua.</p></div>
    <div className="benefits-grid">{benefits.map(({title,icon:Icon,description})=><article className="benefit-card" key={title}>
     <svg className="benefit-arc" viewBox="0 0 360 432" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M180 72 A164 164 0 0 1 180 400"/></svg>
     <div className="benefit-photo benefit-symbol" aria-hidden="true"><Icon size={58} strokeWidth={1.35}/><span/></div>
     <div className="benefit-copy"><h3>{title}</h3><p>{description}</p></div>
     <a className="benefit-contact" href={`${whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de conversar sobre psicoterapia. Me interessei por: ${title.toLowerCase()}.`)}`} aria-label={`Conversar pelo WhatsApp sobre ${title.toLowerCase()}`}><WhatsAppIcon size={27}/></a>
    </article>)}</div>
   </div></section>
   <section id="sobre" className="about section wrap editorial-about"><div className="about-portrait"><div className="about-stage"><span className="about-panel" aria-hidden="true"/><div className="about-person"><Image src={ABOUT_PORTRAIT.src} alt="Psicóloga Flávia Oliveira em seu consultório" fill sizes="(max-width: 767px) 90vw, 40vw"/></div><nav className="about-socials" aria-label="Redes sociais"><a href="https://www.instagram.com/psi.flaviaoliveira/" aria-label="Instagram da psicóloga Flávia Oliveira"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" focusable="false"><defs><linearGradient id="about-instagram-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#feda75"/><stop offset="38%" stopColor="#fa7e1e"/><stop offset="65%" stopColor="#d62976"/><stop offset="100%" stopColor="#962fbf"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a><a href={contactUrl} aria-label="WhatsApp da psicóloga Flávia Oliveira"><WhatsAppIcon size={18}/></a></nav><svg className="about-squiggle about-squiggle-mobile" viewBox="0 0 86 74" aria-hidden="true" focusable="false"><path className="sq-spark" d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"/><path className="sq-line" d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"/><path className="sq-head" d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"/></svg></div></div><div className="about-copy" data-reveal><p className="eyebrow">SOBRE A PSICÓLOGA</p><h2>Prazer, sou Flávia.<br/>Vamos <em>cuidar de você.</em></h2><div className="about-lead"><svg className="about-squiggle" viewBox="0 0 86 74" aria-hidden="true" focusable="false"><path className="sq-spark" d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"/><path className="sq-line" d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"/><path className="sq-head" d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"/></svg><p className="lead">Sou psicóloga clínica e especialista em Terapia Cognitivo-Comportamental. CRP 12/17845.</p></div><p>Também sou especialista em Dependência Química e Psicopatologia. Busco me atualizar para oferecer um cuidado atento às suas emoções, à sua história e às suas necessidades.</p><div className="about-values"><span><Check size={16}/> Escuta e acolhimento</span><span><Check size={16}/> Cuidado com suas emoções</span></div><a className="button primary about-cta" href={contactUrl}>Conversar com a psicóloga <span><WhatsAppIcon size={18}/></span></a></div></section>
   <Marquee/>
   <div className="process-region"><HowItWorks contactUrl={contactUrl}/></div>

   <GoogleReviews/>
   <section id="duvidas" className="faq section wrap"><div className="faq-intro" data-reveal><p className="eyebrow">DÚVIDAS SOBRE TERAPIA</p><h2>Uma boa conversa<br/>começa com <em>clareza.</em></h2><p>Reunimos o que você pode querer saber antes de dar o primeiro passo.</p><a className="button primary faq-cta" href={contactUrl}>Ainda tem uma pergunta? <span><WhatsAppIcon size={18}/></span></a></div><div className="faq-list" data-reveal>{faqs.map(([q,a],i)=><details key={q} name="questions" open={i===0}><summary>{q}<span><Plus size={18}/></span></summary><div className="faq-answer"><p>{a}</p></div></details>)}</div></section>
   <section id="contato" className="contact contact-centered shell" aria-labelledby="contact-title"><ParallaxImage src="/images/flavia-parallax-v2.png" alt="" speed={.28}/><div className="contact-centered-inner" data-reveal><p className="contact-badge"><span className="contact-badge-dot" aria-hidden="true"/>Um espaço de acolhimento</p><h2 id="contact-title">Vamos cuidar<br/><em>do seu momento</em><span className="contact-period">.</span></h2><p className="contact-lead">Quer entender melhor suas emoções ou conversar sobre o que sente?<br className="desktop-break"/> Tire suas dúvidas sobre a psicoterapia.</p><div className="contact-actions"><a className="button light" href={`${whatsapp}?text=${encodeURIComponent("Olá! Conheci seu site e gostaria de conversar.")}`}>Conversar pelo WhatsApp <span><WhatsAppIcon size={18}/></span></a><a className="contact-secondary" href="#duvidas">Ver dúvidas frequentes</a></div></div></section>
  </main>
  <footer className="site-footer">
   <div className="wrap footer-grid">
    <div className="footer-brand">
     <a className="footer-logo" href="#inicio" aria-label="Flávia Oliveira, voltar ao início"><BrandLogo/></a>
     <p>Psicologia clínica.<br/>Cuidado com você.</p>
     <a className="footer-cta" href={contactUrl}>Conversar com a psicóloga <span><WhatsAppIcon size={16}/></span></a>
    </div>
    <nav className="footer-col" aria-label="Navegação do rodapé"><h3>Navegar</h3><a href="#servicos">Psicoterapia</a><a href="#sobre">Sobre mim</a><a href="#como-funciona">Como funciona</a><a href="#avaliacoes">Avaliações</a><a href="#duvidas">Dúvidas</a></nav>
    <div className="footer-col"><h3>Contato</h3><a href={contactUrl}>(47) 99632-2523</a><span>Joinville, SC</span><span>CRP 12/17845 · Online</span></div>

    <div className="footer-col"><h3>Redes</h3><a href="https://www.instagram.com/psi.flaviaoliveira/">Instagram <ArrowUpRight size={14}/></a><a href={contactUrl}>WhatsApp <ArrowUpRight size={14}/></a></div>
   </div>
   <div className="footer-word" aria-hidden="true"><span>Flávia</span></div>
   <div className="wrap footer-base"><span>© {new Date().getFullYear()} Flávia Oliveira. Feito com intenção.</span><a className="developer-credit" href="https://brunomarianosilva.com.br/" target="_blank" rel="noopener noreferrer"><Image src="/images/bruno-mariano-dev.png" alt="" width={30} height={30}/><span>Desenvolvido com <svg className="developer-heart" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-label="amor" role="img"><path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/></svg> por <strong>Bruno Mariano <span className="developer-role">| DEV</span></strong></span></a></div>
  </footer>
  <a className="floating-contact" href={contactUrl} aria-label="Conversar pelo WhatsApp"><WhatsAppIcon size={24}/><span>Vamos conversar</span></a>
 </Experience>
}
































