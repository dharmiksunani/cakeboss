import { motion } from "motion/react";
import { Cake } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-center"
    >
      <div className="w-full max-w-7xl h-16 rounded-full border-b border-white/40 bg-white/30 backdrop-blur-lg px-10 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#5D4037] flex items-center justify-center">
            <div className="w-4 h-4 rounded-full border-2 border-white/80"></div>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#5D4037]">
            CakeBoss
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[#5D4037] font-medium text-sm">
          <a href="#" className="hover:text-brand-accent transition-colors">Home</a>
          <a href="#menu" className="hover:text-brand-accent transition-colors">Menu</a>
          <a href="#about" className="hover:text-brand-accent transition-colors">About</a>
          <a href="#contact" className="hover:text-brand-accent transition-colors">Contact</a>
        </div>

        <button className="bg-[#5D4037] text-white px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider shadow-lg hover:bg-brand-accent hover:scale-105 transition-all cursor-pointer">
          Order Now
        </button>
      </div>
    </motion.nav>
  );
}
