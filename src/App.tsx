import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Milano Koltuk Takımı',
      category: 'Oturma Odası',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
    },
    {
      id: 2,
      name: 'Stockholm Yemek Masası',
      category: 'Yemek Odası',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80',
    },
    {
      id: 3,
      name: 'Copenhagen Yatak Odası',
      category: 'Yatak Odası',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    },
    {
      id: 4,
      name: 'Paris Berjer',
      category: 'Oturma Odası',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    },
    {
      id: 5,
      name: 'Vienna Konsol',
      category: 'Dekorasyon',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=80',
    },
    {
      id: 6,
      name: 'Berlin Kitaplık',
      category: 'Çalışma Odası',
      image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2A2A2A]">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FDFBF7]/80 backdrop-blur-md border-b border-[#E5E0D8]/30">
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="font-serif text-2xl tracking-tight text-[#2A2A2A]">
              Signature For You
            </div>

            <div className="hidden md:flex items-center space-x-12">
              <a href="#koleksiyonlar" className="text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-sm tracking-wide">
                Koleksiyonlar
              </a>
              <a href="#hakkimizda" className="text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-sm tracking-wide">
                Hakkımızda
              </a>
              <a href="#magazalar" className="text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-sm tracking-wide">
                Mağazalar
              </a>
              <a href="#iletisim" className="text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-sm tracking-wide">
                İletişim
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#2A2A2A] p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <div
          className={`md:hidden absolute top-full left-0 right-0 bg-[#FDFBF7] border-b border-[#E5E0D8]/30 transform transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
          }`}
        >
          <div className="px-6 py-6 space-y-6">
            <a
              href="#koleksiyonlar"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-base"
            >
              Koleksiyonlar
            </a>
            <a
              href="#hakkimizda"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-base"
            >
              Hakkımızda
            </a>
            <a
              href="#magazalar"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-base"
            >
              Mağazalar
            </a>
            <a
              href="#iletisim"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#5A5A5A] hover:text-[#2A2A2A] transition-colors duration-300 text-base"
            >
              İletişim
            </a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
          </div>

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight tracking-tight">
              Yaşam Alanınıza<br />Özgün Bir İmza
            </h1>
            <p className="text-white/90 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
              Her detayda kusursuzluk, her parçada zarafet
            </p>
            <a
              href="#koleksiyonlar"
              className="inline-block bg-white text-[#2A2A2A] px-12 py-4 text-sm tracking-widest uppercase hover:bg-[#F5F1E8] transition-colors duration-300"
            >
              Koleksiyonu İncele
            </a>
          </div>
        </section>

        <section id="koleksiyonlar" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="font-serif text-4xl md:text-5xl text-[#2A2A2A] mb-6 tracking-tight">
                Koleksiyonlarımız
              </h2>
              <p className="text-[#5A5A5A] text-lg max-w-2xl mx-auto leading-relaxed">
                Her mekan için özenle tasarlanmış, zamansız parçalar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden mb-6 aspect-[4/5] bg-[#F5F1E8]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs tracking-widest uppercase text-[#8A8A8A]">
                      {product.category}
                    </p>
                    <h3 className="font-serif text-xl text-[#2A2A2A]">
                      {product.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="hakkimizda" className="py-24 px-6 bg-[#F5F1E8]">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-serif text-4xl md:text-5xl text-[#2A2A2A] mb-8 tracking-tight">
                  Hakkımızda
                </h2>
                <div className="space-y-6 text-[#5A5A5A] leading-relaxed text-lg">
                  <p>
                    Signature For You, 1998 yılından bu yana Türkiye'nin en seçkin mobilya markalarından biri olarak, yaşam alanlarınıza özgün ve zamansız tasarımlar sunmaktadır.
                  </p>
                  <p>
                    Her bir parçamız, ustalık ve kalite anlayışımızın bir yansıması olarak, özenle seçilmiş malzemeler ve hassas işçilikle üretilir.
                  </p>
                  <p>
                    Minimalist estetiği lüks detaylarla birleştirerek, modern yaşamın ihtiyaçlarına cevap veren koleksiyonlar tasarlıyoruz.
                  </p>
                </div>
              </div>
              <div className="relative aspect-[3/4] bg-white overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
                  alt="Hakkımızda"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="magazalar" className="py-24 px-6">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-[#2A2A2A] mb-8 tracking-tight">
              Mağazalarımız
            </h2>
            <p className="text-[#5A5A5A] text-lg mb-16 max-w-2xl mx-auto leading-relaxed">
              Koleksiyonlarımızı yakından keşfetmek için showroom'larımızı ziyaret edebilirsiniz
            </p>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#2A2A2A]">İstanbul - Nişantaşı</h3>
                <p className="text-[#5A5A5A] leading-relaxed">
                  Teşvikiye Cad. No: 123<br />
                  Şişli, İstanbul<br />
                  +90 212 555 01 23
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#2A2A2A]">Ankara - Çankaya</h3>
                <p className="text-[#5A5A5A] leading-relaxed">
                  Tunalı Hilmi Cad. No: 456<br />
                  Çankaya, Ankara<br />
                  +90 312 555 01 23
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-2xl text-[#2A2A2A]">İzmir - Alsancak</h3>
                <p className="text-[#5A5A5A] leading-relaxed">
                  Kıbrıs Şehitleri Cad. No: 789<br />
                  Konak, İzmir<br />
                  +90 232 555 01 23
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="iletisim" className="bg-[#2A2A2A] text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="font-serif text-3xl mb-6">Signature For You</h3>
              <p className="text-white/70 leading-relaxed">
                Yaşam alanlarınıza özgün bir imza bırakıyoruz.
              </p>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6">İletişim</h4>
              <div className="space-y-4 text-white/70">
                <div className="flex items-center gap-3">
                  <Phone size={18} />
                  <span>+90 212 555 01 23</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <span>info@signatureforyou.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} />
                  <span>İstanbul, Türkiye</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg mb-6">Sosyal Medya</h4>
              <div className="flex gap-4">
                <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                  <Instagram size={24} />
                </a>
                <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>&copy; 2024 Signature For You. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/905555555555"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#20BD5A] transition-all duration-300 hover:scale-110 z-50 flex items-center gap-3 group"
      >
        <MessageCircle size={24} />
        <span className="hidden group-hover:inline-block text-sm whitespace-nowrap pr-2">
          WhatsApp ile Sorun
        </span>
      </a>
    </div>
  );
}

export default App;
