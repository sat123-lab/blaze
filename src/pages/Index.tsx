import Header from "@/components/Header";
import Hero from "@/components/Hero";
import GrowthPrograms from "@/components/GrowthPrograms";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <GrowthPrograms />
        <Services />
        <Process />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default Index;
