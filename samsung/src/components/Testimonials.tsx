import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Tech Enthusiast',
    text: 'Kualitas layar Neo QLED dari Samsung tidak ada tandingannya. Pengalaman menonton film dan bermain game di rumah benar-benar jadi seperti visual di bioskop terbaik.',
  },
  {
    id: 2,
    name: 'Siti Rahma',
    role: 'Content Creator',
    text: 'Galaxy S24 Ultra sangat membantu pekerjaan harian saya. Kameranya jernih luar biasa di kondisi minim cahaya dan fitur AI-nya sangat mempermudah proses edit foto.',
  },
  {
    id: 3,
    name: 'Agus Pratama',
    role: 'Profesional',
    text: 'Ekosistem dari perangkat Samsung memungkinkan saya bekerja secara seamless dari smartphone, tablet, hingga mesin cuci terhubung smart home. Sangat efisien dan pintar!',
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Apa Kata Mereka
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Ikuti perjalanan jutaan pelanggan kami dalam merasakan inovasi teknologi terdepan.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="mt-auto">
                <h4 className="font-bold text-gray-900">{review.name}</h4>
                <p className="text-sm text-gray-500">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
