import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import FeatureSplit from "@/components/FeatureSplit";
import InteractiveTools from "@/components/InteractiveTools";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AIChatBot from "@/components/AIChatBot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <TrustBar />
        <WhyChooseUs />
        <Services />
        <FeatureSplit />
        <InteractiveTools />
        <BeforeAfterSlider />
        <Process />
        <Testimonials />
        <Gallery />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <AIChatBot />
    </>
  );
}
