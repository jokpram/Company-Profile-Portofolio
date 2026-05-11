import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-coffee-600 font-medium tracking-wider uppercase text-sm mb-3">Kontak & Lokasi</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-stone-900 font-bold mb-8">Kunjungi Kami</h3>
            <p className="text-stone-600 text-lg mb-12">
              Punya pertanyaan seputar reservasi, event space, atau menu kami? Jangan ragu untuk menghubungi kami melalui telepon atau email. Atau datang langsung ke kedai!
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Alamat</h4>
                  <p className="text-stone-600">Jl. Senja Gemilang No. 42,<br />Kebayoran Baru, Jakarta Selatan 12190</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Jam Operasional</h4>
                  <p className="text-stone-600">Senin - Jumat: 08.00 - 22.00<br />Sabtu - Minggu: 07.00 - 23.00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Telepon / WhatsApp</h4>
                  <p className="text-stone-600">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-coffee-50 text-coffee-600 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">Email</h4>
                  <p className="text-stone-600">hello@senjacoffee.id</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full h-[400px] lg:h-full rounded-3xl overflow-hidden shadow-md border border-stone-100"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126930.56306560946!2d106.74668102377317!3d-6.187383616603598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d30079f01%3A0x2e74f2341fff266d!2sGelora%20Bung%20Karno%20Main%20Stadium!5e0!3m2!1sen!2sid!4v1709825442526!5m2!1sen!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Senja Coffee"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
