import SectionNavigation from "./SectionNavigation";
import type { ReactNode } from "react";
// import FloatingWhatsApp from "./FloatingWhatsApp";
import Navbar from "./Navbar";
// import Footer from "./sections/Footer";
export default function PersonalSite({ children }: { children: ReactNode }) {
  return (
    <div className="personal-site w-mod-js w-mod-ix" lang="pt-BR">
      <a className="site-skip-link" href="#personal-content">
        Pular para o conteúdo
      </a>
      <SectionNavigation />
      <Navbar />
      <main id="personal-content" tabIndex={-1}>
        {children}
      </main>
      {/* Rodapé e botão flutuante preservados para a versão completa.
      <Footer />
      <FloatingWhatsApp />
      */}
    </div>
  );
}
