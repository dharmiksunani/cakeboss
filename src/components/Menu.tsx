import { motion } from "motion/react";
import { Cake, Croissant, Pizza, UtensilsCrossed, Cookie, Sandwich, Box } from "lucide-react";
import GlassCard from "./GlassCard";

const menuItems = [
  { name: "Cake", icon: Cake, subtitle: "Handcrafted master pieces" },
  { name: "Fresh Cream Cake", icon: Cake, subtitle: "Smooth and airy delight" },
  { name: "Photo Cake", icon: Box, subtitle: "Your memories on a cake" },
  { name: "Fruit Cake", icon: Cake, subtitle: "Bursting with nature's flavors" },
  { name: "Cream Roll", icon: UtensilsCrossed, subtitle: "Crispy and creamy" },
  { name: "Bread", icon: Croissant, subtitle: "Oven fresh every morning" },
  { name: "Biscuit", icon: Cookie, subtitle: "Buttery and crunchy" },
  { name: "Pav Buns", icon: Sandwich, subtitle: "Soft and fluffy buns" },
  { name: "Burger Buns", icon: Box, subtitle: "Perfect for your burgers" },
  { name: "Brownie", icon: Cookie, subtitle: "Rich chocolate goodness" },
  { name: "Pizza Buns", icon: Pizza, subtitle: "Savory cheesy treats" },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 px-4 md:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <GlassCard className="p-6 md:p-12 border-white/60">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-brand-brown">Today's <span className="text-brand-accent">Selection</span></h2>
              <p className="text-brand-brown/50 mt-2 text-sm md:text-base">Finest artisanal bakes prepared with local ingredients</p>
            </div>
            <span className="text-[10px] md:text-xs font-bold text-brand-brown/40 uppercase tracking-[0.2em] md:tracking-[0.3em] bg-white/20 px-4 py-2 rounded-full border border-white/30">
              Menu Panel 01
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {menuItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5, backgroundColor: "rgba(255, 255, 255, 0.4)" }}
                className="group p-5 rounded-[25px] border border-white/40 bg-white/20 backdrop-blur-md flex flex-col justify-between transition-all cursor-pointer shadow-sm hover:shadow-xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/40 flex items-center justify-center text-brand-brown group-hover:bg-brand-pink transition-colors text-2xl mb-4">
                   <item.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-brown text-lg">{item.name}</h4>
                  <p className="text-[10px] uppercase tracking-wider text-brand-brown/60 font-bold">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-[25px] bg-[#5D4037]/5 flex flex-col sm:flex-row items-center justify-between border border-[#5D4037]/10 gap-4">
            <span className="text-brand-brown text-sm font-medium italic">"The best bakery experience in the heart of Kalahandi" — Local Guide</span>
            <a href="#" className="text-brand-brown text-xs font-bold underline underline-offset-4 hover:text-brand-accent transition-colors">VIEW ALL ITEMS</a>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
