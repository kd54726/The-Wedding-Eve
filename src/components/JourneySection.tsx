import { useInView } from '../hooks/useInView';
import { Compass, Palette, CalendarCheck, Sparkles, Heart } from 'lucide-react';

const steps = [
  {
    icon: Compass,
    phase: '01',
    title: 'Discovery',
    subtitle: 'Understanding Your Vision',
    description:
      'An intimate conversation where we learn about your love story, cultural traditions, aesthetic dreams, and the emotions you want to evoke. Every extraordinary celebration begins with deep understanding.',
  },
  {
    icon: Palette,
    phase: '02',
    title: 'Design',
    subtitle: 'Crafting the Narrative',
    description:
      'Our creative team transforms your vision into an immersive design concept - from bespoke décor palettes to curated sensory experiences. Every detail is a brushstroke in your love story.',
  },
  {
    icon: CalendarCheck,
    phase: '03',
    title: 'Planning',
    subtitle: 'Orchestrating Perfection',
    description:
      'Meticulous coordination of 200+ moving pieces - venues, artisans, cuisines, entertainment - handled with military precision and graceful ease. You simply enjoy the anticipation.',
  },
  {
    icon: Sparkles,
    phase: '04',
    title: 'Execution',
    subtitle: 'Seamless Magic',
    description:
      'On-ground teams across destinations ensure flawless execution. From logistics to last-minute miracles, we handle everything so you can be fully present in every moment.',
  },
  {
    icon: Heart,
    phase: '05',
    title: 'Celebration',
    subtitle: 'Your Forever Begins',
    description:
      'The culmination of months of artistry - a celebration so extraordinary it becomes a cherished family legacy. Not an event planned, but a memory etched in eternity.',
  },
];

export default function JourneySection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="journey" ref={ref} className="relative bg-velvet py-24 md:py-36 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-royal/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className={`text-center mb-20 md:mb-28 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold/60 font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            The Experience
          </span>
          <h2 className="font-serif text-ivory text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Your Signature{' '}
            <span className="gold-gradient-text italic">Journey</span>
          </h2>
          <p className="mt-6 text-ivory/40 font-sans text-sm md:text-base max-w-xl mx-auto leading-relaxed tracking-wide">
            From the first spark of inspiration to the final toast - every step is a curated experience of effortless luxury.
          </p>
          <div className="w-16 h-[1px] bg-gold/30 mx-auto mt-8" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold/10 via-gold/30 to-gold/10 md:-translate-x-[0.5px]" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLeft = i % 2 === 0;

            return (
              <div
                key={step.phase}
                className={`relative flex items-start mb-16 md:mb-24 last:mb-0 transition-all duration-1000 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + i * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border border-gold/50 bg-velvet z-10 mt-2">
                  <div className="absolute inset-1 rounded-full bg-gold/30" />
                </div>

                {/* Content card */}
                <div
                  className={`ml-16 md:ml-0 md:w-[45%] ${
                    isLeft ? 'md:mr-auto md:pr-12 md:text-right' : 'md:ml-auto md:pl-12 md:text-left'
                  }`}
                >
                  <div className={`flex items-center gap-4 mb-4 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center">
                      <Icon size={18} className="text-gold/60" />
                    </div>
                    <div>
                      <span className="text-gold/40 font-sans text-[10px] tracking-[0.3em] uppercase block">
                        Phase {step.phase}
                      </span>
                      <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gold/50 font-serif text-sm italic mb-3 tracking-wide">
                    {step.subtitle}
                  </p>
                  <p className="text-ivory/35 font-sans text-sm leading-relaxed tracking-wide">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
