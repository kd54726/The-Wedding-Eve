import { useInView } from '../hooks/useInView';
import logo from "../assets/twelogo.png";

export default function FounderSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="founder" ref={ref} className="relative bg-velvet-light py-24 md:py-36 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-royal/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Image side */}
          <div className={`relative transition-all duration-1000 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0">
              {/* Background frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border border-gold/15" />

               {/* Image placeholder with gradient */}
              <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-royal/30 via-velvet to-espresso-light flex items-center justify-center">
                <div className="text-center p-8">
                  <img
                    src={logo}
                    alt="The Wedding Eve"
                    className="h-32 -mb-2 w-auto object-contain brightness-0 invert opacity-40 mx-auto"
                  />
                  <p className="text-ivory/30 font-sans text-[10px] tracking-[0.3em] uppercase">
                    The Visionary Behind The Eve
                  </p>
                </div>

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-velvet/60 via-transparent to-transparent" />
              </div>

              {/* Accent */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold/20" />
            </div>
          </div>

          {/* Content side */}
          <div className={`transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <span className="text-gold/60 font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
              Our Philosophy
            </span>
            <h2 className="font-serif text-ivory text-3xl md:text-4xl lg:text-5xl font-light tracking-wide leading-tight">
              Born from a Belief That Weddings Deserve{' '}
              <span className="gold-gradient-text italic">More</span>
            </h2>

            <div className="w-12 h-[1px] bg-gold/30 mt-8 mb-8" />

            <div className="space-y-6">
              <p className="text-ivory/40 font-sans text-sm md:text-base leading-relaxed tracking-wide">
                The Wedding Eve was born from a simple yet profound conviction: that the most important celebration of your life deserves nothing less than extraordinary.
              </p>
              <p className="text-ivory/40 font-sans text-sm md:text-base leading-relaxed tracking-wide">
                What began as one woman's passion for creating meaningful celebrations has grown into India's most sought-after luxury wedding planning house - trusted by discerning families across the globe to craft celebrations that honor heritage while embracing the contemporary.
              </p>
              <p className="text-ivory/40 font-sans text-sm md:text-base leading-relaxed tracking-wide">
                Our approach is deeply personal. We believe that behind every wedding is a love story that deserves to be told with sensitivity, creativity, and an unwavering commitment to perfection. We don't follow trends - we create experiences that are timeless.
              </p>

              <blockquote className="border-l-2 border-gold/30 pl-6 py-2 mt-8">
                <p className="font-serif text-gold/70 text-lg md:text-xl italic leading-relaxed tracking-wide">
                  "A wedding is not an event to be managed. It is a feeling to be crafted - a moment where two families become one story, and that story deserves to be told beautifully."
                </p>
                <cite className="block mt-4 text-ivory/30 font-sans text-[11px] tracking-[0.2em] uppercase not-italic">
                  — Founder, The Wedding Eve
                </cite>
              </blockquote>
            </div>

            <div className="mt-12">
              <a
                href="#consultation"
                className="inline-flex items-center gap-3 px-8 py-4 border border-gold/30 text-gold text-[12px] tracking-[0.2em] uppercase font-sans hover:bg-gold hover:text-velvet transition-all duration-500"
              >
                Begin Your Journey With Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
