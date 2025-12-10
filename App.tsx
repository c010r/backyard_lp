import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden selection:bg-gold-600 selection:text-black">
      <Navbar />
      <Hero />
      {/* Countdown and reservation temporarily hidden */}
      <Footer />
    </div>
  );
};

export default App;