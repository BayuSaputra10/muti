import { useEffect, useRef, useState } from 'react';
import { Heart, Send, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export function WishesForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !message.trim()) {
      toast.error('Please fill in all fields! 💕', {
        style: {
          background: 'linear-gradient(135deg, #FFE5F0 0%, #FFF0F7 100%)',
          color: '#FF1493',
          border: '2px solid #FFB3D9',
          fontFamily: "'Poppins', sans-serif",
        },
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Show success with confetti effect
    toast.success('Your wishes have been sent! 🎉💖', {
      style: {
        background: 'linear-gradient(135deg, #FFE5F0 0%, #FFF0F7 100%)',
        color: '#FF1493',
        border: '2px solid #FFB3D9',
        fontFamily: "'Fredoka', sans-serif",
        fontWeight: 'bold',
      },
      duration: 4000,
    });

    // Create pink confetti effect
    createConfetti();

    // Reset form
    setName('');
    setMessage('');
    setIsSubmitting(false);
  };

  const createConfetti = () => {
    const colors = ['#FF69B4', '#FFB3D9', '#FF1493', '#FFC0CB', '#FF8AC4'];
    const shapes = ['💖', '💕', '🎀', '✨', '🌸', '🦋'];
    const confettiCount = 40;

    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement('div');
      const isEmoji = Math.random() > 0.5;
      
      if (isEmoji) {
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.fontSize = '24px';
      } else {
        confetti.className = 'confetti-piece';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      }
      
      confetti.style.position = 'fixed';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-20px';
      confetti.style.zIndex = '9999';
      confetti.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
      confetti.style.animationDelay = Math.random() * 0.5 + 's';
      confetti.style.pointerEvents = 'none';
      
      document.body.appendChild(confetti);

      setTimeout(() => {
        confetti.remove();
      }, 5000);
    }
  };

  return (
    <>
      <section 
        ref={sectionRef}
        className="py-20 px-4 mb-20 relative"
      >
        {/* Decorative hearts */}
        <div className="absolute top-10 left-10 text-4xl opacity-20" style={{ animation: 'float 4s ease-in-out infinite' }}>💌</div>
        <div className="absolute bottom-10 right-10 text-4xl opacity-20" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '1s' }}>💝</div>
        
        <div className="max-w-2xl mx-auto">
          <div 
            className={`text-center mb-12 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-[#FFB3D9] to-[#FF69B4] shadow-2xl mb-6 relative">
              <Heart className="w-10 h-10 text-white" fill="white" strokeWidth={2} />
              <Sparkles className="w-5 h-5 text-white absolute -top-1 -right-1" style={{ animation: 'sparkle 2s ease-in-out infinite' }} />
            </div>
            <h2 
              className="text-4xl md:text-5xl text-[#FF1493] mb-4 font-bold"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Send Your Wishes! 💌
            </h2>
            <p 
              className="text-[#FF69B4] text-lg"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Share your love and warm wishes ✨💕
            </p>
          </div>

          <div 
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border-4 border-[#FFB3D9] relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 text-9xl opacity-5 pointer-events-none">💖</div>
              
              <div className="relative z-10">
                <div className="mb-6">
                  <label 
                    htmlFor="name"
                    className="block text-[#FF1493] mb-3 font-bold flex items-center gap-2"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    <span>✨ Your Name</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your lovely name..."
                    className="w-full px-5 py-4 bg-gradient-to-br from-[#FFE5F0] to-[#FFF0F7] border-2 border-[#FFB3D9] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#FF69B4]/30 transition-all text-[#FF1493] placeholder-[#FFB3D9] font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="mb-6">
                  <label 
                    htmlFor="message"
                    className="block text-[#FF1493] mb-3 font-bold flex items-center gap-2"
                    style={{ fontFamily: "'Fredoka', sans-serif" }}
                  >
                    <span>💕 Your Message</span>
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your sweet wishes here... 🌸"
                    rows={5}
                    className="w-full px-5 py-4 bg-gradient-to-br from-[#FFE5F0] to-[#FFF0F7] border-2 border-[#FFB3D9] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#FF69B4]/30 transition-all resize-none text-[#FF1493] placeholder-[#FFB3D9] font-medium"
                    style={{ fontFamily: "'Poppins', sans-serif" }}
                    disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-[#FF69B4] to-[#FF1493] text-white rounded-full transition-all duration-300 hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-xl font-bold text-lg group"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      Sending... 💌
                    </>
                  ) : (
                    <>
                      <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                      Send Wishes 🎀
                      <Sparkles className="w-5 h-5 group-hover:animate-spin" />
                    </>
                  )}
                </button>
              </div>
            </form>
            
            {/* Decorative elements */}
            <div className="flex justify-center gap-4 mt-8">
              <span className="text-3xl" style={{ animation: 'float 3s ease-in-out infinite' }}>💖</span>
              <span className="text-3xl" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '0.5s' }}>🎀</span>
              <span className="text-3xl" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '1s' }}>✨</span>
              <span className="text-3xl" style={{ animation: 'float 3s ease-in-out infinite', animationDelay: '1.5s' }}>💕</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes confettiFall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
