import { Coffee, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="h-auto md:h-16 px-10 border-t border-white/20 flex flex-col md:flex-row items-center justify-between backdrop-blur-md bg-white/10 py-6 md:py-0">
      <span className="text-[10px] font-bold text-[#5D4037]/60 tracking-widest uppercase mb-4 md:mb-0">
        CakeBoss Fresh Bakery Brand • Baghmunda
      </span>
      <div className="flex gap-8 text-[10px] font-bold text-[#5D4037]/60">
        <span className="hover:text-[#5D4037] cursor-pointer transition-colors">INSTAGRAM</span>
        <span className="hover:text-[#5D4037] cursor-pointer transition-colors">FACEBOOK</span>
        <span className="hover:text-[#5D4037] cursor-pointer transition-colors">WHATSAPP</span>
      </div>
    </footer>
  );
}
