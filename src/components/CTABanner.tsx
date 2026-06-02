import { useInView } from '../hooks/useInView';

export default function CTABanner() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/33183837/pexels-photo-33183837.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1920"
          alt="Luxury wedding celebration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-velvet/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-royal/40 via-transparent to-royal/40" />
      </div>

      <div className={`relative max-w-4xl mx-auto px-6 lg:px-12 text-center transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-[1px] bg-gold/40" />
          <span className="text-gold/50 font-sans text-[10px] tracking-[0.4em] uppercase">
            Your Story Awaits
          </span>
          <div className="w-12 h-[1px] bg-gold/40" />
        </div>

        <h2 className="font-serif text-ivory text-3xl md:text-4xl lg:text-5xl font-light tracking-wide leading-tight">
          Every Love Story Deserves a{' '}
          <span className="gold-gradient-text italic">Celebration</span>
          <br className="hidden md:block" />
          {' '}as Extraordinary as the Love Itself
        </h2>

        <p className="mt-6 text-ivory/35 font-sans text-sm md:text-base max-w-lg mx-auto leading-relaxed tracking-wide">
          Let us transform your vision into an unforgettable celebration that will be treasured for generations.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#consultation"
            className="px-10 py-4 bg-gold text-velvet text-[12px] tracking-[0.25em] uppercase font-sans font-medium hover:shadow-[0_0_40px_rgba(200,164,106,0.3)] transition-all duration-500"
          >
            Begin Your Consultation
          </a>
          <a
            href="tel:+919876543210"
            className="px-8 py-4 border border-ivory/20 text-ivory/60 text-[12px] tracking-[0.2em] uppercase font-sans hover:border-gold/40 hover:text-gold transition-all duration-500"
          >
            Call +91 98765 43210
          </a>
        </div>
      </div>
    </section>
  );
}
