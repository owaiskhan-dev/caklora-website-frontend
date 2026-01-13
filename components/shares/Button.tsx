
import React from 'react';

const Button: React.FC = () => {
  return (
    <a 
      href="#cupcakes" 
      className="inline-block px-8 py-3 bg-[#C5A059] text-white font-semibold rounded-full hover:bg-[#B48F48] transition-all transform hover:scale-105 tracking-widest text-sm uppercase shadow-lg"
    >
      Discover the Collection
    </a>
  );
};

export default Button;
