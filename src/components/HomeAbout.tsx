import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import aboutImg from "@/assets/about-img.jpg";

const HomeAbout = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const textX = useTransform(scrollYProgress, [0, 0.5], ["-3%", "0%"]);

  return (
    <section ref={containerRef} className="section-padding bg-background overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text side */}
          <motion.div style={{ x: textX }}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs font-medium tracking-[0.3em] uppercase text-blaze-teal mb-6 block"
            >
              Who We Are
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-8"
            >
              Crafting Brands
              <br />
              <span className="text-gradient">With Purpose</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground leading-relaxed text-base md:text-lg mb-8"
            >
              Blaze is a full-service branding and digital marketing agency based in Hyderabad.
              We don't just create campaigns — we architect brand ecosystems that generate
              demand, build trust, and drive measurable growth.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-8"
            >
              {[
                { number: "50+", label: "Brands Scaled" },
                { number: "200+", label: "Campaigns Launched" },
                { number: "10M+", label: "Reach Generated" },
                { number: "95%", label: "Client Retention" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image side with parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-square">
              <motion.img
                src={aboutImg}
                alt="Blaze creative workspace"
                className="w-full h-full object-cover"
                style={{ y: imgY }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--blaze-navy) / 0.2), hsl(var(--blaze-teal) / 0.1))"
                }}
              />
            </div>
            {/* Decorative border */}
            <div
              className="absolute -bottom-4 -right-4 w-full h-full rounded-2xl border-2 -z-10"
              style={{ borderColor: "hsl(var(--blaze-teal) / 0.15)" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
