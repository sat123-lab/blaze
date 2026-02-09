import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, TrendingUp, Target, Rocket } from "lucide-react";

const programs = [
  {
    icon: Zap,
    title: "Brand Starter",
    hook: "Start Small. Show Up Strong. Stay Consistent.",
    description:
      "Building online presence, creating brand awareness, establishing content consistency, and generating initial audience trust.",
    ideal: "New businesses, local brands, brands testing digital marketing",
    features: ["Content Calendar", "Carousel Storytelling", "Short-form Video", "Monthly Analytics"],
  },
  {
    icon: Rocket,
    title: "Brand Dominator",
    hook: "If Your Brand Is Meant To Lead, It Needs To Dominate.",
    description:
      "Market leadership, high visibility, conversion funnel creation, and performance marketing integration.",
    ideal: "Scaling brands, product companies, franchise & multi-location businesses",
    features: ["Premium Content Engine", "Performance Marketing", "SEO Support", "Growth Consulting"],
  },
];

const GrowthPrograms = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="growth" className="section-padding bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            Growth Programs
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground leading-tight">
            Programs That Actually
            <br />
            <span className="text-gradient">Scale Brands</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            Marketing is not about posting content. It is about building demand,
            attention, and conversions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.2 }}
              className="group relative p-8 md:p-10 rounded-2xl border border-border hover:border-blaze-teal/30 transition-all duration-500 hover-lift bg-background"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(135deg, hsl(var(--blaze-teal) / 0.03), hsl(var(--blaze-navy) / 0.03))" }}
              />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <program.icon className="w-6 h-6 text-blaze-teal" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                  {program.title}
                </h3>
                <p className="text-blaze-teal font-medium text-sm mb-4 italic font-display">
                  "{program.hook}"
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {program.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {program.features.map((f) => (
                    <span
                      key={f}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Ideal for:</span>{" "}
                  {program.ideal}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrowthPrograms;
