import Link from "next/link";
import PersonalSite from "@/features/personal/Site";
export default function NotFound() {
  return (
    <PersonalSite>
      <section className="section">
        <div className="container site-not-found">
          <div className="hero-tag-flex">404 — PÁGINA NÃO ENCONTRADA</div>
          <h1>Vamos voltar ao seu treino.</h1>
          <p className="text-size-18 text-color-gray">
            A página que você procura não está disponível.
          </p>
          <Link className="green-btn w-inline-block" href="/">
            Voltar ao início
          </Link>
        </div>
      </section>
    </PersonalSite>
  );
}
