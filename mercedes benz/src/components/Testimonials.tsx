import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const reviews = [
  {
    name: "Hendra Wijaya",
    role: "CEO, Tech Corp",
    content: "Layanan di showroom ini benar-benar mencerminkan kelas Mercedes-Benz. Pelayanannya sangat profesional, membantu saya menemukan S-Class yang tepat untuk kebutuhan bisnis saya."
  },
  {
    name: "Amanda Putri",
    role: "Enterpreneur",
    content: "Membeli G-Class di sini adalah keputusan terbaik. Staf sangat mengerti product knowledge dan after-sales service yang diberikan sejauh ini sangat memuaskan dan tanpa cela."
  },
  {
    name: "Budi Santoso",
    role: "Kolektor Otomotif",
    content: "Koleksi AMG GT yang mereka miliki luar biasa. Konsultasi performa dan opsi kustomisasinya membuat kendaraan yang saya bawa pulang terasa sangat eksklusif."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Testimoni Klien</h2>
          <h3 className="text-4xl md:text-5xl font-light mb-4">
            Suara <span className="font-semibold">Kepuasan</span>
          </h3>
          <div className="w-16 h-[1px] bg-white mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="p-8 border border-white/10 hover:border-white/30 transition-colors bg-zinc-900/40 relative"
            >
              <Quote className="w-8 h-8 text-gray-700 absolute top-6 right-6" />
              <p className="text-gray-300 font-light leading-relaxed mb-8 relative z-10">
                "{review.content}"
              </p>
              <div>
                <p className="font-semibold uppercase tracking-wider text-sm">{review.name}</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
