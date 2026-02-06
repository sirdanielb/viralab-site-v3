import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface StrategySectionProps {
  className?: string;
}

const StrategySection = ({ className = '' }: StrategySectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl
        .fromTo(
          bgRef.current,
          { scale: 1.12, opacity: 0.6 },
          { scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          circleRef.current,
          { x: '-60vw', opacity: 0, scale: 0.85 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          headlineRef.current,
          { x: '55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          metaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.15
        );

      // SETTLE (30-70%): Hold positions

      // EXIT (70-100%)
      scrollTl
        .to(
          bgRef.current,
          { scale: 1.08, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          circleRef.current,
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          headlineRef.current,
          { x: '12vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          metaRef.current,
          { opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-viralab-navy ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: 'url(/strategy_circle.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.2,
        }}
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-r from-viralab-navy via-viralab-navy/80 to-transparent" />

      {/* Left circle mask */}
      <div
        ref={circleRef}
        className="absolute z-[4] circle-mask"
        style={{
          width: 'min(44vw, 62vh)',
          height: 'min(44vw, 62vh)',
          left: '10vw',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        <img
          src="/strategy_circle.jpg"
          alt="Team strategy meeting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-viralab-magenta/10 to-transparent" />
      </div>

      {/* Right headline block */}
      <div
        ref={headlineRef}
        className="absolute z-[5]"
        style={{
          left: '56vw',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '38vw',
        }}
      >
        <div className="font-display text-[8vw] md:text-[6vw] font-light tracking-[-0.03em] leading-[0.85]">
          <div className="text-outline">STRATEGY</div>
          <div className="text-viralab-white">STRATEGY</div>
          <div className="text-outline">STRATEGY</div>
        </div>

        {/* Meta line */}
        <div ref={metaRef} className="mt-8">
          <span className="font-mono text-xs tracking-[0.12em] text-viralab-magenta">
            01 — DISCOVERY
          </span>
          <p className="mt-4 text-viralab-gray text-sm md:text-base max-w-md leading-relaxed">
            We map the problem before we design the solution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StrategySection;
