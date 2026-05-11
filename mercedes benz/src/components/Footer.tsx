import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black pt-16 pb-8 border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="flex items-center gap-3 group mb-6">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg" 
                alt="Mercedes-Benz Logo" 
                className="w-10 h-10 object-contain invert brightness-0 opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </a>
            <p className="text-gray-400 font-light text-sm leading-relaxed max-w-xs">
              Mewakili standar keunggulan tertinggi dalam desain, teknologi, dan kemewahan inovatif sejak 1926.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-6">Kendaraan</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Semua Model</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AMG</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Maybach</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kendaraan Listrik</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-6">Layanan</h4>
            <ul className="space-y-4 text-sm text-gray-400 font-light">
              <li><a href="#" className="hover:text-white transition-colors">Booking Servis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Suku Cadang Asli</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bantuan Darurat</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pusat Layanan</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold mb-6">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-gray-500 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Mercedes-Benz Profile Demo.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300">Kebijakan Privasi</a>
            <a href="#" className="hover:text-gray-300">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
