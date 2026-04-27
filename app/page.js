"use client";

import About from "../components/About";
import Contact from "../components/Contact";
import FinalCTA from "../components/FinalCTA";
import FloatingContact from "../components/FloatingContact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Impact from "../components/Impact";
import Industries from "../components/Industries";
import Insights from "../components/Insights";
import Navbar from "../components/Navbar";
import Pricing from "../components/Pricing";
import PromoPopup from "../components/PromoPopup";
import Process from "../components/Process";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Skills from "../components/Skills";
import SmoothScroll from "../components/SmoothScroll";
import Testimonials from "../components/Testimonials";
import TrustStrip from "../components/TrustStrip";
import WhyChooseUs from "../components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <PromoPopup />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <Industries />
        <Impact />
        <Projects />
        <Insights />
        <Skills />
        <WhyChooseUs />
        <Process />
        <Pricing />
        <Testimonials />
        <About />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
