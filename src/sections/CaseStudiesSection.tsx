import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, TrendingUp, Star, Eye, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudy {
  client: string;
  industry: string;
  before: string;
  after: string;
  metric: string;
  metricLabel: string;
  platforms: string[];
  color: string;
}

const caseStudies: CaseStudy[] = [
  {
    client: 'FitFuel Nutrition',
    industry: 'Health & Fitness',
    before: '12K',
    after: '2.4M',
    metric: '+19,900%',
    metricLabel: 'TikTok Views',
    platforms: ['TikTok', 'Instagram'],
    color: '#FF2D8F',
  },
  {
    client: 'TechStart SaaS',
    industry: 'B2B Software',
    before: '45',
    after: '1,200',
    metric: '+2,566%',
    metricLabel: 'Monthly Leads',
    platforms: ['Google', 'LinkedIn'],
    color: '#3B82F6',
  },
  {
    client: 'Glow Beauty Co',
    industry: 'Beauty & Skincare',
    before: '3.2★',
    after: '4.8★',
    metric: '+50%',
    metricLabel: 'Review Rating',
    platforms: ['Google', 'Yelp'],
    color: '#FFD700',
  },
];

const CaseStudiesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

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

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.15,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cases"
      className="relative w-full bg-viralab-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      
      {/* Diagonal stripe decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
        <div className="absolute inset-0" style={{
          background: 'repeating-linear-gradient(45deg, #FF2D8F, #FF2D8F 2px, transparent 2px, transparent 20px)'
        }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Zap className="w-4 h-4 text-[#FFD700]" />
              <span className="font-mono text-xs tracking-widest text-viralab-gray uppercase">Proof</span>
            </div>
            
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
              Case{' '}
              <span className="bg-gradient-to-r from-[#FF2D8F] to-[#FFD700] bg-clip-text text-transparent">
                Snapshots
              </span>
            </h2>
            
            <p className="text-viralab-gray text-lg max-w-xl">
              Before vs After. The numbers dont lie.
            </p>
          </div>

          <button className="mt-6 md:mt-0 cta-secondary group">
            View All Cases
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Case study cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => {
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={study.client}
                ref={(el) => { cardsRef.current[index] = el; }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative group cursor-pointer"
              >
                <div 
                  className="relative p-6 rounded-3xl overflow-hidden transition-all duration-500"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
                    border: `1px solid ${isHovered ? study.color : 'rgba(255,255,255,0.08)'}`,
                    transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'none',
                    boxShadow: isHovered ? `0 20px 60px ${study.color}30` : 'none',
                  }}
                >
                  {/* Top gradient */}
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-300"
                    style={{
                      background: `linear-gradient(90deg, ${study.color}, transparent)`,
                      opacity: isHovered ? 1 : 0.5,
                    }}
                  />

                  {/* Client info */}
                  <div className="mb-6">
                    <h3 className="font-display text-xl font-bold text-white mb-1">
                      {study.client}
                    </h3>
                    <p className="text-viralab-gray text-sm">{study.industry}</p>
                  </div>

                  {/* Before/After */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 text-center p-4 rounded-2xl bg-white/5">
                      <div className="text-viralab-gray text-xs uppercase tracking-wider mb-1">Before</div>
                      <div className="font-display text-2xl font-bold text-white/60">{study.before}</div>
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <ArrowRight className="w-6 h-6" style={{ color: study.color }} />
                    </div>
                    
                    <div 
                      className="flex-1 text-center p-4 rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${study.color}20, ${study.color}10)`,
                        border: `1px solid ${study.color}40`,
                      }}
                    >
                      <div className="text-viralab-gray text-xs uppercase tracking-wider mb-1">After</div>
                      <div className="font-display text-2xl font-bold" style={{ color: study.color }}>
                        {study.after}
                      </div>
                    </div>
                  </div>

                  {/* Main metric */}
                  <div 
                    className="text-center p-4 rounded-2xl mb-4"
                    style={{
                      background: `linear-gradient(135deg, ${study.color}30, ${study.color}10)`,
                    }}
                  >
                    <div className="font-display text-4xl font-bold mb-1" style={{ color: study.color }}>
                      {study.metric}
                    </div>
                    <div className="text-viralab-gray text-sm">{study.metricLabel}</div>
                  </div>

                  {/* Platforms */}
                  <div className="flex items-center gap-2">
                    {study.platforms.map((platform) => (
                      <span 
                        key={platform}
                        className="px-3 py-1 rounded-full text-xs font-mono tracking-wider"
                        style={{
                          background: `${study.color}20`,
                          color: study.color,
                          border: `1px solid ${study.color}30`,
                        }}
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  {/* Hover glow */}
                  <div 
                    className="absolute inset-0 rounded-3xl transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${study.color}20, transparent 70%)`,
                      opacity: isHovered ? 1 : 0,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom stats row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: TrendingUp, label: 'Avg Growth', value: '340%', color: '#22C55E' },
            { icon: Eye, label: 'Total Views', value: '500M+', color: '#FF2D8F' },
            { icon: Star, label: 'Happy Clients', value: '150+', color: '#FFD700' },
            { icon: Zap, label: 'Campaigns', value: '200+', color: '#3B82F6' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center p-4 rounded-2xl glass">
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: stat.color }} />
                <div className="font-display text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-viralab-gray text-xs uppercase tracking-wider">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
