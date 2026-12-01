import HomeHeroSection from "../sections/HomeHeroSection";
import HomeTrainingIntro from "../sections/HomeTrainingIntro";
import HomeAbout from "../sections/HomeAbout";
/* Seções preservadas para a próxima etapa da apresentação.
import HomeService from "../sections/HomeService";
import HomeWork from "../sections/HomeWork";
import HomeMethod from "../sections/HomeMethod";
import HomeAudience from "../sections/HomeAudience";
import HomeTestimonials from "../sections/HomeTestimonials";
import HomePricing from "../sections/HomePricing";
import HomeFaq from "../sections/HomeFaq";
import HomeSocial from "../sections/HomeSocial";
import HomeCta from "../sections/HomeCta";
*/
export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeTrainingIntro />
      <HomeAbout />
      {/* Seções após o about temporariamente desativadas.
      <HomeService />
      <HomeWork />
      <HomeMethod />
      <HomeAudience />
      <HomeTestimonials />
      <HomePricing />
      <HomeFaq />
      <HomeSocial />
      <HomeCta />
      */}
    </>
  );
}
