import Hero from "../components/about/HeroTemp";
import OurPurpose from "../components/about/OurPurpose";
import History from "../components/about/History";
import PrincipalsMessage from "../components/about/PrincipalsMessage";
import CoreValues from "../components/about/CoreValues";
import WhyChoose from "../components/about/WhyChoose";


const AboutUs = () => (
  <>
    <Hero />
    <OurPurpose />
    
     
      <section className="bg-white text-gray-800 py-16 px-4 max-w-5xl mx-auto">
        <History />
      </section>

      <section className="bg- py-16 px-4 max-w-5xl mx-auto">
        <PrincipalsMessage />
      </section>

      <CoreValues />
      <WhyChoose />
  </>
)

export default AboutUs