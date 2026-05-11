import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Lokasi & Kontak</h2>
            <p className="text-gray-600 mb-8 max-w-md">
              Kunjungi Samsung Experience Store terdekat atau hubungi layanan pelanggan kami untuk bantuan dan konsultasi produk.
            </p>
            
            <div className="space-y-6 mb-10">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 p-3 rounded-full text-blue-600 mt-1">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Samsung Experience Store</h4>
                  <p className="text-gray-600 mt-1">Pacific Place Mall, Lt. 1<br/>Jl. Jenderal Sudirman Kav. 52-53<br/>Jakarta Selatan 12190</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 p-3 rounded-full text-blue-600 mt-1">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Customer Service</h4>
                  <p className="text-gray-600 mt-1">0800-112-8888 (Bebas Pulsa)</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 p-3 rounded-full text-blue-600 mt-1">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg">Jam Operasional</h4>
                  <p className="text-gray-600 mt-1">Senin - Minggu: 10:00 - 22:00 WIB</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map View"
                className="w-full h-full object-cover opacity-80 mix-blend-multiply"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="bg-white px-4 py-2 rounded-full shadow-lg font-semibold text-gray-800 text-sm flex items-center">
                   <MapPin size={16} className="text-blue-600 mr-2" />
                   Lihat di Google Maps
                 </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-50 p-8 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Tinggalkan Pesan</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  placeholder="Budi@example.com"
                />
              </div>
              <div>
                <label htmlFor="interest" className="block text-sm font-medium text-gray-700 mb-2">Minat Produk</label>
                <select 
                  id="interest" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all bg-white"
                >
                   <option>Smartphone & Tablet</option>
                   <option>Smart TV & Audio</option>
                   <option>Home Appliances</option>
                   <option>Lainnya</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Pesan</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Ada yang ingin Anda tanyakan?"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30"
              >
                Kirim Pesan
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
