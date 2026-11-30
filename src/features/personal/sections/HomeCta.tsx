export default function HomeCta() {
  return (
    <section lang="pt-BR" id="contact" className="section cta">
      <div className="container">
        <div className="cta-block">
          <div className="cta-left">
            <h2 className="cta-title">{"Seu próximo passo começa aqui."}</h2>
          </div>
          <div className="cta-right">
            <div className="text-size-18 text-color-deep-green">
              {
                "Conte o que você quer construir. Vamos encontrar um formato de treino que faça sentido para o seu momento."
              }
            </div>
            <div className="primary-btn-block">
              <a href="#pricing" className="primary-btn w-inline-block">
                <div className="primary-btn-text-block">
                  <div className="primary-btn-txt top">
                    {"Começar meu treino"}
                  </div>
                  <div className="primary-btn-txt top">
                    {"Começar meu treino"}
                  </div>
                </div>
                <div className="primary-btn-icon-box">
                  <div className="primary-btn-icon-block">
                    <img
                      width="70"
                      height="222"
                      alt=""
                      src="/ui/arrow-light.webp"
                      loading="lazy"
                      className="primary-btn-icon black"
                    />
                    <img
                      width="70"
                      height="222"
                      alt=""
                      src="/ui/arrow-dark.webp"
                      loading="lazy"
                      className="primary-btn-icon white"
                    />
                  </div>
                </div>
                <div className="primary-btn-bg-block"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
