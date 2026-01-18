import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, Layout, ArrowRight } from 'lucide-react';
import { daftarKarya } from '../data/karyaSaya';
import backgroundFoto from '../assets/images/background.jpg'; 

const Gallery = () => {
  const [filter, setFilter] = useState('Semua');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const categories = ['Semua', ...new Set(daftarKarya.map(item => item.kategori))];

  const filteredData = filter === 'Semua' 
    ? daftarKarya 
    : daftarKarya.filter(item => item.kategori === filter);

  return (
    <section className="relative min-h-screen text-secondary flex overflow-hidden">
      
      {/* BACKGROUND */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat fixed z-0"
        style={{ backgroundImage: `url(${backgroundFoto})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-primary/90 to-primary z-0 pointer-events-none" />

      {/* SIDEBAR */}
      <motion.aside 
        initial={{ width: 280, opacity: 1 }}
        animate={{ 
          width: isSidebarOpen ? 280 : 0,
          opacity: isSidebarOpen ? 1 : 0,
          marginLeft: isSidebarOpen ? 24 : 0 
        }} 
        transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
        // PERBAIKAN: Gunakan style marginTop manual agar sidebar pasti turun
        className="h-[calc(100vh-9rem)] m-6 hidden md:block z-20 overflow-hidden shrink-0"
        style={{ marginTop: '130px' }} 
      >
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 w-full h-full rounded-[2.5rem] flex flex-col relative shadow-2xl">
          <div className="p-8 pt-12">
            <div className="flex items-center gap-3 mb-10 text-white/90">
               <Filter size={20}/>
               <h3 className="font-serif font-bold tracking-widest text-lg">KURASI</h3>
            </div>
            <div className="space-y-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 flex justify-between items-center ${
                    filter === cat 
                      ? 'bg-white/20 text-white font-bold border border-white/30 shadow-lg backdrop-blur-md' 
                      : 'text-white/50 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full p-8 border-t border-white/10">
             <p className="text-white/40 text-xs leading-relaxed text-center">© 2026 Gallery Collection</p>
          </div>
        </div>
      </motion.aside>

      {/* KONTEN UTAMA */}
      {/* PERBAIKAN: Gunakan style paddingTop manual. Ini pasti jalan. */}
      <main 
        className="flex-1 p-6 md:p-12 overflow-y-auto h-screen scrollbar-hide relative z-10"
        style={{ paddingTop: '180px' }} 
      >
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-24">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/20 transition hidden md:block text-white shadow-lg"
          >
            {isSidebarOpen ? <X size={20}/> : <Layout size={20}/>}
          </button>
          <div>
            <h1 className="text-5xl font-serif font-bold text-white drop-shadow-lg">Exhibition Hall</h1>
            <p className="text-white/60 mt-2 text-lg">Menyelami karya visual dalam dimensi digital.</p>
          </div>
        </div>

        {/* LIST KARYA */}
        <div className="flex flex-col gap-32 pb-40 px-4 max-w-6xl mx-auto">
          <AnimatePresence>
            {filteredData.map((karya, index) => (
              <motion.div
                key={karya.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6 }}
                className="relative group"
              >
                
                {/* GLASS CARD */}
                <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[3rem] p-8 md:p-12 w-full shadow-2xl relative overflow-hidden min-h-[300px] flex items-center">
                  
                  <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/5 rounded-full blur-[80px]"></div>

                  <div className={`flex flex-col md:flex-row items-center w-full gap-8 md:gap-16 relative z-10
                    ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'}`}
                  >
                    
                    {/* SPACER */}
                    <div className="w-full md:w-[35%] h-[200px] md:h-auto shrink-0"></div>

                    {/* TEKS INFO */}
                    <div className="w-full md:w-[65%] text-center md:text-left">
                      <span className="inline-block px-4 py-1 rounded-full border border-white/20 text-white/80 text-xs font-bold tracking-widest mb-4 uppercase bg-white/5 backdrop-blur-sm">
                        {karya.kategori}
                      </span>

                      <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-md">
                        {karya.judul}
                      </h3>
                      
                      <p className="text-gray-300 text-lg leading-relaxed mb-8 font-light">
                        {karya.deskripsi}
                      </p>

                      <button className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 border border-white/10 hover:bg-white hover:text-primary transition-all duration-300">
                        <span className="font-medium">Lihat Detail</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                      </button>
                    </div>

                  </div>
                </div>

                {/* POP-OUT IMAGE */}
                <img 
                  src={karya.gambar} 
                  alt={karya.judul} 
                  className={`absolute -top-12 md:-top-16 w-[200px] md:w-[280px] max-h-[350px] object-contain z-20 pointer-events-none drop-shadow-2xl transition-transform duration-700 group-hover:-translate-y-4 group-hover:scale-105
                    ${index % 2 !== 0 
                      ? 'right-0 md:right-16' 
                      : 'left-0 md:left-16'   
                    } 
                    left-1/2 -translate-x-1/2 md:translate-x-0 md:left-auto md:right-auto`} 
                    
                    style={{
                      left: window.innerWidth >= 768 ? (index % 2 === 0 ? '4rem' : 'auto') : '50%',
                      right: window.innerWidth >= 768 ? (index % 2 !== 0 ? '4rem' : 'auto') : 'auto',
                      transform: window.innerWidth < 768 ? 'translateX(-50%)' : 'none'
                    }}
                />

              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </section>
  );
};

export default Gallery;