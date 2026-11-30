import { PreviewForm } from "../Interactive";
export default function Footer() {
  return (
    <section className="footer">
      <div className="container">
        <div className="footer-block">
          <div className="footer-wrapper">
            <div className="footer-left">
              <a href="#home" className="footer-logo w-inline-block w--current">
                <img
                  width="30"
                  height="30"
                  alt="Dante Voss — Personal Trainer"
                  src="/images/dante/logo-dark.svg"
                  loading="lazy"
                  className="footer-icon"
                />
              </a>
              <div className="text-size-16 text-color-light-gray">
                {
                  "Dante Voss. Treinamento personalizado com técnica, consistência e força com propósito."
                }
              </div>
              <div className="footer-form w-form">
                <PreviewForm
                  className="footer-form-block"
                  name="Cadastro de novidades sobre treino"
                >
                  <div className="field-block">
                    <div className="footer-input-block">
                      <input
                        className="subscribe-field w-input"
                        autoComplete="email"
                        maxLength={256}
                        name="Newsletter-Email"
                        data-name="Newsletter Email"
                        aria-label="Seu e-mail"
                        placeholder="seu@email.com"
                        type="email"
                        id="newsletter-email"
                        required={true}
                      />
                      <input
                        type="submit"
                        data-wait="Aguarde..."
                        className="footer-submit-btn w-button"
                        defaultValue="Cadastrar"
                      />
                    </div>
                  </div>
                </PreviewForm>
                <div className="form-success w-form-done">
                  <div>
                    {
                      "Cadastro recebido. Novidades sobre treino e movimento a caminho."
                    }
                  </div>
                </div>
                <div className="form-error w-form-fail">
                  <div>
                    {
                      "Confira seu e-mail e tente novamente."
                    }
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-link-wrapper">
              <div className="footer-link-list-block">
                <div className="footer-list-title">{"Explore"}</div>
                <div className="footer-link-list">
                  <a href="#about" className="text-size-16 text-color-white">
                    {"Sobre mim"}
                  </a>
                  <a href="#services" className="text-size-16 text-color-white">
                    {"Treinamento"}
                  </a>
                  <a href="#work" className="text-size-16 text-color-white">
                    {"Resultados"}
                  </a>
                  <a href="#team" className="text-size-16 text-color-white">
                    {"Para quem"}
                  </a>
                  <a href="#pricing" className="text-size-16 text-color-white">
                    {"Formatos"}
                  </a>
                  <a href="#contact" className="text-size-16 text-color-white">
                    {"Contato"}
                  </a>
                </div>
              </div>
              <div className="footer-link-list-block">
                <div className="footer-list-title">{"Seu treino"}</div><div className="footer-link-list"><a href="#process" className="text-size-16 text-color-white">Método</a><a href="#testimonials" className="text-size-16 text-color-white">Avaliações</a><a href="#faq" className="text-size-16 text-color-white">Dúvidas frequentes</a><a href="#social" className="text-size-16 text-color-white">Dentro do treino</a></div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-bottom-left">
              <div className="text-size-14 text-color-light-gray">
                {"© 2026 Dante Voss. Projeto demonstrativo. "}
                <a
                  href="#about"
                  className="footer-bottom-link"
                >
                  <strong>{"Personal Trainer"}</strong>
                </a>
              </div>
            </div>
            <div className="footer-right">
              <div className="text-size-14 text-color-light-gray">
                <a
                  href="#contact"
                  className="footer-bottom-link"
                >
                  {"Vamos conversar"}
                </a>
                {" · "}
                <a href="#home" className="footer-bottom-link">
                  {"Força com propósito."}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
