import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Megaphone, Palette, BarChart3, Globe, Camera, Target } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Branding & Identity",
    desc: "Strategic brand architecture that positions you as the category leader.",
  },
  {
    icon: Megaphone,
    title: "Campaign Strategy",
    desc: "Multi-channel campaigns engineered for maximum market penetration.",
  },
  {
    icon: Camera,
    title: "Content Production",
    desc: "Cinematic visuals and content systems that demand attention.",
  },
  {
    icon: BarChart3,
    title: "Performance Marketing",
    desc: "Data-driven ad systems that convert attention into revenue.",
  },
  {
    icon: Globe,
    title: "Web & Digital",
    desc: "High-converting digital experiences built for scale.",
  },
  {
    icon: Target,
    title: "Media Planning",
    desc: "Precision media buying that maximizes ROI across all channels.",
  },
];

const HomeServices = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-6 md:px-12 lg:px-20"
      style={{ background: "hsl(var(--blaze-navy))" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-24 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-xs font-medium tracking-[0.3em] uppercase mb-4 block"
              style={{ color: "hsl(var(--blaze-teal-light))" }}
            >
              What We Do
            </span>
            <h2
              className="text-4xl md:text-6xl font-heading font-bold leading-tight"
              style={{ color: "hsl(0 0% 100%)" }}
            >
              Services Built
              <br />
              <span className="text-gradient">For Growth</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
              style={{ color: "hsl(var(--blaze-teal-light))" }}
              data-cursor-hover
            >
              View All Services
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px" style={{ background: "hsl(0 0% 100% / 0.06)" }}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group p-8 md:p-10 tilt-card cursor-pointer"
              style={{ background: "hsl(var(--blaze-navy))" }}
              data-cursor-hover
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
                style={{ background: "hsl(var(--blaze-teal) / 0.1)" }}
              >
                <service.icon className="w-5 h-5" style={{ color: "hsl(var(--blaze-teal-light))" }} />
              </div>
              <h3
                className="text-xl font-heading font-bold mb-3 transition-colors duration-300"
                style={{ color: "hsl(0 0% 100%)" }}
              >
                {service.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "hsl(0 0% 100% / 0.45)" }}
              >
                {service.desc}
              </p>
              <div
                className="mt-6 w-0 h-[2px] group-hover:w-12 transition-all duration-500"
                style={{ background: "hsl(var(--blaze-teal))" }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeServices;
