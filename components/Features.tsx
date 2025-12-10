import React from 'react';
import { Wine, Music, Flame } from 'lucide-react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon }) => (
  <div className="bg-black/40 border border-rouge-900 p-8 flex flex-col items-center text-center hover:border-gold-600 transition-colors duration-300 group">
    <div className="mb-6 p-4 rounded-full bg-rouge-950/50 text-gold-400 group-hover:text-gold-300 group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="font-serif text-xl font-bold text-white mb-3 tracking-wide">{title}</h3>
    <p className="text-gray-400 font-sans text-sm leading-relaxed">{description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="concept" className="py-20 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-gold-500 font-bold uppercase tracking-widest text-xs">Nuestra Esencia</span>
          <h2 className="mt-2 text-3xl md:text-5xl font-serif text-white">¿Por qué Backyard?</h2>
          <div className="w-24 h-1 bg-gold-600 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Wine size={32} />}
            title="Mixología Premium"
            description="Una carta de cócteles diseñada por mixólogos galardonados, fusionando clásicos con ingredientes exóticos locales."
          />
          <FeatureCard
            icon={<Music size={32} />}
            title="Live Sessions"
            description="Jazz los jueves, Rock los viernes, DJ sets los sábados. La acústica perfecta para noches inolvidables."
          />
          <FeatureCard
            icon={<Flame size={32} />}
            title="Ambiente Íntimo"
            description="Iluminación tenue, terciopelo rojo y detalles dorados. El lugar perfecto para desaparecer del mundo."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;