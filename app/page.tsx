import Profile from "@/assets/images/Profile.png";
import ArrowUp from "@/assets/images/ArrowUp.png";
import ArrowRight from "@/assets/images/ArrowRight.png";
import Image from "next/image";
import Navbar from "@/components/containers/navbar/Navbar";
import Hero from "@/components/containers/hero/Hero";
import Service from "@/components/containers/service/Service";
import About from "@/components/containers/about/About";
import Skills from "@/components/containers/skills/Skills";
import Working from "@/components/containers/working/Working";
import Experience from "@/components/containers/experience/Experience";
import Portfolio from "@/components/containers/portfolio/Portfolio";
import Testimonials from "@/components/containers/testimonials/Testimonials";
import Faq from "@/components/containers/faq/Faq";
import Footer from "@/components/containers/footer/Footer";
import Contact from "@/components/containers/contact/Contact";

export default function Home() {
  const classSection = "w-full";
  return (
    <div className="">
      <main className="min-h-screen w-full flex flex-col items-center">
        <section id="home" className={`${classSection}`}>
          <Navbar />
        </section>
        <section id="hero" className={`${classSection} relative -mb-10`}>
          <Hero />
          <Image
            src={ArrowUp}
            alt="ArrowUp"
            className="hidden md:block sm:w-34.5 left-0 bottom-10 absolute"
          />
        </section>
        <div className="absolute top-0 right-0 w-full -z-10 flex justify-end">
          <Image
            src={Profile}
            alt="Profile"
            className="hidden md:block md:max-w-[660px] h-auto object-cover"
          />
        </div>
        <section id="service" className={`${classSection}`}>
          <Service />
        </section>
        <section id="about" className={`${classSection} relative`}>
          <About />
          <Image
            src={ArrowRight}
            alt="ArrowRight"
            className="hidden md:block sm:w-23 left-0 bottom-0 absolute"
          />
        </section>
        <section id="skills" className={`${classSection}`}>
          <Skills />
        </section>
        <section id="working" className={`${classSection}`}>
          <Working />
        </section>
        <section id="experience" className={`${classSection}`}>
          <Experience />
        </section>
        <section id="portfolio" className={`${classSection}`}>
          <Portfolio />
        </section>
        <section id="testimonials" className={`${classSection}`}>
          <Testimonials />
        </section>
        <section id="faq" className={`${classSection}`}>
          <Faq />
        </section>
        <section id="contact" className={`${classSection}`}>
          <Contact />
        </section>
        <section id="footer" className={`${classSection}`}>
          <Footer />
        </section>
      </main>
    </div>
  );
}
