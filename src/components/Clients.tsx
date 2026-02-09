import { motion, useInView } from "framer-motion";
import { useRef } from "react";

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

const allClients = clientCategories.flatMap((c) => c.clients);
const row1 = allClients.slice(0, Math.ceil(allClients.length / 2));
const row2 = allClients.slice(Math.ceil(allClients.length / 2));

const ClientsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            Our Clients
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
            Trusted By <span className="text-gradient">Leading Brands</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            At Blaze, every client mission is undertaken with precision, creativity, and executed with purpose.
          </p>
        </motion.div>
      </div>

      {/* Marquee row 1 - right to left */}
      <div className="relative">
        <div className="flex animate-marquee" style={{ animationDuration: "40s" }}>
          {[...row1, ...row1].map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex-shrink-0 mx-3 px-8 py-5 rounded-xl border border-border bg-background flex items-center justify-center min-w-[180px] hover:border-blaze-teal/30 transition-colors duration-300 grayscale hover:grayscale-0"
              data-cursor-hover
            >
              <span className="text-base font-heading font-semibold text-foreground/60 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 - left to right */}
      <div className="relative mt-4">
        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "45s" }}>
          {[...row2, ...row2].map((client, i) => (
            <div
              key={`r-${client}-${i}`}
              className="flex-shrink-0 mx-3 px-8 py-5 rounded-xl border border-border bg-background flex items-center justify-center min-w-[180px] hover:border-blaze-teal/30 transition-colors duration-300 grayscale hover:grayscale-0"
              data-cursor-hover
            >
              <span className="text-base font-heading font-semibold text-foreground/60 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
