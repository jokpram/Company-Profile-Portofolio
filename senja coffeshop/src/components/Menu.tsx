import { motion } from 'motion/react';

const menuItems = [
  {
    id: 1,
    name: 'Senja Signature Latte',
    description: 'Espresso dengan susu creamy dan sirup gula aren pilihan.',
    price: 'Rp 38.000',
    image: 'https://images.unsplash.com/photo-1610889556528-9a770e32642f?auto=format&fit=crop&q=80',
    category: 'Kopi',
  },
  {
    id: 2,
    name: 'Matcha Espresso Fusion',
    description: 'Perpaduan unik antara premium Uji matcha dan tembakan espresso.',
    price: 'Rp 42.000',
    image: 'https://images.unsplash.com/photo-1536514072410-5019a3c69182?auto=format&fit=crop&q=80',
    category: 'Kopi',
  },
  {
    id: 3,
    name: 'Butter Croissant',
    description: 'Croissant panggang segar dengan mentega dari Prancis, renyah di luar, lembut di dalam.',
    price: 'Rp 28.000',
    image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&q=80',
    category: 'Pastry',
  },
  {
    id: 4,
    name: 'Artisan Pour Over',
    description: 'V60 manual brew menggunakan biji kopi single origin Ethiopia.',
    price: 'Rp 45.000',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80',
    category: 'Manual Brew',
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-coffee-600 font-medium tracking-wider uppercase text-sm mb-3"
          >
            Menu Unggulan
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-stone-900 font-bold"
          >
            Sajian Spesial Kami
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {menuItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col sm:flex-row gap-6 items-center group cursor-pointer"
            >
              <div className="w-full sm:w-32 h-48 sm:h-32 shrink-0 overflow-hidden rounded-2xl bg-stone-100">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 w-full text-center sm:text-left">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-baseline gap-2 mb-2">
                  <h4 className="text-xl font-serif font-bold text-stone-900 group-hover:text-coffee-600 transition-colors">
                    {item.name}
                  </h4>
                  <span className="text-lg font-medium text-coffee-700 whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-stone-500 line-clamp-2">
                  {item.description}
                </p>
                <div className="mt-3">
                  <span className="inline-block px-3 py-1 bg-stone-100 text-stone-600 text-xs rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a href="#" className="inline-block px-8 py-4 border-2 border-coffee-800 text-coffee-900 hover:bg-coffee-800 hover:text-white rounded-full font-medium transition-all">
            Lihat Menu Lengkap
          </a>
        </motion.div>
      </div>
    </section>
  );
}
