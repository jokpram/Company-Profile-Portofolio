import { motion } from 'motion/react';

const photos = [
  "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-zinc-950 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <h2 className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Ruang Visual</h2>
            <h3 className="text-4xl md:text-5xl font-light">
              Eksplorasi <span className="font-semibold">Estetika</span>
            </h3>
          </div>
          <p className="max-w-md text-gray-400 font-light mt-6 md:mt-0 md:text-right text-sm">
            Tinjau galeri kami untuk melihat lebih dekat detail, presisi, dan filosofi desain yang menjadikan Mercedes-Benz sebuah karya seni bergerak.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden group ${i === 0 || i === 3 ? 'md:col-span-2' : ''} h-72 lg:h-96`}
            >
              <img 
                src={photo} 
                alt={`Mercedes Gallery ${i+1}`}
                className="w-full h-full object-cover filter brightness-75 group-hover:brightness-100 transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white text-sm uppercase tracking-widest">Lihat Detail</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
