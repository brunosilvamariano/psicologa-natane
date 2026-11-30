import { Carousel } from "../Interactive";

const reviews = [
  { name: 'Marina S.', image: '/images/dante/online.webp', text: 'O acompanhamento fez diferença na minha rotina. Os exercícios são bem explicados e os ajustes respeitam meu nível. Hoje treino com muito mais confiança.' },
  { name: 'Rafael M.', image: '/images/dante/strength.webp', text: 'Gostei da atenção à execução e da organização do treino. Cada sessão tem um objetivo claro, sem aquela sensação de fazer exercícios por fazer.' },
  { name: 'Camila R.', image: '/images/dante/consistency.webp', text: 'Precisava de um plano que coubesse na minha semana. O treino ficou mais organizado e consegui encontrar uma rotina que consigo manter.' },
  { name: 'Bruno A.', image: '/images/dante/recovery.webp', text: 'Orientação próxima, explicações claras e atenção aos detalhes. O planejamento considera tanto o esforço quanto a recuperação.' },
];
function GoogleMark() {
  return <svg width="36" height="36" viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.2-.1-2.4-.4-3.5Z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.4 4.3-17.7 10.7Z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 12.7 29l-6.6 5.1C9.5 40 16.2 44 24 44Z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C41 35.5 44 30.6 44 24c0-1.2-.1-2.4-.4-3.5Z"/></svg>;
}
function Stars() { return <span className="google-review-stars" aria-label="5 de 5 estrelas">★★★★★</span>; }
export default function HomeTestimonials() {
 return (
  <section lang="pt-BR" id="testimonials" className="section team">
   <div className="container">
    <div className="section-header">
     <div className="header-left"><div className="header-intro-tag"><div className="intro-tag-dot"/><div className="intro-txt">Avaliações</div></div><h2 className="heading-52">Quem treina, conta.</h2></div>
     <div className="header-right"><div className="google-review-summary"><GoogleMark/><div><Stars/><div className="text-size-14 text-color-gray">Avaliações no Google</div></div></div></div>
    </div>
    <div className="review-block google-review-layout">
     <div className="review-left"><div className="review-img-block"><img src="/images/dante/hero.jpg" width="1536" height="1024" loading="lazy" alt="Personal trainer em academia" className="review-img"/></div></div>
     <Carousel className="review-slider google-comment-slider w-slider" maskClassName="review-mask w-slider-mask" leftClassName="slider-navigator left w-slider-arrow-left" rightClassName="slider-navigator right w-slider-arrow-right" leftIcon={<span aria-hidden="true">←</span>} rightIcon={<span aria-hidden="true">→</span>}>
      {reviews.map(review => <div className="review-slide w-slide" key={review.name}><div className="review-right"><div className="review-content"><Stars/><h3 className="heading-28">{review.text}</h3><div className="author-block"><div className="author-img-block"><img src={review.image} width="48" height="48" alt="" loading="lazy" className="author-img"/></div><div className="author-content"><div className="text-size-18 text-weight-medium text-color-dark">{review.name}</div><div className="text-size-14 text-color-gray">Comentário demonstrativo</div></div></div><div className="author-bottom"><button type="button" className="google-review-cta" aria-disabled="true" title="Demonstração: o link será ativado quando houver um perfil real no Google."><GoogleMark/><span>Avaliar no Google</span><span aria-hidden="true">↗</span></button></div></div></div></div>)}
     </Carousel>
    </div>
   </div>
  </section>
 );
}
