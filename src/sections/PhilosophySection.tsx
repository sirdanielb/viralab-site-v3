import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Beaker, Target, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PhilosophySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const iconsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Text reveal animation
      const words = textRef.current?.querySelectorAll('.word');
      if (words) {
        gsap.fromTo(
          words,
          { y: 80, opacity: 0, rotateX: -45 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Icons animation
      const icons = iconsRef.current?.querySelectorAll('.philosophy-icon');
      if (icons) {
        gsap.fromTo(
          icons,
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.2,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-viralab-navy-light py-32 md:py-48 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#FF2D8F]/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <span className="font-display text-[20vw] font-bold text-white/[0.02] whitespace-nowrap">
          TEST SCALE WIN
        </span>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icons */}
        <div ref={iconsRef} className="flex justify-center gap-8 mb-12">
          <div className="philosophy-icon w-16 h-16 rounded-2xl flex items-center justify-center bg-[#3B82F6]/20 border border-[#3B82F6]/30">
            <Beaker className="w-8 h-8 text-[#3B82F6]" />
          </div>
          <div className="philosophy-icon w-16 h-16 rounded-2xl flex items-center justify-center bg-[#FF2D8F]/20 border border-[#FF2D8F]/30">
            <Target className="w-8 h-8 text-[#FF2D8F]" />
          </div>
          <div className="philosophy-icon w-16 h-16 rounded-2xl flex items-center justify-center bg-[#22C55E]/20 border border-[#22C55E]/30">
            <Rocket className="w-8 h-8 text-[#22C55E]" />
          </div>
        </div>

        {/* Main text */}
        <div ref={textRef} className="space-y-4" style={{ perspective: '1000px' }}>
          <div className="overflow-hidden">
            <p className="word font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white">
              We dont <span className="text-viralab-gray line-through decoration-[#FF2D8F] decoration-4">guess</span>.
            </p>
          </div>
          <div className="overflow-hidden">
            <p className="word font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">We test.</span>
            </p>
          </div>
          <div className="overflow-hidden">
            <p className="word font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-[#FF2D8F] to-[#FF6B9D] bg-clip-text text-transparent">We scale</span>{' '}
              <span className="text-white">what works.</span>
            </p>
          </div>
        </div>

        {/* Subtext */}
        <p className="mt-12 text-viralab-gray text-lg max-w-2xl mx-auto">
          Every campaign is an experiment. Every experiment teaches us something. 
          Every lesson makes the next campaign better.
        </p>

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center gap-4">
          <div className="w-2 h-2 rounded-full bg-[#FF2D8F] animate-pulse" />
          <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
