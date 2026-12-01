import { stautContent as copy, stautBookingUrl as bookingUrl } from "../staut-content";
import { Reveal, ScrollText } from "../Interactive";
export default function HomeAbout() {
  return (
    <section lang="pt-BR" id="about" className="section about">
      <div className="container">
        <div className="about-header">
          <div className="about-header-left">
            <div className="header-intro-tag">
              <div className="intro-tag-dot"></div>
              <div className="intro-txt">{copy.aboutTag}</div>
            </div>
          </div>
          <div className="about-header-right">
            <ScrollText className="heading-44 about-heading">
              {
                copy.biography
              }
            </ScrollText>
            <div className="primary-btn-block">
              <a href={bookingUrl} className="primary-btn w-inline-block">
                <div className="primary-btn-text-block">
                  <div className="primary-btn-txt top">{copy.book}</div>
                  <div className="primary-btn-txt top">{copy.book}</div>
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
        <div className="about-wrapper">
          <Reveal as="div" className="about-img-block">
            <img
              src="/images/staut/andressa-staut.webp"
              loading="lazy"
              width="2276"
              height="1260"
              alt={copy.aboutAlt}
              srcSet="/images/staut/andressa-staut.webp 1207w"
              sizes="100vw"
              className="about-image"
              style={{ objectPosition: "50% 30%" }}
            />
          </Reveal>
          <div className="about-box-wrapper">
            <Reveal as="div" className="about-box">
              <div className="text-size-14 text-color-gray">
                {copy.experience}
              </div>
              <h3 className="about-insight-number professional-registration">{copy.experienceValue}</h3>
            </Reveal>
            <Reveal as="div" className="about-box">
              <div className="text-size-14 text-color-gray">
                {copy.modalities}
              </div>
              <h3 className="about-insight-number">{copy.modalityValue}</h3>
            </Reveal>
            <Reveal
              as="div"
              id="about-principles"
              className="about-black-box"
            >
              <div className="text-size-14 text-weight-medium text-color-green">
                {copy.principles}
              </div>
              <div className="about-list-wrapper">
                <div className="about-list-block">
                  <img
                    src="/ui/check.svg"
                    loading="lazy"
                    width="36"
                    height="222"
                    alt=""
                    className="about-list-icon"
                  />
                  <div className="text-size-16 text-color-white">
                    {copy.patterns}
                  </div>
                </div>
                <div className="about-list-block">
                  <img
                    src="/ui/check.svg"
                    loading="lazy"
                    width="36"
                    height="222"
                    alt=""
                    className="about-list-icon"
                  />
                  <div className="text-size-16 text-color-white">
                    {copy.clarity}
                  </div>
                </div>
                <div className="about-list-block">
                  <img
                    src="/ui/check.svg"
                    loading="lazy"
                    width="36"
                    height="222"
                    alt=""
                    className="about-list-icon"
                  />
                  <div className="text-size-16 text-color-white">
                    {copy.pace}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
