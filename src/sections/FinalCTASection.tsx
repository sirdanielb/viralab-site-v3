import { useRef, useLayoutEffect, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, FlaskConical } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FinalCTASection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const flaskRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => setIsVisible(true),
      });

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Flask animation when visible
  useEffect(() => {
    if (!isVisible) return;

    // Intense flask glow
    gsap.to('.final-flask-liquid', {
      scale: 1.05,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Fast bubbles
    gsap.to('.final-bubble', {
      y: '-=80',
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      repeat: -1,
      ease: 'power1.out',
    });

    // Pulsing glow
    gsap.to('.flask-glow', {
      opacity: 0.8,
      scale: 1.2,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, [isVisible]);

  const handleStartExperiment = () => {
    window.location.href = '/start';
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-viralab-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      {/* Intense radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px]">
        <div className="flask-glow absolute inset-0 bg-gradient-radial from-[#FF2D8F]/30 via-[#3B82F6]/10 to-transparent rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* The Flask - Full and Glowing */}
        <div 
          ref={flaskRef}
          className={`relative w-40 h-56 mx-auto mb-10 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}
        >
          <svg viewBox="0 0 200 280" className="w-full h-full drop-shadow-2xl">
            <defs>
              <linearGradient id="finalFlaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF2D8F" stopOpacity="0.9"/>
                <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#FF2D8F" stopOpacity="0.7"/>
              </linearGradient>
              <linearGradient id="finalLiquidGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF2D8F" stopOpacity="1"/>
                <stop offset="50%" stopColor="#FF0066" stopOpacity="0.95"/>
                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.9"/>
              </linearGradient>
            </defs>
            
            {/* Flask body - brighter */}
            <path 
              d="M70 20 L70 80 Q70 100 50 120 L20 200 Q10 230 30 250 Q50 270 100 270 Q150 270 170 250 Q190 230 180 200 L150 120 Q130 100 130 80 L130 20 Z" 
              fill="url(#finalFlaskGradient)" 
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="3"
            />
            
            {/* Full liquid - higher level */}
            <path 
              className="final-flask-liquid origin-bottom"
              d="M30 180 Q50 160 100 160 Q150 160 170 180 Q185 200 170 240 Q150 265 100 265 Q50 265 30 240 Q15 200 30 180 Z" 
              fill="url(#finalLiquidGradient)"
            />
            
            {/* Fast bubbles */}
            <circle className="final-bubble" cx="60" cy="250" r="8" fill="#FF2D8F" opacity="0.9"/>
            <circle className="final-bubble" cx="100" cy="260" r="6" fill="#fff" opacity="0.8"/>
            <circle className="final-bubble" cx="140" cy="245" r="7" fill="#3B82F6" opacity="0.9"/>
            <circle className="final-bubble" cx="80" cy="230" r="5" fill="#FF2D8F" opacity="0.8"/>
            <circle className="final-bubble" cx="120" cy="235" r="6" fill="#fff" opacity="0.7"/>
            <circle className="final-bubble" cx="70" cy="220" r="4" fill="#3B82F6" opacity="0.8"/>
          </svg>
          
          {/* Intense glow */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FF2D8F]/40 to-transparent rounded-full blur-3xl -z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B82F6]/30 to-transparent rounded-full blur-2xl -z-10 animate-pulse" />
        </div>

        {/* Content */}
        <div ref={contentRef}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span className="font-mono text-xs tracking-widest text-viralab-gray uppercase">Ready to Grow?</span>
          </div>

          {/* Headline */}
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Start an{' '}
            <span className="bg-gradient-to-r from-[#FF2D8F] to-[#3B82F6] bg-clip-text text-transparent">
              Experiment
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-viralab-gray text-lg max-w-xl mx-auto mb-10">
            Every viral brand started with one test. Lets run yours.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleStartExperiment} className="cta-button group text-base">
              <FlaskConical className="w-5 h-5 mr-2" />
              Start an Experiment
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-viralab-gray/60 text-sm">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Free consultation
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              No long-term contracts
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              Results in 30 days
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-viralab-navy to-transparent" />
    </section>
  );
};

export default FinalCTASection;
