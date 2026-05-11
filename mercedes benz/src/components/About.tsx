import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" 
              alt="Mercedes Showroom" 
              className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all duration-700"
            />
            {/* Decorative frame */}
            <div className="absolute inset-0 border border-white/20 transform translate-x-4 translate-y-4 -z-10 pointer-events-none"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Warisan Kami</h2>
            <h3 className="text-4xl md:text-5xl font-light mb-8 leading-tight">
              Lebih Dari Sekadar <span className="font-semibold">Kendaraan</span>.
            </h3>
            
            <div className="space-y-6 text-gray-300 font-light leading-relaxed">
              <p>
                Selama lebih dari 100 tahun, Mercedes-Benz telah menjadi pionir dalam inovasi otomotif dan menetapkan standar kemewahan dunia. Perjalanan kami dimulai dengan sebuah visi untuk menciptakan yang terbaik, dan nilai itu tetap kami pegang teguh hingga hari ini.
              </p>
              <p>
                Di dealer premium kami, kami tidak hanya menjual mobil; kami menghadirkan sebuah gaya hidup elit. Setiap kendaraan yang ada di showroom kami melambangkan mahakarya rekayasa mesin, desain presisi, dan teknologi canggih masa depan.
              </p>
              <p>
                Bergabunglah bersama komunitas eksklusif dan rasakan sensasi berkendara yang berbeda, aman, dan memanjakan Anda pada setiap perjalanan.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div className="border-l border-gray-600 pl-4">
                <p className="text-3xl font-light text-white mb-1">100+</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Tahun Tradisi</p>
              </div>
              <div className="border-l border-gray-600 pl-4">
                <p className="text-3xl font-light text-white mb-1">#1</p>
                <p className="text-sm text-gray-400 uppercase tracking-wider">Layanan Premium</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
