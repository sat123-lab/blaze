import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-background" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            Ready to Scale?
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground mb-6">
            Let Blaze Design
            <br />
            <span className="text-gradient">Your Growth Strategy</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Every page, every pixel, every campaign — engineered for
            conversions. Let's talk about what Blaze can do for your brand.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://wa.me/917093870777?text=Hi!%20I%27m%20interested%20in%20a%20free%20brand%20consultation."
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-2 hover:opacity-90 transition-all"
              data-cursor-hover
            >
              Book A Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#growth"
              className="text-foreground px-8 py-4 rounded-full text-base font-medium border border-border hover:border-foreground/30 transition-colors"
              data-cursor-hover
            >
              View Our Programs
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
