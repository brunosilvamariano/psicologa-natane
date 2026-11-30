import { personalContent as copy, personalBookingUrl as bookingUrl } from "../personal-content";
import { Reveal } from "../Interactive";
export default function HomeHeroSection() {
  return (
    <section lang="pt-BR" id="home" className="hero-section">
      <div className="container">
        <div className="hero-top-wrapper">
          <div className="hero-top-left">
            <div className="hero-left-top">
              <div
                className="hero-tag-flex"
              >
                <div className="hero-tag-dot"></div>
                <div>{copy.heroTag}</div>
              </div>
              <h1 className="hero-title">
                {copy.titleStart}
                <span className="green-span">{copy.titleHighlight}</span>
                {copy.titleEnd}
              </h1>
            </div>
          </div>
          <Reveal as="div" className="hero-top-right">
            <div className="text-size-18 text-color-gray">
              {
                copy.heroDescription
              }
            </div>
            <div className="hero-btn-wrap">
              <div className="primary-btn-block">
                <a
                  href={bookingUrl}
                  className="primary-btn w-inline-block"
                >
                  <div className="primary-btn-text-block">
                    <div className="primary-btn-txt top">
                      {copy.book}
                    </div>
                    <div className="primary-btn-txt top">
                      {copy.book}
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
              <div
                className="transparent-btn-block"
              >
                <a href="#process" className="transparent-btn w-inline-block">
                  <div className="transparent-txt-block">
                    <div className="transparent-btn-txt top">
                      {copy.explore}
                    </div>
                    <div className="transparent-btn-txt bottom">
                      {copy.explore}
                    </div>
                  </div>
                  <div className="transparent-btn-bg-block"></div>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="hero-bottom-wrapper">
          <Reveal as="div" className="hero-bottom-left">
            <div className="hero-video-block">
              <div className="hero-video w-background-video w-background-video-atom">
                <img
                  src="/images/dante/hero.jpg"
                  alt={copy.heroAlt}
                  width="1536"
                  height="1024"
                  fetchPriority="high"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="hero-video-content-box">
                  <div className="hero-white-box-tag-flex">
                    <div className="hero-white-box-tag-dot"></div>
                    <div className="text-size-14 text-weight-medium text-color-gray text-style-uppercase">
                      {copy.photoTag}
                    </div>
                  </div>
                  <div className="text-size-20 text-weight-medium text-color-dark">
                    {copy.photoCaption}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="hero-bottom-right">
            <Reveal as="div" className="hero-insight-wrapper">
              <div className="hero-insight-block">
                <div className="hero-insight-top-line">
                  <div className="text-size-16 text-weight-medium text-color-dark">
                    {copy.approach}
                  </div>
                  <img
                    src="/images/dante/symbol.svg"
                    loading="lazy"
                    width="33"
                    height="22"
                    alt=""
                    className="hero-insight-icon"
                  />
                </div>
                <div className="hero-insight-bottom-line">
                  <h2 className="hero-insight-title">{"Força"}</h2>
                </div>
              </div>
              <div className="hero-insight-block bg-black">
                <div className="hero-insight-top-line">
                  <div className="text-size-16 text-weight-medium text-color-light-gray">
                    {copy.trainingStyle}
                  </div>
                </div>
                <div className="hero-insight-bottom-line">
                  <h2 className="hero-insight-title text-color-white">
                    {copy.online}
                  </h2>
                  <div className="text-size-14 text-color-light-gray">
                    {""}
                    <br />
                    {""}
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal as="div" className="hero-review-block">
              <div className="dante-signature" aria-label="Disciplina, força e atitude">
                <div className="dante-signature-seal" aria-hidden="true">
                  <svg width="32" height="38" viewBox="45 26 110 145" fill="none">
                    <path d="M100 32c-30 0-47 21-47 48v28l16 14v25l17 16h28l17-16v-25l16-14V80c0-27-17-48-47-48Z" fill="currentColor" />
                    <path d="m65 81 29 9-7 19-18-5Zm70 0-29 9 7 19 18-5Zm-35 25-9 17h18Z" fill="#111111" />
                    <path d="M80 136v13m13-13v18m14-18v18m13-18v13" stroke="#111111" strokeWidth="5" />
                    <path d="m100 41-5 31 10-10-5 22" stroke="#ff0000" strokeWidth="3" />
                  </svg>
                </div>
                <div className="dante-signature-type" aria-hidden="true">
                  <span>DISCIPLINA</span>
                  <span className="dante-signature-sub">FORÇA &amp; ATITUDE</span>
                </div>
                <span className="dante-signature-rule" aria-hidden="true" />
              </div>
              <div className="hero-review-txt-block">
                <div className="text-size-22 text-color-dark">
                  {
                    copy.reflection
                  }
                </div>
              </div>
              <div className="hero-review-author-block">
                <div className="hero-author-img-block">
                  <img
                    src="/images/dante/strength.svg"
                    loading="lazy"
                    width="3456"
                    height="5184"
                    alt="Atleta levantando um halter"
                    className="hero-author-image"
                  />
                </div>
                <div className="hero-author-content">
                  <div className="text-size-16 text-weight-medium text-color-dark">
                    {copy.together}
                  </div>
                  <div>{copy.commitment}</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
