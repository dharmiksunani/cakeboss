import { motion, AnimatePresence } from "motion/react";
import { Cake, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 flex items-center justify-center"
      >
        <div className="w-full max-w-7xl h-16 rounded-full border border-white/40 bg-white/30 backdrop-blur-lg px-6 md:px-10 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#5D4037] flex items-center justify-center">
              <div className="w-4 h-4 rounded-full border-2 border-white/80"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#5D4037]">
              CakeBoss
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[#5D4037] font-medium text-sm">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-brand-accent transition-colors">{link.name}</a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="hidden sm:block bg-[#5D4037] text-white px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg hover:bg-brand-accent hover:scale-105 transition-all cursor-pointer">
              Order Now
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[#5D4037] hover:bg-white/20 rounded-full transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white/40 backdrop-blur-3xl md:hidden flex flex-col items-center justify-center p-8"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-8 right-8 p-3 text-[#5D4037] bg-white/20 rounded-full"
            >
              <X size={32} />
            </button>
            
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold text-[#5D4037] hover:text-brand-accent transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8 bg-[#5D4037] text-white px-12 py-4 rounded-full text-lg font-bold shadow-2xl"
              >
                Order Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
