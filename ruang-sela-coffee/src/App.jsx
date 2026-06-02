import React, { useState } from 'react';

// --- MOCK DATA ---
const products = [
  {
    id: 1,
    name: 'Iced Americano',
    category: 'Cold Brew',
    price: 'Rp 25.000',
    description: 'Kesegaran kopi hitam dengan profil rasa yang bersih dan bold, disajikan dingin sempurna.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    name: 'Signature Latte',
    category: 'Espresso Based',
    price: 'Rp 30.000',
    description: 'Perpaduan seimbang antara espresso house blend kami dengan susu segar yang creamy.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    name: 'Manual Brew V60',
    category: 'Filter',
    price: 'Rp 28.000',
    description: 'Seduhan manual menggunakan biji kopi single origin pilihan dengan notes fruity yang khas.',
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600'
  }
];

// --- KOMPONEN: Product Card ---
// Menggunakan props untuk menerima data produk
const ProductCard = ({ item }) => {
  // Menggunakan state untuk fitur like/favorit pada UI
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-md transition-all group">
      <div className="relative overflow-hidden h-56 bg-stone-100">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button 
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm hover:bg-white transition-colors"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill={isLiked ? "#d97706" : "none"} 
            viewBox="0 0 24 24" 
            strokeWidth={1.5} 
            stroke={isLiked ? "#d97706" : "#57534e"} 
            className="w-5 h-5 transition-colors"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
        </button>
      </div>
      <div className="p-6 space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[11px] font-bold text-amber-600 tracking-wider uppercase bg-amber-50 px-2 py-1 rounded">
              {item.category}
            </span>
            <h3 className="font-serif font-bold text-stone-800 text-xl mt-2">{item.name}</h3>
          </div>
          <span className="font-semibold text-stone-900">{item.price}</span>
        </div>
        <p className="text-sm text-stone-500 line-clamp-2">{item.description}</p>
        <button className="w-full mt-4 py-2.5 border border-stone-800 text-stone-800 rounded-lg text-sm font-medium hover:bg-stone-800 hover:text-white transition-colors">
          Tambah ke Keranjang
        </button>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA: App ---
export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-100">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-stone-50/80 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold text-stone-800 tracking-tight">
          Ruang Sela<span className="text-amber-600">.</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-stone-600">
          <a href="#home" className="hover:text-amber-600 transition-colors">Beranda</a>
          <a href="#menu" className="hover:text-amber-600 transition-colors">Katalog Menu</a>
          <a href="#about" className="hover:text-amber-600 transition-colors">Kisah Kami</a>
        </div>
        <button className="bg-stone-800 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-900 transition-colors shadow-sm">
          Pesan Sekarang
        </button>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="px-6 py-16 md:py-24 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-bold tracking-widest text-amber-700 uppercase">
            Specialty Coffee & Roastery
          </span>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 leading-[1.1]">
            Ketenangan di<br/>Setiap <span className="italic text-stone-600">Sesapan.</span>
          </h1>
          <p className="text-stone-600 leading-relaxed text-base md:text-lg max-w-md">
            Menyediakan ruang ramah untuk rehat sejenak dari hiruk-pikuk harian. Nikmati pilihan biji kopi terbaik yang diseduh dengan sepenuh hati.
          </p>
          <div className="flex space-x-4 pt-4">
            <a href="#menu" className="bg-amber-600 text-white px-8 py-3.5 rounded-xl font-medium text-sm hover:bg-amber-700 transition-colors shadow-md">
              Eksplorasi Menu
            </a>
          </div>
        </div>
        <div className="relative justify-self-center w-full">
          {/* Efek dekorasi di belakang gambar */}
          <div className="absolute -inset-4 bg-amber-100 rounded-[2rem] -rotate-3 scale-95 -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" 
            alt="Cafe Interior" 
            className="rounded-[2rem] shadow-xl w-full h-[400px] md:h-[500px] object-cover"
          />
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="menu" className="px-6 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900">Kurasi Menu Kami</h2>
            <p className="text-stone-500 max-w-xl mx-auto">
              Dari penyeduhan manual yang presisi hingga racikan espresso modern. Dibuat menggunakan biji kopi lokal terbaik.
            </p>
          </div>
          
          {/* Grid Layout untuk memetakan mock data produk */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-stone-400 py-12 text-center text-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-col items-center space-y-4">
          <div className="text-2xl font-serif font-bold text-white">
            Ruang Sela<span className="text-amber-600">.</span>
          </div>
          <p>© 2026 Ruang Sela Coffee. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}