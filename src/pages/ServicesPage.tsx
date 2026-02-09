import Header from "@/components/Header";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const ServicesPage = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="pt-24">
        <Services />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default ServicesPage;
