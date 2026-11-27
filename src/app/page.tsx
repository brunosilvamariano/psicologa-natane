import Link from 'next/link'
import { SiteFooter } from '../site/SiteFooter'
import { SiteHeader } from '../site/SiteHeader'
import { whatsappHref } from '../site/contact'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="container-fluid p-0" id="inicio" data-section="carousel">
          <div className="header-carousel hero-static py-5">
            <div className="container py-5">
              <div className="row g-4 g-lg-5 align-items-center">
                <div className="col-lg-6">
                  <div className="carousel-text">
                    <h1 className="display-1 mb-3">Psicoterapia para <span className="text-highlight">cuidar de você.</span></h1>
                    <p className="fs-5 mb-5">Atendimento psicológico para <strong>adultos, casais e crianças</strong>, presencial e online. Um espaço de escuta para compreender emoções, lidar com desafios e construir novas possibilidades.</p>
                    <div className="d-flex flex-wrap gap-3">
                      <a className="btn btn-primary py-3 px-4" href={whatsappHref('appointment')} target="_blank" rel="noopener noreferrer">
                        <img className="site-icon me-2" src="/icons/fa-whatsapp.svg" alt="" width="21" height="21" />
                        Agendar consulta
                      </a>
                      <Link className="btn btn-secondary py-3 px-4" href="/servicos">
                        <img className="site-icon me-2" src="/icons/carol-services.svg" alt="" width="21" height="21" />
                        Conhecer os serviços
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="hero-portrait">
                    <div className="carousel-img">
                      <img className="w-100" src="/images/carol/retrato-azul.webp" alt="Carol Durando, psicóloga e sexóloga, usando blazer azul no consultório" width="1200" height="1200" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-fluid py-5 carol-about-original" id="sobre-carol">
          <div className="container">
            <div className="row g-5 align-items-center">
              <div className="col-lg-6">
                <div className="carol-editorial" role="group" aria-label="Retratos de Carol Durando">
                  <div className="carol-editorial__gallery" aria-hidden="true">
                    <div className="carol-editorial__panel carol-editorial__panel--left"><img src="/images/carol/editorial-retrato.webp" alt="" loading="lazy" /></div>
                    <div className="carol-editorial__panel carol-editorial__panel--center"><img src="/images/carol/editorial-leitura.webp" alt="" loading="lazy" /></div>
                    <div className="carol-editorial__panel carol-editorial__panel--right"><img src="/images/carol/editorial-blazer.webp" alt="" loading="lazy" /></div>
                  </div>
                  <img className="carol-editorial__foreground" src="/images/carol/editorial-principal.webp" alt="Carol Durando de pé, com os braços cruzados, usando blusa listrada e saia branca" width="750" height="1500" loading="lazy" />
                </div>
              </div>
              <div className="col-lg-6 carol-bio">
                <p className="carol-bio__eyebrow">Sobre a Carol</p>
                <h2>Cuidado e escuta para a <span>sua história.</span></h2>
                <p className="carol-bio__intro"><strong>Desde 2012,</strong> cuido e desenvolvo pessoas por meio da psicologia clínica, da sexologia e da orientação profissional.</p>
                <h3 className="carol-bio__care">Um cuidado que respeita você</h3>
                <p className="carol-bio__description">Escuta e respeito à singularidade de cada pessoa.</p>
                <ul className="carol-bio__services" id="atuacao">
                  <li><span className="carol-bio__icon"><img src="/icons/fa-users.svg" alt="" width="24" height="24" /></span><div><h4>Adultos, casais e crianças</h4><p>Atenção a diferentes momentos da vida</p></div></li>
                  <li><span className="carol-bio__icon"><img src="/icons/carol-session.svg" alt="" width="24" height="24" /></span><div><h4>Presencial e online</h4><p>Cuidado em diferentes formatos</p></div></li>
                  <li><span className="carol-bio__icon"><img src="/icons/carol-services.svg" alt="" width="24" height="24" /></span><div><h4>Palestras e orientação profissional</h4><p>Diálogo, conhecimento e novas perspectivas</p></div></li>
                </ul>
                <div className="carol-bio__contact" id="contato">
                  <p>Vamos conversar sobre o seu momento?</p>
                  <a className="btn btn-primary py-3 px-4" href={whatsappHref('appointment')} target="_blank" rel="noopener noreferrer">
                    <img className="site-icon me-2" src="/icons/fa-whatsapp.svg" alt="" width="21" height="21" />
                    <span>Agendar consulta</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-fluid carol-intro mb-5">
          <div className="container">
            <div className="carol-intro__inner">
              <img className="carol-intro__mark" src="/brand/carol-durando/carol-symbol-white.png" alt="" width="44" height="54" loading="lazy" />
              <div className="carol-intro__copy">
                <p className="carol-intro__eyebrow">Conheça a Carol</p>
                <h2>Um encontro com a sua história.</h2>
                <p className="carol-intro__description">Minha trajetória, minha atuação e o cuidado que orienta cada atendimento.</p>
              </div>
              <Link className="carol-intro__link" href="/sobre-nos">
                <span>Sobre mim</span>
                <span className="carol-intro__arrow" aria-hidden="true"><img src="/icons/bi-chevron-right.svg" alt="" width="24" height="24" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="container py-5 mb-5">
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <article className="h-100 p-4 bg-light rounded">
                <h2 className="h4 mb-3">Psicoterapia e sexologia</h2>
                <p>Um espaço de escuta e cuidado para compreender questões emocionais e relacionadas à sexualidade.</p>
                <Link href="/servicos">Conheça o atendimento</Link>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="h-100 p-4 bg-light rounded">
                <h2 className="h4 mb-3">Orientação profissional</h2>
                <p>Reflexão sobre escolhas, interesses e possibilidades para a vida profissional.</p>
                <Link href="/tratamentos">Saiba mais</Link>
              </article>
            </div>
            <div className="col-md-6 col-lg-4">
              <article className="h-100 p-4 bg-light rounded">
                <h2 className="h4 mb-3">Palestras</h2>
                <p>Encontros sobre saúde emocional desenvolvidos para diferentes públicos e contextos.</p>
                <Link href="/intervencoes">Informações para eventos</Link>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <a className="carol-whatsapp-float" href={whatsappHref('general')} target="_blank" rel="noopener noreferrer" aria-label="Fale com Carol Durando pelo WhatsApp">
        <img className="site-icon" src="/icons/fa-whatsapp.svg" alt="" width="29" height="29" />
      </a>
    </>
  )
}
