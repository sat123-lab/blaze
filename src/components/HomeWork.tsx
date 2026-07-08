import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/brandingimages/ChatGPT Image Jul 8, 2026, 08_14_53 PM.png";

const projects = [
  {
    img: work1,
    title: "Digital Campaign Strategy",
    category: "Performance Marketing",
  },
  {
    img: work2,
    title: "Premium Brand Packaging",
    category: "Branding & Identity",
  },
  {
    img: work3,
    title: "Outdoor Advertising",
    category: "OOH & Print Media",
  },
];

const HomeWork = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallax1 = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);
  const parallax2 = useTransform(scrollYProgress, [0, 1], ["-2%", "4%"]);

  return (
    <section ref={containerRef} className="section-padding bg-background overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center"
        >
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-blaze-teal mb-4 block">
            Our Work
          </span>
          <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground">
            Selected <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        {/* Bento-style grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Large featured project */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group md:row-span-2 relative rounded-2xl overflow-hidden cursor-pointer"
            data-cursor-hover
          >
            <motion.div className="w-full h-full min-h-[400px] md:min-h-full" style={{ y: parallax1 }}>
              <img
                src={projects[0].img}
                alt={projects[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <span className="text-xs font-medium tracking-widest uppercase mb-2 block" style={{ color: "hsl(var(--blaze-teal-light))" }}>
                {projects[0].category}
              </span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-white">
                {projects[0].title}
              </h3>
            </div>
          </motion.div>

          {/* Smaller projects */}
          {projects.slice(1).map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer min-h-[280px]"
              data-cursor-hover
            >
              <motion.div className="w-full h-full" style={{ y: i === 0 ? parallax2 : undefined }}>
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-xs font-medium tracking-widest uppercase mb-1 block" style={{ color: "hsl(var(--blaze-teal-light))" }}>
                  {project.category}
                </span>
                <h3 className="text-xl font-heading font-bold text-white">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeWork;
