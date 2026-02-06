import { useState } from 'react';

interface EnvelopeOpeningProps {
  onOpen: () => void;
}

export function EnvelopeOpening({ onOpen }: EnvelopeOpeningProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const handleClick = () => {
    if (isOpening) return;
    
    setIsOpening(true);
    setTimeout(() => {
      setIsFading(true);
      setTimeout(onOpen, 1000);
    }, 1800);
  };

  return (
    <div 
      className={`fixed inset-0 flex items-center justify-center bg-gradient-to-br from-[#FFE5F0] via-[#FFF0F7] to-[#FFEEF8] transition-opacity duration-1000 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Decorative hearts floating */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            💖
          </div>
        ))}
      </div>

      <div className="text-center relative z-10">
        <div 
          className={`cursor-pointer transition-transform duration-500 ${
            !isOpening ? 'hover:scale-105' : ''
          }`}
          onClick={handleClick}
        >
          {/* Envelope Container */}
          <div className="relative w-80 h-52 mx-auto perspective-1000">
            {/* Envelope Body */}
            <div className="relative w-full h-full">
              {/* Bottom part of envelope */}
              <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-br from-[#FFB3D9] to-[#FF8AC4] rounded-b-lg shadow-2xl border-4 border-white" />
              
              {/* Top part of envelope */}
              <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-br from-[#FFB3D9] to-[#FF8AC4] rounded-t-lg" />
              
              {/* Envelope Flap (Triangle) - This opens */}
              <div 
                className={`absolute top-0 left-0 right-0 h-40 transition-all duration-1500 ease-out ${
                  isOpening ? 'envelope-flap-open' : ''
                }`}
                style={{
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                }}
              >
                <svg 
                  className="w-full h-full" 
                  viewBox="0 0 320 160" 
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="flapGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#FF69B4', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#FF1493', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  <path 
                    d="M 0 0 L 160 130 L 320 0 Z" 
                    fill="url(#flapGradient)"
                    stroke="white"
                    strokeWidth="4"
                  />
                </svg>
                
                {/* Heart seal on flap */}
                <div className={`absolute top-24 left-1/2 -translate-x-1/2 text-4xl transition-all duration-1000 ${
                  isOpening ? 'opacity-0 scale-50' : 'opacity-100 scale-100'
                }`} 
                style={{ animation: isOpening ? 'none' : 'sparkle 2s ease-in-out infinite' }}>
                  💕
                </div>
              </div>
              
              {/* Decorative pattern on envelope */}
              <div className="absolute inset-0 pointer-events-none opacity-10">
                <div className="absolute inset-0 flex flex-wrap gap-3 p-6">
                  {[...Array(15)].map((_, i) => (
                    <div key={i} className="text-sm">✨</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {!isOpening && (
          <div className="mt-12 space-y-2 animate-pulse">
            <p 
              className="text-[#FF1493] text-lg font-bold"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Buka Amplop 💌
            </p>
            <p className="text-sm text-[#FF69B4] font-medium">✨ Magic awaits inside ✨</p>
          </div>
        )}
        
        {isOpening && (
          <div className="mt-12 space-y-2">
            <p 
              className="text-[#FF1493] text-xl font-bold animate-pulse"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Opening... 🎀✨
            </p>
          </div>
        )}
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .envelope-flap-open {
          transform: rotateX(-180deg);
        }
        
        .duration-1500 {
          transition-duration: 1500ms;
        }
      `}</style>
    </div>
  );
}
