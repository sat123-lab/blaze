import Header from "@/components/Header";
import ClientsSection from "@/components/Clients";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
const ClientsPage = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="pt-24">
        <ClientsSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default ClientsPage;
