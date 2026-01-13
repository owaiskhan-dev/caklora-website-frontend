
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#FDFBF7] scroll-mt-20">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col lg:flex-row items-stretch gap-12">
          <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl text-[#4A3728] font-serif mb-8 italic">Connect With Us</h2>
            <p className="text-[#4A3728]/70 mb-10 leading-relaxed font-light text-lg">
              Whether you are planning a grand celebration or looking for a daily touch of luxury, we are here to assist you in selecting the perfect creation.
            </p>
            <div className="space-y-6 text-[#4A3728]">
              <div className="flex flex-col md:flex-row items-center lg:items-start gap-4">
                <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-[10px] w-16">Visit</span>
                <span className="font-light text-sm">128 Patisserie Ave, Luxury Quarter, NY</span>
              </div>
              <div className="flex flex-col md:flex-row items-center lg:items-start gap-4">
                <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-[10px] w-16">Call</span>
                <span className="font-light text-sm">+1 (555) 789-0123</span>
              </div>
              <div className="flex flex-col md:flex-row items-center lg:items-start gap-4">
                <span className="text-[#C5A059] font-bold uppercase tracking-[0.2em] text-[10px] w-16">Email</span>
                <span className="font-light text-sm">concierge@caklora.com</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 bg-white p-12 shadow-xl shadow-[#4A3728]/5 border border-gray-100 rounded-sm">
            <h3 className="text-2xl font-serif text-[#4A3728] mb-8 border-b border-gray-100 pb-4 italic">Boutique Hours</h3>
            <ul className="space-y-6 text-sm font-light text-[#4A3728]/80">
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-[#C5A059] transition-colors">Monday – Friday</span>
                <span className="font-medium tracking-wider">09:00 AM – 07:00 PM</span>
              </li>
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-[#C5A059] transition-colors">Saturday</span>
                <span className="font-medium tracking-wider">10:00 AM – 08:00 PM</span>
              </li>
              <li className="flex justify-between items-center group">
                <span className="group-hover:text-[#C5A059] transition-colors">Sunday</span>
                <span className="font-medium tracking-wider text-[#C5A059]">11:00 AM – 05:00 PM</span>
              </li>
            </ul>
            <div className="mt-10 pt-8 border-t border-gray-50 flex justify-center">
               <span className="text-[10px] uppercase tracking-[0.4em] text-gray-300">EST. 2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
