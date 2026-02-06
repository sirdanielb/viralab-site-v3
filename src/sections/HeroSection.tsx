import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Zap, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Social media icons as SVG components
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

interface FloatingIcon {
  id: number;
  Icon: React.FC;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const flaskRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const floatingIcons: FloatingIcon[] = [
    { id: 1, Icon: TikTokIcon, x: 15, y: 20, size: 48, delay: 0, duration: 4, color: '#FF2D8F' },
    { id: 2, Icon: YouTubeIcon, x: 75, y: 15, size: 52, delay: 0.5, duration: 5, color: '#FF2D8F' },
    { id: 3, Icon: InstagramIcon, x: 80, y: 60, size: 44, delay: 1, duration: 4.5, color: '#FF2D8F' },
    { id: 4, Icon: XIcon, x: 10, y: 65, size: 46, delay: 1.5, duration: 5.5, color: '#3B82F6' },
    { id: 5, Icon: GoogleIcon, x: 85, y: 35, size: 42, delay: 0.8, duration: 4, color: '#3B82F6' },
    { id: 6, Icon: FacebookIcon, x: 8, y: 40, size: 40, delay: 1.2, duration: 5, color: '#3B82F6' },
  ];

  useEffect(() => {
    setIsLoaded(true);
    
    // Animate particles
    const particles = particlesRef.current?.querySelectorAll('.particle');
    particles?.forEach((particle, i) => {
      gsap.to(particle, {
        y: '-=100',
        x: `+=${Math.random() * 40 - 20}`,
        opacity: 0,
        duration: 2 + Math.random() * 2,
        repeat: -1,
        delay: i * 0.3,
        ease: 'power1.out',
      });
    });

    // Flask liquid animation
    gsap.to('.flask-liquid', {
      y: '+=5',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Bubbles inside flask
    gsap.to('.flask-bubble', {
      y: '-=60',
      opacity: 0,
      duration: 1.5,
      stagger: 0.3,
      repeat: -1,
      ease: 'power1.out',
    });
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full bg-viralab-navy overflow-hidden flex items-center justify-center"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Radial glow */}
      <div className="absolute inset-0 radial-glow" />
      
      {/* Floating particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${60 + Math.random() * 40}%`,
              width: `${4 + Math.random() * 8}px`,
              height: `${4 + Math.random() * 8}px`,
              background: i % 2 === 0 ? '#FF2D8F' : '#3B82F6',
              opacity: 0.6,
            }}
          />
        ))}
      </div>

      {/* Floating social icons */}
      {floatingIcons.map((icon) => (
        <div
          key={icon.id}
          className={`absolute social-icon text-white/80 animate-float transition-all duration-1000 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}
          style={{
            left: `${icon.x}%`,
            top: `${icon.y}%`,
            width: `${icon.size}px`,
            height: `${icon.size}px`,
            animationDelay: `${icon.delay}s`,
            animationDuration: `${icon.duration}s`,
            borderColor: icon.color,
            boxShadow: `0 0 20px ${icon.color}30`,
          }}
        >
          <icon.Icon />
        </div>
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Lab badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-viralab-gray uppercase">The Lab is Live</span>
        </div>

        {/* Headline */}
        <h1 className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          We engineer{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#FF2D8F] to-[#FF6B9D] bg-clip-text text-transparent">growth</span>
            <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
              <path d="M2 10C50 2 150 2 198 10" stroke="#FF2D8F" strokeWidth="3" strokeLinecap="round" className="animate-pulse"/>
            </svg>
          </span>
          <br />
          Then we let it{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">spread</span>
            <span className="absolute -right-4 -top-2 text-2xl animate-bounce">🧬</span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className={`text-viralab-gray text-lg md:text-xl max-w-2xl mx-auto mb-10 transition-all duration-700 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          VIRALAB is where marketing systems are tested, refined, 
          and released for scale. Social media. Websites. Results.
        </p>

        {/* The Flask - Centerpiece */}
        <div 
          ref={flaskRef}
          className={`relative w-48 h-64 mx-auto mb-10 transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
        >
          {/* Flask SVG */}
          <svg viewBox="0 0 200 280" className="w-full h-full drop-shadow-2xl">
            {/* Flask outline */}
            <defs>
              <linearGradient id="flaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF2D8F" stopOpacity="0.8"/>
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="#FF2D8F" stopOpacity="0.4"/>
              </linearGradient>
              <linearGradient id="liquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF2D8F" stopOpacity="0.9"/>
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.7"/>
              </linearGradient>
            </defs>
            
            {/* Flask body */}
            <path 
              d="M70 20 L70 80 Q70 100 50 120 L20 200 Q10 230 30 250 Q50 270 100 270 Q150 270 170 250 Q190 230 180 200 L150 120 Q130 100 130 80 L130 20 Z" 
              fill="url(#flaskGradient)" 
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
            />
            
            {/* Liquid inside */}
            <path 
              className="flask-liquid"
              d="M35 210 Q50 190 100 190 Q150 190 165 210 Q175 225 160 245 Q140 260 100 260 Q60 260 40 245 Q25 225 35 210 Z" 
              fill="url(#liquidGradient)"
            />
            
            {/* Bubbles inside flask */}
            <circle className="flask-bubble" cx="70" cy="240" r="6" fill="#FF2D8F" opacity="0.8"/>
            <circle className="flask-bubble" cx="100" cy="250" r="4" fill="#3B82F6" opacity="0.8"/>
            <circle className="flask-bubble" cx="130" cy="235" r="5" fill="#FF2D8F" opacity="0.8"/>
            <circle className="flask-bubble" cx="85" cy="220" r="3" fill="#fff" opacity="0.6"/>
            <circle className="flask-bubble" cx="115" cy="225" r="4" fill="#3B82F6" opacity="0.7"/>
          </svg>
          
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FF2D8F]/20 to-transparent rounded-full blur-3xl -z-10 animate-pulse-glow" />
        </div>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <button onClick={scrollToServices} className="cta-button group">
            <Zap className="w-5 h-5 mr-2" />
            Enter the Lab
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="cta-secondary">
            <TrendingUp className="w-5 h-5 mr-2" />
            See Results
          </button>
        </div>

        {/* Quick stats */}
        <div className={`flex justify-center gap-8 mt-12 transition-all duration-700 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="text-center">
            <div className="stat-number text-3xl md:text-4xl">500M+</div>
            <div className="text-viralab-gray text-xs uppercase tracking-wider mt-1">Views Generated</div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <div className="stat-number text-3xl md:text-4xl">50K+</div>
            <div className="text-viralab-gray text-xs uppercase tracking-wider mt-1">Reviews</div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-center">
            <div className="stat-number text-3xl md:text-4xl">200+</div>
            <div className="text-viralab-gray text-xs uppercase tracking-wider mt-1">Campaigns</div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-viralab-navy to-transparent" />
    </section>
  );
};

export default HeroSection;
