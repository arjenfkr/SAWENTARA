"use client";

import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { X } from "lucide-react";

interface MenuOverlayProps {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}

const navLinks = [
  { title: "Home", href: "#" },
  { title: "About", href: "#" },
  { title: "Story", href: "#" },
  { title: "Contact", href: "#" },
];

export default function MenuOverlay({ isOpen, setIsOpen }: MenuOverlayProps) {
  const menuVariants = {
    initial: { y: "-100%" },
    animate: { y: "0%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const } },
    exit: { y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const, delay: 0.3 } }
  };

  const linkVariants = {
    initial: { y: "100%", opacity: 0 },
    animate: (i: number) => ({
      y: "0%",
      opacity: 1,
      transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] as const, delay: 0.1 * i + 0.3 }
    }),
    exit: (i: number) => ({
      y: "100%",
      opacity: 0,
      transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const, delay: 0.05 * i }
    })
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="fixed inset-0 z-[100] bg-black text-white px-6 md:px-24 py-12 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex justify-between items-center w-full">
            <span className="text-xl font-medium tracking-widest uppercase">SAWENTARA</span>
            <MagneticButton>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              >
                <X size={24} />
              </button>
            </MagneticButton>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col space-y-4 mt-12 md:mt-0">
            {navLinks.map((link, i) => (
              <div key={link.title} className="overflow-hidden">
                <motion.a
                  custom={i}
                  variants={linkVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  href={link.href}
                  className="text-6xl md:text-9xl font-medium tracking-tight hover:text-white/50 transition-colors uppercase block"
                  onClick={() => setIsOpen(false)}
                >
                  {link.title}
                </motion.a>
              </div>
            ))}
          </nav>

          {/* Footer of menu */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.8 } }}
            exit={{ opacity: 0 }}
            className="flex flex-col md:flex-row justify-between text-white/50 text-sm tracking-widest uppercase mt-12 md:mt-0"
          >
            <div className="flex space-x-8 mb-8 md:mb-0">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
            <div>
              <p>hello@sawentara.com</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
