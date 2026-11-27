import Link from 'next/link'
import brand from './brand.json'
import { whatsappHref } from './contact'

export function SiteFooter() {
  return (
    <footer className="container-fluid footer py-5">
      <div className="container">
        <div className="row g-5 py-5">
          <div className="col-lg-4 col-md-6">
            <h2 className="h4 text-light mb-4">{brand.name}</h2>
            <p>Psicóloga e sexóloga · CRP 12/11078</p>
            <p className="mb-2"><a href={`tel:${brand.phone}`} className="footer-phone">{brand.phone}</a></p>
            <p className="mb-2"><a href={`mailto:${brand.email}`}>{brand.email}</a></p>
          </div>
          <div className="col-lg-4 col-md-6">
            <h2 className="h4 text-light mb-4">Navegação</h2>
            <Link className="btn btn-link d-block" href="/sobre-nos">Sobre mim</Link>
            <Link className="btn btn-link d-block" href="/servicos">Atendimento</Link>
            <Link className="btn btn-link d-block" href="/intervencoes">Palestras</Link>
            <Link className="btn btn-link d-block" href="/contato">Contato</Link>
          </div>
          <div className="col-lg-4 col-md-6">
            <h2 className="h4 text-light mb-4">Vamos conversar?</h2>
            <p>{brand.serviceArea}. Entre em contato para consultar a disponibilidade.</p>
            <a className="btn btn-primary py-3 px-4" href={whatsappHref('general')} target="_blank" rel="noopener noreferrer">
              Fale comigo pelo WhatsApp
            </a>
          </div>
        </div>
        <div className="copyright pt-4 border-top">
          <p className="mb-0 text-center">© {new Date().getFullYear()} Carol Durando. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
