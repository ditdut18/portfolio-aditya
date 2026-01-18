import React from 'react';
import Hero from '../components/Hero'; 
// 1. Kita ganti 'Linkedin' dengan 'Phone' di sini
import { Mail, Instagram, Phone } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-secondary">
      
      {/* 1. HERO + INFO STRIP */}
      <Hero />

      {/* 2. FOOTER KONTAK */}
      <footer className="px-8 py-20">
        <div className="container mx-auto text-center">
          
          <h2 className="text-primary text-4xl md:text-5xl font-serif font-bold mb-6">
            Let's Work Together!
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-10">
            Tertarik membuat proyek desain baju atau ilustrasi? 
            Silakan hubungi saya melalui kontak di bawah ini.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mb-16">
             {/* Email */}
             <a href="mailto:adityaluthfi1810@email.com" className="flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition">
                <Mail size={18} /> adityaluthfi1810@email.com
             </a>

             {/* Instagram */}
             <a href="https://instagram.com/dityeeee_" target="_blank" className="flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition">
                <Instagram size={18} /> @dityeeee_
             </a>

             {/* --- BAGIAN WHATSAPP (BARU) --- */}
             {/* Ganti '628xxxxxxxx' dengan nomor aslimu (format internasional tanpa +) */}
             <a href="https://wa.me/6281224127021" target="_blank" className="flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary rounded-full hover:bg-primary hover:text-white transition">
                <Phone size={18} /> +62 812-2412-7021
             </a>
          </div>

          <p className="text-xs text-gray-400">© 2026 Aditya Portfolio.</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;