import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const models = [
  {
    id: 1,
    name: 'S-Class',
    description: 'Puncak kemewahan sedan eksekutif',
    image: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&q=80',
    tags: ['Luxury', 'Sedan']
  },
  {
    id: 2,
    name: 'G-Class',
    description: 'Ketangguhan ikonik di segala medan',
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80',
    tags: ['Off-Road', 'SUV']
  },
  {
    id: 3,
    name: 'AMG GT',
    description: 'Performa tak tertandingi di lintasan',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80',
    tags: ['Sport', 'Coupe']
  }
];

export default function Models() {
  return (
    <section id="models" className="py-24 bg-black text-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Koleksi Kami</h2>
          <h3 className="text-4xl md:text-5xl font-light mb-4">
            Model <span className="font-semibold">Unggulan</span>
          </h3>
          <div className="w-16 h-[1px] bg-white mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 w-full overflow-hidden mb-6">
                <img 
                  src={model.image} 
                  alt={model.name} 
                  className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 flex gap-2">
                  {model.tags.map(tag => (
                    <span key={tag} className="text-xs font-semibold px-3 py-1 bg-black/60 backdrop-blur-sm text-white uppercase tracking-wider backdrop-blur">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h4 className="text-2xl font-light mb-2 group-hover:text-gray-300 transition-colors">{model.name}</h4>
              <p className="text-gray-400 font-light text-sm mb-4">{model.description}</p>
              
              <div className="flex items-center text-sm uppercase tracking-widest font-medium text-white group-hover:text-gray-400 transition-colors">
                <span>Selengkapnya</span>
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
