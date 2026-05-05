import { Link } from "react-router-dom";
import { Menu, X, MessageCircle, Calendar } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { trackEvent } from "../lib/tracking";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Sobre", path: "/sobre" },
    { name: "Festas", path: "/festas" },
    { name: "Galeria", path: "/galeria" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.2 }}
      className="absolute w-full z-50 px-4 md:px-8 py-4"
    >
      <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-xl border-4 border-primary/20 rounded-[2.5rem] px-6 md:px-10 py-3 flex items-center justify-between shadow-2xl shadow-primary/10">
        <Link to="/" className="flex items-center group">
          <img 
            src="/Logo%20bigplay.png" 
            alt="Big Play" 
            className="h-16 md:h-20 lg:h-24 w-auto group-hover:scale-105 transition-transform drop-shadow-md"
            referrerPolicy="no-referrer"
          />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-2xl font-display text-gray-600 hover:text-primary transition-all flex flex-col items-center group relative"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-secondary/30 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}
          <Link
            to="/agendar"
            onClick={() => trackEvent('Schedule', { content_name: 'Navbar Desktop' })}
            className="px-8 py-4 bg-primary text-white font-display text-2xl rounded-full hover:scale-110 transition-transform shadow-[5px_5px_0_white] bubbly-shadow flex items-center gap-2 border-2 border-white"
          >
            <Calendar className="w-6 h-6" /> Reservar
          </Link>
        </div>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white border-b border-gray-100"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-2xl font-display text-gray-700 hover:text-primary hover:bg-primary/5 transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/agendar"
                onClick={() => {
                  trackEvent('Schedule', { content_name: 'Navbar Mobile' });
                  setIsOpen(false);
                }}
                className="block w-full text-center px-4 py-4 rounded-2xl text-2xl font-display text-white bg-primary shadow-lg shadow-primary/20"
              >
                Reservar Agora
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
