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
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white" aria-hidden="true">
        <path d="M20.52 3.48A11.8 11.8 0 0012.12 0C5.6 0 .3 5.3.3 11.83c0 2.08.54 4.1 1.56 5.88L0 24l6.48-1.7a11.77 11.77 0 005.64 1.44h.01c6.52 0 11.82-5.3 11.82-11.83 0-3.16-1.23-6.13-3.43-8.43zM12.13 21.74h-.01a9.82 9.82 0 01-5-1.37l-.36-.21-3.84 1.01 1.02-3.74-.23-.38a9.8 9.8 0 01-1.5-5.22C2.22 6.4 6.67 1.95 12.12 1.95c2.63 0 5.09 1.02 6.95 2.88a9.76 9.76 0 012.88 6.96c0 5.44-4.44 9.95-9.82 9.95zm5.39-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.19.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.39-1.47-.88-.78-1.48-1.74-1.66-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z"/>
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
