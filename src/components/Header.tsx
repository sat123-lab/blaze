import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import blazeLogo from "@/assets/ChatGPT_Image_Jul_8__2026__03_32_35_PM-removebg-preview.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Growth Programs", href: "/growth-programs" },
  { label: "Services", href: "/services" },
  { label: "Branding", href: "/branding" },
  { label: "Clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    // Only apply scroll behavior on home page
    if (!isHomePage) {
      setIsVisible(true);
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled(scrolled);
      
      // Show header only when scrolled down on home page
      if (scrolled && !isVisible) {
        setIsVisible(true);
      } else if (!scrolled && isVisible) {
        setIsVisible(false);
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isVisible, isHomePage]);

  return (
    <>
      <motion.header
        initial={isHomePage ? { y: -100 } : { y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2" data-cursor-hover>
            <img src={blazeLogo} alt="Blaze Logo" className="h-14 md:h-16 lg:h-18 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`relative text-base font-medium transition-colors duration-300 pb-2 ${
                  location.pathname === item.href
                    ? "text-foreground after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:rounded-full after:bg-blaze-teal"
                    : "text-foreground/95 hover:text-foreground after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:rounded-full after:bg-blaze-teal after:transition-all after:duration-300 hover:after:w-full"
                }`}
                data-cursor-hover
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden text-foreground p-2"
            data-cursor-hover
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[99] bg-background flex flex-col items-center justify-center gap-8"
          >
            {navItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-2xl font-heading font-medium text-foreground"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
