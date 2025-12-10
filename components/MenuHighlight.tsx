import React from 'react';
import { MenuItem } from '../types';

const highlights: MenuItem[] = [
  { id: 1, name: "The Gold Rush", description: "Bourbon, miel de agave, limón, láminas de oro de 24k.", price: "$12.00", category: 'cocktail' },
  { id: 2, name: "Scarlet Velvet", description: "Gin infusionado con frutos rojos, clara de huevo, hibiscus.", price: "$10.50", category: 'cocktail' },
  { id: 3, name: "Smoked Old Fashioned", description: "Whisky ahumado en mesa con madera de roble.", price: "$14.00", category: 'cocktail' },
  { id: 4, name: "Backyard Burger", description: "Carne Wagyu, queso brie, cebolla caramelizada, pan brioche.", price: "$18.00", category: 'food' },
  { id: 5, name: "Truffle Fries", description: "Papas rústicas, aceite de trufa blanca, parmesano.", price: "$8.00", category: 'food' },
  { id: 6, name: "Spicy Calamari", description: "Calamares fritos, salsa tártara de jalapeño.", price: "$11.00", category: 'food' },
];

const MenuHighlight: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-rouge-950 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5" style={{ 
            backgroundImage: 'radial-gradient(#facc15 1px, transparent 1px)', 
            backgroundSize: '30px 30px' 
        }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
             <span className="text-gold-400 font-bold uppercase tracking-widest text-xs">Taste The Magic</span>
             <h2 className="text-4xl md:text-5xl font-serif text-white mt-2">Signature Menu</h2>
          </div>
          <button className="hidden md:block mt-6 md:mt-0 text-gold-400 border-b border-gold-400 pb-1 uppercase text-sm hover:text-white hover:border-white transition-all">
            Ver carta completa
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {highlights.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="flex justify-between items-baseline border-b border-gold-700/30 pb-2 mb-3 group-hover:border-gold-500 transition-colors">
                <h4 className="text-xl font-serif text-white group-hover:text-gold-300 transition-colors">{item.name}</h4>
                <span className="text-gold-500 font-bold font-sans">{item.price}</span>
              </div>
              <p className="text-gray-400 text-sm italic">{item.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
             <button className="text-gold-400 border-b border-gold-400 pb-1 uppercase text-sm">
            Ver carta completa
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlight;