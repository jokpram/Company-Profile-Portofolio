import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Amelia R.',
    role: 'Freelancer',
    text: 'Satu-satunya tempat di kota ini di mana kopinya konsisten enak, dan wifinya selalu ngebut. Paling suka duduk di area outdoor-nya kalau sore.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Dimas Aditya',
    role: 'Karyawan Swasta',
    text: 'Butter croissant dan Signature Latte-nya juara! Ambience sangat mendukung untuk meeting casual ataupun me-time setelah pulang kantor. Estetik banget.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sarah N.',
    role: 'Mahasiswa',
    text: 'Harganya affordable untuk ukuran coffee shop sebagus ini. Baristanya ramah banget dan mau ngejelasin profil beans yang dipakai manual brew.',
    rating: 4,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-coffee-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-coffee-600 font-medium tracking-wider uppercase text-sm mb-3"
          >
            Testimoni Pelanggan
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-stone-900 font-bold"
          >
            Apa Kata Mereka?
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < review.rating ? 'fill-coffee-500 text-coffee-500' : 'text-stone-300'}`} 
                  />
                ))}
              </div>
              <p className="text-stone-600 mb-8 italic leading-relaxed text-lg">"{review.text}"</p>
              <div className="mt-auto">
                <h4 className="font-bold text-stone-900 font-serif text-lg">{review.name}</h4>
                <p className="text-stone-500 text-sm">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
