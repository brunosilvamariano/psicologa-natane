import Link from 'next/link'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'
import type { ContentPage as ContentPageData } from './pages'
import { whatsappHref } from './contact'

export function ContentPage({ page }: { page: ContentPageData }) {
  const isContactPage = page.slug[0] === 'contato'

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="container-fluid page-header py-5 mb-5">
          <div className="container py-4">
            <p className="section-title text-primary mb-2">Carol Durando · Psicóloga e Sexóloga</p>
            <h1 className="display-4 mb-3">{page.title}</h1>
            <p className="fs-5 mb-0">{page.intro}</p>
          </div>
        </section>

        <section className="container py-4 mb-5">
          {isContactPage ? (
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-7">
                <div className="h-100 p-4 p-lg-5 bg-light rounded">
                  <p className="section-title text-primary mb-2">Fale comigo</p>
                  <h2 className="h3 mb-3">Vamos conversar sobre o seu momento?</h2>
                  <p>Entre em contato para saber mais sobre o atendimento e consultar horários disponíveis.</p>
                  <a className="btn btn-primary py-3 px-4 mt-2" href={whatsappHref('appointment')} target="_blank" rel="noopener noreferrer">
                    Conversar pelo WhatsApp
                  </a>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="h-100 p-4 p-lg-5 border rounded">
                  <h2 className="h4 mb-4">Informações de contato</h2>
                  <p><strong>Atendimento:</strong> presencial e online</p>
                  <p><strong>CRP:</strong> 12/11078</p>
                  <p><strong>Telefone:</strong> <a href="tel:+554791146689">+55 47 9114-6689</a></p>
                  <p className="mb-0"><strong>E-mail:</strong> <a href="mailto:carol.durando@gmail.com">carol.durando@gmail.com</a></p>
                </div>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {page.sections.map((section, index) => (
                <article className="col-md-6 col-lg-4" key={section.title}>
                  <div className="h-100 p-4 bg-light rounded">
                    <p className="text-primary fw-semibold mb-2">{String(index + 1).padStart(2, '0')}</p>
                    <h2 className="h4 mb-3">{section.title}</h2>
                    <p className="mb-0">{section.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="text-center mt-5">
            <Link className="btn btn-outline-primary py-3 px-4" href="/">Voltar ao início</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
