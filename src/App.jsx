import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Komponen & Halaman
import Navbar from './components/Navbar';
import Home from './pages/Home';
import GalleryPage from './pages/GalleryPage';

function App() {
  return (
    <Router>
      <div className="font-sans bg-secondary min-h-screen">
        {/* Navbar ditaruh di luar Routes agar selalu muncul di semua halaman */}
        <Navbar />
        
        {/* Area yang berubah-ubah sesuai halaman */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
        
      </div>
    </Router>
  );
}

export default App;