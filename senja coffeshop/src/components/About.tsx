import { motion } from 'motion/react';
import { Coffee, Users, Clock } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 bg-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-coffee-600 font-medium tracking-wider uppercase text-sm mb-3"
            >
              Cerita Kami
            </motion.h2>
            <motion.h3 
              variants={itemVariants}
              className="text-4xl md:text-5xl font-serif text-stone-900 font-bold leading-tight mb-6"
            >
              Lebih dari Sekadar Tempat Ngopi
            </motion.h3>
            <motion.div variants={itemVariants} className="space-y-4 text-stone-600 leading-relaxed text-lg">
              <p>
                Berawal dari kecintaan kami terhadap kopi Nusantara, Senja Coffee berdiri sebagai ruang untuk berkumpul, bertukar cerita, dan merayakan indahnya kesederhanaan. 
              </p>
              <p>
                Kami percaya bahwa secangkir kopi terbaik bukan hanya berasal dari biji pilihan, melainkan juga dari tangan barista yang menyeduhnya dengan penuh dedikasi dan cinta. Ruangan yang dirancang "homey" dan estetik siap menyambut Anda setiap hari.
              </p>
            </motion.div>

            <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 p-6 bg-white rounded-2xl shadow-sm border border-stone-100">
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
                <Coffee className="w-8 h-8 text-coffee-500 mb-3" />
                <h4 className="font-semibold text-stone-900 mb-1">Kopi Premium</h4>
                <p className="text-sm text-stone-500">100% Arabica pilihan</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center sm:border-l sm:border-r border-stone-100 px-4">
                <Users className="w-8 h-8 text-coffee-500 mb-3" />
                <h4 className="font-semibold text-stone-900 mb-1">Cozy Space</h4>
                <p className="text-sm text-stone-500">Cocok untuk WFC & nongkrong</p>
              </motion.div>
              <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
                <Clock className="w-8 h-8 text-coffee-500 mb-3" />
                <h4 className="font-semibold text-stone-900 mb-1">Setiap Hari</h4>
                <p className="text-sm text-stone-500">08.00 - 22.00 WIB</p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image Layout */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80" 
                alt="Barista at work" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-64 h-64 border-4 border-white rounded-3xl overflow-hidden shadow-xl hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&q=80" 
                alt="Coffee latte art" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
