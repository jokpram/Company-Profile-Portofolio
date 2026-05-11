import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-gray-400 mb-4">Informasi Kontak</h2>
            <h3 className="text-4xl md:text-5xl font-light mb-8">
              Kunjungi <span className="font-semibold">Showroom</span> Kami
            </h3>
            <p className="text-gray-400 font-light mb-12 leading-relaxed max-w-lg">
              Siap untuk pengalaman yang tak terlupakan? Penasihat penjualan ahli kami siap membantu Anda menemukan Mercedes-Benz yang sempurna. 
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-gray-300 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-semibold mb-2">Lokasi</h4>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">
                    Jl. Jend. Sudirman Kav. 52-53<br/>
                    SCBD, Jakarta Selatan<br/>
                    Daerah Khusus Ibukota Jakarta 12190
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-gray-300 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-semibold mb-2">Jam Operasional</h4>
                  <p className="text-gray-400 font-light text-sm">Senin - Jumat: 09.00 - 18.00</p>
                  <p className="text-gray-400 font-light text-sm">Sabtu - Minggu: 10.00 - 16.00</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-gray-300 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-semibold mb-2">Telepon</h4>
                  <p className="text-gray-400 font-light text-sm">+62 21 2345 6789</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-gray-300 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm uppercase tracking-widest font-semibold mb-2">Email</h4>
                  <p className="text-gray-400 font-light text-sm">info@mercedes-benz-id.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form / Map Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-black p-8 md:p-12 border border-white/10"
          >
            <h4 className="text-xl font-light mb-8">Jadwalkan Test Drive</h4>
            <form className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Nama Lengkap</label>
                <input type="text" className="w-full bg-zinc-900 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-white transition-colors" placeholder="Masukkan nama Anda" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Nomor Telepon</label>
                <input type="tel" className="w-full bg-zinc-900 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-white transition-colors" placeholder="+62 8..." />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Pilih Model</label>
                <select className="w-full bg-zinc-900 border border-white/10 p-3 text-sm text-white focus:outline-none focus:border-white transition-colors">
                  <option>S-Class</option>
                  <option>G-Class</option>
                  <option>AMG GT</option>
                  <option>Model Lainnya</option>
                </select>
              </div>
              <button type="button" className="w-full bg-white text-black font-semibold uppercase tracking-widest text-sm py-4 hover:bg-gray-200 transition-colors mt-4">
                Kirim Permintaan
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
