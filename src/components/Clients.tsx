import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

// New logos first
import newBarabar from "@/clientlogo/00b-barabar.png";
import newCiav from "@/clientlogo/00-ciav.png";
import newFoody from "@/clientlogo/00-foody.png";
import newLemonridge from "@/clientlogo/00c-lemonridge.png";
import newLogo3 from "@/clientlogo/00a-laya.png";
import newMoldtek from "@/clientlogo/00-moldtek.png";
import newNextstep from "@/clientlogo/00-nextstep.png";
import newOasis from "@/clientlogo/00-oasis.png";
import newSportiffy from "@/clientlogo/00-sportiffy.png";
import newVanantharam from "@/clientlogo/00-vanantharam.png";

// Existing client logos
import blogo1 from "@/clientlogo/blogo1-removebg-preview.png";
import blogo2 from "@/clientlogo/blogo2.png";
import blogo3 from "@/clientlogo/blogo3.png";
import blogo5 from "@/clientlogo/blogo5.png";
import client5 from "@/clientlogo/Screenshot_2026-02-10_093910-removebg-preview.png";
import client7 from "@/clientlogo/Screenshot_2026-02-10_094008-removebg-preview.png";
import client8 from "@/clientlogo/Screenshot_2026-02-10_094018-removebg-preview.png";
import client9 from "@/clientlogo/Screenshot_2026-02-10_094025-removebg-preview.png";
import client12 from "@/clientlogo/Screenshot_2026-02-10_094056-removebg-preview.png";
import client13 from "@/clientlogo/Screenshot_2026-02-10_094102-removebg-preview.png";
import client14 from "@/clientlogo/Screenshot_2026-02-10_094109-removebg-preview.png";
import client15 from "@/clientlogo/Screenshot_2026-02-10_094114-removebg-preview.png";
import client16 from "@/clientlogo/Screenshot_2026-02-10_094120-removebg-preview.png";
import client18 from "@/clientlogo/Screenshot_2026-02-10_094140-removebg-preview.png";
import client19 from "@/clientlogo/Screenshot_2026-02-10_094145-removebg-preview.png";
import client21 from "@/clientlogo/Screenshot_2026-02-10_094200-removebg-preview.png";
import client22 from "@/clientlogo/Screenshot_2026-02-10_094209-removebg-preview.png";
import client23 from "@/clientlogo/Screenshot_2026-02-10_094215-removebg-preview.png";
import client24 from "@/clientlogo/Screenshot_2026-02-10_094233-removebg-preview.png";
import client26 from "@/clientlogo/Screenshot_2026-02-10_094253-removebg-preview.png";
import client27 from "@/clientlogo/Screenshot_2026-02-10_094300-removebg-preview.png";
import client28 from "@/clientlogo/Screenshot_2026-02-10_094314-removebg-preview.png";
import client30 from "@/clientlogo/Screenshot_2026-02-10_094327-removebg-preview.png";
import client33 from "@/clientlogo/Screenshot_2026-02-10_094402-removebg-preview.png";
import client35 from "@/clientlogo/Screenshot_2026-02-10_094418-removebg-preview.png";
import client36 from "@/clientlogo/Screenshot_2026-02-10_094426-removebg-preview.png";

const clientLogos = [
  // New logos at the start (Laya above Barabar)
  { src: newLogo3, scale: 1.15 },
  { src: newBarabar, scale: 1.45 },
  { src: newCiav, scale: 1 },
  { src: newFoody, scale: 1 },
  { src: newLemonridge, scale: 1.35 },
  { src: newMoldtek, scale: 1 },
  { src: newNextstep, scale: 1 },
  { src: newOasis, scale: 1.4 },
  { src: newSportiffy, scale: 1.2, darkBg: true },
  { src: newVanantharam, scale: 1 },
  // Existing logos
  { src: blogo1, scale: 1 },
  { src: blogo2, scale: 1 },
  { src: blogo3, scale: 1 },
  { src: blogo5, scale: 1 },
  { src: client5, scale: 1 },
  { src: client7, scale: 1 },
  { src: client8, scale: 1 },
  { src: client9, scale: 1 },
  { src: client12, scale: 1 },
  { src: client13, scale: 1 },
  { src: client14, scale: 1 },
  { src: client15, scale: 1 },
  { src: client16, scale: 1 },
  { src: client18, scale: 1 },
  { src: client19, scale: 1 },
  { src: client21, scale: 1 },
  { src: client22, scale: 1 },
  { src: client23, scale: 1 },
  { src: client24, scale: 1 },
  { src: client26, scale: 1 },
  { src: client27, scale: 1 },
  { src: client28, scale: 1 },
  { src: client30, scale: 1 },
  { src: client33, scale: 1 },
  { src: client35, scale: 1 },
  { src: client36, scale: 1 },
];

const ClientsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section className="py-12 md:py-16 overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-blaze-teal mb-4 block">
            Our Clients
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">
            Trusted By <span className="text-gradient">Leading Brands</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            At Blaze, every client mission is undertaken with precision, creativity.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clientLogos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`rounded-lg p-8 flex items-center justify-center h-48 border transition-all duration-300 ${
                logo.darkBg
                  ? "bg-black border-gray-800 hover:border-blaze-teal/40"
                  : "bg-white border-gray-200 hover:border-blaze-teal/30"
              }`}
              data-cursor-hover
            >
              <img
                src={logo.src}
                alt={`Client Logo ${index + 1}`}
                className="max-w-full max-h-full object-contain"
                style={{ transform: `scale(${logo.scale})` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
