import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80" 
          alt="Mercedes-Benz Front View" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <span className="block text-gray-300 uppercase tracking-[0.3em] font-light text-sm md:text-base mb-4 border-l-2 border-white pl-4">
            Keunggulan Tanpa Kompromi
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-light mb-6 tracking-tight">
            THE BEST <br/>
            <span className="font-semibold">OR NOTHING.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-light mb-10 max-w-2xl leading-relaxed">
            Rasakan perpaduan sempurna antara kemewahan sejati, teknologi masa depan, dan performa yang memacu adrenalin. Temukan kendaraan yang mendefinisikan kesuksesan Anda.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 hidden md:flex">
            <a 
              href="#models" 
              className="px-8 py-4 bg-white text-black font-medium uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors w-max"
            >
              Eksplorasi Model
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent border border-white text-white font-medium uppercase tracking-widest text-sm hover:bg-white/10 transition-colors w-max"
            >
              Hubungi Kami
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="text-white/50 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
