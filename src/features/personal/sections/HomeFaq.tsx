import { AccordionItem, Reveal } from "../Interactive";
export default function HomeFaq() {
  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="faq-wrapper">
          <Reveal as="div" className="faq-left">
            <div className="header-intro-tag mb-24">
              <div className="intro-tag-dot"></div>
              <div className="intro-txt">{"Dúvidas frequentes"}</div>
            </div>
            <h2 className="heading-52">{"Clareza antes de começar."}</h2>
            <div className="faq-help-box">
              <h3 className="heading-22">{"Quer conversar?"}</h3>
              <div className="text-size-16 text-color-gray">
                {"Conte seu objetivo e tire suas dúvidas sobre o acompanhamento."}
              </div>
              <div className="primary-btn-block">
                <a href="#contact" className="primary-btn w-inline-block">
                  <div className="primary-btn-text-block">
                    <div className="primary-btn-txt top">Falar sobre meu treino</div>
                    <div className="primary-btn-txt top" aria-hidden="true">Falar sobre meu treino</div>
                  </div>
                  <div className="primary-btn-icon-box"><div className="primary-btn-icon-block">
                    <img width="20" height="20" alt="" src="/ui/arrow-light.webp" className="primary-btn-icon black" />
                    <img width="20" height="20" alt="" src="/ui/arrow-dark.webp" className="primary-btn-icon white" />
                  </div></div>
                  <div className="primary-btn-bg-block" />
                </a>
              </div>
            </div>
          </Reveal>
          <div className="faq-right">
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"Preciso ter experiência para começar?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "Não. O planejamento considera seu ponto de partida. Os exercícios e a intensidade devem acompanhar seu nível de experiência."
                  }
                </div>
              </div>
            </AccordionItem>
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"Como é definido o meu treino?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "A partir dos seus objetivos, histórico de treino, disponibilidade e condições para praticar. O plano é ajustado conforme sua resposta."
                  }
                </div>
              </div>
            </AccordionItem>
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"Qual é a diferença entre presencial e online?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "No presencial, a orientação acontece durante a sessão. No online, o planejamento e o acompanhamento são organizados para você executar a rotina com mais autonomia."
                  }
                </div>
              </div>
            </AccordionItem>
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"Quantas vezes por semana devo treinar?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "A frequência depende do seu objetivo, nível e disponibilidade. O importante é construir uma rotina consistente e compatível com sua recuperação."
                  }
                </div>
              </div>
            </AccordionItem>
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"Como vou acompanhar minha evolução?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "Execução, cargas, resistência e regularidade ajudam a observar o progresso. Os critérios são definidos de acordo com o que você quer desenvolver."
                  }
                </div>
              </div>
            </AccordionItem>
            <AccordionItem
              className="accordion w-dropdown"
              questionClassName="question-block w-dropdown-toggle"
              panelClassName="answer-box w-dropdown-list"
              question={
                <>
                  {" "}
                  <h4 className="question-txt">
                    {"O treino inclui orientação alimentar?"}
                  </h4>
                  <div className="faq-icon-block">
                    <div className="faq-line vertical"></div>
                    <div className="faq-line horizontal"></div>
                  </div>
                </>
              }
            >
              <div className="answer-block">
                <div className="text-size-16 text-color-gray">
                  {
                    "O foco deste acompanhamento é o exercício físico. Para um plano alimentar individual, procure um nutricionista."
                  }
                </div>
              </div>
            </AccordionItem>
          </div>
        </div>
      </div>
    </section>
  );
}
