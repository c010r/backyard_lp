import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      
      <div className="absolute inset-0 bg-gradient-to-t from-rouge-950 via-black/50 to-black/80 z-0"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
        <div className="inline-block border-b-2 border-gold-500 mb-6 pb-2">
          <p className="text-gold-400 font-sans tracking-[0.4em] uppercase text-sm md:text-base animate-fade-in-up">
           Solis de Mataojo, Lavalleja
          </p>
        </div>
        
        <h1 className="font-serif text-5xl md:text-9xl font-bold text-white mb-4 leading-tight gold-glow">
          <img
            src="/images/backyard dorado transp.png"
            alt="Backyard"
            className="mx-auto h-20 md:h-48 object-contain"
          />
        </h1>
        
        <h2 className="text-2xl md:text-4xl text-gold-500 font-serif italic mb-8">
          Próxima Apertura
        </h2>

        <p className="text-gray-300 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
          Algo único se está gestando en la oscuridad.
          <br />
          Prepárate para redescubrir la noche.
        </p>
        
        
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10 text-gold-600/50">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;