import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Camera, Megaphone, BarChart3, Palette, Globe, Package } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Campaign Launch",
    items: ["Product launch campaigns", "Festival marketing", "Event marketing", "Brand activation"],
  },
  {
    icon: Camera,
    title: "Content Production",
    items: ["Professional photoshoots", "Brand videos", "Product video ads", "Reels & ad creatives"],
  },
  {
    icon: BarChart3,
    title: "Performance Ads",
    items: ["Meta ad setup", "Google ad campaigns", "WhatsApp conversion funnels", "Retargeting"],
  },
  {
    icon: Palette,
    title: "Visual Identity",
    items: ["Logo design", "Colour psychology", "Typography selection", "Brand guidelines"],
  },
  {
    icon: Package,
    title: "Packaging & Print",
    items: ["Product packaging", "Hoardings & print", "Retail branding", "Brand kit creation"],
  },
  {
    icon: Globe,
    title: "Web Development",
    items: ["WordPress & custom builds", "E-commerce setup", "Landing pages", "Speed optimization"],
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-secondary/30" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            One-Time Power Services
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
            One-Time Solutions.
            <br />
            <span className="text-gradient">Long-Term Impact.</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="group p-8 rounded-2xl bg-background border border-border hover:border-blaze-teal/30 transition-all duration-500 hover-lift"
            >
              <div className="w-11 h-11 rounded-lg bg-gradient-blaze flex items-center justify-center mb-5">
                <service.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-4">
                {service.title}
              </h3>
              <ul className="space-y-2">
                {service.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-blaze-teal mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
