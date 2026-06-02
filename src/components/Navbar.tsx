import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { LOGO_URL } from '../constants';
import logo from "../assets/twelogo.png";


export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Why Us', href: '#WhyChooseUs' },
    { label: 'Experience', href: '#journey' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Stories', href: '#testimonials' },
    { label: 'About', href: '#founder' },
  ];

  return (
    <>
      {/* Scrolled sticky nav — only visible after scrolling past hero */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? 'bg-velvet/95 backdrop-blur-xl shadow-2xl shadow-black/20 py-3 opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-full pointer-events-none py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          <a href="#" className="flex items-center group">
            <img
              src={logo}
              alt="The Wedding Eve"
              className="h-18 md:h-14 w-auto object-contain brightness-0 invert opacity-95 group-hover:opacity-100 transition-opacity duration-500"
            />
          </a>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-ivory/60 hover:text-gold text-[10px] tracking-[0.2em] uppercase font-sans transition-colors duration-500 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold/60 transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#consultation"
              className="hidden lg:inline-flex items-center px-6 py-2.5 border border-gold/40 text-gold/90 text-[10px] tracking-[0.2em] uppercase font-sans hover:bg-gold hover:text-royal transition-all duration-500"
            >
              Book Consultation
            </a>
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-ivory/80 hover:text-gold transition-colors"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-700 ${
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-royal/98 backdrop-blur-2xl" />
        <div className="relative h-full flex flex-col items-center justify-center">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-6 right-6 text-ivory/60 hover:text-gold transition-colors"
          >
            <X size={28} />
          </button>

          <div className="flex flex-col items-center gap-8">
            <img
              src={logo}
              alt="The Wedding Eve"
              className="h-14 w-auto object-contain brightness-0 invert opacity-70 mb-4"
            />
            {navLinks.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-ivory/80 hover:text-gold font-serif text-2xl tracking-[0.15em] transition-colors duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {link.label}
              </a>
            ))}
            <div className="w-16 h-[1px] bg-gold/30 my-4" />
            <a
              href="#consultation"
              onClick={() => setMobileOpen(false)}
              className="px-10 py-4 border border-gold/50 text-gold text-[13px] tracking-[0.2em] uppercase font-sans hover:bg-gold hover:text-royal transition-all duration-500"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
