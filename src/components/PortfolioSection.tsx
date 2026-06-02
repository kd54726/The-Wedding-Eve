import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { MapPin, Users, Heart } from 'lucide-react';

const weddings = [
  {
    title: 'A Royal Affair in Udaipur',
    couple: 'Ananya & Vikram',
    location: 'Taj Lake Palace, Udaipur',
    guests: '800 Guests',
    style: 'Royal Heritage Celebration',
    story: 'A three-day celebration where centuries of Rajasthani grandeur met contemporary luxury. The mehendi by the lake, the baraat through lantern-lit palace corridors, and a reception under a canopy of ten thousand roses.',
    image: 'https://images.pexels.com/photos/27635468/pexels-photo-27635468.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700',
    accent: 'from-royal/80 to-transparent',
  },
  {
    title: 'Tuscan Romance',
    couple: 'Priya & Alessandro',
    location: 'Villa Cimbrone, Tuscany',
    guests: '150 Guests',
    style: 'Indo-Italian Fusion',
    story: 'Where Mughal artistry embraced Italian renaissance. A cross-cultural love story celebrated with Indian ceremonies at sunrise over the Amalfi Coast and a candlelit Italian dinner amidst ancient olive groves.',
    image: 'https://images.pexels.com/photos/27025481/pexels-photo-27025481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700',
    accent: 'from-espresso/80 to-transparent',
  },
  {
    title: 'Bohemian Beachside Dream',
    couple: 'Meera & Arjun',
    location: 'Alila Diwa, South Goa',
    guests: '350 Guests',
    style: 'Bohemian Luxury',
    story: 'Barefoot elegance on golden sands. A sunset ceremony with Arabian Sea as the mandap backdrop, followed by a beach reception under handcrafted bamboo canopies adorned with cascading tropical florals.',
    image: 'https://images.pexels.com/photos/30184621/pexels-photo-30184621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700',
    accent: 'from-royal-dark/80 to-transparent',
  },
  {
    title: 'Regal Jaipur Splendor',
    couple: 'Ishita & Kabir',
    location: 'Samode Palace, Jaipur',
    guests: '600 Guests',
    style: 'Palatial Grand Celebration',
    story: 'A celebration worthy of maharajas. Every courtyard told a different chapter - from the intimate haldi in the sheesh mahal to the grand reception under a ceiling of crystal chandeliers and fresh jasmine garlands.',
    image: 'https://images.pexels.com/photos/32679917/pexels-photo-32679917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700',
    accent: 'from-velvet/80 to-transparent',
  },
];

export default function PortfolioSection() {
  const { ref, isInView } = useInView(0.1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" ref={ref} className="relative bg-ivory-warm py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            Our Celebrations
          </span>
          <h2 className="font-serif text-royal text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Stories Written in{' '}
            <span className="italic text-gold">Gold</span>
          </h2>
          <p className="mt-6 text-espresso/40 font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed tracking-wide">
            Each wedding is a unique masterpiece - a narrative of love, culture, and celebration that we are privileged to bring to life.
          </p>
          <div className="w-16 h-[1px] bg-gold/40 mx-auto mt-8" />
        </div>

        {/* Portfolio Grid — Editorial Layout */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {weddings.map((wedding, i) => (
            <div
              key={wedding.title}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-1000 ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              } ${i === 0 || i === 3 ? 'md:row-span-1' : ''}`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden">
                <img
                  src={wedding.image}
                  alt={wedding.title}
                  className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />

                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${wedding.accent} transition-opacity duration-700 ${hoveredIndex === i ? 'opacity-90' : 'opacity-60'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet/90 via-velvet/20 to-transparent" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
                  {/* Top badges */}
                  <div className={`absolute top-6 left-6 flex gap-3 transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'}`}>
                    <span className="px-3 py-1.5 glass-luxury text-ivory/70 text-[9px] tracking-[0.2em] uppercase font-sans">
                      {wedding.style}
                    </span>
                  </div>

                  {/* Bottom content */}
                  <div>
                    <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide mb-2">
                      {wedding.title}
                    </h3>
                    <p className="text-gold/70 font-serif text-sm italic mb-4 tracking-wide">
                      {wedding.couple}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={12} className="text-gold/50" />
                        <span className="text-ivory/50 font-sans text-[11px] tracking-wider">{wedding.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={12} className="text-gold/50" />
                        <span className="text-ivory/50 font-sans text-[11px] tracking-wider">{wedding.guests}</span>
                      </div>
                    </div>

                    <p className={`text-ivory/40 font-sans text-sm leading-relaxed tracking-wide transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 max-h-40 translate-y-0' : 'opacity-0 max-h-0 translate-y-4'} overflow-hidden`}>
                      {wedding.story}
                    </p>

                    <div className={`mt-5 flex items-center gap-2 transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                      <Heart size={12} className="text-gold/50" />
                      <span className="text-gold/60 font-sans text-[10px] tracking-[0.2em] uppercase">
                        View Full Story
                      </span>
                      <div className="w-8 h-[1px] bg-gold/30 ml-2" />
                    </div>
                  </div>
                </div>

                {/* Corner accents */}
                <div className={`absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/20 transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} />
                <div className={`absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/20 transition-all duration-700 ${hoveredIndex === i ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-3 px-10 py-4 border border-royal/20 text-royal text-[12px] tracking-[0.2em] uppercase font-sans hover:bg-royal hover:text-ivory hover:border-royal transition-all duration-500"
          >
            View All Celebrations
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
