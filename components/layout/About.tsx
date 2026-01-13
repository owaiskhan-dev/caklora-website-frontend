
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#FDFBF7] scroll-mt-20">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <div className="inline-block mb-4">
          <span className="text-[#C5A059] uppercase tracking-[0.3em] text-xs font-bold">Heritage</span>
        </div>
        <h2 className="text-4xl md:text-5xl text-[#4A3728] font-serif mb-8 italic">Our Story</h2>
        <div className="h-px w-24 bg-[#C5A059] mx-auto mb-10"></div>
        <p className="text-lg text-[#4A3728]/80 leading-relaxed mb-6 font-light">
          CAKLORA was born from a passion for perfection and a deep love for fine patisserie. We believe that a cupcake should be more than just a treat—it should be an unforgettable experience.
        </p>
        <p className="text-lg text-[#4A3728]/80 leading-relaxed font-light">
          Using only the finest ingredients sourced from around the globe, our master bakers hand-craft each piece with meticulous attention to detail. From our signature velvet frostings to our delicate gold-leaf garnishes, every CAKLORA creation is a celebration of luxury.
        </p>
      </div>
    </section>
  );
};

export default About;
