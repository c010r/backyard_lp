import React, { useState } from 'react';

const ReservationForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("¡Gracias! Has sido añadido a la lista exclusiva. Te avisaremos para la inauguración.");
    setFormData({ name: '', email: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="notify" className="py-24 bg-rouge-950 relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' 
      }}></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-black/80 border border-gold-600/30 p-8 md:p-16 backdrop-blur-sm shadow-[0_0_50px_rgba(153,27,27,0.3)]">
          <div className="text-center mb-10">
            {/* <span className="text-gold-500 text-xs font-bold tracking-[0.2em] uppercase">V.I.P. Access</span> */}
            <h2 className="text-3xl md:text-5xl font-serif text-white mt-3 mb-6">Lista de Espera</h2>
            <p className="text-gray-400 leading-relaxed">
              El aforo para la inauguración será limitado. <br/>
              Déjanos tus datos para recibir tu invitación exclusiva.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gold-600 mb-2">Nombre</label>
              <input
                type="text"
                name="name"
                id="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-rouge-900/10 border-b border-gray-700 focus:border-gold-500 text-white px-4 py-3 outline-none transition-colors placeholder-gray-600"
                placeholder="Ingresa tu nombre"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gold-600 mb-2">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-rouge-900/10 border-b border-gray-700 focus:border-gold-500 text-white px-4 py-3 outline-none transition-colors placeholder-gray-600"
                placeholder="Ingresa tu email"
              />
            </div>

            <div className="pt-8">
              <button
                type="submit"
                className="w-full bg-gold-600 hover:bg-gold-500 text-black font-bold font-sans uppercase tracking-[0.2em] py-4 transition-all duration-300 shadow-[0_0_20px_rgba(202,138,4,0.3)] hover:shadow-[0_0_30px_rgba(234,179,8,0.5)]"
              >
                Unirse a la Lista
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ReservationForm;