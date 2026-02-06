import { useRef, useLayoutEffect, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, TrendingUp, Eye, Star, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  icon: React.ElementType;
  color: string;
}

const stats: Stat[] = [
  { label: 'Views Generated', value: 500, suffix: 'M+', prefix: '', icon: Eye, color: '#FF2D8F' },
  { label: 'Reviews Engineered', value: 50, suffix: 'K+', prefix: '', icon: Star, color: '#FFD700' },
  { label: 'Campaigns Launched', value: 200, suffix: '+', prefix: '', icon: Zap, color: '#3B82F6' },
  { label: 'Avg ROAS', value: 5, suffix: 'x', prefix: '', icon: TrendingUp, color: '#22C55E' },
];

const AnimatedCounter = ({ value, suffix, prefix = '', isVisible }: { value: number; suffix: string; prefix?: string; isVisible: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value, isVisible]);

  return (
    <span>
      {prefix}{count}{suffix}
    </span>
  );
};

const LiveSignalsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const waveRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => setIsVisible(true),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animated wave background
  useEffect(() => {
    const canvas = waveRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();
    window.addEventListener('resize', resize);

    let animationId: number;
    let time = 0;

    const animate = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width / 2, canvas.height / 2);

      // Draw multiple wave lines
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 45, 143, 0.2)' : 'rgba(59, 130, 246, 0.2)';
        ctx.lineWidth = 2;

        for (let x = 0; x < canvas.width / 2; x += 5) {
          const y = 
            Math.sin(x * 0.01 + time + i * 0.5) * 30 +
            Math.sin(x * 0.02 + time * 1.5 + i) * 20 +
            canvas.height / 4;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-viralab-navy py-24 md:py-32 overflow-hidden"
    >
      {/* Animated wave canvas */}
      <canvas 
        ref={waveRef}
        className="absolute inset-0 w-full h-full opacity-50"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-viralab-navy via-transparent to-viralab-navy" />
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF2D8F]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Activity className="w-4 h-4 text-[#22C55E] animate-pulse" />
            <span className="font-mono text-xs tracking-widest text-[#22C55E] uppercase">Live Data</span>
          </div>
          
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Live{' '}
            <span className="bg-gradient-to-r from-[#FF2D8F] to-[#3B82F6] bg-clip-text text-transparent">
              Signals
            </span>
          </h2>
          
          <p className="text-viralab-gray text-lg">
            Results dont sleep. Neither does the lab.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            
            return (
              <div
                key={stat.label}
                className="relative group"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div 
                  className="relative p-6 rounded-3xl glass overflow-hidden transition-all duration-500 group-hover:scale-105"
                  style={{
                    borderColor: `${stat.color}30`,
                  }}
                >
                  {/* Glow on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${stat.color}20, transparent 70%)`,
                    }}
                  />

                  {/* Icon */}
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ 
                      background: `linear-gradient(135deg, ${stat.color}30, ${stat.color}10)`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: stat.color }} />
                  </div>

                  {/* Value */}
                  <div 
                    className="font-display text-4xl md:text-5xl font-bold mb-2"
                    style={{ 
                      background: `linear-gradient(135deg, ${stat.color}, white)`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    <AnimatedCounter 
                      value={stat.value} 
                      suffix={stat.suffix}
                      prefix={stat.prefix}
                      isVisible={isVisible}
                    />
                  </div>

                  {/* Label */}
                  <div className="text-viralab-gray text-sm uppercase tracking-wider">
                    {stat.label}
                  </div>

                  {/* Animated line */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 h-1 rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                      opacity: 0.5,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom tagline */}
        <div className="text-center mt-12">
          <p className="text-viralab-gray/60 text-sm font-mono tracking-wider">
            Data updates in real-time from active campaigns
          </p>
        </div>
      </div>
    </section>
  );
};

export default LiveSignalsSection;
