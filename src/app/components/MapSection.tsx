import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

export function MapSection() {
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

const handleViewLocation = () => {
  window.open(
    'https://www.google.com/maps?q=-5.3463475,105.2617677',
    '_blank'
  );
};


  return (
    <section 
      ref={sectionRef}
      className="py-20 px-4 relative"
    >
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 text-4xl opacity-20" style={{ animation: 'float 4s ease-in-out infinite' }}>🗺️</div>
      
      <div className="max-w-4xl mx-auto">
        <div 
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-4 text-5xl" style={{ animation: 'sparkle 2s ease-in-out infinite' }}>
            📍
          </div>
          <h2 
            className="text-4xl md:text-5xl text-[#FF1493] mb-4 font-bold"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Find Us Here! 🎀
          </h2>
          <p 
            className="text-[#FF69B4] text-lg"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Kehadiranmu akan sangat berarti 💖
          </p>
        </div>

        <div 
          className={`transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl mb-8 border-4 border-white">
            <iframe
               src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d7944.9224470077315!2d105.2617677!3d-5.3463475!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1sid!2sid!4v1770370362534!5m2!1sid!2sid"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Event Location"
            />
          </div>

          <div className="text-center">
            <button
              onClick={handleViewLocation}
              className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white rounded-full transition-all duration-300 hover:shadow-2xl hover:scale-110 shadow-lg font-bold text-lg group"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              <MapPin className="w-6 h-6 group-hover:animate-bounce" strokeWidth={2.5} />
              View Location 🗺️
              <span className="group-hover:animate-pulse">✨</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
