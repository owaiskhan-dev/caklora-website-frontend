
import React, { useState } from 'react';

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
    
    // Update URL hash without reload
    window.history.pushState(null, '', `#${targetId}`);
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Cupcakes', id: 'cupcakes' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        {/* Brand Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleScroll(e, 'home')}
          className="text-white font-serif text-2xl tracking-tighter hover:opacity-80 transition-opacity"
        >
          CAKLORA
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-10 text-white text-xs uppercase tracking-widest font-medium">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScroll(e, link.id)}
              className="hover:text-[#C5A059] transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#4A3728] z-40 flex flex-col items-center justify-center space-y-8 text-white text-2xl font-serif transition-all duration-500 md:hidden ${
          isMenuOpen ? 'translate-x-0 opacity-100 visible' : 'translate-x-full opacity-0 invisible'
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleScroll(e, link.id)}
            className="hover:text-[#C5A059] transition-colors"
          >
            {link.name}
          </a>
        ))}
        
        {/* Decorative close button at bottom of mobile menu */}
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="mt-8 text-xs uppercase tracking-[0.3em] opacity-50 hover:opacity-100"
        >
          Close
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
