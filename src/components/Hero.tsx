import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex items-center justify-center pt-32 pb-12 px-6 md:px-12 overflow-hidden">
      {/* Immersive background decorative elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full blur-[80px] md:blur-[100px] bg-[#FFDAB9] opacity-30 md:opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] rounded-full blur-[60px] md:blur-[80px] bg-[#F8BBD0] opacity-30 md:opacity-50 animate-pulse" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        <motion.div
          className="lg:col-span-5 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-brand-brown text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] opacity-60">
            Est. 2024 • Baghmunda
          </span>
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] lg:leading-[0.95] text-brand-brown"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Freshly <br />
            Crafted <br />
            <span className="text-brand-accent">Happiness</span>
          </motion.h1>
          <motion.p 
            className="text-base md:text-lg text-brand-brown/80 leading-relaxed max-w-[320px] mx-auto lg:ml-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Premium Cakes & Bakery in the heart of Kalahandi, Odisha. Pure ingredients, pure joy for every occasion.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4 justify-center lg:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <a 
              href="#menu"
              className="bg-brand-brown text-white px-8 py-4 rounded-[30px] text-sm font-bold shadow-xl hover:bg-brand-accent hover:scale-105 transition-all text-center"
            >
              Explore Menu
            </a>
            <a 
              href="#about"
              className="bg-white/40 backdrop-blur-md border border-white/60 text-brand-brown px-8 py-4 rounded-[30px] text-sm font-bold shadow-sm hover:bg-white/60 transition-all text-center"
            >
              Our Story
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-brand-pink/20 rounded-[40px] blur-2xl transform group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10 w-full aspect-square md:aspect-video lg:aspect-[4/3] rounded-[40px] overflow-hidden border border-white/60 shadow-2xl backdrop-blur-2xl bg-white/20">
              <img 
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop" 
                alt="Premium Celebration Cake"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
                <div className="backdrop-blur-xl bg-white/40 p-4 md:p-6 rounded-[25px] md:rounded-[30px] border border-white/50 shadow-xl">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FFDAB9] flex items-center justify-center text-lg md:text-xl shadow-inner">👨‍🍳</div>
                    <div>
                      <h3 className="font-bold text-[#5D4037] text-sm md:text-base">Piter, Owner</h3>
                      <p className="text-[10px] md:text-xs text-[#5D4037]/60 leading-tight">Crafting legacy through every crumb.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
