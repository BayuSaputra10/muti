import { useEffect, useRef, useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PhotoSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 px-4 relative"
    >
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-4xl opacity-20" style={{ animation: 'float 5s ease-in-out infinite' }}>🌸</div>
      <div className="absolute top-20 right-16 text-3xl opacity-20" style={{ animation: 'float 4s ease-in-out infinite', animationDelay: '1s' }}>🦋</div>
      <div className="absolute bottom-20 left-20 text-3xl opacity-20" style={{ animation: 'float 4.5s ease-in-out infinite', animationDelay: '0.5s' }}>🌺</div>
      
      <div 
        className={`max-w-md mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <div className="photo-frame group relative">
          {/* Decorative frame */}
          <div className="absolute -top-6 -left-6 w-12 h-12 border-t-4 border-l-4 border-[#FF69B4] rounded-tl-2xl" />
          <div className="absolute -top-6 -right-6 w-12 h-12 border-t-4 border-r-4 border-[#FFB3D9] rounded-tr-2xl" />
          <div className="absolute -bottom-6 -left-6 w-12 h-12 border-b-4 border-l-4 border-[#FFB3D9] rounded-bl-2xl" />
          <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-4 border-r-4 border-[#FF69B4] rounded-br-2xl" />
          
          {/* Ribbon decoration */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
            <div className="bg-[#FF69B4] text-white px-6 py-2 rounded-full shadow-lg" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              <span className="text-sm font-bold">Birthday Girl 🎂</span>
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.03] border-4 border-white">
            <ImageWithFallback
              src="/src/assets/mutiw.jpeg"
              alt="Mutiara Assyfa"
              className="w-full aspect-[3/4] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#FF69B4]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Hearts floating on hover */}
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="text-2xl" style={{ animation: 'float 2s ease-in-out infinite' }}>💖</div>
            </div>
            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="text-2xl" style={{ animation: 'float 2s ease-in-out infinite', animationDelay: '0.5s' }}>💕</div>
            </div>
          </div>
          
          <div className="mt-8 text-center bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-[#FFB3D9]">
            <p 
              className="text-[#FF1493] text-base font-semibold italic mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Celebrating life's beautiful moments 🌟
            </p>
            <div className="flex justify-center gap-2 mt-3">
              <span className="text-xl">✨</span>
              <span className="text-xl">💖</span>
              <span className="text-xl">✨</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
