import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const processSteps = [
  { number: "01", title: "Discovery", desc: "Deep dive into your brand, audience, and goals." },
  { number: "02", title: "Strategy", desc: "Custom blueprint tailored to your market." },
  { number: "03", title: "Creation", desc: "High-impact content and campaign production." },
  { number: "04", title: "Launch", desc: "Precision execution across all channels." },
  { number: "05", title: "Optimization", desc: "Data-driven refinement for maximum ROI." },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="branding" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            Our Process
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
            How We <span className="text-gradient">Deliver Results</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12 md:space-y-16">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.15 * i }}
                className={`flex items-start gap-8 md:gap-16 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="text-5xl font-heading font-bold text-blaze-teal/20 mb-2">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>

                <div className="hidden md:flex w-4 h-4 rounded-full bg-blaze-teal shrink-0 mt-3 relative z-10 shadow-lg" style={{ boxShadow: "0 0 0 4px hsl(var(--background)), 0 0 0 6px hsl(var(--blaze-teal) / 0.3)" }} />

                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
