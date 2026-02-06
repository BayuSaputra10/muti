import { useEffect, useRef, useState } from 'react';
import { Heart, Send, Sparkles, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../../lib/supabase';

type Wish = {
  id: string;
  name: string;
  message: string;
  created_at: string;
};

export function WishesForm() {
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  // animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // fetch wishes
  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    const { data, error } = await supabase
      .from('wishes')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setWishes(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase
      .from('wishes')
      .insert([{ name, message }]);

    if (error) {
      toast.error(error.message);
      setIsSubmitting(false);
      return;
    }

    toast.success('Your wishes have been sent!');
    createConfetti();

    setName('');
    setMessage('');
    setIsSubmitting(false);

    fetchWishes();
  };

  const deleteWish = async (id: string) => {
    const { error } = await supabase
      .from('wishes')
      .delete()
      .eq('id', id);

    if (error) {
      toast.error('Failed to delete wish');
      return;
    }

    setWishes(prev => prev.filter(w => w.id !== id));
    toast.success('Wish deleted');
  };

  const createConfetti = () => {
    for (let i = 0; i < 30; i++) {
      const el = document.createElement('div');
      el.textContent = '💖';
      el.style.position = 'fixed';
      el.style.left = Math.random() * 100 + '%';
      el.style.top = '-20px';
      el.style.fontSize = '24px';
      el.style.zIndex = '9999';
      el.style.animation = 'confettiFall 3s linear forwards';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    }
  };

  return (
    <>
      <section ref={sectionRef} className="py-20 px-4">
        <div className="max-w-2xl mx-auto">
          <div className={`text-center mb-12 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-400 mb-6">
              <Heart className="text-white" fill="white" />
            </div>
            <h2 className="text-4xl font-bold text-pink-600">Send Your Wishes 💌</h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-8 border-4 border-pink-200"
          >
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your name"
              className="w-full mb-4 p-4 rounded-xl border"
              disabled={isSubmitting}
            />

            <textarea
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Your message"
              rows={4}
              className="w-full mb-4 p-4 rounded-xl border"
              disabled={isSubmitting}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-pink-500 text-white py-4 rounded-full flex justify-center gap-2"
            >
              {isSubmitting ? 'Sending...' : 'Send Wishes'}
              <Send />
            </button>
          </form>

          {/* WISH LIST */}
          <div className="mt-12 space-y-4">
            {wishes.map(wish => (
              <div
                key={wish.id}
                className="bg-white p-4 rounded-xl border shadow flex justify-between items-start"
              >
                <div>
                  <p className="font-bold text-pink-600">{wish.name}</p>
                  <p className="text-pink-500">{wish.message}</p>
                </div>

                <button
                  onClick={() => deleteWish(wish.id)}
                  className="text-red-500 hover:text-red-700"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes confettiFall {
          to {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}
