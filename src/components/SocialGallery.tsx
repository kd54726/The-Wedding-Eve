import { useInView } from '../hooks/useInView';

function InstagramIcon({ size = 24, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const galleryImages = [
  'https://images.pexels.com/photos/27635468/pexels-photo-27635468.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/24334945/pexels-photo-24334945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/32679917/pexels-photo-32679917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/27635496/pexels-photo-27635496.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/33183837/pexels-photo-33183837.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/27025481/pexels-photo-27025481.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/30184621/pexels-photo-30184621.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
  'https://images.pexels.com/photos/36943227/pexels-photo-36943227.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
];

export default function SocialGallery() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="relative bg-ivory-warm py-24 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-14 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <InstagramIcon size={18} className="text-gold/60" />
            <span className="text-gold font-sans text-[11px] tracking-[0.4em] uppercase">
              @theweddingeve
            </span>
          </div>
          <h2 className="font-serif text-royal text-3xl md:text-4xl font-light tracking-wide">
            Moments of{' '}
            <span className="italic text-gold">Magic</span>
          </h2>
          <p className="mt-4 text-espresso/35 font-sans text-sm max-w-md mx-auto tracking-wide">
            Follow our journey of creating unforgettable celebrations around the world.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`group relative aspect-square overflow-hidden cursor-pointer transition-all duration-1000 ${
                isInView ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <img
                src={img}
                alt="Wedding moment"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-royal/0 group-hover:bg-royal/50 transition-all duration-500 flex items-center justify-center">
                <InstagramIcon
                  size={24}
                  className="text-ivory opacity-0 group-hover:opacity-80 transition-all duration-500 transform scale-50 group-hover:scale-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
