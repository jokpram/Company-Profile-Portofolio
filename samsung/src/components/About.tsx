import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" 
              alt="Samsung Innovation"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Text Content */}
          <motion.div
             initial={{ opacity: 0, x: 40 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-blue-600 tracking-widest uppercase mb-3">Tentang Kami</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Membangun Masa Depan Melalui Inovasi
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>
                Sejak didirikan, Samsung telah berdedikasi untuk menciptakan teknologi dan produk inovatif yang membantu membangun masyarakat global yang lebih baik. 
              </p>
              <p>
                Kami percaya pada kekuatan teknologi untuk mendobrak batasan dan mewujudkan hal-hal yang sebelumnya dianggap tidak mungkin. Dengan desain elegan, performa tanpa kompromi, dan ekosistem yang terintegrasi, kami berkomitmen untuk meningkatkan kehidupan sehari-hari konsumen kami di seluruh dunia.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-bold text-black mb-2">50+</h4>
                <p className="text-gray-500">Tahun Pengalaman</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-black mb-2">73+</h4>
                <p className="text-gray-500">Negara Operasional</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
