import React from 'react';
import { Instagram, Facebook, Twitter, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-rouge-900/30 py-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-2">
              <img
                src="/images/backyard dorado transp.png"
                alt="Backyard"
                className="h-10 object-contain"
              />
            </div>
            <p className="text-gray-500 text-xs tracking-widest uppercase">Coming Soon 2026</p>
          </div>

          {/* Socials */}
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors transform hover:scale-110"><Instagram size={24} /></a>
            <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors transform hover:scale-110"><Facebook size={24} /></a>
            <a href="#" className="text-gray-500 hover:text-gold-400 transition-colors transform hover:scale-110"><Twitter size={24} /></a>
          </div>

          {/* Location Minimal */}
          <div className="flex flex-col items-center md:items-end gap-2 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-gold-600" />
              <span>Solis de Mataojo, Lavalleja</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-900 text-center text-xs text-gray-700">
          <p>&copy; {new Date().getFullYear()} Backyard Pub. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;