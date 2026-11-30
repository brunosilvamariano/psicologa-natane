import { Reveal } from "../Interactive";
export default function HomeWork() {
  return (
    <section lang="pt-BR" id="work" className="section work">
      <div className="container">
        <div className="section-header work-header">
          <div className="header-left">
            <div className="header-intro-tag">
              <div className="intro-tag-dot"></div>
              <div className="intro-txt">{"Resultados"}</div>
            </div>
            <h2 className="heading-52">
              {"Evolução que ganha forma."}
            </h2>
          </div>
          <div className="header-right">
            <div className="primary-btn-block">
              <a href="#contact" className="primary-btn w-inline-block">
                <div className="primary-btn-text-block">
                  <div className="primary-btn-txt top">{"Começar minha evolução"}</div>
                  <div className="primary-btn-txt top">{"Começar minha evolução"}</div>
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
        <p className="results-demo-note text-size-14">Comparações geradas para demonstrar o layout. Não representam alunos ou resultados reais.</p>
        <Reveal as="div" className="work-outer-block">
          <div className="work-cms w-dyn-list">
            <div role="list" className="work-item-wrapper w-dyn-items">
              <div role="listitem" className="work-cms-item w-dyn-item">
                <a href="#contact" className="work-block w-inline-block">
                  <div className="work-img-block">
                    <img
                      src="/images/dante/result-masculino.webp"
                      loading="lazy"
                      width="1500"
                      height="1100"
                      alt="Antes e depois ilustrativo, gerado para demonstração"
                      sizes="(max-width: 479px) 100vw, 222px"
                      className="work-image"
                    />
                    <div className="result-comparison-labels" aria-hidden="true"><span>Antes</span><span>Depois</span></div><div className="work-tag-block">
                      <div className="work-tag-dot"></div>
                      <div className="work-tag-text">{"Antes e depois"}</div>
                    </div>
                  </div>
                  <div className="work-content">
                    <div className="work-content-left">
                      <h3 className="work-title">{"Mais definição e confiança"}</h3>
                      <div className="text-size-16 text-color-gray">
                        {"Comparação ilustrativa de evolução física"}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div role="listitem" className="work-cms-item w-dyn-item">
                <a href="#contact" className="work-block w-inline-block">
                  <div className="work-img-block">
                    <img
                      src="/images/dante/result-feminino.webp"
                      loading="lazy"
                      width="1500"
                      height="1100"
                      alt="Antes e depois ilustrativo, gerado para demonstração"
                      sizes="(max-width: 479px) 100vw, 222px"
                      className="work-image"
                    />
                    <div className="result-comparison-labels" aria-hidden="true"><span>Antes</span><span>Depois</span></div><div className="work-tag-block">
                      <div className="work-tag-dot"></div>
                      <div className="work-tag-text">{"Antes e depois"}</div>
                    </div>
                  </div>
                  <div className="work-content">
                    <div className="work-content-left">
                      <h3 className="work-title">{"Força construída com constância"}</h3>
                      <div className="text-size-16 text-color-gray">
                        {"Exemplo visual de acompanhamento individual"}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div role="listitem" className="work-cms-item w-dyn-item">
                <a href="#contact" className="work-block w-inline-block">
                  <div className="work-img-block">
                    <img
                      src="/images/dante/result-forca.webp"
                      loading="lazy"
                      width="1500"
                      height="1100"
                      alt="Antes e depois ilustrativo, gerado para demonstração"
                      sizes="(max-width: 479px) 100vw, 222px"
                      className="work-image"
                    />
                    <div className="result-comparison-labels" aria-hidden="true"><span>Antes</span><span>Depois</span></div><div className="work-tag-block">
                      <div className="work-tag-dot"></div>
                      <div className="work-tag-text">{"Antes e depois"}</div>
                    </div>
                  </div>
                  <div className="work-content">
                    <div className="work-content-left">
                      <h3 className="work-title">{"Progresso em cada etapa"}</h3>
                      <div className="text-size-16 text-color-gray">
                        {"Comparação ilustrativa de evolução com treinamento"}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
              <div role="listitem" className="work-cms-item w-dyn-item">
                <a href="#contact" className="work-block w-inline-block">
                  <div className="work-img-block">
                    <img
                      src="/images/dante/result-rotina.webp"
                      loading="lazy"
                      width="1500"
                      height="1100"
                      alt="Antes e depois ilustrativo, gerado para demonstração"
                      sizes="(max-width: 479px) 100vw, 222px"
                      className="work-image"
                    />
                    <div className="result-comparison-labels" aria-hidden="true"><span>Antes</span><span>Depois</span></div><div className="work-tag-block">
                      <div className="work-tag-dot"></div>
                      <div className="work-tag-text">{"Antes e depois"}</div>
                    </div>
                  </div>
                  <div className="work-content">
                    <div className="work-content-left">
                      <h3 className="work-title">{"Uma rotina que transforma"}</h3>
                      <div className="text-size-16 text-color-gray">
                        {"Exemplo ilustrativo de progresso pessoal"}
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
