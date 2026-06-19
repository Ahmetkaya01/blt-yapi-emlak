import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import ConstructionServices from "@/components/ConstructionServices";
import FeaturedCategories from "@/components/FeaturedCategories";
import CostCalculator from "@/components/CostCalculator";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <ConstructionServices />
        <CostCalculator />
        <FeaturedCategories />
        <Process />
        <Testimonials />
        <About />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
