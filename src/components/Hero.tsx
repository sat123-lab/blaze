import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg-new.jpg";
import blazeLogo from "@/assets/blaze-logo.png";

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "hsl(var(--blaze-navy))" }}
    >
      {/* Parallax background image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <img src={heroBg} alt="" className="w-full h-[120%] object-cover opacity-35" />
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(180deg, hsl(var(--blaze-navy) / 0.3) 0%, hsl(var(--blaze-navy) / 0.7) 50%, hsl(var(--blaze-navy)) 100%)"
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        background: "radial-gradient(ellipse at 30% 50%, hsl(var(--blaze-teal) / 0.1) 0%, transparent 60%)"
      }} />

      {/* Animated floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full z-[2]"
          style={{
            background: "hsl(var(--blaze-teal) / 0.3)",
            width: `${2 + i * 0.5}px`,
            height: `${2 + i * 0.5}px`,
            top: `${15 + i * 13}%`,
            left: `${8 + i * 18}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.15, 0.5, 0.15],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.7,
          }}
        />
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center"
        style={{ y: textY, opacity, scale }}
      >
        {/* Logo - larger and prominent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-10"
        >
          <img
            src={blazeLogo}
            alt="Blaze"
            className="h-16 md:h-20 lg:h-24 w-auto mx-auto brightness-0 invert drop-shadow-lg"
          />
        </motion.div>

        {/* Headline with 3D depth animation */}
        <div className="perspective-1000">
          <motion.h1
            initial={{ opacity: 0, rotateX: 15, y: 80 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-heading font-bold leading-[0.92] tracking-tight mb-10 preserve-3d"
            style={{ color: "hsl(0 0% 100%)" }}
          >
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              Where Strategy
            </motion.span>
            <motion.span
              className="block text-gradient"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              Meets Precision
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{ color: "hsl(0 0% 100% / 0.9)" }}
            >
              Brands Rise
            </motion.span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-base md:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
          style={{ color: "hsl(0 0% 100% / 0.5)" }}
        >
          Strategy-led creative solutions that transform brands into market leaders.
          Every campaign, every pixel — engineered for dominance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/contact"
            className="group px-8 py-4 rounded-full text-base font-medium inline-flex items-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-blaze-teal/20"
            style={{
              background: "linear-gradient(135deg, hsl(var(--blaze-teal)), hsl(var(--blaze-teal-light)))",
              color: "hsl(0 0% 100%)",
            }}
            data-cursor-hover
          >
            Start Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/services"
            className="px-8 py-4 rounded-full text-base font-medium border transition-all duration-300 hover:bg-white/5"
            style={{
              color: "hsl(0 0% 100% / 0.7)",
              borderColor: "hsl(0 0% 100% / 0.15)",
            }}
            data-cursor-hover
          >
            Explore Services
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1.5"
          style={{ borderColor: "hsl(0 0% 100% / 0.2)" }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "hsl(0 0% 100% / 0.4)" }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
