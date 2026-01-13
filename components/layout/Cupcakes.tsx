
import React from 'react';

const Cupcakes: React.FC = () => {
  const collection = [
    {
      id: 1,
      name: "Vanilla Orchid",
      desc: "Madagascar bourbon vanilla sponge topped with whipped floral bean frosting.",
      price: "$8.00",
      img: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Midnight Noir",
      desc: "70% dark Belgian cocoa with a molten gold-infused ganache center.",
      price: "$9.50",
      img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Rose Velvet",
      desc: "Silky crimson crumb with a whisper of rose water and cream cheese pearls.",
      price: "$8.50",
      img: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Golden Salted Bliss",
      desc: "Caramelized sponge with Himalayan sea salt and artisan amber honey drizzle.",
      price: "$9.00",
      img: "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section id="cupcakes" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-[#4A3728] font-serif mb-4 italic">The Collection</h2>
          <p className="text-[#C5A059] uppercase tracking-[0.2em] text-xs font-bold">Taste the Elegance</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {collection.map((item) => (
            <div key={item.id} className="group cursor-default">
              <div className="overflow-hidden mb-6 rounded-sm shadow-sm aspect-[4/5] bg-[#FDFBF7]">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              <h3 className="text-xl font-serif text-[#4A3728] mb-2">{item.name}</h3>
              <p className="text-sm text-[#4A3728]/60 mb-4 line-clamp-2 font-light">{item.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-[#C5A059] font-bold text-sm tracking-wider uppercase">{item.price}</span>
                <span className="h-px w-8 bg-gray-100"></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cupcakes;
