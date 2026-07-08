import Header from "@/components/Header";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const ServicesPage = () => {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Services />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default ServicesPage;
