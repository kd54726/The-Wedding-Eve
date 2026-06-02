import logo from "../assets/twelogo.png";


export default function Footer() {
  return (
    <footer className="relative bg-velvet border-t border-gold/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img
                src={logo}
                alt="The Wedding Eve"
                className="h-30 w-auto object-contain brightness-0 invert opacity-80"
              />
            </div>
            <p className="text-ivory/30 font-sans text-sm leading-relaxed tracking-wide max-w-sm mb-8 -mt-8">
              Luxury wedding experiences crafted with emotion, elegance, and unforgettable storytelling. India's premier destination wedding planners since 2010.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {[
                { name: 'Instagram', path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01' },
                { name: 'Pinterest', path: 'M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z' },
                { name: 'Facebook', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                { name: 'YouTube', path: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z' },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 rounded-full border border-ivory/10 flex items-center justify-center hover:border-gold/40 hover:bg-gold/5 transition-all duration-500 group"
                  aria-label={social.name}
                >
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-ivory/30 group-hover:text-gold transition-colors duration-500"
                  >
                    {social.name === 'Instagram' && <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />}
                    <path d={social.path} fill={social.name === 'Pinterest' || social.name === 'YouTube' ? 'currentColor' : 'none'} stroke={social.name === 'Pinterest' || social.name === 'YouTube' ? 'none' : 'currentColor'} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold/60 font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Explore
            </h4>
            <ul className="space-y-3">
              {['Celebrations', 'Destinations', 'Our Experience', 'Stories', 'About Us', 'Blog'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-ivory/30 hover:text-gold font-sans text-sm tracking-wide transition-colors duration-500"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gold/60 font-sans text-[10px] tracking-[0.3em] uppercase mb-6">
              Connect
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-ivory/20 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Email</p>
                <a href="mailto:hello@theweddingeve.com" className="text-ivory/40 hover:text-gold font-sans text-sm tracking-wide transition-colors duration-500">
                  hello@theweddingeve.com
                </a>
              </div>
              <div>
                <p className="text-ivory/20 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Phone</p>
                <a href="tel:+919876543210" className="text-ivory/40 hover:text-gold font-sans text-sm tracking-wide transition-colors duration-500">
                  +91 98765 43210
                </a>
              </div>
              <div>
                <p className="text-ivory/20 font-sans text-[10px] tracking-[0.2em] uppercase mb-1">Offices</p>
                <p className="text-ivory/30 font-sans text-sm tracking-wide leading-relaxed">
                  Mumbai · Delhi · Jaipur · Udaipur
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ivory/15 font-sans text-[10px] tracking-[0.15em] uppercase">
            © 2025 The Wedding Eve. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((link) => (
              <a
                key={link}
                href="#"
                className="text-ivory/15 hover:text-gold/40 font-sans text-[10px] tracking-[0.15em] uppercase transition-colors duration-500"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
