import { useEffect, useState } from 'react';
import logo from "../assets/twelogo.png";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 300);
          setTimeout(() => setHidden(true), 1200);
          return 100;
        }
        return p + Math.random() * 15 + 5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] bg-velvet flex flex-col items-center justify-center transition-opacity duration-[800ms] ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Logo */}
      <div className="mb-10">
        <img
          src={logo}
          alt="The Wedding Eve"
          className="h-30 -mb-12 md:h-38 md:-mb-12 w-auto object-contain brightness-0 invert opacity-80 mx-auto"
        />
      </div>

      {/* Progress bar */}
      <div className="w-48 h-[1px] bg-ivory/10 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gold/60 transition-all duration-200 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <p className="mt-4 text-ivory/20 font-sans text-[9px] tracking-[0.4em] uppercase">
        Crafting your experience
      </p>
    </div>
  );
}
