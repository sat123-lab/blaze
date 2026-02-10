import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeAbout from "@/components/HomeAbout";
import HomeServices from "@/components/HomeServices";
import HomeWork from "@/components/HomeWork";
import ClientsSection from "@/components/Clients";
import HomeCTA from "@/components/HomeCTA";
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
        <HomeAbout />
        <HomeServices />
        <HomeWork />
        <ClientsSection />
        <HomeCTA />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default Index;
