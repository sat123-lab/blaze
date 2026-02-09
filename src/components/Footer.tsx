import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import blazeLogo from "@/assets/blaze-logo.png";

const footerLinks = [
  {
    title: "Programs",
    links: [
      { label: "Brand Starter", href: "/growth-programs" },
      { label: "Brand Dominator", href: "/growth-programs" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Campaign Launch", href: "/services" },
      { label: "Content Production", href: "/services" },
      { label: "Performance Ads", href: "/services" },
      { label: "Visual Identity", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Clients", href: "/clients" },
      { label: "Branding Process", href: "/branding" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer className="bg-primary text-primary-foreground" ref={ref}>
      {/* Marquee text */}
      <div className="overflow-hidden py-10 border-b border-primary-foreground/10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="flex animate-marquee"
          style={{ animationDuration: "20s" }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="text-6xl md:text-8xl font-heading font-bold whitespace-nowrap mx-8 text-primary-foreground/5"
            >
              BLAZE — PRECISION IN EVERY PIXEL —
            </span>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <img src={blazeLogo} alt="Blaze" className="h-10 mb-4 brightness-0 invert" />
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
              We build brands that dominate. From strategy to execution, Blaze
              delivers precision marketing solutions for ambitious businesses.
            </p>
          </motion.div>

          {footerLinks.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
            >
              <h4 className="font-heading font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors duration-300"
                      data-cursor-hover
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-primary-foreground/40">
            © 2025 Blaze. All rights reserved. Precision in Every Pixel.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground transition-colors" data-cursor-hover>Privacy</a>
            <a href="#" className="text-xs text-primary-foreground/40 hover:text-primary-foreground transition-colors" data-cursor-hover>Terms</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
