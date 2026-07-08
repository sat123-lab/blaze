import Header from "@/components/Header";
import Process from "@/components/Process";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const BrandingPage = () => {
  return (
    <>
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
