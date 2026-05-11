import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 py-16 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-stone-800 pb-12">
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <Coffee className="w-8 h-8 text-coffee-500" />
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Senja Coffee
              </span>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Lebih dari sekadar secangkir kopi. Kami menyeduh kenyamanan, momen, dan pertemuan untuk dirayakan setiap hari.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center hover:bg-coffee-600 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Tautan Cepat</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#about" className="hover:text-coffee-400 transition-colors">Tentang Kami</a></li>
              <li><a href="#menu" className="hover:text-coffee-400 transition-colors">Menu Unggulan</a></li>
              <li><a href="#gallery" className="hover:text-coffee-400 transition-colors">Galeri</a></li>
              <li><a href="#testimonials" className="hover:text-coffee-400 transition-colors">Testimoni</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Kebijakan</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-coffee-400 transition-colors">Syarat & Ketentuan</a></li>
              <li><a href="#" className="hover:text-coffee-400 transition-colors">Kebijakan Privasi</a></li>
              <li><a href="#" className="hover:text-coffee-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wider uppercase text-sm">Newsletter</h4>
            <p className="text-sm mb-4">Dapatkan info event dan promo terbaru dari kami.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Alamat Email" 
                className="bg-stone-900 border border-stone-800 text-sm px-4 py-3 rounded-l-lg w-full focus:outline-none focus:border-coffee-500"
              />
              <button 
                type="submit" 
                className="bg-coffee-600 hover:bg-coffee-700 text-white px-4 py-3 rounded-r-lg font-medium transition-colors"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>

        <div className="text-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} Senja Coffee. Hak Cipta Dilindungi.</p>
        </div>

      </div>
    </footer>
  );
}
