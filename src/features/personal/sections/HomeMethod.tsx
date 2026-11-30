import { MobileCardStack } from "../Interactive";

export default function HomeMethod() {
  return (
    <section lang="pt-BR" id="process" className="section how-we-work">
      <div className="container">
        <div className="step-main-block">
          <div className="section-header">
            <div className="header-left">
              <div className="header-intro-tag">
                <div className="intro-tag-dot bg-white"></div>
                <div className="intro-txt text-color-white">
                  {"O método"}
                </div>
              </div>
              <h2 className="heading-52 text-color-white">
                {"Intenção em cada etapa."}
              </h2>
            </div>
            <div className="header-right">
              <p className="text-size-16 text-color-light">
                {
                  "Entender seu ponto de partida, planejar o treino e acompanhar a evolução. Um processo claro para você saber o que está construindo."
                }
              </p>
            </div>
          </div>
          <MobileCardStack>
            <div className="step-block">
              <div className="step-top">
                <div className="text-size-16 text-weight-medium text-color-green">
                  {"Etapa 01"}
                </div>
              </div>
              <div className="step-bottom">
                <h3 className="heading-26 text-color-white">{"Entender"}</h3>
                <div className="text-size-16 text-weight-medium text-color-light-gray">
                  {
                    "Conversamos sobre seus objetivos, sua experiência e o tempo que você pode dedicar ao treino."
                  }
                </div>
              </div>
            </div>
            <div className="step-block">
              <div className="step-top">
                <div className="text-size-16 text-weight-medium text-color-green">
                  {"Etapa 02"}
                </div>
              </div>
              <div className="step-bottom">
                <h3 className="heading-26 text-color-white">{"Planejar"}</h3>
                <div className="text-size-16 text-weight-medium text-color-light-gray">
                  {
                    "Organizamos exercícios, frequência e intensidade de acordo com seu nível e sua rotina."
                  }
                </div>
              </div>
            </div>
            <div className="step-block">
              <div className="step-top">
                <div className="text-size-16 text-weight-medium text-color-green">
                  {"Etapa 03"}
                </div>
              </div>
              <div className="step-bottom">
                <h3 className="heading-26 text-color-white">{"Treinar"}</h3>
                <div className="text-size-16 text-weight-medium text-color-light-gray">
                  {
                    "A execução vem primeiro. Cada sessão tem um propósito, com orientação para treinar com consciência."
                  }
                </div>
              </div>
            </div>
            <div className="step-block">
              <div className="step-top">
                <div className="text-size-16 text-weight-medium text-color-green">
                  {"Etapa 04"}
                </div>
              </div>
              <div className="step-bottom">
                <h3 className="heading-26 text-color-white">{"Ajustar"}</h3>
                <div className="text-size-16 text-weight-medium text-color-light-gray">
                  {
                    "Observamos sua resposta ao treino e ajustamos o plano para que o próximo passo faça sentido."
                  }
                </div>
              </div>
            </div>
          </MobileCardStack>
        </div>
      </div>
    </section>
  );
}
