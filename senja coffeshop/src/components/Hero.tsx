import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80"
          alt="Senja Coffee Shop Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/60 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="text-coffee-200 font-medium tracking-widest text-sm sm:text-base uppercase mb-4 block">
            EST. 2024 • JAKARTA
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-white font-bold leading-tight mb-6 max-w-4xl">
            Menyeduh Ketenangan di Setiap Cangkirnya
          </h1>
          <p className="text-lg sm:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Tempat di mana kopi otentik bertemu dengan suasana yang hangat. Solusi sempurna untuk sejenak melarikan diri dari hiruk-pikuk kota.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#menu"
              className="px-8 py-4 bg-coffee-600 hover:bg-coffee-700 text-white rounded-full font-medium transition-colors flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Jelajahi Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#about"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 rounded-full font-medium transition-colors w-full sm:w-auto justify-center"
            >
              Tentang Kami
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-xs tracking-widest uppercase writing-vertical-rl">Gulir ke bawah</span>
        <div className="w-[1px] h-12 bg-white/30">
          <div className="w-[1px] h-1/2 bg-white" />
        </div>
      </motion.div>
    </section>
  );
}
