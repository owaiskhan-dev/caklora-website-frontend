
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4A3728] text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <div className="mb-8">
          <h2 className="text-3xl font-serif tracking-widest mb-2">CAKLORA</h2>
          <p className="text-[#C5A059] italic font-light tracking-wide text-sm">Where Elegance Meets Taste</p>
        </div>
        
        <div className="flex justify-center space-x-8 mb-8 text-xs uppercase tracking-[0.2em] font-medium opacity-60">
          <span className="hover:text-[#C5A059] cursor-default transition-colors">Instagram</span>
          <span className="hover:text-[#C5A059] cursor-default transition-colors">Pinterest</span>
          <span className="hover:text-[#C5A059] cursor-default transition-colors">Facebook</span>
        </div>

        <div className="mb-12">
          <a href="#home" className="text-[#C5A059] text-xs uppercase tracking-widest hover:underline underline-offset-4 decoration-[#C5A059]/40">
            Back to top
          </a>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-[10px] uppercase tracking-widest opacity-40">
          &copy; {new Date().getFullYear()} CAKLORA Luxury Patisserie. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
