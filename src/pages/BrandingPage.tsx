import Header from "@/components/Header";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const BrandingPage = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="pt-24">
        <Process />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default BrandingPage;
