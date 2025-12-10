import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    "https://picsum.photos/600/800?grayscale",
    "https://picsum.photos/600/400?grayscale",
    "https://picsum.photos/600/600?grayscale",
    "https://picsum.photos/800/600?grayscale",
  ];

  return (
    <section className="bg-black py-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 md:gap-2">
        {images.map((src, idx) => (
          <div key={idx} className={`relative overflow-hidden group h-64 md:h-80 ${idx === 0 ? 'col-span-2 row-span-2 h-auto' : ''}`}>
            <img 
              src={src} 
              alt={`Gallery ${idx}`} 
              className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 filter sepia-[0.3] hover:sepia-0"
            />
            <div className="absolute inset-0 bg-gold-900/20 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;