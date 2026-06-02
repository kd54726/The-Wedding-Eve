import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "They didn't just plan our wedding - they understood our souls. Every moment felt like it was pulled from a dream we didn't know we had. Walking into the mandap and seeing my grandmother crying tears of joy at the details they had woven in from her stories - that's something no amount of money can buy. The Wedding Eve gave us that.",
    couple: 'Ananya & Vikram Mehta',
    wedding: 'Taj Lake Palace, Udaipur',
    detail: '800-guest celebration over 3 days',
  },
  {
    quote: "We had almost given up on having the cross-cultural wedding of our dreams. Our families are from different worlds - literally. The Wedding Eve made everyone feel seen, honored, and celebrated. They turned what could have been complicated into pure magic. Our Italian family still talks about the pheras ceremony overlooking the Amalfi Coast.",
    couple: 'Priya Sharma & Alessandro Rossi',
    wedding: 'Villa Cimbrone, Tuscany',
    detail: 'Indo-Italian fusion celebration',
  },
  {
    quote: "I'm someone who notices everything. I was worried I'd spend my own wedding fixing details instead of living them. But The Wedding Eve's attention to detail surpassed even mine. The fragrance of tuberose that greeted our guests, the custom playlist that evolved through the night - they didn't miss a single thing. I was finally, completely, present.",
    couple: 'Meera & Arjun Kapoor',
    wedding: 'Alila Diwa, South Goa',
    detail: 'Barefoot luxury beach celebration',
  },
  {
    quote: "My parents dreamed of a palace wedding for me since the day I was born. The Wedding Eve took that dream and elevated it beyond anything we imagined. The baraat through lantern-lit corridors, the fireworks reflected on the lake, the midnight dessert garden - it wasn't just a wedding, it was a masterpiece that will echo through our family for generations.",
    couple: 'Ishita & Kabir Singh Rathore',
    wedding: 'Samode Palace, Jaipur',
    detail: 'Royal heritage celebration',
  },
];

export default function TestimonialsSection() {
  const { ref, isInView } = useInView(0.1);
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" ref={ref} className="relative bg-ivory py-24 md:py-36 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-royal/[0.02] rounded-full blur-[100px]" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            Love Letters
          </span>
          <h2 className="font-serif text-royal text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Words That Move{' '}
            <span className="italic text-gold">Hearts</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className={`transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative bg-ivory-warm border border-gold/10 p-8 md:p-16">
            {/* Quote icon */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-ivory-warm border border-gold/20 rounded-full flex items-center justify-center">
              <Quote size={14} className="text-gold/50" />
            </div>

            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-gold/15" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-gold/15" />

            <div className="text-center">
              <p className="font-serif text-espresso/60 text-lg md:text-xl lg:text-2xl leading-relaxed tracking-wide italic font-light transition-all duration-700">
                "{testimonials[current].quote}"
              </p>

              <div className="w-12 h-[1px] bg-gold/30 mx-auto mt-10 mb-8" />

              <div>
                <p className="font-serif text-royal text-lg md:text-xl tracking-wide">
                  {testimonials[current].couple}
                </p>
                <p className="text-gold/60 font-sans text-[11px] tracking-[0.2em] uppercase mt-2">
                  {testimonials[current].wedding}
                </p>
                <p className="text-espresso/30 font-sans text-[10px] tracking-[0.15em] uppercase mt-1">
                  {testimonials[current].detail}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-6 mt-12">
              <button
                onClick={prev}
                className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/5 transition-all duration-500"
              >
                <ChevronLeft size={16} className="text-royal/40" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`transition-all duration-500 ${
                      current === i
                        ? 'w-8 h-1 bg-gold/60'
                        : 'w-2 h-1 bg-gold/20 hover:bg-gold/40'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center hover:border-gold/50 hover:bg-gold/5 transition-all duration-500"
              >
                <ChevronRight size={16} className="text-royal/40" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
