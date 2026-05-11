import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Galaxy S24 Ultra',
    category: 'Smartphone',
    description: 'Rasakan kekuatan Galaxy AI. Desain titanium tangguh dengan kamera 200MP revolusioner.',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=2071&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Neo QLED 8K',
    category: 'Smart TV',
    description: 'Pengalaman visual tak tertandingi dengan detail luar biasa dan desain layar seakan tanpa batas.',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Bespoke Refrigerator',
    category: 'Home Appliance',
    description: 'Kulkas stylish yang dapat disesuaikan dengan estetika dapur modern Anda.',
    image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?q=80&w=1926&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Galaxy Watch 6',
    category: 'Wearable',
    description: 'Lacak kesehatan dan kebugaran Anda secara akurat dengan layar yang lebih besar dan cerah.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?q=80&w=2072&auto=format&fit=crop',
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Produk & Ekosistem Unggulan
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg"
          >
            Dirancang secara harmoni untuk memudahkan jalannya setiap aktivitas di hidup Anda, dari komunikasi hingga hiburan di rumah.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-xs font-semibold text-blue-600 uppercase mb-2 block">{product.category}</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{product.description}</p>
                <div className="flex items-center text-sm font-semibold text-black group-hover:text-blue-600 transition-colors mt-auto">
                  Pelajari Lebih Lanjut <ArrowUpRight size={16} className="ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
