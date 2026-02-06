import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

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
          { scale: 1.14, opacity: 0.6 },
          { scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          headlineRef.current,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          circleRef.current,
          { x: '60vw', opacity: 0, scale: 0.9 },
          { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
          0
        )
        .fromTo(
          metaRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.15
        )
        .fromTo(
          ctaRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, ease: 'power2.out' },
          0.2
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
          headlineRef.current,
          { x: '-14vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          circleRef.current,
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .to(
          metaRef.current,
          { opacity: 0, ease: 'power2.in' },
          0.75
        )
        .to(
          ctaRef.current,
          { opacity: 0, ease: 'power2.in' },
          0.75
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToNewsletter = () => {
    const newsletterSection = document.getElementById('newsletter');
    if (newsletterSection) {
      newsletterSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`section-pinned bg-viralab-navy ${className}`}
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-[1]"
        style={{
          backgroundImage: 'url(/contact_circle.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.2,
        }}
      />
      <div className="absolute inset-0 z-[2] bg-gradient-to-l from-viralab-navy via-viralab-navy/80 to-transparent" />

      {/* Left headline block */}
      <div
        ref={headlineRef}
        className="absolute z-[5]"
        style={{
          left: '7vw',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '40vw',
        }}
      >
        <div className="font-display text-[8vw] md:text-[6vw] font-light tracking-[-0.03em] leading-[0.85]">
          <div className="text-outline">LET'S</div>
          <div className="text-viralab-white">TALK</div>
          <div className="text-outline">TALK</div>
        </div>

        {/* Meta line */}
        <div ref={metaRef} className="mt-8">
          <span className="font-mono text-xs tracking-[0.12em] text-viralab-magenta">
            06 — CONTACT
          </span>
        </div>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToNewsletter}
          className="mt-8 cta-button group"
        >
          Start a project
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Right circle mask */}
      <div
        ref={circleRef}
        className="absolute z-[4] circle-mask"
        style={{
          width: 'min(44vw, 62vh)',
          height: 'min(44vw, 62vh)',
          right: '10vw',
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        <img
          src="/contact_circle.jpg"
          alt="Contact"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-bl from-viralab-magenta/10 to-transparent" />
      </div>
    </section>
  );
};

export default ContactSection;
