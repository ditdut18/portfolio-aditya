import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles } from 'lucide-react'; 
// ArrowRight dihapus karena tombolnya sudah dihilangkan
import fotoProfil from '../assets/images/foto2.jpeg'; 

const Hero = () => {
  return (
    <section className="bg-primary text-secondary pt-10 px-8 rounded-b-[3rem]">
      <div className="container mx-auto">
        
        {/* BAGIAN ATAS: Grid Teks & Foto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          
          {/* Teks Kiri (Tanpa Tombol) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-accent font-medium tracking-widest mb-4 uppercase">
              Visual Designer
            </h2>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Mewujudkan <br />
              <span className="italic font-light">Imajinasi</span> <br />
              Menjadi Visual.
            </h1>
            {/* Update Teks: Mahasiswa Informatika */}
            <p className="text-gray-300 text-lg max-w-md leading-relaxed">
              Saya Aditya, mahasiswa Informatika yang fokus menciptakan desain berkarakter kuat dan estetika modern.
            </p>
          </motion.div>

          {/* Gambar Kanan (Arch) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="bg-secondary w-[350px] h-[450px] rounded-t-full relative overflow-hidden shadow-2xl border-4 border-secondary/10">
               <img 
                 src={fotoProfil} 
                 alt="Foto Profil" 
                 className="w-full h-full object-cover pt-8 px-4 hover:scale-110 transition duration-700"
               />
            </div>
          </motion.div>
        </div>

        {/* INFO STRIP (Data Baru) */}
        <div className="border-t border-white/10 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Item 1: Pendidikan (Update: Institut Nasional Bandung) */}
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">
              <GraduationCap size={24} />
            </div>
            <div>
              <h4 className="font-bold font-serif text-lg">Pendidikan</h4>
              <p className="text-sm text-gray-400">Institut Nasional Bandung (Semester 3)</p>
            </div>
            <div className="hidden md:block h-10 w-[1px] bg-white/10 ml-auto"></div>
          </div>

          {/* Item 2: Lokasi (Update: Sumedang) */}
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="font-bold font-serif text-lg">Domisili</h4>
              <p className="text-sm text-gray-400">Sumedang, Jawa Barat</p>
            </div>
            <div className="hidden md:block h-10 w-[1px] bg-white/10 ml-auto"></div>
          </div>

          {/* Item 3: Status */}
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:text-primary transition-colors">
              <Sparkles size={24} />
            </div>
            <div>
              <h4 className="font-bold font-serif text-lg">Status</h4>
              <p className="text-sm text-gray-400">Open for Freelance</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;