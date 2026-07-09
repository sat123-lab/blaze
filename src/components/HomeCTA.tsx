import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const HomeCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-32 md:py-48 px-6 md:px-12 relative overflow-hidden"
      style={{ background: "hsl(var(--blaze-navy))" }}
    >
      {/* Glow effects */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] opacity-15"
        style={{ background: "hsl(var(--blaze-teal))" }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold leading-tight mb-8"
          style={{ color: "hsl(0 0% 100%)" }}
        >
          Ready to Build a Brand
          <br />
          <span className="text-gradient">That Dominates?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-lg mb-12 max-w-xl mx-auto"
          style={{ color: "hsl(0 0% 100% / 0.5)" }}
        >
          Let's discuss your vision and create a strategy that transforms your brand
          into the market leader it deserves to be.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-medium overflow-hidden transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))",
              color: "hsl(0 0% 100%)",
            }}
            data-cursor-hover
          >
            <span className="relative z-10">Book a Free Strategy Call</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "linear-gradient(135deg, hsl(var(--blaze-teal-light)), hsl(var(--blaze-teal)))" }}
            />
          </Link>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>
    </section>
  );
};

export default HomeCTA;
