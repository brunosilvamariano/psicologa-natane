import Image from "next/image";
import { ArrowUp, ArrowUpRight, Check, Plus, Layers3, Building2, Store, UserRound } from "lucide-react";
import Experience from "./Experience";
import WhatsAppIcon from "./WhatsAppIcon";
import HeaderStatus from "./HeaderStatus";
import FaceTravel from "./FaceTravel";
import Marquee from "./Marquee";
import HowItWorks from "./HowItWorks";
import ServiceStack from "./ServiceStack";
import GoogleReviews from "./GoogleReviews";
import ParallaxImage from "./ParallaxImage";

const whatsapp = "https://wa.me/5547991597258";
const contactUrl = `${whatsapp}?text=${encodeURIComponent("Olá! Gostaria de falar com um contador. Poderia me orientar sobre o atendimento?")}`;
/* Os 3 pilares (portas de entrada por público). Exemplo: contabilidade. */
const services = [
  { title: "Para sua empresa", index: "01", imagePosition: "18% 50%", tag: "Empresas", description: "Contabilidade, impostos e folha em dia, com alguém acompanhando de perto cada mês.", icon: Building2, className: "blue", points: ["Contabilidade e fiscal", "Departamento pessoal"] },
  { title: "Para o MEI", index: "02", imagePosition: "52% 50%", tag: "MEI", description: "Da formalização ao crescimento: guias, nota fiscal e a hora certa de virar ME.", icon: Store, className: "peach", points: ["Abertura e regularização", "Declaração anual"] },
  { title: "Para você", index: "03", imagePosition: "86% 50%", tag: "Pessoa física", description: "Imposto de Renda sem susto e orientação para organizar a sua vida financeira.", icon: UserRound, className: "lilac", points: ["Declaração de IR", "Carnê-leão e ganho de capital"] },
];

const faqs = [
  ["Por onde começamos?", "Por uma conversa. Você conta o que está vivendo, o que quer construir e o que precisa resolver. A partir daí, combinamos juntos o melhor caminho."],
  ["Preciso chegar com uma ideia pronta?", "Não. Você pode chegar com uma pergunta, um desafio ou uma vontade de mudar. Nosso primeiro trabalho é ajudar a organizar essas possibilidades."],
  ["O atendimento pode ser online?", "Sim. As conversas e o acompanhamento podem acontecer online, com horários e ferramentas combinados para tornar a experiência simples e próxima."],
  ["Como funcionam os prazos e valores?", "Cada proposta considera a necessidade, o escopo e o tempo de acompanhamento. Você recebe os detalhes antes de decidir, com clareza sobre etapas, prazos e investimento."],
  ["Posso conversar antes de contratar?", "Claro. O primeiro contato serve justamente para tirar dúvidas e entender se faz sentido seguirmos juntos. Sem compromisso de contratação."],
];
export default function EloPage() {
 return <Experience>
  <a className="skip" href="#main">Pular para o conteúdo</a>
  <header className="header"><div className="header-inner"><a className="brand" href="#inicio" aria-label="Elo, início">elo</a><nav aria-label="Navegação principal"><a href="#servicos">Possibilidades</a><a href="#sobre">Nosso olhar</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a></nav><a className="header-cta" href={contactUrl}>Vamos conversar <span className="cta-whatsapp"><WhatsAppIcon size={17}/></span></a><button className="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu"><span/><span/></button><nav id="mobile-menu" className="mobile-menu" aria-label="Navegação mobile" inert><a href="#servicos">Possibilidades</a><a href="#sobre">Nosso olhar</a><a href="#como-funciona">Como funciona</a><a href="#duvidas">Dúvidas</a><a href={contactUrl}>Vamos conversar <WhatsAppIcon size={18}/></a><small>Boas conexões começam por uma conversa.</small></nav></div><HeaderStatus/></header>
  <FaceTravel/>
  <main id="main">
   <section id="inicio" className="hero shell">
    <div className="hero-copy"><p className="eyebrow hero-enter"><span className="status-dot"/> GENTE, IDEIAS E POSSIBILIDADES</p><div className="hero-lockup hero-enter"><h1>O próximo passo<br/>{" "}pode ser <em>mais leve</em><br/>{" "}com a gente ao lado.</h1><p className="hero-description">Um olhar atento. Uma troca de verdade. Um novo jeito de construir o que vem pela frente, com clareza para decidir e alguém do seu lado em cada etapa do caminho.</p></div><div className="hero-actions hero-enter"><a className="button primary" href={contactUrl}>Falar com um contador <span><WhatsAppIcon size={18}/></span></a><a className="services-discovery" href="#servicos"><span>Conheça meus serviços</span><span className="services-discovery-icon" aria-hidden="true"><Layers3 size={18} strokeWidth={1.5}/></span></a></div></div>
    <div className="hero-visual"><Image className="hero-person" src="/images/staut/hero-cutout.webp" alt="Uma presença acolhedora para começar uma nova conversa" fill sizes="(max-width: 767px) 100vw, 50vw" priority/></div><div className="hero-marquee" aria-hidden="true"><div className="hero-marquee-track">{[0,1].map(copy=><div className="hero-marquee-group" key={copy}>{["Escuta de verdade","2026","Elo","Boas conexões","Joinville","Novas possibilidades"].map(word=><span key={word}><b>✦</b>{word}</span>)}</div>)}</div></div>
   </section>
   <section id="servicos" className="services section"><div className="wrap"><div className="section-head" data-reveal><div><p className="eyebrow">POSSIBILIDADES</p><h2>Um caminho que<br/>faz sentido <em>para você.</em></h2></div><p>Cada começo é diferente. Nosso cuidado<br className="desktop-break"/> é encontrar a forma certa de seguir.</p></div><ServiceStack><div className="service-grid">{services.map(({title,tag,description,icon:Icon,className,points,index,imagePosition})=><article className={`service-card ${className}`} key={title} data-reveal><div className="service-media"><Image src="/images/about-desk.jpg" alt="" fill sizes="(max-width: 767px) 90vw, 400px" style={{objectPosition:imagePosition}}/><span className="service-media-tag">{tag}</span><span className="service-media-index" aria-hidden="true">{index}</span><span className="service-icon"><Icon size={24} strokeWidth={1.5}/></span></div><h3>{title}</h3><p>{description}</p><ul>{points.map(p=><li key={p}><Check size={15}/>{p}</li>)}</ul><a href={`${whatsapp}?text=${encodeURIComponent(`Olá! Quero conversar sobre: ${title.toLowerCase()}.`)}`}>Conversar sobre isso <span><WhatsAppIcon size={17}/></span></a></article>)}</div></ServiceStack></div></section>
   <section id="sobre" className="about section wrap editorial-about"><div className="about-portrait"><div className="about-stage"><span className="about-panel" aria-hidden="true"/><div className="about-person"><Image src="/images/hero-editorial-cutout.png" alt="Retrato de uma mulher sentada, com expressão acolhedora" fill sizes="(max-width: 767px) 90vw, 40vw"/></div><nav className="about-socials" aria-label="Redes sociais">{/* TODO: trocar "#" pelos links reais dos perfis */}<a href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true" focusable="false"><defs><linearGradient id="about-instagram-gradient" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stopColor="#feda75"/><stop offset="38%" stopColor="#fa7e1e"/><stop offset="65%" stopColor="#d62976"/><stop offset="100%" stopColor="#962fbf"/></linearGradient></defs><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a><a href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M14 21v-8h3l.5-4H14V7c0-1.2.5-2 2-2h2V1.5C17.3 1.2 16.2 1 15 1c-3 0-5 1.8-5 5v3H7v4h3v8h4Z"/></svg></a></nav><svg className="about-squiggle about-squiggle-mobile" viewBox="0 0 86 74" aria-hidden="true" focusable="false"><path className="sq-spark" d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"/><path className="sq-line" d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"/><path className="sq-head" d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"/></svg></div></div><div className="about-copy" data-reveal><p className="eyebrow">NOSSO OLHAR</p><h2>Antes de fazer,<br/>a gente <em>se conecta.</em></h2><div className="about-lead"><svg className="about-squiggle" viewBox="0 0 86 74" aria-hidden="true" focusable="false"><path className="sq-spark" d="M61 25C53 20 48 12 46 5M67 21C70 14 73 10 78 7M71 29L80 26"/><path className="sq-line" d="M65 35C53 28 31 24 25 37C20 47 27 58 33 54C39 50 24 43 17 52C14 55 13 59 12 64"/><path className="sq-head" d="M12 64L12 57M12 64L20 61M10 52C7 53 6 56 6 58"/></svg><p className="lead">Acreditamos que as melhores mudanças começam quando alguém realmente presta atenção.</p></div><p>Por isso, trocamos fórmulas prontas por boas conversas. Aproximamos ideias, organizamos caminhos e cuidamos dos detalhes para que cada escolha faça sentido para você.</p><div className="about-values"><span><Check size={16}/> Clareza para decidir</span><span><Check size={16}/> Presença para construir</span></div><a className="button primary about-cta" href={contactUrl}>Falar com um contador <span><WhatsAppIcon size={18}/></span></a></div></section>
   <Marquee/>
   <div className="process-region"><HowItWorks contactUrl={contactUrl}/></div>
   
   <GoogleReviews/>
   <section id="duvidas" className="faq section wrap"><div className="faq-intro" data-reveal><p className="eyebrow">SEM PONTAS SOLTAS</p><h2>Uma boa conversa<br/>começa com <em>clareza.</em></h2><p>Reunimos o que você pode querer saber antes de dar o primeiro passo.</p><a className="text-link" href={contactUrl}>Ainda tem uma pergunta? <WhatsAppIcon size={17}/></a></div><div className="faq-list" data-reveal>{faqs.map(([q,a],i)=><details key={q} name="questions" open={i===0}><summary>{q}<span><Plus size={18}/></span></summary><div className="faq-answer"><p>{a}</p></div></details>)}</div></section>
   <section id="contato" className="contact contact-centered shell" aria-labelledby="contact-title"><ParallaxImage src="/images/about-desk.jpg" alt="" caption="Joinville, SC · Presencial e online" speed={.28}/><div className="contact-centered-inner" data-reveal><p className="contact-badge"><span className="contact-badge-dot" aria-hidden="true"/>Abertos a novas conversas</p><h2 id="contact-title">Vamos dar o<br/><em>primeiro olá</em><span className="contact-period">.</span></h2><p className="contact-lead">Tem algo em mente? Uma ideia, uma dúvida ou um novo começo.<br className="desktop-break"/> Tem espaço para a sua história aqui.</p><div className="contact-actions"><a className="button light" href={`${whatsapp}?text=${encodeURIComponent("Olá! Conheci a Elo e gostaria de conversar.")}`}>Conversar pelo WhatsApp <span><WhatsAppIcon size={18}/></span></a><a className="contact-secondary" href="#duvidas">Ver dúvidas frequentes</a></div><span className="contact-centered-note">Sem formulários longos. De pessoa para pessoa.</span></div></section>
  </main>
  <footer className="site-footer">
   <div className="wrap footer-grid">
    <div className="footer-brand">
     <a className="footer-logo" href="#inicio" aria-label="Elo, voltar ao início">elo</a>
     <p>Boas conexões.<br/>Novas possibilidades.</p>
     <a className="footer-cta" href={contactUrl}>Falar com um contador <span><WhatsAppIcon size={16}/></span></a>
    </div>
    <nav className="footer-col" aria-label="Navegação do rodapé"><h3>Navegar</h3><a href="#servicos">Possibilidades</a><a href="#sobre">Nosso olhar</a><a href="#como-funciona">Como funciona</a><a href="#avaliacoes">Avaliações</a><a href="#duvidas">Dúvidas</a></nav>
    <div className="footer-col"><h3>Contato</h3><a href={contactUrl}>(47) 99159-7258</a><span>Joinville, SC</span><span>Presencial e online</span></div>
    {/* TODO: trocar "#" pelos perfis reais do cliente. */}
    <div className="footer-col"><h3>Redes</h3><a href="#">Instagram <ArrowUpRight size={14}/></a><a href="#">Facebook <ArrowUpRight size={14}/></a></div>
   </div>
   <div className="footer-word" aria-hidden="true"><span>elo</span></div>
   <div className="wrap footer-base"><span>© {new Date().getFullYear()} Elo. Feito com intenção.</span><a className="developer-credit" href="https://brunomarianosilva.com.br/" target="_blank" rel="noopener noreferrer"><Image src="/images/bruno-mariano-dev.png" alt="" width={30} height={30}/><span>Desenvolvido com <svg className="developer-heart" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-label="amor" role="img"><path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/></svg> por <strong>Bruno Mariano <span className="developer-role">| DEV</span></strong></span></a><a className="footer-top" href="#inicio">De volta ao começo <span><ArrowUp size={15}/></span></a></div>
  </footer>
  <a className="floating-contact" href={contactUrl} aria-label="Conversar pelo WhatsApp"><WhatsAppIcon size={24}/><span>Vamos conversar</span></a>
 </Experience>
}
































