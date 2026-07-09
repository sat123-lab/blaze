import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import blazeLogo from "@/assets/new logos/blazemainheaderlogo-removebg-preview.png";
import { GLSLHills } from "@/components/GLSLHills";

const footerLinks = [
  {
    title: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Clients", href: "/clients" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Social Media Marketing", href: "/services" },
      { label: "Brand Strategy", href: "/branding" },
      { label: "SEO", href: "/services" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Growth Programs", href: "/growth-programs" },
      { label: "Branding", href: "/branding" },
      { label: "All Services", href: "/services" },
    ],
  },
];

const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer
      className="relative overflow-hidden border-t border-white/20"
      style={{ background: "linear-gradient(180deg, hsl(var(--blaze-navy)), hsl(207 52% 16%))" }}
      ref={ref}
    >
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
        <div className="h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        <div className="h-px mt-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="absolute inset-0 pointer-events-none opacity-70">
        <GLSLHills width="100%" height="100%" cameraZ={125} speed={0.35} />
      </div>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, hsl(var(--blaze-teal) / 0.14), transparent 28%), radial-gradient(circle at 80% 15%, hsl(var(--blaze-teal-light) / 0.08), transparent 22%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="rounded-[32px] border border-white/10 bg-white/[0.04] backdrop-blur-md p-8 md:p-10 mb-12"
        >
          <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-10 items-start">
            <div>
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] text-blaze-teal-light mb-5">
                Tailwind Is Awesome
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
                Built for brands that want to
                <span className="text-gradient"> grow louder online</span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-white/65">
                Blaze is a digital marketing and web development company creating high-converting websites,
                performance campaigns, and brand systems that make businesses look sharper and scale faster.
              </p>
            </div>

            <div className="grid gap-4">
              <a
                href="mailto:info@blazeagency.in"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white/85 transition-colors hover:bg-white/10"
                data-cursor-hover
              >
                <span className="flex items-center gap-3 text-sm md:text-base">
                  <Mail className="w-4 h-4 text-blaze-teal-light" />
                  info@blazeagency.in
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+917093870777"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white/85 transition-colors hover:bg-white/10"
                data-cursor-hover
              >
                <span className="flex items-center gap-3 text-sm md:text-base">
                  <Phone className="w-4 h-4 text-blaze-teal-light" />
                  +91 70938 70777
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white/85">
                <MapPin className="w-4 h-4 text-blaze-teal-light mt-0.5 shrink-0" />
                <span className="text-sm md:text-base">
                  207, Lakshmi Nilayam, Road No. 8, Filmnagar, Hyderabad - 500096
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <img src={blazeLogo} alt="Blaze" className="h-20 md:h-24 w-auto mb-5" />
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Strategy-led digital marketing, branding, and web development for businesses that want clarity,
              consistency, and measurable growth.
            </p>
          </motion.div>

          {footerLinks.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
            >
              <h4 className="font-heading font-semibold text-sm uppercase tracking-[0.2em] text-white/85 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/55 hover:text-white transition-colors duration-300"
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
          className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <p className="text-xs text-white/40">
            © 2025 Blaze. All rights reserved. Precision in Every Pixel.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
