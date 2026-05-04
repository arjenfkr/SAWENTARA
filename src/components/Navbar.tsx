"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import MagneticButton from "./MagneticButton";
import MenuOverlay from "./MenuOverlay";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 mix-blend-difference text-white pointer-events-none">
        <div className="text-xl font-medium tracking-widest uppercase pointer-events-auto relative inline-flex">
          SAWENTARA
          <img src="/logo.svg" alt="Logo" className="absolute -top-3 -right-5 w-5 h-5 object-contain" />
        </div>
        
        <div className="pointer-events-auto">
          <MagneticButton>
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center space-x-2 w-16 h-16 md:w-auto md:h-auto md:px-6 md:py-3 rounded-full border border-white/20 hover:bg-white hover:text-black transition-colors"
            >
              <Menu size={20} className="md:mr-2" />
              <span className="hidden md:block uppercase tracking-widest text-sm font-medium">Menu</span>
            </button>
          </MagneticButton>
        </div>
      </header>

      <MenuOverlay isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />
    </>
  );
}
