import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  autoPlay?: boolean;
}

export function MusicPlayer({ autoPlay = false }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (autoPlay && audioRef.current && isMounted) {
      // Delay autoplay slightly to ensure user interaction
      const timer = setTimeout(() => {
        audioRef.current?.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay blocked, user needs to click
            setIsPlaying(false);
          });
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [autoPlay, isMounted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((error) => {
          console.log('Play failed:', error);
        });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        {/* Lagu Happy Birthday versi lucu/cute */}
        {/* User bisa ganti dengan URL lagu pilihan mereka */}
        <source src="/src/assets/Maroon 5 - Sugar (Official Music Video)-[AudioTrimmer.com].mp3" type="audio/mpeg" />
      </audio>

      {/* Floating Music Button */}
      <button
        onClick={togglePlay}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-gradient-to-br from-[#FF69B4] to-[#FF1493] rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50 group border-4 border-white"
        style={{ animation: isPlaying ? 'float 3s ease-in-out infinite' : 'none' }}
        aria-label="Toggle music"
      >
        {isPlaying ? (
          <div className="relative">
            <Volume2 className="w-7 h-7 text-white" strokeWidth={2.5} />
            {/* Music waves animation */}
            <div className="absolute -top-1 -right-1">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0s' }} />
                <div className="w-0.5 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="w-0.5 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          </div>
        ) : (
          <VolumeX className="w-7 h-7 text-white" strokeWidth={2.5} />
        )}
        
        {/* Sparkle effect */}
        {isPlaying && (
          <>
            <div className="absolute -top-2 -left-2 text-xl" style={{ animation: 'sparkle 2s ease-in-out infinite' }}>✨</div>
            <div className="absolute -bottom-2 -right-2 text-xl" style={{ animation: 'sparkle 2s ease-in-out infinite', animationDelay: '1s' }}>✨</div>
          </>
        )}
      </button>

      {/* Tooltip on first load */}
      {!isPlaying && (
        <div className="fixed bottom-28 right-8 z-50 bg-white px-4 py-2 rounded-full shadow-lg border-2 border-[#FFB3D9] animate-bounce pointer-events-none">
          <p className="text-[#FF1493] text-sm font-bold flex items-center gap-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            <Music className="w-4 h-4" />
            Play music! 🎵
          </p>
        </div>
      )}
    </>
  );
}
