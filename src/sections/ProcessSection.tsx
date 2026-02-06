import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Download, 
  FlaskConical, 
  Rocket, 
  Share2,
  ArrowRight,
  Sparkles
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Input',
    subtitle: 'We take raw attention',
    description: 'Your brand + our systems. We capture eyeballs from every platform.',
    icon: Download,
    color: '#3B82F6',
    animation: 'slide-chaotic',
  },
  {
    number: '02',
    title: 'Experiment',
    subtitle: 'We test what spreads',
    description: 'A/B testing, creative variations, message optimization.',
    icon: FlaskConical,
    color: '#FF2D8F',
    animation: 'bubble-up',
  },
  {
    number: '03',
    title: 'Reaction',
    subtitle: 'Winners amplify',
    description: 'Double down on what works. Cut what doesnt. Fast.',
    icon: Sparkles,
    color: '#FFD700',
    animation: 'explode',
  },
  {
    number: '04',
    title: 'Release',
    subtitle: 'Growth goes live',
    description: 'Scale the winners. Watch the metrics explode.',
    icon: Rocket,
    color: '#22C55E',
    animation: 'shoot-out',
  },
];

const ProcessSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Progress line animation
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Steps animation
      stepsRef.current.forEach((step, index) => {
        if (!step) return;

        const direction = index % 2 === 0 ? -1 : 1;

        gsap.fromTo(
          step,
          { 
            x: direction * 100, 
            opacity: 0,
            rotateY: direction * 15,
          },
          {
            x: 0,
            opacity: 1,
            rotateY: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full bg-viralab-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FF2D8F]/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Share2 className="w-4 h-4 text-[#FF2D8F]" />
            <span className="font-mono text-xs tracking-widest text-viralab-gray uppercase">The Formula</span>
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            How The{' '}
            <span className="bg-gradient-to-r from-[#FF2D8F] to-[#3B82F6] bg-clip-text text-transparent">
              Lab Works
            </span>
          </h2>
          
          <p className="text-viralab-gray text-lg max-w-2xl mx-auto">
            From raw attention to viral growth. Heres the process.
          </p>
        </div>

        {/* Progress line (desktop) */}
        <div className="hidden lg:block absolute left-1/2 top-48 bottom-32 w-1 -translate-x-1/2 bg-white/5 rounded-full overflow-hidden">
          <div 
            ref={progressRef}
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-[#FF2D8F] via-[#3B82F6] to-[#22C55E] rounded-full origin-top"
            style={{ height: '100%' }}
          />
        </div>

        {/* Steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLeft = index % 2 === 0;
            
            return (
              <div
                key={step.number}
                ref={(el) => { stepsRef.current[index] = el; }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                style={{ perspective: '1000px' }}
              >
                {/* Content card */}
                <div className={`flex-1 ${isLeft ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div 
                    className="inline-flex items-center gap-3 mb-4"
                    style={{ flexDirection: isLeft ? 'row-reverse' : 'row' }}
                  >
                    <span 
                      className="font-display text-6xl md:text-7xl font-bold opacity-20"
                      style={{ color: step.color }}
                    >
                      {step.number}
                    </span>
                  </div>
                  
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  
                  <p 
                    className="text-lg font-medium mb-3"
                    style={{ color: step.color }}
                  >
                    {step.subtitle}
                  </p>
                  
                  <p className="text-viralab-gray leading-relaxed max-w-md mx-auto lg:mx-0">
                    {step.description}
                  </p>
                </div>

                {/* Center icon (desktop) */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-20 h-20 items-center justify-center">
                  <div 
                    className="w-full h-full rounded-2xl flex items-center justify-center animate-pulse-glow"
                    style={{ 
                      background: `linear-gradient(135deg, ${step.color}30, ${step.color}10)`,
                      border: `2px solid ${step.color}50`,
                      boxShadow: `0 0 40px ${step.color}30`
                    }}
                  >
                    <Icon className="w-8 h-8" style={{ color: step.color }} />
                  </div>
                  
                  {/* Pulse rings */}
                  <div 
                    className="absolute inset-0 rounded-2xl animate-ping opacity-30"
                    style={{ background: step.color }}
                  />
                </div>

                {/* Mobile icon */}
                <div className="lg:hidden">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center"
                    style={{ 
                      background: `linear-gradient(135deg, ${step.color}30, ${step.color}10)`,
                      border: `2px solid ${step.color}50`
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: step.color }} />
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <button 
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="cta-button group"
          >
            Start Your Experiment
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
