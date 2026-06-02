import { useInView } from '../hooks/useInView';
import { Crown, Gem, Eye, Globe, Shield, Feather } from 'lucide-react';

const reasons = [
  {
    icon: Crown,
    title: 'White-Glove Luxury Service',
    description: 'A dedicated team of specialists assigned exclusively to your celebration - from personal concierge to on-ground coordinators - ensuring every moment is effortlessly perfect.',
  },
  {
    icon: Gem,
    title: 'Bespoke Artistry',
    description: 'No templates. No repetition. Every element - from the invitation suite to the farewell brunch - is custom-designed to reflect your unique love story and cultural heritage.',
  },
  {
    icon: Eye,
    title: 'Obsessive Attention to Detail',
    description: 'The fragrance of the florals, the weight of the stationery, the play of light at golden hour. We curate details that guests feel but can\'t quite name - that\'s where the magic lives.',
  },
  {
    icon: Globe,
    title: 'Destination Mastery',
    description: 'From palace hotels in Rajasthan to private villas in Tuscany - our established relationships with the world\'s most exclusive venues ensure seamless access and preferential experiences.',
  },
  {
    icon: Shield,
    title: 'Seamless Execution',
    description: 'Behind every effortless celebration is our operations engine - managing 200+ vendors, complex logistics, and real-time problem-solving with calm precision you\'ll never see.'
  },
  {
    icon: Feather,
    title: 'Emotional Storytelling',
    description: 'We don\'t just plan events; we create emotional arcs. Every transition, every reveal, every moment is choreographed to move hearts and create memories that transcend generations.',
  },
];

export default function WhyChooseSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section ref={ref} className="relative bg-beige-soft py-24 md:py-36 overflow-hidden" id="WhyChooseUs">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            The Difference
          </span>
          <h2 className="font-serif text-royal text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Why Couples Choose
          </h2>
          <h2 className="font-serif text-gold text-4xl md:text-5xl lg:text-6xl font-light tracking-wide italic mt-2">
            The Wedding Eve
          </h2>
          <p className="mt-6 text-espresso/40 font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed tracking-wide">
            Beyond planning. Beyond coordination. We deliver an experience that transforms your vision into an extraordinary celebration.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`group p-8 md:p-10 bg-ivory/60 border border-gold/10 hover:border-gold/30 transition-all duration-700 hover:shadow-[0_20px_60px_rgba(75,29,90,0.06)] ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-full border border-gold/20 flex items-center justify-center mb-6 group-hover:border-gold/50 transition-colors duration-500">
                  <Icon size={20} className="text-gold/60 group-hover:text-gold transition-colors duration-500" />
                </div>
                <h3 className="font-serif text-royal text-xl md:text-2xl font-light tracking-wide mb-4">
                  {reason.title}
                </h3>
                <p className="text-espresso/40 font-sans text-sm leading-relaxed tracking-wide">
                  {reason.description}
                </p>
                <div className="w-0 h-[1px] bg-gold/40 mt-6 group-hover:w-12 transition-all duration-700" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
