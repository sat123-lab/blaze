import Header from "@/components/Header";
import ClientsSection from "@/components/Clients";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollToTop from "@/components/ScrollToTop";
import { motion } from "framer-motion";

const clientCategories = [
  {
    category: "Personal Brands",
    clients: ["Dr. Phani Priya"],
  },
  {
    category: "Entertainment & Events",
    clients: ["NOX Entertainments"],
  },
  {
    category: "Home & Interiors",
    clients: ["TriShades"],
  },
  {
    category: "Training & Education",
    clients: ["Medlines", "Uniqode Tech", "Oakridge International", "Alliance College", "Hyderabad Grammar School"],
  },
  {
    category: "Finance",
    clients: ["Angel One", "Peaceful Traders"],
  },
  {
    category: "Wellness & Beauty",
    clients: ["Nirvin Thai Spa", "Mudraa Yoga Studio"],
  },
  {
    category: "Retail & Consumer",
    clients: ["The New Shop", "Soorya Theja"],
  },
  {
    category: "Real Estate",
    clients: ["Bharathi Developers", "Bhuvie Resorts"],
  },
  {
    category: "Fashion & Lifestyle",
    clients: ["Sanskriti Boutique", "Ambaty Silks", "Shreedha Boutique", "The Fragrance Chapter"],
  },
  {
    category: "Hospitality",
    clients: ["Pearl Palace", "Kakatiya Convention", "Vistara Resorts", "Vanam Resorts"],
  },
  {
    category: "Food & Beverages",
    clients: ["Cosmic House", "Sorrel", "Brew Buzz", "Padmaraga"],
  },
  {
    category: "Consultancies",
    clients: ["The Hope", "Aspire Overseas"],
  },
];

const ClientsPage = () => {
  return (
    <>
      <CustomCursor />
      <Header />
      <main className="pt-24">
        {/* Hero section for clients */}
        <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--blaze-teal)) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--blaze-teal)) 0%, transparent 50%)`,
              }}
            />
          </div>
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal-light mb-4 block">
                Our Portfolio
              </span>
              <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
                Brands We've <span className="text-blaze-teal-light">Elevated</span>
              </h1>
              <p className="text-lg text-primary-foreground/70 max-w-xl mx-auto">
                From startups to established enterprises, we've helped 50+ brands scale their digital presence across industries.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Marquee section */}
        <ClientsSection />

        {/* Categories grid */}
        <section className="section-padding bg-secondary/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                Industries We <span className="text-gradient">Serve</span>
              </h2>
            </motion.div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {clientCategories.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-6 rounded-2xl border border-border bg-background hover:border-blaze-teal/30 transition-all duration-500 hover-lift"
                  data-cursor-hover
                >
                  <h3 className="text-lg font-heading font-bold text-foreground mb-3">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.clients.map((c) => (
                      <span
                        key={c}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
};

export default ClientsPage;
