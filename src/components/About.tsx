import { motion } from "motion/react";
import { MapPin, User, Phone, Mail, Instagram } from "lucide-react";
import GlassCard from "./GlassCard";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Brand Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-[#5D4037] mb-6">About CakeBoss</h2>
            <p className="text-lg text-[#5D4037]/80 leading-relaxed mb-6">
              CakeBoss is a premium bakery brand in Baghmunda, Golamunda, Kalahandi, Odisha, owned by Piter. We craft fresh cakes, bakery products and custom celebration cakes with premium ingredients.
            </p>
            <p className="text-[#5D4037]/60">
              Our journey started with a simple passion for baking smiles. Today, we stand as the benchmark for luxury bakery experiences in the region, ensuring every bite is a celebration of flavor.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[40px] overflow-hidden shadow-2xl rotate-3"
          >
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1170&auto=format&fit=crop" 
              alt="Bakery Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Owner & Location */}
        <div id="contact" className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <GlassCard className="p-6 md:p-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#F8BBD0]/30 flex items-center justify-center mb-6 overflow-hidden border-4 border-white/50">
               <User size={40} className="text-[#5D4037]" />
            </div>
            <h3 className="text-[10px] md:text-sm uppercase tracking-[0.2em] text-[#5D4037]/50 mb-2">The Founder</h3>
            <h4 className="text-2xl md:text-3xl font-bold text-[#5D4037] mb-4">Owner: Piter</h4>
            <p className="text-[#5D4037]/70 italic mb-6 text-sm md:text-base">"Baking is an art, and every cake we make tells a unique story of joy."</p>
            <div className="flex gap-4">
              <div className="p-3 bg-white/20 rounded-full hover:bg-[#F8BBD0] transition-colors cursor-pointer"><Instagram size={18} /></div>
              <div className="p-3 bg-white/20 rounded-full hover:bg-[#F8BBD0] transition-colors cursor-pointer"><Phone size={18} /></div>
              <div className="p-3 bg-white/20 rounded-full hover:bg-[#F8BBD0] transition-colors cursor-pointer"><Mail size={18} /></div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 md:p-10">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 mb-8 text-center sm:text-left">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#5D4037] flex items-center justify-center text-white shrink-0 shadow-lg">
                <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-[10px] md:text-sm uppercase tracking-[0.2em] text-[#5D4037]/50 mb-2">Visit Us</h3>
                <h4 className="text-xl md:text-2xl font-bold text-[#5D4037] mb-2">Our Location</h4>
                <p className="text-base md:text-lg text-[#5D4037]/80">Baghmunda, Golamunda, Kalahandi, Odisha</p>
              </div>
            </div>
            <div className="space-y-4">
               <p className="text-[#5D4037]/60 flex items-center justify-center sm:justify-start gap-3 text-sm">
                 <span className="w-2 h-2 rounded-full bg-[#F8BBD0]" />
                 Open 7:00 AM - 9:00 PM Daily
               </p>
               <button className="w-full bg-[#5D4037] text-white py-4 rounded-3xl font-bold hover:bg-[#F8BBD0] hover:text-[#5D4037] transition-all text-sm md:text-base">
                 Visit CakeBoss Today
               </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
