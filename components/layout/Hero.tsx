
import React from 'react';
import Button from '../shares/Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10000ms] hover:scale-110"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=2000&auto=format&fit=crop')` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl px-4">
        <div className="mb-8 flex justify-center animate-fade-in">
          {/* Logo Placeholder */}
          <div className="w-24 h-24 md:w-32 md:h-32 border border-white/30 flex items-center justify-center rounded-full backdrop-blur-sm">
            <span className="text-white text-4xl font-serif italic">C</span>
          </div>
        </div>
        <h1 className="text-4xl md:text-7xl text-white font-serif mb-6 leading-tight drop-shadow-lg">
          CAKLORA – Luxury Cupcakes <br className="hidden md:block" /> Crafted with Love
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 font-light tracking-wide max-w-2xl mx-auto drop-shadow-md">
          Experience the pinnacle of artisanal baking. Every creation is a masterpiece designed to delight the senses.
        </p>
        <Button />
      </div>
    </section>
  );
};

export default Hero;
