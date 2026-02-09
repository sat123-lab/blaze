import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const clients = [
  "Brand Alpha", "TechVision", "GreenLeaf Co", "Urban Style",
  "FitPro", "CloudNine", "ArtisanHub", "NovaBuild",
  "PeakMedia", "SwiftLogic", "BrightPath", "CoreSync",
];

const Clients = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 bg-secondary/30 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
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
        </motion.div>
      </div>

      {/* Marquee row 1 */}
      <div className="relative">
        <div className="flex animate-marquee">
          {[...clients, ...clients].map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex-shrink-0 mx-4 px-10 py-6 rounded-xl border border-border bg-background flex items-center justify-center min-w-[200px] hover:border-blaze-teal/30 transition-colors duration-300"
              data-cursor-hover
            >
              <span className="text-lg font-heading font-semibold text-foreground/70 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 - reverse */}
      <div className="relative mt-4">
        <div className="flex animate-marquee" style={{ animationDirection: "reverse", animationDuration: "35s" }}>
          {[...clients.reverse(), ...clients].map((client, i) => (
            <div
              key={`r-${client}-${i}`}
              className="flex-shrink-0 mx-4 px-10 py-6 rounded-xl border border-border bg-background flex items-center justify-center min-w-[200px] hover:border-blaze-teal/30 transition-colors duration-300"
              data-cursor-hover
            >
              <span className="text-lg font-heading font-semibold text-foreground/70 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
