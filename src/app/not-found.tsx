import Link from 'next/link'
import { SiteFooter } from '../site/SiteFooter'
import { SiteHeader } from '../site/SiteHeader'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="container py-5 my-5 text-center">
        <p className="section-title text-primary mb-2">Erro 404</p>
        <h1 className="display-4 mb-3">Página não encontrada</h1>
        <p className="fs-5 mb-4">A página solicitada não foi encontrada. Acesse o início ou entre em contato com Carol Durando.</p>
        <Link className="btn btn-primary py-3 px-4" href="/">Ir para o início</Link>
      </main>
      <SiteFooter />
    </>
  )
}
