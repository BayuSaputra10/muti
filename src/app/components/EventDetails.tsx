import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';

export function EventDetails() {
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

  const details = [
    {
      icon: Calendar,
      label: 'Tanggal',
      value: 'Sabtu, 7 Maret, 2026',
      emoji: '📅',
    },
    {
      icon: Clock,
      label: 'Waktu',
      value: '16:00 WIB - Selesai',
      emoji: '⏰',
    },
    {
      icon: MapPin,
      label: 'Tempat',
      value: 'Rumah Mutiara, Sinar Harapan, Lampung',
      emoji: '📍',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-20 px-4 relative"
    >
      {/* Decorative confetti */}
      <div className="absolute top-10 left-1/4 text-3xl opacity-20" style={{ animation: 'float 3s ease-in-out infinite' }}>🎊</div>
      <div className="absolute top-32 right-1/4 text-3xl opacity-20" style={{ animation: 'float 4s ease-in-out infinite', animationDelay: '1s' }}>🎉</div>
      
      <div className="max-w-4xl mx-auto">
        <div 
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="mb-4 text-5xl" style={{ animation: 'sparkle 2s ease-in-out infinite' }}>
            🎪
          </div>
          <h2 
            className="text-4xl md:text-5xl text-[#FF1493] mb-4 font-bold"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            Ikut Rayakan Acara 🎉
          </h2>
          <p 
            className="text-[#FF69B4] text-lg"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Kehadiranmu akan sangat berarti 💕
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <div
                key={index}
                className={`text-center transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-[#FFB3D9] relative overflow-hidden group">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 text-6xl opacity-5 group-hover:opacity-10 transition-opacity">
                    {detail.emoji}
                  </div>
                  
                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#FFE5F0] to-[#FFB3D9] mb-4 shadow-lg">
                      <Icon className="w-9 h-9 text-[#FF1493]" strokeWidth={2} />
                    </div>
                    <h3 
                      className="text-[#FF1493] text-xl mb-3 font-bold"
                      style={{ fontFamily: "'Fredoka', sans-serif" }}
                    >
                      {detail.label} {detail.emoji}
                    </h3>
                    <p 
                      className="text-[#FF69B4] text-sm font-medium"
                      style={{ fontFamily: "'Poppins', sans-serif" }}
                    >
                      {detail.value}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mt-16">
          <span className="text-2xl" style={{ animation: 'float 3s ease-in-out infinite' }}>🌸</span>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#FFB3D9] to-transparent" />
          <span className="text-2xl" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '0.5s' }}>🌸</span>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#FFB3D9] to-transparent" />
          <span className="text-2xl" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '1s' }}>🌸</span>
        </div>
      </div>
    </section>
  );
}
