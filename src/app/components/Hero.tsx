import { useEffect, useState } from 'react';
import { Ribbon } from './Ribbon';

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Decorative ribbons */}
      <Ribbon position="top-left" color="#FF69B4" />
      <Ribbon position="top-right" color="#FFB3D9" />
      
      {/* Decorative stars */}
      <div className="absolute top-20 left-10 text-4xl opacity-30" style={{ animation: 'float 4s ease-in-out infinite' }}>⭐</div>
      <div className="absolute top-40 right-20 text-3xl opacity-30" style={{ animation: 'float 5s ease-in-out infinite', animationDelay: '1s' }}>✨</div>
      <div className="absolute bottom-40 left-20 text-3xl opacity-30" style={{ animation: 'float 4.5s ease-in-out infinite', animationDelay: '0.5s' }}>💫</div>
      
      <div 
        className={`text-center transition-all duration-1000 relative z-10 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="mb-6 text-5xl" style={{ animation: 'sparkle 3s ease-in-out infinite' }}>
          🎀
        </div>
        
        <p 
          className="text-[#FF69B4] text-sm tracking-[0.4em] mb-6 font-semibold"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          SWEET SEVENTEEN 🌸
        </p>
        
        <h1 
          className="text-6xl md:text-7xl lg:text-8xl text-[#FF1493] mb-6 font-bold"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Mutiara Assyfa
        </h1>
        
        <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg border-2 border-[#FFB3D9]">
          <p 
            className="text-[#FF69B4] text-base md:text-lg max-w-md mx-auto leading-relaxed"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            ✨ A simple celebration of turning seventeen ✨
          </p>
        </div>
        
        <div className="mt-12 flex justify-center gap-3">
          <span className="text-3xl" style={{ animation: 'float 2s ease-in-out infinite' }}>🎈</span>
          <span className="text-3xl" style={{ animation: 'float 2s ease-in-out infinite', animationDelay: '0.3s' }}>🎂</span>
          <span className="text-3xl" style={{ animation: 'float 2s ease-in-out infinite', animationDelay: '0.6s' }}>🎁</span>
        </div>
      </div>
    </section>
  );
}
