import { useState, useEffect } from 'react';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { Hero } from './components/Hero';
import { PhotoSection } from './components/PhotoSection';
import { EventDetails } from './components/EventDetails';
import { MapSection } from './components/MapSection';
import { WishesForm } from './components/WishesForm';
import { Balloons } from './components/Balloons';
import { MusicPlayer } from './components/MusicPlayer';
import { Toaster } from 'sonner';

export default function App() {
  const [showInvitation, setShowInvitation] = useState(false);

  useEffect(() => {
    // Smooth scroll to top when invitation opens
    if (showInvitation) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [showInvitation]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE5F0] via-[#FFF0F7] to-[#FFEEF8]">
      <Toaster position="top-center" />
      {showInvitation && <Balloons />}
      {showInvitation && <MusicPlayer autoPlay={true} />}
      {!showInvitation ? (
        <EnvelopeOpening onOpen={() => setShowInvitation(true)} />
      ) : (
        <main className="invitation-content relative">
          <Hero />
          <PhotoSection />
          <EventDetails />
          <MapSection />
          <WishesForm />
          
          {/* Footer */}
          <footer className="py-12 text-center relative">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-[#FFB3D9]" />
              <span className="text-2xl">💖</span>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-[#FFB3D9]" />
            </div>
            <p 
              className="text-[#FF1493] text-base font-semibold"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              With love, Mutiara Assyfa
            </p>
            <p 
              className="text-[#FF69B4] text-sm mt-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Sweet Seventeen • 2026 🎀
            </p>
          </footer>
        </main>
      )}
    </div>
  );
}