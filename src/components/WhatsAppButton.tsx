import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const WhatsAppButton = () => {
  const phoneNumber = "917093870777";
  const message = encodeURIComponent("Hi! I'm interested in your services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
      style={{ backgroundColor: "#25D366" }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{ y: [0, -5, 0] }}
      transition={{ y: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
      data-cursor-hover
    >
      <svg viewBox="0 0 32 32" className="w-7 h-7 fill-white">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.9 15.9 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.338 22.608c-.39 1.1-1.932 2.012-3.186 2.278-.856.18-1.974.324-5.738-1.234-4.818-1.994-7.916-6.884-8.156-7.204-.232-.32-1.9-2.53-1.9-4.826s1.2-3.424 1.628-3.892c.39-.428.916-.596 1.174-.596.142 0 .284.002.404.008.428.018.642.044.924.714.354.842 1.216 2.96 1.322 3.176.108.218.216.51.068.804-.14.3-.264.434-.482.684-.218.25-.424.44-.642.712-.2.236-.424.49-.178.934.246.44 1.094 1.802 2.35 2.92 1.616 1.438 2.978 1.886 3.402 2.094.326.16.714.13.968-.146.322-.354.72-.942 1.126-1.522.29-.414.654-.464 1.008-.318.36.142 2.276 1.074 2.666 1.27.39.196.65.29.746.456.094.166.094.956-.296 2.058z"/>
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
