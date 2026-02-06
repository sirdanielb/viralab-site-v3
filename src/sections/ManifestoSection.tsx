import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ManifestoSectionProps {
  className?: string;
}

const ManifestoSection = ({ className = '' }: ManifestoSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);
  const bottomTextRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const centerTextRef = useRef<HTMLDivElement>(null);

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
          topTextRef.current,
          { y: '-30vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          bottomTextRef.current,
          { y: '30vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          circleRef.current,
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          centerTextRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.15
        );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl
        .to(
          bgRef.current,
          { scale: 1.08, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          topTextRef.current,
          { y: '-18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          bottomTextRef.current,
          { y: '18vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          circleRef.current,
          { scale: 0.85, opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          centerTextRef.current,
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
          backgroundImage: 'url(/manifesto_circle.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.2,
        }}
      />
      <div className="absolute inset-0 z-[2] bg-viralab-navy/70" />

      {/* Top outline text */}
      <div
        ref={topTextRef}
        className="absolute z-[5] font-display text-[10vw] md:text-[8vw] font-light tracking-[-0.03em] text-outline leading-[0.85]"
        style={{
          top: '6vh',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        DESIGN
      </div>

      {/* Bottom outline text */}
      <div
        ref={bottomTextRef}
        className="absolute z-[5] font-display text-[10vw] md:text-[8vw] font-light tracking-[-0.03em] text-outline leading-[0.85]"
        style={{
          bottom: '6vh',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      >
        DESIGN
      </div>

      {/* Center circle mask */}
      <div
        ref={circleRef}
        className="absolute z-[4] circle-mask"
        style={{
          width: 'min(46vw, 58vh)',
          height: 'min(46vw, 58vh)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <img
          src="/manifesto_circle.jpg"
          alt="Design process"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-viralab-magenta/15 to-transparent" />
      </div>

      {/* Center text inside circle area */}
      <div
        ref={centerTextRef}
        className="absolute z-[6] text-center"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <h3 className="font-display text-3xl md:text-5xl font-semibold text-viralab-white tracking-[-0.02em]">
          CLARITY
        </h3>
        <p className="mt-3 text-viralab-gray text-sm md:text-base">
          Strip away. Focus. Ship.
        </p>
      </div>
    </section>
  );
};

export default ManifestoSection;
