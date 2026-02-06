import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Star, 
  Search, 
  Monitor, 
  Target, 
  PenTool, 
  ArrowRight,
  Sparkles,
  Flame
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  param: string;
  stat: string;
  statLabel: string;
}

const services: Service[] = [
  {
    id: 'reviews',
    name: 'Review Engine',
    subtitle: 'Review Generation',
    description: 'Turn happy customers into 5-star reviews on autopilot.',
    icon: Star,
    color: '#FFD700',
    gradient: 'from-yellow-500/20 to-orange-500/20',
    param: 'reviews',
    stat: '4.9★',
    statLabel: 'Avg Rating',
  },
  {
    id: 'seo',
    name: 'Search Lift',
    subtitle: 'SEO Optimization',
    description: 'Climb the rankings and own the first page of Google.',
    icon: Search,
    color: '#3B82F6',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    param: 'seo',
    stat: '300%',
    statLabel: 'Traffic Boost',
  },
  {
    id: 'web',
    name: 'Motion Sites',
    subtitle: 'Interactive Websites',
    description: 'Websites that move, convert, and leave impressions.',
    icon: Monitor,
    color: '#FF2D8F',
    gradient: 'from-pink-500/20 to-rose-500/20',
    param: 'web',
    stat: '2.5x',
    statLabel: 'Conversion',
  },
  {
    id: 'ads',
    name: 'Ad Reactor',
    subtitle: 'Paid Advertising',
    description: 'High-octane campaigns that print ROI, not just clicks.',
    icon: Target,
    color: '#EF4444',
    gradient: 'from-red-500/20 to-orange-500/20',
    param: 'ads',
    stat: '5x',
    statLabel: 'ROAS',
  },
  {
    id: 'content',
    name: 'Content Lab',
    subtitle: 'Content Creation',
    description: 'Viral content that stops the scroll and starts conversations.',
    icon: PenTool,
    color: '#8B5CF6',
    gradient: 'from-purple-500/20 to-pink-500/20',
    param: 'content',
    stat: '10M+',
    statLabel: 'Views/Month',
  },
];

const ServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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

      // Cards stagger animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 80, opacity: 0, rotateX: 15 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleServiceClick = (param: string) => {
    // Route to GHL with service parameter
    const ghlUrl = `/start?service=${param}`;
    window.location.href = ghlUrl;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full bg-viralab-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#FF2D8F]/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="w-4 h-4 text-[#FF2D8F]" />
            <span className="font-mono text-xs tracking-widest text-viralab-gray uppercase">Pick Your Poison</span>
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-[#FF2D8F] to-[#3B82F6] bg-clip-text text-transparent">
              Experiment
            </span>
          </h2>
          
          <p className="text-viralab-gray text-lg max-w-2xl mx-auto">
            Select what you want to grow. We'll route you to the right test.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredCard === service.id;
            
            return (
              <div
                key={service.id}
                ref={(el) => { cardsRef.current[index] = el; }}
                onClick={() => handleServiceClick(service.param)}
                onMouseEnter={() => setHoveredCard(service.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="experiment-card group relative p-6 cursor-pointer"
                style={{ perspective: '1000px' }}
              >
                {/* Glow effect on hover */}
                <div 
                  className={`absolute inset-0 rounded-3xl transition-opacity duration-500 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100`}
                />
                
                {/* Card content */}
                <div className="relative z-10">
                  {/* Icon and badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ 
                        background: `linear-gradient(135deg, ${service.color}30, ${service.color}10)`,
                        border: `1px solid ${service.color}40`,
                        boxShadow: isHovered ? `0 0 30px ${service.color}40` : 'none'
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: service.color }} />
                    </div>
                    
                    {/* Stat badge */}
                    <div className="text-right">
                      <div className="font-display text-2xl font-bold" style={{ color: service.color }}>
                        {service.stat}
                      </div>
                      <div className="text-viralab-gray text-xs uppercase tracking-wider">
                        {service.statLabel}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl font-bold text-white mb-1 group-hover:text-[#FF2D8F] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm font-mono tracking-wider mb-3" style={{ color: service.color }}>
                    → {service.subtitle}
                  </p>
                  
                  {/* Description */}
                  <p className="text-viralab-gray text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* CTA */}
                  <div className="flex items-center gap-2 text-sm font-medium" style={{ color: service.color }}>
                    <span>Start Experiment</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>

                {/* Animated border on hover */}
                <div 
                  className={`absolute inset-0 rounded-3xl transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    background: `linear-gradient(135deg, ${service.color}40, transparent 50%)`,
                  }}
                />

                {/* Corner decoration */}
                <div 
                  className="absolute top-4 right-4 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: service.color }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-viralab-gray text-sm mb-4">
            Not sure which experiment to run?
          </p>
          <button 
            onClick={() => window.location.href = '/start'}
            className="inline-flex items-center gap-2 text-[#FF2D8F] hover:text-white transition-colors font-medium"
          >
            <Flame className="w-5 h-5" />
            Let us diagnose your growth potential
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
