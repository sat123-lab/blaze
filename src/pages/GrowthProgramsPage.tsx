import Header from "@/components/Header";
import GrowthPrograms from "@/components/GrowthPrograms";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";

const GrowthProgramsPage = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="pt-24">
        <GrowthPrograms />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default GrowthProgramsPage;
