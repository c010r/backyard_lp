import React, { useState, useEffect } from 'react';

const TARGET_DATE = new Date('2026-01-17T23:00:00');

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Countdown to the fixed launch date (17/01/2026 - 23:00 hs local time)
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = TARGET_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-rouge-950 py-12 border-y border-gold-700/30">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center">
        {/*
        <h3 className="text-gold-400 font-sans uppercase tracking-[0.2em] mb-8 text-center">
          Grand Opening In
        </h3>
        */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-12 text-center">
          {[
            { label: 'Días', value: timeLeft.days },
            { label: 'Horas', value: timeLeft.hours },
            { label: 'Minutos', value: timeLeft.minutes },
            { label: 'Segundos', value: timeLeft.seconds },
          ].map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-4xl md:text-6xl font-serif font-bold text-white mb-2">
                {item.value < 10 ? `0${item.value}` : item.value}
              </span>
              <span className="text-gold-500/80 text-xs md:text-sm uppercase tracking-widest">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Countdown;