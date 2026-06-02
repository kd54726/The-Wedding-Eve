import { useInView } from '../hooks/useInView';

const stats = [
  { number: '500+', label: 'Weddings Curated', suffix: '' },
  { number: '15+', label: 'Years of Excellence', suffix: '' },
  { number: '30+', label: 'Destinations Worldwide', suffix: '' },
  { number: '₹2000Cr+', label: 'Celebrations Managed', suffix: '' },
];



export default function TrustSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section ref={ref} className="relative bg-ivory py-20 md:py-24 overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234B1D5A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Stats */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="text-center group"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="font-serif text-3xl md:text-4xl lg:text-5xl text-royal font-light tracking-wide">
                {stat.number}
              </div>
              <div className="mt-3 w-8 h-[1px] bg-gold/40 mx-auto group-hover:w-16 transition-all duration-700" />
              <div className="mt-3 text-espresso/50 font-sans text-[11px] tracking-[0.2em] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>




      </div>
    </section>
  );
}
