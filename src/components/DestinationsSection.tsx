import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { ArrowRight } from 'lucide-react';

const destinations = [
  {
    name: 'Udaipur',
    country: 'Rajasthan, India',
    tagline: 'The City of Lakes',
    image: 'https://images.pexels.com/photos/33726144/pexels-photo-33726144.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Palatial grandeur on shimmering lakes',
  },
  {
    name: 'Jaipur',
    country: 'Rajasthan, India',
    tagline: 'The Pink City',
    image: 'https://images.pexels.com/photos/32679917/pexels-photo-32679917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Royal heritage and regal splendor',
  },
  {
    name: 'Goa',
    country: 'India',
    tagline: 'Coastal Paradise',
    image: 'https://images.pexels.com/photos/30184621/pexels-photo-30184621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Bohemian luxury on golden shores',
  },
  {
    name: 'Tuscany',
    country: 'Italy',
    tagline: 'Rolling Hills Romance',
    image: 'https://images.pexels.com/photos/27025481/pexels-photo-27025481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Vineyard elegance in the Italian countryside',
  },
  {
    name: 'Kerala',
    country: 'India',
    tagline: 'God\'s Own Country',
    image: 'https://images.pexels.com/photos/11450803/pexels-photo-11450803.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Tropical serenity and lush beauty',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    tagline: 'Island of the Gods',
    image: 'https://images.pexels.com/photos/36943262/pexels-photo-36943262.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Spiritual luxury amid tropical splendor',
  },
  {
    name: 'Dubai',
    country: 'UAE',
    tagline: 'Modern Opulence',
    image: 'https://images.pexels.com/photos/37380409/pexels-photo-37380409.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Contemporary grandeur in the desert',
  },
  {
    name: 'Maldives',
    country: 'South Asia',
    tagline: 'Paradise on Earth',
    image: 'https://images.pexels.com/photos/32167198/pexels-photo-32167198.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600',
    description: 'Intimate luxury over crystal waters',
  },

];

export default function DestinationsSection() {
  const { ref, isInView } = useInView(0.1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="destinations" ref={ref} className="relative bg-velvet py-24 md:py-36 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal/8 rounded-full blur-[250px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold/60 font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            Destination Expertise
          </span>
          <h2 className="font-serif text-ivory text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Where Dreams Find{' '}
            <span className="gold-gradient-text italic">Their Stage</span>
          </h2>
          <p className="mt-6 text-ivory/35 font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed tracking-wide">
            From the palaces of Rajasthan to the shores of the Mediterranean - we bring your celebration to the world's most extraordinary destinations.
          </p>
          <div className="w-16 h-[1px] bg-gold/30 mx-auto mt-8" />
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 md:gap-4">
          {destinations.map((dest, i) => (
            <div
              key={dest.name}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-1000 ${
                i === 0 ? 'col-span-2 md:col-span-1 row-span-2 aspect-auto min-h-[400px] md:min-h-0' : 'aspect-[3/4]'
              } ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${200 + i * 80}ms` }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-velvet/90 via-velvet/30 to-transparent transition-opacity duration-500" />

              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-royal/40 transition-opacity duration-700 ${hoveredIndex === i ? 'opacity-100' : 'opacity-0'}`} />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
                <div className={`transition-all duration-500 ${hoveredIndex === i ? '-translate-y-3' : 'translate-y-0'}`}>
                  <span className="text-gold/60 font-sans text-[9px] tracking-[0.3em] uppercase block mb-1">
                    {dest.country}
                  </span>
                  <h3 className="font-serif text-ivory text-xl md:text-2xl font-light tracking-wide">
                    {dest.name}
                  </h3>
                  <p className="text-ivory/40 font-serif text-xs italic mt-1 tracking-wide">
                    {dest.tagline}
                  </p>

                  {/* Hover content */}
                  <div className={`transition-all duration-700 overflow-hidden ${hoveredIndex === i ? 'max-h-20 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'}`}>
                    <p className="text-ivory/50 font-sans text-[11px] leading-relaxed tracking-wide mb-3">
                      {dest.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-gold/60 font-sans text-[9px] tracking-[0.2em] uppercase">
                        Explore
                      </span>
                      <ArrowRight size={10} className="text-gold/60" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Gold corner on hover */}
              <div className={`absolute top-3 right-3 w-6 h-6 border-t border-r border-gold/30 transition-all duration-500 ${hoveredIndex === i ? 'opacity-100' : 'opacity-0'}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
