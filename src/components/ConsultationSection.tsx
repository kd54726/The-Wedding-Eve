import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { ArrowRight, ArrowLeft, Check, Send } from 'lucide-react';

const budgetRanges = [
  '₹25 Lakhs – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 Crore – ₹3 Crore',
  '₹3 Crore – ₹5 Crore',
  '₹5 Crore+',
  'Prefer not to say',
];

const weddingStyles = [
  'Royal Heritage',
  'Contemporary Luxury',
  'Bohemian Elegant',
  'Minimalist Chic',
  'Cultural Fusion',
  'Destination Intimate',
  'Grand Celebration',
  'Editorial Modern',
];

export default function ConsultationSection() {
  const { ref, isInView } = useInView(0.1);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    partnerOne: '',
    partnerTwo: '',
    email: '',
    phone: '',
    destination: '',
    guestCount: '',
    budget: '',
    dates: '',
    styles: [] as string[],
    vision: '',
    howFound: '',
  });

  const totalSteps = 4;

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleStyle = (style: string) => {
    setFormData((prev) => ({
      ...prev,
      styles: prev.styles.includes(style)
        ? prev.styles.filter((s) => s !== style)
        : [...prev.styles, style],
    }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <section id="consultation" ref={ref} className="relative bg-velvet py-24 md:py-36 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-royal/10 rounded-full blur-[200px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[180px]" />

      <div className="max-w-4xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-gold/60 font-sans text-[11px] tracking-[0.4em] uppercase block mb-6">
            Begin Your Journey
          </span>
          <h2 className="font-serif text-ivory text-4xl md:text-5xl lg:text-6xl font-light tracking-wide">
            Request Your{' '}
            <span className="gold-gradient-text italic">Private Consultation</span>
          </h2>
          <p className="mt-6 text-ivory/35 font-sans text-sm md:text-base max-w-lg mx-auto leading-relaxed tracking-wide">
            Share your vision with us, and we'll begin crafting the celebration you've always dreamed of. Every extraordinary journey starts with a conversation.
          </p>
          <div className="w-16 h-[1px] bg-gold/30 mx-auto mt-8" />
        </div>

        {/* Form */}
        <div className={`transition-all duration-1000 delay-300 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {!submitted ? (
            <div className="relative border border-gold/15 bg-velvet-light/50 backdrop-blur-sm p-8 md:p-14">
              {/* Corner accents */}
              <div className="absolute top-3 left-3 w-6 h-6 border-l border-t border-gold/20" />
              <div className="absolute top-3 right-3 w-6 h-6 border-r border-t border-gold/20" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-l border-b border-gold/20" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-r border-b border-gold/20" />

              {/* Progress */}
              <div className="flex items-center justify-center gap-3 mb-12">
                {Array.from({ length: totalSteps }, (_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-sans transition-all duration-500 ${
                        step > i + 1
                          ? 'bg-gold/20 border border-gold/50 text-gold'
                          : step === i + 1
                          ? 'border border-gold/60 text-gold'
                          : 'border border-ivory/10 text-ivory/20'
                      }`}
                    >
                      {step > i + 1 ? <Check size={12} /> : i + 1}
                    </div>
                    {i < totalSteps - 1 && (
                      <div className={`w-8 md:w-16 h-[1px] transition-colors duration-500 ${step > i + 1 ? 'bg-gold/30' : 'bg-ivory/10'}`} />
                    )}
                  </div>
                ))}
              </div>

              {/* Step 1: About You */}
              {step === 1 && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">
                      Tell Us About Your Love Story
                    </h3>
                    <p className="text-ivory/30 font-sans text-sm mt-2 tracking-wide">
                      We'd love to know who we'll be celebrating
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Partner One's Name
                      </label>
                      <input
                        type="text"
                        value={formData.partnerOne}
                        onChange={(e) => updateField('partnerOne', e.target.value)}
                        placeholder="First & Last Name"
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Partner Two's Name
                      </label>
                      <input
                        type="text"
                        value={formData.partnerTwo}
                        onChange={(e) => updateField('partnerTwo', e.target.value)}
                        placeholder="First & Last Name"
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="your@email.com"
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Celebration Details */}
              {step === 2 && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">
                      Your Celebration Vision
                    </h3>
                    <p className="text-ivory/30 font-sans text-sm mt-2 tracking-wide">
                      Help us understand the scope of your dream
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Preferred Destination
                      </label>
                      <input
                        type="text"
                        value={formData.destination}
                        onChange={(e) => updateField('destination', e.target.value)}
                        placeholder="e.g., Udaipur, Tuscany, Bali..."
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                        Estimated Guest Count
                      </label>
                      <input
                        type="text"
                        value={formData.guestCount}
                        onChange={(e) => updateField('guestCount', e.target.value)}
                        placeholder="e.g., 200-300 guests"
                        className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                      Tentative Wedding Date(s)
                    </label>
                    <input
                      type="text"
                      value={formData.dates}
                      onChange={(e) => updateField('dates', e.target.value)}
                      placeholder="e.g., December 2025, or a range of months"
                      className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-4">
                      Investment Range
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          onClick={() => updateField('budget', range)}
                          className={`py-3 px-4 text-[11px] tracking-wider font-sans transition-all duration-500 ${
                            formData.budget === range
                              ? 'border border-gold/50 text-gold bg-gold/5'
                              : 'border border-ivory/10 text-ivory/30 hover:border-ivory/25 hover:text-ivory/50'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Style & Preferences */}
              {step === 3 && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">
                      Your Aesthetic & Style
                    </h3>
                    <p className="text-ivory/30 font-sans text-sm mt-2 tracking-wide">
                      Select the styles that resonate with your vision
                    </p>
                  </div>

                  <div>
                    <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-4">
                      Wedding Style Preferences
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {weddingStyles.map((style) => (
                        <button
                          key={style}
                          onClick={() => toggleStyle(style)}
                          className={`py-3 px-4 text-[11px] tracking-wider font-sans transition-all duration-500 ${
                            formData.styles.includes(style)
                              ? 'border border-gold/50 text-gold bg-gold/5'
                              : 'border border-ivory/10 text-ivory/30 hover:border-ivory/25 hover:text-ivory/50'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                      Share Your Vision
                    </label>
                    <textarea
                      value={formData.vision}
                      onChange={(e) => updateField('vision', e.target.value)}
                      placeholder="Tell us about the feeling you want to create. What emotions, colors, cultures, or inspirations define your dream celebration? There are no wrong answers - only your beautiful vision."
                      rows={5}
                      className="w-full bg-transparent border border-ivory/10 text-ivory font-sans text-sm py-4 px-4 placeholder:text-ivory/15 focus:border-gold/50 transition-colors resize-none"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Final Details */}
              {step === 4 && (
                <div className="space-y-8">
                  <div className="text-center mb-8">
                    <h3 className="font-serif text-ivory text-2xl md:text-3xl font-light tracking-wide">
                      Almost There
                    </h3>
                    <p className="text-ivory/30 font-sans text-sm mt-2 tracking-wide">
                      One last detail before we begin your journey
                    </p>
                  </div>

                  <div>
                    <label className="text-ivory/40 font-sans text-[10px] tracking-[0.2em] uppercase block mb-3">
                      How did you discover us?
                    </label>
                    <input
                      type="text"
                      value={formData.howFound}
                      onChange={(e) => updateField('howFound', e.target.value)}
                      placeholder="e.g., Instagram, referral from a friend, Vogue India..."
                      className="w-full bg-transparent border-b border-ivory/15 text-ivory font-sans text-sm py-3 px-1 placeholder:text-ivory/15 focus:border-gold/50 transition-colors"
                    />
                  </div>

                  {/* Summary */}
                  <div className="border border-gold/10 p-6 mt-8">
                    <h4 className="text-gold/60 font-sans text-[10px] tracking-[0.2em] uppercase mb-4">
                      Your Consultation Summary
                    </h4>
                    <div className="space-y-3 text-sm font-sans">
                      {formData.partnerOne && (
                        <div className="flex justify-between">
                          <span className="text-ivory/25">Couple</span>
                          <span className="text-ivory/60">{formData.partnerOne} & {formData.partnerTwo}</span>
                        </div>
                      )}
                      {formData.destination && (
                        <div className="flex justify-between">
                          <span className="text-ivory/25">Destination</span>
                          <span className="text-ivory/60">{formData.destination}</span>
                        </div>
                      )}
                      {formData.guestCount && (
                        <div className="flex justify-between">
                          <span className="text-ivory/25">Guests</span>
                          <span className="text-ivory/60">{formData.guestCount}</span>
                        </div>
                      )}
                      {formData.budget && (
                        <div className="flex justify-between">
                          <span className="text-ivory/25">Investment</span>
                          <span className="text-ivory/60">{formData.budget}</span>
                        </div>
                      )}
                      {formData.styles.length > 0 && (
                        <div className="flex justify-between">
                          <span className="text-ivory/25">Styles</span>
                          <span className="text-ivory/60">{formData.styles.join(', ')}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-ivory/20 font-sans text-[10px] tracking-wider text-center mt-6 leading-relaxed">
                    By submitting this form, you'll receive a personal response from our team within 24 hours. 
                    Your information is kept strictly confidential.
                  </p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-12 pt-8 border-t border-ivory/5">
                {step > 1 ? (
                  <button
                    onClick={prevStep}
                    className="flex items-center gap-2 text-ivory/30 hover:text-ivory/60 font-sans text-[11px] tracking-[0.15em] uppercase transition-colors duration-500"
                  >
                    <ArrowLeft size={14} />
                    Previous
                  </button>
                ) : (
                  <div />
                )}

                {step < totalSteps ? (
                  <button
                    onClick={nextStep}
                    className="flex items-center gap-2 px-8 py-3 bg-gold/10 border border-gold/30 text-gold text-[11px] tracking-[0.2em] uppercase font-sans hover:bg-gold hover:text-velvet transition-all duration-500"
                  >
                    Continue
                    <ArrowRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-10 py-4 bg-gold text-velvet text-[12px] tracking-[0.2em] uppercase font-sans font-medium hover:shadow-[0_0_40px_rgba(200,164,106,0.3)] transition-all duration-500"
                  >
                    <Send size={14} />
                    Request Consultation
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Success State */
            <div className="text-center py-20 border border-gold/15 bg-velvet-light/50">
              <div className="w-20 h-20 rounded-full border-2 border-gold/40 flex items-center justify-center mx-auto mb-8 animate-goldGlow">
                <Check size={32} className="text-gold" />
              </div>
              <h3 className="font-serif text-ivory text-3xl md:text-4xl font-light tracking-wide mb-4">
                Your Journey Has Begun
              </h3>
              <p className="text-ivory/40 font-sans text-sm max-w-md mx-auto leading-relaxed tracking-wide mb-2">
                Thank you for entrusting us with your vision. A member of our team will reach out within 24 hours to begin your personalized consultation.
              </p>
              <p className="text-gold/50 font-serif text-sm italic tracking-wide">
                The most beautiful celebrations begin with a single conversation.
              </p>
              <div className="w-16 h-[1px] bg-gold/30 mx-auto mt-8" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
