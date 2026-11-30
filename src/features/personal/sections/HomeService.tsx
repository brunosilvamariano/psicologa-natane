import { ServiceDeck } from "../Interactive";
export default function HomeService() {
  return (
    <section lang="pt-BR" id="services" className="section service">
      <div className="container">
        <div className="section-header">
          <div className="header-left">
            <div className="header-intro-tag">
              <div className="intro-tag-dot"></div>
              <div className="intro-txt">{"Treinamento"}</div>
            </div>
            <h2 className="heading-52">{"Um plano para o seu próximo nível."}</h2>
          </div>
          <div className="header-right">
            <p className="text-size-16 text-color-gray">
              {
                "Do treino acompanhado ao planejamento da sua rotina, escolha o formato que combina com seus objetivos."
              }
            </p>
            <div className="primary-btn-block">
              <a href="#contact" className="primary-btn w-inline-block">
                <div className="primary-btn-text-block">
                  <div className="primary-btn-txt top">{"Encontrar meu treino"}</div>
                  <div className="primary-btn-txt top">{"Encontrar meu treino"}</div>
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
        <ServiceDeck>
          <div className="service-block one">
            <img
              src="/images/dante/service-presencial.webp"
              loading="lazy"
              width="1536"
              height="1024"
              alt="Personal trainer orientando aluno no exercício com halter"
              sizes="(max-width: 767px) 100vw, 584px"
              className="service-img"
            />
            <div className="overlay-block one">
              <div className="service-number-block">
                <div className="service-number one">{"01"}</div>
              </div>
              <div className="initial-title-block one">
                <h3 className="service-initial-title">{"Personal presencial"}</h3>
              </div>
              <div className="service-white-box one">
                <div className="service-top-block">
                  <h4 className="service-title">{"Personal presencial"}</h4>
                  <div className="service-price-text">
                    {"Formato "}
                    <strong>{"presencial"}</strong>
                  </div>
                </div>
                <div className="text-size-16 text-color-gray">
                  {
                    "Acompanhamento de perto para ajustar a execução, orientar as cargas e aproveitar cada sessão."
                  }
                </div>
                <div className="service-chip-wrapper">
                  <div className="service-chip">{"Execução"}</div>
                  <div className="service-chip">{"Orientação"}</div>
                  <div className="service-chip">{"Ajustes de carga"}</div>
                  <div className="service-chip">{"Seu objetivo"}</div>
                </div>
                <div className="service-btn-block">
                  <div className="primary-btn-block">
                    <a href="#contact" className="primary-btn w-inline-block">
                      <div className="primary-btn-text-block">
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
                        </div>
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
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
          </div>
          <div className="service-block two">
            <img
              src="/images/dante/service-consultoria.webp"
              loading="lazy"
              width="1536"
              height="1024"
              alt="Personal trainer conduzindo consultoria online pelo computador"
              sizes="(max-width: 479px) 100vw, 300px"
              className="service-img"
            />
            <div className="overlay-block two">
              <div className="service-number-block">
                <div className="service-number two">{"02"}</div>
              </div>
              <div className="initial-title-block two">
                <h3 className="service-initial-title">{"Consultoria online"}</h3>
              </div>
              <div className="service-white-box two">
                <div className="service-top-block">
                  <h4 className="service-title">{"Consultoria online"}</h4>
                  <div className="service-price-text">
                    {"Formato "}
                    <strong>{"online"}</strong>
                  </div>
                </div>
                <div className="text-size-16 text-color-gray">
                  {
                    "Planejamento individual para treinar onde você estiver, com orientações claras e ajustes ao longo do processo."
                  }
                </div>
                <div className="service-chip-wrapper">
                  <div className="service-chip">{"Plano individual"}</div>
                  <div className="service-chip">{"Flexibilidade"}</div>
                  <div className="service-chip">{"Acompanhamento"}</div>
                  <div className="service-chip">{"Revisões"}</div>
                </div>
                <div className="service-btn-block">
                  <div className="primary-btn-block">
                    <a href="#contact" className="primary-btn w-inline-block">
                      <div className="primary-btn-text-block">
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
                        </div>
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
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
          </div>
          <div className="service-block three">
            <img
              src="/images/dante/service-hipertrofia.webp"
              loading="lazy"
              width="1536"
              height="1024"
              alt="Treino de força com halteres"
              sizes="(max-width: 767px) 100vw, 584px"
              className="service-img"
            />
            <div className="overlay-block three">
              <div className="service-number-block">
                <div className="service-number three">{"03"}</div>
              </div>
              <div className="initial-title-block three">
                <h3 className="service-initial-title">{"Força e hipertrofia"}</h3>
              </div>
              <div className="service-white-box three">
                <div className="service-top-block">
                  <h4 className="service-title">{"Força e hipertrofia"}</h4>
                  <div className="service-price-text">
                    {"Formato "}
                    <strong>{"individual"}</strong>
                  </div>
                </div>
                <div className="text-size-16 text-color-gray">
                  {
                    "Treinos estruturados para desenvolver força e massa muscular, respeitando seu nível e sua recuperação."
                  }
                </div>
                <div className="service-chip-wrapper">
                  <div className="service-chip">{"Força"}</div>
                  <div className="service-chip">{"Hipertrofia"}</div>
                  <div className="service-chip">{"Progressão"}</div>
                  <div className="service-chip">{"Recuperação"}</div>
                </div>
                <div className="service-btn-block">
                  <div className="primary-btn-block">
                    <a href="#contact" className="primary-btn w-inline-block">
                      <div className="primary-btn-text-block">
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
                        </div>
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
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
          </div>
          <div className="service-block four">
            <img
              src="/images/dante/service-condicionamento.webp"
              loading="lazy"
              width="1536"
              height="1024"
              alt="Personal trainer acompanhando treino em bicicleta ergométrica"
              sizes="(max-width: 767px) 100vw, 584px"
              className="service-img"
            />
            <div className="overlay-block four">
              <div className="service-number-block four">
                <div className="service-number four">{"04"}</div>
              </div>
              <div className="initial-title-block four">
                <h3 className="service-initial-title">{"Condicionamento"}</h3>
              </div>
              <div className="service-white-box four">
                <div className="service-top-block">
                  <h4 className="service-title">{"Condicionamento"}</h4>
                  <div className="service-price-text">
                    {"Formato "}
                    <strong>{"personalizado"}</strong>
                  </div>
                </div>
                <div className="text-size-16 text-color-gray">
                  {
                    "Mais preparo para os desafios do dia a dia, com sessões que combinam resistência, mobilidade e movimento."
                  }
                </div>
                <div className="service-chip-wrapper">
                  <div className="service-chip">{"Resistência"}</div>
                  <div className="service-chip">{"Mobilidade"}</div>
                  <div className="service-chip">{"Disposição"}</div>
                  <div className="service-chip">{"Constância"}</div>
                </div>
                <div className="service-btn-block">
                  <div className="primary-btn-block">
                    <a href="#contact" className="primary-btn w-inline-block">
                      <div className="primary-btn-text-block">
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
                        </div>
                        <div className="primary-btn-txt top">
                          {"Quero saber mais"}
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
          </div>
        </ServiceDeck>
      </div>
    </section>
  );
}
