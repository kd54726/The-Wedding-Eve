import { useState, useEffect } from 'react';

export default function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 lg:hidden transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}
    >
      <div className="bg-velvet/95 backdrop-blur-xl border-t border-gold/15 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-ivory/70 font-serif text-sm tracking-wide truncate">
            Begin Your Celebration
          </p>
          <p className="text-ivory/30 font-sans text-[9px] tracking-wider uppercase">
            Complimentary Consultation
          </p>
        </div>
        <a
          href="#consultation"
          className="flex-shrink-0 px-6 py-2.5 bg-gold text-velvet text-[10px] tracking-[0.2em] uppercase font-sans font-medium"
        >
          Book Now
        </a>
      </div>
    </div>
  );
}
