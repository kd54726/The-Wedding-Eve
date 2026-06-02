import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import logo from "../assets/twelogo.png";

const HERO_IMAGE =
  'https://images.pexels.com/photos/35635702/pexels-photo-35635702.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=900';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 200);
    return () => clearTimeout(t);
  }, []);

  const navLinks = [
    { label: 'Why Us', href: '#WhyChooseUs' },
    { label: 'Experience', href: '#journey' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Stories', href: '#testimonials' },
    { label: 'About', href: '#founder' },
  ];

  return (
    <section className="relative min-h-screen w-full bg-velvet overflow-hidden">
      {/* ── Thin gold border inset ── */}
      <div className="absolute inset-4 md:inset-6 lg:inset-8 border border-gold/15 pointer-events-none z-20" />

      {/* ── Background decorative elements ── */}
      {/* Oversized circle outline — centered on composition */}
      <div
        className="absolute pointer-events-none z-0"
        style={{
          width: '850px',
          height: '850px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          border: '1px solid rgba(200,164,106,0.06)',
          borderRadius: '50%',
        }}
      />
      <div
        className="absolute pointer-events-none z-0"
        style={{
          width: '600px',
          height: '600px',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          border: '1px solid rgba(200,164,106,0.04)',
          borderRadius: '50%',
        }}
      />

      {/* Radial ambient glow */}
      <div className="absolute inset-0 z-0" style={{
        background: 'radial-gradient(ellipse at 40% 50%, rgba(75,29,90,0.35) 0%, transparent 55%), radial-gradient(ellipse at 65% 45%, rgba(200,164,106,0.05) 0%, transparent 50%)',
      }} />

      {/* Thin decorative lines */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gold/[0.03] z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gold/[0.03] z-0" />

      {/* ═══════════════ HERO NAVIGATION ═══════════════ */}
      <header className="relative z-30 px-8 md:px-12 lg:px-16 pt-8 md:pt-10">
        <div className="relative flex items-center justify-center min-h-[40px] lg:min-h-[44px]">
          {/* Logo — absolute left */}
          <a
            href="#"
            className={`absolute left-0 top-1/2 -translate-y-1/2 flex items-center group transition-all duration-[1200ms] delay-100 ${
              loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
          >
            <img
              src={logo}
              alt="The Wedding Eve"
              className="h-20 md:h-32 md:mt-6 w-auto object-contain brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity duration-700"
            />
          </a>

          {/* Centered navigation — desktop */}
          <nav
            className={`hidden lg:flex items-center gap-10 xl:gap-14 transition-all duration-[1200ms] delay-200 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-ivory/45 hover:text-gold text-[10px] tracking-[0.25em] uppercase font-sans transition-colors duration-600 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-gold/50 transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA — absolute right */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-4">
            <a
              href="#consultation"
              className={`hidden lg:inline-flex items-center px-7 py-2.5 border border-gold/30 text-gold/70 text-[9px] tracking-[0.25em] uppercase font-sans hover:bg-gold/10 hover:border-gold/50 hover:text-gold transition-all duration-600 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
              }`}
              style={{ transitionDuration: '1200ms', transitionDelay: '300ms' }}
            >
              Book Consultation
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden text-ivory/60 hover:text-gold transition-all duration-[1200ms] delay-200 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown nav */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-700 ${
            mobileMenuOpen ? 'max-h-80 opacity-100 mt-8' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="flex flex-col items-center gap-5 pb-8 border-b border-gold/10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-ivory/50 hover:text-gold font-sans text-[11px] tracking-[0.2em] uppercase transition-colors duration-500"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 px-8 py-3 border border-gold/30 text-gold/70 text-[10px] tracking-[0.2em] uppercase font-sans hover:bg-gold/10 transition-all duration-500"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </header>

      {/* ═══════════════ HERO CONTENT ═══════════════ */}
      <div className="relative z-10 px-6 md:px-10 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-14 xl:gap-16 mt-8 md:mt-10 lg:mt-2 xl:mt-0 min-h-[calc(100vh-160px)] lg:min-h-[calc(100vh-130px)]">
          {/* ── LEFT: Portrait Image ── */}
          <div
            className={`relative w-full max-w-sm md:max-w-md lg:max-w-none lg:w-[48%] flex-shrink-0 transition-all duration-[1600ms] delay-400 ${
              loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative mx-auto" style={{ maxWidth: '460px' }}>
              {/* Image container — arch top, sharp bottom */}
              <div
                className="relative overflow-hidden shadow-2xl shadow-black/40"
                style={{
                  borderRadius: '240px 240px 0 0',
                  aspectRatio: '3 / 4.4',
                }}
              >
                <img
                  src={HERO_IMAGE}
                  alt="Luxury wedding celebration"
                  className="w-full h-full object-cover object-top scale-[1.02] hover:scale-105 transition-transform duration-[2000ms] ease-out"
                />

                {/* Cinematic vignette */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, transparent 50%, rgba(26,14,32,0.45) 100%)',
                  }}
                />
                {/* Bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-velvet/60 via-velvet/20 to-transparent pointer-events-none" />
              </div>

              {/* Floating luxury card — overlapping bottom-right */}
              <div
                className={`absolute -bottom-4 -right-2 md:-bottom-5 md:-right-6 z-20 transition-all duration-[1600ms] delay-[900ms] ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <div className="bg-velvet/80 backdrop-blur-xl border border-gold/20 px-6 py-5 md:px-8 md:py-6 shadow-xl shadow-black/20">
                  <p className="text-gold/60 font-sans text-[8px] md:text-[9px] tracking-[0.35em] uppercase mb-1.5">
                    Curated With Love
                  </p>
                  <p className="text-ivory/70 font-serif text-sm md:text-base tracking-wide italic">
                    500+ Celebrations
                  </p>
                  <p className="text-ivory/30 font-sans text-[8px] tracking-[0.2em] uppercase mt-1">
                    Across 30+ Destinations
                  </p>
                </div>
              </div>

              {/* Subtle glow behind image */}
              <div
                className="absolute -inset-8 -z-10 rounded-full blur-[80px] opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(107,58,125,0.5), transparent 70%)' }}
              />
            </div>
          </div>

          {/* ── RIGHT: Text Content ── */}
          <div className="w-full lg:w-[46%] flex-shrink-0 text-center lg:text-left">
            {/* Eyebrow */}
            <div
              className={`flex items-center gap-3 justify-center lg:justify-start mb-6 md:mb-7 transition-all duration-[1400ms] delay-500 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="w-8 h-[1px] bg-gold/30 hidden lg:block" />
              <span className="text-gold/50 font-sans text-[9px] md:text-[10px] tracking-[0.4em] uppercase">
                India's Premier Luxury Wedding Planners
              </span>
              <div className="w-8 h-[1px] bg-gold/30 hidden lg:block" />
            </div>

            {/* Headline */}
            <h1
              className={`transition-all duration-[1600ms] delay-600 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="block font-serif text-ivory/90 text-5xl sm:text-6xl md:text-7xl lg:text-[3.5rem] xl:text-7xl 2xl:text-8xl font-light leading-[1.1] tracking-[0.01em]">
                Your Forever,
              </span>
              <span className="block font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[3.5rem] xl:text-7xl 2xl:text-8xl font-light leading-[1.1] tracking-[0.01em] mt-1">
                <span className="gold-gradient-text italic">Artfully Curated.</span>
              </span>
            </h1>

            {/* Subtext */}
            <p
              className={`mt-6 md:mt-8 text-beige/50 font-sans text-sm md:text-[15px] max-w-md mx-auto lg:mx-0 leading-[1.85] tracking-[0.02em] font-light transition-all duration-[1600ms] delay-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Where heritage meets haute couture. We craft extraordinary 
              wedding celebrations that become timeless family legacies 
              across the world's most breathtaking destinations.
            </p>

            {/* CTA area */}
            <div
              className={`mt-8 md:mt-10 transition-all duration-[1600ms] delay-[850ms] ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <a
                href="#consultation"
                className="group relative inline-flex items-center justify-center px-10 md:px-14 py-4 md:py-[18px] bg-gold/90 text-royal overflow-hidden transition-all duration-700 hover:shadow-[0_0_50px_rgba(200,164,106,0.2)]"
              >
                <span className="relative z-10 font-sans text-[10px] md:text-[11px] tracking-[0.3em] uppercase font-medium">
                  Book Your Consultation
                </span>
                <div className="absolute inset-0 bg-gold transition-transform duration-700 origin-left scale-x-0 group-hover:scale-x-100" />
              </a>

              {/* Divider + availability */}
              <div className="flex items-center gap-4 mt-7 justify-center lg:justify-start">
                <div className="w-10 h-[1px] bg-gold/15 hidden lg:block" />
                <span className="text-ivory/20 font-sans text-[8px] md:text-[9px] tracking-[0.3em] uppercase">
                  Limited Availability 2025–26
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator — desktop only ── */}
      <div
        className={`hidden lg:flex absolute bottom-14 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2.5 transition-all duration-[1600ms] delay-[1100ms] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="text-ivory/30 text-[8px] tracking-[0.45em] uppercase font-sans">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold/60 via-gold/25 to-transparent animate-scrollDown shadow-[0_0_12px_rgba(200,164,106,0.18)]" />
      </div>
    </section>
  );
}
