import React, { useState, useEffect } from 'react';
import { ShoppingBag, User, Heart, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // State untuk efek scroll (opsional, biar makin cantik)
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Jika discroll lebih dari 50px, ubah status
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    // PERUBAHAN UTAMA DI SINI:
    // 1. fixed top-0: Supaya nempel di layar paling atas & konten bisa jalan di belakangnya
    // 2. backdrop-blur-md: Efek buram (kaca)
    // 3. bg-opacity: Warna latar transparan
    <nav className={`fixed top-0 left-0 w-full z-50 px-8 transition-all duration-300 border-b border-white/5
      ${isScrolled 
        ? 'py-4 bg-primary/80 backdrop-blur-lg shadow-lg' // Tampilan saat discroll (lebih padat)
        : 'py-6 bg-transparent backdrop-blur-sm' // Tampilan awal (transparan penuh)
      }`}
    >
      <div className="container mx-auto flex justify-between items-center text-white">
        
        {/* LOGO */}
        <Link to="/">
          <h1 className="text-2xl font-serif font-bold tracking-wider cursor-pointer hover:text-accent transition-colors">
            ADITYA.
          </h1>
        </Link>

        {/* MENU TENGAH */}
        <ul className="hidden md:flex gap-8 font-medium text-sm tracking-wide text-white/80">
          <Link to="/" className="hover:text-accent cursor-pointer transition">HOME</Link>
          <Link to="/gallery" className="hover:text-accent cursor-pointer transition">GALLERY</Link>
          <li className="hover:text-accent cursor-pointer transition">ABOUT</li>
          <li className="hover:text-accent cursor-pointer transition">CONTACT</li>
        </ul>

        {/* ICON KANAN */}
        <div className="flex items-center gap-6 text-white/80">
          <Heart size={20} className="hover:text-accent cursor-pointer transition" />
          <ShoppingBag size={20} className="hover:text-accent cursor-pointer transition" />
          <User size={20} className="hover:text-accent cursor-pointer transition" />
          <Menu size={24} className="md:hidden cursor-pointer" />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;