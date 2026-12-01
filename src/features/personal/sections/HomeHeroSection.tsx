import { stautContent as copy, stautBookingUrl as bookingUrl } from "../staut-content";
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
                <a href="#care" className="transparent-btn w-inline-block">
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
                  src="/images/staut/andressa-staut.webp"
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
                </div>
                <div className="hero-insight-bottom-line">
                  <h2 className="hero-insight-title">{copy.insight}</h2>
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
              <div className="staut-signature"><span>Singularidade em primeiro lugar</span></div>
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
                    src="/images/staut/andressa-staut.webp"
                    loading="lazy"
                    width="3456"
                    height="5184"
                    alt="Andressa Staut"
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
